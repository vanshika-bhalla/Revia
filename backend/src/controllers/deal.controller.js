const pool = require("../db/db");


// Notifications are a side effect: a failure here must never break the deal/chat action.
async function createNotification(userId, type, title, message, dealId = null) {
    try {
        await pool.query(
            `INSERT INTO notifications (user_id, type, title, message, deal_id)
             VALUES (?, ?, ?, ?, ?)`,
            [userId, type, title, message, dealId]
        );
    } catch (err) {
        console.log("createNotification failed:", err.message);
    }
}

const DEAL_SELECT = `
    SELECT d.id, d.product_id, d.buyer_id, d.seller_id, d.offer_price, d.agreed_price,
           d.note, d.status, d.created_at, d.updated_at,
           p.title AS product_title, p.image_url AS product_image, p.price AS product_price,
           p.location AS product_location, p.status AS product_status,
           b.name AS buyer_name, b.branch AS buyer_branch,
           b.semester AS buyer_semester, b.profile_image AS buyer_image,
           s.name AS seller_name, s.branch AS seller_branch,
           s.semester AS seller_semester, s.profile_image AS seller_image,
           (SELECT body FROM messages WHERE deal_id = d.id ORDER BY id DESC LIMIT 1) AS last_message
    FROM deals d
    JOIN products p ON p.id = d.product_id
    JOIN users b ON b.id = d.buyer_id
    JOIN users s ON s.id = d.seller_id
`;

async function fetchDeal(id) {
    const [rows] = await pool.query(DEAL_SELECT + " WHERE d.id = ?", [id]);
    return rows[0] || null;
}

function isParticipant(deal, userId) {
    return deal.buyer_id === userId || deal.seller_id === userId;
}

// buyer sends a request for a product
async function createDeal(req, res) {
    try {
        if (req.user?.role === "admin") {
            return res.status(403).json({ message: "Admin accounts cannot buy items" });
        }

        const { productId, note, offerPrice } = req.body;

        const [products] = await pool.query(
            "SELECT id, seller_id, price, negotiable, status, review_status FROM products WHERE id = ?",
            [Number(productId)]
        );
        const product = products[0];

        if (!product || product.review_status !== "approved") {
            return res.status(404).json({ message: "Product not found" });
        }
        if (product.seller_id === req.userId) {
            return res.status(400).json({ message: "You cannot request your own listing" });
        }
        if (product.status !== "available") {
            return res.status(409).json({ message: "This item is no longer available" });
        }

        let offer = null;
        if (offerPrice !== undefined && offerPrice !== null && offerPrice !== "") {
            offer = Number(offerPrice);
            if (!product.negotiable) {
                return res.status(400).json({ message: "The seller has not marked this price as negotiable" });
            }
            if (Number.isNaN(offer) || offer <= 0 || offer > Number(product.price)) {
                return res.status(400).json({ message: "Enter a valid offer, not more than the listed price" });
            }
        }

        const cleanNote = String(note || "").trim().slice(0, 300) || null;

        const [existing] = await pool.query(
            "SELECT id, status FROM deals WHERE product_id = ? AND buyer_id = ?",
            [product.id, req.userId]
        );

        let dealId;
        if (existing.length > 0) {
            const old = existing[0];
            if (old.status === "requested" || old.status === "accepted") {
                return res.status(409).json({ message: "You have already requested this item" });
            }
            if (old.status === "completed") {
                return res.status(409).json({ message: "You have already bought this item" });
            }
            // declined or cancelled earlier: allow a fresh request
            await pool.query(
                "UPDATE deals SET status = 'requested', offer_price = ?, agreed_price = NULL, note = ? WHERE id = ?",
                [offer, cleanNote, old.id]
            );
            dealId = old.id;
        } else {
            const [result] = await pool.query(
                `INSERT INTO deals (product_id, buyer_id, seller_id, offer_price, note)
                 VALUES (?, ?, ?, ?, ?)`,
                [product.id, req.userId, product.seller_id, offer, cleanNote]
            );
            dealId = result.insertId;
        }

        const created = await fetchDeal(dealId);
        await createNotification(
            product.seller_id,
            "deal_request",
            "New purchase request",
            `${created.buyer_name} wants to buy "${created.product_title}"${offer ? ` (offer ₹${offer})` : ""}.`,
            dealId
        );

        return res.status(201).json({ message: "Request sent", deal: created });
    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: "Failed to send request" });
    }
}

// all deals where I am the buyer or the seller
async function getMyDeals(req, res) {
    try {
        const [deals] = await pool.query(
            DEAL_SELECT + " WHERE d.buyer_id = ? OR d.seller_id = ? ORDER BY d.updated_at DESC, d.id DESC",
            [req.userId, req.userId]
        );
        return res.status(200).json({ deals });
    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: "Failed to fetch deals" });
    }
}

// my own deal (if any) for one product, used by the Product Details page
async function getMyDealForProduct(req, res) {
    try {
        const [rows] = await pool.query(
            DEAL_SELECT + " WHERE d.product_id = ? AND d.buyer_id = ?",
            [Number(req.params.productId), req.userId]
        );
        return res.status(200).json({ deal: rows[0] || null });
    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: "Failed to fetch request" });
    }
}

