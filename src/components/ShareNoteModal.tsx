import React, { useState } from 'react';
import { X, Copy, Check, Share2, Globe, Lock, Download, Printer } from 'lucide-react';
import { Note } from '../types';

interface ShareNoteModalProps {
  note: Note | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ShareNoteModal: React.FC<ShareNoteModalProps> = ({
  note,
  isOpen,
  onClose,
}) => {
  const [copied, setCopied] = useState(false);
  const [isPublic, setIsPublic] = useState(false);

  if (!isOpen || !note) return null;

  const shareUrl = `${window.location.origin}/notes/${note.id}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="w-full max-w-md bg-[#F5F2ED] border border-[#DDD5C7] rounded-2xl shadow-xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#DDD5C7] bg-[#EBE5DC] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Share2 className="w-4 h-4 text-[#8C9A86]" />
            <span className="text-sm font-bold text-[#2D2926] font-serif">Share Note</span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-[#7A726A] hover:text-[#2D2926] hover:bg-[#DFD7C9] rounded-lg cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 flex flex-col gap-5">
          <div>
            <h3 className="text-base font-bold text-[#2D2926] font-serif leading-snug">{note.title}</h3>
            <p className="text-xs text-[#7A726A] mt-1 line-clamp-2">{note.content.split('\n')[0]}</p>
          </div>

          {/* Public link toggle */}
          <div className="flex items-center justify-between p-3.5 bg-[#FCFAF7] border border-[#DDD5C7] rounded-xl shadow-xs">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-[#EAE4DA] text-[#8C9A86]">
                {isPublic ? <Globe className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-semibold text-[#2D2926]">
                  {isPublic ? 'Public Web Link' : 'Restricted Access'}
                </span>
                <span className="text-[11px] text-[#7A726A]">
                  {isPublic ? 'Anyone with the link can view' : 'Only you can view this note'}
                </span>
              </div>
            </div>
            <button
              onClick={() => setIsPublic(!isPublic)}
              className={`text-xs px-3 py-1 rounded-lg font-medium transition-colors cursor-pointer ${
                isPublic ? 'bg-[#8C9A86] text-white shadow-xs' : 'bg-[#EAE4DA] text-[#6B635B]'
              }`}
            >
              {isPublic ? 'Enabled' : 'Enable'}
            </button>
          </div>

          {/* Share link input */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-[#4A443F]">Share Link</label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                readOnly
                value={shareUrl}
                className="flex-1 bg-[#FCFAF7] border border-[#DDD5C7] rounded-xl px-3 py-2 text-xs text-[#2D2926] focus:outline-none"
              />
              <button
                onClick={handleCopyLink}
                className="bg-[#8C9A86] hover:bg-[#788772] text-white px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center gap-2 pt-2">
            <button
              onClick={handlePrint}
              className="flex-1 bg-[#FCFAF7] hover:bg-[#FFFFFF] border border-[#DDD5C7] text-[#2D2926] text-xs font-medium py-2.5 rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-xs"
            >
              <Printer className="w-3.5 h-3.5 text-[#7A726A]" />
              <span>Print / PDF</span>
            </button>
            <button
              onClick={() => {
                const element = document.createElement('a');
                const file = new Blob([`# ${note.title}\n\n${note.content}`], { type: 'text/markdown' });
                element.href = URL.createObjectURL(file);
                element.download = `${note.title.toLowerCase().replace(/\s+/g, '_') || 'note'}.md`;
                element.click();
              }}
              className="flex-1 bg-[#FCFAF7] hover:bg-[#FFFFFF] border border-[#DDD5C7] text-[#2D2926] text-xs font-medium py-2.5 rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-xs"
            >
              <Download className="w-3.5 h-3.5 text-[#7A726A]" />
              <span>Export .md</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
