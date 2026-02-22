import { useNavigate } from "react-router";

export default function Splash() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header with logo */}
      <div className="p-6">
        <h1 className="text-4xl font-bold" style={{ color: '#4A7C2C' }}>
          AGRO ALERT
        </h1>
      </div>

      {/* Main image */}
      <div className="flex-1 flex items-center justify-center px-6">
        <img
          src="https://images.unsplash.com/photo-1704270269291-378a379249f9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBmYXJtZXIlMjBmYXJtaW5nJTIwdmVnZXRhYmxlc3xlbnwxfHx8fDE3NzE3NDI0MTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Farmer"
          className="w-full max-w-md rounded-lg shadow-lg"
        />
      </div>

      {/* Get Started button */}
      <div className="p-6">
        <button
          onClick={() => navigate('/login')}
          className="w-full py-4 text-white font-semibold rounded-lg"
          style={{ backgroundColor: '#4A7C2C' }}
        >
          GET STARTED
        </button>
      </div>
    </div>
  );
}
