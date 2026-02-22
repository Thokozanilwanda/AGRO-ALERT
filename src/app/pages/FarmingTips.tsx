import { useNavigate } from "react-router";
import { Home, Bell, Cloud, Sprout, AlertTriangle, ArrowLeft, BookOpen } from "lucide-react";

export default function FarmingTips() {
  const navigate = useNavigate();

  const tips = [
    {
      id: 1,
      title: "Water conservation",
      description: "Use drip irrigation to save 30-50% water during dry seasons.",
      action: "Learn More",
      action2: "Save Tip"
    },
    {
      id: 2,
      title: "Flood Preparation",
      description: "Create drainage channels around your fields before rainy season.",
      action: "Learn More",
      action2: "Save Tip"
    }
  ];

  const categories = [
    "Soil Care",
    "Irrigation",
    "Pest Control",
    "Harvesting"
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="p-6 text-white" style={{ backgroundColor: '#4CAF50' }}>
        <div className="flex items-center gap-4 mb-2">
          <button onClick={() => navigate('/home')}>
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-2xl font-bold">Farming Tips</h1>
          <button className="ml-auto px-4 py-1 bg-white text-green-700 rounded-full text-sm font-semibold">
            English
          </button>
        </div>
      </div>

      {/* Tips Header */}
      <div className="mx-6 mt-6 bg-green-100 border-2 border-green-400 rounded-lg p-4 flex items-start gap-3">
        <BookOpen className="w-6 h-6 text-green-600 flex-shrink-0" />
        <div>
          <div className="font-bold text-green-900">Farming Tips</div>
          <div className="text-sm text-green-800">
            Plant cover crops during off-season to improve soil health and prevent erosion.
          </div>
        </div>
      </div>

      {/* Tips List */}
      <div className="p-6 space-y-4">
        {tips.map((tip) => (
          <div key={tip.id} className="bg-white rounded-lg p-5 shadow">
            <div className="flex items-start gap-3 mb-3">
              <div className="w-2 h-2 rounded-full bg-green-500 mt-2"></div>
              <div className="flex-1">
                <h3 className="font-bold text-lg mb-2">{tip.title}</h3>
                <p className="text-gray-700 mb-4">{tip.description}</p>
                <div className="flex gap-3">
                  <button className="px-4 py-2 text-white rounded-lg text-sm font-semibold" style={{ backgroundColor: '#4CAF50' }}>
                    {tip.action}
                  </button>
                  <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg text-sm font-semibold">
                    {tip.action2}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Categories */}
      <div className="px-6 pb-6">
        <h2 className="text-xl font-bold mb-4" style={{ color: '#FF9966' }}>Categories</h2>
        <div className="grid grid-cols-2 gap-3">
          {categories.map((category, index) => (
            <button
              key={index}
              className="bg-gray-200 text-gray-800 py-3 px-4 rounded-lg font-semibold hover:bg-gray-300"
            >
              {category}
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
          className="flex flex-col items-center gap-1"
          style={{ color: '#4CAF50' }}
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
