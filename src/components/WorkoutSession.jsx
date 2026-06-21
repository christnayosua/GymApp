import React, { useState, useEffect, useRef } from 'react';
import { Info, XCircle, ArrowRight, Check, Dumbbell, Clock } from 'lucide-react';
import { EXERCISES } from '../data/exercises';

export default function WorkoutSession({ activeWorkout, completeSet, skipRest, adjustTimer, nextExercise, quitWorkout, timerRemaining, timerTotal, isResting }) {
    const { exerciseIds, currentExerciseIndex, currentSet, completedSetsData } = activeWorkout;
    const exerciseId = exerciseIds[currentExerciseIndex];
    const ex = EXERCISES[exerciseId];

    if (!ex) return null;

    // SVG parameters for the circular timer
    const radius = 70;
    const strokeWidth = 8;
    const circumference = radius * 2 * Math.PI;
    const strokeDashoffset = isResting 
        ? circumference - (timerRemaining / timerTotal) * circumference 
        : circumference;

    const isLastExercise = currentExerciseIndex === exerciseIds.length - 1;
    const isExerciseCompleted = currentSet > ex.sets;

    return (
        <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Left Panel: Exercise Detail */}
                <div className="bg-[#121420]/65 border border-white/5 p-6 rounded-3xl backdrop-blur-md flex flex-col justify-between space-y-6">
                    <div className="space-y-4">
                        <div className="space-y-1">
                            <span className="text-xs font-bold text-[#bfff00] uppercase tracking-wider">
                                Gerakan {currentExerciseIndex + 1} dari {exerciseIds.length}
                            </span>
                            <h2 className="text-2xl font-black text-white">{ex.name}</h2>
                            <p className="text-xs text-[#94a3b8]">Target Utama: <strong className="text-white/90 font-semibold">{ex.target}</strong></p>
                        </div>

                        {/* Interactive Dumbbell Lift Visual */}
                        <div className="relative overflow-hidden bg-black/30 border border-white/5 rounded-2xl h-[250px] flex items-center justify-center">
                            <div className="absolute top-4 right-4 bg-black/60 border border-white/5 px-3 py-1.5 rounded-lg font-bold text-xs">
                                2 × 15 kg
                            </div>
                            <div className={`flex flex-col items-center justify-center ${isResting ? 'opacity-30' : 'animate-bounce'}`} style={{ animationDuration: '3s' }}>
                                <Dumbbell className="w-20 h-20 text-[#bfff00] filter drop-shadow-[0_0_15px_rgba(191,255,0,0.3)]" />
                                <div className="absolute w-24 h-24 border-2 border-[#bfff00]/30 rounded-full animate-ping pointer-events-none" style={{ animationDuration: '2s' }}></div>
                            </div>
                        </div>

                        {/* Pro Tip Box */}
                        <div className="bg-white/2 border border-white/5 rounded-2xl p-5 space-y-2">
                            <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
                                <Info className="w-4 h-4 text-[#bfff00]" />
                                Panduan Pro (Dumbbell 15kg):
                            </h4>
                            <p className="text-xs text-[#94a3b8] leading-relaxed">{ex.proTip}</p>
                        </div>
                    </div>
                </div>

                {/* Right Panel: Set Tracker & Timer */}
                <div className="bg-[#121420]/65 border border-white/5 p-6 rounded-3xl backdrop-blur-md flex flex-col justify-between min-h-[500px]">
                    <div>
                        <div className="flex justify-between items-center border-b border-white/5 pb-4 mb-6">
                            <h3 className="text-lg font-extrabold text-white">Pelacakan Set</h3>
                            <span className="font-mono text-xs font-bold text-[#bfff00] bg-[#bfff00]/10 px-3 py-1.5 rounded-full border border-[#bfff00]/20">
                                Tempo: {ex.tempo}
                            </span>
                        </div>

                        {/* Sets Checklist */}
                        <div className="space-y-3">
                            {Array.from({ length: ex.sets }).map((_, idx) => {
                                const s = idx + 1;
                                const isActive = s === currentSet && !isExerciseCompleted;
                                const isCompleted = s < currentSet || isExerciseCompleted;

                                return (
                                    <div
                                        key={s}
                                        className={`grid grid-cols-4 items-center px-5 py-4 border rounded-2xl transition-all duration-200 ${
                                            isActive
                                                ? 'bg-[#bfff00]/3 border-[#bfff00] shadow-[inset_0_0_10px_rgba(191,255,0,0.05)]'
                                                : isCompleted
                                                ? 'border-white/5 bg-white/0.5 opacity-50'
                                                : 'border-white/5 bg-white/1'
                                        }`}
                                    >
                                        <div className="font-extrabold text-sm text-white">Set {s}</div>
                                        <div className="text-xs text-[#94a3b8] flex items-center gap-1">
                                            <Dumbbell className="w-3.5 h-3.5" /> {ex.weight} kg
                                        </div>
                                        <div className="text-xs text-[#94a3b8] flex items-center gap-1">
                                            <Clock className="w-3.5 h-3.5" /> {ex.reps}
                                        </div>
                                        <div className="justify-self-end">
                                            <div className={`w-6 h-6 rounded-full border flex items-center justify-center transition-all duration-200 ${
                                                isCompleted
                                                    ? 'bg-[#bfff00] border-[#bfff00] text-[#07080c]'
                                                    : isActive
                                                    ? 'border-[#bfff00]'
                                                    : 'border-[#64748b]'
                                            }`}>
                                                {isCompleted && <Check className="w-4 h-4" />}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Action Panel / Timer Section */}
                    <div className="mt-8 mb-6 bg-black/20 border border-white/5 rounded-2xl p-6 min-h-[220px] flex items-center justify-center">
                        {isResting ? (
                            <div className="w-full flex flex-col items-center justify-center space-y-5 animate-pulse">
                                {/* Circular SVG Timer */}
                                <div className="relative w-40 h-40 flex items-center justify-center">
                                    <svg className="absolute -rotate-90 transform" width="160" height="160">
                                        <circle 
                                            stroke="#1e2230" 
                                            strokeWidth={strokeWidth} 
                                            fill="transparent" 
                                            r={radius} 
                                            cx="80" 
                                            cy="80"
                                        />
                                        <circle 
                                            stroke="#bfff00" 
                                            strokeWidth={strokeWidth} 
                                            fill="transparent" 
                                            r={radius} 
                                            cx="80" 
                                            cy="80"
                                            strokeDasharray={`${circumference} ${circumference}`}
                                            strokeDashoffset={strokeDashoffset}
                                            className="transition-all duration-300"
                                        />
                                    </svg>
                                    <div className="font-mono text-4xl font-black text-[#bfff00] drop-shadow-[0_0_15px_rgba(191,255,0,0.3)]">
                                        {timerRemaining}
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <button 
                                        onClick={() => adjustTimer(-10)}
                                        className="font-bold text-xs px-4 py-2 border border-white/5 rounded-lg hover:bg-white/5 text-white/95"
                                    >
                                        -10s
                                    </button>
                                    <button 
                                        onClick={() => adjustTimer(10)}
                                        className="font-bold text-xs px-4 py-2 border border-white/5 rounded-lg hover:bg-white/5 text-white/95"
                                    >
                                        +10s
                                    </button>
                                </div>

                                <button 
                                    onClick={skipRest}
                                    className="w-full font-bold text-xs py-3.5 rounded-xl bg-red-500 hover:bg-red-600 text-white transition-all duration-200"
                                >
                                    Lewati Istirahat
                                </button>
                            </div>
                        ) : isExerciseCompleted ? (
                            <div className="text-center space-y-2">
                                <p className="text-[#bfff00] font-bold text-sm flex items-center justify-center gap-1.5">
                                    <Check className="w-5 h-5" /> Semua Set Selesai!
                                </p>
                                <p className="text-xs text-[#94a3b8]">Silakan lanjut ke gerakan berikutnya menggunakan tombol di bawah.</p>
                            </div>
                        ) : (
                            <div className="w-full text-center space-y-4">
                                <p className="text-xs text-[#94a3b8]">Selesaikan set Anda saat ini lalu tekan tombol di bawah:</p>
                                <button 
                                    onClick={completeSet}
                                    className="w-full font-bold text-base py-4 rounded-xl bg-[#bfff00] text-[#07080c] hover:bg-[#d4ff33] transition-all duration-200 shadow-[0_4px_15px_rgba(191,255,0,0.15)] flex items-center justify-center gap-2"
                                >
                                    <Check className="w-5 h-5 font-black" /> Selesai Set {currentSet}
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Navigation Footer */}
                    <div className="flex gap-4">
                        <button 
                            onClick={() => {
                                if (confirm("Apakah Anda yakin ingin membatalkan sesi latihan aktif saat ini?")) {
                                    quitWorkout();
                                }
                            }}
                            className="flex-grow font-bold text-xs py-3.5 px-4 rounded-xl border border-red-500/40 text-red-400 hover:bg-red-500/10 hover:border-red-500 transition-all duration-200 flex items-center justify-center gap-1.5"
                        >
                            <XCircle className="w-4 h-4" /> Batalkan Sesi
                        </button>
                        <button 
                            onClick={nextExercise}
                            disabled={!isExerciseCompleted}
                            className="flex-grow font-bold text-xs py-3.5 px-4 rounded-xl border border-white/5 bg-white/2 hover:bg-white/5 text-white disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center gap-1.5"
                        >
                            {isLastExercise ? 'Selesaikan Latihan' : 'Gerakan Selanjutnya'} <ArrowRight className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
