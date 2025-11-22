export enum ViewState {
  PROFILE = 'PROFILE',
  BLOG = 'BLOG',
  CHAT = 'CHAT',
  GALLERY = 'GALLERY'
}

export interface BlogPost {
  id: number;
  title: string;
  date: string;
  content: string;
  tags: string[];
  likes: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
}

export interface PokemonFavorite {
  name: string;
  color: string;
  icon: string;
}