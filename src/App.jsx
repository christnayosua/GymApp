import React, { useState, useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import WorkoutSetup from './components/WorkoutSetup';
import WorkoutSession from './components/WorkoutSession';
import ExerciseLibrary from './components/ExerciseLibrary';
import WorkoutHistory from './components/WorkoutHistory';
import { Sparkles, Trophy, Dumbbell } from 'lucide-react';
import { EXERCISES } from './data/exercises';

export default function App() {
    const [currentTab, setCurrentTab] = useState('dashboard');
    const [logs, setLogs] = useState([]);
    const [streak, setStreak] = useState(0);
    const [activeWorkout, setActiveWorkout] = useState(null);

    // Summary Screen State
    const [showSummary, setShowSummary] = useState(false);
    const [summaryData, setSummaryData] = useState(null);

    // Timer State
    const [isResting, setIsResting] = useState(false);
    const [timerRemaining, setTimerRemaining] = useState(0);
    const [timerTotal, setTimerTotal] = useState(0);

    const timerRef = useRef(null);
    const audioCtxRef = useRef(null);

    // 1. Load data from LocalStorage
    useEffect(() => {
        const savedLogs = localStorage.getItem('ironpulse_logs');
        if (savedLogs) {
            try {
                const parsed = JSON.parse(savedLogs);
                setLogs(parsed);
            } catch (e) {
                console.error("Gagal membaca log dari localStorage", e);
            }
        }
    }, []);

    // 2. Simpan ke LocalStorage dan Hitung Streak setiap log berubah
    useEffect(() => {
        localStorage.setItem('ironpulse_logs', JSON.stringify(logs));
        calculateStreak(logs);
    }, [logs]);

    // 3. Audio Context Initializer
    const initAudio = () => {
        if (!audioCtxRef.current) {
            audioCtxRef.current = new (window.AudioContext || window.webkitAudioContext)();
        }
    };

    const playBeep = (freq = 440, duration = 0.1) => {
        initAudio();
        const ctx = audioCtxRef.current;
        if (!ctx) return;

        if (ctx.state === 'suspended') {
            ctx.resume();
        }

        try {
            const osc = ctx.createOscillator();
            const gainNode = ctx.createGain();

            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, ctx.currentTime);
            
            gainNode.gain.setValueAtTime(0.12, ctx.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

            osc.connect(gainNode);
            gainNode.connect(ctx.destination);

            osc.start();
            osc.stop(ctx.currentTime + duration);
        } catch (e) {
            console.warn("Gagal memainkan suara beeper", e);
        }
    };

    // 4. Hitung Streak
    const calculateStreak = (logList) => {
        if (logList.length === 0) {
            setStreak(0);
            return;
        }

        const dates = logList.map(log => {
            const d = new Date(log.date);
            return d.toDateString();
        });

        const uniqueDates = [...new Set(dates)].map(dStr => new Date(dStr));
        uniqueDates.sort((a, b) => b - a);

        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const yesterday = new Date(today);
        yesterday.setDate(yesterday.getDate() - 1);

        let latestDate = uniqueDates[0];
        if (latestDate < yesterday) {
            setStreak(0);
            return;
        }

        let streakCount = 1;
        for (let i = 0; i < uniqueDates.length - 1; i++) {
            const diffTime = Math.abs(uniqueDates[i] - uniqueDates[i+1]);
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

            if (diffDays === 1) {
                streakCount++;
            } else if (diffDays > 1) {
                break;
            }
        }
        setStreak(streakCount);
    };

    // 5. Workout Functions
    const startWorkout = (splitName) => {
        initAudio();
        const splitMap = {
            push: ['db-floor-press', 'incline-floor-press', 'arnold-press', 'lateral-raises', 'triceps-extension'],
            pull: ['db-rdl', 'single-arm-row', 'supported-row', 'rear-delt-fly', 'hammer-curl'],
            legs: ['goblet-squat', 'bulgarian-split-squat', 'single-leg-rdl', 'calf-raises', 'russian-twists', 'weighted-crunch']
        };

        const exerciseIds = splitMap[splitName];
        if (!exerciseIds) return;

        setActiveWorkout({
            split: splitName,
            exerciseIds: exerciseIds,
            currentExerciseIndex: 0,
            currentSet: 1,
            startTime: Date.now(),
            completedSetsData: []
        });

        setIsResting(false);
        setTimerRemaining(0);
        setTimerTotal(0);
        setShowSummary(false);
        setCurrentTab('workouts');
    };

    // Timer Interval Handler
    useEffect(() => {
        if (isResting && timerRemaining > 0) {
            timerRef.current = setInterval(() => {
                setTimerRemaining(prev => {
                    const nextVal = prev - 1;
                    
                    // Bunyi countdown pelan di 3 detik terakhir
                    if (nextVal > 0 && nextVal <= 3) {
                        playBeep(600, 0.03);
                    }
                    
                    if (nextVal <= 0) {
                        clearInterval(timerRef.current);
                        setIsResting(false);
                        playBeep(880, 0.15); // Bip penutup istirahat
                        return 0;
                    }
                    return nextVal;
                });
            }, 1000);
        }

        return () => clearInterval(timerRef.current);
    }, [isResting, timerRemaining]);

    const startRestTimer = (seconds) => {
        setIsResting(true);
        setTimerRemaining(seconds);
        setTimerTotal(seconds);
        playBeep(400, 0.05); // Bip mulai istirahat
    };

    const adjustTimer = (seconds) => {
        setTimerRemaining(prev => Math.max(5, prev + seconds));
    };

    const skipRest = () => {
        clearInterval(timerRef.current);
        setIsResting(false);
        playBeep(880, 0.15);
    };

    const handleCompleteSet = () => {
        const exerciseId = activeWorkout.exerciseIds[activeWorkout.currentExerciseIndex];
        const ex = EXERCISES[exerciseId];

        const updatedSets = [...activeWorkout.completedSetsData, {
            exerciseId: ex.id,
            weight: ex.weight,
            reps: parseInt(ex.reps) || 12
        }];

        if (activeWorkout.currentSet < ex.sets) {
            // Lanjut ke set berikutnya, picu istirahat
            setActiveWorkout(prev => ({
                ...prev,
                currentSet: prev.currentSet + 1,
                completedSetsData: updatedSets
            }));
            startRestTimer(60); // Default rest 60s
        } else {
            // Selesai seluruh set gerakan ini
            setActiveWorkout(prev => ({
                ...prev,
                currentSet: prev.currentSet + 1, // Set > sets menandakan selesai gerakan
                completedSetsData: updatedSets
            }));
        }
    };

    const handleNextExercise = () => {
        const isLast = activeWorkout.currentExerciseIndex === activeWorkout.exerciseIds.length - 1;
        if (!isLast) {
            setActiveWorkout(prev => ({
                ...prev,
                currentExerciseIndex: prev.currentExerciseIndex + 1,
                currentSet: 1
            }));
        } else {
            // Selesai seluruh workout
            finishWorkout();
        }
    };

    const quitWorkout = () => {
        clearInterval(timerRef.current);
        setActiveWorkout(null);
        setIsResting(false);
    };

    const finishWorkout = () => {
        clearInterval(timerRef.current);
        const durationMin = Math.round((Date.now() - activeWorkout.startTime) / 60000);
        
        const totalVolume = activeWorkout.completedSetsData.reduce((sum, set) => {
            return sum + (set.weight * set.reps);
        }, 0);

        const newLog = {
            id: 'log-' + Date.now(),
            date: new Date().toISOString(),
            split: activeWorkout.split,
            totalSets: activeWorkout.completedSetsData.length,
            totalVolume: totalVolume,
            durationMinutes: durationMin
        };

        setLogs(prev => [...prev, newLog]);
        setSummaryData(newLog);
        setShowSummary(true);
        setActiveWorkout(null);
        setIsResting(false);
    };

    const finishSummary = () => {
        setShowSummary(false);
        setSummaryData(null);
        setCurrentTab('dashboard');
    };

    const deleteLog = (logId) => {
        if (confirm("Apakah Anda yakin ingin menghapus log latihan ini?")) {
            setLogs(prev => prev.filter(log => log.id !== logId));
        }
    };

    const clearAllLogs = () => {
        if (confirm("PERINGATAN! Ini akan menghapus seluruh data riwayat latihan dan statistik Anda secara permanen. Apakah Anda yakin?")) {
            setLogs([]);
        }
    };

    // Render active tab view
    const renderActiveTab = () => {
        if (showSummary) {
            const splitNamesInd = { push: 'Push Day', pull: 'Pull Day', legs: 'Legs & Core' };
            return (
                <div className="max-w-xl mx-auto py-8">
                    <div className="bg-[#121420]/65 border border-white/5 p-8 rounded-3xl text-center backdrop-blur-md space-y-6">
                        <Trophy className="w-16 h-16 text-[#bfff00] mx-auto filter drop-shadow-[0_0_15px_rgba(191,255,0,0.35)]" />
                        <div className="space-y-2">
                            <h2 className="text-2xl lg:text-3xl font-extrabold text-white">Latihan Selesai! Kerja Bagus! 🎉</h2>
                            <p className="text-sm text-[#94a3b8]">
                                Anda berhasil menyelesaikan sesi <strong className="text-white/95 font-semibold">{splitNamesInd[summaryData?.split] || summaryData?.split}</strong> hari ini.
                            </p>
                        </div>
                        
                        <div className="grid grid-cols-3 gap-4 py-4">
                            <div className="bg-white/2 border border-white/5 p-4 rounded-xl flex flex-col items-center">
                                <span className="text-[10px] text-[#94a3b8] uppercase font-semibold">Total Set</span>
                                <span className="text-lg font-black text-[#bfff00] mt-1">{summaryData?.totalSets}</span>
                            </div>
                            <div className="bg-white/2 border border-white/5 p-4 rounded-xl flex flex-col items-center">
                                <span className="text-[10px] text-[#94a3b8] uppercase font-semibold">Volume</span>
                                <span className="text-base font-black text-[#bfff00] mt-1 truncate max-w-full">
                                    {summaryData?.totalVolume.toLocaleString('id-ID')} <span className="text-[10px] font-medium text-[#94a3b8]">kg</span>
                                </span>
                            </div>
                            <div className="bg-white/2 border border-white/5 p-4 rounded-xl flex flex-col items-center">
                                <span className="text-[10px] text-[#94a3b8] uppercase font-semibold">Waktu</span>
                                <span className="text-base font-black text-[#bfff00] mt-1">~{summaryData?.durationMinutes} m</span>
                            </div>
                        </div>

                        <div className="bg-white/2 border border-white/5 p-5 rounded-2xl text-left space-y-3">
                            <h4 className="text-xs font-bold text-[#bfff00] uppercase tracking-wider">Catatan Pemulihan Pro:</h4>
                            <ul className="list-disc pl-4 text-xs text-[#94a3b8] space-y-1.5">
                                <li>Minum minimal 500ml air setelah latihan ini untuk rehidrasi.</li>
                                <li>Konsumsi makanan tinggi protein dalam 1-2 jam mendatang.</li>
                                <li>Lakukan peregangan (stretching) ringan pada otot yang baru dilatih.</li>
                            </ul>
                        </div>

                        <button 
                            onClick={finishSummary}
                            className="w-full font-bold text-sm px-6 py-3.5 rounded-xl bg-[#bfff00] text-[#07080c] hover:bg-[#d4ff33] transition-all duration-200"
                        >
                            Kembali ke Dashboard
                        </button>
                    </div>
                </div>
            );
        }

        switch (currentTab) {
            case 'dashboard':
                return (
                    <Dashboard 
                        logs={logs} 
                        streak={streak} 
                        setCurrentTab={setCurrentTab} 
                        startWorkout={startWorkout} 
                    />
                );
            case 'workouts':
                if (activeWorkout) {
                    return (
                        <WorkoutSession 
                            activeWorkout={activeWorkout}
                            completeSet={handleCompleteSet}
                            skipRest={skipRest}
                            adjustTimer={adjustTimer}
                            nextExercise={handleNextExercise}
                            quitWorkout={quitWorkout}
                            timerRemaining={timerRemaining}
                            timerTotal={timerTotal}
                            isResting={isResting}
                        />
                    );
                }
                return <WorkoutSetup startWorkout={startWorkout} />;
            case 'library':
                return <ExerciseLibrary />;
            case 'history':
                return (
                    <WorkoutHistory 
                        logs={logs} 
                        deleteLog={deleteLog} 
                        clearAllLogs={clearAllLogs} 
                    />
                );
            default:
                return null;
        }
    };

    return (
        <div className="min-h-screen bg-[#07080c] text-white flex flex-col lg:flex-row pb-16 lg:pb-0">
            {/* Sidebar Navigation */}
            <Navbar 
                currentTab={currentTab} 
                setCurrentTab={setCurrentTab} 
                activeWorkout={activeWorkout}
                quitWorkout={quitWorkout}
            />

            {/* Main Content Pane */}
            <main className="flex-grow p-4 lg:p-10 max-w-7xl mx-auto w-full space-y-6 overflow-y-auto">
                {/* Header Area */}
                <header className="flex justify-between items-center gap-4">
                    <h1 className="text-xl lg:text-3xl font-extrabold tracking-tight">
                        {showSummary ? 'Ringkasan Latihan' : currentTab === 'dashboard' ? 'Dashboard' : currentTab === 'workouts' ? (activeWorkout ? 'Sesi Latihan Aktif' : 'Mulai Latihan') : currentTab === 'library' ? 'Katalog Gerakan' : 'Riwayat & Statistik'}
                    </h1>
                    
                    <div className="flex items-center gap-3">
                        {activeWorkout && (
                            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 border border-[#bfff00]/20 text-[#bfff00] bg-[#bfff00]/5 rounded-full text-xs font-bold animate-pulse">
                                <span className="w-2 h-2 rounded-full bg-[#bfff00] shadow-[0_0_8px_#bfff00]"></span>
                                Latihan Aktif
                            </div>
                        )}
                        <div className="bg-[#121420] border border-white/5 px-4 py-2 rounded-full font-bold text-xs text-[#94a3b8] flex items-center gap-1.5">
                            <Dumbbell className="w-3.5 h-3.5 text-[#bfff00]" />
                            <span>2 × 15 kg Dumbbell</span>
                        </div>
                    </div>
                </header>

                {/* Sub Panel Content */}
                <div className="pt-2">
                    {renderActiveTab()}
                </div>
            </main>
        </div>
    );
}
