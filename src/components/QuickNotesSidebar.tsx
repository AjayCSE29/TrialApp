import React, { useState } from 'react';
import { Search, Plus, MoreHorizontal, FileText, ChevronRight } from 'lucide-react';
import { Note } from '../types';

interface QuickNotesSidebarProps {
  notes: Note[];
  onSelectNote: (noteId: string) => void;
  onNewNote: () => void;
  onQuickSaveNote: (content: string) => void;
}

export const QuickNotesSidebar: React.FC<QuickNotesSidebarProps> = ({
  notes,
  onSelectNote,
  onNewNote,
  onQuickSaveNote,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [quickThought, setQuickThought] = useState('');

  const filteredNotes = notes.filter((n) =>
    n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    n.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleQuickSubmit = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey) && quickThought.trim()) {
      onQuickSaveNote(quickThought);
      setQuickThought('');
    }
  };

  return (
    <aside
      id="quick-notes-sidebar"
      className="w-80 flex-shrink-0 bg-[#EBE5DC] border-l border-[#DDD5C7] flex flex-col justify-between p-4 h-full select-none"
    >
      <div className="flex flex-col gap-4 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-[#8C9A86]" />
            <h2 className="text-base font-bold text-[#2D2926] font-serif">Quick Notes</h2>
          </div>
          <button
            id="btn-quick-notes-options"
            className="text-[#7A726A] hover:text-[#2D2926] p-1 rounded-lg hover:bg-[#E0D8CB] transition-colors cursor-pointer"
            title="Options"
          >
            <MoreHorizontal className="w-4 h-4" />
          </button>
        </div>

        {/* Search input */}
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-[#7A726A] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            id="quick-notes-search"
            type="text"
            placeholder="Search notes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#FCFAF7] border border-[#DDD5C7] rounded-xl pl-9 pr-3 py-1.5 text-xs text-[#2D2926] placeholder-[#A39C93] focus:outline-none focus:border-[#8C9A86] transition-colors"
          />
        </div>

        {/* Quick thought jotting box */}
        <div className="flex flex-col bg-[#FCFAF7] border border-[#DDD5C7] rounded-xl p-3 focus-within:border-[#8C9A86] transition-colors shadow-xs">
          <textarea
            id="quick-thought-input"
            rows={3}
            value={quickThought}
            onChange={(e) => setQuickThought(e.target.value)}
            onKeyDown={handleQuickSubmit}
            placeholder="Jot down quick thoughts here..."
            className="w-full bg-transparent text-xs text-[#2D2926] placeholder-[#A39C93] resize-none focus:outline-none leading-relaxed"
          />
          {quickThought.trim() && (
            <div className="flex justify-end pt-2 border-t border-[#EAE4DA] mt-1">
              <button
                id="btn-save-quick-thought"
                onClick={() => {
                  if (quickThought.trim()) {
                    onQuickSaveNote(quickThought);
                    setQuickThought('');
                  }
                }}
                className="text-[11px] bg-[#8C9A86] hover:bg-[#788772] text-white px-2.5 py-1 rounded-lg font-medium transition-colors cursor-pointer"
              >
                Save Note (Ctrl+Enter)
              </button>
            </div>
          )}
        </div>

        {/* Notes preview list */}
        <div className="flex flex-col gap-2.5 overflow-y-auto max-h-[calc(100vh-320px)] pr-1">
          {filteredNotes.length === 0 ? (
            <div className="text-center py-6 text-xs text-[#7A726A]">
              No notes found.
            </div>
          ) : (
            filteredNotes.map((note) => {
              // Extract snippet
              const lines = note.content.split('\n').filter(Boolean);
              const previewText = lines[0] || 'No content';

              return (
                <div
                  key={note.id}
                  id={`quick-note-card-${note.id}`}
                  onClick={() => onSelectNote(note.id)}
                  className="group bg-[#FCFAF7] hover:bg-[#FFFFFF] border border-[#E5DFD5] hover:border-[#D0C8BC] rounded-xl p-3 transition-all cursor-pointer flex flex-col gap-1.5 shadow-xs"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-semibold text-[#2D2926] group-hover:text-[#51604F] transition-colors line-clamp-1">
                      {note.title}
                    </h3>
                    <ChevronRight className="w-3.5 h-3.5 text-[#7A726A] opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>

                  <p className="text-[11px] text-[#7A726A] line-clamp-2 leading-relaxed font-normal">
                    {previewText}
                  </p>

                  <span className="text-[10px] text-[#A39C93] font-medium mt-1">
                    {note.updatedAt}
                  </span>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Bottom New Note button */}
      <button
        id="btn-quick-new-note"
        onClick={onNewNote}
        className="w-full mt-4 bg-[#FCFAF7] hover:bg-[#FFFFFF] border border-[#DDD5C7] hover:border-[#8C9A86] text-[#2D2926] font-medium text-xs py-2.5 px-3 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs"
      >
        <Plus className="w-3.5 h-3.5 text-[#8C9A86]" />
        <span>New Note</span>
      </button>
    </aside>
  );
};
