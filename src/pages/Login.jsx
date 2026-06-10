import { useState } from "react";
import { useNavigate } from "react-router-dom";
import loginImage from "../assets/login.svg";

function Login() {
  const navigate = useNavigate();

  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = e => {
    e.preventDefault();
    localStorage.setItem("token", "demo-token");
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-[#f3f4f6] p-4">
      <div className="max-w-7xl mx-auto bg-white rounded-xl overflow-hidden min-h-[95vh] grid md:grid-cols-2 shadow-sm">
        <div className="bg-[#eef2f7] flex items-center justify-center p-10">
          <img
            src={loginImage}
            alt="Login"
            className="w-full max-w-lg"
          />
        </div>

        <div className="flex items-center justify-center p-8">
          <form
            onSubmit={handleSubmit}
            className="w-full max-w-md"
          >
            <h1 className="text-3xl font-bold text-blue-600 mb-8">
              PrepRoute
            </h1>

            <h2 className="text-2xl font-semibold mb-2">
              Login
            </h2>

            <p className="text-gray-500 text-sm mb-8">
              Use your company provided Login credentials
            </p>

            <div className="mb-5">
              <label className="block mb-2 text-sm font-medium">
                User ID
              </label>

              <input
                type="text"
                placeholder="Enter User ID"
                value={userId}
                onChange={e => setUserId(e.target.value)}
                className="w-full border border-gray-300 rounded-lg p-3 outline-none"
              />
            </div>

            <div className="mb-3">
              <label className="block mb-2 text-sm font-medium">
                Password
              </label>

              <input
                type="password"
                placeholder="Enter Password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full border border-gray-300 rounded-lg p-3 outline-none"
              />
            </div>

            <p className="text-blue-600 text-sm mb-8 cursor-pointer">
              Forgot password?
            </p>

            <button
              type="submit"
              className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-lg"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;