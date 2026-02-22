import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Check, Globe } from "lucide-react";

export default function LanguageSettings() {
  const navigate = useNavigate();
  const [selectedLanguage, setSelectedLanguage] = useState("English");

  const languages = [
    { code: "en", name: "English", nativeName: "English" },
    { code: "ny", name: "Chichewa", nativeName: "Chichewa" }
  ];

  const handleLanguageSelect = (languageName: string) => {
    setSelectedLanguage(languageName);
    // In a real app, this would update the language context/state
    setTimeout(() => {
      navigate(-1); // Go back to previous page
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="p-6 text-white" style={{ backgroundColor: '#4CAF50' }}>
        <div className="flex items-center gap-4 mb-2">
          <button onClick={() => navigate(-1)}>
            <ArrowLeft className="w-6 h-6" />
          </button>
          <Globe className="w-8 h-8" />
          <h1 className="text-2xl font-bold">Language Settings</h1>
        </div>
        <p className="text-green-100 text-sm">
          Choose your preferred language
        </p>
      </div>

      {/* Language Options */}
      <div className="p-6">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          {languages.map((language, index) => (
            <button
              key={language.code}
              onClick={() => handleLanguageSelect(language.name)}
              className={`w-full p-5 flex items-center justify-between hover:bg-gray-50 ${
                index !== languages.length - 1 ? 'border-b border-gray-200' : ''
              }`}
            >
              <div className="text-left">
                <div className="font-bold text-lg">{language.name}</div>
                <div className="text-sm text-gray-600">{language.nativeName}</div>
              </div>
              {selectedLanguage === language.name && (
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-white"
                  style={{ backgroundColor: '#4CAF50' }}
                >
                  <Check className="w-5 h-5" />
                </div>
              )}
            </button>
          ))}
        </div>

        {/* Info Message */}
        <div className="mt-6 bg-green-50 border-2 border-green-200 rounded-lg p-4">
          <h3 className="font-bold text-green-800 mb-2">Language Support</h3>
          <p className="text-green-700 text-sm">
            AgroAlert supports both English and Chichewa. The AI Assistant can understand 
            and respond in your selected language. SMS alerts will also be sent in your 
            preferred language.
          </p>
        </div>
      </div>
    </div>
  );
}
