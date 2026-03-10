import React, { useState } from "react";
import Navbar from "./components/Navbar";
import UploadBox from "./components/UploadBox";
import ResultCard from "./components/ResultCard";
import Loader from "./components/Loader";
import { motion } from "framer-motion";

export default function App() {
  const [video, setVideo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleUpload = async (file) => {
  setVideo(URL.createObjectURL(file));
  setLoading(true);
  setResult(null);

  const formData = new FormData();
  formData.append("video", file);

  try {
    const response = await fetch("http://localhost:5000/upload", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    setLoading(false);

    if (data.result) {
      setResult({
        status: data.result === "REAL" ? "Real" : "Fake",
        confidence: parseFloat(data.confidence),
      });
    } else {
      alert("Error: " + data.error);
    }

  } catch (error) {
    console.error(error);
    setLoading(false);
    alert("Server error");
  }
};
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      <Navbar />

      <div className="container mx-auto px-4 py-10">
        <motion.h1
          className="text-4xl font-bold text-center mb-6"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Deepfake Video Detection
        </motion.h1>
        <p className="text-center text-gray-400 mb-10">
          Upload a video and let our AI detect if it's real or manipulated.
        </p>

        {!video && <UploadBox onUpload={handleUpload} />}

        {loading && <Loader />}

        {video && !loading && result && (
          <ResultCard video={video} result={result} />
        )}
      </div>
    </div>
  );
}
