import React, { useRef, useState } from 'react';
import { BookOpen, GraduationCap, ChevronDown, ChevronUp, FileSpreadsheet } from 'lucide-react';
import {
  AttachedFileRecord,
  LessonMetadataInput,
  LessonPackage,
  UserRole,
} from './types/lesson';
import { SAMPLE_LESSON_9 } from './data/sampleLesson';
import { InputStudio } from './components/InputStudio';
import { StudentSummary } from './components/StudentSummary';
import { TeacherLessonPlan } from './components/TeacherLessonPlan';
import { LessonDiagrams } from './components/LessonDiagrams';
import { MultimediaHub } from './components/MultimediaHub';
import { QuizModule } from './components/QuizModule';

const HERO_IMAGE_PATH = '/src/assets/images/informatics_hero_desk_1797756011356.jpg';

export default function App() {
  const [role, setRole] = useState<UserRole>('student');
  const [activeLesson, setActiveLesson] = useState<LessonPackage>(SAMPLE_LESSON_9);
  const [showInputStudio, setShowInputStudio] = useState<boolean>(true);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [progressLabel, setProgressLabel] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [noticeBanner, setNoticeBanner] = useState<string>('');
  const [heroImgFailed, setHeroImgFailed] = useState<boolean>(false);

  const workspaceRef = useRef<HTMLDivElement>(null);

  const scrollToWorkspace = () => {
    workspaceRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleLoadSampleLesson = () => {
    setActiveLesson(SAMPLE_LESSON_9);
    setErrorMessage('');
    setNoticeBanner(
      'Loaded pre-built sample: Lesson 9: Safety in Cyberspace (Grade 10 Informatics — Kết nối tri thức với cuộc sống).'
    );
    window.setTimeout(scrollToWorkspace, 80);
  };

  const handleGenerate = async (payload: {
    metadata: LessonMetadataInput;
    rawText: string;
    webUrl: string;
    driveUrl: string;
    files: AttachedFileRecord[];
    customFrameworkText: string;
  }) => {
    setErrorMessage('');
    setNoticeBanner('');

    const hasInput =
      payload.rawText.trim().length > 0 ||
      payload.webUrl.trim().length > 0 ||
      payload.driveUrl.trim().length > 0 ||
      payload.files.length > 0;

    if (!hasInput) {
      setErrorMessage(
        'Please upload a textbook file, enter a reference URL, or paste lesson text before generating.'
      );
      return;
    }

    setIsGenerating(true);
    setProgressLabel('Step 1/3 · Analyzing textbook content and Dispatch 5512 requirements...');

    const stageTimer1 = window.setTimeout(() => {
      setProgressLabel('Step 2/3 · Structuring Appendix IV activities and teaching steps...');
    }, 3200);
    const stageTimer2 = window.setTimeout(() => {
      setProgressLabel('Step 3/3 · Creating interactive SVG diagrams, audio script, and quiz...');
    }, 7500);

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          metadata: payload.metadata,
          rawText: payload.rawText,
          webUrl: payload.webUrl,
          driveUrl: payload.driveUrl,
          files: payload.files.map((f) => ({
            name: f.name,
            mimeType: f.mimeType,
            base64: f.base64,
            extractedText: f.extractedText,
          })),
          customFrameworkText: payload.customFrameworkText,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        setErrorMessage(
          data.error ||
            'Unable to generate the lesson plan right now. You can load the Sample Lesson for an instant demo.'
        );
        return;
      }

      if (data.lessonPackage) {
        setActiveLesson(data.lessonPackage);
        setShowInputStudio(false);
        setNoticeBanner(
          `Generated "${data.lessonPackage.lessonPlan.header.lessonTitle}" strictly following Official Dispatch 5512 (Appendix IV).`
        );
        window.setTimeout(scrollToWorkspace, 120);
      }
    } catch {
      setErrorMessage(
        'Network request failed while contacting the lesson generator. Click "Load Sample Lesson" to continue demonstrating with Lesson 9.'
      );
    } finally {
      window.clearTimeout(stageTimer1);
      window.clearTimeout(stageTimer2);
      setIsGenerating(false);
      setProgressLabel('');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F6F9] text-[#0F172A]">
      {/* Strict 3-Zone Top Bar */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="text-lg font-bold tracking-tight text-[#0F2B4C] whitespace-nowrap shrink-0"
          >
            Informatics 5512
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a
              href="#input-studio"
              onClick={() => setShowInputStudio(true)}
              className="hover:text-[#0F2B4C] transition-colors whitespace-nowrap shrink-0"
            >
              Input Studio
            </a>
            <a
              href="#diagrams"
              onClick={(e) => {
                if (role !== 'student') {
                  e.preventDefault();
                  setRole('student');
                  window.setTimeout(() => {
                    document.getElementById('diagrams')?.scrollIntoView({ behavior: 'smooth' });
                  }, 60);
                }
              }}
              className="hover:text-[#0F2B4C] transition-colors whitespace-nowrap shrink-0"
            >
              Diagrams
            </a>
            <a
              href="#media"
              onClick={(e) => {
                if (role !== 'student') {
                  e.preventDefault();
                  setRole('student');
                  window.setTimeout(() => {
                    document.getElementById('media')?.scrollIntoView({ behavior: 'smooth' });
                  }, 60);
                }
              }}
              className="hover:text-[#0F2B4C] transition-colors whitespace-nowrap shrink-0"
            >
              Multimedia
            </a>
            <a
              href="#quiz"
              className="hover:text-[#0F2B4C] transition-colors whitespace-nowrap shrink-0"
            >
              Quiz
            </a>
          </nav>

          <button
            type="button"
            onClick={handleLoadSampleLesson}
            className="px-4 py-2 text-xs font-semibold rounded-lg bg-[#0F2B4C] text-white hover:bg-[#1A3B63] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Load Sample Lesson
          </button>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Hero Band */}
        <section className="no-print bg-white border-b border-slate-200">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 lg:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
              <p className="text-xs font-semibold text-teal-700">
                Vietnam MOET Standard · Official Dispatch 5512/BGDĐT-GDTrH (Appendix IV)
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#0F2B4C] tracking-tight leading-[1.15]">
                Turn High School Informatics Textbooks into Ready-to-Teach Lesson Plans
              </h1>
              <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
                Upload textbook pages, Word documents, PDFs, or reference links for Grades 10, 11, or 12. Generate a compliant four-activity Lesson Plan, Word export, interactive SVG diagrams, audio summary, and dual-role quiz in one workspace.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleLoadSampleLesson}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg bg-teal-700 text-white hover:bg-teal-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <FileSpreadsheet className="w-4 h-4" />
                  Load Sample Lesson
                </button>
                <a
                  href="#input-studio"
                  onClick={() => setShowInputStudio(true)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-lg border border-slate-300 text-[#0F2B4C] hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
                >
                  Upload Your Lesson
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 pt-2">
                <span>Grades 10, 11 &amp; 12</span>
                <span aria-hidden="true">·</span>
                <span>Kết nối tri thức · Chân trời sáng tạo · Cánh diều</span>
                <span aria-hidden="true">·</span>
                <span>Word (.doc) export included</span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-xl overflow-hidden border border-slate-200 h-60 lg:h-full min-h-[240px] bg-slate-100">
                {!heroImgFailed ? (
                  <img
                    src={HERO_IMAGE_PATH}
                    alt="Clean teacher desk with textbook and laptop prepared for Informatics lesson planning"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[#0F2B4C] to-[#0F766E] flex items-center justify-center p-8 text-white">
                    <div className="text-center space-y-2">
                      <BookOpen className="w-10 h-10 mx-auto text-teal-200" />
                      <p className="text-base font-semibold">Official Dispatch 5512 Studio</p>
                      <p className="text-xs text-slate-200">Lesson Plans · Diagrams · Quizzes</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Main Workspace Container */}
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 space-y-8">
          {/* Collapsible Input Studio */}
          <div className="no-print space-y-3">
            <div className="flex items-center justify-between gap-4">
              <p className="text-xs text-slate-500 truncate">
                Active package:{' '}
                <strong className="text-[#0F2B4C]">{activeLesson.lessonPlan.header.lessonTitle}</strong>{' '}
                · {activeLesson.sourceLabel}
              </p>
              <button
                type="button"
                onClick={() => setShowInputStudio((s) => !s)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2B4C] hover:text-teal-800 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {showInputStudio ? (
                  <>
                    Hide Input Studio
                    <ChevronUp className="w-4 h-4" />
                  </>
                ) : (
                  <>
                    Open Input Studio
                    <ChevronDown className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>

            {showInputStudio && (
              <InputStudio
                onGenerate={handleGenerate}
                onLoadSample={handleLoadSampleLesson}
                isGenerating={isGenerating}
                progressLabel={progressLabel}
                errorMessage={errorMessage}
                onClearError={() => setErrorMessage('')}
              />
            )}
          </div>

          {noticeBanner && (
            <div className="no-print bg-[#F0FDFA] border border-teal-200 rounded-lg px-4 py-3 text-sm text-teal-950 flex items-center justify-between gap-3">
              <span>{noticeBanner}</span>
              <button
                type="button"
                onClick={() => setNoticeBanner('')}
                className="text-xs font-medium text-teal-800 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                Dismiss
              </button>
            </div>
          )}

          {/* Dual-Role Module Toolbar (Student vs Teacher) */}
          <div ref={workspaceRef} className="scroll-mt-24 space-y-6">
            <div className="no-print bg-white border border-slate-200 rounded-xl shadow-xs p-3 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-slate-500">Dual-Role Workspace</p>
                <p className="text-sm font-semibold text-[#0F2B4C]">
                  {role === 'student'
                    ? 'Student Module — Self-study summary, multimedia, diagrams & quiz (hints only)'
                    : 'Teacher Module — Official Dispatch 5512 plan, Word export & answer key'}
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Switch between Student Module and Teacher Module"
                className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start sm:self-center shrink-0"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={role === 'student'}
                  onClick={() => setRole('student')}
                  className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    role === 'student'
                      ? 'bg-[#0F2B4C] text-white shadow-xs'
                      : 'text-slate-600 hover:text-[#0F2B4C]'
                  }`}
                >
                  <GraduationCap className="w-4 h-4" />
                  Student Module
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={role === 'teacher'}
                  onClick={() => setRole('teacher')}
                  className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    role === 'teacher'
                      ? 'bg-teal-700 text-white shadow-xs'
                      : 'text-slate-600 hover:text-[#0F2B4C]'
                  }`}
                >
                  <BookOpen className="w-4 h-4" />
                  Teacher Module
                </button>
              </div>
            </div>

            {/* Role-Specific Primary View */}
            {role === 'student' ? (
              <div className="space-y-8">
                <StudentSummary lesson={activeLesson} />
                <MultimediaHub
                  video={activeLesson.video}
                  audioSections={activeLesson.audioSections}
                />
                <LessonDiagrams diagrams={activeLesson.diagrams} />
                <QuizModule questions={activeLesson.quiz} role="student" />
              </div>
            ) : (
              <div className="space-y-8">
                <TeacherLessonPlan lesson={activeLesson} />
                <QuizModule questions={activeLesson.quiz} role="teacher" />
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Quiet Footer */}
      <footer className="no-print border-t border-slate-200 bg-white mt-12">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-500">
          <p>
            Informatics 5512 · Built for Vietnamese High School Informatics (Grades 10–12)
          </p>
          <p>Aligned with Official Dispatch 5512/BGDĐT-GDTrH — Appendix IV</p>
        </div>
      </footer>
    </div>
  );
}
