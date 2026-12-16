import React, { useState } from 'react';
import { CheckCircle2, MessageSquarePlus, Send, X } from 'lucide-react';
import {
  submitFeedbackReport,
  type FeedbackCategory,
} from '../services/feedbackService';
import { useLanguage } from '../context/LanguageContext';

interface FeedbackModalProps {
  open: boolean;
  onClose: () => void;
  userUid?: string;
  userName?: string;
  userEmail?: string;
  currentRoute?: string;
}

export function FeedbackModal({
  open,
  onClose,
  userUid,
  userName,
  userEmail,
  currentRoute,
}: FeedbackModalProps) {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const [type, setType] = useState<FeedbackCategory>('suggestion');
  const [message, setMessage] = useState('');
  const [email, setEmail] = useState(userEmail ?? '');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    setSubmitting(true);
    await submitFeedbackReport({
      type,
      message,
      email: email || userEmail,
      userUid,
      userName,
      route: currentRoute,
    });
    setSubmitting(false);
    setSubmitted(true);
    setMessage('');
  };

  const handleClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div
      data-testid="feedback-modal"
      className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <MessageSquarePlus className="w-5 h-5 text-sky-600 dark:text-sky-400" />
            <h2 className="text-lg font-black text-slate-900 dark:text-white">
              {isEn ? 'Suggest improvement / Report bug' : 'Sugerir mejora / Reportar error'}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label={isEn ? 'Close' : 'Cerrar'}
            className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div data-testid="feedback-success" className="py-6 text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
            <h3 className="text-lg font-black text-slate-900 dark:text-white">
              {isEn ? 'Thank you for helping improve Kinetia!' : '¡Gracias por ayudarnos a mejorar Kinetia!'}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              {isEn
                ? 'Your report has been delivered to the DeltaV Labs team and we will review it soon.'
                : 'Tu reporte ha llegado al equipo de DeltaV Labs y lo revisaremos pronto.'}
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="mt-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white px-5 py-2.5 text-sm font-extrabold cursor-pointer"
            >
              {isEn ? 'Back to Kinetia' : 'Volver a Kinetia'}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-3 gap-2">
              {([
                { id: 'suggestion', label: isEn ? 'Suggestion' : 'Sugerencia' },
                { id: 'bug', label: isEn ? 'Bug / Issue' : 'Error / Bug' },
                { id: 'content', label: isEn ? 'STEM Content' : 'Contenido STEM' },
              ] as const).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setType(item.id)}
                  className={`rounded-xl border py-2 text-xs font-extrabold transition-colors cursor-pointer ${
                    type === item.id
                      ? 'border-sky-600 bg-sky-50 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300'
                      : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div>
              <label htmlFor="fb-msg" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                {isEn ? 'What can we improve or what issue did you find?' : '¿Qué podemos mejorar o qué fallo encontraste?'}
              </label>
              <textarea
                id="fb-msg"
                data-testid="feedback-message-input"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={
                  isEn
                    ? 'Briefly describe the topic, lab, or improvement you would like to see...'
                    : 'Describe brevemente el tema, laboratorio o mejora que te gustaría ver...'
                }
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>

            <div>
              <label htmlFor="fb-email" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                {isEn ? 'Contact email (optional)' : 'Correo de contacto (opcional)'}
              </label>
              <input
                id="fb-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={isEn ? 'you@example.com' : 'tu@correo.com'}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>

            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={handleClose}
                className="rounded-xl border border-slate-300 dark:border-slate-700 px-4 py-2 text-xs font-bold text-slate-600 dark:text-slate-300 cursor-pointer"
              >
                {isEn ? 'Cancel' : 'Cancelar'}
              </button>
              <button
                type="submit"
                data-testid="feedback-submit-btn"
                disabled={submitting || !message.trim()}
                className="inline-flex items-center gap-1.5 rounded-xl bg-sky-600 hover:bg-sky-700 disabled:opacity-50 text-white px-5 py-2 text-xs sm:text-sm font-extrabold cursor-pointer"
              >
                <Send className="w-4 h-4" />
                {submitting ? (isEn ? 'Sending...' : 'Enviando...') : isEn ? 'Send report' : 'Enviar reporte'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
