import { useState } from "react";
import { useNavigate } from "react-router";
import { User, Phone, Lock } from "lucide-react";

export default function SignUp() {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/home');
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold" style={{ color: '#4A7C2C' }}>
            Agro Alert
          </h1>
          <h2 className="text-2xl font-bold mt-2">
            Create Account
          </h2>
        </div>

        {/* Form */}
        <form onSubmit={handleSignUp} className="space-y-4">
          {/* Full Name */}
          <div className="relative">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-600" />
            <input
              type="text"
              placeholder="Full Name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full py-4 pl-12 pr-4 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-green-600"
            />
          </div>

          {/* Phone Number */}
          <div className="relative">
            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-600" />
            <input
              type="tel"
              placeholder="Phone Number"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              className="w-full py-4 pl-12 pr-4 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-green-600"
            />
          </div>

          {/* Password */}
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-600" />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full py-4 pl-12 pr-4 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-green-600"
            />
          </div>

          {/* Confirm Password */}
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-600" />
            <input
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full py-4 pl-12 pr-4 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-green-600"
            />
          </div>

          {/* Sign Up Button */}
          <button
            type="submit"
            className="w-full py-4 text-white font-semibold rounded-lg"
            style={{ backgroundColor: '#4CAF50' }}
          >
            Sign Up
          </button>

          {/* Login link */}
          <div className="text-center text-sm">
            <span>Already have an account? </span>
            <button
              type="button"
              onClick={() => navigate('/login')}
              className="font-semibold"
              style={{ color: '#4CAF50' }}
            >
              login
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
