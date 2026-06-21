import React, { useState } from 'react';
import { Search, Dumbbell, Lightbulb } from 'lucide-react';
import { EXERCISES } from '../data/exercises';
import ExerciseModal from './ExerciseModal';

export default function ExerciseLibrary() {
    const [filter, setFilter] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedExerciseId, setSelectedExerciseId] = useState(null);

    const categories = [
        { id: 'all', label: 'Semua' },
        { id: 'chest', label: 'Dada' },
        { id: 'back', label: 'Punggung' },
        { id: 'shoulders', label: 'Bahu' },
        { id: 'legs', label: 'Kaki' },
        { id: 'arms', label: 'Lengan' },
        { id: 'core', label: 'Perut' }
    ];

    const exercises = Object.values(EXERCISES);

    const filteredExercises = exercises.filter(ex => {
        const matchesFilter = filter === 'all' || ex.category === filter;
        const matchesSearch = ex.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                              ex.target.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    return (
        <div className="space-y-8">
            <div className="space-y-4">
                <h2 className="text-2xl lg:text-3xl font-extrabold text-white">Katalog Gerakan (2 × 15 kg Dumbbell)</h2>
                <p className="text-sm text-[#94a3b8]">Daftar gerakan latihan lengkap yang dirancang khusus untuk latihan di rumah menggunakan dumbbell tetap 15 kg.</p>
                
                {/* Search & Filter Bar */}
                <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between border-t border-white/5 pt-6">
                    {/* Category Selector */}
                    <div className="flex flex-wrap gap-2">
                        {categories.map((cat) => (
                            <button
                                key={cat.id}
                                onClick={() => setFilter(cat.id)}
                                className={`px-4 py-2 text-xs font-bold rounded-full transition-all duration-200 border ${
                                    filter === cat.id
                                        ? 'bg-[#bfff00] text-[#07080c] border-[#bfff00] shadow-[0_4px_12px_rgba(191,255,0,0.2)]'
                                        : 'bg-white/2 text-[#94a3b8] border-white/5 hover:text-white hover:bg-white/5'
                                }`}
                            >
                                {cat.label}
                            </button>
                        ))}
                    </div>

                    {/* Search Field */}
                    <div className="relative md:w-80 w-full">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#64748b] w-4 h-4" />
                        <input
                            type="text"
                            placeholder="Cari gerakan atau target otot..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-[#121420]/65 border border-white/5 rounded-full pl-11 pr-5 py-3 text-xs text-white placeholder-[#64748b] focus:outline-none focus:border-[#bfff00]/50 transition-all duration-200"
                        />
                    </div>
                </div>
            </div>

            {/* Exercise Cards Grid */}
            {filteredExercises.length === 0 ? (
                <div className="text-center py-20 bg-[#121420]/30 border border-white/5 rounded-3xl">
                    <p className="text-sm text-[#94a3b8]">Tidak menemukan gerakan yang cocok dengan pencarian Anda.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredExercises.map((ex) => (
                        <div
                            key={ex.id}
                            onClick={() => setSelectedExerciseId(ex.id)}
                            className="bg-[#121420]/65 border border-white/5 p-6 rounded-2xl flex flex-col justify-between cursor-pointer hover:border-[#bfff00]/30 hover:-translate-y-1 transition-all duration-300 relative overflow-hidden group shadow-lg"
                        >
                            {/* Bottom underline accent on hover */}
                            <div className="absolute bottom-0 left-0 w-full h-[3px] bg-transparent group-hover:bg-[#bfff00] transition-all duration-200"></div>
                            
                            <div className="space-y-4">
                                <div className="flex justify-between items-center">
                                    <span className="px-2 py-0.5 border border-white/5 text-[10px] font-bold uppercase tracking-wider text-[#94a3b8] rounded-md bg-[#121420] group-hover:border-[#bfff00]/25 group-hover:text-[#bfff00] transition-all duration-200">
                                        {ex.category}
                                    </span>
                                    <Dumbbell className="w-4 h-4 text-[#64748b]" />
                                </div>
                                <div className="space-y-1">
                                    <h3 className="text-base font-extrabold text-white leading-snug">{ex.name}</h3>
                                    <p className="text-xs text-[#94a3b8] line-clamp-2 leading-relaxed">{ex.target}</p>
                                </div>
                            </div>
                            
                            <div className="mt-5 bg-white/2 rounded-xl p-3 flex gap-2.5 items-start">
                                <Lightbulb className="w-4 h-4 text-[#bfff00] shrink-0 mt-0.5" />
                                <span className="text-[10px] text-[#94a3b8] leading-relaxed line-clamp-2">
                                    {ex.proTip}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Exercise Detail Modal Popup */}
            {selectedExerciseId && (
                <ExerciseModal
                    exerciseId={selectedExerciseId}
                    onClose={() => setSelectedExerciseId(null)}
                />
            )}
        </div>
    );
}
