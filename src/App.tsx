import React, { useState, useEffect } from 'react';
import { initialTasks, initialNotes } from './data/initialData';
import { Task, Note, ViewType } from './types';
import { Sidebar } from './components/Sidebar';
import { TodayView } from './components/TodayView';
import { UpcomingView } from './components/UpcomingView';
import { NotesView } from './components/NotesView';
import { AllTasksView } from './components/AllTasksView';
import { FavoritesView } from './components/FavoritesView';
import { QuickNotesSidebar } from './components/QuickNotesSidebar';
import { MobileView } from './components/MobileView';
import { NewEntryModal } from './components/NewEntryModal';
import { TaskDetailModal } from './components/TaskDetailModal';
import { ShareNoteModal } from './components/ShareNoteModal';
import { CommandPalette } from './components/CommandPalette';
import { SettingsModal } from './components/SettingsModal';

const TASKS_STORAGE_KEY = 'focus_app_tasks_v1';
const NOTES_STORAGE_KEY = 'focus_app_notes_v1';

export default function App() {
  // Load tasks
  const [tasks, setTasks] = useState<Task[]>(() => {
    try {
      const saved = localStorage.getItem(TASKS_STORAGE_KEY);
      return saved ? JSON.parse(saved) : initialTasks;
    } catch {
      return initialTasks;
    }
  });

  // Load notes
  const [notes, setNotes] = useState<Note[]>(() => {
    try {
      const saved = localStorage.getItem(NOTES_STORAGE_KEY);
      return saved ? JSON.parse(saved) : initialNotes;
    } catch {
      return initialNotes;
    }
  });

  const [currentView, setCurrentView] = useState<ViewType>('today');
  const [selectedNoteId, setSelectedNoteId] = useState<string | null>(notes[0]?.id || null);

  // Modals state
  const [isNewEntryOpen, setIsNewEntryOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [sharingNote, setSharingNote] = useState<Note | null>(null);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Mobile viewport toggle
  const [isMobilePreview, setIsMobilePreview] = useState(false);

  // Auto-save to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks));
    } catch (e) {
      console.error('Failed to save tasks', e);
    }
  }, [tasks]);

  useEffect(() => {
    try {
      localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notes));
    } catch (e) {
      console.error('Failed to save notes', e);
    }
  }, [notes]);

  // Global keyboard shortcuts (Cmd+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setIsCommandPaletteOpen(false);
        setIsNewEntryOpen(false);
        setEditingTask(null);
        setSharingNote(null);
        setIsSettingsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Task actions
  const handleToggleTask = (taskId: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, completed: !t.completed } : t))
    );
  };

  const handleAddTask = (newTaskData: Partial<Task>) => {
    const newTask: Task = {
      id: `task-${Date.now()}`,
      title: newTaskData.title || 'Untitled Task',
      description: newTaskData.description,
      date: newTaskData.date || 'today',
      dateLabel: newTaskData.dateLabel || (newTaskData.date === 'today' ? 'Today' : newTaskData.date),
      time: newTaskData.time || 'Anytime',
      priority: newTaskData.priority || 'med',
      completed: false,
      isOverdue: false,
      tags: newTaskData.tags || ['Work'],
      createdAt: new Date().toISOString(),
      ...newTaskData,
    };
    setTasks((prev) => [newTask, ...prev]);
  };

  const handleUpdateTask = (updatedTask: Task) => {
    setTasks((prev) => prev.map((t) => (t.id === updatedTask.id ? updatedTask : t)));
  };

  const handleDeleteTask = (taskId: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== taskId));
  };

  // Note actions
  const handleCreateNote = (
    title: string = 'Untitled Note',
    content: string = '',
    category: string = 'General'
  ) => {
    const newNote: Note = {
      id: `note-${Date.now()}`,
      title: title.trim() || 'Untitled Note',
      content: content || 'Start drafting ideas...',
      category,
      updatedAt: 'Just now',
      isFavorite: false,
    };
    setNotes((prev) => [newNote, ...prev]);
    setSelectedNoteId(newNote.id);
    setCurrentView('notes');
  };

  const handleUpdateNote = (updatedNote: Note) => {
    setNotes((prev) => prev.map((n) => (n.id === updatedNote.id ? updatedNote : n)));
  };

  const handleDeleteNote = (noteId: string) => {
    setNotes((prev) => {
      const remaining = prev.filter((n) => n.id !== noteId);
      if (selectedNoteId === noteId) {
        setSelectedNoteId(remaining[0]?.id || null);
      }
      return remaining;
    });
  };

  const handleQuickSaveNote = (thought: string) => {
    const lines = thought.split('\n').filter(Boolean);
    const title = lines[0]?.slice(0, 40) || 'Quick Thought';
    handleCreateNote(title, thought, 'Quick Jot');
  };

  const handleResetData = () => {
    setTasks(initialTasks);
    setNotes(initialNotes);
    setSelectedNoteId(initialNotes[0]?.id || null);
    localStorage.removeItem(TASKS_STORAGE_KEY);
    localStorage.removeItem(NOTES_STORAGE_KEY);
  };

  const todayCount = tasks.filter((t) => (t.date === 'today' || t.dateLabel === 'Today') && !t.completed).length;

  return (
    <div className="flex h-screen w-screen bg-[#F5F2ED] text-[#2D2926] overflow-hidden select-none font-sans">
      {isMobilePreview ? (
        // Render mobile layout simulator
        <div className="flex-1 flex items-center justify-center p-4 bg-[#EBE5DC] overflow-y-auto">
          <MobileView
            tasks={tasks}
            notes={notes}
            currentView={currentView}
            onSelectView={setCurrentView}
            onToggleTask={handleToggleTask}
            onOpenNewEntry={() => setIsNewEntryOpen(true)}
            onOpenTaskDetail={setEditingTask}
            onSelectNote={(noteId) => {
              setSelectedNoteId(noteId);
              setCurrentView('notes');
            }}
            onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
            onOpenSettings={() => setIsSettingsOpen(true)}
          />
        </div>
      ) : (
        // Desktop Layout: 3 Columns or Main + Nav
        <div className="flex-1 flex w-full h-full overflow-hidden">
          {/* Left Navigation Sidebar */}
          <Sidebar
            currentView={currentView}
            onSelectView={setCurrentView}
            onOpenNewEntry={() => setIsNewEntryOpen(true)}
            onOpenSettings={() => setIsSettingsOpen(true)}
            todayCount={todayCount}
            isMobilePreview={isMobilePreview}
            onToggleMobilePreview={() => setIsMobilePreview(!isMobilePreview)}
          />

          {/* Middle Main Content Area */}
          <main className="flex-1 flex h-full overflow-hidden bg-[#F5F2ED]">
            {currentView === 'today' && (
              <TodayView
                tasks={tasks}
                onToggleTask={handleToggleTask}
                onAddTask={handleAddTask}
                onDeleteTask={handleDeleteTask}
                onOpenTaskDetail={setEditingTask}
                onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
              />
            )}

            {currentView === 'upcoming' && (
              <UpcomingView
                tasks={tasks}
                onToggleTask={handleToggleTask}
                onAddTask={handleAddTask}
                onOpenTaskDetail={setEditingTask}
                onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
              />
            )}

            {currentView === 'notes' && (
              <NotesView
                notes={notes}
                selectedNoteId={selectedNoteId}
                onSelectNote={setSelectedNoteId}
                onUpdateNote={handleUpdateNote}
                onCreateNote={() => handleCreateNote('New Note', '', 'General')}
                onDeleteNote={handleDeleteNote}
                onOpenShareModal={setSharingNote}
              />
            )}

            {currentView === 'all-tasks' && (
              <AllTasksView
                tasks={tasks}
                onToggleTask={handleToggleTask}
                onOpenTaskDetail={setEditingTask}
                onDeleteTask={handleDeleteTask}
                onOpenNewEntry={() => setIsNewEntryOpen(true)}
              />
            )}

            {currentView === 'favorites' && (
              <FavoritesView
                tasks={tasks}
                notes={notes}
                onToggleTask={handleToggleTask}
                onOpenTaskDetail={setEditingTask}
                onSelectNote={(noteId) => {
                  setSelectedNoteId(noteId);
                  setCurrentView('notes');
                }}
                onSelectView={setCurrentView}
              />
            )}
          </main>

          {/* Right Quick Notes Sidebar (shown in Today & Upcoming views, matching Screenshots 2 & 3) */}
          {(currentView === 'today' || currentView === 'upcoming') && (
            <QuickNotesSidebar
              notes={notes}
              onSelectNote={(noteId) => {
                setSelectedNoteId(noteId);
                setCurrentView('notes');
              }}
              onNewNote={() => {
                handleCreateNote('New Note', '', 'General');
                setCurrentView('notes');
              }}
              onQuickSaveNote={handleQuickSaveNote}
            />
          )}
        </div>
      )}

      {/* Modals & Dialogs */}
      <NewEntryModal
        isOpen={isNewEntryOpen}
        onClose={() => setIsNewEntryOpen(false)}
        onAddTask={handleAddTask}
        onCreateNote={(title, content, category) => {
          handleCreateNote(title, content, category);
          setCurrentView('notes');
        }}
      />

      <TaskDetailModal
        task={editingTask}
        isOpen={!!editingTask}
        onClose={() => setEditingTask(null)}
        onUpdateTask={handleUpdateTask}
        onDeleteTask={handleDeleteTask}
      />

      <ShareNoteModal
        note={sharingNote}
        isOpen={!!sharingNote}
        onClose={() => setSharingNote(null)}
      />

      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        tasks={tasks}
        notes={notes}
        onSelectView={setCurrentView}
        onSelectNote={(noteId) => {
          setSelectedNoteId(noteId);
          setCurrentView('notes');
        }}
        onOpenTaskDetail={setEditingTask}
        onOpenNewEntry={() => setIsNewEntryOpen(true)}
      />

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        onResetData={handleResetData}
        isMobilePreview={isMobilePreview}
        onToggleMobilePreview={() => setIsMobilePreview(!isMobilePreview)}
      />
    </div>
  );
}
