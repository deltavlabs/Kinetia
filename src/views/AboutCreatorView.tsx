import { useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  Check,
  Code2,
  Cpu,
  ExternalLink,
  Globe,
  GraduationCap,
  Mail,
  Pencil,
  Save,
} from 'lucide-react';
import {
  loadCreatorLinks,
  saveCreatorLinks,
  type CreatorProfileLinks,
} from '../services/backupAndPrefsService';
import { useLanguage } from '../context/LanguageContext';

interface AboutCreatorViewProps {
  onBack: () => void;
}

export function AboutCreatorView({ onBack }: AboutCreatorViewProps) {
  const { lang, t } = useLanguage();
  const [links, setLinks] = useState<CreatorProfileLinks>(() => loadCreatorLinks());
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<CreatorProfileLinks>(links);
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = saveCreatorLinks(draft);
    setLinks(cleaned);
    setDraft(cleaned);
    setEditing(false);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 3000);
  };

  const pillars = [
    {
      icon: Code2,
      title: t('creator.archReactTitle'),
      desc: t('creator.archReactDesc'),
      accent: 'text-sky-600 dark:text-sky-400',
    },
    {
      icon: Cpu,
      title: t('creator.archCanvasTitle'),
      desc: t('creator.archCanvasDesc'),
      accent: 'text-emerald-600 dark:text-emerald-400',
    },
    {
      icon: GraduationCap,
      title: t('creator.archAdaptiveTitle'),
      desc: t('creator.archAdaptiveDesc'),
      accent: 'text-indigo-600 dark:text-indigo-400',
    },
    {
      icon: Globe,
      title: t('creator.archI18nTitle'),
      desc: t('creator.archI18nDesc'),
      accent: 'text-amber-600 dark:text-amber-400',
    },
  ];

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-10">
      <div className="space-y-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{t('common.back')}</span>
        </button>

        <p className="text-xs font-mono font-bold text-sky-700 dark:text-sky-400">
          {t('creator.eyebrow')} · DeltaV Labs
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
          {t('creator.title')}
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
          {t('creator.subtitle')}
        </p>
      </div>

      {/* Technical Architecture Grid */}
      <div className="space-y-4">
        <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
          {t('creator.archTitle')}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {pillars.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-2.5 shadow-xs"
              >
                <Icon className={`w-6 h-6 ${item.accent}`} aria-hidden="true" />
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* DeltaV Labs Creator Profile & Contact / LinkedIn / GitHub Cards */}
      <div
        data-testid="creator-brand-card"
        className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-6 shadow-xs"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
              {t('creator.creatorSectionTitle')}
            </h2>
            <p className="text-sm font-bold text-sky-700 dark:text-sky-400 mt-1">
              {links.creatorName}
              <span className="text-slate-400 mx-2">·</span>
              <span className="text-slate-600 dark:text-slate-300 font-normal">
                {lang === 'en' && links.role === 'Ingeniería Full-Stack · Educación STEM Interactiva'
                  ? 'Full-Stack Engineering · Interactive STEM Education'
                  : links.role}
              </span>
            </p>
          </div>

          <div className="flex items-center gap-3">
            {savedNotice && (
              <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 dark:text-emerald-400">
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                {t('creator.linksSaved')}
              </span>
            )}
            <button
              type="button"
              data-testid="creator-edit-btn"
              onClick={() => {
                setDraft(links);
                setEditing((prev) => !prev);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
            >
              <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{editing ? t('common.cancel') : t('creator.editLinksBtn')}</span>
            </button>
          </div>
        </div>

        {editing ? (
          <form onSubmit={handleSave} className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div>
              <label
                htmlFor="creator-name"
                className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-1"
              >
                {t('creator.nameLabel')}
              </label>
              <input
                id="creator-name"
                data-testid="creator-name-input"
                type="text"
                value={draft.creatorName}
                onChange={(e) => setDraft({ ...draft, creatorName: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>

            <div>
              <label
                htmlFor="creator-role"
                className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-1"
              >
                {t('creator.roleLabel')}
              </label>
              <input
                id="creator-role"
                type="text"
                value={draft.role}
                onChange={(e) => setDraft({ ...draft, role: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>

            <div>
              <label
                htmlFor="creator-website"
                className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-1"
              >
                {lang === 'en' ? 'Official Website' : 'Sitio web oficial'}
              </label>
              <input
                id="creator-website"
                type="url"
                value={draft.websiteUrl}
                onChange={(e) => setDraft({ ...draft, websiteUrl: e.target.value })}
                placeholder="https://delta-v-labs.vercel.app/"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm font-mono text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>

            <div>
              <label
                htmlFor="creator-email"
                className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-1"
              >
                {t('creator.emailLabel')}
              </label>
              <input
                id="creator-email"
                data-testid="creator-email-input"
                type="email"
                value={draft.contactEmail}
                onChange={(e) => setDraft({ ...draft, contactEmail: e.target.value })}
                placeholder="deltavlabs.dev@gmail.com"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm font-mono text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>

            <div>
              <label
                htmlFor="creator-linkedin"
                className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-1"
              >
                {t('creator.linkedinLabel')}
              </label>
              <input
                id="creator-linkedin"
                data-testid="creator-linkedin-input"
                type="url"
                value={draft.linkedinUrl}
                onChange={(e) => setDraft({ ...draft, linkedinUrl: e.target.value })}
                placeholder="https://www.linkedin.com/company/deltav-labs"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm font-mono text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>

            <div>
              <label
                htmlFor="creator-github"
                className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-1"
              >
                {t('creator.githubLabel')}
              </label>
              <input
                id="creator-github"
                data-testid="creator-github-input"
                type="url"
                value={draft.githubUrl}
                onChange={(e) => setDraft({ ...draft, githubUrl: e.target.value })}
                placeholder="https://github.com/deltavlabs"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm font-mono text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>

            <div className="sm:col-span-2 flex justify-end pt-2">
              <button
                type="submit"
                data-testid="creator-save-btn"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-bold cursor-pointer"
              >
                <Save className="w-4 h-4" aria-hidden="true" />
                <span>{t('creator.saveLinksBtn')}</span>
              </button>
            </div>
          </form>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* DeltaV Labs Website Card */}
            <a
              href={links.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="creator-website-card"
              className="group rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-sky-500 bg-slate-50/70 dark:bg-slate-950/60 p-5 flex flex-col justify-between gap-4 transition-colors"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-base font-extrabold text-sky-700 dark:text-sky-400">
                    DeltaV Labs
                  </span>
                  <Globe className="w-4 h-4 text-slate-400 group-hover:text-sky-600 dark:group-hover:text-sky-400" aria-hidden="true" />
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {lang === 'en'
                    ? 'Official DeltaV Labs studio website, projects, and engineering tools.'
                    : 'Web oficial de DeltaV Labs, proyectos y herramientas de ingeniería.'}
                </p>
              </div>
              <div className="flex items-center justify-between gap-2 pt-3 border-t border-slate-200/70 dark:border-slate-800">
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400 truncate">
                  {links.websiteUrl}
                </span>
                <span className="text-xs font-bold text-sky-700 dark:text-sky-400 shrink-0">
                  {t('creator.visitProfile')}
                </span>
              </div>
            </a>

            {/* Direct Contact Email Card */}
            <a
              href={`mailto:${links.contactEmail}`}
              data-testid="creator-email-card"
              className="group rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-sky-500 bg-slate-50/70 dark:bg-slate-950/60 p-5 flex flex-col justify-between gap-4 transition-colors"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-base font-extrabold text-sky-700 dark:text-sky-400">
                    DeltaV Labs
                  </span>
                  <Mail className="w-4 h-4 text-slate-400 group-hover:text-sky-600 dark:group-hover:text-sky-400" aria-hidden="true" />
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {t('creator.emailCardDesc')}
                </p>
              </div>
              <div className="flex items-center justify-between gap-2 pt-3 border-t border-slate-200/70 dark:border-slate-800">
                <span className="font-mono text-xs text-slate-600 dark:text-slate-300 truncate">
                  {links.contactEmail}
                </span>
                <span className="text-xs font-bold text-sky-700 dark:text-sky-400 shrink-0">
                  {t('creator.sendEmail')}
                </span>
              </div>
            </a>

            {/* LinkedIn Card */}
            <a
              href={links.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="creator-linkedin-card"
              className="group rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-[#0A66C2] bg-slate-50/70 dark:bg-slate-950/60 p-5 flex flex-col justify-between gap-4 transition-colors"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-base font-extrabold text-[#0A66C2] dark:text-sky-400">
                    LinkedIn
                  </span>
                  <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-[#0A66C2]" aria-hidden="true" />
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {t('creator.linkedinCardDesc')}
                </p>
              </div>
              <div className="flex items-center justify-between gap-2 pt-3 border-t border-slate-200/70 dark:border-slate-800">
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400 truncate">
                  {links.linkedinUrl}
                </span>
                <span className="text-xs font-bold text-[#0A66C2] dark:text-sky-400 shrink-0">
                  {t('creator.visitProfile')}
                </span>
              </div>
            </a>

            {/* GitHub Card */}
            <a
              href={links.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="creator-github-card"
              className="group rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-slate-900 dark:hover:border-slate-400 bg-slate-50/70 dark:bg-slate-950/60 p-5 flex flex-col justify-between gap-4 transition-colors"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-base font-extrabold text-slate-900 dark:text-white">
                    GitHub
                  </span>
                  <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white" aria-hidden="true" />
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {t('creator.githubCardDesc')}
                </p>
              </div>
              <div className="flex items-center justify-between gap-2 pt-3 border-t border-slate-200/70 dark:border-slate-800">
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400 truncate">
                  {links.githubUrl}
                </span>
                <span className="text-xs font-bold text-slate-900 dark:text-white shrink-0">
                  {t('creator.visitProfile')}
                </span>
              </div>
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
