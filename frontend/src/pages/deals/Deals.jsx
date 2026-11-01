import "./Deals.css";
import "../Marketplace/Marketplace.css";
import { useCallback, useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { MarketplaceSidebar } from "../../components/MarketplaceSidebar/MarketplaceSidebar";
import { useAuth } from "../../context/useAuth";
import api, { errorMessage } from "../../api/api";

const STATUS_LABEL = {
  requested: "Pending",
  accepted: "Accepted",
  completed: "Completed",
  declined: "Declined",
  cancelled: "Cancelled",
};

export function Deals() {
  const { user } = useAuth();
  const [deals, setDeals] = useState([]);
  const [tab, setTab] = useState("received");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState(null);

  const load = useCallback(() => {
    return api
      .get("/deals")
      .then((res) => setDeals(res.data.deals || []))
      .catch((err) => setError(errorMessage(err, "Could not load your deals")))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    load();
    const timer = setInterval(load, 10000); // pick up new requests
    return () => clearInterval(timer);
  }, [load]);

  async function act(dealId, action) {
    setBusyId(dealId);
    setError("");
    try {
      await api.patch(`/deals/${dealId}/${action}`);
      await load();
    } catch (err) {
      setError(errorMessage(err, "Action failed"));
    } finally {
      setBusyId(null);
    }
  }

  if (!user) return null;

  const received = deals.filter((d) => d.seller_id === user.id);
  const sent = deals.filter((d) => d.buyer_id === user.id);
  const pendingCount = received.filter((d) => d.status === "requested").length;
  const list = tab === "received" ? received : sent;

  return (
    <div className="marketplace-container">
      <MarketplaceSidebar />

      <div className="marketplace-main">
        <div className="deals-wrap">
          <h1>Deals &amp; Messages</h1>
          <p className="deals-sub">
            Requests for your items, your own requests, and the chats for accepted deals.
          </p>

          <div className="deals-tabs">
            <button
              className={tab === "received" ? "active" : ""}
              onClick={() => setTab("received")}
            >
              Requests for my items
              {pendingCount > 0 && <span className="deals-count">{pendingCount}</span>}
            </button>
            <button
              className={tab === "sent" ? "active" : ""}
              onClick={() => setTab("sent")}
            >
              My requests
            </button>
          </div>

          {error && <p className="deals-error">{error}</p>}
          {loading && <p className="market-empty">Loading…</p>}

          {!loading && list.length === 0 && (
            <p className="market-empty">
              {tab === "received"
                ? "No one has requested your items yet."
                : "You have not requested any item yet."}{" "}
              <NavLink to="/marketplace">Browse the marketplace</NavLink>
            </p>
          )}

          <div className="deals-list">
            {list.map((d) => {
              const iAmSeller = d.seller_id === user.id;
              const other = iAmSeller
                ? { name: d.buyer_name, branch: d.buyer_branch, semester: d.buyer_semester }
                : { name: d.seller_name, branch: d.seller_branch, semester: d.seller_semester };
              const price = d.agreed_price ?? d.offer_price ?? d.product_price;
              const busy = busyId === d.id;

              return (
                <div className="deal-card" key={d.id}>
                  {d.product_image ? (
                    <img src={d.product_image} alt={d.product_title} className="deal-img" />
                  ) : (
                    <div className="deal-img deal-img-empty">No image</div>
                  )}

                  <div className="deal-body">
                    <div className="deal-top">
                      <NavLink to={`/product/${d.product_id}`} className="deal-title">
                        {d.product_title}
                      </NavLink>
                      <span className={`deal-pill ${d.status}`}>{STATUS_LABEL[d.status]}</span>
                    </div>

                    <p className="deal-meta">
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

                    <p className="deal-meta">
                      {d.status === "requested" && d.offer_price
                        ? <>Offer: <strong>₹{Number(d.offer_price)}</strong> (listed ₹{Number(d.product_price)})</>
                        : <>Price: <strong>₹{Number(price)}</strong></>}
                    </p>

                    {d.note && <p className="deal-note">"{d.note}"</p>}

                    <div className="deal-actions">
                      {iAmSeller && d.status === "requested" && (
                        <>
                          <button className="deal-btn" disabled={busy} onClick={() => act(d.id, "accept")}>
                            Accept
                          </button>
                          <button className="deal-btn-outline" disabled={busy} onClick={() => act(d.id, "decline")}>
                            Decline
                          </button>
                        </>
                      )}

                      {!iAmSeller && d.status === "requested" && (
                        <button className="deal-btn-outline" disabled={busy} onClick={() => act(d.id, "cancel")}>
                          Cancel request
                        </button>
                      )}

                      {d.status === "accepted" && (
                        <NavLink to={`/deals/${d.id}`} className="deal-btn">
                          Open chat
                        </NavLink>
                      )}

                      {(d.status === "completed" || d.status === "cancelled") && d.last_message && (
                        <NavLink to={`/deals/${d.id}`} className="deal-btn-outline">
                          View chat
                        </NavLink>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}