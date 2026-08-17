import React from 'react';
import {
  Calendar,
  CalendarDays,
  CheckCircle2,
  FileText,
  Star,
  Settings as SettingsIcon,
  Plus,
  Smartphone,
  Monitor,
} from 'lucide-react';
import { ViewType } from '../types';
import { FocusLogo } from './FocusLogo';

interface SidebarProps {
  currentView: ViewType;
  onSelectView: (view: ViewType) => void;
  onOpenNewEntry: () => void;
  onOpenSettings: () => void;
  todayCount: number;
  isMobilePreview: boolean;
  onToggleMobilePreview: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentView,
  onSelectView,
  onOpenNewEntry,
  onOpenSettings,
  todayCount,
  isMobilePreview,
  onToggleMobilePreview,
}) => {
  const navItems = [
    {
      id: 'today' as ViewType,
      label: 'Today',
      icon: Calendar,
      badge: todayCount > 0 ? todayCount : undefined,
    },
    {
      id: 'upcoming' as ViewType,
      label: 'Upcoming',
      icon: CalendarDays,
    },
    {
      id: 'all-tasks' as ViewType,
      label: 'All Tasks',
      icon: CheckCircle2,
    },
    {
      id: 'notes' as ViewType,
      label: 'Notes',
      icon: FileText,
    },
    {
      id: 'favorites' as ViewType,
      label: 'Favorites',
      icon: Star,
    },
  ];

  return (
    <aside
      id="main-sidebar"
      className="w-64 flex-shrink-0 bg-[#EBE5DC] border-r border-[#DDD5C7] flex flex-col justify-between p-4 select-none min-h-screen"
    >
      {/* Top section */}
      <div className="flex flex-col gap-6">
        {/* Logo header */}
        <div className="px-2 py-1">
          <FocusLogo size="md" showText={true} />
        </div>

        {/* New Entry Button */}
        <button
          id="btn-new-entry-sidebar"
          onClick={onOpenNewEntry}
          className="w-full bg-[#8C9A86] hover:bg-[#788772] active:scale-[0.98] text-white font-medium text-sm py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-sm shadow-[#8C9A86]/25 cursor-pointer"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          <span>New Entry</span>
        </button>

        {/* Navigation list */}
        <nav className="flex flex-col gap-1">
          {navItems.map((item) => {
            const isActive = currentView === item.id;
            const Icon = item.icon;

            return (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => onSelectView(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer text-left ${
                  isActive
                    ? 'bg-[#DDD5C7] text-[#2D2926] font-semibold'
                    : 'text-[#6B635B] hover:text-[#2D2926] hover:bg-[#E2DACD]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className={`w-4 h-4 ${
                      isActive ? 'text-[#4C5948]' : 'text-[#7A726A]'
                    }`}
                  />
                  <span>{item.label}</span>
                </div>

                {item.badge !== undefined && (
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full font-semibold ${
                      isActive
                        ? 'bg-[#8C9A86] text-white'
                        : 'bg-[#D6CEB0]/60 text-[#5A524A]'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom section */}
      <div className="flex flex-col gap-2 pt-4 border-t border-[#DDD5C7]">
        {/* Mobile preview switcher helper */}
        <button
          id="btn-toggle-mobile-mode"
          onClick={onToggleMobilePreview}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium text-[#6B635B] hover:text-[#2D2926] hover:bg-[#E2DACD] transition-colors cursor-pointer"
          title="Switch between Desktop & Mobile UI"
        >
          {isMobilePreview ? (
            <>
              <Monitor className="w-4 h-4 text-[#8C9A86]" />
              <span>Switch to Desktop UI</span>
            </>
          ) : (
            <>
              <Smartphone className="w-4 h-4 text-[#8C9A86]" />
              <span>Mobile View Preview</span>
            </>
          )}
        </button>

        {/* Settings button */}
        <button
          id="btn-settings"
          onClick={onOpenSettings}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
            currentView === 'settings'
              ? 'bg-[#DDD5C7] text-[#2D2926] font-semibold'
              : 'text-[#6B635B] hover:text-[#2D2926] hover:bg-[#E2DACD]'
          }`}
        >
          <SettingsIcon className="w-4 h-4 text-[#7A726A]" />
          <span>Settings</span>
        </button>
      </div>
    </aside>
  );
};
