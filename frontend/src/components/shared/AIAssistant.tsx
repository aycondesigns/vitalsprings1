import React, { useState } from 'react';

const AIAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Array<{text: string, sender: 'user' | 'ai'}>>([
    {text: "Hello! I'm your VitalSprings AI assistant. How can I help you understand your health today?", sender: 'ai'}
  ]);
  const [inputValue, setInputValue] = useState('');
  
  const toggleAssistant = () => {
    setIsOpen(!isOpen);
  };
  
  const sendMessage = () => {
    if (inputValue.trim() === '') return;
    
    // Add user message
    const newUserMessage = {text: inputValue, sender: 'user' as const};
    setMessages(prev => [...prev, newUserMessage]);
    
    // Clear input
    setInputValue('');
    
    // Simulate AI response after a delay
    setTimeout(() => {
      const responses = [
        "Based on your medical history, I recommend reviewing your blood pressure readings from last month. Would you like me to summarize those findings?",
        "I've analyzed your recent lab results. Your cholesterol levels have improved since your last visit. Continue with the prescribed diet plan.",
        "For your headache symptoms, I suggest keeping a pain diary to identify triggers. I can help you create a template for this.",
        "I noticed you haven't had your annual checkup yet. Would you like help scheduling one with your preferred physician?"
      ];
      
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      const aiMessage = {text: randomResponse, sender: 'ai' as const};
      setMessages(prev => [...prev, aiMessage]);
    }, 1000);
  };
  
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {!isOpen ? (
        <button
          onClick={toggleAssistant}
          className="w-14 h-14 rounded-full bg-green-600 hover:bg-green-700 text-white flex items-center justify-center shadow-lg"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
        </button>
      ) : (
        <div className="w-80 bg-white rounded-xl shadow-xl flex flex-col max-h-96">
          <div className="bg-green-600 text-white p-4 rounded-t-xl flex justify-between items-center">
            <h3 className="font-bold">AI Health Assistant</h3>
            <button onClick={toggleAssistant} className="text-white">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          <div className="flex-grow p-4 overflow-y-auto max-h-60">
            {messages.map((message, index) => (
              <div 
                key={index} 
                className={`mb-3 ${message.sender === 'user' ? 'text-right' : ''}`}
              >
                <div 
                  className={`inline-block p-3 rounded-lg max-w-xs ${
                    message.sender === 'user' 
                      ? 'bg-green-100 text-gray-800 rounded-tr-none' 
                      : 'bg-gray-100 text-gray-800 rounded-tl-none'
                  }`}
                >
                  {message.text}
                </div>
              </div>
            ))}
          </div>
          
          <div className="p-4 border-t border-gray-200">
            <div className="flex">
              <textarea
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask about your health..."
                className="flex-grow border border-gray-300 rounded-l-lg p-2 text-sm resize-none"
                rows={2}
              />
              <button
                onClick={sendMessage}
                className="bg-green-600 hover:bg-green-700 text-white px-4 rounded-r-lg"
              >
                Send
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-2 text-center">
              AI assistant can help interpret reports and answer health questions
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIAssistant;