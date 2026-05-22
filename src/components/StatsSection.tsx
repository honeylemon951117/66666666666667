import { Clock, Coins, Gift } from 'lucide-react';
import { useStore } from '../store/useStore';
import { motion } from 'framer-motion';

const StatsSection = () => {
    const { readingTime, coins, claimCoins } = useStore();

    const formatTime = (seconds: number) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m}分 ${s}秒`;
    };

    const progress = (readingTime % 60) / 60 * 100;

    return (
        <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="glass p-6 rounded-lg relative overflow-hidden group">
                <div className="absolute top-0 left-0 h-full bg-dark-red/10 transition-all duration-1000" style={{ width: `${progress}%` }}></div>
                <div className="relative flex items-center gap-4">
                    <div className="p-3 bg-dark-red/20 rounded-lg text-dark-red">
                        <Clock className="w-6 h-6" />
                    </div>
                    <div>
                        <div className="text-xs text-gray-500 uppercase tracking-widest mb-1">本次閱讀時長</div>
                        <div className="text-2xl font-bold font-mono">{formatTime(readingTime)}</div>
                    </div>
                </div>
            </div>

            <div className="glass p-6 rounded-lg relative overflow-hidden">
                <div className="relative flex items-center gap-4">
                    <div className="p-3 bg-amber-900/20 rounded-lg text-amber-500">
                        <Coins className="w-6 h-6" />
                    </div>
                    <div>
                        <div className="text-xs text-gray-500 uppercase tracking-widest mb-1">獲得金幣</div>
                        <div className="text-2xl font-bold font-mono">{coins} <span className="text-xs font-sans text-gray-500">G</span></div>
                    </div>
                </div>
            </div>

            <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={claimCoins}
                disabled={readingTime < 60}
                className={`glass p-6 rounded-lg flex items-center justify-center gap-3 font-bold transition-all ${readingTime >= 60
                        ? 'text-bright-red border-bright-red/50 shadow-[0_0_20px_rgba(255,0,0,0.1)]'
                        : 'text-gray-600 border-gray-800'
                    }`}
            >
                <Gift className={`w-6 h-6 ${readingTime >= 60 ? 'pulse-heart' : ''}`} />
                {readingTime >= 60 ? '領取今日金幣獎勵' : '讀滿 1 分鐘領取'}
            </motion.button>
        </div>
    );
};

export default StatsSection;
