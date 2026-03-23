import { useEffect, useRef } from 'react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

interface ChatSectionProps {
  messages: Message[];
  isThinking: boolean;
}

export default function ChatSection({ messages, isThinking }: ChatSectionProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isThinking]);

  if (messages.length === 0 && !isThinking) {
    return null;
  }

  return (
    <div className="w-full min-h-[400px] max-h-[500px] overflow-y-auto rounded-2xl bg-black/40 p-6 space-y-4">
      {messages.map((message) => (
        <div
          key={message.id}
          className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
        >
          <div
            className={`
              max-w-[80%] px-6 py-4 rounded-2xl
              ${
                message.role === 'user'
                  ? 'bg-[#1a1a1a] text-white'
                  : 'bg-black border-2 border-[#d4af37]/40 text-gray-100'
              }
            `}
          >
            <p className="text-sm leading-relaxed font-light">
              {message.content}
            </p>
          </div>
        </div>
      ))}

      {isThinking && (
        <div className="flex justify-start">
          <div className="max-w-[80%] px-6 py-4 rounded-2xl bg-black border-2 border-[#d4af37]/40">
            <p className="text-sm text-gray-400 font-light">
              Thinking...
            </p>
          </div>
        </div>
      )}

      <div ref={messagesEndRef} />
    </div>
  );
}
