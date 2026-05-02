import React, { useState } from 'react';
import { UploadCloud, Flame, Droplet, Sun, CheckCircle } from 'lucide-react';

const ScannerSection = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [isHeatmapOn, setIsHeatmapOn] = useState(false);
  const [activeMetric, setActiveMetric] = useState('calories'); // calories, sugar, vitc

  // Handle File Upload
  const handleFileSelect = (e) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedImage(URL.createObjectURL(e.target.files[0]));
    }
  };

  return (
    <div className="bg-white rounded-[2.5rem] shadow-soft p-8 md:p-10 flex flex-col md:flex-row gap-8 items-center min-h-[400px]">
      
      {/* LEFT: Upload Area */}
      <div className="flex-1 w-full h-64 md:h-auto border-2 border-dashed border-gray-200 rounded-[2rem] bg-gray-50 flex flex-col items-center justify-center relative hover:bg-gray-100 transition-colors cursor-pointer group">
        <input 
            type="file" 
            className="absolute inset-0 opacity-0 cursor-pointer z-10"
            onChange={handleFileSelect}
            accept="image/*"
        />
        <div className="w-16 h-16 bg-white rounded-full shadow-sm flex items-center justify-center mb-4 text-gray-400 group-hover:text-[#F37021] transition-colors">
            <UploadCloud size={24} />
        </div>
        <p className="text-gray-500 font-medium text-center px-4">
            Drag & Drop <br/> fruit image or browse
        </p>
      </div>

      {/* RIGHT: Results Area (Matches the Design) */}
      <div className="flex-1 w-full flex flex-col items-center md:items-start space-y-6">
        
        {selectedImage ? (
           // IF IMAGE SELECTED: Show Interface
           <>
             {/* 1. The Fruit Image with optional Heatmap Overlay */}
             <div className="relative w-48 h-48 rounded-full shadow-md overflow-hidden mx-auto md:mx-0 border-4 border-white">
                <img src={selectedImage} alt="Analysis" className="w-full h-full object-cover" />
                {isHeatmapOn && (
                    <div className="absolute inset-0 bg-gradient-to-tr from-red-500/40 to-transparent mix-blend-overlay pointer-events-none"></div>
                )}
             </div>

             {/* 2. Controls & Data */}
             <div className="w-full bg-gray-50 rounded-2xl p-5 mt-2">
                
                {/* Header: Toggle */}
                <div className="flex justify-between items-center mb-6">
                    <span className="font-serif font-bold text-[#1A1A1A]">Heatmap Overlay</span>
                    <div 
                        className={`w-12 h-6 rounded-full p-1 cursor-pointer transition-colors ${isHeatmapOn ? 'bg-[#F37021]' : 'bg-gray-300'}`}
                        onClick={() => setIsHeatmapOn(!isHeatmapOn)}
                    >
                        <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${isHeatmapOn ? 'translate-x-6' : 'translate-x-0'}`}></div>
                    </div>
                </div>

                {/* Nutrition Pills */}
                <div className="flex gap-2 mb-4 justify-center md:justify-start">
                    <button 
                        onClick={() => setActiveMetric('calories')}
                        className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all ${activeMetric === 'calories' ? 'bg-[#F37021] text-white shadow-lg' : 'bg-white text-gray-500'}`}
                    >
                        <Flame size={14} /> Calories
                    </button>
                    <button 
                        onClick={() => setActiveMetric('sugar')}
                        className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all ${activeMetric === 'sugar' ? 'bg-[#F37021] text-white shadow-lg' : 'bg-white text-gray-500'}`}
                    >
                        <Droplet size={14} /> Sugar
                    </button>
                    <button 
                         onClick={() => setActiveMetric('vitc')}
                         className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all ${activeMetric === 'vitc' ? 'bg-[#F37021] text-white shadow-lg' : 'bg-white text-gray-500'}`}
                    >
                        <Sun size={14} /> Vit C
                    </button>
                </div>

                {/* Dynamic Result Text */}
                <div className="bg-white rounded-xl p-3 text-center mb-4 shadow-sm border border-gray-100">
                    <p className="text-[#1A1A1A] font-medium text-sm">
                        {activeMetric === 'calories' && "52 Calories - Low"}
                        {activeMetric === 'sugar' && "12g Sugar - Natural"}
                        {activeMetric === 'vitc' && "High Vitamin C Content"}
                    </p>
                </div>

                {/* Final Status Badge */}
                <div className="flex justify-center">
                    <div className="bg-green-100 text-green-700 px-6 py-2 rounded-full font-bold text-sm flex items-center gap-2">
                        <CheckCircle size={16} /> FRESH
                    </div>
                </div>

             </div>
           </>
        ) : (
           // IF NO IMAGE: Placeholder State
           <div className="h-full flex flex-col items-center justify-center opacity-40 text-center">
             <div className="w-32 h-32 bg-gray-200 rounded-full mb-4 animate-pulse"></div>
             <p className="font-serif text-xl">Waiting for upload...</p>
           </div>
        )}

      </div>
    </div>
  );
};

export default ScannerSection;