import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import "./index.css";
import App from "./App.jsx";
import { AuthProvider } from "./context/AuthContent.jsx";
import { Auth0WithRouter } from "./Auth0WithRouter.jsx";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Auth0WithRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </Auth0WithRouter>
  </BrowserRouter>
);