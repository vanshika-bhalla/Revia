const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const pool = require("../db/db");

const USER_FIELDS = "id, name, email, branch, semester, profile_image, role, created_at";

function signToken(userId) {
    return jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: "7d" });
}

async function signup(req, res) {
    try {
        const { name, email, password, branch, semester } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ message: "Name, email and password are required" });
        }
        if (password.length < 6) {
            return res.status(400).json({ message: "Password must be at least 6 characters" });
        }

        const normalizedEmail = email.toLowerCase().trim();
        const domain = process.env.COLLEGE_EMAIL_DOMAIN;

        if (domain && !normalizedEmail.endsWith("@" + domain)) {
            return res.status(400).json({ message: `Only @${domain} college email addresses are allowed` });
        }

        const [existing] = await pool.query("SELECT id FROM users WHERE email = ?", [normalizedEmail]);
        if (existing.length > 0) {
            return res.status(409).json({ message: "An account with this email already exists" });
        }

        const passwordHash = await bcrypt.hash(password, 10);

        const [result] = await pool.query(
            "INSERT INTO users (name, email, password_hash, branch, semester) VALUES (?, ?, ?, ?, ?)",
            [name.trim(), normalizedEmail, passwordHash, branch || null, semester || null]
        );

        const [rows] = await pool.query(`SELECT ${USER_FIELDS} FROM users WHERE id = ?`, [result.insertId]);

        return res.status(201).json({
            message: "Account created successfully",
            token: signToken(result.insertId),
            user: rows[0],
        });
    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: "Failed to create account" });
    }
}

async function login(req, res) {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "Email and password are required" });
        }

        const normalizedEmail = email.toLowerCase().trim();
        const [rows] = await pool.query("SELECT * FROM users WHERE email = ?", [normalizedEmail]);

        if (rows.length === 0) {
            return res.status(401).json({ message: "Invalid email or password" });
        }

        const user = rows[0];
        const isMatch = await bcrypt.compare(password, user.password_hash);
        if (!isMatch) {
            return res.status(401).json({ message: "Invalid email or password" });
        }

        delete user.password_hash;

        return res.status(200).json({
            message: "Logged in successfully",
            token: signToken(user.id),
            user,
        });
    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: "Failed to login" });
    }
}

async function getMe(req, res) {
    try {
        const [rows] = await pool.query(`SELECT ${USER_FIELDS} FROM users WHERE id = ?`, [req.userId]);
        if (rows.length === 0) {
            return res.status(404).json({ message: "User not found" });
        }
        return res.status(200).json({ user: rows[0] });
    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: "Failed to fetch profile" });
    }
}

async function updateProfile(req, res) {
    try {
        const { name, branch, semester, profileImage } = req.body;
        const isAdmin = req.user?.role === "admin";

        const [current] = await pool.query(
            "SELECT name, branch, semester FROM users WHERE id = ?",
            [req.userId]
        );
        if (current.length === 0) {
            return res.status(404).json({ message: "User not found" });
        }

        const finalName = name !== undefined ? String(name).trim() : current[0].name;
        const finalBranch = branch !== undefined ? String(branch).trim() : current[0].branch;
        const finalSemester =
            semester !== undefined && semester !== "" ? Number(semester) : current[0].semester;

        if (!finalName) {
            return res.status(400).json({ message: "Name is required" });
        }

        // department and semester are mandatory for students only
        if (!isAdmin) {
            if (!finalBranch) {
                return res.status(400).json({ message: "Department is required" });
            }
            if (!Number.isInteger(finalSemester) || finalSemester < 1 || finalSemester > 8) {
                return res.status(400).json({ message: "Semester must be between 1 and 8" });
            }
        }

        await pool.query(
            `UPDATE users SET
                name = ?,
                branch = ?,
                semester = ?,
                profile_image = COALESCE(?, profile_image)
             WHERE id = ?`,
            [
                finalName,
                finalBranch || null,
                Number.isInteger(finalSemester) ? finalSemester : null,
                profileImage !== undefined ? profileImage : null,
                req.userId,
            ]
        );

        const [rows] = await pool.query(`SELECT ${USER_FIELDS} FROM users WHERE id = ?`, [req.userId]);

        return res.status(200).json({
            message: "Profile updated successfully",
            user: rows[0],
        });
    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: "Failed to update profile" });
    }
}

module.exports = { signup, login, getMe, updateProfile };
