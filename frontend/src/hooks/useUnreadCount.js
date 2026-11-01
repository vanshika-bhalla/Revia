import { useCallback, useEffect, useState } from "react";
import api from "../api/api";
import { useAuth } from "../context/useAuth";

export const NOTIFICATIONS_CHANGED = "revia-notifications-changed";

export function useUnreadCount() {
  const { user } = useAuth();
  const [count, setCount] = useState(0);

const refresh = useCallback(() => {
  return api
    .get("/notifications/unread-count")
    .then((res) => setCount(res.data.unreadCount || 0))
    .catch(() => {
      /* ignore: badge is non-critical */
    });
}, []);

  useEffect(() => {
    if (!user) return;
    refresh();
    const timer = setInterval(refresh, 15000);
    window.addEventListener(NOTIFICATIONS_CHANGED, refresh);
    return () => {
      clearInterval(timer);
      window.removeEventListener(NOTIFICATIONS_CHANGED, refresh);
    };
  }, [user, refresh]);

  return user ? count : 0;
}