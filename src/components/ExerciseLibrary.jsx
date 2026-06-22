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
        <div className="space-y-6">
            <div className="space-y-4">
                <div className="space-y-1">
                    <h2 className="text-xl lg:text-3xl font-extrabold text-white">Katalog Gerakan</h2>
                    <p className="text-xs text-[#94a3b8]">Panduan latihan lengkap menggunakan dumbbell tetap 15 kg di rumah.</p>
                </div>
                
                {/* Search & Swipeable Filter Bar */}
                <div className="space-y-3.5 border-t border-white/5 pt-4">
                    {/* Search Field (Always Full Width on mobile) */}
                    <div className="relative w-full">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#64748b] w-4 h-4" />
                        <input
                            type="text"
                            placeholder="Cari gerakan atau target otot..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-[#121420]/65 border border-white/5 rounded-full pl-11 pr-5 py-2.5 text-xs text-white placeholder-[#64748b] focus:outline-none focus:border-[#bfff00]/50 transition-all duration-200"
                        />
                    </div>

                    {/* Horizontally Scrollable Category Selector */}
                    <div className="relative -mx-4 px-4">
                        <div className="flex overflow-x-auto gap-2 pb-1.5 scrollbar-none whitespace-nowrap">
                            {categories.map((cat) => (
                                <button
                                    key={cat.id}
                                    onClick={() => setFilter(cat.id)}
                                    className={`px-4 py-2 text-xs font-bold rounded-full transition-all duration-200 border inline-block shrink-0 ${
                                        filter === cat.id
                                            ? 'bg-[#bfff00] text-[#07080c] border-[#bfff00] shadow-[0_3px_10px_rgba(191,255,0,0.15)]'
                                            : 'bg-white/2 text-[#94a3b8] border-white/5 hover:text-white'
                                    }`}
                                >
                                    {cat.label}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Exercise Cards Grid (One column on mobile, responsive grids on desktop) */}
            {filteredExercises.length === 0 ? (
                <div className="text-center py-16 bg-[#121420]/30 border border-white/5 rounded-2xl">
                    <p className="text-xs text-[#94a3b8]">Tidak menemukan gerakan yang cocok.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filteredExercises.map((ex) => (
                        <div
                            key={ex.id}
                            onClick={() => setSelectedExerciseId(ex.id)}
                            className="bg-[#121420]/65 border border-white/5 p-4 rounded-xl flex flex-col justify-between cursor-pointer hover:border-[#bfff00]/30 hover:-translate-y-0.5 transition-all duration-300 relative overflow-hidden group shadow-lg"
                        >
                            {/* Bottom underline accent on hover */}
                            <div className="absolute bottom-0 left-0 w-full h-[2.5px] bg-transparent group-hover:bg-[#bfff00] transition-all duration-200"></div>
                            
                            <div className="space-y-3">
                                <div className="flex justify-between items-center">
                                    <span className="px-2 py-0.5 border border-white/5 text-[9px] font-bold uppercase tracking-wider text-[#94a3b8] rounded bg-[#121420] group-hover:border-[#bfff00]/20 group-hover:text-[#bfff00] transition-all duration-200">
                                        {ex.category}
                                    </span>
                                    <Dumbbell className="w-3.5 h-3.5 text-[#64748b]" />
                                </div>
                                <div className="space-y-0.5">
                                    <h3 className="text-sm font-extrabold text-white leading-snug group-hover:text-[#bfff00] transition-colors duration-200">{ex.name}</h3>
                                    <p className="text-[10px] text-[#94a3b8] line-clamp-1 leading-normal">{ex.target}</p>
                                </div>
                            </div>
                            
                            <div className="mt-4 bg-white/2 rounded-lg p-2.5 flex gap-2 items-start">
                                <Lightbulb className="w-3.5 h-3.5 text-[#bfff00] shrink-0 mt-0.5" />
                                <span className="text-[9px] text-[#94a3b8] leading-normal line-clamp-2">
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
