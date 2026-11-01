import "./Profile.css";
import "../Marketplace/Marketplace.css";
import { useEffect, useState } from "react";
import { useNavigate, NavLink, useLocation } from "react-router-dom";
import { MarketplaceSidebar } from "../../components/MarketplaceSidebar/MarketplaceSidebar";
import { useAuth } from "../../context/useAuth";
import api, { errorMessage } from "../../api/api";

export function Profile() {
  const { user, setUser, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // admins only moderate: no department, semester or listings for them
  const isAdmin = user?.role === "admin";
  const incomplete = !isAdmin && (!user?.branch || !user?.semester);

  const [editing, setEditing] = useState(incomplete || !!location.state?.completeProfile);
  const [form, setForm] = useState(() => ({
    name: user?.name || "",
    branch: user?.branch || "",
    semester: user?.semester || "",
  }));
  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });
  const [myListings, setMyListings] = useState([]);

  useEffect(() => {
    if (!user || user.role === "admin") return;
    api
      .get("/products/mine")
      .then((res) => setMyListings(res.data.products || []))
      .catch(() => setMyListings([]));
  }, [user]);

  function startEdit() {
    setForm({
      name: user.name || "",
      branch: user.branch || "",
      semester: user.semester || "",
    });
    setPreview("");
    setImageFile(null);
    setMessage({ type: "", text: "" });
    setEditing(true);
  }

  function handleFile(e) {
    const file = e.target.files[0];
    if (!file) return;
    setImageFile(file);
    setPreview(URL.createObjectURL(file));
  }

  async function handleSave(e) {
    e.preventDefault();
    setMessage({ type: "", text: "" });

    const name = form.name.trim();
    const branch = form.branch.trim();

    if (!name || (!isAdmin && (!branch || !form.semester))) {
      setMessage({
        type: "error",
        text: isAdmin
          ? "Name is required"
          : "Name, department and semester are required",
      });
      return;
    }

    const wasIncomplete = incomplete;
    setSaving(true);

    try {
      let profileImage;
      if (imageFile) {
        const data = new FormData();
        data.append("image", imageFile);
        const up = await api.post("/products/upload-image?folder=profiles", data);
        profileImage = up.data.imageUrl;
      }

            const res = await api.put("/auth/profile", {
        name,
        branch,
        ...(form.semester ? { semester: Number(form.semester) } : {}),
        ...(profileImage ? { profileImage } : {}),
      });

      setUser(res.data.user);
      setEditing(false);

      if (wasIncomplete) {
        navigate("/marketplace", { replace: true });
      } else {
        setMessage({ type: "success", text: "Profile updated successfully" });
      }
    } catch (err) {
      setMessage({ type: "error", text: errorMessage(err, "Failed to update profile") });
    } finally {
      setSaving(false);
    }
  }

  function handleLogout() {
    logout();
    navigate("/");
  }

  if (!user) return null;

  const initial = (user.name || "?").charAt(0).toUpperCase();
  const avatar = preview || user.profile_image;

  return (
    <div className="marketplace-container">
      <MarketplaceSidebar />

      <div className="marketplace-main">
        <div className="profile-wrap">
          <div className="profile-card">
            <div className="profile-head">
              {avatar ? (
                <img src={avatar} alt={user.name} className="profile-avatar" />
              ) : (
                <div className="profile-avatar profile-avatar-fallback">{initial}</div>
              )}

              <div className="profile-head-text">
                <h1>{user.name}</h1>
                <p>{user.email}</p>
              </div>

              {!editing && (
                <button className="profile-btn-outline" onClick={startEdit}>Edit Profile</button>
              )}
            </div>

            {incomplete && (
              <p className="profile-msg success">
                Welcome to Revia! Department and semester are required. Please fill them to continue.
              </p>
            )}

            {location.state?.submitted && !message.text && (
              <p className="profile-msg success">
                Your listing was submitted. It will appear in the marketplace once an admin approves it.
              </p>
            )}

            {message.text && (
              <p className={`profile-msg ${message.type}`}>{message.text}</p>
            )}

            {!editing ? (
              <div className="profile-details">
                {isAdmin ? (
                  <div><span>Role</span><strong>Admin (moderator)</strong></div>
                ) : (
                  <>
                    <div><span>Department</span><strong>{user.branch || "Not added"}</strong></div>
                    <div><span>Semester</span><strong>{user.semester || "Not added"}</strong></div>
                  </>
                )}
                <div><span>College Email</span><strong>{user.email}</strong></div>
                <div>
                  <span>Member since</span>
                  <strong>{new Date(user.created_at).toLocaleDateString("en-IN", { month: "short", year: "numeric" })}</strong>
                </div>
              </div>
            ) : (
              <form className="profile-form" onSubmit={handleSave}>
                <label>Profile Photo (optional)</label>
                <input type="file" accept="image/*" onChange={handleFile} />

                <label>Full Name *</label>
                <input name="name" value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })} required />

                                <div className="profile-form-row">
                  <div>
                    <label>Department{isAdmin ? " (optional)" : " *"}</label>
                    <input name="branch" value={form.branch}
                      placeholder={isAdmin ? "e.g. Principal, HOD, CSE" : "e.g. CSE"}
                      onChange={(e) => setForm({ ...form, branch: e.target.value })}
                      required={!isAdmin} />
                  </div>
                  <div>
                    <label>Semester{isAdmin ? " (optional)" : " *"}</label>
                    <select value={form.semester} required={!isAdmin}
                      onChange={(e) => setForm({ ...form, semester: e.target.value })}>
                      <option value="">{isAdmin ? "Not applicable" : "Select"}</option>
                      {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <label>Email</label>
                <input value={user.email} disabled />

                <div className="profile-actions">
                  {!incomplete && (
                    <button type="button" className="profile-btn-outline" onClick={() => setEditing(false)}>
                      Cancel
                    </button>
                  )}
                  <button type="submit" className="profile-btn" disabled={saving}>
                    {saving ? "Saving…" : "Save Changes"}
                  </button>
                </div>
              </form>
            )}

            {(!editing || incomplete) && (
              <button className="profile-logout" onClick={handleLogout}>Logout</button>
            )}
          </div>

          {isAdmin ? (
            <p className="profile-empty">
              You are an admin. Review listings from the <NavLink to="/admin">Admin Panel</NavLink>.
            </p>
          ) : (
            <>
              <h2 className="profile-section-title">My Listings ({myListings.length})</h2>

              {myListings.length === 0 ? (
                <p className="profile-empty">
                  You haven't listed anything yet. <NavLink to="/sell">Sell your first item</NavLink>
                </p>
              ) : (
                <div className="profile-listings">
                  {myListings.map((item) => (
                    <div
                      className="market-card"
                      key={item.id}
                      onClick={() => item.review_status === "approved" && navigate(`/product/${item.id}`)}
                    >
                      {item.image_url && (
                        <img src={item.image_url} alt={item.title} className="market-product-image" />
                      )}
                      <p className="market-product-name">{item.title}</p>
                      <span className={`profile-status ${item.review_status}`}>
                        {item.review_status === "pending" && "Waiting for review"}
                        {item.review_status === "approved" && (item.status === "available" ? "Live" : item.status === "reserved" ? "Reserved" : "Sold")}
                        {item.review_status === "rejected" && "Rejected"}
                      </span>
                      {item.review_status === "rejected" && item.reject_reason && (
                        <p className="profile-reject">Reason: {item.reject_reason}</p>
                      )}
                      <div className="market-price-section">
                        <span className="market-price">₹{Number(item.price)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}