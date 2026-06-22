import React from 'react';
import { Calendar, CheckCircle, Weight, ChevronRight, Lightbulb, Sparkles } from 'lucide-react';

export default function Dashboard({ logs, streak, setCurrentTab, startWorkout }) {
    
    // Hitung total volume diangkat
    const totalVolume = logs.reduce((acc, log) => acc + log.totalVolume, 0);

    const tips = [
        {
            id: 1,
            title: 'Gunakan Slow Eccentric (Tempo 3-4 Detik)',
            desc: 'Turunkan beban dengan sangat lambat. Ini merusak lebih banyak serat otot dan merangsang hipertrofi meskipun bebannya sedang.'
        },
        {
            id: 2,
            title: 'Fokus Unilateral (Satu Sisi)',
            desc: 'Latihan seperti Bulgarian Split Squat atau Single-Arm Row melipatgandakan ketegangan pada otot karena seluruh 15kg/30kg ditumpukan pada satu sisi tubuh.'
        },
        {
            id: 3,
            title: 'Mind-Muscle Connection',
            desc: 'Fokus meremas otot di bagian puncak kontraksi selama 1-2 detik penuh. Jaga core Anda.'
        }
    ];

    const splits = [
        { id: 'push', title: 'PUSH DAY', desc: 'Dada, Bahu, Triceps', meta: '5 Gerakan • ~45 Menit' },
        { id: 'pull', title: 'PULL DAY', desc: 'Punggung, Rear Delts, Biceps, Hamstring', meta: '5 Gerakan • ~45 Menit' },
        { id: 'legs', title: 'LEGS & CORE DAY', desc: 'Paha, Betis, Perut', meta: '6 Gerakan • ~50 Menit' }
    ];

    return (
        <div className="space-y-6">
            {/* Welcome Card */}
            <div className="relative overflow-hidden rounded-2xl border border-white/5 bg-gradient-to-br from-[#121420]/90 to-[#0a0b10]/90 p-5 lg:p-10 shadow-2xl">
                <div className="absolute -top-1/2 -right-10 w-[200px] h-[200px] bg-[#bfff00]/5 filter blur-[80px] rounded-full pointer-events-none"></div>
                <div className="relative z-10 max-w-full lg:max-w-[70%] space-y-4">
                    <h2 className="text-lg lg:text-3xl font-extrabold text-white flex items-center gap-2">
                        Selamat Datang, Pro! <Sparkles className="text-[#bfff00] w-5 h-5 animate-pulse" />
                    </h2>
                    <p className="text-[#94a3b8] text-xs lg:text-base leading-relaxed">
                        Dengan sepasang dumbbell 15 kg di rumah, kita fokus pada teknik *Time Under Tension* dan unilateral movement untuk hasil maksimal.
                    </p>
                    <button 
                        onClick={() => setCurrentTab('workouts')}
                        className="inline-flex items-center gap-1.5 font-bold text-xs lg:text-sm px-4  py-2.5 rounded-xl bg-[#bfff00] text-[#07080c] hover:bg-[#d4ff33] transition-all duration-200"
                    >
                        Mulai Latihan Hari Ini
                    </button>
                </div>
            </div>

            {/* Compact 3-Column Mobile Stats Grid */}
            <div className="grid grid-cols-3 gap-3 md:gap-6">
                {/* Streak */}
                <div className="bg-[#121420]/65 border border-white/5 p-3 md:p-6 rounded-xl flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-2 md:gap-5 hover:border-[#bfff00]/20 transition-all duration-300">
                    <div className="w-9 h-9 md:w-14 md:h-14 bg-white/3 border border-white/5 rounded-xl flex items-center justify-center text-[#bfff00]">
                        <Calendar className="w-4.5 h-4.5 md:w-6 md:h-6" />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-[9px] md:text-xs text-[#94a3b8] font-semibold uppercase tracking-wider">Streak</span>
                        <span className="text-sm md:text-2xl font-extrabold text-white leading-none mt-0.5 md:mt-1">{streak}</span>
                        <span className="hidden md:inline text-[10px] text-[#64748b] mt-1">Hari berturut</span>
                    </div>
                </div>

                {/* Total Sesi */}
                <div className="bg-[#121420]/65 border border-white/5 p-3 md:p-6 rounded-xl flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-2 md:gap-5 hover:border-[#bfff00]/20 transition-all duration-300">
                    <div className="w-9 h-9 md:w-14 md:h-14 bg-white/3 border border-white/5 rounded-xl flex items-center justify-center text-[#bfff00]">
                        <CheckCircle className="w-4.5 h-4.5 md:w-6 md:h-6" />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-[9px] md:text-xs text-[#94a3b8] font-semibold uppercase tracking-wider">Sesi</span>
                        <span className="text-sm md:text-2xl font-extrabold text-white leading-none mt-0.5 md:mt-1">{logs.length}</span>
                        <span className="hidden md:inline text-[10px] text-[#64748b] mt-1">Latihan selesai</span>
                    </div>
                </div>

                {/* Total Volume */}
                <div className="bg-[#121420]/65 border border-white/5 p-3 md:p-6 rounded-xl flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-2 md:gap-5 hover:border-[#bfff00]/20 transition-all duration-300">
                    <div className="w-9 h-9 md:w-14 md:h-14 bg-white/3 border border-white/5 rounded-xl flex items-center justify-center text-[#bfff00]">
                        <Weight className="w-4.5 h-4.5 md:w-6 md:h-6" />
                    </div>
                    <div className="flex flex-col w-full min-w-0">
                        <span className="text-[9px] md:text-xs text-[#94a3b8] font-semibold uppercase tracking-wider">Volume</span>
                        <span className="text-xs md:text-2xl font-extrabold text-white leading-none mt-0.5 md:mt-1 truncate">
                            {totalVolume >= 1000 ? `${(totalVolume / 1000).toFixed(1)}k` : totalVolume} <span className="text-[8px] md:text-xs text-[#94a3b8] font-medium">kg</span>
                        </span>
                        <span className="hidden md:inline text-[10px] text-[#64748b] mt-1">Beban diangkat</span>
                    </div>
                </div>
            </div>

            {/* Dashboard Layout Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Workout Splits */}
                <div className="bg-[#121420]/65 border border-white/5 p-5 rounded-2xl backdrop-blur-md">
                    <h3 className="text-base font-extrabold text-white">Pilih Program Latihan</h3>
                    <p className="text-[10px] text-[#94a3b8] mt-0.5 mb-4">Dirancang khusus untuk beban tetap 15 kg.</p>
                    <div className="space-y-3">
                        {splits.map((split) => (
                            <div
                                key={split.id}
                                onClick={() => startWorkout(split.id)}
                                className="bg-white/2 border border-white/5 p-4 rounded-xl flex justify-between items-center cursor-pointer hover:bg-[#bfff00]/3 hover:border-[#bfff00]/20 transition-all duration-200 group"
                            >
                                <div className="space-y-0.5">
                                    <h4 className="font-extrabold text-[#bfff00] tracking-wider text-xs lg:text-base">{split.title}</h4>
                                    <p className="text-[10px] text-white/95">{split.desc}</p>
                                    <span className="text-[9px] text-[#64748b] font-semibold block">{split.meta}</span>
                                </div>
                                <button className="w-8 h-8 rounded-full bg-white/3 border border-white/5 text-[#94a3b8] group-hover:bg-[#bfff00]/10 group-hover:text-[#bfff00] group-hover:border-[#bfff00]/25 flex items-center justify-center transition-all duration-200">
                                    <ChevronRight className="w-4 h-4" />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Pro Tips Column */}
                <div className="bg-[#121420]/65 border border-white/5 p-5 rounded-2xl backdrop-blur-md space-y-4">
                    <div>
                        <h3 className="text-base font-extrabold text-white">Pro-Tips Beban 15 kg 💡</h3>
                        <p className="text-[10px] text-[#94a3b8] mt-0.5">Strategi intensifikasi untuk memaksimalkan beban di rumah.</p>
                    </div>
                    <div className="space-y-4">
                        {tips.map((tip) => (
                            <div key={tip.id} className="flex gap-3 items-start">
                                <div className="font-mono text-xs font-black text-[#bfff00] bg-[#bfff00]/10 px-1.5 py-0.5 rounded leading-none mt-0.5">
                                    {String(tip.id).padStart(2, '0')}
                                </div>
                                <div className="space-y-0.5">
                                    <h5 className="text-xs font-bold text-white leading-snug">{tip.title}</h5>
                                    <p className="text-[10px] text-[#94a3b8] leading-relaxed">{tip.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
