import React, { useState } from 'react';
import { BookOpen, FileText, Plus, Star, StickyNote, Trash2, X } from 'lucide-react';
import type { FavoriteItem, StudyToolsState } from '../services/studyToolsService';
import { useLanguage } from '../context/LanguageContext';

interface StudyNotebookModalProps {
  open: boolean;
  onClose: () => void;
  studyTools: StudyToolsState;
  onRemoveFavorite: (item: FavoriteItem) => void;
  onSaveNote: (note: {
    kind: 'lesson' | 'exam' | 'general';
    targetId: string;
    title: string;
    content: string;
  }) => void;
  onDeleteNote: (noteId: string) => void;
  onJumpToLesson: (lessonId: string) => void;
  onJumpToExam: (examId: string) => void;
}

export const StudyNotebookModal: React.FC<StudyNotebookModalProps> = ({
  open,
  onClose,
  studyTools,
  onRemoveFavorite,
  onSaveNote,
  onDeleteNote,
  onJumpToLesson,
  onJumpToExam,
}) => {
  const { lang, t } = useLanguage();
  const [tab, setTab] = useState<'favorites' | 'notes'>('favorites');
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');

  if (!open) return null;

  const favorites = Object.values(studyTools.favorites).sort((a, b) =>
    b.addedAt.localeCompare(a.addedAt)
  );
  const notes = Object.values(studyTools.notes).sort((a, b) =>
    b.updatedAt.localeCompare(a.updatedAt)
  );

  const handleCreateGeneralNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newContent.trim()) return;
    const title = newTitle.trim() || (lang === 'en' ? 'Quick study note' : 'Nota rápida de estudio');
    onSaveNote({
      kind: 'general',
      targetId: String(Date.now()),
      title,
      content: newContent,
    });
    setNewTitle('');
    setNewContent('');
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-label={t('notebook.title')}
    >
      <div className="w-full max-w-2xl max-h-[85vh] flex flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800">
          <div>
            <h2 className="text-lg font-black text-slate-900 dark:text-white">
              {t('notebook.title')}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {t('notebook.subtitle')}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('common.close')}
            className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-slate-200 dark:border-slate-800 px-6 gap-6">
          <button
            type="button"
            onClick={() => setTab('favorites')}
            className={`py-3 text-sm font-bold border-b-2 transition-colors inline-flex items-center gap-2 cursor-pointer ${
              tab === 'favorites'
                ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <Star className="w-4 h-4" />
            {t('notebook.tabFavorites', { count: favorites.length })}
          </button>
          <button
            type="button"
            onClick={() => setTab('notes')}
            className={`py-3 text-sm font-bold border-b-2 transition-colors inline-flex items-center gap-2 cursor-pointer ${
              tab === 'notes'
                ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <StickyNote className="w-4 h-4" />
            {t('notebook.tabNotes', { count: notes.length })}
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {tab === 'favorites' ? (
            favorites.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 p-8 text-center">
                <Star className="w-8 h-8 text-slate-300 dark:text-slate-600 mx-auto mb-2" />
                <p className="text-sm font-bold text-slate-700 dark:text-slate-300">
                  {t('notebook.emptyFavTitle')}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {t('notebook.emptyFavDesc')}
                </p>
              </div>
            ) : (
              favorites.map((fav) => (
                <div
                  key={fav.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 p-4"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                      {fav.kind === 'exam' ? (
                        <FileText className="w-3.5 h-3.5" />
                      ) : (
                        <BookOpen className="w-3.5 h-3.5" />
                      )}
                      {fav.kind === 'exam' ? t('notebook.kindExam') : t('notebook.kindLesson')}
                    </div>
                    <h3 className="text-sm font-extrabold text-slate-900 dark:text-white truncate mt-0.5">
                      {fav.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                      {fav.subtitle}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        if (fav.kind === 'exam') onJumpToExam(fav.targetId);
                        else onJumpToLesson(fav.targetId);
                        onClose();
                      }}
                      className="rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold px-3 py-1.5 cursor-pointer"
                    >
                      {t('common.open')}
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemoveFavorite(fav)}
                      aria-label={t('common.delete')}
                      className="p-1.5 text-slate-400 hover:text-rose-500 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))
            )
          ) : (
            <>
              {/* Quick New General Note Form */}
              <form
                onSubmit={handleCreateGeneralNote}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 p-4 space-y-2.5"
              >
                <div className="text-xs font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                  {t('notebook.newNoteHeader')}
                </div>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder={t('notebook.newNoteTitlePh')}
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <textarea
                  rows={2}
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  placeholder={t('notebook.newNoteBodyPh')}
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold px-3.5 py-2 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    {t('notebook.saveNote')}
                  </button>
                </div>
              </form>

              {notes.length === 0 ? (
                <p className="text-center text-xs text-slate-500 dark:text-slate-400 py-4">
                  {t('notebook.emptyNotes')}
                </p>
              ) : (
                notes.map((note) => (
                  <div
                    key={note.id}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                          {note.kind === 'exam'
                            ? t('notebook.noteExam')
                            : note.kind === 'lesson'
                            ? t('notebook.noteLesson')
                            : t('notebook.noteGeneral')}
                        </span>
                        <h3 className="text-sm font-extrabold text-slate-900 dark:text-white mt-0.5">
                          {note.title}
                        </h3>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        {note.kind !== 'general' && (
                          <button
                            type="button"
                            onClick={() => {
                              if (note.kind === 'exam') onJumpToExam(note.targetId);
                              else onJumpToLesson(note.targetId);
                              onClose();
                            }}
                            className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
                          >
                            {t('notebook.go')}
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => onDeleteNote(note.id)}
                          aria-label={t('common.delete')}
                          className="p-1 text-slate-400 hover:text-rose-500 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <p className="mt-2 text-sm text-slate-700 dark:text-slate-300 whitespace-pre-line">
                      {note.content}
                    </p>
                  </div>
                ))
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
