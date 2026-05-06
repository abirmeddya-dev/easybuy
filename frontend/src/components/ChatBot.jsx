import React, { useState, useRef, useEffect } from 'react';

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Hi! I'm Bulbul, your EasyBuy assistant. How can I help you today?", sender: 'bot' }
  ]);
  const [inputText, setInputText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  // --- Dragging Logic ---
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStartMouse = useRef({ x: 0, y: 0 });
  const dragStartPos = useRef({ x: 0, y: 0 });
  const hasMoved = useRef(false);

  const handlePointerDown = (e) => {
    // Ignore right clicks
    if (e.type === 'mousedown' && e.button !== 0) return;
    
    const clientX = e.clientX ?? e.touches?.[0]?.clientX;
    const clientY = e.clientY ?? e.touches?.[0]?.clientY;
    
    dragStartMouse.current = { x: clientX, y: clientY };
    dragStartPos.current = { ...position };
    setIsDragging(true);
    hasMoved.current = false;
  };

  useEffect(() => {
    const handlePointerMove = (e) => {
      if (!isDragging) return;
      const clientX = e.clientX ?? e.touches?.[0]?.clientX;
      const clientY = e.clientY ?? e.touches?.[0]?.clientY;
      
      const dx = clientX - dragStartMouse.current.x;
      const dy = clientY - dragStartMouse.current.y;
      
      // If moved more than 5 pixels, it's a drag, not a click
      if (Math.abs(dx) > 5 || Math.abs(dy) > 5) {
        hasMoved.current = true;
      }
      
      setPosition({ x: dragStartPos.current.x + dx, y: dragStartPos.current.y + dy });
    };

    const handlePointerUp = () => setIsDragging(false);

    if (isDragging) {
      window.addEventListener('mousemove', handlePointerMove);
      window.addEventListener('mouseup', handlePointerUp);
      window.addEventListener('touchmove', handlePointerMove, { passive: false });
      window.addEventListener('touchend', handlePointerUp);
    }

    return () => {
      window.removeEventListener('mousemove', handlePointerMove);
      window.removeEventListener('mouseup', handlePointerUp);
      window.removeEventListener('touchmove', handlePointerMove);
      window.removeEventListener('touchmove', handlePointerUp);
    };
  }, [isDragging]);

  const toggleChat = () => {
    if (!hasMoved.current) setIsOpen(!isOpen);
  };

  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

  // Auto-scroll to the newest message
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userMessage = { text: inputText, sender: 'user' };
    setMessages((prev) => [...prev, userMessage]);
    setInputText("");
    setIsLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMessage.text }),
      });

      if (!response.ok) throw new Error("API Error");
      
      const data = await response.text(); // Backend returns a plain string
      setMessages((prev) => [...prev, { text: data, sender: 'bot' }]);
    } catch (error) {
      console.error("Chat error:", error);
      setMessages((prev) => [...prev, { text: "Sorry, I'm having trouble connecting right now. Please try again later.", sender: 'bot' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div 
      className="fixed bottom-20 right-4 sm:right-6 z-50 flex flex-col items-end transition-shadow"
      style={{ transform: `translate3d(${position.x}px, ${position.y}px, 0)` }}
    >
      
      {/* Chat Window */}
      {isOpen && (
        <div className="bg-white w-[90vw] sm:w-80 h-[400px] rounded-2xl shadow-2xl border border-gray-200 mb-4 flex flex-col overflow-hidden origin-bottom-right transition-all duration-300">
          {/* Header */}
          <div className="bg-[#10401b] text-white px-4 py-3 flex justify-between items-center shadow-md z-10">
            <div className="flex items-center gap-2">
              <span className="text-xl" role="img" aria-label="robot">🤖</span>
              <span className="font-semibold tracking-wide">Bulbul Support</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-white/80 hover:text-white hover:bg-white/20 rounded-full p-1 transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 bg-gray-50 flex flex-col gap-3">
            {messages.map((msg, index) => (
              <div key={index} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] rounded-2xl px-4 py-2 text-sm shadow-sm whitespace-pre-wrap ${msg.sender === 'user' ? 'bg-[#10401b] text-white rounded-br-none' : 'bg-white border border-gray-200 text-gray-800 rounded-bl-none'}`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white border border-gray-200 text-gray-500 rounded-2xl rounded-bl-none px-4 py-3 text-sm shadow-sm flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></span>
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.15s' }}></span>
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.3s' }}></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <form onSubmit={handleSendMessage} className="p-3 bg-white border-t border-gray-200 flex gap-2 items-center">
            <input type="text" value={inputText} onChange={(e) => setInputText(e.target.value)} placeholder="Ask anything..." className="flex-1 bg-gray-100 text-sm rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#10401b]/50" />
            <button type="submit" disabled={!inputText.trim() || isLoading} className="bg-[#10401b] text-white p-2 rounded-full hover:bg-emerald-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path></svg>
            </button>
          </form>
        </div>
      )}

      {/* Main Toggle Button */}
      <div 
        className="relative group cursor-grab active:cursor-grabbing"
        onMouseDown={handlePointerDown}
        onTouchStart={handlePointerDown}
      >
        {!isOpen && <div className="absolute inset-0 rounded-full bg-[#10401b] animate-ping opacity-30 group-hover:opacity-0 transition-opacity duration-300 pointer-events-none"></div>}
        <button onClick={toggleChat} className={`relative flex items-center justify-center w-14 h-14 bg-[#10401b] text-white rounded-full shadow-2xl hover:bg-emerald-800 transition-all duration-300 ${!isOpen && !isDragging && 'hover:scale-110'} ${isDragging && 'scale-110 shadow-3xl'}`} aria-label="Toggle Chat">
          {isOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
          ) : (
            <>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7"><path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" /></svg>
              <span className="absolute top-0 right-0 block w-3.5 h-3.5 bg-red-500 rounded-full border-2 border-white"></span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default ChatBot;