import { useState } from "react";
import { useNavigate } from "react-router";
import { Home, Bell, Cloud, Sprout, AlertTriangle, ArrowLeft, Search, TrendingUp, TrendingDown } from "lucide-react";

export default function MarketPrices() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  const marketPrices = [
    {
      product: "Maize",
      price: "MWK 350/kg",
      district: "Lilongwe",
      trend: "up",
      change: "+5%"
    },
    {
      product: "Rice",
      price: "MWK 800/kg",
      district: "Blantyre",
      trend: "up",
      change: "+3%"
    },
    {
      product: "Beans",
      price: "MWK 450/kg",
      district: "Mzuzu",
      trend: "down",
      change: "-2%"
    },
    {
      product: "Tomatoes",
      price: "MWK 200/kg",
      district: "Zomba",
      trend: "up",
      change: "+8%"
    },
    {
      product: "Cabbage",
      price: "MWK 150/kg",
      district: "Lilongwe",
      trend: "down",
      change: "-4%"
    },
    {
      product: "Cassava",
      price: "MWK 180/kg",
      district: "Blantyre",
      trend: "up",
      change: "+2%"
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
          <h1 className="text-2xl font-bold">Market Prices</h1>
          <button className="ml-auto px-4 py-1 bg-white text-green-700 rounded-full text-sm font-semibold">
            English
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="p-6">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search by crop name or district..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full py-3 pl-12 pr-4 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-green-600"
          />
        </div>
      </div>

      {/* Info Banner */}
      <div className="mx-6 mb-6 bg-blue-100 border-2 border-blue-400 rounded-lg p-4">
        <div className="font-bold text-blue-900 mb-1">Live Market Prices</div>
        <div className="text-sm text-blue-800">
          Updated today at 2:00 PM. Compare prices across districts to get the best deals.
        </div>
      </div>

      {/* Market Prices List */}
      <div className="px-6 pb-6 space-y-3">
        {marketPrices.map((item, index) => (
          <div key={index} className="bg-white rounded-lg p-4 shadow">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <h3 className="font-bold text-lg">{item.product}</h3>
                <p className="text-sm text-gray-600">{item.district}</p>
              </div>
              <div className="text-right">
                <div className="font-bold text-lg text-green-700">{item.price}</div>
                <div className={`flex items-center gap-1 text-sm ${
                  item.trend === 'up' ? 'text-green-600' : 'text-red-600'
                }`}>
                  {item.trend === 'up' ? (
                    <TrendingUp className="w-4 h-4" />
                  ) : (
                    <TrendingDown className="w-4 h-4" />
                  )}
                  <span>{item.change}</span>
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
