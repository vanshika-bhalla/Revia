import "./Deals.css";
import "../Marketplace/Marketplace.css";
import { useCallback, useEffect, useRef, useState } from "react";
import { NavLink, useParams } from "react-router-dom";
import { MarketplaceSidebar } from "../../components/MarketplaceSidebar/MarketplaceSidebar";
import { useAuth } from "../../context/useAuth";
import api, { errorMessage } from "../../api/api";

const STATUS_LABEL = {
  accepted: "Accepted",
  completed: "Completed",
  cancelled: "Cancelled",
};

function formatTime(value) {
  return new Date(value).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
  });
}

export function Chat() {
  const { id } = useParams();
  const { user } = useAuth();

  const [deal, setDeal] = useState(null);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [loading, setLoading] = useState(true);

  const lastIdRef = useRef(0);
  const bottomRef = useRef(null);

  // fetch only the messages newer than the last one we have
  const poll = useCallback(async () => {
    try {
      const res = await api.get(`/deals/${id}/messages`, {
        params: { after: lastIdRef.current },
      });
      setDeal(res.data.deal);

      const fresh = res.data.messages || [];
      if (fresh.length > 0) {
        lastIdRef.current = fresh[fresh.length - 1].id;
        setMessages((old) => [...old, ...fresh]);
      }
      setError("");
    } catch (err) {
      setError(errorMessage(err, "Could not load this chat"));
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    poll();
    const timer = setInterval(poll, 3000);
    return () => clearInterval(timer);
  }, [poll]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length]);

  async function handleSend(e) {
    e.preventDefault();
    const body = text.trim();
    if (!body || sending) return;

    setSending(true);
    try {
      await api.post(`/deals/${id}/messages`, { body });
      setText("");
      await poll();
    } catch (err) {
      setError(errorMessage(err, "Message not sent"));
    } finally {
      setSending(false);
    }
  }

  async function act(action) {
    setError("");
    try {
      await api.patch(`/deals/${id}/${action}`);
      await poll();
    } catch (err) {
      setError(errorMessage(err, "Action failed"));
    }
  }

  if (!user) return null;

  const iAmSeller = deal && deal.seller_id === user.id;
  const other = deal
    ? iAmSeller
      ? { name: deal.buyer_name, branch: deal.buyer_branch, semester: deal.buyer_semester }
      : { name: deal.seller_name, branch: deal.seller_branch, semester: deal.seller_semester }
    : null;
  const open = deal?.status === "accepted";

  return (
    <div className="marketplace-container">
      <MarketplaceSidebar />

      <div className="marketplace-main">
        <div className="chat-wrap">
          <NavLink to="/deals" className="chat-back">← All deals</NavLink>

          {loading && <p className="market-empty">Loading chat…</p>}

          {deal && (
            <div className="chat-head">
              {deal.product_image ? (
                <img src={deal.product_image} alt={deal.product_title} className="chat-thumb" />
              ) : (
                <div className="chat-thumb deal-img-empty" />
              )}

              <div className="chat-head-text">
                <NavLink to={`/product/${deal.product_id}`} className="deal-title">
                  {deal.product_title}
                </NavLink>
                <p>
                  {iAmSeller ? "Buyer" : "Seller"}: <strong>{other.name}</strong>
                  {(other.branch || other.semester) && (
                    <>
                      {" · "}
                      {[other.branch, other.semester ? `Sem ${other.semester}` : null]
                        .filter(Boolean)
                        .join(" ")}
                    </>
                  )}
                </p>
                <p>
                  Price: <strong>₹{Number(deal.agreed_price ?? deal.product_price)}</strong>
                  {deal.product_location && <> · Pickup: {deal.product_location}</>}
                </p>
              </div>

              <span className={`deal-pill ${deal.status}`}>{STATUS_LABEL[deal.status]}</span>
            </div>
          )}

          {deal && open && (
            <div className="chat-actions">
              {iAmSeller && (
                <button className="deal-btn" onClick={() => act("complete")}>
                  Mark as handed over
                </button>
              )}
              <button className="deal-btn-outline" onClick={() => act("cancel")}>
                Cancel deal
              </button>
            </div>
          )}

          <p className="chat-safety">
            Meet in daylight at a busy campus spot. Do not send money in advance, pay only when you get the item.
          </p>

          <div className="chat-box">
            {messages.map((m) =>
              m.kind === "system" ? (
                <p className="chat-system" key={m.id}>{m.body}</p>
              ) : (
                <div
                  key={m.id}
                  className={`chat-msg ${m.sender_id === user.id ? "mine" : "theirs"}`}
                >
                  <p>{m.body}</p>
                  <span>{formatTime(m.created_at)}</span>
                </div>
              )
            )}
            <div ref={bottomRef} />
          </div>

          {error && <p className="deals-error">{error}</p>}

          {open ? (
            <form className="chat-form" onSubmit={handleSend}>
              <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Type a message…"
                maxLength={1000}
              />
              <button type="submit" className="deal-btn" disabled={sending || !text.trim()}>
                Send
              </button>
            </form>
          ) : (
            deal && <p className="chat-closed">This chat is closed.</p>
          )}
        </div>
      </div>
    </div>
  );
}