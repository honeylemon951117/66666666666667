import { useState, useMemo } from 'react';
import { useStore } from '../store/useStore';
import { books } from '../data/books';
import BookCard from './BookCard';
import BookDetail from './BookDetail';
import Header from './Header';
import StatsSection from './StatsSection';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';

const Dashboard = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedBookId, setSelectedBookId] = useState<string | null>(null);
    const [activeTab, setActiveTab] = useState<'all' | 'library'>('all');
    const { library } = useStore();

    const filteredBooks = useMemo(() => {
        let result = books;
        if (activeTab === 'library') {
            result = books.filter(b => library.includes(b.id));
        }
        if (searchQuery) {
            result = result.filter(b =>
                b.title.includes(searchQuery) ||
                b.protagonists.includes(searchQuery) ||
                b.tags.some(t => t.includes(searchQuery))
            );
        }
        return result;
    }, [searchQuery, library, activeTab]);

    const selectedBook = books.find(b => b.id === selectedBookId);

    return (
        <div className="min-h-screen bg-black text-white pb-20">
            <AnimatePresence mode="wait">
                {selectedBookId ? (
                    <motion.div
                        key="detail"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="fixed inset-0 z-50 bg-black overflow-y-auto"
                    >
                        <BookDetail
                            book={selectedBook!}
                            onClose={() => setSelectedBookId(null)}
                        />
                    </motion.div>
                ) : (
                    <motion.div
                        key="list"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        <Header
                            searchQuery={searchQuery}
                            setSearchQuery={setSearchQuery}
                            activeTab={activeTab}
                            setActiveTab={setActiveTab}
                        />

                        <main className="max-w-6xl mx-auto px-4 pt-28">
                            <StatsSection />

                            <div className="flex justify-between items-center mb-10 border-b border-dark-red/50 pb-4">
                                <h2 className="text-3xl bold-heiti tracking-widest text-dark-red">
                                    {activeTab === 'all' ? '全部館藏' : '我的藏書'}
                                    <span className="text-sm ml-4 font-sans opacity-40">({filteredBooks.length} 冊)</span>
                                </h2>
                                <button className="btn-secondary flex items-center gap-2 text-sm scale-95 border-dark-red/50 font-bold">
                                    <Plus className="w-4 h-4" /> 新增書籍到庫
                                </button>
                            </div>

                            {filteredBooks.length === 0 ? (
                                <div className="text-center py-20 opacity-30 bold-heiti text-3xl">
                                    暫無書籍...
                                </div>
                            ) : (
                                <div className="grid grid-cols-2 gap-x-6 gap-y-10 max-w-4xl mx-auto">
                                    {filteredBooks.map((book) => (
                                        <BookCard
                                            key={book.id}
                                            book={book}
                                            onClick={() => setSelectedBookId(book.id)}
                                        />
                                    ))}
                                </div>
                            )}
                        </main>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Dashboard;
