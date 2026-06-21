import React from 'react';
import { X, Lightbulb } from 'lucide-react';
import { EXERCISES } from '../data/exercises';

export default function ExerciseModal({ exerciseId, onClose }) {
    const ex = EXERCISES[exerciseId];
    if (!ex) return null;

    return (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-sm z-[1000] flex items-center justify-center p-4 transition-all duration-300">
            <div className="bg-[#121420]/95 border border-[#bfff00]/25 rounded-3xl p-6 lg:p-8 max-w-2xl w-full relative shadow-2xl animate-in fade-in slide-in-from-bottom-6 duration-300">
                
                {/* Close Button */}
                <button 
                    onClick={onClose}
                    className="absolute top-4 right-4 bg-white/2 hover:bg-[#bfff00]/10 hover:text-[#bfff00] text-[#94a3b8] w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200"
                >
                    <X className="w-5 h-5" />
                </button>

                <div className="space-y-6">
                    {/* Header */}
                    <div className="space-y-2">
                        <span className="inline-block px-2.5 py-1 border border-[#bfff00]/20 text-[#bfff00] bg-[#bfff00]/5 rounded-lg text-xs font-bold uppercase tracking-wider">
                            {ex.category}
                        </span>
                        <h2 className="text-xl lg:text-2xl font-black text-white">{ex.name}</h2>
                        <p className="text-xs text-[#94a3b8]">Target Utama: <strong className="text-white/90 font-semibold">{ex.target}</strong></p>
                    </div>

                    {/* Columns */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-white/5 pt-6">
                        {/* Steps */}
                        <div className="space-y-3">
                            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Cara Melakukan:</h4>
                            <ol className="list-decimal pl-4 space-y-2 text-xs text-[#94a3b8] leading-relaxed">
                                {ex.steps.map((step, idx) => (
                                    <li key={idx}>{step}</li>
                                ))}
                            </ol>
                        </div>

                        {/* Mistakes & Pro-Tip */}
                        <div className="space-y-5">
                            <div className="space-y-3">
                                <h4 className="text-xs font-bold text-white uppercase tracking-wider">Kesalahan Umum:</h4>
                                <ul className="space-y-2">
                                    {ex.mistakes.map((mistake, idx) => (
                                        <li key={idx} className="relative pl-4 text-xs text-red-400 leading-relaxed before:content-['×'] before:absolute before:left-0 before:text-red-500 before:font-bold before:text-sm">
                                            {mistake}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Intensity pro tip */}
                            <div className="bg-[#bfff00]/5 border border-[#bfff00]/20 rounded-2xl p-4 space-y-1.5">
                                <h5 className="text-xs font-bold text-[#bfff00] flex items-center gap-1">
                                    <Lightbulb className="w-4 h-4" /> Intensifikasi Dumbbell 15kg:
                                </h5>
                                <p className="text-[11px] text-[#94a3b8] leading-relaxed">{ex.proTip}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
