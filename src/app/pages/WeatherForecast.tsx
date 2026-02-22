import { useNavigate } from "react-router";
import { Home, Bell, Cloud, Sprout, AlertTriangle, ArrowLeft, CloudRain, Wind, Droplets } from "lucide-react";

export default function WeatherForecast() {
  const navigate = useNavigate();

  const forecast = [
    { day: "Today", temp: "30°", low: "22°", condition: "Rain", icon: "🌧️" },
    { day: "Tomorrow", temp: "31°", low: "24°", condition: "Rain", icon: "🌧️" },
    { day: "Wed", temp: "30°", low: "23°", condition: "Rain", icon: "🌧️" },
    { day: "Thur", temp: "34°", low: "22°", condition: "Rain", icon: "🌧️" },
    { day: "Fri", temp: "35°", low: "22°", condition: "Rain", icon: "🌧️" }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="p-6 text-white" style={{ backgroundColor: '#4CAF50' }}>
        <div className="flex items-center gap-4 mb-2">
          <button onClick={() => navigate('/home')}>
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-2xl font-bold">Weather Forecast</h1>
          <button className="ml-auto px-4 py-1 bg-white text-green-700 rounded-full text-sm font-semibold">
            English
          </button>
        </div>
      </div>

      {/* Current Weather Card */}
      <div className="mx-6 mt-6 rounded-xl p-8 text-white text-center shadow-lg" style={{ backgroundColor: '#FF9966' }}>
        <div className="text-6xl mb-2">🌤️</div>
        <div className="text-5xl font-bold mb-2">29°C</div>
        <div className="text-xl mb-4">Partly Cloudy</div>
        
        <div className="flex justify-center gap-8 mt-6">
          <div className="text-center">
            <Droplets className="w-6 h-6 mx-auto mb-1" />
            <div className="font-semibold">65%</div>
            <div className="text-sm opacity-90">Humidity</div>
          </div>
          <div className="text-center">
            <Wind className="w-6 h-6 mx-auto mb-1" />
            <div className="font-semibold">12 km/h</div>
            <div className="text-sm opacity-90">Wind Speed</div>
          </div>
        </div>
      </div>

      {/* 5-Day Forecast */}
      <div className="p-6">
        <h2 className="text-xl font-bold mb-4">5- Day Forecast</h2>
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          {forecast.map((item, index) => (
            <div
              key={index}
              className={`flex items-center justify-between p-4 ${
                index !== forecast.length - 1 ? 'border-b border-gray-200' : ''
              }`}
            >
              <div className="flex items-center gap-4 flex-1">
                <span className="text-2xl">{item.icon}</span>
                <div>
                  <div className="font-bold">{item.day}</div>
                  <div className="text-sm text-gray-600">{item.condition}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-bold text-lg">{item.temp}</div>
                <div className="text-sm text-gray-600">{item.low}</div>
              </div>
            </div>
          ))}
        </div>

        {/* AI Insights */}
        <div className="mt-6 bg-green-50 border-2 border-green-200 rounded-lg p-4">
          <h3 className="font-bold text-green-800 mb-2">AI Insights</h3>
          <p className="text-green-700 text-sm">
            Rainfall expected this week. Perfect time for transplanting seedlings. 
            Avoid harvesting on wednesday due to heavy rain forecast.
          </p>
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
          className="flex flex-col items-center gap-1"
          style={{ color: '#4CAF50' }}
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
