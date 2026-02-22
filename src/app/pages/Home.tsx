import { useNavigate } from "react-router";
import { Home as HomeIcon, Bell, Cloud, Sprout, AlertTriangle, DollarSign, FileText, MessageCircle } from "lucide-react";

export default function Home() {
  const navigate = useNavigate();

  const alerts = [
    {
      id: 1,
      icon: "⚠️",
      title: "Heavy rainfall warning",
      description: "Flood risk high in next 24 hours.",
      color: "#FFA726"
    },
    {
      id: 2,
      icon: "💧",
      title: "Dry conditions continuing",
      description: "Consider water consumption and irrigation.",
      color: "#FF8C00"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="p-6 text-white" style={{ backgroundColor: '#4CAF50' }}>
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-2xl font-bold">Agro Alert</h1>
          <div className="flex gap-2">
            <button 
              onClick={() => navigate('/language-settings')}
              className="px-4 py-1 bg-white text-green-700 rounded-full text-sm font-semibold"
            >
              English
            </button>
          </div>
        </div>
        <p className="text-green-100">
          Welcome, Farmer Miriam!<br />
          Your farming assistant is here to help you make informed decisions.
        </p>
      </div>

      {/* Weather Widget */}
      <div className="mx-6 -mt-4 bg-white rounded-xl shadow-lg p-6">
        <div className="flex justify-around items-center">
          <div className="text-center">
            <div className="text-4xl mb-2">🌡️</div>
            <div className="text-2xl font-bold">28°C</div>
            <div className="text-sm text-gray-600">Temperature</div>
          </div>
          <div className="text-center">
            <div className="text-4xl mb-2">💧</div>
            <div className="text-2xl font-bold">65%</div>
            <div className="text-sm text-gray-600">Humidity</div>
          </div>
        </div>
      </div>

      {/* Recent Alerts */}
      <div className="p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Recent Alerts</h2>
          <button
            onClick={() => navigate('/climate-alerts')}
            className="text-green-600 font-semibold"
          >
            View All Alerts
          </button>
        </div>

        <div className="space-y-3">
          {alerts.map((alert) => (
            <div
              key={alert.id}
              className="p-4 rounded-lg text-white"
              style={{ backgroundColor: alert.color }}
            >
              <div className="flex items-start gap-3">
                <span className="text-2xl">{alert.icon}</span>
                <div className="flex-1">
                  <h3 className="font-bold mb-1">{alert.title}</h3>
                  <p className="text-sm opacity-90">{alert.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="px-6 pb-24">
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => navigate('/weather')}
            className="bg-white p-6 rounded-xl shadow text-center"
          >
            <Cloud className="w-12 h-12 mx-auto mb-2 text-blue-500" />
            <span className="font-semibold">Weather</span>
          </button>
          <button
            onClick={() => navigate('/farming-tips')}
            className="bg-white p-6 rounded-xl shadow text-center"
          >
            <Sprout className="w-12 h-12 mx-auto mb-2 text-green-500" />
            <span className="font-semibold">Farm Tips</span>
          </button>
          <button
            onClick={() => navigate('/market-prices')}
            className="bg-white p-6 rounded-xl shadow text-center"
          >
            <DollarSign className="w-12 h-12 mx-auto mb-2 text-orange-500" />
            <span className="font-semibold">Market Prices</span>
          </button>
          <button
            onClick={() => navigate('/government-updates')}
            className="bg-white p-6 rounded-xl shadow text-center"
          >
            <FileText className="w-12 h-12 mx-auto mb-2 text-purple-500" />
            <span className="font-semibold">Gov Updates</span>
          </button>
        </div>
      </div>

      {/* Floating Chatbot Button */}
      <button
        onClick={() => navigate('/agro-assistant')}
        className="fixed bottom-24 right-6 w-16 h-16 rounded-full text-white shadow-2xl flex items-center justify-center z-50 hover:scale-110 transition-transform"
        style={{ backgroundColor: '#4CAF50' }}
      >
        <MessageCircle className="w-8 h-8" />
      </button>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-3 flex justify-around">
        <button
          onClick={() => navigate('/home')}
          className="flex flex-col items-center gap-1"
          style={{ color: '#4CAF50' }}
        >
          <HomeIcon className="w-6 h-6" />
          <span className="text-xs">Home</span>
        </button>
        <button
          onClick={() => navigate('/climate-alerts')}
          className="flex flex-col items-center gap-1 text-gray-600"
        >
          <Bell className="w-6 h-6" />
          <span className="text-xs">Alerts</span>
        </button>
        <button
          onClick={() => navigate('/weather')}
          className="flex flex-col items-center gap-1 text-gray-600"
        >
          <Cloud className="w-6 h-6" />
          <span className="text-xs">Weather</span>
        </button>
        <button
          onClick={() => navigate('/farming-tips')}
          className="flex flex-col items-center gap-1 text-gray-600"
        >
          <Sprout className="w-6 h-6" />
          <span className="text-xs">Tips</span>
        </button>
        <button
          onClick={() => navigate('/emergency')}
          className="flex flex-col items-center gap-1 text-gray-600"
        >
          <AlertTriangle className="w-6 h-6" />
          <span className="text-xs">Emergency</span>
        </button>
      </div>
    </div>
  );
}