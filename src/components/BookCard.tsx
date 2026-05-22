import { type Book } from '../types';
import { motion } from 'framer-motion';

interface Props {
    book: Book;
    onClick: () => void;
}

const BookCard = ({ book, onClick }: Props) => {
    return (
        <motion.div
            whileHover={{ y: -5 }}
            className="book-card"
            onClick={onClick}
        >
            <div className="book-inner">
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
                        <p className="text-[11px] text-dark-red font-black uppercase tracking-[0.4em] mb-6">
                            {book.category}
                        </p>
                        <h3 className="text-3xl bold-heiti leading-snug mb-8 text-white drop-shadow-[0_2px_5px_rgba(0,0,0,0.8)]">
                            {book.title}
                        </h3>
                        <div className="h-[4px] w-16 bg-bright-red mx-auto mb-8 shadow-[0_0_10px_rgba(255,0,0,0.3)]"></div>
                        <p className="text-sm text-gray-400 font-bold tracking-widest">
                            {book.authors[0]}
                        </p>
                    </div>

                    <div className="absolute bottom-10 left-0 right-0 flex justify-center opacity-20">
                        <div className="w-12 h-12 border border-dark-red rounded-full flex items-center justify-center">
                            <span className="text-[10px] bold-heiti">REPO</span>
                        </div>
                    </div>

                    {/* Ribbon Detail */}
                    <div className="absolute top-0 right-6 w-5 h-14 bg-dark-red/60 rounded-b-sm border-x border-b border-white/5 shadow-lg"></div>
                </div>
            </div>
        </motion.div>
    );
};

export default BookCard;
