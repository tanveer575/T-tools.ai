export enum Tool {
  Dashboard = 'Dashboard',
  MovieGenerator = 'Movie Generator',
  ImageGenerator = 'Image Generator',
  SearchData = 'Google Search',
  TextToSpeech = 'Text-to-Speech',
  Chat = 'Chat',
  // FIX: Add AnimateImage to Tool enum to resolve reference error in VideoGenerator.
  AnimateImage = 'Animate Image',
}

export type AspectRatio = '16:9' | '9:16' | '1:1' | '4:3' | '3:4';

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface User {
  uid: string;
  name: string;
  email: string;
}