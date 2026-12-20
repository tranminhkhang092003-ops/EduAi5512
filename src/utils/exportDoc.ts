import { LessonPackage } from '../types/lesson';

function escapeHtml(text: string): string {
  return String(text ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function exportLessonPlanToDoc(
  lesson: LessonPackage,
  includeAnswerKey = true
): void {
  const { lessonPlan, quiz } = lesson;
  const { header, objectives, equipmentAndMaterials, teachingProgression } = lessonPlan;
  const LETTERS = ['A', 'B', 'C', 'D'];

  const renderList = (items: string[]) =>
    `<ul style="margin:4pt 0 6pt 18pt;padding:0;">${items
      .map((item) => `<li style="margin-bottom:3pt;line-height:1.45;">${escapeHtml(item)}</li>`)
      .join('')}</ul>`;

  const activitiesHtml = teachingProgression
    .map(
      (act) => `
      <div style="margin-top:14pt;page-break-inside:avoid;">
        <h3 style="font-size:12pt;color:#0F2B4C;margin:0 0 2pt 0;font-weight:bold;">
          ${escapeHtml(act.title)}
          <span style="font-weight:normal;font-style:italic;color:#475569;font-size:10.5pt;">(${act.durationMinutes} minutes)</span>
        </h3>
        <p style="margin:0 0 6pt 0;font-size:9.5pt;font-style:italic;color:#475569;">${escapeHtml(act.vietnameseTitle)}</p>

        <p style="margin:3pt 0;"><strong>a) Objective (Mục tiêu):</strong> ${escapeHtml(act.objective)}</p>
        <p style="margin:3pt 0;"><strong>b) Content (Nội dung):</strong> ${escapeHtml(act.content)}</p>
        <p style="margin:3pt 0 6pt 0;"><strong>c) Expected Product (Sản phẩm):</strong> ${escapeHtml(act.expectedProduct)}</p>
        <p style="margin:3pt 0 4pt 0;"><strong>d) Implementation Organization (Tổ chức thực hiện):</strong></p>

        <table style="width:100%;border-collapse:collapse;font-size:10pt;margin-bottom:8pt;">
          <thead>
            <tr style="background-color:#EFF4F9;color:#0F2B4C;">
              <th style="border:1px solid #94A3B8;padding:6pt;text-align:left;width:22%;">Implementation Step</th>
              <th style="border:1px solid #94A3B8;padding:6pt;text-align:left;width:39%;">Teacher Actions</th>
              <th style="border:1px solid #94A3B8;padding:6pt;text-align:left;width:39%;">Student Actions</th>
            </tr>
          </thead>
          <tbody>
            ${act.implementationSteps
              .map(
                (st) => `
                <tr>
                  <td style="border:1px solid #94A3B8;padding:6pt;font-weight:bold;vertical-align:top;color:#0F2B4C;">
                    ${escapeHtml(st.stepTitle)}
                    ${
                      st.keyNote
                        ? `<div style="font-weight:normal;font-style:italic;color:#475569;font-size:9pt;margin-top:4pt;">Note: ${escapeHtml(st.keyNote)}</div>`
                        : ''
                    }
                  </td>
                  <td style="border:1px solid #94A3B8;padding:6pt;vertical-align:top;line-height:1.4;">${escapeHtml(st.teacherAction)}</td>
                  <td style="border:1px solid #94A3B8;padding:6pt;vertical-align:top;line-height:1.4;">${escapeHtml(st.studentAction)}</td>
                </tr>`
              )
              .join('')}
          </tbody>
        </table>
      </div>`
    )
    .join('');

  const answerKeyHtml = includeAnswerKey
    ? `
      <div style="page-break-before:always;margin-top:18pt;">
        <h2 style="font-size:13pt;color:#0F2B4C;border-bottom:1.5px solid #0F2B4C;padding-bottom:3pt;margin-bottom:8pt;">
          APPENDIX: TEACHER ANSWER KEY &amp; PEDAGOGICAL GUIDE
        </h2>
        <table style="width:100%;border-collapse:collapse;font-size:10pt;">
          <thead>
            <tr style="background-color:#EFF4F9;color:#0F2B4C;">
              <th style="border:1px solid #94A3B8;padding:6pt;text-align:left;width:8%;">No.</th>
              <th style="border:1px solid #94A3B8;padding:6pt;text-align:left;width:12%;">Level</th>
              <th style="border:1px solid #94A3B8;padding:6pt;text-align:left;width:36%;">Question &amp; Options</th>
              <th style="border:1px solid #94A3B8;padding:6pt;text-align:left;width:14%;">Answer</th>
              <th style="border:1px solid #94A3B8;padding:6pt;text-align:left;width:30%;">Pedagogical Explanation</th>
            </tr>
          </thead>
          <tbody>
            ${quiz
              .map(
                (q) => `
              <tr>
                <td style="border:1px solid #94A3B8;padding:6pt;vertical-align:top;font-weight:bold;">${q.number}</td>
                <td style="border:1px solid #94A3B8;padding:6pt;vertical-align:top;">${escapeHtml(q.cognitiveLevel)}</td>
                <td style="border:1px solid #94A3B8;padding:6pt;vertical-align:top;">
                  <div style="font-weight:bold;margin-bottom:4pt;">${escapeHtml(q.question)}</div>
                  ${q.options
                    .map(
                      (opt, idx) =>
                        `<div style="margin-bottom:2pt;${idx === q.correctIndex ? 'color:#0F766E;font-weight:bold;' : 'color:#334155;'}">${LETTERS[idx]}. ${escapeHtml(opt)}</div>`
                    )
                    .join('')}
                </td>
                <td style="border:1px solid #94A3B8;padding:6pt;vertical-align:top;font-weight:bold;color:#0F766E;">
                  ${LETTERS[q.correctIndex]}. ${escapeHtml(q.options[q.correctIndex])}
                </td>
                <td style="border:1px solid #94A3B8;padding:6pt;vertical-align:top;line-height:1.4;">${escapeHtml(q.explanation)}</td>
              </tr>`
              )
              .join('')}
          </tbody>
        </table>
      </div>`
    : '';

  const htmlDocument = `<!DOCTYPE html>
<html xmlns:o="urn:schemas-microsoft-com:office:office"
      xmlns:w="urn:schemas-microsoft-com:office:word"
      xmlns="http://www.w3.org/TR/REC-html40">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(header.lessonTitle)} — Official Dispatch 5512</title>
  <!--[if gte mso 9]>
  <xml>
    <w:WordDocument>
      <w:View>Print</w:View>
      <w:Zoom>100</w:Zoom>
      <w:DoNotOptimizeForBrowser/>
    </w:WordDocument>
  </xml>
  <![endif]-->
  <style>
    @page {
      size: A4 portrait;
      margin: 1.8cm 1.8cm 1.8cm 2cm;
    }
    body {
      font-family: "Times New Roman", Times, Georgia, serif;
      font-size: 11pt;
      color: #0F172A;
      line-height: 1.45;
    }
  </style>
</head>
<body>
  <table style="width:100%;border-collapse:collapse;margin-bottom:14pt;">
    <tr>
      <td style="width:50%;vertical-align:top;font-size:10.5pt;">
        <div><strong>School:</strong> ${escapeHtml(header.school)}</div>
        <div><strong>Department:</strong> ${escapeHtml(header.department)}</div>
      </td>
      <td style="width:50%;vertical-align:top;text-align:right;font-size:10.5pt;">
        <div><strong>Teacher:</strong> ${escapeHtml(header.teacherName)}</div>
        <div><strong>Academic Year:</strong> ${escapeHtml(header.academicYear)}</div>
      </td>
    </tr>
  </table>

  <div style="text-align:center;margin:10pt 0 14pt 0;border-bottom:2px solid #0F2B4C;padding-bottom:10pt;">
    <div style="font-size:9.5pt;color:#475569;margin-bottom:4pt;">
      Standardized Lesson Plan — Official Dispatch 5512/BGDĐT-GDTrH (Appendix IV)
    </div>
    <h1 style="font-size:16pt;color:#0F2B4C;margin:0 0 4pt 0;">${escapeHtml(header.lessonTitle)}</h1>
    <div style="font-size:10.5pt;color:#334155;">
      ${escapeHtml(header.subjectAndGrade)} &nbsp;|&nbsp; Textbook: ${escapeHtml(header.textbookSeries)} &nbsp;|&nbsp; Duration: ${escapeHtml(header.duration)}
    </div>
  </div>

  <h2 style="font-size:12.5pt;color:#0F2B4C;margin:12pt 0 6pt 0;">I. Objectives (Mục tiêu)</h2>
  <p style="margin:4pt 0 2pt 0;"><strong>1. Knowledge:</strong></p>
  ${renderList(objectives.knowledge)}
  <p style="margin:4pt 0 2pt 0;"><strong>2. Competencies:</strong></p>
  <p style="margin:2pt 0 2pt 10pt;"><em>General competencies:</em></p>
  ${renderList(objectives.competencies.general)}
  <p style="margin:2pt 0 2pt 10pt;"><em>Subject-specific Informatics competencies:</em></p>
  ${renderList(objectives.competencies.subjectSpecific)}
  <p style="margin:4pt 0 2pt 0;"><strong>3. Qualities:</strong></p>
  ${renderList(objectives.qualities)}

  <h2 style="font-size:12.5pt;color:#0F2B4C;margin:12pt 0 6pt 0;">II. Teaching Equipment &amp; Learning Materials (Thiết bị dạy học và học liệu)</h2>
  <p style="margin:4pt 0 2pt 0;"><strong>For Teacher:</strong></p>
  ${renderList(equipmentAndMaterials.teacher)}
  <p style="margin:4pt 0 2pt 0;"><strong>For Students:</strong></p>
  ${renderList(equipmentAndMaterials.students)}

  <h2 style="font-size:12.5pt;color:#0F2B4C;margin:14pt 0 4pt 0;">III. Teaching Progression (Tiến trình dạy học)</h2>
  ${activitiesHtml}

  ${answerKeyHtml}

  <table style="width:100%;border-collapse:collapse;margin-top:24pt;font-size:10.5pt;">
    <tr>
      <td style="width:50%;text-align:center;vertical-align:top;">
        <div><strong>Department Head Approval</strong></div>
        <div style="font-style:italic;color:#64748B;margin-top:4pt;">(Signature &amp; Full Name)</div>
        <div style="height:46pt;"></div>
      </td>
      <td style="width:50%;text-align:center;vertical-align:top;">
        <div><strong>Prepared by Teacher</strong></div>
        <div style="font-style:italic;color:#64748B;margin-top:4pt;">(Signature &amp; Full Name)</div>
        <div style="height:46pt;"></div>
        <div>${escapeHtml(header.teacherName)}</div>
      </td>
    </tr>
  </table>
</body>
</html>`;

  const blob = new Blob(['\ufeff', htmlDocument], {
    type: 'application/msword;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const safeSlug = header.lessonTitle
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);

  const link = document.createElement('a');
  link.href = url;
  link.download = `${safeSlug || 'lesson-plan'}-5512.doc`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
