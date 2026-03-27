/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Menu, 
  Sparkles, 
  Library, 
  PlayCircle, 
  User, 
  Edit, 
  Zap, 
  Download, 
  Shield, 
  CreditCard, 
  LogOut, 
  ChevronRight, 
  Filter, 
  Plus, 
  MoreVertical, 
  SkipBack, 
  SkipForward, 
  Pause, 
  Play, 
  Shuffle, 
  Repeat, 
  ListMusic, 
  Music, 
  Share, 
  Volume1,
  Cast,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---

type View = 'create' | 'library' | 'player' | 'profile';

interface Track {
  id: string;
  title: string;
  artist: string;
  date: string;
  genre: string;
  bpm: number;
  duration: string;
  artwork: string;
  quality: 'Lossless' | 'High Res' | 'Studio Mix';
}

// --- Mock Data ---

const MOCK_TRACKS: Track[] = [
  {
    id: '1',
    title: 'Neon Solitude',
    artist: 'Ether Drift & AI Ensemble',
    date: 'Oct 24, 2023',
    genre: 'Ambient',
    bpm: 112,
    duration: '3:42',
    artwork: 'https://picsum.photos/seed/neon/800/800',
    quality: 'Lossless'
  },
  {
    id: '2',
    title: 'Echoes of Ether',
    artist: 'Ether Drift & AI Ensemble',
    date: 'Oct 22, 2023',
    genre: 'Dreamwave',
    bpm: 95,
    duration: '4:15',
    artwork: 'https://picsum.photos/seed/ether/800/800',
    quality: 'High Res'
  },
  {
    id: '3',
    title: 'Static Horizon',
    artist: 'Ether Drift & AI Ensemble',
    date: 'Oct 20, 2023',
    genre: 'Glitch Hop',
    bpm: 140,
    duration: '2:58',
    artwork: 'https://picsum.photos/seed/static/800/800',
    quality: 'Lossless'
  },
  {
    id: '4',
    title: 'Void Symphony',
    artist: 'Ether Drift & AI Ensemble',
    date: 'Oct 15, 2023',
    genre: 'Techno',
    bpm: 128,
    duration: '5:12',
    artwork: 'https://picsum.photos/seed/void/800/800',
    quality: 'Studio Mix'
  }
];

// --- Components ---

const TopAppBar = ({ title, onViewChange }: { title: string, onViewChange: (v: View) => void }) => (
  <header className="fixed top-0 w-full z-50 bg-surface/40 backdrop-blur-xl border-b border-outline-variant/15 flex justify-between items-center px-6 h-16 shadow-2xl">
    <div className="flex items-center gap-4">
      <button className="text-on-surface/60 hover:opacity-80 transition-opacity">
        <Menu size={20} />
      </button>
      <span className="font-headline font-extrabold tracking-tighter text-on-surface text-lg">Sonic Ether</span>
    </div>
    <div className="flex items-center gap-4">
      <button className="text-on-surface/60 hover:opacity-80 transition-opacity">
        <Cast size={20} />
      </button>
      <div 
        className="w-8 h-8 rounded-full overflow-hidden border border-outline-variant/30 cursor-pointer"
        onClick={() => onViewChange('profile')}
      >
        <img 
          src="https://picsum.photos/seed/user/100/100" 
          alt="User avatar" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>
    </div>
  </header>
);

const BottomNavBar = ({ activeView, onViewChange }: { activeView: View, onViewChange: (v: View) => void }) => {
  const navItems = [
    { id: 'create', label: 'Create', icon: Sparkles },
    { id: 'library', label: 'Library', icon: Library },
    { id: 'player', label: 'Player', icon: PlayCircle },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <nav className="fixed bottom-0 w-full z-50 bg-surface-container-high/40 backdrop-blur-[32px] rounded-t-[32px] border-t border-outline-variant/20 shadow-[0_-12px_40px_rgba(0,0,0,0.5)] flex justify-around items-center h-20 pb-safe">
      {navItems.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          onClick={() => onViewChange(id as View)}
          className={`flex flex-col items-center justify-center transition-all duration-300 scale-110 active:scale-95 ${
            activeView === id ? 'text-primary' : 'text-on-surface/40 hover:text-secondary'
          }`}
        >
          <Icon size={24} fill={activeView === id ? 'currentColor' : 'none'} />
          <span className="font-sans text-[11px] uppercase tracking-[0.1em] font-medium mt-1">{label}</span>
          {activeView === id && (
            <motion.div 
              layoutId="nav-indicator"
              className="absolute -bottom-2 w-1 h-1 bg-primary rounded-full"
            />
          )}
        </button>
      ))}
    </nav>
  );
};

