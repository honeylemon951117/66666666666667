import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { type UserState } from '../types';

interface Store extends UserState {
    login: () => void;
    logout: () => void;
    addToLibrary: (bookId: string) => void;
    removeFromLibrary: (bookId: string) => void;
    addReadingTime: (seconds: number) => void;
    claimCoins: () => void;
}

export const useStore = create<Store>()(
    persist(
        (set, get) => ({
            isLoggedIn: false,
            library: [],
            readingTime: 0,
            coins: 0,
            lastClaimed: 0,

            login: () => set({ isLoggedIn: true }),
            logout: () => set({ isLoggedIn: false }),

            addToLibrary: (bookId) => {
                const { library } = get();
                if (!library.includes(bookId)) {
                    set({ library: [...library, bookId] });
                }
            },

            removeFromLibrary: (bookId) => {
                const { library } = get();
                set({ library: library.filter(id => id !== bookId) });
            },

            addReadingTime: (seconds) => {
                set((state) => ({ readingTime: state.readingTime + seconds }));
            },

            claimCoins: () => {
                const { readingTime, coins } = get();
                // Calculate new coins: 10 coins per 60 seconds of total reading time accumulated since last claim
                // Simplified: convert reading time to coins and reset reading time tracker? 
                // No, user said "reading longer rewards more coins". 
                // Let's do: 1 coin per 1 minute.
                const newCoins = Math.floor(readingTime / 60);
                if (newCoins > 0) {
                    set({
                        coins: coins + newCoins,
                        readingTime: readingTime % 60, // keep the remainder
                        lastClaimed: Date.now()
                    });
                }
            }
        }),
        {
            name: 'danmei-repo-storage',
        }
    )
);
