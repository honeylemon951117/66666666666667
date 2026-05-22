import { type Book } from '../types';

import { X, Plus, Minus } from 'lucide-react';
import { useStore } from '../store/useStore';

interface Props {
    book: Book;
    onClose: () => void;
}

const BookDetail = ({ book, onClose }: Props) => {
    const { library, addToLibrary, removeFromLibrary } = useStore();
    const isBookInLibrary = library.includes(book.id);

    return (
        <div className="min-h-screen bg-black text-white relative">
            {/* Header / Back Navigation */}
            <nav className="fixed top-0 left-0 right-0 z-40 bg-black/80 backdrop-blur-md border-b border-dark-red/30 px-6 py-4 flex justify-between items-center">
                <button
                    onClick={onClose}
                    className="flex items-center gap-2 text-dark-red hover:text-bright-red transition-all font-bold"
                >
                    <X className="w-6 h-6" /> <span className="bold-heiti">返回書庫</span>
                </button>
                <div className="bold-heiti text-dark-red text-sm tracking-widest">DEEP DARK ARCHIVE</div>
            </nav>

            <main className="max-w-5xl mx-auto pt-32 px-6 pb-20">
                <div className="grid md:grid-cols-2 gap-16 items-start">
                    {/* Left Column: Huge Book Presentation */}
                    <div className="flex flex-col items-center">
                        <div className="w-72 h-[450px] book-card !cursor-default !max-w-none">
                            <div className="book-inner !transform-none shadow-[0_50px_100px_rgba(0,0,0,0.9)]">
                                <div className="book-spine">
                                    <div className="spine-rib"></div>
                                    <div className="spine-rib"></div>
                                    <div className="spine-rib"></div>
                                    <div className="spine-rib"></div>
                                    <div className="spine-rib"></div>
                                </div>
                                <div className="book-pages"></div>
                                <div className="book-back"></div>

                                <div className="book-cover">
                                    <div className="z-10 text-center">
                                        <p className="text-[14px] text-dark-red font-black uppercase tracking-[0.5em] mb-12">
                                            {book.category}
                                        </p>
                                        <h2 className="text-4xl bold-heiti leading-snug mb-12 text-white">{book.title}</h2>
                                        <div className="h-[5px] w-24 bg-bright-red mx-auto mb-12"></div>
                                        <p className="text-xl bold-heiti text-gray-400">
                                            {book.authors.join(', ')}
                                        </p>
                                    </div>
                                    <div className="absolute bottom-12 left-0 right-0 flex justify-center opacity-30">
                                        <div className="w-16 h-16 border-2 border-dark-red rounded-full flex items-center justify-center">
                                            <span className="text-xs bold-heiti">ARCHIVE</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <button
                            onClick={() => isBookInLibrary ? removeFromLibrary(book.id) : addToLibrary(book.id)}
                            className={`mt-12 flex items-center gap-3 px-10 py-5 rounded-sm bold-heiti text-xl transition-all ${isBookInLibrary
                                ? 'bg-transparent border-2 border-dark-red text-dark-red'
                                : 'bg-dark-red text-white hover:bg-bright-red hover:scale-105 shadow-[0_0_20px_rgba(139,0,0,0.5)]'
                                }`}
                        >
                            {isBookInLibrary ? <Minus className="w-6 h-6" /> : <Plus className="w-6 h-6" />}
                            {isBookInLibrary ? '已入庫' : '加入藏書庫'}
                        </button>
                    </div>

                    {/* Right Column: Content */}
                    <div className="space-y-12">
                        <section>
                            <h4 className="text-bright-red text-sm font-black border-l-4 border-bright-red pl-4 mb-6 tracking-[0.3em] uppercase">PROTAGONISTS</h4>
                            <p className="text-3xl bold-heiti text-white">{book.protagonists}</p>
                        </section>

                        <section>
                            <h4 className="text-bright-red text-sm font-black border-l-4 border-bright-red pl-4 mb-6 tracking-[0.3em] uppercase">SYNOPSIS</h4>
                            <p className="text-xl text-gray-300 leading-relaxed font-bold">
                                {book.introduction}
                            </p>
                        </section>

                        <section className="flex flex-wrap gap-3 pt-6">
                            {book.tags.map(tag => (
                                <span key={tag} className="px-5 py-2 bg-dark-red/10 text-dark-red bold-heiti text-sm rounded border border-dark-red/30">
                                    #{tag}
                                </span>
                            ))}
                        </section>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default BookDetail;
