import React, { useState } from 'react';
import { CheckCircle2, Eye, EyeOff, HelpCircle, RotateCcw, BookOpenCheck, Lock } from 'lucide-react';
import { QuizQuestion, UserRole } from '../types/lesson';

interface QuizModuleProps {
  questions: QuizQuestion[];
  role: UserRole;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export const QuizModule: React.FC<QuizModuleProps> = ({ questions, role }) => {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [revealedHints, setRevealedHints] = useState<Record<string, boolean>>({});

  const toggleHint = (id: string) => {
    setRevealedHints((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const selectOption = (id: string, optIdx: number) => {
    if (role !== 'student') return;
    setSelectedAnswers((prev) => ({ ...prev, [id]: optIdx }));
  };

  const resetQuiz = () => {
    setSelectedAnswers({});
    setRevealedHints({});
  };

  const answeredCount = questions.filter((q) => selectedAnswers[q.id] !== undefined).length;

  return (
    <section id="quiz" className="bg-white border border-slate-200 rounded-xl shadow-xs p-6 lg:p-8 scroll-mt-24">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 mb-6 border-b border-slate-200">
        <div>
          <p className="text-xs font-medium text-teal-700 mb-1">
            {role === 'teacher'
              ? 'Teacher’s Guide · Complete Answer Key'
              : 'Self-Study Check · Student Practice Mode'}
          </p>
          <h3 className="text-xl font-semibold text-[#0F2B4C] tracking-tight">
            {role === 'teacher'
              ? 'Teacher Answer Key & Pedagogical Explanations'
              : 'Interactive Multiple-Choice Quiz'}
          </h3>
          <p className="text-sm text-slate-600 mt-1">
            {role === 'teacher'
              ? 'Review all questions with highlighted correct answers, cognitive levels, student hints, and classroom explanations.'
              : 'Select your best choice for each question and use "Show Hint" whenever you need guidance. Answer keys and explanations remain hidden in Student Mode.'}
          </p>
        </div>

        {role === 'student' ? (
          <div className="flex items-center gap-3 self-start sm:self-center shrink-0">
            <span className="text-xs font-mono tabular-nums text-slate-600 whitespace-nowrap">
              {answeredCount} / {questions.length} answered
            </span>
            <button
              type="button"
              onClick={resetQuiz}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>
        ) : (
          <div className="inline-flex items-center gap-1.5 text-xs font-medium text-teal-800 whitespace-nowrap shrink-0">
            <BookOpenCheck className="w-4 h-4" />
            {questions.length} items with key
          </div>
        )}
      </div>

      {role === 'student' && (
        <div className="mb-6 flex items-start gap-2.5 bg-[#F8FAFC] border border-slate-200 rounded-lg px-4 py-3 text-xs text-slate-600">
          <Lock className="w-4 h-4 text-[#0F2B4C] shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <strong className="text-[#0F2B4C]">Student Mode privacy active:</strong> Correct answers and teacher explanations are strictly hidden here. Use the <span className="font-medium text-slate-800">Show Hint</span> buttons to guide your thinking, then check with your teacher (or switch to the Teacher Module) to review solutions.
          </p>
        </div>
      )}

      <div className="space-y-6">
        {questions.map((q) => {
          const isHintOpen = Boolean(revealedHints[q.id]);
          const chosenIdx = selectedAnswers[q.id];

          return (
            <article
              key={q.id}
              className="border border-slate-200 rounded-xl p-5 bg-[#FCFDFE]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="font-mono font-semibold text-[#0F2B4C] tabular-nums">
                    Question {q.number}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{q.cognitiveLevel}</span>
                </div>

                {role === 'student' && (
                  <button
                    type="button"
                    onClick={() => toggleHint(q.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border border-teal-600/30 bg-white text-teal-800 hover:bg-teal-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {isHintOpen ? (
                      <>
                        <EyeOff className="w-3.5 h-3.5" />
                        Hide Hint
                      </>
                    ) : (
                      <>
                        <Eye className="w-3.5 h-3.5" />
                        Show Hint
                      </>
                    )}
                  </button>
                )}
              </div>

              <h4 className="text-base font-semibold text-[#0F172A] leading-snug mb-4">
                {q.question}
              </h4>

              {/* Options */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {q.options.map((opt, idx) => {
                  if (role === 'student') {
                    const isPicked = chosenIdx === idx;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => selectOption(q.id, idx)}
                        aria-pressed={isPicked}
                        className={`flex items-start gap-3 text-left px-4 py-3 rounded-lg border text-sm transition-colors cursor-pointer ${
                          isPicked
                            ? 'bg-[#EFF4F9] border-[#0F2B4C] text-[#0F2B4C] font-medium'
                            : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                        }`}
                      >
                        <span
                          className={`font-mono text-xs font-semibold w-6 h-6 rounded-md flex items-center justify-center shrink-0 mt-0.5 ${
                            isPicked
                              ? 'bg-[#0F2B4C] text-white'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {OPTION_LETTERS[idx]}
                        </span>
                        <span className="leading-relaxed">{opt}</span>
                      </button>
                    );
                  }

                  // Teacher Mode: Strictly highlight correct option with text + icon
                  const isCorrect = idx === q.correctIndex;
                  return (
                    <div
                      key={idx}
                      className={`flex items-start gap-3 px-4 py-3 rounded-lg border text-sm ${
                        isCorrect
                          ? 'bg-[#F0FDFA] border-teal-600 text-slate-900 font-medium'
                          : 'bg-white border-slate-200 text-slate-600'
                      }`}
                    >
                      <span
                        className={`font-mono text-xs font-semibold w-6 h-6 rounded-md flex items-center justify-center shrink-0 mt-0.5 ${
                          isCorrect
                            ? 'bg-teal-700 text-white'
                            : 'bg-slate-100 text-slate-500'
                        }`}
                      >
                        {OPTION_LETTERS[idx]}
                      </span>
                      <div className="flex-1 space-y-1">
                        <span className="leading-relaxed block">{opt}</span>
                        {isCorrect && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-teal-800">
                            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                            Correct Answer
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Student Hint Drawer */}
              {role === 'student' && isHintOpen && (
                <div className="mt-4 flex items-start gap-2.5 bg-[#FFFBEB] border border-amber-200 rounded-lg px-4 py-3 text-sm text-amber-950">
                  <HelpCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                  <p className="leading-relaxed">
                    <span className="font-semibold">Hint: </span>
                    {q.hint}
                  </p>
                </div>
              )}

              {/* Teacher Guide Explanation */}
              {role === 'teacher' && (
                <div className="mt-4 pt-4 border-t border-slate-200 space-y-2.5">
                  <p className="text-xs text-slate-500 leading-relaxed">
                    <strong className="text-slate-700">Student hint provided:</strong> {q.hint}
                  </p>
                  <div className="bg-[#EFF4F9] rounded-lg px-4 py-3 text-sm text-slate-800">
                    <p className="text-xs font-semibold text-[#0F2B4C] mb-1">
                      Pedagogical Explanation
                    </p>
                    <p className="leading-relaxed">{q.explanation}</p>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
};
