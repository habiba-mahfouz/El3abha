import { useNavigate, useLocation } from "react-router-dom";
import EmptyState from "./EmptyState.jsx";
import Button from "./Button.jsx";

export default function SignInRequired({ title, message, image }) {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <EmptyState title={title} message={message} image={image}>
      <Button
        title="Sign in"
        onClick={() => navigate("/login", { state: { from: location.pathname } })}
        others="mx-auto w-full max-w-[560px] h-[46px] bg-[#2563EB] text-white text-[16px] sm:text-[17px] font-bold rounded-[12px] justify-center hover:opacity-90 transition-opacity"
      />
    </EmptyState>
  );
}