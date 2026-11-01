
import { useContext } from "react";
import { AuthContext } from "./AuthContent.jsx";

export function useAuth() {
  return useContext(AuthContext);
}
