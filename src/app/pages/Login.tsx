import { useState } from "react";
import { useNavigate } from "react-router";
import { Mail } from "lucide-react";

export default function Login() {
  const navigate = useNavigate();
  const [phoneNumber, setPhoneNumber] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/home');
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        {/* Logo */}
        <h1 className="text-5xl font-bold text-center mb-12" style={{ color: '#4A7C2C' }}>
          Agro Alert
        </h1>

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-6">
          {/* Phone Number */}
          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2">
              <div className="w-5 h-5 border-2 border-black rounded"></div>
            </div>
            <input
              type="tel"
              placeholder="Phone number"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              className="w-full py-4 pl-12 pr-4 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-green-600"
            />
          </div>

          {/* Password */}
          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2">
              <div className="w-5 h-5 border-2 border-black rounded"></div>
            </div>
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full py-4 pl-12 pr-4 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-green-600"
            />
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full py-4 text-white font-semibold rounded-lg"
            style={{ backgroundColor: '#FF8C00' }}
          >
            Log in
          </button>

          {/* Sign up link */}
          <div className="text-center">
            <button
              type="button"
              onClick={() => navigate('/signup')}
              className="font-semibold"
              style={{ color: '#FF8C00' }}
            >
              Sign up
            </button>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-px bg-gray-300"></div>
            <span className="text-gray-500">or</span>
            <div className="flex-1 h-px bg-gray-300"></div>
          </div>

          {/* SMS Login */}
          <button
            type="button"
            onClick={() => navigate('/sms-subscription')}
            className="w-full py-3 border-2 border-gray-300 rounded-lg flex items-center justify-center gap-2 hover:bg-gray-50"
          >
            <Mail className="w-5 h-5" />
            <span>Log in with SMS</span>
          </button>
        </form>
      </div>
    </div>
  );
}
