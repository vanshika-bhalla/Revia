const express = require("express");
const authRequired = require("../../middleware/auth");
const adminRequired = require("../../middleware/admin");
const {
    getStats, getListings, approveListing, rejectListing, getUsers,
} = require("../controllers/admin.controller");

const router = express.Router();

router.use(authRequired, adminRequired);

router.get("/stats", getStats);
router.get("/listings", getListings);
router.patch("/listings/:id/approve", approveListing);
router.patch("/listings/:id/reject", rejectListing);
router.get("/users", getUsers);

module.exports = router;