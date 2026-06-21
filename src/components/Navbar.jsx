import React from 'react';
import { Dumbbell, BarChart2, Play, BookOpen, Clock, User } from 'lucide-react';

export default function Navbar({ currentTab, setCurrentTab, activeWorkout, quitWorkout }) {
    
    const handleTabChange = (tabName) => {
        if (activeWorkout && currentTab === 'workouts' && tabName !== 'workouts') {
            const leave = confirm("Latihan sedang berlangsung! Meninggalkan halaman ini akan membatalkan latihan aktif Anda saat ini. Apakah Anda yakin?");
            if (!leave) return;
            quitWorkout();
        }
        setCurrentTab(tabName);
    };

    const navItems = [
        { id: 'dashboard', label: 'Dashboard', icon: BarChart2 },
        { id: 'workouts', label: 'Mulai Latihan', icon: Play },
        { id: 'library', label: 'Katalog Gerakan', icon: BookOpen },
        { id: 'history', label: 'Riwayat & Stat', icon: Clock }
    ];

    return (
        <aside className="w-full lg:w-72 bg-[#0c0e16] border-b lg:border-b-0 lg:border-r border-white/5 p-4 lg:p-8 flex lg:flex-col justify-between items-center lg:items-stretch fixed lg:sticky bottom-0 lg:top-0 h-16 lg:h-screen z-50 flex-row">
            {/* Logo Area */}
            <div className="hidden lg:flex items-center gap-3 mb-12">
                <div className="text-xl text-[#bfff00] bg-[#bfff00]/10 w-10 h-10 flex items-center justify-center rounded-xl border border-[#bfff00]/20 shadow-[0_0_15px_rgba(191,255,0,0.1)]">
                    <Dumbbell className="w-5 h-5" />
                </div>
                <div className="text-xl font-extrabold tracking-wider text-white">
                    IRON<span className="text-[#bfff00]">PULSE</span>
                </div>
            </div>

            {/* Nav Menu */}
            <nav className="flex lg:flex-col flex-row w-full justify-around lg:justify-start lg:gap-3 gap-0 lg:flex-grow">
                {navItems.map((item) => {
                    const IconComponent = item.icon;
                    const isActive = currentTab === item.id;
                    return (
                        <button
                            key={item.id}
                            onClick={() => handleTabChange(item.id)}
                            className={`flex lg:flex-row flex-col items-center gap-1 lg:gap-4 px-3 py-1.5 lg:px-5 lg:py-4 rounded-xl text-left cursor-pointer transition-all duration-200 border border-transparent flex-grow lg:flex-grow-0 justify-center lg:justify-start ${
                                isActive
                                    ? 'bg-[#bfff00] text-[#07080c] font-bold shadow-[0_4px_20px_rgba(191,255,0,0.25)]'
                                    : 'text-[#94a3b8] hover:text-white hover:bg-white/5'
                            }`}
                        >
                            <IconComponent className={`w-5 h-5 ${isActive ? 'text-[#07080c]' : 'text-[#94a3b8]'}`} />
                            <span className="text-[10px] lg:text-sm font-semibold">{item.label}</span>
                        </button>
                    );
                })}
            </nav>

            {/* Profile Area */}
            <div className="hidden lg:flex items-center gap-3 pt-6 border-t border-white/5 mt-auto">
                <div className="w-11 h-11 rounded-full bg-[#121420] border border-white/5 flex items-center justify-center text-[#bfff00]">
                    <User className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                    <span className="font-semibold text-sm text-white">Yosua</span>
                    <span className="text-[10px] text-[#bfff00] font-extrabold tracking-wider uppercase">Mantan Gym Pro</span>
                </div>
            </div>
        </aside>
    );
}
