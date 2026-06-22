import React, { useState } from 'react';
import { Info, XCircle, ArrowRight, Check, Dumbbell, Clock, ChevronDown, ChevronUp } from 'lucide-react';
import { EXERCISES } from '../data/exercises';

export default function WorkoutSession({ activeWorkout, completeSet, skipRest, adjustTimer, nextExercise, quitWorkout, timerRemaining, timerTotal, isResting }) {
    const [isGuideExpanded, setIsGuideExpanded] = useState(false);
    
    const { exerciseIds, currentExerciseIndex, currentSet } = activeWorkout;
    const exerciseId = exerciseIds[currentExerciseIndex];
    const ex = EXERCISES[exerciseId];

    if (!ex) return null;

    // SVG parameters for the circular timer
    const radius = 65;
    const strokeWidth = 6;
    const circumference = radius * 2 * Math.PI;
    const strokeDashoffset = isResting 
        ? circumference - (timerRemaining / timerTotal) * circumference 
        : circumference;

    const isLastExercise = currentExerciseIndex === exerciseIds.length - 1;
    const isExerciseCompleted = currentSet > ex.sets;

    return (
        <div className="max-w-5xl mx-auto space-y-4">
            {/* Mobile Header / Exercise Detail Box */}
            <div className="bg-[#121420]/65 border border-white/5 p-4 lg:p-6 rounded-2xl backdrop-blur-md space-y-4">
                <div className="flex justify-between items-start gap-4">
                    <div className="space-y-1">
                        <span className="text-[10px] lg:text-xs font-bold text-[#bfff00] uppercase tracking-wider">
                            Gerakan {currentExerciseIndex + 1} dari {exerciseIds.length}
                        </span>
                        <h2 className="text-lg lg:text-2xl font-black text-white leading-snug">{ex.name}</h2>
                        <p className="text-[11px] lg:text-xs text-[#94a3b8]">Target: <span className="text-white/80 font-semibold">{ex.target}</span></p>
                    </div>
                    <div className="bg-[#bfff00]/10 border border-[#bfff00]/20 text-[#bfff00] px-2 py-1 rounded-lg text-[10px] font-black tracking-wider whitespace-nowrap">
                        2 × 15 kg
                    </div>
                </div>

                {/* Collapsible Accordion Guide for Mobile */}
                <div className="border border-white/5 rounded-xl bg-black/10 overflow-hidden">
                    <button 
                        onClick={() => setIsGuideExpanded(!isGuideExpanded)}
                        className="w-full px-4 py-3 flex justify-between items-center text-xs font-bold text-[#94a3b8] hover:text-white transition-colors duration-200"
                    >
                        <span className="flex items-center gap-1.5">
                            <Info className="w-4 h-4 text-[#bfff00]" />
                            Panduan Gerakan & Pro-Tip
                        </span>
                        {isGuideExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>
                    
                    {isGuideExpanded && (
                        <div className="px-4 pb-4 pt-1 space-y-3 border-t border-white/5 text-[11px] text-[#94a3b8] leading-relaxed animate-in fade-in slide-in-from-top-1 duration-200">
                            {/* Steps list */}
                            <div className="space-y-1">
                                <span className="font-bold text-white text-[10px] uppercase">Langkah:</span>
                                <ol className="list-decimal pl-4 space-y-1">
                                    {ex.steps.map((step, idx) => <li key={idx}>{step}</li>)}
                                </ol>
                            </div>
                            {/* Pro tip */}
                            <div className="bg-[#bfff00]/5 border border-[#bfff00]/10 p-2.5 rounded-lg text-white/90">
                                <span className="font-bold text-[#bfff00] block text-[10px] mb-0.5">INTENSIFIKASI 15KG:</span>
                                {ex.proTip}
                            </div>
                        </div>
                    )}
                </div>

                {/* Large Desktop Illustration (Hidden on mobile) */}
                <div className="hidden lg:flex relative overflow-hidden bg-black/30 border border-white/5 rounded-xl h-[160px] items-center justify-center">
                    <div className={`flex flex-col items-center justify-center ${isResting ? 'opacity-30' : 'animate-bounce'}`} style={{ animationDuration: '3s' }}>
                        <Dumbbell className="w-12 h-12 text-[#bfff00] filter drop-shadow-[0_0_10px_rgba(191,255,0,0.3)]" />
                    </div>
                </div>
            </div>

            {/* Set Tracker & Actions */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                {/* Column Left: Set list */}
                <div className="lg:col-span-7 bg-[#121420]/65 border border-white/5 p-4 lg:p-6 rounded-2xl backdrop-blur-md flex flex-col justify-between">
                    <div className="space-y-3">
                        <div className="flex justify-between items-center border-b border-white/5 pb-2 mb-3">
                            <h3 className="text-sm font-extrabold text-white">Pelacakan Set</h3>
                            <span className="font-mono text-[10px] font-bold text-[#bfff00] bg-[#bfff00]/10 px-2 py-0.5 rounded-full border border-[#bfff00]/20">
                                Tempo: {ex.tempo}
                            </span>
                        </div>

                        {/* Sets list check items */}
                        <div className="space-y-2">
                            {Array.from({ length: ex.sets }).map((_, idx) => {
                                const s = idx + 1;
                                const isActive = s === currentSet && !isExerciseCompleted;
                                const isCompleted = s < currentSet || isExerciseCompleted;

                                return (
                                    <div
                                        key={s}
                                        className={`grid grid-cols-4 items-center px-4 py-2.5 border rounded-xl transition-all duration-200 ${
                                            isActive
                                                ? 'bg-[#bfff00]/3 border-[#bfff00] shadow-[inset_0_0_8px_rgba(191,255,0,0.03)]'
                                                : isCompleted
                                                ? 'border-white/5 bg-white/0.5 opacity-40'
                                                : 'border-white/5 bg-white/1'
                                        }`}
                                    >
                                        <div className="font-extrabold text-xs text-white">Set {s}</div>
                                        <div className="text-[10px] text-[#94a3b8] flex items-center gap-1">
                                            <Dumbbell className="w-3 h-3" /> {ex.weight} kg
                                        </div>
                                        <div className="text-[10px] text-[#94a3b8] flex items-center gap-1">
                                            <Clock className="w-3 h-3" /> {ex.reps}
                                        </div>
                                        <div className="justify-self-end">
                                            <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-all duration-200 ${
                                                isCompleted
                                                    ? 'bg-[#bfff00] border-[#bfff00] text-[#07080c]'
                                                    : isActive
                                                    ? 'border-[#bfff00]'
                                                    : 'border-[#64748b]'
                                            }`}>
                                                {isCompleted && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* Column Right: Action Panel / Rest Timer */}
                <div className="lg:col-span-5 bg-[#121420]/65 border border-white/5 p-4 lg:p-6 rounded-2xl backdrop-blur-md flex flex-col justify-between space-y-4">
                    {/* Active Controller Container */}
                    <div className="bg-black/20 border border-white/5 rounded-xl p-4 flex flex-col items-center justify-center min-h-[160px]">
                        {isResting ? (
                            <div className="w-full flex flex-col items-center justify-center space-y-3">
                                {/* Compact Circular SVG Timer */}
                                <div className="relative w-28 h-28 flex items-center justify-center">
                                    <svg className="absolute -rotate-90 transform" width="120" height="120">
                                        <circle 
                                            stroke="#1e2230" 
                                            strokeWidth={strokeWidth} 
                                            fill="transparent" 
                                            r={radius} 
                                            cx="60" 
                                            cy="60"
                                        />
                                        <circle 
                                            stroke="#bfff00" 
                                            strokeWidth={strokeWidth} 
                                            fill="transparent" 
                                            r={radius} 
                                            cx="60" 
                                            cy="60"
                                            strokeDasharray={`${circumference} ${circumference}`}
                                            strokeDashoffset={strokeDashoffset}
                                            className="transition-all duration-300"
                                        />
                                    </svg>
                                    <div className="font-mono text-2xl font-black text-[#bfff00] drop-shadow-[0_0_10px_rgba(191,255,0,0.3)]">
                                        {timerRemaining}
                                    </div>
                                </div>

                                <div className="flex gap-2 w-full">
                                    <button 
                                        onClick={() => adjustTimer(-10)}
                                        className="flex-1 font-bold text-[10px] py-1 border border-white/5 rounded-lg bg-white/2 hover:bg-white/5 text-white/90"
                                    >
                                        -10s
                                    </button>
                                    <button 
                                        onClick={() => adjustTimer(10)}
                                        className="flex-1 font-bold text-[10px] py-1 border border-white/5 rounded-lg bg-white/2 hover:bg-white/5 text-white/90"
                                    >
                                        +10s
                                    </button>
                                </div>

                                <button 
                                    onClick={skipRest}
                                    className="w-full font-bold text-[10px] py-2 rounded-lg bg-red-500 hover:bg-red-600 text-white transition-all duration-200"
                                >
                                    Lewati Istirahat
                                </button>
                            </div>
                        ) : isExerciseCompleted ? (
                            <div className="text-center space-y-1.5 p-2">
                                <p className="text-[#bfff00] font-bold text-xs flex items-center justify-center gap-1">
                                    <Check className="w-4 h-4 stroke-[3]" /> Semua Set Selesai!
                                </p>
                                <p className="text-[10px] text-[#94a3b8]">Tekan tombol "Gerakan Selanjutnya" di bawah.</p>
                            </div>
                        ) : (
                            <div className="w-full text-center space-y-3">
                                <p className="text-[10px] text-[#94a3b8]">Selesaikan set Anda lalu ketuk tombol di bawah:</p>
                                <button 
                                    onClick={completeSet}
                                    className="w-full font-bold text-xs py-3.5 rounded-xl bg-[#bfff00] text-[#07080c] hover:bg-[#d4ff33] transition-all duration-200 shadow-[0_3px_10px_rgba(191,255,0,0.1)] flex items-center justify-center gap-1.5"
                                >
                                    <Check className="w-4 h-4 stroke-[3]" /> Selesai Set {currentSet}
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Navigation Buttons */}
                    <div className="flex gap-2">
                        <button 
                            onClick={() => {
                                if (confirm("Apakah Anda yakin ingin membatalkan sesi latihan aktif saat ini?")) {
                                    quitWorkout();
                                }
                            }}
                            className="flex-1 font-bold text-[10px] py-3 rounded-xl border border-red-500/40 text-red-400 hover:bg-red-500/10 hover:border-red-500 transition-all duration-200 flex items-center justify-center gap-1"
                        >
                            <XCircle className="w-3.5 h-3.5" /> Batal
                        </button>
                        <button 
                            onClick={nextExercise}
                            disabled={!isExerciseCompleted}
                            className="flex-1 font-bold text-[10px] py-3 rounded-xl border border-white/5 bg-white/2 hover:bg-white/5 text-white disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center gap-1"
                        >
                            {isLastExercise ? 'Selesai' : 'Lanjut'} <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
