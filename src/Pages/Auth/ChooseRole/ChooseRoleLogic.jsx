import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AUTH_PATHS } from "../authPaths.js";

export default function useChooseRole() {
  const navigate = useNavigate();
  const [role, setRole] = useState("user");

  function handleSubmit(e) {
    e.preventDefault();
    navigate(AUTH_PATHS.signUp, { state: { role } });
  }

  return { role, setRole, handleSubmit };
}