async function getDeal(req, res) {
    try {
        const deal = await fetchDeal(Number(req.params.id));
        if (!deal || !isParticipant(deal, req.userId)) {
            return res.status(404).json({ message: "Deal not found" });
        }
        return res.status(200).json({ deal });
    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: "Failed to fetch deal" });
    }
}

// seller accepts one request: reserve the product, decline all other requests
async function acceptDeal(req, res) {
    const conn = await pool.getConnection();
    try {
        await conn.beginTransaction();

        const [dRows] = await conn.query("SELECT * FROM deals WHERE id = ? FOR UPDATE", [Number(req.params.id)]);
        const deal = dRows[0];

        if (!deal || deal.seller_id !== req.userId) {
            await conn.rollback();
            return res.status(404).json({ message: "Deal not found" });
        }
        if (deal.status !== "requested") {
            await conn.rollback();
            return res.status(409).json({ message: "This request is no longer pending" });
        }

        const [pRows] = await conn.query("SELECT * FROM products WHERE id = ? FOR UPDATE", [deal.product_id]);
        const product = pRows[0];

        if (!product || product.status !== "available" || product.review_status !== "approved") {
            await conn.rollback();
            return res.status(409).json({ message: "This item is not available any more" });
        }

        const agreed = deal.offer_price !== null ? deal.offer_price : product.price;

        await conn.query("UPDATE deals SET status = 'accepted', agreed_price = ? WHERE id = ?", [agreed, deal.id]);
        await conn.query("UPDATE products SET status = 'reserved' WHERE id = ?", [product.id]);
        await conn.query(
            "UPDATE deals SET status = 'declined' WHERE product_id = ? AND id <> ? AND status = 'requested'",
            [product.id, deal.id]
        );
        await conn.query(
            "INSERT INTO messages (deal_id, kind, body) VALUES (?, 'system', ?)",
            [deal.id, "The seller accepted this request. You can chat here to fix the meetup."]
        );

        await conn.commit();

        const accepted = await fetchDeal(deal.id);
        await createNotification(
            deal.buyer_id,
            "deal_accepted",
            "Request accepted",
            `${accepted.seller_name} accepted your request for "${accepted.product_title}". Chat to fix the meetup.`,
            deal.id
        );
        // other buyers whose pending requests were auto-declined
        const [others] = await pool.query(
            "SELECT id, buyer_id FROM deals WHERE product_id = ? AND id <> ? AND status = 'declined' AND updated_at >= (NOW() - INTERVAL 1 MINUTE)",
            [product.id, deal.id]
        );
        for (const o of others) {
            await createNotification(
                o.buyer_id,
                "deal_declined",
                "Request declined",
                `"${accepted.product_title}" was sold to another buyer.`,
                o.id
            );
        }

        return res.status(200).json({ message: "Request accepted", deal: accepted });
    } catch (err) {
        await conn.rollback();
        console.log(err);
        return res.status(500).json({ message: "Failed to accept request" });
    } finally {
        conn.release();
    }
}

async function declineDeal(req, res) {
    try {
        const [result] = await pool.query(
            "UPDATE deals SET status = 'declined' WHERE id = ? AND seller_id = ? AND status = 'requested'",
            [Number(req.params.id), req.userId]
        );
        if (result.affectedRows === 0) {
            return res.status(409).json({ message: "This request cannot be declined" });
        }
        const declined = await fetchDeal(Number(req.params.id));
        await createNotification(
            declined.buyer_id,
            "deal_declined",
            "Request declined",
            `${declined.seller_name} declined your request for "${declined.product_title}".`,
            declined.id
        );
        return res.status(200).json({ message: "Request declined", deal: declined });
    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: "Failed to decline request" });
    }
}

// buyer withdraws a request, or either side cancels an accepted deal
async function cancelDeal(req, res) {
    const conn = await pool.getConnection();
    try {
        await conn.beginTransaction();

        const [dRows] = await conn.query("SELECT * FROM deals WHERE id = ? FOR UPDATE", [Number(req.params.id)]);
        const deal = dRows[0];

        if (!deal || !isParticipant(deal, req.userId)) {
            await conn.rollback();
            return res.status(404).json({ message: "Deal not found" });
        }
        if (deal.status === "requested" && deal.buyer_id !== req.userId) {
            await conn.rollback();
            return res.status(403).json({ message: "Use decline for a pending request" });
        }
        if (deal.status !== "requested" && deal.status !== "accepted") {
            await conn.rollback();
            return res.status(409).json({ message: "This deal cannot be cancelled" });
        }

        await conn.query("UPDATE deals SET status = 'cancelled' WHERE id = ?", [deal.id]);

        if (deal.status === "accepted") {
            await conn.query(
                "UPDATE products SET status = 'available' WHERE id = ? AND status = 'reserved'",
                [deal.product_id]
            );
            const who = deal.buyer_id === req.userId ? "The buyer" : "The seller";
            await conn.query(
                "INSERT INTO messages (deal_id, kind, body) VALUES (?, 'system', ?)",
                [deal.id, `${who} cancelled this deal. The item is available again.`]
            );
        }

        await conn.commit();

        const cancelled = await fetchDeal(deal.id);
        const byBuyer = deal.buyer_id === req.userId;
        await createNotification(
            byBuyer ? deal.seller_id : deal.buyer_id,
            "deal_cancelled",
            "Deal cancelled",
            `${byBuyer ? cancelled.buyer_name : cancelled.seller_name} cancelled the deal for "${cancelled.product_title}".`,
            deal.id
        );
        return res.status(200).json({ message: "Deal cancelled", deal: cancelled });
    } catch (err) {
        await conn.rollback();
        console.log(err);
        return res.status(500).json({ message: "Failed to cancel deal" });
    } finally {
        conn.release();
    }
}

