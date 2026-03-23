import chromadb
from sentence_transformers import SentenceTransformer
import ollama

VECTOR_DIR = "../vector_store"

# Embedding model
embedding_model = SentenceTransformer("all-MiniLM-L6-v2")

# Chroma client
chroma_client = chromadb.Client(
    chromadb.config.Settings(persist_directory=VECTOR_DIR)
)

collection = chroma_client.get_or_create_collection(name="documents")


def answer_question(question: str):
    # Convert question to embedding
    query_embedding = embedding_model.encode(question).tolist()

    # Retrieve top relevant chunks
    results = collection.query(
        query_embeddings=[query_embedding],
        n_results=3
    )

    documents = results.get("documents", [[]])[0]
    distances = results.get("distances", [[]])[0]

    # Safety check: no relevant context
    if not documents or distances[0] > 1.5:
        return "I don’t know. This information is not present in the document."

    context = "\n\n".join(documents)

    prompt = f"""
You are a document-based assistant.
Answer ONLY using the context below.
If the answer is not present, say "I don't know".

Context:
{context}

Question:
{question}
"""

    response = ollama.chat(
        model="llama3:8b",
        messages=[{"role": "user", "content": prompt}]
    )

    return response["message"]["content"].strip()
