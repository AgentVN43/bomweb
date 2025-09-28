import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "./authThunks";
import LoginForm from "./LoginForm";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const authState = useSelector((state) => state.auth);
  const { loading, token, role } = authState;

  useEffect(() => {
    if (token && role) {
      navigate(`/${role}`);
    }
  }, [token, role, navigate]);

  const handleLogin = (values) => {
    dispatch(loginUser(values));
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <LoginForm onSubmit={handleLogin} loading={loading} />
    </div>
  );
}
