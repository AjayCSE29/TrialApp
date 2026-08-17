import React, { useState, useEffect } from 'react';
import {
  Search,
  SlidersHorizontal,
  Bold,
  Italic,
  Underline,
  List,
  ListOrdered,
  MoreHorizontal,
  Share2,
  Check,
  Plus,
  Trash2,
  Star,
  Copy,
  Download,
  Pin,
  Heading1,
  Heading2,
  Code,
  Quote,
} from 'lucide-react';
import { Note } from '../types';

interface NotesViewProps {
  notes: Note[];
  selectedNoteId: string | null;
  onSelectNote: (id: string) => void;
  onUpdateNote: (note: Note) => void;
  onCreateNote: () => void;
  onDeleteNote: (id: string) => void;
  onOpenShareModal: (note: Note) => void;
}

export const NotesView: React.FC<NotesViewProps> = ({
  notes,
  selectedNoteId,
  onSelectNote,
  onUpdateNote,
  onCreateNote,
  onDeleteNote,
  onOpenShareModal,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [saveStatus, setSaveStatus] = useState('Saved just now');
  const [showMoreMenu, setShowMoreMenu] = useState(false);
  const [copiedNotification, setCopiedNotification] = useState(false);

  // Active note
  const currentNote = notes.find((n) => n.id === selectedNoteId) || notes[0];

  // Local state for instant typing responsiveness
  const [title, setTitle] = useState(currentNote?.title || '');
  const [content, setContent] = useState(currentNote?.content || '');

  useEffect(() => {
    if (currentNote) {
      setTitle(currentNote.title);
      setContent(currentNote.content);
    }
  }, [currentNote?.id]);

  const handleTitleChange = (newTitle: string) => {
    setTitle(newTitle);
    setSaveStatus('Saving...');
    if (currentNote) {
      const updated = {
        ...currentNote,
        title: newTitle,
        updatedAt: 'Just now',
      };
      onUpdateNote(updated);
      setTimeout(() => setSaveStatus('Saved just now'), 600);
    }
  };

  const handleContentChange = (newContent: string) => {
    setContent(newContent);
    setSaveStatus('Saving...');
    if (currentNote) {
      const updated = {
        ...currentNote,
        content: newContent,
        updatedAt: 'Just now',
      };
      onUpdateNote(updated);
      setTimeout(() => setSaveStatus('Saved just now'), 600);
    }
  };

  const insertFormatting = (prefix: string, suffix: string = '') => {
    const textarea = document.getElementById('note-body-textarea') as HTMLTextAreaElement;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = content.substring(start, end);
    const replacement = prefix + (selectedText || 'text') + suffix;

    const newContent = content.substring(0, start) + replacement + content.substring(end);
    handleContentChange(newContent);

    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start + prefix.length, end + prefix.length);
    }, 50);
  };

  const handleCopyMarkdown = () => {
    if (!currentNote) return;
    const fullText = `# ${title}\n\n${content}`;
    navigator.clipboard.writeText(fullText);
    setCopiedNotification(true);
    setTimeout(() => setCopiedNotification(false), 2000);
    setShowMoreMenu(false);
  };

  const handleDownloadTxt = () => {
    if (!currentNote) return;
    const element = document.createElement('a');
    const file = new Blob([`# ${title}\n\n${content}`], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `${title.toLowerCase().replace(/\s+/g, '_') || 'note'}.md`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    setShowMoreMenu(false);
  };

  const categories = ['All', ...Array.from(new Set(notes.map((n) => n.category).filter(Boolean)))];

  const filteredNotes = notes.filter((n) => {
    const matchesSearch =
      n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      n.content.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat = selectedCategory === 'All' || n.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  return (
    <div id="notes-view" className="flex-1 flex h-full bg-[#F5F2ED] overflow-hidden">
      {/* Middle Column: Notes List */}
      <div className="w-80 md:w-96 flex-shrink-0 border-r border-[#DDD5C7] bg-[#EBE5DC] flex flex-col justify-between p-4 h-full select-none">
        <div className="flex flex-col gap-3.5 overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold tracking-tight text-[#2D2926] font-serif">Notes</h2>
            <div className="flex items-center gap-1">
              <button
                id="btn-new-note-header"
                onClick={onCreateNote}
                className="p-1.5 text-[#8C9A86] hover:text-[#51604F] hover:bg-[#DFD7C9] rounded-lg transition-colors cursor-pointer"
                title="Create Note"
              >
                <Plus className="w-4 h-4 stroke-[2.5]" />
              </button>
              <button
                id="btn-filter-notes"
                className="p-1.5 text-[#7A726A] hover:text-[#2D2926] hover:bg-[#DFD7C9] rounded-lg transition-colors cursor-pointer"
                title="Filter Notes"
              >
                <SlidersHorizontal className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Search input */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-[#7A726A] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              id="notes-search-input"
              type="text"
              placeholder="Search notes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#FCFAF7] border border-[#DDD5C7] rounded-xl pl-9 pr-3 py-1.5 text-xs text-[#2D2926] placeholder-[#A39C93] focus:outline-none focus:border-[#8C9A86] transition-colors"
            />
          </div>

          {/* Category tabs */}
          {categories.length > 2 && (
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat as string)}
                  className={`text-[11px] px-2.5 py-0.5 rounded-lg font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    selectedCategory === cat
                      ? 'bg-[#8C9A86] text-white shadow-xs'
                      : 'bg-[#EAE4DA] text-[#6B635B] hover:text-[#2D2926]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}

          {/* Notes Cards List */}
          <div className="flex flex-col gap-2 overflow-y-auto max-h-[calc(100vh-210px)] pr-1">
            {filteredNotes.length === 0 ? (
              <div className="text-center py-12 text-xs text-[#7A726A]">
                No notes found matching your search.
              </div>
            ) : (
              filteredNotes.map((note) => {
                const isActive = currentNote?.id === note.id;
                const snippet = note.content.split('\n').filter(Boolean)[0] || 'No additional text';

                return (
                  <div
                    key={note.id}
                    id={`note-item-${note.id}`}
                    onClick={() => onSelectNote(note.id)}
                    className={`group rounded-xl p-3.5 transition-all cursor-pointer flex flex-col gap-1.5 border shadow-xs ${
                      isActive
                        ? 'bg-[#FCFAF7] border-[#8C9A86] ring-1 ring-[#8C9A86]/40'
                        : 'bg-[#FCFAF7]/70 hover:bg-[#FCFAF7] border-[#E5DFD5] hover:border-[#D0C8BC]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 flex-1 min-w-0">
                        {note.pinned && <Pin className="w-3 h-3 text-[#8C9A86] flex-shrink-0" />}
                        <h3
                          className={`text-xs font-semibold truncate ${
                            isActive ? 'text-[#2D2926]' : 'text-[#4A443F] group-hover:text-[#2D2926]'
                          }`}
                        >
                          {note.title || 'Untitled Note'}
                        </h3>
                      </div>
                      {note.isFavorite && <Star className="w-3 h-3 fill-[#C68B77] text-[#C68B77] flex-shrink-0" />}
                    </div>

                    <p className="text-[11px] text-[#7A726A] line-clamp-2 leading-relaxed font-normal">
                      {snippet}
                    </p>

                    <div className="flex items-center justify-between text-[10px] text-[#A39C93] font-medium mt-1">
                      <span>{note.updatedAt}</span>
                      {note.category && (
                        <span className="bg-[#EAE4DA] text-[#6B635B] px-1.5 py-0.5 rounded text-[9px]">
                          {note.category}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Bottom add note button */}
        <button
          id="btn-notes-list-new"
          onClick={onCreateNote}
          className="w-full bg-[#FCFAF7] hover:bg-[#FFFFFF] border border-[#DDD5C7] hover:border-[#8C9A86] text-[#2D2926] font-medium text-xs py-2.5 px-3 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs"
        >
          <Plus className="w-3.5 h-3.5 text-[#8C9A86]" />
          <span>New Note</span>
        </button>
      </div>

      {/* Right Column: Note Editor & Viewer */}
      <div className="flex-1 flex flex-col h-full bg-[#F5F2ED] overflow-hidden">
        {currentNote ? (
          <>
            {/* Top Editor Toolbar */}
            <div className="h-14 border-b border-[#DDD5C7] bg-[#EBE5DC] px-6 flex items-center justify-between gap-4 select-none">
              <div className="flex items-center gap-2">
                {/* Text style group: B, I, U */}
                <div className="flex items-center bg-[#FCFAF7] border border-[#DDD5C7] rounded-xl p-0.5 shadow-xs">
                  <button
                    onClick={() => insertFormatting('**', '**')}
                    className="p-1.5 text-[#4A443F] hover:text-[#2D2926] hover:bg-[#EAE4DA] rounded-lg transition-colors cursor-pointer font-bold text-xs w-7 h-7 flex items-center justify-center"
                    title="Bold"
                  >
                    <Bold className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => insertFormatting('*', '*')}
                    className="p-1.5 text-[#4A443F] hover:text-[#2D2926] hover:bg-[#EAE4DA] rounded-lg transition-colors cursor-pointer italic text-xs w-7 h-7 flex items-center justify-center"
                    title="Italic"
                  >
                    <Italic className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => insertFormatting('<u>', '</u>')}
                    className="p-1.5 text-[#4A443F] hover:text-[#2D2926] hover:bg-[#EAE4DA] rounded-lg transition-colors cursor-pointer underline text-xs w-7 h-7 flex items-center justify-center"
                    title="Underline"
                  >
                    <Underline className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="w-[1px] h-5 bg-[#DDD5C7] mx-1 hidden sm:block" />

                {/* Lists group */}
                <div className="flex items-center bg-[#FCFAF7] border border-[#DDD5C7] rounded-xl p-0.5 shadow-xs">
                  <button
                    onClick={() => insertFormatting('\n• ')}
                    className="p-1.5 text-[#4A443F] hover:text-[#2D2926] hover:bg-[#EAE4DA] rounded-lg transition-colors cursor-pointer w-7 h-7 flex items-center justify-center"
                    title="Bullet List"
                  >
                    <List className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => insertFormatting('\n1. ')}
                    className="p-1.5 text-[#4A443F] hover:text-[#2D2926] hover:bg-[#EAE4DA] rounded-lg transition-colors cursor-pointer w-7 h-7 flex items-center justify-center"
                    title="Numbered List"
                  >
                    <ListOrdered className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="w-[1px] h-5 bg-[#DDD5C7] mx-1 hidden md:block" />

                {/* Additional Formatting */}
                <div className="hidden md:flex items-center bg-[#FCFAF7] border border-[#DDD5C7] rounded-xl p-0.5 shadow-xs">
                  <button
                    onClick={() => insertFormatting('\n# ')}
                    className="p-1.5 text-[#4A443F] hover:text-[#2D2926] hover:bg-[#EAE4DA] rounded-lg transition-colors cursor-pointer w-7 h-7 flex items-center justify-center"
                    title="Heading 1"
                  >
                    <Heading1 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => insertFormatting('\n## ')}
                    className="p-1.5 text-[#4A443F] hover:text-[#2D2926] hover:bg-[#EAE4DA] rounded-lg transition-colors cursor-pointer w-7 h-7 flex items-center justify-center"
                    title="Heading 2"
                  >
                    <Heading2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => insertFormatting('`', '`')}
                    className="p-1.5 text-[#4A443F] hover:text-[#2D2926] hover:bg-[#EAE4DA] rounded-lg transition-colors cursor-pointer w-7 h-7 flex items-center justify-center"
                    title="Code"
                  >
                    <Code className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => insertFormatting('\n> ')}
                    className="p-1.5 text-[#4A443F] hover:text-[#2D2926] hover:bg-[#EAE4DA] rounded-lg transition-colors cursor-pointer w-7 h-7 flex items-center justify-center"
                    title="Quote"
                  >
                    <Quote className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* More options menu */}
                <div className="relative">
                  <button
                    id="btn-note-more-options"
                    onClick={() => setShowMoreMenu(!showMoreMenu)}
                    className="p-1.5 text-[#7A726A] hover:text-[#2D2926] hover:bg-[#E0D8CB] rounded-lg transition-colors cursor-pointer w-7 h-7 flex items-center justify-center"
                    title="More actions"
                  >
                    <MoreHorizontal className="w-4 h-4" />
                  </button>

                  {showMoreMenu && (
                    <div className="absolute left-0 mt-2 w-48 bg-[#FCFAF7] border border-[#DDD5C7] rounded-xl shadow-xl z-20 py-1">
                      <button
                        onClick={handleCopyMarkdown}
                        className="w-full flex items-center gap-2 px-3 py-2 text-xs text-[#2D2926] hover:bg-[#F0EBE3] cursor-pointer"
                      >
                        <Copy className="w-3.5 h-3.5 text-[#8C9A86]" />
                        <span>Copy Markdown</span>
                      </button>
                      <button
                        onClick={handleDownloadTxt}
                        className="w-full flex items-center gap-2 px-3 py-2 text-xs text-[#2D2926] hover:bg-[#F0EBE3] cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5 text-[#6B8594]" />
                        <span>Export as Markdown</span>
                      </button>
                      <button
                        onClick={() => {
                          const updated = { ...currentNote, isFavorite: !currentNote.isFavorite };
                          onUpdateNote(updated);
                          setShowMoreMenu(false);
                        }}
                        className="w-full flex items-center gap-2 px-3 py-2 text-xs text-[#2D2926] hover:bg-[#F0EBE3] cursor-pointer"
                      >
                        <Star className={`w-3.5 h-3.5 ${currentNote.isFavorite ? 'fill-[#C68B77] text-[#C68B77]' : 'text-[#C68B77]'}`} />
                        <span>{currentNote.isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}</span>
                      </button>
                      <div className="border-t border-[#DDD5C7] my-1" />
                      <button
                        onClick={() => {
                          onDeleteNote(currentNote.id);
                          setShowMoreMenu(false);
                        }}
                        className="w-full flex items-center gap-2 px-3 py-2 text-xs text-[#B85C4F] hover:bg-[#FBF0EE] cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete Note</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Right side: Save indicator & Share button */}
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 text-xs text-[#7A726A]">
                  <span className="w-2 h-2 rounded-full bg-[#8C9A86] animate-pulse" />
                  <span>{saveStatus}</span>
                </div>

                <button
                  id="btn-share-note"
                  onClick={() => onOpenShareModal(currentNote)}
                  className="bg-[#8C9A86] hover:bg-[#788772] active:scale-[0.98] text-white font-medium text-xs px-4 py-1.5 rounded-xl flex items-center gap-1.5 transition-all shadow-xs cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Share</span>
                </button>
              </div>
            </div>

            {/* Notification alert */}
            {copiedNotification && (
              <div className="bg-[#EAF0E8] border border-[#8C9A86]/40 text-[#4C5948] text-xs px-4 py-1.5 flex items-center justify-center gap-2">
                <Check className="w-3.5 h-3.5" />
                <span>Note copied to clipboard!</span>
              </div>
            )}

            {/* Note Canvas */}
            <div className="flex-1 overflow-y-auto p-8 max-w-3xl mx-auto w-full flex flex-col gap-6">
              {/* Note Title */}
              <input
                id="note-title-input"
                type="text"
                value={title}
                onChange={(e) => handleTitleChange(e.target.value)}
                placeholder="Note Title..."
                className="w-full bg-transparent text-3xl md:text-4xl font-bold tracking-tight text-[#2D2926] font-serif focus:outline-none placeholder-[#A39C93]"
              />

              {/* Note Body Textarea */}
              <textarea
                id="note-body-textarea"
                value={content}
                onChange={(e) => handleContentChange(e.target.value)}
                placeholder="Start writing or typing thoughts here..."
                className="w-full flex-1 bg-transparent text-sm md:text-base text-[#4A443F] placeholder-[#A39C93] resize-none focus:outline-none leading-relaxed min-h-[500px]"
              />
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center gap-3">
            <h3 className="text-base font-semibold text-[#2D2926]">No Note Selected</h3>
            <p className="text-xs text-[#7A726A]">Select a note from the list or create a new one.</p>
            <button
              onClick={onCreateNote}
              className="bg-[#8C9A86] hover:bg-[#788772] text-white text-xs px-4 py-2 rounded-xl mt-2 font-medium"
            >
              Create Note
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
