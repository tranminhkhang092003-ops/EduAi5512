import React, { useRef, useState } from 'react';
import {
  FileText,
  Image as ImageIcon,
  Link2,
  Loader2,
  Upload,
  X,
  ChevronDown,
  ChevronUp,
  AlertCircle,
  CheckCircle2,
  BookMarked,
  FilePlus2,
} from 'lucide-react';
import {
  AttachedFileRecord,
  GradeLevel,
  LessonMetadataInput,
  TextbookSeries,
} from '../types/lesson';
import {
  DISPATCH_5512_FRAMEWORK_TITLE,
  DISPATCH_5512_PREVIEW_SECTIONS,
} from '../data/dispatch5512Framework';
import { SAMPLE_LESSON_RAW_TEXT } from '../data/sampleLesson';

interface InputStudioProps {
  onGenerate: (payload: {
    metadata: LessonMetadataInput;
    rawText: string;
    webUrl: string;
    driveUrl: string;
    files: AttachedFileRecord[];
    customFrameworkText: string;
  }) => Promise<void>;
  onLoadSample: () => void;
  isGenerating: boolean;
  progressLabel: string;
  errorMessage: string;
  onClearError: () => void;
}

const MAX_FILE_BYTES = 10 * 1024 * 1024;

function readFileAsBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || '');
      const base64 = result.includes(',') ? result.split(',')[1] : result;
      resolve(base64);
    };
    reader.onerror = () => reject(new Error('Could not read file.'));
    reader.readAsDataURL(file);
  });
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export const InputStudio: React.FC<InputStudioProps> = ({
  onGenerate,
  onLoadSample,
  isGenerating,
  progressLabel,
  errorMessage,
  onClearError,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const frameworkInputRef = useRef<HTMLInputElement>(null);

  const [metadata, setMetadata] = useState<LessonMetadataInput>({
    school: 'Nguyen Hue High School',
    department: 'Informatics – Technology',
    teacherName: 'Nguyen Van An',
    grade: 'Grade 10',
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    durationPeriods: 2,
  });

  const [rawText, setRawText] = useState('');
  const [webUrl, setWebUrl] = useState('');
  const [driveUrl, setDriveUrl] = useState('');
  const [files, setFiles] = useState<AttachedFileRecord[]>([]);
  const [fileStatusMsg, setFileStatusMsg] = useState('');

  const [showFramework, setShowFramework] = useState(false);
  const [customFrameworkName, setCustomFrameworkName] = useState('');
  const [customFrameworkText, setCustomFrameworkText] = useState('');

  const handleFilesSelected = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    onClearError();
    setFileStatusMsg('Reading uploaded files...');

    const added: AttachedFileRecord[] = [];
    for (const file of Array.from(fileList)) {
      if (file.size > MAX_FILE_BYTES) {
        setFileStatusMsg(`Skipped "${file.name}" — exceeds 10 MB limit.`);
        continue;
      }

      const lower = file.name.toLowerCase();
      const id = `${file.name}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;

      try {
        const base64 = await readFileAsBase64(file);

        if (file.type === 'application/pdf' || lower.endsWith('.pdf')) {
          added.push({
            id,
            name: file.name,
            size: file.size,
            kind: 'pdf',
            mimeType: 'application/pdf',
            base64,
            status: 'ready',
            statusNote: 'Ready for multimodal reading',
          });
        } else if (
          file.type.startsWith('image/') ||
          /\.(png|jpg|jpeg|webp)$/i.test(lower)
        ) {
          added.push({
            id,
            name: file.name,
            size: file.size,
            kind: 'image',
            mimeType: file.type || 'image/jpeg',
            base64,
            status: 'ready',
            statusNote: 'Ready for page vision reading',
          });
        } else if (lower.endsWith('.docx') || lower.endsWith('.doc') || lower.endsWith('.txt') || lower.endsWith('.md')) {
          const resp = await fetch('/api/extract-file', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name: file.name, base64, mimeType: file.type }),
          });
          const data = await resp.json();
          if (!resp.ok) {
            added.push({
              id,
              name: file.name,
              size: file.size,
              kind: lower.endsWith('.doc') ? 'doc' : 'docx',
              mimeType: file.type || 'application/octet-stream',
              status: 'warning',
              statusNote: data.error || 'Could not extract text; try saving as PDF or .docx.',
            });
          } else {
            added.push({
              id,
              name: file.name,
              size: file.size,
              kind: lower.endsWith('.docx') ? 'docx' : lower.endsWith('.doc') ? 'doc' : 'text',
              mimeType: file.type || 'text/plain',
              extractedText: data.text,
              status: data.warning ? 'warning' : 'ready',
              statusNote: data.warning || `${data.text.length.toLocaleString()} characters extracted`,
            });
          }
        } else {
          setFileStatusMsg(`Unsupported file type: "${file.name}". Use PDF, PNG/JPG, .docx, or .doc.`);
        }
      } catch {
        setFileStatusMsg(`Could not process "${file.name}".`);
      }
    }

    if (added.length > 0) {
      setFiles((prev) => [...prev, ...added].slice(0, 5));
      setFileStatusMsg('');
    }
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleFrameworkUpload = async (fileList: FileList | null) => {
    const file = fileList?.[0];
    if (!file) return;
    if (file.size > MAX_FILE_BYTES) {
      setFileStatusMsg('Framework file exceeds 10 MB limit.');
      return;
    }
    try {
      const base64 = await readFileAsBase64(file);
      const resp = await fetch('/api/extract-file', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: file.name, base64, mimeType: file.type }),
      });
      const data = await resp.json();
      if (resp.ok && data.text) {
        setCustomFrameworkName(file.name);
        setCustomFrameworkText(data.text);
        setShowFramework(true);
      } else {
        setFileStatusMsg(data.error || 'Upload a .docx, .doc, or .txt template file.');
      }
    } catch {
      setFileStatusMsg('Could not read the custom framework file.');
    }
    if (frameworkInputRef.current) frameworkInputRef.current.value = '';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onGenerate({
      metadata,
      rawText,
      webUrl,
      driveUrl,
      files: files.filter((f) => f.base64 || f.extractedText),
      customFrameworkText,
    });
  };

  const fillSampleTextOnly = () => {
    setRawText(SAMPLE_LESSON_RAW_TEXT);
    onClearError();
  };

  return (
    <section
      id="input-studio"
      className="bg-white border border-slate-200 rounded-xl shadow-xs p-6 lg:p-8 scroll-mt-24"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 mb-6 border-b border-slate-200">
        <div>
          <p className="text-xs font-medium text-teal-700 mb-1">Multi-Format Input Studio</p>
          <h2 className="text-xl font-semibold text-[#0F2B4C] tracking-tight">
            Import Textbook Lesson Content
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Upload PDF/image/Word files, paste web or Google Drive links, or enter raw lesson text to generate a complete Appendix IV package.
          </p>
        </div>
        <button
          type="button"
          onClick={fillSampleTextOnly}
          className="text-xs font-medium text-teal-800 hover:text-teal-900 underline underline-offset-4 whitespace-nowrap shrink-0 self-start md:self-auto cursor-pointer"
        >
          Paste Lesson 9 text into box
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Administrative Metadata Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">School</label>
            <input
              type="text"
              value={metadata.school}
              onChange={(e) => setMetadata((m) => ({ ...m, school: e.target.value }))}
              placeholder="e.g., Nguyen Hue High School"
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600/30 focus:border-teal-600"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">Department</label>
            <input
              type="text"
              value={metadata.department}
              onChange={(e) => setMetadata((m) => ({ ...m, department: e.target.value }))}
              placeholder="e.g., Informatics – Technology"
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600/30 focus:border-teal-600"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">Teacher Name</label>
            <input
              type="text"
              value={metadata.teacherName}
              onChange={(e) => setMetadata((m) => ({ ...m, teacherName: e.target.value }))}
              placeholder="Your name"
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600/30 focus:border-teal-600"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">Grade Level</label>
            <select
              value={metadata.grade}
              onChange={(e) => setMetadata((m) => ({ ...m, grade: e.target.value as GradeLevel }))}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-teal-600/30 focus:border-teal-600"
            >
              <option value="Grade 10">Grade 10 Informatics</option>
              <option value="Grade 11">Grade 11 Informatics</option>
              <option value="Grade 12">Grade 12 Informatics</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">Textbook Series</label>
            <select
              value={metadata.textbookSeries}
              onChange={(e) =>
                setMetadata((m) => ({ ...m, textbookSeries: e.target.value as TextbookSeries }))
              }
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-teal-600/30 focus:border-teal-600"
            >
              <option value="Kết nối tri thức với cuộc sống">Kết nối tri thức với cuộc sống</option>
              <option value="Chân trời sáng tạo">Chân trời sáng tạo</option>
              <option value="Cánh diều">Cánh diều</option>
              <option value="Custom / Other">Custom / Other</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">
              Duration (Periods × 45 min)
            </label>
            <select
              value={metadata.durationPeriods}
              onChange={(e) =>
                setMetadata((m) => ({ ...m, durationPeriods: Number(e.target.value) }))
              }
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white tabular-nums focus:outline-none focus:ring-2 focus:ring-teal-600/30 focus:border-teal-600"
            >
              {[1, 2, 3, 4].map((p) => (
                <option key={p} value={p}>
                  {p} Period{p > 1 ? 's' : ''} ({p * 45} minutes)
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Upload Zone + URLs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* File Dropzone */}
          <div className="lg:col-span-6 space-y-3">
            <label className="block text-xs font-semibold text-slate-600">
              Upload Textbook Pages or Files (PDF, PNG/JPG, .doc/.docx)
            </label>
            <div
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                handleFilesSelected(e.dataTransfer.files);
              }}
              className="border border-dashed border-slate-300 hover:border-teal-600 bg-[#F8FAFC] rounded-xl p-5 text-center transition-colors"
            >
              <Upload className="w-6 h-6 text-[#0F2B4C] mx-auto mb-2" />
              <p className="text-sm font-medium text-[#0F2B4C]">
                Drop files here or choose from your device
              </p>
              <p className="text-xs text-slate-500 mt-1 mb-3">
                Supports PDF textbooks, PNG/JPG page scans, and Word (.docx / .doc) up to 10 MB each
              </p>
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept=".pdf,.png,.jpg,.jpeg,.webp,.doc,.docx,.txt,.md"
                onChange={(e) => handleFilesSelected(e.target.files)}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="px-4 py-2 text-xs font-medium bg-white border border-slate-300 text-slate-800 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
              >
                Select Files
              </button>
            </div>

            {fileStatusMsg && (
              <p className="text-xs text-slate-600 flex items-center gap-1.5">
                <AlertCircle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                {fileStatusMsg}
              </p>
            )}

            {files.length > 0 && (
              <ul className="space-y-2">
                {files.map((f) => (
                  <li
                    key={f.id}
                    className="flex items-center justify-between gap-3 px-3.5 py-2.5 bg-white border border-slate-200 rounded-lg text-xs"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      {f.kind === 'image' ? (
                        <ImageIcon className="w-4 h-4 text-teal-700 shrink-0" />
                      ) : (
                        <FileText className="w-4 h-4 text-[#0F2B4C] shrink-0" />
                      )}
                      <div className="min-w-0">
                        <p className="font-medium text-slate-800 truncate">{f.name}</p>
                        <p
                          className={`text-[11px] truncate ${
                            f.status === 'warning' ? 'text-amber-700' : 'text-slate-500'
                          }`}
                        >
                          {formatBytes(f.size)} · {f.statusNote}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setFiles((prev) => prev.filter((item) => item.id !== f.id))}
                      aria-label={`Remove ${f.name}`}
                      className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer shrink-0"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* URL Inputs */}
          <div className="lg:col-span-6 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5 flex items-center gap-1.5">
                <Link2 className="w-3.5 h-3.5 text-teal-700" />
                Reference Web Link (Optional)
              </label>
              <input
                type="url"
                value={webUrl}
                onChange={(e) => setWebUrl(e.target.value)}
                placeholder="https://example.edu.vn/informatics-lesson-9"
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600/30 focus:border-teal-600"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5 flex items-center gap-1.5">
                <Link2 className="w-3.5 h-3.5 text-[#0F2B4C]" />
                Google Drive Share Link (Optional, Public View)
              </label>
              <input
                type="url"
                value={driveUrl}
                onChange={(e) => setDriveUrl(e.target.value)}
                placeholder="https://drive.google.com/file/d/..."
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600/30 focus:border-teal-600"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                Direct Lesson Text Paste
              </label>
              <textarea
                rows={4}
                value={rawText}
                onChange={(e) => setRawText(e.target.value)}
                placeholder="Paste raw Vietnamese or English textbook content, lesson headings, definitions, and practice exercises here..."
                className="w-full px-3 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600/30 focus:border-teal-600 leading-relaxed"
              />
            </div>
          </div>
        </div>

        {/* Core Standard Context (Official Dispatch 5512 System Instruction) */}
        <div className="border border-slate-200 rounded-xl bg-[#F8FAFC] overflow-hidden">
          <div className="px-4 py-3 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setShowFramework((prev) => !prev)}
              className="flex items-center gap-2 text-left cursor-pointer"
            >
              <BookMarked className="w-4 h-4 text-[#0F2B4C] shrink-0" />
              <span className="text-xs font-semibold text-[#0F2B4C]">
                Core Standard Context: {DISPATCH_5512_FRAMEWORK_TITLE}
              </span>
              {showFramework ? (
                <ChevronUp className="w-4 h-4 text-slate-500" />
              ) : (
                <ChevronDown className="w-4 h-4 text-slate-500" />
              )}
            </button>

            <div className="flex items-center gap-3 text-xs">
              <span className="text-teal-800 inline-flex items-center gap-1 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5" />
                {customFrameworkName ? `Custom: ${customFrameworkName}` : 'Built-in template active'}
              </span>
              <input
                ref={frameworkInputRef}
                type="file"
                accept=".docx,.doc,.txt,.md"
                onChange={(e) => handleFrameworkUpload(e.target.files)}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => frameworkInputRef.current?.click()}
                className="text-xs font-medium text-[#0F2B4C] hover:underline underline-offset-4 whitespace-nowrap cursor-pointer"
              >
                Update framework file
              </button>
              {customFrameworkName && (
                <button
                  type="button"
                  onClick={() => {
                    setCustomFrameworkName('');
                    setCustomFrameworkText('');
                  }}
                  className="text-xs text-slate-500 hover:text-slate-800 cursor-pointer"
                >
                  Reset
                </button>
              )}
            </div>
          </div>

          {showFramework && (
            <div className="px-4 pb-4 pt-2 border-t border-slate-200 grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              {DISPATCH_5512_PREVIEW_SECTIONS.map((sec) => (
                <div key={sec.heading} className="bg-white border border-slate-200 rounded-lg p-3">
                  <p className="font-semibold text-[#0F2B4C]">
                    {sec.heading}{' '}
                    <span className="font-normal italic text-slate-500">({sec.vietnamese})</span>
                  </p>
                  <p className="text-slate-600 leading-relaxed mt-1">{sec.details}</p>
                </div>
              ))}
              {customFrameworkText && (
                <div className="md:col-span-2 bg-[#F0FDFA] border border-teal-200 rounded-lg p-3">
                  <p className="font-semibold text-teal-900 mb-1">
                    Custom uploaded framework context ({customFrameworkName})
                  </p>
                  <p className="text-slate-700 leading-relaxed max-h-24 overflow-y-auto whitespace-pre-wrap">
                    {customFrameworkText.slice(0, 1200)}
                    {customFrameworkText.length > 1200 ? '…' : ''}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Inline Error State */}
        {errorMessage && (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-red-50 border border-red-200 rounded-lg px-4 py-3 text-sm text-red-900">
            <div className="flex items-start gap-2.5">
              <AlertCircle className="w-4.5 h-4.5 text-red-700 shrink-0 mt-0.5" />
              <p className="leading-relaxed">{errorMessage}</p>
            </div>
            <button
              type="button"
              onClick={onLoadSample}
              className="px-3 py-1.5 text-xs font-semibold bg-white border border-red-300 text-red-900 rounded-md hover:bg-red-100 whitespace-nowrap shrink-0 self-start sm:self-center cursor-pointer"
            >
              Load Sample Lesson
            </button>
          </div>
        )}

        {/* Primary CTA + Processing Status */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
          <div className="text-xs text-slate-500">
            {isGenerating ? (
              <span className="inline-flex items-center gap-2 text-teal-800 font-medium">
                <Loader2 className="w-4 h-4 animate-spin" />
                {progressLabel || 'Generating Official Dispatch 5512 lesson plan...'}
              </span>
            ) : (
              <span>
                Outputs full Appendix IV plan, Student summary, 3 SVG diagrams, audio script, and quiz.
              </span>
            )}
          </div>

          <button
            type="submit"
            disabled={isGenerating}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold rounded-lg bg-teal-700 text-white hover:bg-teal-800 disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <FilePlus2 className="w-4 h-4" />
                Generate Lesson Plan &amp; Learning Materials
              </>
            )}
          </button>
        </div>
      </form>
    </section>
  );
};
