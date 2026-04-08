'use client';

import React from 'react';
import { 
  Gamepad2, 
  Sword, 
  Car, 
  Puzzle, 
  Target, 
  Heart, 
  Zap,
  Ghost
} from 'lucide-react';
import Link from 'next/link';

const categories = [
  { name: 'Action', icon: Sword, color: 'bg-red-500' },
  { name: 'Racing', icon: Car, color: 'bg-blue-500' },
  { name: 'Puzzle', icon: Puzzle, color: 'bg-yellow-500' },
  { name: 'Shooting', icon: Target, color: 'bg-green-500' },
  { name: 'Girls', icon: Heart, color: 'bg-pink-500' },
  { name: 'Adventure', icon: Zap, color: 'bg-purple-500' },
  { name: 'Horror', icon: Ghost, color: 'bg-slate-800' },
];

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 mb-12">
          {categories.map((cat) => (
            <Link 
              key={cat.name}
              href={`/category/${cat.name.toLowerCase()}`}
              className="flex flex-col items-center gap-3 p-4 rounded-2xl hover:bg-slate-50 transition-colors group"
            >
              <div className={`${cat.color} p-3 rounded-xl text-white group-hover:scale-110 transition-transform shadow-lg`}>
                <cat.icon className="w-6 h-6" />
              </div>
              <span className="text-sm font-semibold text-slate-600">{cat.name}</span>
            </Link>
          ))}
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-slate-100 gap-4">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-1.5 rounded-lg">
              <Gamepad2 className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-display font-bold text-slate-900">VibeGames</span>
          </div>
          
          <p className="text-slate-400 text-sm">
            © {new Date().getFullYear()} VibeGames. All rights reserved.
          </p>

          <div className="flex gap-6 text-sm font-medium text-slate-500">
            <Link href="#" className="hover:text-indigo-600 transition-colors">Privacy</Link>
            <Link href="#" className="hover:text-indigo-600 transition-colors">Terms</Link>
            <Link href="#" className="hover:text-indigo-600 transition-colors">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
