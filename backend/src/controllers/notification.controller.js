
const pool = require("../db/db");

async function getNotifications(req, res) {
  try {
    const [notifications] = await pool.query(
      `SELECT id, type, title, message, deal_id, is_read, created_at
       FROM notifications
       WHERE user_id = ?
       ORDER BY created_at DESC,id Desc
       LIMIT 100`,
      [req.userId]
    );

    const [[count]] = await pool.query(
      `SELECT COUNT(*) AS unread
       FROM notifications
       WHERE user_id = ? AND is_read = FALSE`,
      [req.userId]
    );

    res.json({
      notifications,
      unreadCount: count.unread,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch notifications" });
  }
}
async function getUnreadCount(req, res) {
  try {
    const [[row]] = await pool.query(
      "SELECT COUNT(*) AS unread FROM notifications WHERE user_id = ? AND is_read = FALSE",
      [req.userId]
    );
    res.json({ unreadCount: row.unread });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch unread count" });
  }
}

async function markNotificationRead(req, res) {
  try {
    const [result] = await pool.query(
      `UPDATE notifications
       SET is_read = TRUE
       WHERE id = ? AND user_id = ?`,
      [Number(req.params.id), req.userId]
    );

    if (!result.affectedRows) {
      return res.status(404).json({
        message: "Notification not found",
      });
    }

    res.json({ message: "Notification marked as read" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to update notification" });
  }
}

async function markAllRead(req, res) {
  try {
    await pool.query(
      `UPDATE notifications
       SET is_read = TRUE
       WHERE user_id = ? AND is_read = FALSE`,
      [req.userId]
    );

    res.json({ message: "All notifications marked as read" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to update notifications" });
  }
}

module.exports = {
  getNotifications,
  markNotificationRead,
  markAllRead,
  getUnreadCount,
};
