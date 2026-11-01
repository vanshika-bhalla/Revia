const pool = require("../db/db");

const PRODUCT_SELECT = `
    SELECT p.id, p.seller_id, p.title, p.price, p.category, p.item_condition,
           p.department, p.location, p.negotiable, p.description, p.image_url, p.created_at,
           p.status, p.review_status, p.reject_reason,
           u.name AS seller_name, u.branch AS seller_branch, u.semester AS seller_semester,
           u.profile_image AS seller_image, u.created_at AS seller_since,
           (SELECT COUNT(*) FROM products
              WHERE seller_id = u.id AND review_status = 'approved') AS seller_total_listings
    FROM products p
    JOIN users u ON p.seller_id = u.id
`;

// public marketplace: only listings approved by an admin
async function getProducts(req, res) {
    try {
        const { limit, category, search, seller } = req.query;

        const where = ["p.review_status = 'approved'", "p.status <> 'sold'"];
        const params = [];

        if (category) { where.push("p.category = ?"); params.push(category); }
        if (seller)   { where.push("p.seller_id = ?"); params.push(Number(seller)); }
        if (search) {
            const words = String(search).trim().split(/\s+/).filter(Boolean).slice(0, 5);
            for (const word of words) {
                const like = `%${word.replace(/[\\%_]/g, "\\$&")}%`;
                where.push("(p.title LIKE ? OR p.category LIKE ?)");
                params.push(like, like);
            }
        }

        const sql =
            PRODUCT_SELECT +
            " WHERE " + where.join(" AND ") +
            " ORDER BY p.created_at DESC, p.id DESC LIMIT ?";
        params.push(Number(limit) || 50);

        const [products] = await pool.query(sql, params);

        return res.status(200).json({ products });
    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: "Failed to fetch products" });
    }
}
// public: how many live listings each category has (for the home page cards)
async function getCategoryCounts(req, res) {
    try {
        const [rows] = await pool.query(
            `SELECT category, COUNT(*) AS total FROM products
             WHERE review_status = 'approved' AND status <> 'sold'
             GROUP BY category`
        );
        const counts = {};
        for (const r of rows) counts[r.category] = Number(r.total);
        return res.status(200).json({ counts });
    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: "Failed to fetch category counts" });
    }
}

// the logged-in seller's own listings, in every review state
async function getMyProducts(req, res) {
    try {
        const [products] = await pool.query(
            PRODUCT_SELECT + " WHERE p.seller_id = ? ORDER BY p.created_at DESC, p.id DESC",
            [req.userId]
        );
        return res.status(200).json({ products });
    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: "Failed to fetch your listings" });
    }
}

async function getProductById(req, res) {
    try {
        const [rows] = await pool.query(
            PRODUCT_SELECT + " WHERE p.id = ? AND p.review_status = 'approved'",
            [req.params.id]
        );

        if (rows.length === 0) {
            return res.status(404).json({ message: "Product not found" });
        }

        return res.status(200).json({ product: rows[0] });
    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: "Failed to fetch product" });
    }
}

async function createProduct(req, res) {
    try {
        const {
            image, title, description, category, price,
            condition, department, location, negotiable,
        } = req.body;

        if (!title || !price || !category || !condition) {
            return res.status(400).json({ message: "Title, price, category and condition are required" });
        }
        if (Number(price) <= 0 || Number.isNaN(Number(price))) {
            return res.status(400).json({ message: "Enter a valid price" });
        }

        // admins' own listings need no review, everyone else waits for approval
                // admins only moderate the marketplace, they do not sell
        if (req.user?.role === "admin") {
            return res.status(403).json({ message: "Admin accounts cannot sell items" });
        }

        const reviewStatus = "pending";

        const [result] = await pool.query(
            `INSERT INTO products
                (seller_id, title, price, category, item_condition, department, location,
                 negotiable, description, image_url, review_status)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                req.userId, title.trim(), Number(price), category, condition,
                department || null, location || null, negotiable ? 1 : 0,
                description || null, image || null, reviewStatus,
            ]
        );

        const [rows] = await pool.query(PRODUCT_SELECT + " WHERE p.id = ?", [result.insertId]);

        return res.status(201).json({
            message: reviewStatus === "approved"
                ? "Product published"
                : "Product submitted for review",
            product: rows[0],
        });
    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: "Failed to create product" });
    }
}

module.exports = { createProduct, getProducts, getCategoryCounts, getMyProducts, getProductById };