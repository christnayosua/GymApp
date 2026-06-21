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
            desc: 'Fokus meremas otot di bagian puncak kontraksi selama 1-2 detik penuh. Jangan gunakan momentum saat mengangkat beban.'
        }
    ];

    const splits = [
        { id: 'push', title: 'PUSH DAY', desc: 'Dada, Bahu Depan/Samping, Triceps', meta: '5 Gerakan • ~45 Menit' },
        { id: 'pull', title: 'PULL DAY', desc: 'Punggung, Rear Delts, Biceps, Hamstring', meta: '5 Gerakan • ~45 Menit' },
        { id: 'legs', title: 'LEGS & CORE DAY', desc: 'Quadriceps, Hamstrings, Betis, Perut', meta: '6 Gerakan • ~50 Menit' }
    ];

    return (
        <div className="space-y-8">
            {/* Welcome Card */}
            <div className="relative overflow-hidden rounded-3xl border border-white/5 bg-gradient-to-br from-[#121420]/90 to-[#0a0b10]/90 p-8 lg:p-10 shadow-2xl">
                <div className="absolute -top-1/2 -right-10 w-[300px] h-[300px] bg-[#bfff00]/5 filter blur-[100px] rounded-full pointer-events-none"></div>
                <div className="relative z-10 max-w-full lg:max-w-[70%] space-y-6">
                    <h2 className="text-2xl lg:text-3xl font-extrabold text-white flex items-center gap-2">
                        Selamat Datang Kembali, Pro! <Sparkles className="text-[#bfff00] w-6 h-6 animate-pulse" />
                    </h2>
                    <p className="text-[#94a3b8] text-sm lg:text-base leading-relaxed">
                        Setelah vakum beberapa hari, saatnya membangun kembali massa otot dan kekuatan Anda. Dengan dumbbell 2 × 15 kg di rumah, kita akan fokus pada teknik <em className="text-[#bfff00] not-italic font-semibold">Time Under Tension</em> dan gerakan unilateral untuk hasil maksimal.
                    </p>
                    <button 
                        onClick={() => setCurrentTab('workouts')}
                        className="inline-flex items-center gap-2 font-bold text-sm lg:text-base px-6 py-3 rounded-xl bg-[#bfff00] text-[#07080c] hover:bg-[#d4ff33] transition-all duration-200 shadow-[0_4px_15px_rgba(191,255,0,0.2)] hover:shadow-[0_4px_20px_rgba(191,255,0,0.3)] hover:-translate-y-0.5"
                    >
                        Mulai Latihan Hari Ini
                    </button>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Streak */}
                <div className="bg-[#121420]/65 border border-white/5 p-6 rounded-2xl flex items-center gap-5 hover:border-[#bfff00]/20 transition-all duration-300">
                    <div className="w-14 h-14 bg-white/3 border border-white/5 rounded-2xl flex items-center justify-center text-[#bfff00] shadow-[0_0_10px_rgba(191,255,0,0.05)]">
                        <Calendar className="w-6 h-6" />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xs text-[#94a3b8] font-semibold uppercase tracking-wider">Streak Hari</span>
                        <span className="text-2xl font-extrabold text-white leading-none mt-1">{streak}</span>
                        <span className="text-[10px] text-[#64748b] mt-1">Hari berturut-turut</span>
                    </div>
                </div>

                {/* Total Sesi */}
                <div className="bg-[#121420]/65 border border-white/5 p-6 rounded-2xl flex items-center gap-5 hover:border-[#bfff00]/20 transition-all duration-300">
                    <div className="w-14 h-14 bg-white/3 border border-white/5 rounded-2xl flex items-center justify-center text-[#bfff00] shadow-[0_0_10px_rgba(191,255,0,0.05)]">
                        <CheckCircle className="w-6 h-6" />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xs text-[#94a3b8] font-semibold uppercase tracking-wider">Total Sesi</span>
                        <span className="text-2xl font-extrabold text-white leading-none mt-1">{logs.length}</span>
                        <span className="text-[10px] text-[#64748b] mt-1">Latihan selesai</span>
                    </div>
                </div>

                {/* Total Volume */}
                <div className="bg-[#121420]/65 border border-white/5 p-6 rounded-2xl flex items-center gap-5 hover:border-[#bfff00]/20 transition-all duration-300">
                    <div className="w-14 h-14 bg-white/3 border border-white/5 rounded-2xl flex items-center justify-center text-[#bfff00] shadow-[0_0_10px_rgba(191,255,0,0.05)]">
                        <Weight className="w-6 h-6" />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xs text-[#94a3b8] font-semibold uppercase tracking-wider">Total Volume</span>
                        <span className="text-2xl font-extrabold text-white leading-none mt-1">
                            {totalVolume.toLocaleString('id-ID')} <span className="text-xs text-[#94a3b8] font-medium">kg</span>
                        </span>
                        <span className="text-[10px] text-[#64748b] mt-1">Beban diangkat</span>
                    </div>
                </div>
            </div>

            {/* Dashboard Layout Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Workout Splits */}
                <div className="bg-[#121420]/65 border border-white/5 p-6 rounded-3xl backdrop-blur-md">
                    <h3 className="text-lg lg:text-xl font-extrabold text-white">Pilih Program Latihan</h3>
                    <p className="text-xs text-[#94a3b8] mt-1 mb-6">Dirancang khusus untuk mengoptimalkan beban tetap 15 kg.</p>
                    <div className="space-y-4">
                        {splits.map((split) => (
                            <div
                                key={split.id}
                                onClick={() => startWorkout(split.id)}
                                className="bg-white/2 border border-white/5 p-5 rounded-2xl flex justify-between items-center cursor-pointer hover:bg-[#bfff00]/3 hover:border-[#bfff00]/20 transition-all duration-200 group"
                            >
                                <div className="space-y-1">
                                    <h4 className="font-extrabold text-[#bfff00] tracking-wider text-sm lg:text-base">{split.title}</h4>
                                    <p className="text-xs text-white/90">{split.desc}</p>
                                    <span className="text-[10px] text-[#64748b] font-semibold block">{split.meta}</span>
                                </div>
                                <button className="w-10 h-10 rounded-full bg-white/3 border border-white/5 text-[#94a3b8] group-hover:bg-[#bfff00]/10 group-hover:text-[#bfff00] group-hover:border-[#bfff00]/20 flex items-center justify-center transition-all duration-200">
                                    <ChevronRight className="w-5 h-5" />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Pro Tips Column */}
                <div className="bg-[#121420]/65 border border-white/5 p-6 rounded-3xl backdrop-blur-md space-y-6">
                    <div>
                        <h3 className="text-lg lg:text-xl font-extrabold text-white">Pro-Tips Beban 15 kg 💡</h3>
                        <p className="text-xs text-[#94a3b8] mt-1">Strategi intensifikasi untuk memaksimalkan beban di rumah.</p>
                    </div>
                    <div className="space-y-5">
                        {tips.map((tip) => (
                            <div key={tip.id} className="flex gap-4 items-start">
                                <div className="font-mono text-sm lg:text-base font-black text-[#bfff00] bg-[#bfff00]/10 px-2 py-1 rounded-md leading-none mt-0.5">
                                    {String(tip.id).padStart(2, '0')}
                                </div>
                                <div className="space-y-1">
                                    <h5 className="text-sm font-bold text-white leading-snug">{tip.title}</h5>
                                    <p className="text-xs text-[#94a3b8] leading-relaxed">{tip.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
