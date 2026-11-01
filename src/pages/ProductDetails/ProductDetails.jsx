import "./ProductDetails.css";
import "../Marketplace/Marketplace.css";
import { useEffect, useState } from "react";
import { useParams, useNavigate, NavLink } from "react-router-dom";
import { MarketplaceSidebar } from "../../components/MarketplaceSidebar/MarketplaceSidebar";
import { useAuth } from "../../context/useAuth";
import api, { errorMessage } from "../../api/api";

export function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  const [myDeal, setMyDeal] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [note, setNote] = useState("");
  const [offer, setOffer] = useState("");
  const [sending, setSending] = useState(false);
  const [reqError, setReqError] = useState("");

  useEffect(() => {
    api
      .get(`/products/${id}`)
      .then((res) => setProduct(res.data.product))
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false));
  }, [id]);

  // my own request for this product (if I made one)
  useEffect(() => {
    if (!isAuthenticated) return;
    api
      .get(`/deals/for-product/${id}`)
      .then((res) => setMyDeal(res.data.deal))
      .catch(() => setMyDeal(null));
  }, [id, isAuthenticated]);

  function startRequest() {
    if (!isAuthenticated) {
      navigate("/auth");
      return;
    }
    setReqError("");
    setShowForm(true);
  }

  async function sendRequest(e) {
    e.preventDefault();
    setSending(true);
    setReqError("");
    try {
      const res = await api.post("/deals", {
        productId: product.id,
        note,
        offerPrice: offer || undefined,
      });
      setMyDeal(res.data.deal);
      setShowForm(false);
      setNote("");
      setOffer("");
    } catch (err) {
      setReqError(errorMessage(err, "Could not send the request"));
    } finally {
      setSending(false);
    }
  }

  async function cancelRequest() {
    setReqError("");
    try {
      const res = await api.patch(`/deals/${myDeal.id}/cancel`);
      setMyDeal(res.data.deal);
    } catch (err) {
      setReqError(errorMessage(err, "Could not cancel the request"));
    }
  }

  function renderBuySection() {
    const isMine = user && product.seller_id === user.id;
    const dealStatus = myDeal?.status;

    
    if (user?.role === "admin") {
      return <p className="pd-note">Admins moderate the marketplace and cannot buy or sell.</p>;
    }

    if (isMine) {
      return (
        <p className="pd-note">
          This is your listing. Manage requests from <NavLink to="/deals">Deals &amp; Messages</NavLink>.
        </p>
      );
    }

    if (product.status === "sold") {
      return <p className="pd-note pd-note-bad">This item has been sold.</p>;
    }

    if (dealStatus === "requested") {
      return (
        <div className="pd-buy">
          <p className="pd-note pd-note-ok">Request sent. Waiting for the seller to accept.</p>
          <button className="pd-btn-outline" onClick={cancelRequest}>Cancel request</button>
        </div>
      );
    }

    if (dealStatus === "accepted") {
      return (
        <div className="pd-buy">
          <p className="pd-note pd-note-ok">The seller accepted your request. Chat to fix the meetup.</p>
          <NavLink to={`/deals/${myDeal.id}`} className="pd-btn">Open chat</NavLink>
        </div>
      );
    }

    if (product.status === "reserved") {
      return <p className="pd-note">This item is reserved for another buyer right now.</p>;
    }

    if (showForm) {
      return (
        <form className="pd-request-form" onSubmit={sendRequest}>
          <label>Message to the seller (optional)</label>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            maxLength={300}
            rows={3}
            placeholder="e.g. I need it for the exam next week"
          />

          {product.negotiable ? (
            <>
              <label>Your offer in ₹ (optional, up to ₹{Number(product.price)})</label>
              <input
                type="number"
                min="1"
                max={Number(product.price)}
                value={offer}
                onChange={(e) => setOffer(e.target.value)}
                placeholder={`Leave empty to pay ₹${Number(product.price)}`}
              />
            </>
          ) : null}

          {reqError && <p className="pd-error">{reqError}</p>}

          <div className="pd-form-actions">
            <button type="button" className="pd-btn-outline" onClick={() => setShowForm(false)}>
              Cancel
            </button>
            <button type="submit" className="pd-btn" disabled={sending}>
              {sending ? "Sending…" : "Send request"}
            </button>
          </div>
        </form>
      );
    }

    return (
      <div className="pd-buy">
        {dealStatus === "declined" && (
          <p className="pd-note">Your earlier request was declined. You can request again.</p>
        )}
        {reqError && <p className="pd-error">{reqError}</p>}
        <button className="pd-btn" onClick={startRequest}>Request to buy</button>
      </div>
    );
  }

  return (
    <div className="marketplace-container">
      <MarketplaceSidebar />

      <div className="marketplace-main">
        <div className="pd-wrap">
          <button className="pd-back" onClick={() => navigate("/marketplace")}>
            ← Back to Marketplace
          </button>

          {loading && <p className="market-empty">Loading product…</p>}
          {notFound && !loading && <p className="market-empty">This product could not be found.</p>}

          {product && (
            <div className="pd-grid">
              <div className="pd-image-box">
                {product.image_url ? (
                  <img src={product.image_url} alt={product.title} className="pd-image" />
                ) : (
                  <div className="pd-image pd-image-empty">No image</div>
                )}
              </div>

              <div className="pd-info">
                <span className="pd-tag">{product.category}</span>
                {product.status === "reserved" && <span className="pd-tag pd-tag-warn">Reserved</span>}
                {product.status === "sold" && <span className="pd-tag pd-tag-warn">Sold</span>}
                <h1>{product.title}</h1>

                <div className="pd-price-row">
                  <span className="pd-price">₹{Number(product.price)}</span>
                  {product.negotiable ? <span className="pd-negotiable">Negotiable</span> : null}
                </div>

                <div className="pd-facts">
                  <div><span>Condition</span><strong>{product.item_condition}</strong></div>
                  <div><span>Department</span><strong>{product.department || "—"}</strong></div>
                  <div><span>Pickup</span><strong>{product.location || "—"}</strong></div>
                  <div>
                    <span>Listed on</span>
                    <strong>{new Date(product.created_at).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</strong>
                  </div>
                </div>

                {renderBuySection()}

                {product.description && (
                  <div className="pd-desc">
                    <h3>Description</h3>
                    <p>{product.description}</p>
                  </div>
                )}

                <div className="pd-seller">
                  <h3>Seller</h3>
                  <div className="pd-seller-row">
                    {product.seller_image ? (
                      <img src={product.seller_image} alt={product.seller_name} className="pd-seller-avatar" />
                    ) : (
                      <div className="pd-seller-avatar pd-seller-fallback">
                        {(product.seller_name || "?").charAt(0).toUpperCase()}
                      </div>
                    )}
                    <div>
                      <strong>{product.seller_name}</strong>
                      <p>
                        {[product.seller_branch, product.seller_semester ? `Semester ${product.seller_semester}` : null]
                          .filter(Boolean).join(" · ") || "Verified student"}
                      </p>
                      <p>
                        {product.seller_total_listings} listing{product.seller_total_listings === 1 ? "" : "s"} · Member since{" "}
                        {new Date(product.seller_since).toLocaleDateString("en-IN", { month: "short", year: "numeric" })}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}