import { AspectRatioOption } from './types';
import { Square, Smartphone, Monitor, LayoutTemplate, Crop } from 'lucide-react';

export const ASPECT_RATIOS: AspectRatioOption[] = [
  {
    id: 'youtube',
    label: 'YouTube Thumbnail',
    value: '16:9',
    icon: 'Monitor',
    description: 'Landscape format, perfect for videos.'
  },
  {
    id: 'tiktok',
    label: 'TikTok / Reels',
    value: '9:16',
    icon: 'Smartphone',
    description: 'Full portrait, ideal for mobile shorts.'
  },
  {
    id: 'instagram',
    label: 'Instagram Post',
    value: '1:1',
    icon: 'Square',
    description: 'Classic square format.'
  },
  {
    id: 'portrait',
    label: 'Portrait',
    value: '3:4',
    icon: 'Crop',
    description: 'Taller vertical photo.'
  },
  {
    id: 'landscape',
    label: 'Classic Landscape',
    value: '4:3',
    icon: 'LayoutTemplate',
    description: 'Standard landscape photo.'
  }
];
