import { useAuth } from "../../Context/Auth/AuthContext.js";

export default function RoleHome({ title }) {
  const { user, logout } = useAuth();

  function handleSignOut() {
    logout();
    window.location.replace("/");
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-[24px]">
      <div className="w-full max-w-[420px] rounded-[20px] border border-[#E2E8F0] bg-white p-[24px] text-center">
        <h1 className="text-[32px] font-bold text-[#17243B]">{title}</h1>
        {user && <p className="mt-[12px] text-[#64748B]">Welcome, {user.name}</p>}
        <button
          type="button"
          onClick={handleSignOut}
          className="mt-[24px] h-[44px] w-full rounded-[10px] bg-[#2563EB] text-white font-bold"
        >
          Sign out
        </button>
      </div>
    </main>
  );
}
