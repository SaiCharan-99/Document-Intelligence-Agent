# 📄 Doc Bot – Document Intelligence Agent (RAG)

## Description

This is an AI-powered document assistant that allows users to upload PDF documents and ask questions based strictly on the content using Retrieval-Augmented Generation (RAG). The system prevents hallucinations by returning "I don't know" when the answer is not found in the document.

## 🚀 Current Status

- ✅ End-to-end RAG pipeline implemented  
- ✅ Local LLM integration using Ollama  
- ✅ Hallucination-safe responses  
- ✅ Full-stack integration (React + FastAPI)

## Features

- PDF upload and ingestion
- Text extraction and chunking
- Embedding generation
- Vector storage using ChromaDB
- Question answering based on document context
- Hallucination-safe responses
- Clean UI with chat interface

## Screenshots

### Home Interface
![Home Interface](assets/homepage.png)

### Chat Interface
![Chat Interface](assets/chatpage.png)

## Tech Stack

### Frontend
- React 18 with TypeScript
- Vite
- Tailwind CSS

### Backend
- FastAPI
- LangChain
- ChromaDB (vector database)
- Sentence Transformers (embeddings)
- Ollama (local LLM)

## How It Works

1. **Document Ingestion**: The user uploads a PDF document through the frontend interface.
2. **Text Extraction and Chunking**: The backend extracts text from the PDF and splits it into smaller, manageable chunks.
3. **Embedding Generation**: The text chunks are processed using Sentence Transformers to generate vector embeddings.
4. **Vector Storage**: These embeddings are stored in a ChromaDB vector database for efficient retrieval.
5. **Query Processing**: When a user asks a question, the system converts the query into an embedding and searches ChromaDB for the most relevant document chunks.
6. **Answer Generation**: The relevant chunks are passed to the local Ollama LLM, which generates a response based exclusively on the retrieved context. This prevents hallucinations and ensures all answers are backed by the uploaded document.

## Setup Instructions

### Prerequisites
- Node.js
- Python 3.8+
- [Ollama](https://ollama.com/) installed locally

### Step 1: Clone the repository
```bash
git clone https://github.com/SaiCharan-99/Document-Intelligence-Agent.git
cd Document-Intelligence-Agent-main
```

### Step 2: Set up the Backend
```bash
# Open a new terminal and navigate to the backend directory
cd backend

# Create and activate a virtual environment
python -m venv venv
# On Windows use: venv\Scripts\activate
# On Mac/Linux use: source venv/bin/activate
venv\Scripts\activate

# Install backend dependencies
pip install -r requirements.txt

# Run the backend
uvicorn app:app --reload
```

### Step 3: Run the Ollama Model
Ensure Ollama is running your desired local LLM in a separate terminal:
```bash
ollama run llama3
```

### Step 4: Set up the Frontend
```bash
# Open a new terminal and navigate to the frontend directory
cd frontend

# Install frontend dependencies
npm install

# Run the frontend
npm run dev
```

## Project Structure

```text
.
├── backend/
│   ├── app.py
│   ├── requirements.txt
│   └── ...
├── frontend/
│   ├── src/
│   ├── package.json
│   └── ...
└── README.md
```

## Key Highlights

- **Local Processing**: Ensures complete data privacy by keeping the LLM execution local.
- **Strict Context Boundary**: Built strictly on RAG to ensure correct answers directly sourced from the document without external hallucinations.
- **Modern UI/UX**: Offers a responsive, fast, and clean user experience leveraging Vite and React.
- End-to-end implementation of Retrieval-Augmented Generation (RAG).
- Fully local LLM (no API cost).

## Future Improvements

- Support for multiple document formats (e.g., DOCX, TXT)
- Chat history persistence
- Multi-document query capabilities
- Enhanced UI animations and dark mode support
- Authentication system
- Cloud deployment


## License

This project is licensed under the MIT License.
