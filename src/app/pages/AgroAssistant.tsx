import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router";
import { Home, Bell, Cloud, Sprout, AlertTriangle, ArrowLeft, Send, Bot } from "lucide-react";

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

export default function AgroAssistant() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hello! I'm your Agro Assistant. I can help you with weather information, crop prices, planting advice, and farming challenges. Ask me anything in English or Chichewa!",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const suggestedQuestions = [
    "What's the weather forecast?",
    "Maize prices today?",
    "When to plant tomatoes?",
    "How to control pests?"
  ];

  const getBotResponse = (userMessage: string): string => {
    const msg = userMessage.toLowerCase();
    
    if (msg.includes('weather') || msg.includes('nyengo')) {
      return "Today's weather: Partly cloudy with a high of 29°C and 65% humidity. There's a 40% chance of rain this afternoon. Would you like the 5-day forecast?";
    } else if (msg.includes('price') || msg.includes('mitengo')) {
      return "Current market prices:\n• Maize: MWK 350/kg (↑5%)\n• Rice: MWK 800/kg (↑3%)\n• Beans: MWK 450/kg (↓2%)\n\nWhich crop price would you like to know more about?";
    } else if (msg.includes('plant') || msg.includes('kubzala')) {
      return "For tomatoes, the best planting time is during the rainy season (November-January). Make sure to:\n• Prepare well-drained soil\n• Space plants 45-60cm apart\n• Water regularly but avoid overwatering\n\nWould you like more detailed planting tips?";
    } else if (msg.includes('pest') || msg.includes('tizilombo')) {
      return "Common pest control methods:\n• Use neem oil for organic control\n• Companion planting with marigolds\n• Check for Fall Armyworm signs\n• Apply pesticides early morning\n\nFree pesticides available at district agricultural offices. Need specific pest help?";
    } else if (msg.includes('subsidy') || msg.includes('thandizo')) {
      return "Current subsidy programs:\n• Fertilizer subsidy - Register by March 15\n• Free seeds for smallholders\n• Crop insurance scheme available\n\nVisit your local agricultural office to register!";
    } else {
      return "I can help you with:\n• Weather forecasts and climate alerts\n• Market prices for crops\n• Planting and harvesting advice\n• Pest and disease control\n• Government programs and subsidies\n\nWhat would you like to know more about?";
    }
  };

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: messages.length + 1,
      text: inputMessage,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage("");

    // Simulate bot response with slight delay
    setTimeout(() => {
      const botMessage: Message = {
        id: messages.length + 2,
        text: getBotResponse(inputMessage),
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMessage]);
    }, 800);
  };

  const handleSuggestedQuestion = (question: string) => {
    setInputMessage(question);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20 flex flex-col">
      {/* Header */}
      <div className="p-6 text-white" style={{ backgroundColor: '#4CAF50' }}>
        <div className="flex items-center gap-4 mb-2">
          <button onClick={() => navigate('/home')}>
            <ArrowLeft className="w-6 h-6" />
          </button>
          <Bot className="w-8 h-8" />
          <h1 className="text-2xl font-bold">Agro Assistant</h1>
          <button className="ml-auto px-4 py-1 bg-white text-green-700 rounded-full text-sm font-semibold">
            English
          </button>
        </div>
        <p className="text-green-100 text-sm">
          AI-powered farming support in English & Chichewa
        </p>
      </div>

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                message.sender === 'user'
                  ? 'bg-green-600 text-white'
                  : 'bg-white text-gray-800 shadow'
              }`}
            >
              {message.sender === 'bot' && (
                <div className="flex items-center gap-2 mb-2">
                  <Bot className="w-4 h-4 text-green-600" />
                  <span className="font-semibold text-sm text-green-600">Agro Assistant</span>
                </div>
              )}
              <p className="whitespace-pre-line">{message.text}</p>
              <p className={`text-xs mt-1 ${message.sender === 'user' ? 'text-green-100' : 'text-gray-500'}`}>
                {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Questions */}
      {messages.length <= 2 && (
        <div className="px-6 pb-4">
          <p className="text-sm text-gray-600 mb-3">Suggested questions:</p>
          <div className="grid grid-cols-2 gap-2">
            {suggestedQuestions.map((question, index) => (
              <button
                key={index}
                onClick={() => handleSuggestedQuestion(question)}
                className="bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm text-left hover:bg-gray-50"
              >
                {question}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input Area */}
      <div className="p-4 bg-white border-t border-gray-200">
        <div className="flex gap-2">
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Ask me anything about farming..."
            className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-full focus:outline-none focus:border-green-600"
          />
          <button
            onClick={handleSendMessage}
            className="p-3 rounded-full text-white"
            style={{ backgroundColor: '#4CAF50' }}
          >
            <Send className="w-6 h-6" />
          </button>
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
          className="flex flex-col items-center gap-1 text-gray-600"
        >
          <AlertTriangle className="w-6 h-6" />
          <span className="text-xs">Emergency</span>
        </button>
      </div>
    </div>
  );
}
