import { useNavigate } from "react-router";
import { Home, Bell, Cloud, Sprout, AlertTriangle, ArrowLeft, Phone, ChevronRight } from "lucide-react";

export default function Emergency() {
  const navigate = useNavigate();

  const emergencyContacts = [
    { service: "Emergency services", number: "997" },
    { service: "Emergency services", number: "998" },
    { service: "Emergency services", number: "999" }
  ];

  const safetyProcedures = [
    "Flood response guide",
    "Flood response guide"
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="p-6 text-white" style={{ backgroundColor: '#4CAF50' }}>
        <div className="flex items-center gap-4 mb-2">
          <button onClick={() => navigate('/home')}>
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-2xl font-bold">Emergency Hub</h1>
          <button className="ml-auto px-4 py-1 bg-white text-green-700 rounded-full text-sm font-semibold">
            English
          </button>
        </div>
      </div>

      {/* Emergency Alert Banner */}
      <div className="mx-6 mt-6 bg-red-100 border-2 border-red-400 rounded-lg p-4 flex items-start gap-3">
        <AlertTriangle className="w-6 h-6 text-red-600 flex-shrink-0" />
        <span className="text-red-900 font-bold">Emergency response hub</span>
      </div>

      {/* Emergency Contacts */}
      <div className="p-6">
        <h2 className="text-xl font-bold mb-4">Emergency Contacts:</h2>
        <div className="space-y-3">
          {emergencyContacts.map((contact, index) => (
            <div
              key={index}
              className="bg-white rounded-lg p-4 shadow flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-gray-600" />
                <div>
                  <div className="font-semibold">{contact.service}</div>
                  <div className="text-sm text-gray-600">{contact.number}</div>
                </div>
              </div>
              <button
                className="text-white px-6 py-2 rounded-full font-bold"
                style={{ backgroundColor: '#FF4444' }}
              >
                Call
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Safety Procedures */}
      <div className="px-6 pb-6">
        <h2 className="text-xl font-bold mb-4">Safety Procedures</h2>
        <div className="space-y-3">
          {safetyProcedures.map((procedure, index) => (
            <button
              key={index}
              className="w-full bg-white rounded-lg p-4 shadow flex items-center justify-between hover:bg-gray-50"
            >
              <span className="font-semibold text-left">{procedure}</span>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>
          ))}
        </div>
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
          className="flex flex-col items-center gap-1"
          style={{ color: '#4CAF50' }}
        >
          <AlertTriangle className="w-6 h-6" />
          <span className="text-xs">Emergency</span>
        </button>
      </div>
    </div>
  );
}