// seller confirms the item was handed over: product becomes sold
async function completeDeal(req, res) {
    const conn = await pool.getConnection();
    try {
        await conn.beginTransaction();

        const [dRows] = await conn.query("SELECT * FROM deals WHERE id = ? FOR UPDATE", [Number(req.params.id)]);
        const deal = dRows[0];

        if (!deal || deal.seller_id !== req.userId) {
            await conn.rollback();
            return res.status(404).json({ message: "Deal not found" });
        }
        if (deal.status !== "accepted") {
            await conn.rollback();
            return res.status(409).json({ message: "Only an accepted deal can be completed" });
        }

        await conn.query("UPDATE deals SET status = 'completed' WHERE id = ?", [deal.id]);
        await conn.query("UPDATE products SET status = 'sold' WHERE id = ?", [deal.product_id]);
        await conn.query(
            "INSERT INTO messages (deal_id, kind, body) VALUES (?, 'system', ?)",
            [deal.id, "The seller marked this item as handed over. Deal complete."]
        );

        await conn.commit();

        const done = await fetchDeal(deal.id);
        await createNotification(
            deal.buyer_id,
            "deal_completed",
            "Deal completed",
            `"${done.product_title}" was marked as handed over. Deal complete.`,
            deal.id
        );
        return res.status(200).json({ message: "Marked as sold", deal: done });
    } catch (err) {
        await conn.rollback();
        console.log(err);
        return res.status(500).json({ message: "Failed to complete deal" });
    } finally {
        conn.release();
    }
}

// ---------- chat (only for the two people in an accepted deal) ----------

async function getMessages(req, res) {
    try {
        const deal = await fetchDeal(Number(req.params.id));
        if (!deal || !isParticipant(deal, req.userId)) {
            return res.status(404).json({ message: "Deal not found" });
        }
        if (deal.status === "requested" || deal.status === "declined") {
            return res.status(403).json({ message: "Chat opens after the seller accepts the request" });
        }

        const after = Number(req.query.after) || 0;
        const [messages] = await pool.query(
            `SELECT id, sender_id, kind, body, created_at
             FROM messages WHERE deal_id = ? AND id > ? ORDER BY id ASC LIMIT 200`,
            [deal.id, after]
        );

        return res.status(200).json({ deal, messages });
    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: "Failed to fetch messages" });
    }
}

async function sendMessage(req, res) {
    try {
        const deal = await fetchDeal(Number(req.params.id));
        if (!deal || !isParticipant(deal, req.userId)) {
            return res.status(404).json({ message: "Deal not found" });
        }
        if (deal.status !== "accepted") {
            return res.status(403).json({ message: "This chat is closed" });
        }

        const body = String(req.body.body || "").trim();
        if (!body) {
            return res.status(400).json({ message: "Message cannot be empty" });
        }
        if (body.length > 1000) {
            return res.status(400).json({ message: "Message is too long (max 1000 characters)" });
        }

        const [recent] = await pool.query(
            `SELECT COUNT(*) AS n FROM messages
             WHERE deal_id = ? AND sender_id = ? AND created_at > (NOW() - INTERVAL 1 MINUTE)`,
            [deal.id, req.userId]
        );
        if (recent[0].n >= 20) {
            return res.status(429).json({ message: "You are sending messages too fast. Please wait a moment." });
        }

        const [result] = await pool.query(
            "INSERT INTO messages (deal_id, sender_id, kind, body) VALUES (?, ?, 'text', ?)",
            [deal.id, req.userId, body]
        );
        const [rows] = await pool.query(
            "SELECT id, sender_id, kind, body, created_at FROM messages WHERE id = ?",
            [result.insertId]
        );

        const senderIsBuyer = deal.buyer_id === req.userId;
        await createNotification(
            senderIsBuyer ? deal.seller_id : deal.buyer_id,
            "new_message",
            "New message",
            `${senderIsBuyer ? deal.buyer_name : deal.seller_name}: ${body.length > 80 ? body.slice(0, 80) + "…" : body}`,
            deal.id
        );

        return res.status(201).json({ message: rows[0] });
    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: "Failed to send message" });
    }
}

module.exports = {
    createDeal, getMyDeals, getMyDealForProduct, getDeal,
    acceptDeal, declineDeal, cancelDeal, completeDeal,
    getMessages, sendMessage,
};