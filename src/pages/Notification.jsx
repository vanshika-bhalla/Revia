import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaHandshake, FaCheckCircle, FaTimesCircle,
  FaCommentDots, FaBan, FaBoxOpen, FaBell,
} from "react-icons/fa";
import api, { errorMessage } from "../api/api";
import { MarketplaceSidebar } from "../components/MarketplaceSidebar/MarketplaceSidebar";
import { NOTIFICATIONS_CHANGED } from "../hooks/useUnreadCount";
import "./Marketplace/Marketplace.css";
import "./Notification.css";

const TYPE_ICON = {
  deal_request: FaHandshake,
  deal_accepted: FaCheckCircle,
  deal_declined: FaTimesCircle,
  deal_cancelled: FaBan,
  deal_completed: FaBoxOpen,
  new_message: FaCommentDots,
};

const CHAT_TYPES = ["new_message", "deal_accepted", "deal_completed", "deal_cancelled"];

function timeAgo(value) {
  const diff = Math.floor((Date.now() - new Date(value).getTime()) / 1000);
  if (diff < 60) return "just now";
  if (diff < 3600) return `${Math.floor(diff / 60)} min ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)} hr ago`;
  return new Date(value).toLocaleDateString();
}

export default function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

 const load = useCallback(() => {
  return api
    .get("/notifications")
    .then((res) => {
      setNotifications(res.data.notifications || []);
      setError("");
    })
    .catch((err) => setError(errorMessage(err, "Could not load notifications")))
    .finally(() => setLoading(false));
}, []);

  useEffect(() => {
    load();
    const timer = setInterval(load, 15000);
    return () => clearInterval(timer);
  }, [load]);

  async function markAllRead() {
    try {
      await api.patch("/notifications/read-all");
      setNotifications((items) => items.map((i) => ({ ...i, is_read: 1 })));
      window.dispatchEvent(new Event(NOTIFICATIONS_CHANGED));
    } catch (err) {
      setError(errorMessage(err, "Could not mark as read"));
    }
  }

  async function openNotification(item) {
    if (!item.is_read) {
      try {
        await api.patch(`/notifications/${item.id}/read`);
        setNotifications((items) =>
          items.map((n) => (n.id === item.id ? { ...n, is_read: 1 } : n))
        );
        window.dispatchEvent(new Event(NOTIFICATIONS_CHANGED));
      } catch {
        /* navigate anyway */
      }
    }
    navigate(item.deal_id && CHAT_TYPES.includes(item.type) ? `/deals/${item.deal_id}` : "/deals");
  }

  const hasUnread = notifications.some((i) => !i.is_read);

  return (
    <div className="marketplace-container">
      <MarketplaceSidebar />

      <div className="marketplace-main">
        <main className="notifications-page">
          <div className="notifications-header">
            <h1>Notifications</h1>
            {hasUnread && <button onClick={markAllRead}>Mark all as read</button>}
          </div>

          {error && <p className="notifications-error">{error}</p>}

          {loading ? (
            <p className="notifications-empty">Loading notifications...</p>
          ) : notifications.length === 0 ? (
            <div className="notifications-empty">
              <FaBell />
              <p>No notifications yet. Requests and messages will show up here.</p>
            </div>
          ) : (
            <div className="notifications-list">
              {notifications.map((item) => {
                const Icon = TYPE_ICON[item.type] || FaBell;
                return (
                  <button
                    key={item.id}
                    className={`notification-item ${item.is_read ? "" : "unread"}`}
                    onClick={() => openNotification(item)}
                  >
                    <span className={`notification-icon type-${item.type}`}>
                      <Icon />
                    </span>
                    <span className="notification-body">
                      <strong>{item.title}</strong>
                      <span>{item.message}</span>
                      <small>{timeAgo(item.created_at)}</small>
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}