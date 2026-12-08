import React from 'react';
import { Home, Briefcase, MessageCircle, User } from 'lucide-react';

const TABS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'projects', label: 'Projects', icon: Briefcase },
  { id: 'messages', label: 'Messages', icon: MessageCircle },
  { id: 'profile', label: 'Profile', icon: User },
];

export function BottomNav({ activeTab, onSelectTab, unreadCount = 0 }) {
  return (
    <nav className="bottom-nav" aria-label="Primary navigation">
      {TABS.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            className={`nav-item ${isActive ? 'active' : ''}`}
            onClick={() => onSelectTab(tab.id)}
          >
            <Icon
              size={19}
              strokeWidth={isActive ? 2.4 : 2}
              fill={isActive && tab.id !== 'messages' ? 'currentColor' : 'none'}
              fillOpacity={isActive ? 0.16 : 0}
            />
            <span>{tab.label}</span>
            {tab.id === 'messages' && unreadCount > 0 && (
              <span className="nav-badge">{unreadCount}</span>
            )}
          </button>
        );
      })}
    </nav>
  );
}
