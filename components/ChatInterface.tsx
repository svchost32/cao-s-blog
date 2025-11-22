import React, { useState, useEffect, useRef } from 'react';
import { Send, Bot, User } from 'lucide-react';
import { PixelCard } from './PixelCard';
import { sendMessageToRapper, initChat } from '../services/geminiService';
import { ChatMessage } from '../types';

export const ChatInterface: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: '1', role: 'model', text: "Yo! It's Rapper. Welcome to the crib. Ask me about my owner's accordion skills or her sweet ride." }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    initChat();
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = { id: Date.now().toString(), role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const responseText = await sendMessageToRapper(userMsg.text);
      const botMsg: ChatMessage = { id: (Date.now() + 1).toString(), role: 'model', text: responseText };
      setMessages(prev => [...prev, botMsg]);
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <PixelCard title="Chat with Rapper" color="bg-white">
      <div className="h-[400px] flex flex-col">
        <div className="flex-1 overflow-y-auto p-4 space-y-4 pr-2 custom-scrollbar">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`
                max-w-[80%] p-3 text-xs md:text-sm leading-relaxed border-2 border-black shadow-pixel-sm
                ${msg.role === 'user' ? 'bg-pika-yellow text-black' : 'bg-gray-100 text-black'}
              `}>
                <div className="flex items-center gap-2 mb-1 opacity-50 text-[10px] uppercase">
                   {msg.role === 'user' ? <User size={12}/> : <Bot size={12}/>}
                   {msg.role === 'user' ? 'You' : 'MC Rapper'}
                </div>
                {msg.text}
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        <div className="mt-4 flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Say something to Rapper..."
            className="flex-1 border-2 border-black p-3 font-pixel text-xs focus:outline-none focus:bg-yellow-50 shadow-inner"
          />
          <button
            onClick={handleSend}
            disabled={isLoading}
            className="bg-char-orange text-white border-2 border-black p-3 shadow-pixel-sm active:translate-y-1 active:shadow-none transition-transform disabled:opacity-50"
          >
            <Send size={16} />
          </button>
        </div>
      </div>
    </PixelCard>
  );
};