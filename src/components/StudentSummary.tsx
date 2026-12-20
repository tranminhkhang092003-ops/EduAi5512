import React, { useState } from 'react';
import { BookOpen, CheckSquare, Square, Lightbulb, ShieldCheck } from 'lucide-react';
import { LessonPackage } from '../types/lesson';

interface StudentSummaryProps {
  lesson: LessonPackage;
}

export const StudentSummary: React.FC<StudentSummaryProps> = ({ lesson }) => {
  const { studentSummary, lessonPlan } = lesson;
  const [checkedSteps, setCheckedSteps] = useState<Record<number, boolean>>({});

  const toggleStep = (index: number) => {
    setCheckedSteps((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  return (
    <section className="bg-white border border-slate-200 rounded-xl shadow-xs p-6 lg:p-8 space-y-8">
      {/* Lesson Intro Header */}
      <div className="border-b border-slate-200 pb-6">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-2">
          <span>{lessonPlan.header.subjectAndGrade}</span>
          <span aria-hidden="true">·</span>
          <span>{lessonPlan.header.textbookSeries}</span>
          <span aria-hidden="true">·</span>
          <span>{lessonPlan.header.duration}</span>
        </div>
        <h2 className="text-2xl lg:text-3xl font-semibold text-[#0F2B4C] tracking-tight mb-3">
          {lessonPlan.header.lessonTitle}
        </h2>
        <p className="text-base text-slate-700 leading-relaxed max-w-3xl">
          {studentSummary.overview}
        </p>
      </div>

      {/* Key Takeaways + Practice Checklist */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-4">
          <h3 className="text-lg font-semibold text-[#0F2B4C] flex items-center gap-2">
            <Lightbulb className="w-4.5 h-4.5 text-teal-700 shrink-0" />
            Key Takeaways to Remember
          </h3>
          <ul className="space-y-3">
            {studentSummary.keyTakeaways.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed bg-[#F8FAFC] border border-slate-200/80 rounded-lg px-4 py-3"
              >
                <span className="font-mono text-xs font-semibold text-teal-800 tabular-nums mt-0.5 shrink-0">
                  0{idx + 1}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <h3 className="text-lg font-semibold text-[#0F2B4C] flex items-center gap-2">
            <ShieldCheck className="w-4.5 h-4.5 text-teal-700 shrink-0" />
            Hands-On Practice Checklist
          </h3>
          <div className="border border-slate-200 rounded-lg divide-y divide-slate-100">
            {studentSummary.practiceSteps.map((step, idx) => {
              const done = Boolean(checkedSteps[idx]);
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => toggleStep(idx)}
                  className="w-full text-left flex items-start gap-3 p-4 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  {done ? (
                    <CheckSquare className="w-4.5 h-4.5 text-teal-700 shrink-0 mt-0.5" />
                  ) : (
                    <Square className="w-4.5 h-4.5 text-slate-400 shrink-0 mt-0.5" />
                  )}
                  <div className="space-y-0.5">
                    <p
                      className={`text-sm font-semibold ${
                        done ? 'text-teal-800 line-through' : 'text-[#0F2B4C]'
                      }`}
                    >
                      {step.step}
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed">{step.detail}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Core Vocabulary Grid */}
      <div className="pt-6 border-t border-slate-200 space-y-4">
        <h3 className="text-lg font-semibold text-[#0F2B4C] flex items-center gap-2">
          <BookOpen className="w-4.5 h-4.5 text-teal-700 shrink-0" />
          Core Vocabulary
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {studentSummary.vocabulary.map((v) => (
            <div key={v.term} className="bg-[#F8FAFC] border border-slate-200/80 rounded-lg p-4">
              <p className="text-sm font-semibold text-[#0F2B4C] mb-1">{v.term}</p>
              <p className="text-xs text-slate-600 leading-relaxed">{v.definition}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
