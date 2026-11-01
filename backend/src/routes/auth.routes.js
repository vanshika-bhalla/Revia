const express = require("express");
const authRequired = require("../../middleware/auth");
const { getMe, updateProfile } = require("../controllers/auth.controller");

const router = express.Router();

router.get("/me", authRequired, getMe);
router.put("/profile", authRequired, updateProfile);

module.exports = router;