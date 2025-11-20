export interface GeneratedImage {
  id: string;
  url: string;
  prompt: string;
  aspectRatio: string;
  createdAt: number;
}

export interface AspectRatioOption {
  id: string;
  label: string;
  value: "1:1" | "3:4" | "4:3" | "9:16" | "16:9";
  icon: string; // Lucide icon name or description
  description: string;
}

export enum GenerationStatus {
  IDLE = 'IDLE',
  GENERATING = 'GENERATING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}
