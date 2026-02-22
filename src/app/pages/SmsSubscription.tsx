import { useState } from "react";
import { useNavigate } from "react-router";
import { Phone } from "lucide-react";

export default function SmsSubscription() {
  const navigate = useNavigate();
  const [phoneNumber, setPhoneNumber] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/home');
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6" style={{ backgroundColor: '#FF8C00' }}>
      <div className="w-full max-w-md bg-white rounded-2xl p-8 shadow-xl">
        {/* Header */}
        <h1 className="text-3xl font-bold text-center mb-2" style={{ color: '#FF8C00' }}>
          SMS Alerts
        </h1>
        <p className="text-center text-gray-700 mb-8">
          Receive agro alerts via text message
        </p>

        {/* Form */}
        <form onSubmit={handleSubscribe} className="space-y-6">
          <div>
            <label className="block font-semibold mb-3 text-gray-800">
              Phone number
            </label>
            <div className="relative">
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-600" />
              <input
                type="tel"
                placeholder="Enter phone number"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                className="w-full py-4 pl-12 pr-4 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-orange-500"
              />
            </div>
          </div>

          {/* Subscribe Button */}
          <button
            type="submit"
            className="w-full py-4 text-white font-bold rounded-lg text-lg"
            style={{ backgroundColor: '#FF8C00' }}
          >
            Subscribe
          </button>
        </form>
      </div>
    </div>
  );
}
