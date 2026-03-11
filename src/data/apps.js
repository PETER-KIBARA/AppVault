import {
  Boxes,
  Bot,
  Cloud,
  Disc,
  FileText,
  Gamepad2,
  Headphones,
  MessageSquare,
  Video
} from 'lucide-react';

export const apps = [
  {
    id: 'vscode',
    name: 'VS Code',
    version: 'v1.82.0',
    channel: 'Stable',
    category: 'Development',
    iconBg: 'from-violet-500 to-purple-600',
    icon: Boxes,
    action: 'Launch',
    favorite: false
  },
  {
    id: 'notion',
    name: 'Notion',
    version: 'v2.1.0',
    channel: '',
    category: '',
    iconBg: 'from-blue-400 to-blue-600',
    icon: FileText,
    action: 'Update',
    favorite: true,
    updateAvailable: true,
    newVersion: 'v2.1.4'
  },
  {
    id: 'figma',
    name: 'Figma Desktop',
    version: 'v116.15',
    channel: 'Beta',
    category: '',
    iconBg: 'from-pink-500 to-orange-400',
    icon: Bot,
    action: 'Launch',
    favorite: false
  },
  {
    id: 'slack',
    name: 'Slack',
    version: 'v4.33.9',
    channel: 'Enterprise',
    category: '',
    iconBg: 'from-emerald-500 to-green-600',
    icon: MessageSquare,
    action: 'Launch',
    favorite: true
  },
  {
    id: 'apple-music',
    name: 'Apple Music',
    version: 'v1.3.4',
    channel: 'Music',
    category: '',
    iconBg: 'from-rose-500 to-red-600',
    icon: Headphones,
    action: 'Launch',
    favorite: false
  },
  {
    id: 'tableplus',
    name: 'TablePlus',
    version: 'v5.4.2',
    channel: 'Tools',
    category: '',
    iconBg: 'from-amber-400 to-orange-500',
    icon: Disc,
    action: 'Launch',
    favorite: false
  },
  {
    id: 'zoom',
    name: 'Zoom',
    version: 'v5.16.2',
    channel: 'Video',
    category: '',
    iconBg: 'from-sky-400 to-blue-500',
    icon: Video,
    action: 'Launch',
    favorite: false
  },
  {
    id: 'discord',
    name: 'Discord',
    version: 'v1.0.9',
    channel: '',
    category: '',
    iconBg: 'from-indigo-500 to-violet-600',
    icon: Gamepad2,
    action: 'Update',
    favorite: false,
    updateAvailable: true,
    newVersion: 'v1.1.2'
  },
  {
    id: 'blender',
    name: 'Blender',
    version: 'v3.6.1',
    channel: 'Design',
    category: '',
    iconBg: 'from-zinc-700 to-black',
    icon: Bot,
    action: 'Launch',
    favorite: false
  },
  {
    id: 'postman',
    name: 'Postman',
    version: 'v10.18.0',
    channel: 'Tools',
    category: '',
    iconBg: 'from-cyan-400 to-sky-500',
    icon: Cloud,
    action: 'Launch',
    favorite: false
  }
];
