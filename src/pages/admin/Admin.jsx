import "./Admin.css";
import "../Marketplace/Marketplace.css";
import { useCallback, useEffect, useState } from "react";
import { MarketplaceSidebar } from "../../components/MarketplaceSidebar/MarketplaceSidebar";
import api, { errorMessage } from "../../api/api";

const REVIEW_LABEL = { pending: "Pending", approved: "Live", rejected: "Rejected" };

export function Admin() {
  const [tab, setTab] = useState("overview");
  const [stats, setStats] = useState(null);
  const [filter, setFilter] = useState("pending");
  const [listings, setListings] = useState([]);
  const [users, setUsers] = useState([]);
  const [rejectId, setRejectId] = useState(null);
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const loadStats = useCallback(() => {
    api.get("/admin/stats")
      .then((res) => setStats(res.data))
      .catch((err) => setError(errorMessage(err, "Could not load stats")));
  }, []);

  const loadListings = useCallback(() => {
    api.get("/admin/listings", { params: { review: filter } })
      .then((res) => setListings(res.data.products || []))
      .catch((err) => setError(errorMessage(err, "Could not load listings")));
  }, [filter]);

  const loadUsers = useCallback(() => {
    api.get("/admin/users")
      .then((res) => setUsers(res.data.users || []))
      .catch((err) => setError(errorMessage(err, "Could not load users")));
  }, []);

  useEffect(() => { loadStats(); }, [loadStats]);
  useEffect(() => { if (tab === "listings") loadListings(); }, [tab, loadListings]);
  useEffect(() => { if (tab === "users") loadUsers(); }, [tab, loadUsers]);

  async function approve(id) {
    setBusy(true);
    setError("");
    try {
      await api.patch(`/admin/listings/${id}/approve`);
      loadListings();
      loadStats();
    } catch (err) {
      setError(errorMessage(err, "Could not approve"));
    } finally {
      setBusy(false);
    }
  }

  async function reject(id) {
    setBusy(true);
    setError("");
    try {
      await api.patch(`/admin/listings/${id}/reject`, { reason });
      setRejectId(null);
      setReason("");
      loadListings();
      loadStats();
    } catch (err) {
      setError(errorMessage(err, "Could not reject"));
    } finally {
      setBusy(false);
    }
  }

  const cards = stats
    ? [
        ["Students", stats.users],
        ["Waiting for review", stats.listings.pending || 0],
        ["Live listings", stats.listings.approved || 0],
        ["Rejected", stats.listings.rejected || 0],
        ["Items sold", stats.sales.sold || 0],
        ["Deals completed", stats.deals.completed || 0],
      ]
    : [];

  return (
    <div className="marketplace-container">
      <MarketplaceSidebar />

      <div className="marketplace-main">
        <div className="admin-wrap">
          <h1>Admin Panel</h1>
          <p className="admin-sub">Review new listings and keep the marketplace clean.</p>

          <div className="admin-tabs">
            {[
              ["overview", "Overview"],
              ["listings", "Listings"],
              ["users", "Students"],
            ].map(([key, label]) => (
              <button key={key} className={tab === key ? "active" : ""} onClick={() => setTab(key)}>
                {label}
                {key === "listings" && stats?.listings.pending > 0 && (
                  <span className="admin-count">{stats.listings.pending}</span>
                )}
              </button>
            ))}
          </div>

          {error && <p className="admin-error">{error}</p>}

          {tab === "overview" && (
            <div className="admin-cards">
              {cards.map(([label, value]) => (
                <div className="admin-card" key={label}>
                  <strong>{value}</strong>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          )}

          {tab === "listings" && (
            <>
              <div className="admin-filter">
                <label>Show</label>
                <select value={filter} onChange={(e) => setFilter(e.target.value)}>
                  <option value="pending">Waiting for review</option>
                  <option value="approved">Live</option>
                  <option value="rejected">Rejected</option>
                  <option value="all">All</option>
                </select>
              </div>

              {listings.length === 0 && <p className="market-empty">No listings here.</p>}

              <div className="admin-list">
                {listings.map((p) => (
                  <div className="admin-item" key={p.id}>
                    {p.image_url ? (
                      <img src={p.image_url} alt={p.title} className="admin-img" />
                    ) : (
                      <div className="admin-img admin-img-empty">No image</div>
                    )}

                    <div className="admin-item-body">
                      <div className="admin-item-top">
                        <strong>{p.title}</strong>
                        <span className={`admin-pill ${p.review_status}`}>
                          {REVIEW_LABEL[p.review_status]}
                        </span>
                      </div>

                      <p className="admin-meta">
                        ₹{Number(p.price)} · {p.category} · {p.item_condition}
                        {p.location && <> · Pickup: {p.location}</>}
                      </p>
                      <p className="admin-meta">
                        Seller: {p.seller_name} ({p.seller_email})
                        {(p.seller_branch || p.seller_semester) && (
                          <> · {[p.seller_branch, p.seller_semester ? `Sem ${p.seller_semester}` : null].filter(Boolean).join(" ")}</>
                        )}
                      </p>
                      {p.description && <p className="admin-desc">{p.description}</p>}
                      {p.review_status === "rejected" && p.reject_reason && (
                        <p className="admin-reason">Reason given: {p.reject_reason}</p>
                      )}

                      {rejectId === p.id ? (
                        <div className="admin-reject-box">
                          <input
                            value={reason}
                            onChange={(e) => setReason(e.target.value)}
                            placeholder="Reason for the seller (e.g. blurry photo, wrong category)"
                            maxLength={255}
                          />
                          <button className="admin-btn danger" disabled={busy} onClick={() => reject(p.id)}>
                            Confirm
                          </button>
                          <button className="admin-btn-outline" onClick={() => { setRejectId(null); setReason(""); }}>
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <div className="admin-actions">
                          {p.review_status !== "approved" && (
                            <button className="admin-btn" disabled={busy} onClick={() => approve(p.id)}>
                              Approve
                            </button>
                          )}
                          {p.review_status !== "rejected" && (
                            <button className="admin-btn-outline" onClick={() => { setRejectId(p.id); setReason(""); }}>
                              {p.review_status === "approved" ? "Take down" : "Reject"}
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {tab === "users" && (
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr><th>Name</th><th>Email</th><th>Dept</th><th>Sem</th><th>Role</th><th>Listings</th></tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u.id}>
                      <td>{u.name}</td>
                      <td>{u.email}</td>
                      <td>{u.branch || "-"}</td>
                      <td>{u.semester || "-"}</td>
                      <td>{u.role}</td>
                      <td>{u.listings}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}