export interface Book {
  id: string;
  title: string;
  authors: string[];
  protagonists: string;
  tags: string[];
  introduction: string;
  category: string;
}

export interface UserState {
  isLoggedIn: boolean;
  library: string[]; // array of book IDs
  readingTime: number; // in seconds
  coins: number;
  lastClaimed: number; // timestamp
}
