import { Search, Library, LayoutGrid, LogOut } from 'lucide-react';
import { useStore } from '../store/useStore';

interface Props {
    searchQuery: string;
    setSearchQuery: (q: string) => void;
    activeTab: 'all' | 'library';
    setActiveTab: (t: 'all' | 'library') => void;
}

const Header = ({ searchQuery, setSearchQuery, activeTab, setActiveTab }: Props) => {
    const logout = useStore(state => state.logout);

    return (
        <header className="fixed top-0 left-0 right-0 z-40 glass border-b border-dark-red/30 px-6 py-4">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-6">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-dark-red rounded-lg flex items-center justify-center pulse-heart border-2 border-white/20">
                        <span className="bold-heiti text-3xl">耽</span>
                    </div>
                    <h1 className="text-2xl bold-heiti tracking-wider text-white">耽美藏書庫</h1>
                </div>

                <div className="flex-1 w-full max-w-xl relative">
                    <Search className="absolute left-3 top-2.5 text-gray-500 w-5 h-5" />
                    <input
                        type="text"
                        placeholder="搜索書名、主角、或標籤..."
                        className="w-full bg-black/50 border border-dark-red/50 rounded-full py-2 pl-12 pr-4 text-sm focus:outline-none focus:border-bright-red transition-all"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>

                <nav className="flex items-center gap-6">
                    <button
                        onClick={() => setActiveTab('all')}
                        className={`flex items-center gap-2 text-sm font-bold transition-colors ${activeTab === 'all' ? 'text-bright-red' : 'text-gray-400 hover:text-white'}`}
                    >
                        <LayoutGrid className="w-4 h-4" /> 所有書籍
                    </button>
                    <button
                        onClick={() => setActiveTab('library')}
                        className={`flex items-center gap-2 text-sm font-bold transition-colors ${activeTab === 'library' ? 'text-bright-red' : 'text-gray-400 hover:text-white'}`}
                    >
                        <Library className="w-4 h-4" /> 我的書庫
                    </button>

                    <div className="w-px h-4 bg-dark-red/30 mx-2"></div>

                    <button
                        onClick={logout}
                        className="text-gray-500 hover:text-bright-red transition-colors"
                        title="登出"
                    >
                        <LogOut className="w-5 h-5" />
                    </button>
                </nav>
            </div>
        </header>
    );
};

export default Header;
