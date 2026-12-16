import { useEffect, useRef, useState } from 'react';
import {
  Award,
  Check,
  Copy,
  Download,
  ExternalLink,
  Printer,
  ShieldCheck,
  X,
} from 'lucide-react';
import type { AcademicLevelId } from '../types';
import {
  buildLinkedInCertUrl,
  generateCertificateId,
  getLocalizedCertificateSubjects,
  getLocalizedCertificateTitle,
  type IssuedCertificate,
} from '../services/certificatesService';
import { useLanguage } from '../context/LanguageContext';

export interface CertificateData {
  id?: string;
  tier?: 'subject' | 'stage' | 'branch';
  studentName: string;
  title?: string;
  branchTitle?: string;
  subjectId?: import('../types').SubjectId;
  subjectTitle?: string;
  academicLevel: AcademicLevelId;
  subjectsCompleted?: string[];
  completedDate?: string;
  isDemo?: boolean;
}

interface CertificateModalProps {
  certificate: CertificateData | null;
  onClose: () => void;
  onOpenVerifier?: (certId: string) => void;
}

interface CanvasCopy {
  org: string;
  heading: string;
  honorsRibbon: string;
  awardedTo: string;
  bodyText: string;
  subjectsLabel: string;
  issueDateLabel: string;
  signatureLabel: string;
  verifyIdLabel: string;
  sealTop: string;
  sealBottom: string;
  stageDisplay: string;
  formattedDate: string;
  demoWatermark: string;
}

function normalizeToIssued(data: CertificateData, lang: 'es' | 'en' = 'es'): IssuedCertificate {
  const isoDate =
    data.completedDate && /^\d{4}-\d{2}-\d{2}$/.test(data.completedDate)
      ? data.completedDate
      : new Date().toISOString().slice(0, 10);
  const tier = data.tier ?? (data.branchTitle ? 'branch' : 'subject');
  const rawTitle =
    data.title ||
    (tier === 'branch' && data.branchTitle
      ? data.branchTitle
      : data.subjectTitle || 'Kinetia STEM');
  const id =
    data.id ||
    generateCertificateId(
      tier,
      Number(isoDate.slice(0, 4)) || new Date().getFullYear(),
      data.academicLevel.slice(0, 3).toUpperCase(),
      `${tier}:${rawTitle}:${data.studentName}`
    );

  const fallbackName = lang === 'en' ? 'Kinetia Student' : 'Estudiante de Kinetia';
  const studentName =
    data.studentName && data.studentName !== 'Explorador Invitado' && data.studentName !== 'Estudiante de Kinetia'
      ? data.studentName
      : lang === 'en' && data.studentName === 'Explorador Invitado'
      ? 'Guest Explorer'
      : data.studentName || fallbackName;

  const base: IssuedCertificate = {
    id,
    tier,
    studentName,
    title: rawTitle,
    academicLevel: data.academicLevel,
    subjectId: data.subjectId,
    subjectTitle: data.subjectTitle,
    branchTitle: data.branchTitle,
    subjectsCompleted: data.subjectsCompleted,
    issuedAt: isoDate,
    isDemo: data.isDemo,
  };

  return {
    ...base,
    title: getLocalizedCertificateTitle(base, lang),
    subjectsCompleted: getLocalizedCertificateSubjects(base, lang),
  };
}

function drawFittedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  baseFontSize: number,
  fontTemplate: string
) {
  let size = baseFontSize;
  ctx.font = fontTemplate.replace('{size}', String(size));
  while (ctx.measureText(text).width > maxWidth && size > 18) {
    size -= 2;
    ctx.font = fontTemplate.replace('{size}', String(size));
  }
  ctx.fillText(text, x, y);
}

