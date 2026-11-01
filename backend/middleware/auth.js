const { auth } = require("express-oauth2-jwt-bearer");
const pool = require("../src/db/db");
const bcrypt = require("bcryptjs");
const crypto = require("crypto");

const verifyAuth0Token = auth({
  issuerBaseURL: `https://${process.env.AUTH0_DOMAIN}`,
  audience: process.env.AUTH0_AUDIENCE,
});

const USER_FIELDS =
  "id, name, email, branch, semester, profile_image, role, created_at";

function authRequired(req, res, next) {
  verifyAuth0Token(req, res, async (err) => {
    if (err) {
      return res.status(401).json({
        message: "Invalid or expired Auth0 access token",
      });
    }

    try {
      const payload = req.auth?.payload || {};

      const email = String(
        payload["https://revia-api/email"] || ""
      ).toLowerCase().trim();

      const emailVerified =
        payload["https://revia-api/email_verified"] === true;

      const adminEmails = (process.env.ADMIN_EMAILS || "")
        .split(",")
        .map((value) => value.toLowerCase().trim())
        .filter(Boolean);

      const domain = (process.env.COLLEGE_EMAIL_DOMAIN || "")
        .toLowerCase().trim();

      const isAdmin = adminEmails.includes(email);
      const isStudent =
        Boolean(domain) && email.endsWith(`@${domain}`);

      if (!email || !emailVerified || (!isAdmin && !isStudent)) {
        return res.status(403).json({
          message: "This email is not authorized for Revia",
        });
      }

      let [users] = await pool.query(
        `SELECT ${USER_FIELDS} FROM users WHERE email = ?`,
        [email]
      );

      if (users.length === 0) {
        const passwordHash = await bcrypt.hash(
          crypto.randomBytes(32).toString("hex"),
          10
        );

        const name = String(
          payload["https://revia-api/name"] || email.split("@")[0]
        ).slice(0, 100);

        const role = isAdmin ? "admin" : "student";

               const [result] = await pool.query(
          `INSERT INTO users (name, email, password_hash, role)
           VALUES (?, ?, ?, ?)
           ON DUPLICATE KEY UPDATE id = LAST_INSERT_ID(id)`,
          [name, email, passwordHash, role]
        );

        [users] = await pool.query(
          `SELECT ${USER_FIELDS} FROM users WHERE id = ?`,
          [result.insertId]
        );
      } else if (isAdmin && users[0].role !== "admin") {
        await pool.query(
          "UPDATE users SET role = 'admin' WHERE id = ?",
          [users[0].id]
        );

        [users] = await pool.query(
          `SELECT ${USER_FIELDS} FROM users WHERE id = ?`,
          [users[0].id]
        );
      }

      req.userId = users[0].id;
      req.user = users[0];

      return next();
    } catch (error) {
      console.error("Auth middleware error:", error.message);

      return res.status(500).json({
        message: "Failed to authenticate Revia user",
      });
    }
  });
}

module.exports = authRequired;