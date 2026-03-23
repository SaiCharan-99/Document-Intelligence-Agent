import { API_BASE_URL } from "./config";
import { useState } from 'react';
import DocumentUpload from './components/DocumentUpload';
import ChatSection from './components/ChatSection';
import ChatInput from './components/ChatInput';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

function App() {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isThinking, setIsThinking] = useState(false);

  const handleFileUpload = (file: File) => {
    setUploadedFile(file);
    setMessages([]);
  };

  const handleSendMessage = async (message: string) => {
  const userMessage: Message = {
    id: Date.now().toString(),
    role: "user",
    content: message,
  };

  setMessages((prev) => [...prev, userMessage]);
  setIsThinking(true);

  try {
    const response = await fetch(`${API_BASE_URL}/ask`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ question: message }),
    });

    const data = await response.json();

    const assistantMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: "assistant",
      content: data.answer,
    };

    setMessages((prev) => [...prev, assistantMessage]);
  } catch (error) {
    setMessages((prev) => [
      ...prev,
      {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "Error connecting to backend.",
      },
    ]);
  } finally {
    setIsThinking(false);
  }
};


  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <div className="max-w-3xl mx-auto px-6 py-12">
        <header className="text-center mb-16">
          <h1 className="text-4xl font-light tracking-wide mb-3">
            Document Agent
          </h1>
          <p className="text-gray-400 text-lg font-light">
            Upload a document and ask questions from it
          </p>
        </header>

        <div className="space-y-8">
          <DocumentUpload
            onFileUpload={handleFileUpload}
            uploadedFile={uploadedFile}
          />

          {uploadedFile && (
            <>
              <ChatSection messages={messages} isThinking={isThinking} />
              <ChatInput
                onSendMessage={handleSendMessage}
                disabled={isThinking}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
