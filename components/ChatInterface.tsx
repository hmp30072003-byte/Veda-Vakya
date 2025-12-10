import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage } from '../types';
import { CHAT_KNOWLEDGE } from '../data';
import { Send, Sparkles, User, Bot, X } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

interface ChatInterfaceProps {
  onClose: () => void;
}

export const ChatInterface: React.FC<ChatInterfaceProps> = ({ onClose }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'model',
      text: CHAT_KNOWLEDGE.greetings[0]
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const generateResponse = (query: string): string => {
    const q = query.toLowerCase();
    
    if (q.includes('rig')) return CHAT_KNOWLEDGE.topics.rig;
    if (q.includes('sama')) return CHAT_KNOWLEDGE.topics.sama;
    if (q.includes('yajur')) return CHAT_KNOWLEDGE.topics.yajur;
    if (q.includes('atharva')) return CHAT_KNOWLEDGE.topics.atharva;
    if (q.includes('math') || q.includes('ganita')) return CHAT_KNOWLEDGE.topics.math;
    if (q.includes('science') || q.includes('vijnana')) return CHAT_KNOWLEDGE.topics.science;
    if (q.includes('learn') || q.includes('book') || q.includes('study')) return CHAT_KNOWLEDGE.topics.learn;
    if (q.includes('start') || q.includes('begin')) return CHAT_KNOWLEDGE.topics.start;
    if (q.includes('zero') || q.includes('shunya')) return CHAT_KNOWLEDGE.topics.zero;
    if (q.includes('scholar') || q.includes('people') || q.includes('who')) return CHAT_KNOWLEDGE.topics.scholars;
    if (q.includes('aryabhatta')) return "Aryabhatta (476-550 CE) was a brilliant mathematician-astronomer. He proposed that the Earth rotates on its axis and approximated Pi to 3.1416.";
    if (q.includes('sushruta')) return "Sushruta was the father of surgery. He performed rhinoplasty (plastic surgery) and cataract surgery using curved needles.";
    
    // Explicit Fallback for unknown queries
    return CHAT_KNOWLEDGE.default;
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: input
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const responseText = generateResponse(userMsg.text);
      const botMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: responseText
      };
      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, 800);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="fixed inset-y-0 right-0 w-full md:w-[450px] bg-[#1a163a] border-l border-[#ffd700]/30 shadow-[0_0_50px_rgba(0,0,0,0.5)] z-50 flex flex-col font-sans">
      {/* Header */}
      <div className="p-4 border-b border-[#ffd700]/20 bg-[#0f0c29] flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-[#ffd700]" />
          <div>
            <h2 className="font-heading text-[#f0e6d2] text-lg font-bold">Vedic Guide</h2>
            <p className="text-[10px] text-[#8b7355] uppercase tracking-widest">Interactive Wisdom</p>
          </div>
        </div>
        <button onClick={onClose} className="text-[#8b7355] hover:text-red-400 transition-colors">
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar bg-gradient-to-b from-[#1a163a] to-[#24243e]">
        {messages.map((msg) => (
          <div 
            key={msg.id} 
            className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
          >
            <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 border ${msg.role === 'user' ? 'bg-[#ffd700]/20 border-[#ffd700]' : 'bg-[#302b63] border-[#8b7355]'}`}>
              {msg.role === 'user' ? <User className="w-4 h-4 text-[#ffd700]" /> : <Bot className="w-4 h-4 text-[#c9b896]" />}
            </div>
            
            <div className={`max-w-[85%] rounded-lg p-3 text-sm leading-relaxed shadow-lg ${
              msg.role === 'user' 
                ? 'bg-[#ffd700]/10 text-[#f0e6d2] border border-[#ffd700]/30' 
                : 'bg-[#0f0c29]/80 text-[#c9b896] border border-[#302b63]'
            }`}>
              <ReactMarkdown 
                 components={{
                     strong: ({node, ...props}) => <span className="font-bold text-[#ffd700]" {...props} />,
                     ul: ({node, ...props}) => <ul className="list-disc ml-4 mt-2 mb-2" {...props} />,
                     p: ({node, ...props}) => <p className="mb-2 last:mb-0" {...props} />
                 }}
              >
                 {msg.text}
              </ReactMarkdown>
            </div>
          </div>
        ))}
        {isTyping && (
            <div className="flex gap-3">
                 <div className="w-8 h-8 rounded-full bg-[#302b63] flex items-center justify-center border border-[#8b7355]">
                    <Bot className="w-4 h-4 text-[#c9b896]" />
                 </div>
                 <div className="bg-[#0f0c29]/80 rounded-lg p-3 border border-[#302b63]">
                    <div className="flex space-x-1">
                        <div className="w-1.5 h-1.5 bg-[#ffd700] rounded-full animate-bounce"></div>
                        <div className="w-1.5 h-1.5 bg-[#ffd700] rounded-full animate-bounce delay-75"></div>
                        <div className="w-1.5 h-1.5 bg-[#ffd700] rounded-full animate-bounce delay-150"></div>
                    </div>
                 </div>
            </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 bg-[#0f0c29] border-t border-[#ffd700]/20">
        <div className="relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder="Ask: 'Who invented zero?'..."
            className="w-full bg-[#24243e] text-[#f0e6d2] placeholder-[#8b7355] border border-[#302b63] rounded-full pl-6 pr-12 py-3 focus:outline-none focus:border-[#ffd700] focus:ring-1 focus:ring-[#ffd700] transition-all text-sm"
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim()}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-[#ffd700] hover:text-[#fff] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
