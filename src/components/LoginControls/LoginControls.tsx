import { useAuth } from "../../auth/useAuth";

export default function LoginControls() {
  const { isLoggedIn, login, logout } = useAuth();

  return (
    <div>
      <button
        className="btn"
        onClick={() => (isLoggedIn ? logout() : login())}
        aria-label={isLoggedIn ? "Logout" : "Login"}
      >
        {isLoggedIn ? "Logout" : "Login"}
      </button>
    </div>
  );
}
