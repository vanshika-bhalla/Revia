
const express = require("express");
const authRequired = require("../../middleware/auth");

const {
  getNotifications,
  markNotificationRead,
  markAllRead,
  getUnreadCount,
} = require("../controllers/notification.controller");

const router = express.Router();

router.use(authRequired);
router.get("/unread-count",getUnreadCount);
router.get("/", getNotifications);
router.patch("/read-all", markAllRead);
router.patch("/:id/read", markNotificationRead);

module.exports = router;
