import React from 'react';
import { Calendar, Trash2 } from 'lucide-react';

export default function WorkoutHistory({ logs, deleteLog, clearAllLogs }) {
    
    // Konfigurator Kalender Bulanan
    const renderCalendarDays = () => {
        const now = new Date();
        const year = now.getFullYear();
        const month = now.getMonth();
        
        // Dapatkan hari pertama di bulan berjalan
        const firstDay = new Date(year, month, 1);
        let startDayIndex = firstDay.getDay() - 1; // Jadikan Senin = 0, Selasa = 1, ...
        if (startDayIndex < 0) startDayIndex = 6; // Jika hari Minggu, pindah ke index 6
        
        // Jumlah hari dalam bulan berjalan
        const totalDays = new Date(year, month + 1, 0).getDate();
        
        // Filter tanggal latihan bulan berjalan
        const workoutDaysInMonth = logs
            .map(log => new Date(log.date))
            .filter(d => d.getFullYear() === year && d.getMonth() === month)
            .map(d => d.getDate());
            
        const uniqueWorkoutDays = [...new Set(workoutDaysInMonth)];
        const days = [];
        
        // Blank spaces sebelum tanggal 1
        for (let i = 0; i < startDayIndex; i++) {
            days.push(<div key={`empty-${i}`} className="aspect-square opacity-0 pointer-events-none"></div>);
        }
        
        // Isi hari-hari
        for (let day = 1; day <= totalDays; day++) {
            const isWorkoutDay = uniqueWorkoutDays.includes(day);
            const isToday = day === now.getDate() && month === now.getMonth() && year === now.getFullYear();
            
            days.push(
                <div 
                    key={`day-${day}`} 
                    title={isWorkoutDay ? "Sesi Latihan Selesai!" : ""}
                    className={`aspect-square flex items-center justify-center text-[10px] lg:text-xs font-semibold rounded-lg transition-all duration-200 border ${
                        isWorkoutDay
                            ? 'bg-[#bfff00]/15 border-[#bfff00] text-[#bfff00] font-extrabold shadow-[0_0_6px_rgba(191,255,0,0.1)]'
                            : isToday
                            ? 'border-[#94a3b8] text-white font-bold'
                            : 'border-transparent bg-white/1 text-[#94a3b8]'
                    }`}
                >
                    {day}
                </div>
            );
        }
        
        return days;
    };

    const now = new Date();
    const monthNames = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
    const currentMonthYear = `${monthNames[now.getMonth()]} ${now.getFullYear()}`;
    const splitNamesInd = { push: 'Push Day', pull: 'Pull Day', legs: 'Legs & Core' };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left: Monthly Calendar */}
            <div className="lg:col-span-5 bg-[#121420]/65 border border-white/5 p-4 lg:p-6 rounded-2xl backdrop-blur-md space-y-4">
                <div>
                    <h3 className="text-base lg:text-xl font-extrabold text-white">Konsistensi Latihan</h3>
                    <p className="text-xs text-[#94a3b8] mt-1">Kalender aktivitas latihan Anda bulan ini.</p>
                </div>
                
                <div className="bg-black/15 border border-white/5 rounded-xl p-4 space-y-4">
                    <div className="text-center font-bold text-xs lg:text-sm text-[#bfff00] flex items-center justify-center gap-2">
                        <Calendar className="w-4 h-4" /> {currentMonthYear}
                    </div>
                    
                    <div className="grid grid-cols-7 text-center text-[9px] font-bold text-[#64748b] border-b border-white/5 pb-2">
                        <div>S</div><div>S</div><div>R</div><div>K</div><div>J</div><div>S</div><div>M</div>
                    </div>
                    
                    <div className="grid grid-cols-7 gap-1.5">
                        {renderCalendarDays()}
                    </div>
                </div>
            </div>

            {/* Right: History Log List */}
            <div className="lg:col-span-7 bg-[#121420]/65 border border-white/5 p-4 lg:p-6 rounded-2xl backdrop-blur-md flex flex-col justify-between min-h-[350px] space-y-6">
                <div className="space-y-4">
                    <div>
                        <h3 className="text-base lg:text-xl font-extrabold text-white">Catatan Log Latihan</h3>
                        <p className="text-xs text-[#94a3b8] mt-1">Daftar sesi latihan yang telah Anda selesaikan.</p>
                    </div>

                    {/* Desktop View: HTML Table (Hidden on mobile/tablet) */}
                    <div className="hidden md:block overflow-hidden bg-black/15 border border-white/5 rounded-xl">
                        <table className="w-full text-left border-collapse text-xs">
                            <thead>
                                <tr className="border-b border-white/5 bg-white/1">
                                    <th className="p-3 text-[#94a3b8] font-bold">Tanggal</th>
                                    <th className="p-3 text-[#94a3b8] font-bold">Sesi Latihan</th>
                                    <th className="p-3 text-[#94a3b8] font-bold">Total Set</th>
                                    <th className="p-3 text-[#94a3b8] font-bold">Est. Volume</th>
                                    <th className="p-3 text-[#94a3b8] font-bold text-center">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {logs.length === 0 ? (
                                    <tr>
                                        <td colSpan="5" className="p-10 text-center text-[#64748b]">
                                            Belum ada riwayat latihan. Mulailah latihan pertama Anda!
                                        </td>
                                    </tr>
                                ) : (
                                    [...logs].sort((a,b) => new Date(b.date) - new Date(a.date)).map((log) => {
                                        const d = new Date(log.date);
                                        const formattedDate = d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
                                        return (
                                            <tr key={log.id} className="hover:bg-white/0.5">
                                                <td className="p-3 font-bold text-white">{formattedDate}</td>
                                                <td className="p-3">
                                                    <span className="inline-block px-2 py-0.5 border border-[#bfff00]/20 text-[#bfff00] bg-[#bfff00]/5 rounded text-[10px] font-bold">
                                                        {splitNamesInd[log.split] || log.split}
                                                    </span>
                                                </td>
                                                <td className="p-3 text-white/95">{log.totalSets} Set</td>
                                                <td className="p-3 text-[#bfff00] font-semibold">{log.totalVolume.toLocaleString('id-ID')} kg</td>
                                                <td className="p-3 text-center">
                                                    <button 
                                                        onClick={() => deleteLog(log.id)}
                                                        className="p-1.5 border border-white/5 text-[#94a3b8] hover:text-red-400 hover:bg-red-500/10 hover:border-red-500/20 rounded-lg transition-all duration-200"
                                                    >
                                                        <Trash2 className="w-3.5 h-3.5" />
                                                    </button>
                                                </td>
                                            </tr>
                                        );
                                    })
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Mobile View: Log Cards (Shown on mobile, hidden on desktop) */}
                    <div className="block md:hidden space-y-3">
                        {logs.length === 0 ? (
                            <div className="p-10 text-center text-[#64748b] bg-black/15 border border-white/5 rounded-xl text-xs">
                                Belum ada riwayat latihan. Mulailah latihan pertama Anda!
                            </div>
                        ) : (
                            [...logs].sort((a,b) => new Date(b.date) - new Date(a.date)).map((log) => {
                                const d = new Date(log.date);
                                const formattedDate = d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
                                return (
                                    <div key={log.id} className="bg-black/15 border border-white/5 rounded-xl p-4 space-y-3 shadow-md relative">
                                        <div className="flex justify-between items-center">
                                            <span className="text-xs font-bold text-white">{formattedDate}</span>
                                            <button 
                                                onClick={() => deleteLog(log.id)}
                                                className="p-2 border border-white/5 text-[#94a3b8] hover:text-red-400 hover:bg-red-500/10 hover:border-red-500/20 rounded-lg transition-all duration-200"
                                            >
                                                <Trash2 className="w-3.5 h-3.5" />
                                            </button>
                                        </div>
                                        <div>
                                            <span className="inline-block px-2.5 py-0.5 border border-[#bfff00]/20 text-[#bfff00] bg-[#bfff00]/5 rounded text-[10px] font-bold">
                                                {splitNamesInd[log.split] || log.split}
                                            </span>
                                        </div>
                                        <div className="flex justify-between text-[11px] border-t border-white/5 pt-2 text-[#94a3b8]">
                                            <div>Set: <span className="text-white font-bold">{log.totalSets} Set</span></div>
                                            <div>Est. Volume: <span className="text-[#bfff00] font-bold">{log.totalVolume.toLocaleString('id-ID')} kg</span></div>
                                        </div>
                                    </div>
                                );
                            })
                        )}
                    </div>
                </div>

                {logs.length > 0 && (
                    <div className="mt-4 flex justify-end">
                        <button 
                            onClick={clearAllLogs}
                            className="font-bold text-[10px] px-3 py-1.5 border border-red-500/40 text-red-400 hover:bg-red-500/10 hover:border-red-500 rounded-lg transition-all duration-200"
                        >
                            Hapus Semua Data Log
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
