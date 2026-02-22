import { useNavigate } from "react-router";
import { Home, Bell, Cloud, Sprout, AlertTriangle, ArrowLeft, FileText, Clock } from "lucide-react";

export default function GovernmentUpdates() {
  const navigate = useNavigate();

  const updates = [
    {
      id: 1,
      title: "New Subsidy Program Announced",
      category: "Subsidy",
      date: "2 days ago",
      description: "Government launches fertilizer subsidy program for smallholder farmers. Register by March 15th to qualify.",
      priority: "high"
    },
    {
      id: 2,
      title: "Tobacco Sales Restrictions",
      category: "Policy",
      date: "5 days ago",
      description: "New regulations on tobacco sales effective immediately. All farmers must register with TAMA before selling.",
      priority: "high"
    },
    {
      id: 3,
      title: "Pest Outbreak Warning - Fall Armyworm",
      category: "Pest Alert",
      date: "1 week ago",
      description: "Fall armyworm detected in southern regions. Free pesticide distribution at district agricultural offices.",
      priority: "medium"
    },
    {
      id: 4,
      title: "Agricultural Training Program",
      category: "Training",
      date: "1 week ago",
      description: "Free training on modern farming techniques. Sessions held every Saturday at community centers.",
      priority: "low"
    },
    {
      id: 5,
      title: "Crop Insurance Scheme Update",
      category: "Insurance",
      date: "2 weeks ago",
      description: "Updated crop insurance packages now available. Covers maize, rice, and groundnuts against climate risks.",
      priority: "medium"
    }
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return '#EF4444';
      case 'medium':
        return '#F59E0B';
      case 'low':
        return '#10B981';
      default:
        return '#6B7280';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="p-6 text-white" style={{ backgroundColor: '#4CAF50' }}>
        <div className="flex items-center gap-4 mb-2">
          <button onClick={() => navigate('/home')}>
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-2xl font-bold">Government Updates</h1>
          <button className="ml-auto px-4 py-1 bg-white text-green-700 rounded-full text-sm font-semibold">
            English
          </button>
        </div>
      </div>

      {/* Info Banner */}
      <div className="mx-6 mt-6 bg-purple-100 border-2 border-purple-400 rounded-lg p-4 flex items-start gap-3">
        <FileText className="w-6 h-6 text-purple-600 flex-shrink-0" />
        <div>
          <div className="font-bold text-purple-900">Official Government Notices</div>
          <div className="text-sm text-purple-800">
            Stay informed about policies, subsidies, and regulations affecting your farm.
          </div>
        </div>
      </div>

      {/* Updates List */}
      <div className="p-6 space-y-4">
        {updates.map((update) => (
          <div key={update.id} className="bg-white rounded-lg p-5 shadow">
            <div className="flex items-start gap-3 mb-3">
              <div
                className="w-1 h-full rounded-full flex-shrink-0"
                style={{ backgroundColor: getPriorityColor(update.priority), width: '4px', minHeight: '60px' }}
              ></div>
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-bold text-lg flex-1">{update.title}</h3>
                </div>
                <div className="flex items-center gap-3 mb-3">
                  <span
                    className="text-xs font-semibold px-3 py-1 rounded-full"
                    style={{
                      backgroundColor: getPriorityColor(update.priority) + '20',
                      color: getPriorityColor(update.priority)
                    }}
                  >
                    {update.category}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-gray-500">
                    <Clock className="w-3 h-3" />
                    {update.date}
                  </span>
                </div>
                <p className="text-gray-700 mb-4">{update.description}</p>
                <div className="flex gap-3">
                  <button className="px-4 py-2 text-white rounded-lg text-sm font-semibold" style={{ backgroundColor: '#4CAF50' }}>
                    Read More
                  </button>
                  <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg text-sm font-semibold">
                    Share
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
