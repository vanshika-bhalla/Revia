import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";
import api, { setAccessTokenGetter } from "../api/api";
import { AuthContext } from "./AuthContextObject.js";

export function AuthProvider({ children }) {
  const navigate = useNavigate();
  const location = useLocation();

  const {
    isAuthenticated,
    isLoading,
    error: auth0Error,
    user: auth0User,
    loginWithRedirect,
    logout: auth0Logout,
    getAccessTokenSilently,
  } = useAuth0();

  const [user, setUser] = useState(null);
  const [profileLoading, setProfileLoading] = useState(false);

  // give the api helper a way to fetch the Auth0 access token
  useEffect(() => {
    setAccessTokenGetter(() =>
      getAccessTokenSilently({
        authorizationParams: {
          audience: import.meta.env.VITE_AUTH0_AUDIENCE,
        },
      })
    );

    return () => setAccessTokenGetter(null);
  }, [getAccessTokenSilently]);

  // if Auth0 denies the login, show the reason on /auth
  useEffect(() => {
    if (auth0Error) {
      navigate("/auth", {
        replace: true,
        state: { authError: auth0Error.message },
      });
    }
  }, [auth0Error, navigate]);

 
  useEffect(() => {
    let cancelled = false;

    async function loadProfile() {
      if (!isAuthenticated) {
        setUser(null);
        setProfileLoading(false);
        return;
      }

      setProfileLoading(true);

      try {
        const response = await api.get("/auth/me");
        if (!cancelled) setUser(response.data.user);
      } catch (error) {
        console.error("Failed to load Revia profile:", error);
        if (!cancelled) setUser(null);
      } finally {
        if (!cancelled) setProfileLoading(false);
      }
    }

    if (!isLoading) loadProfile();

    return () => {
      cancelled = true;
    };
  }, [isAuthenticated, isLoading]);

  useEffect(() => {
    if (!user) return;

       const incomplete = user.role !== "admin" && (!user.branch || !user.semester);
    if (incomplete && location.pathname !== "/profile") {
      navigate("/profile", { replace: true, state: { completeProfile: true } });
    }
  }, [user, location.pathname, navigate]);

  useEffect(() => {
    if (!user) return;
    if (sessionStorage.getItem("revia-just-logged-in")) {
      sessionStorage.removeItem("revia-just-logged-in");
      if (user.role === "admin") navigate("/admin", { replace: true });
    }
  }, [user, navigate]);

  function login() {
     sessionStorage.setItem("revia-just-logged-in", "1");
    return loginWithRedirect({
      appState: { returnTo: "/marketplace" },
      authorizationParams: {
        audience: import.meta.env.VITE_AUTH0_AUDIENCE,
        connection: "google-oauth2",
        prompt: "select_account",
      },
    });
  }

  function logout() {
    setUser(null);

    return auth0Logout({
      logoutParams: {
        returnTo: window.location.origin,
      },
    });
  }

  function switchAccount() {
    setUser(null);

    return auth0Logout({
      logoutParams: {
        returnTo: window.location.origin,
        federated: true,
      },
    });
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        setUser,
        loading: isLoading || profileLoading,
        isAuthenticated,
        login,
        logout,
        switchAccount,
        auth0User,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}