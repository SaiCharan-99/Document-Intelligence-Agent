import { useState, useRef } from 'react';
import { API_BASE_URL } from "../config";


interface DocumentUploadProps {
  onFileUpload: (file: File) => void;
  uploadedFile: File | null;
}

export default function DocumentUpload({ onFileUpload, uploadedFile }: DocumentUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const uploadToBackend = async (file: File) => {
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch(`${API_BASE_URL}/upload`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    throw new Error("Upload failed");
  }

  return await response.json();
};


  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = async (e: React.DragEvent) => {
  e.preventDefault();
  setIsDragging(false);

  const file = e.dataTransfer.files[0];
  if (!file || file.type !== "application/pdf") return;

  try {
    await uploadToBackend(file); // 🔥 backend call
    onFileUpload(file);          // existing UI behavior
  } catch (error) {
    alert("Failed to upload document");
  }
};


  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
  const file = e.target.files?.[0];
  if (!file) return;

  try {
    await uploadToBackend(file); // 🔥 backend call
    onFileUpload(file);          // keep existing behavior
  } catch (error) {
    alert("Failed to upload document");
  }
};


  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="w-full">
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={handleClick}
        className={`
          relative border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer
          transition-all duration-200
          ${
            isDragging
              ? 'border-[#d4af37] bg-[#d4af37]/5'
              : 'border-[#d4af37]/40 hover:border-[#d4af37]/60 bg-black/20'
          }
        `}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf"
          onChange={handleFileSelect}
          className="hidden"
        />

        {uploadedFile ? (
          <div className="space-y-3">
            <p className="text-[#d4af37] text-lg font-light">
              {uploadedFile.name}
            </p>
            <p className="text-gray-500 text-sm">
              Click to upload a different document
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            <p className="text-[#d4af37] text-lg font-light">
              Upload PDF
            </p>
            <p className="text-gray-500 text-sm">
              Drag and drop or click to select
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