const CreateView = () => (
  <div className="pt-32 pb-40 px-6 max-w-5xl mx-auto flex flex-col items-center">
    <section className="w-full text-center mb-16">
      <h2 className="font-headline font-extrabold text-5xl md:text-7xl mb-6 tracking-tight gradient-text">
        Compose the Invisible
      </h2>
      <p className="text-on-surface-variant text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
        Transform your most ethereal thoughts into cinematic soundscapes with our high-fidelity AI orchestrator.
      </p>
    </section>

    <section className="w-full max-w-3xl relative mb-24">
      <div className="glass-input rounded-full p-2 flex items-center">
        <div className="pl-6 pr-4 flex items-center justify-center text-primary/60">
          <Sparkles size={20} />
        </div>
        <input 
          className="bg-transparent border-none focus:ring-0 text-on-surface text-lg w-full placeholder:text-on-surface/20 py-4 font-sans" 
          placeholder="Enter your musical idea..." 
          type="text"
        />
        <button className="primary-gradient text-on-surface font-headline font-bold px-8 py-3 rounded-full mr-1 hover:opacity-90 active:scale-95 transition-all shadow-lg shadow-primary/20">
          Generate
        </button>
      </div>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        {['Lofi Chill', 'Cyberpunk Pulse', 'Ambient Void'].map(tag => (
          <span key={tag} className="px-4 py-1.5 rounded-full bg-surface-container border border-outline-variant/20 text-xs uppercase tracking-widest text-on-surface-variant cursor-pointer hover:bg-surface-bright transition-colors">
            {tag}
          </span>
        ))}
      </div>
    </section>

    <section className="w-full grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
      <div className="md:col-span-4 group cursor-pointer">
        <div className="aspect-square rounded-3xl overflow-hidden relative mb-6 shadow-2xl">
          <img 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
            src="https://picsum.photos/seed/abstract/800/800" 
            alt="Featured Artwork"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface/80 to-transparent"></div>
          <div className="absolute bottom-6 left-6">
            <span className="text-[10px] uppercase tracking-[0.2em] text-secondary mb-2 block">Current Selection</span>
            <h3 className="font-headline font-bold text-2xl">Neon Solitude</h3>
          </div>
        </div>
      </div>
      <div className="md:col-span-8 glass-card rounded-[40px] p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-[11px] text-on-surface/40 uppercase tracking-widest mb-1">Rendering Engine v2.4</p>
            <h4 className="font-headline font-bold text-xl text-primary">Spatial Audio Active</h4>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-secondary shadow-[0_0_10px_#00cffc]"></span>
            <span className="text-xs text-secondary uppercase tracking-widest">Live Sync</span>
          </div>
        </div>
        <div className="h-24 w-full flex items-end justify-between mb-8 px-2 overflow-hidden">
          {Array.from({ length: 40 }).map((_, i) => (
            <div 
              key={i} 
              className="w-[3px] bg-gradient-to-t from-secondary to-primary rounded-full" 
              style={{ height: `${Math.random() * 80 + 20}%`, opacity: Math.random() * 0.5 + 0.5 }}
            />
          ))}
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <button className="text-on-surface/40 hover:text-on-surface transition-colors"><SkipBack size={24} /></button>
            <button className="w-16 h-16 rounded-full bg-on-surface text-surface flex items-center justify-center shadow-xl hover:scale-105 active:scale-95 transition-all">
              <Play size={32} fill="currentColor" />
            </button>
            <button className="text-on-surface/40 hover:text-on-surface transition-colors"><SkipForward size={24} /></button>
          </div>
          <div className="flex items-center gap-4">
            <button className="w-10 h-10 rounded-full border border-outline-variant/30 flex items-center justify-center hover:bg-surface-bright transition-colors">
              <Share size={18} />
            </button>
            <button className="w-10 h-10 rounded-full border border-outline-variant/30 flex items-center justify-center hover:bg-surface-bright transition-colors">
              <Download size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  </div>
);

const LibraryView = ({ onTrackSelect }: { onTrackSelect: (t: Track) => void }) => (
  <div className="pt-24 pb-32 px-6 max-w-5xl mx-auto">
    <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
      <div className="space-y-2">
        <span className="text-[11px] uppercase tracking-[0.2em] text-secondary font-semibold">Vault</span>
        <h2 className="font-headline text-4xl md:text-5xl font-extrabold tracking-tight text-on-surface">My Creations</h2>
      </div>
      <div className="flex items-center gap-3">
        <button className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-surface-container-high border border-outline-variant/20 hover:bg-surface-bright transition-all">
          <Filter size={16} />
          <span className="text-sm font-medium">Recent</span>
        </button>
        <button className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-on-surface font-bold hover:opacity-90 transition-all scale-100 active:scale-95">
          <Plus size={16} />
          <span className="text-sm">New Generation</span>
        </button>
      </div>
    </div>

    <div className="grid grid-cols-1 gap-4">
      {MOCK_TRACKS.map((track) => (
        <div 
          key={track.id} 
          onClick={() => onTrackSelect(track)}
          className="glass-card p-4 rounded-2xl flex items-center justify-between group hover:bg-surface-container-highest transition-all duration-300 cursor-pointer"
        >
          <div className="flex items-center gap-6">
            <div className="relative w-16 h-16 rounded-xl overflow-hidden shadow-2xl">
              <img 
                src={track.artwork} 
                alt={track.title} 
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Play size={24} fill="white" />
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <h3 className="font-headline text-lg font-bold text-on-surface group-hover:text-primary transition-colors">{track.title}</h3>
              <div className="flex items-center gap-3">
                <span className="text-xs text-on-surface-variant font-medium">{track.date}</span>
                <span className="w-1 h-1 rounded-full bg-outline-variant"></span>
                <span className="text-xs text-secondary font-medium uppercase tracking-wider">{track.genre} • {track.bpm} BPM</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 md:gap-6">
            <div className="hidden md:flex flex-col items-end">
              <span className="text-sm font-bold text-on-surface">{track.duration}</span>
              <span className="text-[10px] text-on-surface-variant uppercase tracking-tighter">{track.quality}</span>
            </div>
            <button className="p-2 text-on-surface-variant hover:text-on-surface transition-colors">
              <MoreVertical size={20} />
            </button>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const PlayerView = ({ track }: { track: Track }) => (
  <div className="relative h-screen w-full flex flex-col items-center justify-center px-8 pt-16 pb-32 overflow-hidden">
    <div className="absolute inset-0 z-0">
      <div className="absolute inset-0 bg-gradient-to-tr from-[#0e0e13] via-[#1a0b2e] to-[#0b1a2e] opacity-90"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] opacity-20 blur-[120px] bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary via-secondary to-transparent"></div>
    </div>

    <div className="relative z-10 w-full max-w-md aspect-square mb-12 group">
      <div className="absolute inset-0 bg-primary/20 blur-[64px] rounded-3xl group-hover:bg-secondary/20 transition-colors duration-700"></div>
      <div className="relative w-full h-full rounded-3xl overflow-hidden shadow-2xl border border-outline-variant/10">
        <img 
          src={track.artwork} 
          alt={track.title} 
          className="w-full h-full object-cover scale-105"
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between h-24 gap-1 px-4">
        {Array.from({ length: 20 }).map((_, i) => (
          <div 
            key={i} 
            className="w-[4px] rounded-full bg-gradient-to-t from-primary to-secondary" 
            style={{ height: `${Math.random() * 60 + 20}%` }}
          />
        ))}
      </div>
    </div>

    <div className="relative z-10 text-center space-y-2 mb-12">
      <h2 className="font-headline text-4xl md:text-5xl font-extrabold tracking-tight text-on-surface">{track.title}</h2>
      <p className="text-secondary text-lg tracking-wide opacity-90">{track.artist}</p>
    </div>

    <div className="relative z-10 w-full max-w-2xl px-4 space-y-2 mb-8">
      <div className="relative h-1.5 w-full bg-surface-variant/30 rounded-full overflow-hidden">
        <div className="absolute top-0 left-0 h-full w-[42%] bg-gradient-to-r from-secondary to-primary rounded-full shadow-[0_0_12px_rgba(197,154,255,0.4)]"></div>
      </div>
      <div className="flex justify-between text-[10px] uppercase tracking-[0.15em] text-on-surface-variant">
        <span>02:14</span>
        <span>{track.duration}</span>
      </div>
    </div>

    <div className="relative z-10 w-full max-w-4xl flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-6">
          <button className="text-on-surface/40 hover:text-secondary transition-colors"><Shuffle size={20} /></button>
          <button className="text-on-surface/80 hover:text-secondary transition-colors"><SkipBack size={32} /></button>
        </div>
        <button className="w-20 h-20 rounded-full primary-gradient p-[1px] shadow-[0_0_32px_rgba(197,154,255,0.3)] hover:scale-105 active:scale-95 transition-all duration-300">
          <div className="w-full h-full rounded-full bg-[#19191f]/40 backdrop-blur-lg flex items-center justify-center">
            <Pause size={36} fill="currentColor" />
          </div>
        </button>
        <div className="flex items-center gap-6">
          <button className="text-on-surface/80 hover:text-secondary transition-colors"><SkipForward size={32} /></button>
          <button className="text-on-surface/40 hover:text-secondary transition-colors"><Repeat size={20} /></button>
        </div>
      </div>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3 w-32">
          <Volume1 size={16} className="text-on-surface-variant" />
          <div className="flex-1 h-1 bg-surface-variant/40 rounded-full overflow-hidden">
            <div className="h-full w-[65%] bg-on-surface-variant/60"></div>
          </div>
        </div>
        <div className="flex items-center gap-8">
          <button className="text-on-surface/60 hover:text-primary transition-colors"><ListMusic size={20} /></button>
          <button className="text-on-surface/60 hover:text-primary transition-colors"><Music size={20} /></button>
          <button className="text-on-surface/60 hover:text-primary transition-colors"><Share size={20} /></button>
        </div>
      </div>
    </div>
  </div>
);

const ProfileView = () => (
  <div className="pt-24 pb-32 px-6 max-w-2xl mx-auto">
    <section className="mb-12 flex flex-col items-center text-center">
      <div className="relative mb-6">
        <div className="w-24 h-24 rounded-full p-[2px] primary-gradient">
          <div className="w-full h-full rounded-full overflow-hidden border-4 border-surface">
            <img 
              src="https://picsum.photos/seed/user/200/200" 
              alt="User avatar" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
        <button className="absolute bottom-0 right-0 bg-primary text-surface p-1.5 rounded-full shadow-lg scale-95 active:scale-90 transition-transform">
          <Edit size={14} />
        </button>
      </div>
      <h1 className="font-headline font-extrabold text-3xl tracking-tight text-on-surface mb-1">Alex Sterling</h1>
      <p className="text-on-surface-variant font-medium text-sm tracking-wide uppercase">Premium Conductor</p>
    </section>

    <div className="space-y-10">
      <section>
        <h2 className="text-[11px] uppercase tracking-[0.2em] font-bold text-primary mb-6 ml-2">Audio Quality</h2>
        <div className="glass-card rounded-[24px] overflow-hidden">
          <div className="flex items-center justify-between p-5 hover:bg-white/5 transition-colors">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-surface-container-highest flex items-center justify-center text-secondary">
                <Zap size={20} />
              </div>
              <div>
                <p className="font-medium text-on-surface">Lossless Streaming</p>
                <p className="text-xs text-on-surface-variant">24-bit / 192kHz Spatial Audio</p>
              </div>
            </div>
            <div className="relative inline-flex items-center cursor-pointer">
              <div className="w-11 h-6 bg-secondary rounded-full relative">
                <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between p-5 hover:bg-white/5 transition-colors">
            <div className="flex items-center gap-4 flex-1">
              <div className="w-10 h-10 rounded-xl bg-surface-container-highest flex items-center justify-center text-on-surface-variant">
                <Download size={20} />
              </div>
              <div className="flex-1">
                <p className="font-medium text-on-surface">Download Bitrate</p>
                <div className="w-full h-1 bg-surface-container-highest rounded-lg mt-3 relative">
                  <div className="absolute left-0 top-0 h-full w-[80%] bg-primary rounded-full"></div>
                  <div className="absolute left-[80%] top-1/2 -translate-y-1/2 w-3 h-3 bg-primary rounded-full shadow-lg"></div>
                </div>
              </div>
            </div>
            <span className="text-xs font-bold text-on-surface-variant ml-4">MAX</span>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-[11px] uppercase tracking-[0.2em] font-bold text-primary mb-6 ml-2">AI Model</h2>
        <div className="glass-card rounded-[24px] p-5 space-y-6">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-surface-container-highest flex items-center justify-center text-tertiary">
              <Sparkles size={20} />
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-center mb-1">
                <p className="font-medium text-on-surface">Neural Engine v4.2</p>
                <span className="text-[10px] bg-tertiary/20 text-tertiary px-2 py-0.5 rounded-full font-bold">ACTIVE</span>
              </div>
              <p className="text-xs text-on-surface-variant leading-relaxed">Advanced harmonic generation with rhythmic asymmetry processing.</p>
            </div>
          </div>
          <button className="w-full py-3 bg-surface-bright/50 border border-outline-variant/20 rounded-xl font-medium text-sm text-on-surface hover:bg-surface-bright transition-all">
            Switch to Experimental Lab
          </button>
        </div>
      </section>

      <section>
        <h2 className="text-[11px] uppercase tracking-[0.2em] font-bold text-primary mb-6 ml-2">Account</h2>
        <div className="glass-card rounded-[24px] overflow-hidden">
          {[
            { icon: Shield, label: 'Security & Privacy' },
            { icon: CreditCard, label: 'Subscription Plan', extra: 'Pro Annual' },
          ].map((item, i) => (
            <a key={i} className="flex items-center justify-between p-5 hover:bg-white/5 transition-colors border-b border-outline-variant/10" href="#">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-surface-container-highest flex items-center justify-center text-on-surface-variant">
                  <item.icon size={20} />
                </div>
                <p className="font-medium text-on-surface">{item.label}</p>
              </div>
              <div className="flex items-center gap-2">
                {item.extra && <span className="text-xs text-on-surface-variant">{item.extra}</span>}
                <ChevronRight size={16} className="text-on-surface-variant/40" />
              </div>
            </a>
          ))}
          <button className="w-full flex items-center gap-4 p-5 hover:bg-error/5 transition-colors text-error">
            <div className="w-10 h-10 rounded-xl bg-error/10 flex items-center justify-center">
              <LogOut size={20} />
            </div>
            <p className="font-medium">Sign Out</p>
          </button>
        </div>
      </section>

      <section>
        <h2 className="text-[11px] uppercase tracking-[0.2em] font-bold text-primary mb-6 ml-2">Theme</h2>
        <div className="grid grid-cols-2 gap-4">
          <button className="glass-card border-2 border-primary p-4 rounded-2xl text-left">
            <div className="w-full h-20 rounded-lg bg-surface mb-3 overflow-hidden relative border border-outline-variant/20">
              <div className="absolute bottom-2 left-2 right-2 h-1 bg-primary/40 rounded-full"></div>
            </div>
            <p className="text-sm font-bold text-on-surface">Sonic Midnight</p>
            <p className="text-[10px] text-on-surface-variant">Deep nocturnal foundation</p>
          </button>
          <button className="glass-card border border-outline-variant/20 p-4 rounded-2xl text-left opacity-60">
            <div className="w-full h-20 rounded-lg bg-[#f8f5fd] mb-3 overflow-hidden relative border border-outline-variant/20">
              <div className="absolute bottom-2 left-2 right-2 h-1 bg-primary/40 rounded-full"></div>
            </div>
            <p className="text-sm font-bold text-on-surface">Ethereal Day</p>
            <p className="text-[10px] text-on-surface-variant">High-contrast clarity</p>
          </button>
        </div>
      </section>
    </div>
  </div>
);

const MiniPlayer = ({ track, onOpen }: { track: Track, onOpen: () => void }) => (
  <div 
    onClick={onOpen}
    className="fixed bottom-24 left-6 right-6 md:left-auto md:right-8 md:w-96 z-40 bg-surface-container-highest/40 backdrop-blur-[32px] rounded-3xl p-4 shadow-[0_-12px_40px_rgba(0,0,0,0.5)] border-t border-outline-variant/20 flex items-center gap-4 cursor-pointer hover:bg-surface-container-highest/60 transition-all"
  >
    <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
      <img src={track.artwork} alt={track.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
    </div>
    <div className="flex-grow min-w-0">
      <h4 className="text-sm font-bold truncate">{track.title}</h4>
      <p className="text-[10px] text-on-surface-variant font-medium uppercase tracking-widest">Now Playing</p>
    </div>
    <div className="flex items-center gap-2">
      <button className="w-8 h-8 flex items-center justify-center text-on-surface"><SkipBack size={18} /></button>
      <button className="w-10 h-10 flex items-center justify-center rounded-full bg-primary text-surface shadow-[0_0_20px_rgba(197,154,255,0.3)]">
        <Pause size={20} fill="currentColor" />
      </button>
      <button className="w-8 h-8 flex items-center justify-center text-on-surface"><SkipForward size={18} /></button>
    </div>
  </div>
);

// --- Main App ---

export default function App() {
  const [currentView, setCurrentView] = useState<View>('create');
  const [activeTrack, setActiveTrack] = useState<Track>(MOCK_TRACKS[0]);
  const [isPlayerOpen, setIsPlayerOpen] = useState(false);

  const handleTrackSelect = (track: Track) => {
    setActiveTrack(track);
    setIsPlayerOpen(true);
  };

  return (
    <div className="min-h-screen">
      <TopAppBar title="Sonic Ether" onViewChange={setCurrentView} />
      
      <main className="min-h-screen">
        <AnimatePresence mode="wait">
          {currentView === 'create' && (
            <motion.div
              key="create"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <CreateView />
            </motion.div>
          )}
          {currentView === 'library' && (
            <motion.div
              key="library"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <LibraryView onTrackSelect={handleTrackSelect} />
            </motion.div>
          )}
          {currentView === 'profile' && (
            <motion.div
              key="profile"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <ProfileView />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Full Player Overlay */}
      <AnimatePresence>
        {isPlayerOpen && (
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[60] bg-surface"
          >
            <div className="absolute top-4 left-6 z-[70]">
              <button 
                onClick={() => setIsPlayerOpen(false)}
                className="p-2 text-on-surface/60 hover:text-on-surface transition-colors"
              >
                <X size={24} />
              </button>
            </div>
            <PlayerView track={activeTrack} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mini Player (only when not in player view and track is active) */}
      {!isPlayerOpen && currentView !== 'player' && (
        <MiniPlayer track={activeTrack} onOpen={() => setIsPlayerOpen(true)} />
      )}

      <BottomNavBar activeView={currentView} onViewChange={setCurrentView} />
    </div>
  );
}