function drawSeal(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  isHonors: boolean,
  topText: string,
  bottomText: string
) {
  ctx.save();
  ctx.translate(cx, cy);

  // Scalloped official rosette
  const spikes = 20;
  const outerR = 64;
  const innerR = 56;
  ctx.beginPath();
  for (let i = 0; i < spikes * 2; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (i * Math.PI) / spikes;
    const px = Math.cos(angle) * r;
    const py = Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();

  if (isHonors) {
    const goldGrad = ctx.createLinearGradient(-64, -64, 64, 64);
    goldGrad.addColorStop(0, '#F5D061');
    goldGrad.addColorStop(0.5, '#C8962E');
    goldGrad.addColorStop(1, '#9A6B16');
    ctx.fillStyle = goldGrad;
  } else {
    const sealGrad = ctx.createLinearGradient(-64, -64, 64, 64);
    sealGrad.addColorStop(0, '#0284C7');
    sealGrad.addColorStop(1, '#0F766E');
    ctx.fillStyle = sealGrad;
  }
  ctx.fill();

  // Inner embossed ring
  ctx.beginPath();
  ctx.arc(0, 0, 46, 0, Math.PI * 2);
  ctx.strokeStyle = isHonors ? '#FEF3C7' : '#E0F2FE';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 12px "IBM Plex Mono", monospace';
  ctx.fillText(topText.slice(0, 14), 0, -5);
  ctx.font = '700 11px "IBM Plex Mono", monospace';
  ctx.fillText(bottomText.slice(0, 14), 0, 14);
  ctx.restore();
}

function drawSignatureStroke(ctx: CanvasRenderingContext2D, cx: number, cy: number, color: string) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.4;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(cx - 72, cy + 4);
  ctx.bezierCurveTo(cx - 56, cy - 22, cx - 34, cy - 18, cx - 28, cy + 4);
  ctx.bezierCurveTo(cx - 22, cy + 16, cx - 8, cy - 14, cx + 6, cy - 4);
  ctx.bezierCurveTo(cx + 18, cy + 4, cx + 28, cy - 18, cx + 44, cy - 2);
  ctx.bezierCurveTo(cx + 52, cy + 6, cx + 62, cy - 8, cx + 74, cy + 2);
  ctx.stroke();
  ctx.restore();
}

