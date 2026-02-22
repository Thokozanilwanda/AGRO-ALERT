import { useNavigate } from "react-router";
import { Home, Bell, Cloud, Sprout, AlertTriangle, ArrowLeft } from "lucide-react";

export default function ClimateAlerts() {
  const navigate = useNavigate();

  const activeAlerts = [
    {
      id: 1,
      type: "Flood Alert",
      description: "Heavy rainfall expected. Flood risk high in next 24 hours.",
      actions: ["View Details", "Mark as Read"]
    },
    {
      id: 2,
      type: "Flood Alert",
      description: "Heavy rainfall expected. Flood risk high in next 24 hours.",
      actions: ["View Details", "Mark as Read"]
    },
    {
      id: 3,
      type: "Flood Alert",
      description: "Heavy rainfall expected. Flood risk high in next 24 hours.",
      actions: ["View Details", "Mark as Read"]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="p-6 text-white" style={{ backgroundColor: '#4CAF50' }}>
        <div className="flex items-center gap-4 mb-2">
          <button onClick={() => navigate('/home')}>
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-2xl font-bold">Climate Alerts</h1>
          <button 
            onClick={() => navigate('/language-settings')}
            className="ml-auto px-4 py-1 bg-white text-green-700 rounded-full text-sm font-semibold"
          >
            English
          </button>
        </div>
      </div>

      {/* Alert Banner */}
      <div className="mx-6 mt-6 bg-yellow-100 border-2 border-yellow-400 rounded-lg p-4 flex items-start gap-3">
        <AlertTriangle className="w-6 h-6 text-yellow-600 flex-shrink-0" />
        <span className="text-yellow-900 font-semibold">Active Alerts</span>
      </div>

      {/* Alerts List */}
      <div className="p-6 space-y-4">
        {activeAlerts.map((alert) => (
          <div key={alert.id} className="bg-white rounded-lg p-5 shadow">
            <div className="flex items-start gap-3 mb-3">
              <div className="w-2 h-2 rounded-full bg-red-500 mt-2"></div>
              <div className="flex-1">
                <h3 className="font-bold text-lg mb-2">{alert.type}</h3>
                <p className="text-gray-700 mb-4">{alert.description}</p>
                <div className="flex gap-3">
                  <button className="px-4 py-2 text-white rounded-lg text-sm font-semibold" style={{ backgroundColor: '#4CAF50' }}>
                    {alert.actions[0]}
                  </button>
                  <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg text-sm font-semibold">
                    {alert.actions[1]}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-3 flex justify-around">
        <button
          onClick={() => navigate('/home')}
          className="flex flex-col items-center gap-1 text-gray-600"
        >
          <Home className="w-6 h-6" />
          <span className="text-xs">Home</span>
        </button>
        <button
          onClick={() => navigate('/climate-alerts')}
          className="flex flex-col items-center gap-1"
          style={{ color: '#4CAF50' }}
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