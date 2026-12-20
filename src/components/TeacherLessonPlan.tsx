import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Download, Printer, FileCheck2 } from 'lucide-react';
import { LessonPackage } from '../types/lesson';
import { exportLessonPlanToDoc } from '../utils/exportDoc';

interface TeacherLessonPlanProps {
  lesson: LessonPackage;
}

export const TeacherLessonPlan: React.FC<TeacherLessonPlanProps> = ({ lesson }) => {
  const { lessonPlan } = lesson;
  const { header, objectives, equipmentAndMaterials, teachingProgression } = lessonPlan;
  const [includeAnswerKey, setIncludeAnswerKey] = useState(true);
  const [expandedActivities, setExpandedActivities] = useState<Record<number, boolean>>({
    1: true,
    2: true,
    3: true,
    4: true,
  });

  const toggleActivity = (num: number) => {
    setExpandedActivities((prev) => ({ ...prev, [num]: !prev[num] }));
  };

  const handleDownloadDoc = () => {
    exportLessonPlanToDoc(lesson, includeAnswerKey);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <section className="space-y-4">
      {/* Export & Action Toolbar */}
      <div className="no-print bg-white border border-slate-200 rounded-xl shadow-xs px-5 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <FileCheck2 className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-[#0F2B4C]">
              Official Dispatch 5512/BGDĐT-GDTrH — Appendix IV
            </p>
            <p className="text-xs text-slate-600">
              Complete standardized lesson plan ready for classroom delivery, inspection, or Word export.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <label className="inline-flex items-center gap-2 text-xs text-slate-700 cursor-pointer select-none whitespace-nowrap">
            <input
              type="checkbox"
              checked={includeAnswerKey}
              onChange={(e) => setIncludeAnswerKey(e.target.checked)}
              className="rounded border-slate-300 text-teal-700 focus:ring-teal-600"
            />
            Include Teacher Answer Key
          </label>
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            Print
          </button>
          <button
            type="button"
            onClick={handleDownloadDoc}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-[#0F2B4C] text-white hover:bg-[#1A3B63] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            Download Lesson Plan (.doc)
          </button>
        </div>
      </div>

      {/* Publication-Grade A4 Document Sheet */}
      <article className="print-sheet bg-white border border-slate-200 rounded-xl shadow-xs p-6 sm:p-10 lg:p-12 font-serif text-[#0F172A]">
        {/* Administrative Two-Column Header */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm pb-6 border-b-2 border-[#0F2B4C]">
          <div className="space-y-1">
            <p>
              <span className="font-semibold">School:</span> {header.school}
            </p>
            <p>
              <span className="font-semibold">Department:</span> {header.department}
            </p>
          </div>
          <div className="space-y-1 sm:text-right">
            <p>
              <span className="font-semibold">Teacher Name:</span> {header.teacherName}
            </p>
            <p>
              <span className="font-semibold">Academic Year:</span> {header.academicYear}
            </p>
          </div>
        </div>

        {/* Title Block */}
        <header className="text-center py-7 border-b border-slate-200 font-sans">
          <p className="text-xs font-medium text-teal-800 mb-2">
            Lesson Plan (Kế hoạch bài dạy) · Official Dispatch 5512/BGDĐT-GDTrH — Appendix IV
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0F2B4C] tracking-tight mb-2">
            {header.lessonTitle}
          </h2>
          <p className="text-sm text-slate-600 tabular-nums">
            {header.subjectAndGrade}
            <span className="mx-2 text-slate-300">·</span>
            {header.textbookSeries}
            <span className="mx-2 text-slate-300">·</span>
            Duration: {header.duration}
          </p>
        </header>

        {/* Section I: Objectives */}
        <section className="py-7 border-b border-slate-200 space-y-5">
          <h3 className="text-lg font-bold text-[#0F2B4C] font-sans">
            I. Objectives <span className="font-normal text-slate-500 text-base">(Mục tiêu)</span>
          </h3>

          <div className="space-y-2 text-[15px] leading-relaxed">
            <h4 className="font-semibold text-[#0F2B4C] font-sans text-sm">1. Knowledge</h4>
            <ul className="list-disc pl-6 space-y-1.5 text-slate-800">
              {objectives.knowledge.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="space-y-3 text-[15px] leading-relaxed">
            <h4 className="font-semibold text-[#0F2B4C] font-sans text-sm">2. Competencies</h4>
            <div className="pl-3 space-y-3">
              <div>
                <p className="italic font-semibold text-slate-700 text-sm mb-1">
                  a) General competencies:
                </p>
                <ul className="list-disc pl-6 space-y-1.5 text-slate-800">
                  {objectives.competencies.general.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="italic font-semibold text-slate-700 text-sm mb-1">
                  b) Subject-specific Informatics competencies:
                </p>
                <ul className="list-disc pl-6 space-y-1.5 text-slate-800">
                  {objectives.competencies.subjectSpecific.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="space-y-2 text-[15px] leading-relaxed">
            <h4 className="font-semibold text-[#0F2B4C] font-sans text-sm">3. Qualities</h4>
            <ul className="list-disc pl-6 space-y-1.5 text-slate-800">
              {objectives.qualities.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Section II: Equipment */}
        <section className="py-7 border-b border-slate-200 space-y-4">
          <h3 className="text-lg font-bold text-[#0F2B4C] font-sans">
            II. Teaching Equipment & Learning Materials{' '}
            <span className="font-normal text-slate-500 text-base">
              (Thiết bị dạy học và học liệu)
            </span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-[15px] leading-relaxed">
            <div>
              <h4 className="font-semibold text-[#0F2B4C] font-sans text-sm mb-2">For Teacher</h4>
              <ul className="list-disc pl-5 space-y-1.5 text-slate-800">
                {equipmentAndMaterials.teacher.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-[#0F2B4C] font-sans text-sm mb-2">For Students</h4>
              <ul className="list-disc pl-5 space-y-1.5 text-slate-800">
                {equipmentAndMaterials.students.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Section III: Teaching Progression */}
        <section className="pt-7 space-y-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-lg font-bold text-[#0F2B4C] font-sans">
              III. Teaching Progression{' '}
              <span className="font-normal text-slate-500 text-base">(Tiến trình dạy học)</span>
            </h3>
            <span className="font-mono text-xs text-slate-500 tabular-nums">
              {teachingProgression.reduce((acc, a) => acc + (a.durationMinutes || 0), 0)} min total · 4 required activities
            </span>
          </div>

          <div className="space-y-6">
            {teachingProgression.map((act) => {
              const isOpen = expandedActivities[act.activityNumber] !== false;
              return (
                <div
                  key={act.activityNumber}
                  className="dispatch-activity border border-slate-200 rounded-lg overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => toggleActivity(act.activityNumber)}
                    className="w-full text-left bg-[#EFF4F9] hover:bg-[#E4ECF5] px-5 py-3.5 flex items-center justify-between gap-4 transition-colors font-sans cursor-pointer"
                  >
                    <div>
                      <p className="text-sm sm:text-base font-bold text-[#0F2B4C]">
                        {act.title}
                      </p>
                      <p className="text-xs text-slate-600 italic mt-0.5">
                        {act.vietnameseTitle}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="font-mono text-xs font-semibold text-teal-800 tabular-nums whitespace-nowrap">
                        {act.durationMinutes} min
                      </span>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-[#0F2B4C]" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-[#0F2B4C]" />
                      )}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="p-5 sm:p-6 space-y-4 text-[15px] leading-relaxed">
                      <p>
                        <strong className="font-sans text-sm text-[#0F2B4C]">
                          a) Objective (Mục tiêu):{' '}
                        </strong>
                        <span className="text-slate-800">{act.objective}</span>
                      </p>
                      <p>
                        <strong className="font-sans text-sm text-[#0F2B4C]">
                          b) Content (Nội dung):{' '}
                        </strong>
                        <span className="text-slate-800">{act.content}</span>
                      </p>
                      <p>
                        <strong className="font-sans text-sm text-[#0F2B4C]">
                          c) Expected Product (Sản phẩm):{' '}
                        </strong>
                        <span className="text-slate-800">{act.expectedProduct}</span>
                      </p>

                      <div className="pt-1 space-y-2">
                        <p className="font-sans text-sm font-bold text-[#0F2B4C]">
                          d) Implementation Organization (Tổ chức thực hiện):
                        </p>
                        <div className="overflow-x-auto">
                          <table className="dispatch-table text-sm font-sans">
                            <thead>
                              <tr className="bg-[#F8FAFC] text-[#0F2B4C] text-xs font-semibold">
                                <th className="text-left w-[22%]">Implementation Step</th>
                                <th className="text-left w-[39%]">Teacher Actions</th>
                                <th className="text-left w-[39%]">Student Actions</th>
                              </tr>
                            </thead>
                            <tbody className="text-slate-800 leading-relaxed">
                              {act.implementationSteps.map((st, sIdx) => (
                                <tr key={sIdx}>
                                  <td className="font-semibold text-[#0F2B4C]">
                                    <div>{st.stepTitle}</div>
                                    {st.keyNote && (
                                      <p className="font-normal italic text-xs text-slate-500 mt-1.5">
                                        Note: {st.keyNote}
                                      </p>
                                    )}
                                  </td>
                                  <td>{st.teacherAction}</td>
                                  <td>{st.studentAction}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Signatures Footer */}
        <footer className="mt-10 pt-8 border-t border-slate-200 grid grid-cols-2 gap-6 text-center text-sm font-sans">
          <div>
            <p className="font-semibold text-[#0F2B4C]">Department Head Approval</p>
            <p className="text-xs italic text-slate-500 mt-1">(Signature & Full Name)</p>
            <div className="h-12" />
          </div>
          <div>
            <p className="font-semibold text-[#0F2B4C]">Prepared by Teacher</p>
            <p className="text-xs italic text-slate-500 mt-1">(Signature & Full Name)</p>
            <div className="h-12" />
            <p className="text-xs text-slate-700">{header.teacherName}</p>
          </div>
        </footer>
      </article>
    </section>
  );
};
