import React from 'react';
import { Dumbbell } from 'lucide-react';

export default function WorkoutSetup({ startWorkout }) {
    const splits = [
        {
            id: 'push',
            title: 'Push Day',
            desc: 'Fokus melatih otot pendorong (Dada, Bahu, Triceps) dengan kombinasi latihan compound dan isolasi.',
            badge: 'Push',
            badgeColor: 'border-[#bfff00]/20 text-[#bfff00] bg-[#bfff00]/5',
            bulletColor: 'text-[#bfff00]',
            exercises: [
                'DB Floor Press',
                'Incline Floor Press',
                'Arnold Press',
                'Lateral Raises',
                'Overhead Extension'
            ]
        },
        {
            id: 'pull',
            title: 'Pull Day',
            desc: 'Fokus melatih otot penarik (Punggung, Rear Delts, Biceps) dan rantai belakang paha.',
            badge: 'Pull',
            badgeColor: 'border-[#06b6d4]/20 text-[#06b6d4] bg-[#06b6d4]/5',
            bulletColor: 'text-[#06b6d4]',
            exercises: [
                'Romanian Deadlift',
                'Single-Arm Row',
                'Chest-Supported Row',
                'Rear Delt Fly',
                'Hammer Curl'
            ]
        },
        {
            id: 'legs',
            title: 'Legs & Core',
            desc: 'Latihan paha yang intensitasnya ditingkatkan secara unilateral, ditambah latihan otot perut.',
            badge: 'Legs & Core',
            badgeColor: 'border-yellow-500/20 text-yellow-500 bg-yellow-500/5',
            bulletColor: 'text-yellow-500',
            exercises: [
                'Goblet Squat',
                'Bulgarian Split Squat',
                'Single-Leg RDL',
                'Calf Raises',
                'Russian Twists',
                'Weighted Crunch'
            ]
        }
    ];

    return (
        <div className="max-w-6xl mx-auto space-y-12">
            <div className="text-center space-y-3">
                <h2 className="text-2xl lg:text-3xl font-extrabold text-white">Pilih Sesi Latihan Hari Ini</h2>
                <p className="text-[#94a3b8] text-sm lg:text-base">Pastikan Anda sudah melakukan pemanasan singkat (warming up) sebelum memulai.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {splits.map((split) => (
                    <div 
                        key={split.id} 
                        className="bg-[#121420]/65 border border-white/5 rounded-3xl p-6 flex flex-col justify-between hover:border-[#bfff00]/20 hover:-translate-y-1.5 transition-all duration-300 shadow-xl"
                    >
                        <div className="space-y-5">
                            <span className={`inline-block px-3 py-1 border rounded-lg text-xs font-bold uppercase tracking-wider ${split.badgeColor}`}>
                                {split.badge}
                            </span>
                            <div className="space-y-2">
                                <h3 className="text-xl font-extrabold text-white">{split.title}</h3>
                                <p className="text-xs text-[#94a3b8] leading-relaxed">{split.desc}</p>
                            </div>
                            <ul className="space-y-2.5">
                                {split.exercises.map((ex, index) => (
                                    <li key={index} className="flex items-center gap-3 text-sm text-white/90">
                                        <Dumbbell className={`w-3.5 h-3.5 ${split.bulletColor}`} />
                                        <span>{ex}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        
                        <button 
                            onClick={() => startWorkout(split.id)}
                            className="mt-8 w-full font-bold text-sm px-6 py-3.5 rounded-xl bg-[#bfff00] text-[#07080c] hover:bg-[#d4ff33] transition-all duration-200 shadow-[0_4px_15px_rgba(191,255,0,0.15)]"
                        >
                            Mulai {split.title}
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}
