const express = require("express");
const authRequired = require("../../middleware/auth");
const {
    createDeal, getMyDeals, getMyDealForProduct, getDeal,
    acceptDeal, declineDeal, cancelDeal, completeDeal,
    getMessages, sendMessage,
} = require("../controllers/deal.controller");

const router = express.Router();

router.use(authRequired);

router.post("/", createDeal);
router.get("/", getMyDeals);
router.get("/for-product/:productId", getMyDealForProduct); // above "/:id"
router.get("/:id", getDeal);
router.patch("/:id/accept", acceptDeal);
router.patch("/:id/decline", declineDeal);
router.patch("/:id/cancel", cancelDeal);
router.patch("/:id/complete", completeDeal);
router.get("/:id/messages", getMessages);
router.post("/:id/messages", sendMessage);

module.exports = router;