function drawCertificateOnCanvas(
  canvas: HTMLCanvasElement,
  cert: IssuedCertificate,
  copy: CanvasCopy
) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const w = 1400;
  const h = 990;
  canvas.width = w;
  canvas.height = h;

  const isHonors = cert.tier === 'stage';

  // Background paper surface
  if (isHonors) {
    // Deep navy academic frame surrounding warm ivory diploma sheet
    ctx.fillStyle = '#0F172A';
    ctx.fillRect(0, 0, w, h);

    // Subtle brushed gold outer trim
    const goldFrame = ctx.createLinearGradient(0, 0, w, h);
    goldFrame.addColorStop(0, '#EAB308');
    goldFrame.addColorStop(0.5, '#FDE68A');
    goldFrame.addColorStop(1, '#B45309');
    ctx.strokeStyle = goldFrame;
    ctx.lineWidth = 6;
    ctx.strokeRect(24, 24, w - 48, h - 48);

    // Inner ivory parchment sheet
    ctx.fillStyle = '#FFFDF7';
    ctx.fillRect(46, 46, w - 92, h - 92);

    ctx.strokeStyle = '#D4AF37';
    ctx.lineWidth = 3;
    ctx.strokeRect(64, 64, w - 128, h - 128);

    ctx.strokeStyle = '#E5D3A3';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(76, 76, w - 152, h - 152);
  } else {
    // Crisp academic light parchment
    ctx.fillStyle = '#F8FAFC';
    ctx.fillRect(0, 0, w, h);

    // Top & bottom architectural gradient stripes
    const grad = ctx.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0, '#0284C7');
    grad.addColorStop(0.5, '#0D9488');
    grad.addColorStop(1, '#4338CA');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, 20);
    ctx.fillRect(0, h - 20, w, 20);

    // Formal double frame
    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 4;
    ctx.strokeRect(48, 48, w - 96, h - 96);
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 2;
    ctx.strokeRect(64, 64, w - 128, h - 128);
  }

  // Geometric corner ornaments
  const cornerColor = isHonors ? '#C8962E' : '#0284C7';
  const corners = [
    [82, 82, 1, 1],
    [w - 82, 82, -1, 1],
    [82, h - 82, 1, -1],
    [w - 82, h - 82, -1, -1],
  ];
  ctx.strokeStyle = cornerColor;
  ctx.lineWidth = 3;
  for (const [cx, cy, dx, dy] of corners) {
    ctx.beginPath();
    ctx.moveTo(cx, cy + dy * 28);
    ctx.lineTo(cx, cy);
    ctx.lineTo(cx + dx * 28, cy);
    ctx.stroke();
  }

  // Kinetia Brand Mark (geometric hexagon + orbital ring)
  ctx.save();
  ctx.translate(w / 2, 146);
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3 - Math.PI / 6;
    const px = Math.cos(a) * 34;
    const py = Math.sin(a) * 34;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = isHonors ? '#0F172A' : '#0284C7';
  ctx.fill();
  if (isHonors) {
    ctx.strokeStyle = '#D4AF37';
    ctx.lineWidth = 3;
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.arc(0, 0, 12, 0, Math.PI * 2);
  ctx.fillStyle = isHonors ? '#F5D061' : '#FFFFFF';
  ctx.fill();
  ctx.restore();

  // Organization kicker
  ctx.textAlign = 'center';
  ctx.fillStyle = isHonors ? '#9A6B16' : '#0284C7';
  ctx.font = '700 18px "IBM Plex Mono", monospace';
  ctx.fillText(copy.org, w / 2, 214);

  // Main Diploma Heading
  ctx.fillStyle = '#0F172A';
  drawFittedText(
    ctx,
    copy.heading,
    w / 2,
    274,
    w - 260,
    46,
    '800 {size}px "Bricolage Grotesque", "Plus Jakarta Sans", sans-serif'
  );

  // Honors Gold Ribbon (Tier 2 only)
  if (isHonors) {
    const rw = 380;
    const rh = 36;
    const rx = w / 2 - rw / 2;
    const ry = 294;
    const rGrad = ctx.createLinearGradient(rx, ry, rx + rw, ry);
    rGrad.addColorStop(0, '#B45309');
    rGrad.addColorStop(0.5, '#D97706');
    rGrad.addColorStop(1, '#B45309');
    ctx.fillStyle = rGrad;
    ctx.beginPath();
    ctx.roundRect(rx, ry, rw, rh, 6);
    ctx.fill();
    ctx.fillStyle = '#FFFDF7';
    ctx.font = '800 15px "IBM Plex Mono", monospace';
    ctx.fillText(`★  ${copy.honorsRibbon}  ★`, w / 2, ry + 23);
  }

  // Subtitle: awarded to
  ctx.fillStyle = '#475569';
  ctx.font = '500 22px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(copy.awardedTo, w / 2, isHonors ? 378 : 344);

  // Recipient Name
  ctx.fillStyle = '#0F172A';
  drawFittedText(
    ctx,
    cert.studentName,
    w / 2,
    isHonors ? 448 : 426,
    w - 280,
    58,
    '800 {size}px "Bricolage Grotesque", "Plus Jakarta Sans", sans-serif'
  );

  // Accent rule under recipient name
  ctx.strokeStyle = isHonors ? '#D4AF37' : '#0284C7';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(360, isHonors ? 470 : 450);
  ctx.lineTo(w - 360, isHonors ? 470 : 450);
  ctx.stroke();

  // Completion description
  ctx.fillStyle = '#334155';
  ctx.font = '500 21px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(copy.bodyText, w / 2, isHonors ? 516 : 504);

  // Course / Stage Title
  ctx.fillStyle = isHonors ? '#9A6B16' : '#0369A1';
  drawFittedText(
    ctx,
    cert.title,
    w / 2,
    isHonors ? 568 : 562,
    w - 260,
    36,
    '800 {size}px "Plus Jakarta Sans", sans-serif'
  );

  // Stage metadata line
  ctx.fillStyle = '#475569';
  ctx.font = '600 18px "IBM Plex Mono", monospace';
  ctx.fillText(copy.stageDisplay.toUpperCase(), w / 2, isHonors ? 610 : 608);

  // Level 2 Honors: Breakdown of all completed subjects
  if (isHonors && cert.subjectsCompleted && cert.subjectsCompleted.length > 0) {
    const joined = cert.subjectsCompleted.join('  ·  ');
    ctx.fillStyle = '#64748B';
    ctx.font = '600 15px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(`${copy.subjectsLabel}  ${joined}`, w / 2, 650);
  }

  // Optional subtle demo tag on top right inside frame (clean text, never overlapping content)
  if (cert.isDemo) {
    ctx.textAlign = 'right';
    ctx.fillStyle = '#94A3B8';
    ctx.font = '700 13px "IBM Plex Mono", monospace';
    ctx.fillText(copy.demoWatermark.toUpperCase(), w - 104, 114);
    ctx.textAlign = 'center';
  }

  // Footer Row: Left = Issue Date, Center-Left = Signature, Center-Right = Seal, Right = Verification ID
  const footerLineY = 824;

  // Left: Date
  ctx.textAlign = 'left';
  ctx.fillStyle = '#0F172A';
  ctx.font = '700 19px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(copy.formattedDate, 126, footerLineY - 12);
  ctx.strokeStyle = '#CBD5E1';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(126, footerLineY + 2);
  ctx.lineTo(380, footerLineY + 2);
  ctx.stroke();
  ctx.fillStyle = '#64748B';
  ctx.font = '600 13px "IBM Plex Mono", monospace';
  ctx.fillText(copy.issueDateLabel, 126, footerLineY + 26);

  // Center-Left: Digital Signature
  const sigX = 560;
  drawSignatureStroke(ctx, sigX, footerLineY - 22, isHonors ? '#0F172A' : '#0369A1');
  ctx.strokeStyle = '#CBD5E1';
  ctx.beginPath();
  ctx.moveTo(sigX - 110, footerLineY + 2);
  ctx.lineTo(sigX + 110, footerLineY + 2);
  ctx.stroke();
  ctx.textAlign = 'center';
  ctx.fillStyle = '#64748B';
  ctx.font = '600 13px "IBM Plex Mono", monospace';
  ctx.fillText(copy.signatureLabel, sigX, footerLineY + 26);

  // Center-Right: Official Seal
  drawSeal(ctx, 848, footerLineY - 24, isHonors, copy.sealTop, copy.sealBottom);

  // Right: Unique Verification ID
  ctx.textAlign = 'right';
  ctx.fillStyle = isHonors ? '#9A6B16' : '#0F172A';
  ctx.font = '700 20px "IBM Plex Mono", monospace';
  ctx.fillText(cert.id, w - 126, footerLineY - 12);
  ctx.strokeStyle = '#CBD5E1';
  ctx.beginPath();
  ctx.moveTo(w - 390, footerLineY + 2);
  ctx.lineTo(w - 126, footerLineY + 2);
  ctx.stroke();
  ctx.fillStyle = '#64748B';
  ctx.font = '600 13px "IBM Plex Mono", monospace';
  ctx.fillText(copy.verifyIdLabel, w - 126, footerLineY + 26);
}

