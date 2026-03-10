import React, { useState } from "react";
import {
  CloudUpload,
  Loader2,
  CheckCircle,
  XCircle,
} from "lucide-react"; // icons

const UploadBox = ({ onUpload }) => {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [dragOver, setDragOver] = useState(false);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setResult(null);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files.length > 0) {
      setFile(e.dataTransfer.files[0]);
      setResult(null);
    }
  };

  const handleSubmit = () => {
    if (!file) return;
    setLoading(true);
    setResult(null);

    // simulate upload + processing
    setTimeout(() => {
      setLoading(false);
      const isFake = Math.random() > 0.5;
      setResult({
        status: isFake ? "Deepfake Detected" : "Likely Real",
        confidence: Math.floor(70 + Math.random() * 30),
      });

      if (onUpload) onUpload(file);
    }, 3000);
  };

  return (
    <div className="flex flex-col items-center justify-center w-full">
      {/* Upload Box */}
      <div
        className={`w-full max-w-2xl p-6 border-2 rounded-xl shadow-xl text-center transition-all 
        ${dragOver
            ? "border-purple-500 bg-purple-900/20"
            : "border-dashed border-purple-400 bg-gradient-to-b from-slate-800 to-slate-900"
          }
        hover:shadow-purple-500/20`}
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
      >
        <CloudUpload
          className={`w-12 h-12 mx-auto mb-3 ${dragOver
              ? "text-purple-500 animate-pulse"
              : "text-purple-400 animate-bounce"
            }`}
        />
        <p className="text-gray-300 mb-3">
          Drag & Drop your video here or select a file
        </p>

        <input
          type="file"
          onChange={handleFileChange}
          className="hidden"
          id="fileInput"
        />

        {/* Buttons Row */}
        <div className="flex justify-center gap-4">
          <label
            htmlFor="fileInput"
            className="cursor-pointer bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 transition-all px-6 py-2 rounded-lg text-white shadow-md focus:ring-2 focus:ring-purple-400"
          >
            Choose File
          </label>

          <button
            onClick={handleSubmit}
            disabled={!file || loading}
            className={`px-6 py-2 rounded-lg font-medium transition-all shadow-md focus:ring-2 
              ${loading
                ? "bg-blue-500 cursor-wait text-white"
                : file
                  ? "bg-blue-600 hover:bg-blue-700 text-white"
                  : "bg-gray-700 text-gray-400 cursor-not-allowed"
              }`}
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <Loader2 className="w-5 h-5 animate-spin" />
                Processing...
              </span>
            ) : (
              "Upload & Analyze"
            )}
          </button>
        </div>

        {file && (
          <p className="text-sm text-gray-400 mt-3">
            Selected: <span className="text-white">{file.name}</span>
          </p>
        )}
      </div>

      {/* Result Section */}
      <div className="mt-8 w-full max-w-2xl text-center">
        {loading && (
          <div className="flex flex-col items-center animate-pulse">
            <Loader2 className="w-10 h-10 animate-spin text-blue-400" />
            <p className="mt-2 text-gray-300">
              Analyzing your video, please wait...
            </p>
          </div>
        )}

        {result && (
          <div
            className={`mt-6 p-6 rounded-xl shadow-xl transform transition-all duration-500 
            ${result.status === "Deepfake Detected"
                ? "bg-red-900/40 border border-red-500 animate-fadeIn"
                : "bg-green-900/40 border border-green-500 animate-fadeIn"
              }`}
          >
            {result.status === "Deepfake Detected" ? (
              <XCircle className="w-10 h-10 text-red-500 mx-auto mb-2 animate-pulse" />
            ) : (
              <CheckCircle className="w-10 h-10 text-green-500 mx-auto mb-2 animate-bounce" />
            )}
            <h3 className="text-xl font-bold text-white">{result.status}</h3>
            <p className="text-gray-300">
              Confidence: {result.confidence}%
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default UploadBox;