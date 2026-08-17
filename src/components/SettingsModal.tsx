import React, { useState } from 'react';
import { X, Moon, RotateCcw, Shield, Keyboard, Smartphone, Check, Sparkles } from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onResetData: () => void;
  isMobilePreview: boolean;
  onToggleMobilePreview: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  onResetData,
  isMobilePreview,
  onToggleMobilePreview,
}) => {
  const [accentColor, setAccentColor] = useState('violet');
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="w-full max-w-lg bg-[#F5F2ED] border border-[#DDD5C7] rounded-2xl shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#DDD5C7] bg-[#EBE5DC] flex items-center justify-between">
          <h2 className="text-base font-bold text-[#2D2926] font-serif">Settings & Preferences</h2>
          <button
            onClick={onClose}
            className="p-1.5 text-[#7A726A] hover:text-[#2D2926] hover:bg-[#DFD7C9] rounded-lg cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 flex flex-col gap-6 max-h-[80vh] overflow-y-auto">
          {/* Appearance Section */}
          <div className="flex flex-col gap-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#7A726A] font-serif">
              Appearance & Theme
            </h3>

            <div className="bg-[#FCFAF7] border border-[#DDD5C7] rounded-xl p-4 flex flex-col gap-4 shadow-xs">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Sparkles className="w-4 h-4 text-[#8C9A86]" />
                  <div className="flex flex-col">
                    <span className="text-xs font-semibold text-[#2D2926]">Theme Palette</span>
                    <span className="text-[11px] text-[#7A726A]">Natural Tones (Paper, Sand, Sage & Clay)</span>
                  </div>
                </div>
                <span className="text-[11px] font-bold text-[#63795E] bg-[#EBF2EA] px-2.5 py-1 rounded-lg border border-[#C8D9C5]">
                  Active
                </span>
              </div>

              {/* Viewport switch */}
              <div className="flex items-center justify-between pt-3 border-t border-[#EAE4DA]">
                <div className="flex items-center gap-3">
                  <Smartphone className="w-4 h-4 text-[#8C9A86]" />
                  <div className="flex flex-col">
                    <span className="text-xs font-semibold text-[#2D2926]">Mobile Viewport Mode</span>
                    <span className="text-[11px] text-[#7A726A]">Simulate mobile app container with bottom nav</span>
                  </div>
                </div>
                <button
                  onClick={onToggleMobilePreview}
                  className={`text-xs px-3 py-1 rounded-lg font-medium transition-colors cursor-pointer ${
                    isMobilePreview ? 'bg-[#8C9A86] text-white shadow-xs' : 'bg-[#EAE4DA] text-[#6B635B]'
                  }`}
                >
                  {isMobilePreview ? 'Enabled' : 'Disabled'}
                </button>
              </div>
            </div>
          </div>

          {/* Keyboard Shortcuts */}
          <div className="flex flex-col gap-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#7A726A] font-serif flex items-center gap-1.5">
              <Keyboard className="w-3.5 h-3.5 text-[#8C9A86]" />
              <span>Keyboard Shortcuts</span>
            </h3>

            <div className="bg-[#FCFAF7] border border-[#DDD5C7] rounded-xl p-3.5 flex flex-col gap-2 text-xs shadow-xs">
              <div className="flex items-center justify-between py-1">
                <span className="text-[#4A443F]">Open Command Palette / Search</span>
                <kbd className="bg-[#EBE5DC] text-[#4A443F] px-2 py-0.5 rounded border border-[#DDD5C7] font-mono text-[10px]">
                  Cmd + K / Ctrl + K
                </kbd>
              </div>
              <div className="flex items-center justify-between py-1 border-t border-[#EAE4DA]">
                <span className="text-[#4A443F]">Quick Save Note from Sidebar</span>
                <kbd className="bg-[#EBE5DC] text-[#4A443F] px-2 py-0.5 rounded border border-[#DDD5C7] font-mono text-[10px]">
                  Ctrl + Enter
                </kbd>
              </div>
            </div>
          </div>

          {/* Data Management */}
          <div className="flex flex-col gap-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#7A726A] font-serif">
              Storage & Data
            </h3>

            <div className="bg-[#FCFAF7] border border-[#DDD5C7] rounded-xl p-4 flex flex-col gap-3 shadow-xs">
              <div className="flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-xs font-semibold text-[#2D2926]">Local Persistence</span>
                  <span className="text-[11px] text-[#7A726A]">All tasks and notes are auto-saved in your browser</span>
                </div>
                <span className="text-[11px] text-[#63795E] flex items-center gap-1 font-medium">
                  <Check className="w-3 h-3" /> Saved
                </span>
              </div>

              <div className="pt-3 border-t border-[#EAE4DA]">
                {!showResetConfirm ? (
                  <button
                    onClick={() => setShowResetConfirm(true)}
                    className="text-xs text-[#C68B77] hover:text-[#A86450] flex items-center gap-1.5 font-medium transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset to Initial Sample Data</span>
                  </button>
                ) : (
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-[#4A443F]">Are you sure?</span>
                    <button
                      onClick={() => {
                        onResetData();
                        setShowResetConfirm(false);
                        onClose();
                      }}
                      className="bg-[#C68B77] hover:bg-[#A86450] text-white text-xs px-3 py-1 rounded-lg font-semibold cursor-pointer shadow-xs"
                    >
                      Yes, Reset
                    </button>
                    <button
                      onClick={() => setShowResetConfirm(false)}
                      className="text-xs text-[#7A726A] hover:text-[#2D2926] px-2 py-1 cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-[#DDD5C7] bg-[#EBE5DC] flex justify-end">
          <button
            onClick={onClose}
            className="bg-[#8C9A86] hover:bg-[#788772] text-white text-xs font-bold px-5 py-2 rounded-xl cursor-pointer shadow-xs transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