export function CertificateModal({ certificate, onClose, onOpenVerifier }: CertificateModalProps) {
  const { t, lang, stageText } = useLanguage();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [dataUrl, setDataUrl] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const issued = certificate ? normalizeToIssued(certificate, lang) : null;

  useEffect(() => {
    if (!issued || !canvasRef.current) return;
    const stageMeta = stageText(issued.academicLevel);
    const localeMap: Record<string, string> = {
      es: 'es-ES',
      en: 'en-US',
    };
    const parsedDate = new Date(`${issued.issuedAt}T12:00:00`);
    const formattedDate = Number.isNaN(parsedDate.getTime())
      ? issued.issuedAt
      : parsedDate.toLocaleDateString(localeMap[lang] || 'es-ES', {
          day: 'numeric',
          month: 'long',
          year: 'numeric',
        });

    drawCertificateOnCanvas(canvasRef.current, issued, {
      org: t('certs.canvasOrg'),
      heading:
        issued.tier === 'stage'
          ? t('certs.canvasStageHeading')
          : t('certs.canvasSubjectHeading'),
      honorsRibbon: t('certs.canvasHonorsRibbon'),
      awardedTo: t('certs.canvasAwardedTo'),
      bodyText:
        issued.tier === 'stage'
          ? t('certs.canvasStageBody')
          : t('certs.canvasSubjectBody'),
      subjectsLabel: t('certs.canvasSubjectsIncluded'),
      issueDateLabel: t('certs.canvasIssueDate'),
      signatureLabel: t('certs.canvasSignature'),
      verifyIdLabel: t('certs.canvasVerifyId'),
      sealTop: t('certs.canvasSealTop'),
      sealBottom: t('certs.canvasSealBottom'),
      stageDisplay: `${stageMeta.label} (${stageMeta.ageRange})`,
      formattedDate,
      demoWatermark: t('certs.demoTag'),
    });

    try {
      setDataUrl(canvasRef.current.toDataURL('image/png'));
    } catch {
      setDataUrl('');
    }
  }, [issued?.id, issued?.studentName, issued?.title, issued?.tier, issued?.academicLevel, lang, stageText, t]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (certificate) {
      window.addEventListener('keydown', onKeyDown);
      return () => window.removeEventListener('keydown', onKeyDown);
    }
  }, [certificate, onClose]);

  if (!certificate || !issued) return null;

  const isHonors = issued.tier === 'stage';
  const linkedInUrl = buildLinkedInCertUrl(issued);
  const fileSlug = issued.id.toLowerCase().replace(/[^a-z0-9-]+/g, '-');

  const handlePrintLandscape = () => {
    document.documentElement.classList.add('printing-certificate');
    const cleanup = () => {
      document.documentElement.classList.remove('printing-certificate');
      window.removeEventListener('afterprint', cleanup);
    };
    window.addEventListener('afterprint', cleanup);
    window.print();
    window.setTimeout(cleanup, 1500);
  };

  const handleCopyId = async () => {
    try {
      await navigator.clipboard.writeText(issued.id);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t('certs.sectionTitle')}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-xs overflow-y-auto"
    >
      <div className="w-full max-w-4xl rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden my-auto">
        <div className="no-print px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <Award
              className={`w-5 h-5 shrink-0 ${
                isHonors
                  ? 'text-amber-500'
                  : 'text-emerald-600 dark:text-emerald-400'
              }`}
              aria-hidden="true"
            />
            <div className="min-w-0">
              <h2 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white truncate">
                {isHonors ? t('certs.tier2Label') : t('certs.tier1Label')}
              </h2>
              <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                {issued.id}
                {issued.isDemo ? ` · ${t('certs.demoTag')}` : ''}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('common.close')}
            className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 sm:p-6 space-y-5">
          <div className="certificate-print-surface rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-950">
            <canvas
              ref={canvasRef}
              data-testid="certificate-canvas"
              className="w-full h-auto block"
            />
          </div>

          <div className="no-print flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span>{t('certs.modalSubtitle')}</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  data-testid="cert-copy-id-btn"
                  onClick={handleCopyId}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-mono font-semibold hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? t('certs.idCopied') : `${t('certs.copyId')}: ${issued.id}`}</span>
                </button>
                {onOpenVerifier && (
                  <button
                    type="button"
                    data-testid="cert-open-verifier-btn"
                    onClick={() => {
                      onClose();
                      onOpenVerifier(issued.id);
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-sky-700 dark:text-sky-400 font-semibold hover:underline cursor-pointer"
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>{t('certs.openVerifier')}</span>
                  </button>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2.5">
              <a
                href={linkedInUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="cert-linkedin-link"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0A66C2] hover:bg-[#004182] text-white text-xs sm:text-sm font-bold transition-colors whitespace-nowrap"
              >
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
                <span>{t('certs.addToLinkedIn')}</span>
              </a>

              <button
                type="button"
                onClick={handlePrintLandscape}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap cursor-pointer"
              >
                <Printer className="w-4 h-4" aria-hidden="true" />
                <span>{t('certs.printPdf')}</span>
              </button>

              {dataUrl && (
                <a
                  href={dataUrl}
                  download={`kinetia-diploma-${fileSlug}.png`}
                  data-testid="cert-download-png"
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-white text-xs sm:text-sm font-bold transition-colors whitespace-nowrap ${
                    isHonors
                      ? 'bg-amber-600 hover:bg-amber-700'
                      : 'bg-emerald-600 hover:bg-emerald-700'
                  }`}
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>{t('certs.downloadPng')}</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
