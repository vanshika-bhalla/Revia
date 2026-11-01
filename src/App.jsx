import { Home } from './pages/Home/Home'
import './App.css';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Auth } from './pages/auth/Auth';
import { Marketplace } from './pages/Marketplace/Marketplace';
import { Sell } from './pages/sell/Sell';
import { Profile } from './pages/profile/Profile';
import { ProductDetails } from './pages/ProductDetails/ProductDetails';
import { Deals } from './pages/deals/Deals';
import { Chat } from './pages/deals/Chat';
import { Admin } from './pages/admin/Admin';
import { ProtectedRoute } from './components/ProtectRoute';
import { AdminRoute } from './components/AdminRoute';
import Notifications from "./pages/Notification";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/auth" element={<Auth />} />
      <Route path="/sign" element={<Navigate to="/auth" replace />} />
      <Route path="/marketplace" element={<Marketplace />} />
      <Route path="/product/:id" element={<ProductDetails />} />
      <Route path="/sell" element={<ProtectedRoute><Sell /></ProtectedRoute>} />
      <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
      <Route path="/deals" element={<ProtectedRoute><Deals /></ProtectedRoute>} />
      <Route path="/deals/:id" element={<ProtectedRoute><Chat /></ProtectedRoute>} />
      <Route path="/msg" element={<Navigate to="/deals" replace />} />
      <Route path="/admin" element={<AdminRoute><Admin /></AdminRoute>} />
      <Route
  path="/notifications"
  element={
    <ProtectedRoute>
      <Notifications />
    </ProtectedRoute>
  }
/>
    </Routes>
  )
}

export default App;