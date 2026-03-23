import React, { useState } from 'react';
import axios from 'axios';
import { UploadCloud, Leaf, Loader2, Activity } from 'lucide-react';
import ResultCard from './ResultCard';

const UploadSection = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedImage(file);
      setPreviewUrl(URL.createObjectURL(file));
      setResult(null);
      setError(null);
    }
  };

  const handleUpload = async () => {
    if (!selectedImage) return;

    setLoading(true);
    setError(null);
    const formData = new FormData();
    formData.append('file', selectedImage);

    try {
      const response = await axios.post('http://localhost:8000/predict', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setResult(response.data);
    } catch (err) {
      setError('An error occurred during prediction. Please ensure backend is running across localhost:8000.');
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setSelectedImage(null);
    setPreviewUrl(null);
    setResult(null);
    setError(null);
  };

  return (
    <div className="flex flex-col md:flex-row gap-8 items-start justify-center animate-in fade-in duration-500">
      <div className="w-full md:w-1/2 bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
        <div className="mb-6 text-center">
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Upload Leaf Image</h2>
          <p className="text-slate-500 text-sm">Upload a close-up image of a plant leaf for instant disease detection.</p>
        </div>

        {!previewUrl ? (
          <div className="relative">
            <input 
              type="file" 
              accept="image/*" 
              onChange={handleImageChange} 
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
            />
            <div className="border-2 border-dashed border-nature-200 rounded-xl p-12 flex flex-col items-center justify-center text-center hover:bg-slate-50 hover:border-nature-300 transition-colors bg-white group mt-4">
              <div className="w-16 h-16 bg-nature-50 group-hover:bg-nature-100 transition-colors rounded-full flex items-center justify-center text-nature-500 mb-4">
                <UploadCloud size={32} />
              </div>
              <p className="text-lg font-medium text-slate-700 mb-1">Click or drag image here</p>
              <p className="text-sm text-slate-400">Supports JPG, PNG (Max 5MB)</p>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="relative rounded-xl overflow-hidden border border-slate-200 h-64 bg-slate-100">
              <img src={previewUrl} alt="Preview" className="w-full h-full object-contain" />
              <button 
                onClick={reset}
                className="absolute top-2 right-2 bg-white/80 backdrop-blur text-slate-700 hover:text-red-500 p-2 rounded-lg text-sm font-medium shadow-sm transition-colors"
                title="Remove image"
              >
                ✕
              </button>
            </div>
            
            <button
              onClick={handleUpload}
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-nature-600 hover:bg-nature-500 text-white rounded-xl font-medium transition-all shadow-md shadow-nature-200 disabled:opacity-70"
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin" size={20} />
                  <span>Analyzing Plant...</span>
                </>
              ) : (
                <>
                  <Leaf size={20} />
                  <span>Diagnose Disease</span>
                </>
              )}
            </button>
          </div>
        )}

        {error && (
          <div className="mt-4 p-4 bg-red-50 text-red-600 rounded-xl text-sm border border-red-100 animate-in fade-in">
            {error}
          </div>
        )}
      </div>

      <div className="w-full md:w-1/2">
        {result ? (
          <ResultCard data={result} />
        ) : (
          <div className="h-full min-h-[400px] flex flex-col items-center justify-center border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50 text-slate-400 p-8 text-center">
            <div className="w-20 h-20 bg-white shadow-sm rounded-full flex items-center justify-center mb-6 text-slate-300">
              <Activity size={40} />
            </div>
            <h3 className="text-lg font-medium text-slate-600 mb-2">Awaiting Image</h3>
            <p className="text-sm max-w-[250px] leading-relaxed">Upload a leaf image on the left to view the diagnosis results here.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default UploadSection;
