const pool = require("../db/db");

async function getStats(req, res) {
    try {
        const [[users]] = await pool.query("SELECT COUNT(*) AS total FROM users");

        const [byReview] = await pool.query(
            "SELECT review_status AS k, COUNT(*) AS n FROM products GROUP BY review_status"
        );
        const [bySale] = await pool.query(
            "SELECT status AS k, COUNT(*) AS n FROM products WHERE review_status = 'approved' GROUP BY status"
        );
        const [byDeal] = await pool.query("SELECT status AS k, COUNT(*) AS n FROM deals GROUP BY status");

        const toMap = (rows) => Object.fromEntries(rows.map((r) => [r.k, r.n]));

        return res.status(200).json({
            users: users.total,
            listings: toMap(byReview),  
            sales: toMap(bySale),        
            deals: toMap(byDeal),
        });
    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: "Failed to load stats" });
    }
}


async function getListings(req, res) {
    try {
        const review = ["pending", "approved", "rejected"].includes(req.query.review)
            ? req.query.review
            : null;

        const [products] = await pool.query(
            `SELECT p.id, p.title, p.price, p.category, p.item_condition, p.department, p.location,
                    p.description, p.image_url, p.status, p.review_status, p.reject_reason, p.created_at,
                    u.id AS seller_id, u.name AS seller_name, u.email AS seller_email,
                    u.branch AS seller_branch, u.semester AS seller_semester
             FROM products p
             JOIN users u ON u.id = p.seller_id
             ${review ? "WHERE p.review_status = ?" : ""}
             ORDER BY p.created_at DESC, p.id DESC
             LIMIT 100`,
            review ? [review] : []
        );

        return res.status(200).json({ products });
    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: "Failed to load listings" });
    }
}

async function approveListing(req, res) {
    try {
        const [result] = await pool.query(
            `UPDATE products
             SET review_status = 'approved', reject_reason = NULL, reviewed_at = NOW()
             WHERE id = ?`,
            [Number(req.params.id)]
        );
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Listing not found" });
        }
        return res.status(200).json({ message: "Listing approved" });
    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: "Failed to approve listing" });
    }
}

// reject (or take down) a listing; any open deals on it are cancelled
async function rejectListing(req, res) {
    const reason = String(req.body.reason || "").trim().slice(0, 255);
    if (reason.length < 3) {
        return res.status(400).json({ message: "Please write a reason for the seller (at least 3 characters)" });
    }

    const conn = await pool.getConnection();
    try {
        await conn.beginTransaction();

        const id = Number(req.params.id);
        const [result] = await conn.query(
            `UPDATE products
             SET review_status = 'rejected', reject_reason = ?, reviewed_at = NOW(), status = 'available'
             WHERE id = ?`,
            [reason, id]
        );
        if (result.affectedRows === 0) {
            await conn.rollback();
            return res.status(404).json({ message: "Listing not found" });
        }

        const [accepted] = await conn.query(
            "SELECT id FROM deals WHERE product_id = ? AND status = 'accepted'",
            [id]
        );
        for (const d of accepted) {
            await conn.query(
                "INSERT INTO messages (deal_id, kind, body) VALUES (?, 'system', ?)",
                [d.id, "This listing was removed by an admin, so the deal is cancelled."]
            );
        }
        await conn.query(
            "UPDATE deals SET status = 'cancelled' WHERE product_id = ? AND status IN ('requested','accepted')",
            [id]
        );

        await conn.commit();
        return res.status(200).json({ message: "Listing rejected" });
    } catch (err) {
        await conn.rollback();
        console.log(err);
        return res.status(500).json({ message: "Failed to reject listing" });
    } finally {
        conn.release();
    }
}

async function getUsers(req, res) {
    try {
        const [users] = await pool.query(
            `SELECT u.id, u.name, u.email, u.branch, u.semester, u.role, u.created_at,
                    (SELECT COUNT(*) FROM products WHERE seller_id = u.id) AS listings
             FROM users u
             ORDER BY u.created_at DESC, u.id DESC
             LIMIT 200`
        );
        return res.status(200).json({ users });
    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: "Failed to load users" });
    }
}

module.exports = { getStats, getListings, approveListing, rejectListing, getUsers };