'use client';
import React from 'react';
import { CheckSquare, Home, Calendar, BarChart3, Settings } from 'lucide-react';

interface SidebarProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ sidebarOpen }) => {
  return (
    <div
      className={`fixed left-0 top-0 h-full bg-white/80 backdrop-blur-lg border-r border-white/20 transition-all duration-300 z-30 ${
        sidebarOpen ? 'w-64' : 'w-20'
      }`}
    >
      <div className="p-6">
        {/* Logo */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
            <CheckSquare className="w-6 h-6 text-white" />
          </div>
          {sidebarOpen && (
            <h1 className="text-xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
              TaskFlow
            </h1>
          )}
        </div>

        {/* Navigation */}
        <nav className="space-y-2">
          <a
            href="#"
            className="flex items-center gap-3 px-4 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg"
          >
            <Home className="w-5 h-5" />
            {sidebarOpen && <span className="font-medium">Dashboard</span>}
          </a>
          <a
            href="#"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-600 hover:bg-white/50 transition-all duration-200"
          >
            <CheckSquare className="w-5 h-5" />
            {sidebarOpen && <span className="font-medium">Tasks</span>}
          </a>
          <a
            href="#"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-600 hover:bg-white/50 transition-all duration-200"
          >
            <Calendar className="w-5 h-5" />
            {sidebarOpen && <span className="font-medium">Calendar</span>}
          </a>
          <a
            href="#"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-600 hover:bg-white/50 transition-all duration-200"
          >
            <BarChart3 className="w-5 h-5" />
            {sidebarOpen && <span className="font-medium">Analytics</span>}
          </a>
          <a
            href="#"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-600 hover:bg-white/50 transition-all duration-200"
          >
            <Settings className="w-5 h-5" />
            {sidebarOpen && <span className="font-medium">Settings</span>}
          </a>
        </nav>
      </div>
    </div>
  );
};

export default Sidebar;
