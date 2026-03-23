import { useState } from 'react';

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  disabled: boolean;
}

export default function ChatInput({ onSendMessage, disabled }: ChatInputProps) {
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !disabled) {
      onSendMessage(input.trim());
      setInput('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="flex gap-3">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={disabled}
          placeholder="Ask a question about the document..."
          className="
            flex-1 px-6 py-4 rounded-2xl
            bg-black/40 border-2 border-[#d4af37]/20
            text-white placeholder-gray-500
            focus:outline-none focus:border-[#d4af37]/60
            transition-colors duration-200
            disabled:opacity-50 disabled:cursor-not-allowed
            font-light
          "
        />
        <button
          type="submit"
          disabled={disabled || !input.trim()}
          className="
            px-8 py-4 rounded-2xl
            bg-[#d4af37]/10 border-2 border-[#d4af37]/40
            text-[#d4af37] font-light
            hover:bg-[#d4af37]/20 hover:border-[#d4af37]/60
            transition-all duration-200
            disabled:opacity-50 disabled:cursor-not-allowed
          "
        >
          Ask
        </button>
      </div>
    </form>
  );
}
