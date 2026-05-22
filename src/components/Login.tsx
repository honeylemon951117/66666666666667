import { useState } from 'react';
import { useStore } from '../store/useStore';
import { Heart, Lock, User } from 'lucide-react';
import { motion } from 'framer-motion';

const Login = () => {
    const login = useStore((state) => state.login);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (username.trim() && password.trim()) {
            login();
        } else {
            alert('請填入完整帳號密碼');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-black relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
                <div className="absolute top-10 left-10 text-9xl gothic-font opacity-10">Obsession</div>
                <div className="absolute bottom-10 right-10 text-9xl gothic-font opacity-10">Darling</div>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass p-8 rounded-lg shadow-2xl w-full max-w-md relative z-10 lace-border"
            >
                <div className="flex flex-col items-center mb-8">
                    <Heart className="w-16 h-16 pulse-heart mb-4" />
                    <h1 className="text-3xl font-bold gothic-font text-white tracking-widest">耽美藏書庫</h1>
                    <p className="text-dark-red mt-2 text-sm">-- 暗黑地雷系存儲中心 --</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="relative">
                        <User className="absolute left-3 top-3 text-dark-red w-5 h-5" />
                        <input
                            type="text"
                            placeholder="管理員帳號"
                            className="w-full bg-black border-b-2 border-dark-red p-3 pl-12 text-white focus:outline-none focus:border-bright-red transition-colors"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                        />
                    </div>
                    <div className="relative">
                        <Lock className="absolute left-3 top-3 text-dark-red w-5 h-5" />
                        <input
                            type="password"
                            placeholder="密碼"
                            className="w-full bg-black border-b-2 border-dark-red p-3 pl-12 text-white focus:outline-none focus:border-bright-red transition-colors"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>

                    <button type="submit" className="w-full btn-primary py-4 text-lg gothic-font">
                        進入禁區
                    </button>
                </form>

                <div className="mt-8 text-center text-xs text-gray-500">
                    © 2026 Danmei Repository | Dark Jirai-kei Est.
                </div>
            </motion.div>
        </div>
    );
};

export default Login;
