import dotenv from 'dotenv';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import mammoth from 'mammoth';
import { GoogleGenAI } from '@google/genai';
import { DISPATCH_5512_SYSTEM_INSTRUCTION } from './src/data/dispatch5512Framework.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const MODEL_NAME = 'gemini-helium';

const ALLOWED_BINARY_MIMES = new Set([
  'application/pdf',
  'image/png',
  'image/jpeg',
  'image/webp',
]);

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('MISSING_API_KEY');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

function isSafePublicUrl(rawUrl: string): boolean {
  const trimmed = rawUrl.trim();
  if (!trimmed) return false;
  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return false;
  }
  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    return false;
  }
  const host = parsed.hostname.toLowerCase();
  if (
    host === 'localhost' ||
    host === '0.0.0.0' ||
    host === '::1' ||
    host.endsWith('.local') ||
    host.endsWith('.internal') ||
    /^127\./.test(host) ||
    /^10\./.test(host) ||
    /^169\.254\./.test(host) ||
    /^192\.168\./.test(host) ||
    /^172\.(1[6-9]|2\d|3[0-1])\./.test(host)
  ) {
    return false;
  }
  return true;
}

const LESSON_PACKAGE_SCHEMA = {
  type: 'object',
  properties: {
    lessonPlan: {
      type: 'object',
      properties: {
        header: {
          type: 'object',
          properties: {
            school: { type: 'string' },
            department: { type: 'string' },
            teacherName: { type: 'string' },
            lessonTitle: { type: 'string' },
            subjectAndGrade: { type: 'string' },
            textbookSeries: { type: 'string' },
            duration: { type: 'string' },
            academicYear: { type: 'string' },
          },
          required: [
            'school',
            'department',
            'teacherName',
            'lessonTitle',
            'subjectAndGrade',
            'textbookSeries',
            'duration',
            'academicYear',
          ],
        },
        objectives: {
          type: 'object',
          properties: {
            knowledge: { type: 'array', items: { type: 'string' } },
            competencies: {
              type: 'object',
              properties: {
                general: { type: 'array', items: { type: 'string' } },
                subjectSpecific: { type: 'array', items: { type: 'string' } },
              },
              required: ['general', 'subjectSpecific'],
            },
            qualities: { type: 'array', items: { type: 'string' } },
          },
          required: ['knowledge', 'competencies', 'qualities'],
        },
        equipmentAndMaterials: {
          type: 'object',
          properties: {
            teacher: { type: 'array', items: { type: 'string' } },
            students: { type: 'array', items: { type: 'string' } },
          },
          required: ['teacher', 'students'],
        },
        teachingProgression: {
          type: 'array',
          minItems: 4,
          maxItems: 4,
          items: {
            type: 'object',
            properties: {
              activityNumber: { type: 'integer' },
              title: { type: 'string' },
              vietnameseTitle: { type: 'string' },
              durationMinutes: { type: 'integer' },
              objective: { type: 'string' },
              content: { type: 'string' },
              expectedProduct: { type: 'string' },
              implementationSteps: {
                type: 'array',
                minItems: 4,
                maxItems: 4,
                items: {
                  type: 'object',
                  properties: {
                    stepTitle: { type: 'string' },
                    teacherAction: { type: 'string' },
                    studentAction: { type: 'string' },
                    keyNote: { type: 'string' },
                  },
                  required: ['stepTitle', 'teacherAction', 'studentAction'],
                },
              },
            },
            required: [
              'activityNumber',
              'title',
              'vietnameseTitle',
              'durationMinutes',
              'objective',
              'content',
              'expectedProduct',
              'implementationSteps',
            ],
          },
        },
      },
      required: ['header', 'objectives', 'equipmentAndMaterials', 'teachingProgression'],
    },
    studentSummary: {
      type: 'object',
      properties: {
        overview: { type: 'string' },
        keyTakeaways: { type: 'array', items: { type: 'string' } },
        vocabulary: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              term: { type: 'string' },
              definition: { type: 'string' },
            },
            required: ['term', 'definition'],
          },
        },
        practiceSteps: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              step: { type: 'string' },
              detail: { type: 'string' },
            },
            required: ['step', 'detail'],
          },
        },
      },
      required: ['overview', 'keyTakeaways', 'vocabulary', 'practiceSteps'],
    },
    diagrams: {
      type: 'object',
      properties: {
        conceptMapTitle: { type: 'string' },
        conceptMapSubtitle: { type: 'string' },
        conceptCenterLabel: { type: 'string' },
        concepts: {
          type: 'array',
          minItems: 4,
          maxItems: 6,
          items: {
            type: 'object',
            properties: {
              id: { type: 'string' },
              label: { type: 'string' },
              category: { type: 'string' },
              severity: { type: 'string', enum: ['High', 'Medium', 'Elevated'] },
              summary: { type: 'string' },
              example: { type: 'string' },
              prevention: { type: 'string' },
            },
            required: ['id', 'label', 'category', 'severity', 'summary', 'example', 'prevention'],
          },
        },
        comparisonTitle: { type: 'string' },
        comparisonSubtitle: { type: 'string' },
        comparisonRows: {
          type: 'array',
          minItems: 3,
          maxItems: 5,
          items: {
            type: 'object',
            properties: {
              name: { type: 'string' },
              subtype: { type: 'string' },
              hostDependency: {
                type: 'string',
                enum: ['Requires Host File', 'Standalone', 'Disguised App', 'Covert Monitor'],
              },
              spreadVector: { type: 'string' },
              stealthMechanism: { type: 'string' },
              primaryImpact: { type: 'string' },
              defenseTip: { type: 'string' },
              accentTone: { type: 'string', enum: ['navy', 'teal', 'amber', 'slate'] },
            },
            required: [
              'name',
              'subtype',
              'hostDependency',
              'spreadVector',
              'stealthMechanism',
              'primaryImpact',
              'defenseTip',
              'accentTone',
            ],
          },
        },
        practiceTitle: { type: 'string' },
        practiceSubtitle: { type: 'string' },
        practiceModes: {
          type: 'array',
          minItems: 3,
          maxItems: 3,
          items: {
            type: 'object',
            properties: {
              id: { type: 'string' },
              name: { type: 'string' },
              durationLabel: { type: 'string' },
              scopePercent: { type: 'integer' },
              depthPercent: { type: 'integer' },
              speedPercent: { type: 'integer' },
              whatItScans: { type: 'string' },
              whenToUse: { type: 'string' },
              navigationPath: { type: 'string' },
            },
            required: [
              'id',
              'name',
              'durationLabel',
              'scopePercent',
              'depthPercent',
              'speedPercent',
              'whatItScans',
              'whenToUse',
              'navigationPath',
            ],
          },
        },
      },
      required: [
        'conceptMapTitle',
        'conceptMapSubtitle',
        'conceptCenterLabel',
        'concepts',
        'comparisonTitle',
        'comparisonSubtitle',
        'comparisonRows',
        'practiceTitle',
        'practiceSubtitle',
        'practiceModes',
      ],
    },
    video: {
      type: 'object',
      properties: {
        title: { type: 'string' },
        description: { type: 'string' },
        suggestedUrl: { type: 'string' },
        storyboard: {
          type: 'array',
          minItems: 4,
          maxItems: 6,
          items: {
            type: 'object',
            properties: {
              chapter: { type: 'string' },
              durationSec: { type: 'integer' },
              headline: { type: 'string' },
              narration: { type: 'string' },
              bullets: { type: 'array', items: { type: 'string' } },
              visualTag: {
                type: 'string',
                enum: ['shield', 'risks', 'malware', 'defender', 'ethics'],
              },
            },
            required: ['chapter', 'durationSec', 'headline', 'narration', 'bullets', 'visualTag'],
          },
        },
      },
      required: ['title', 'description', 'suggestedUrl', 'storyboard'],
    },
    audioSections: {
      type: 'array',
      minItems: 3,
      maxItems: 5,
      items: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          title: { type: 'string' },
          text: { type: 'string' },
        },
        required: ['id', 'title', 'text'],
      },
    },
    quiz: {
      type: 'array',
      minItems: 5,
      maxItems: 8,
      items: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          number: { type: 'integer' },
          cognitiveLevel: {
            type: 'string',
            enum: ['Remember', 'Understand', 'Apply', 'Analyze'],
          },
          question: { type: 'string' },
          options: { type: 'array', minItems: 4, maxItems: 4, items: { type: 'string' } },
          correctIndex: { type: 'integer' },
          hint: { type: 'string' },
          explanation: { type: 'string' },
        },
        required: [
          'id',
          'number',
          'cognitiveLevel',
          'question',
          'options',
          'correctIndex',
          'hint',
          'explanation',
        ],
      },
    },
  },
  required: ['lessonPlan', 'studentSummary', 'diagrams', 'video', 'audioSections', 'quiz'],
};

const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '25mb' }));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, hasApiKey: Boolean(process.env.GEMINI_API_KEY) });
});

app.post('/api/extract-file', async (req, res) => {
  try {
    const { name, base64, mimeType } = req.body ?? {};
    if (typeof name !== 'string' || typeof base64 !== 'string' || !base64) {
      return res.status(400).json({ error: 'Invalid file payload.' });
    }
    const lowerName = name.toLowerCase();
    const buffer = Buffer.from(base64, 'base64');

    if (buffer.length > 10 * 1024 * 1024) {
      return res.status(413).json({ error: 'File exceeds the 10 MB limit.' });
    }

    if (
      lowerName.endsWith('.docx') ||
      mimeType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ) {
      const result = await mammoth.extractRawText({ buffer });
      const text = (result.value || '').trim();
      if (!text) {
        return res.status(422).json({
          error: 'No readable text found inside this .docx file. Try exporting it as PDF.',
        });
      }
      return res.json({ text, method: 'mammoth-docx' });
    }

    if (lowerName.endsWith('.txt') || lowerName.endsWith('.md')) {
      const text = buffer.toString('utf8').trim();
      return res.json({ text, method: 'utf8-text' });
    }

    if (lowerName.endsWith('.doc') || mimeType === 'application/msword') {
      // Legacy binary .doc: extract printable ASCII/UTF-8 runs as best-effort guidance
      const rawLatin = buffer.toString('latin1');
      const printableRuns = rawLatin.match(/[A-Za-z0-9À-ỹ.,;:!?'"()\-/\s]{20,}/g) ?? [];
      const cleaned = printableRuns.join(' ').replace(/\s+/g, ' ').trim().slice(0, 12000);
      if (cleaned.length > 120) {
        return res.json({
          text: cleaned,
          method: 'legacy-doc-heuristic',
          warning:
            'Legacy .doc detected. Text was partially extracted; for best accuracy, re-save as .docx or .pdf.',
        });
      }
      return res.status(422).json({
        error:
          'Legacy binary .doc files cannot be parsed directly in the browser. Please re-save as .docx or PDF and upload again.',
      });
    }

    return res.status(400).json({ error: 'Unsupported file format for text extraction.' });
  } catch (err) {
    console.error('File extraction error:', err);
    return res.status(500).json({ error: 'Could not extract text from the uploaded file.' });
  }
});

app.post('/api/generate', async (req, res) => {
  try {
    const {
      metadata,
      rawText = '',
      webUrl = '',
      driveUrl = '',
      files = [],
      customFrameworkText = '',
    } = req.body ?? {};

    const safeWebUrl = typeof webUrl === 'string' && webUrl.trim() ? webUrl.trim() : '';
    const safeDriveUrl = typeof driveUrl === 'string' && driveUrl.trim() ? driveUrl.trim() : '';

    if (safeWebUrl && !isSafePublicUrl(safeWebUrl)) {
      return res.status(400).json({ error: 'Please enter a valid public http(s) web URL.' });
    }
    if (safeDriveUrl && !isSafePublicUrl(safeDriveUrl)) {
      return res.status(400).json({ error: 'Please enter a valid public http(s) Google Drive URL.' });
    }

    const sanitizedText = typeof rawText === 'string' ? rawText.trim().slice(0, 40000) : '';
    const safeFiles = Array.isArray(files) ? files.slice(0, 5) : [];

    const hasContent =
      sanitizedText.length > 0 ||
      safeWebUrl.length > 0 ||
      safeDriveUrl.length > 0 ||
      safeFiles.length > 0;

    if (!hasContent) {
      return res.status(400).json({
        error:
          'Please provide textbook content (upload a PDF/image/Word file, enter a URL, or paste lesson text) or click "Load Sample Lesson".',
      });
    }

    const ai = getAiClient();

    // Optional Step A: Use Gemini url_context tool to fetch public URL text before structured JSON generation
    let urlExtractedContext = '';
    const urlsToFetch = [safeWebUrl, safeDriveUrl].filter(Boolean);
    if (urlsToFetch.length > 0) {
      try {
        const urlInteraction = await ai.interactions.create({
          model: MODEL_NAME,
          input: `Extract and summarize all key educational textbook content, headings, definitions, exercises, and practical instructions from the following URLs so a Vietnamese high school Informatics lesson plan can be built accurately. If a link requires sign-in or cannot be accessed, clearly note that.\n\nURLs:\n${urlsToFetch.join('\n')}`,
          tools: [{ type: 'url_context' }],
          store: false,
        });
        urlExtractedContext = (urlInteraction.output_text || '').trim().slice(0, 20000);
      } catch (urlErr) {
        console.warn('URL context fetch skipped:', urlErr);
      }
    }

    const contentBlocks: Array<
      | { type: 'text'; text: string }
      | { type: 'image'; mime_type: string; data: string }
      | { type: 'document'; mime_type: string; data: string }
    > = [];

    const fileTextSections: string[] = [];

    for (const file of safeFiles) {
      if (!file || typeof file !== 'object') continue;
      if (typeof file.extractedText === 'string' && file.extractedText.trim()) {
        fileTextSections.push(
          `--- Extracted from uploaded document: ${String(file.name || 'Document').slice(0, 120)} ---\n${file.extractedText.trim().slice(0, 18000)}`
        );
      } else if (
        typeof file.base64 === 'string' &&
        file.base64.length > 0 &&
        typeof file.mimeType === 'string' &&
        ALLOWED_BINARY_MIMES.has(file.mimeType)
      ) {
        const approxBytes = Math.ceil((file.base64.length * 3) / 4);
        if (approxBytes <= 10 * 1024 * 1024) {
          if (file.mimeType === 'application/pdf') {
            contentBlocks.push({
              type: 'document',
              mime_type: 'application/pdf',
              data: file.base64,
            });
          } else {
            contentBlocks.push({
              type: 'image',
              mime_type: file.mimeType,
              data: file.base64,
            });
          }
        }
      }
    }

    const school = String(metadata?.school || 'Nguyen Hue High School').slice(0, 120);
    const department = String(metadata?.department || 'Informatics – Technology').slice(0, 120);
    const teacherName = String(metadata?.teacherName || 'Informatics Teacher').slice(0, 120);
    const grade = String(metadata?.grade || 'Grade 10').slice(0, 40);
    const textbookSeries = String(
      metadata?.textbookSeries || 'Kết nối tri thức với cuộc sống'
    ).slice(0, 120);
    const durationPeriods = Math.min(Math.max(Number(metadata?.durationPeriods) || 2, 1), 6);
    const totalMinutes = durationPeriods * 45;

    const promptParts = [
      `Convert the provided Vietnamese High School Informatics textbook lesson into a complete, strictly compliant Official Dispatch 5512/BGDĐT-GDTrH (Appendix IV) Lesson Plan AND complete learning materials package in English.`,
      `Administrative defaults to include in the header:
- School: ${school}
- Department: ${department}
- Teacher Name: ${teacherName}
- Subject & Grade: Informatics — ${grade}
- Textbook Series: ${textbookSeries}
- Duration: ${durationPeriods} period${durationPeriods > 1 ? 's' : ''} (${totalMinutes} minutes total — distribute activity durations realistically so they sum to ${totalMinutes} minutes).
- Academic Year: 2026–2027`,
      `Ensure teachingProgression has EXACTLY 4 activities numbered 1, 2, 3, and 4:
1. Warm-up / Problem Identification
2. New Knowledge Formation
3. Practice
4. Application
And EVERY activity has EXACTLY 4 implementationSteps titled:
- "Step 1: Task Assignment"
- "Step 2: Task Execution"
- "Step 3: Reporting & Discussion"
- "Step 4: Conclusion & Evaluation"`,
      `Ensure quiz contains 6 multiple-choice questions (indices 0–3, correctIndex strictly 0, 1, 2, or 3). Hints MUST guide without giving away the answer letter or text. Explanations MUST be rich Teacher's Guide pedagogical notes.`,
    ];

    if (sanitizedText) {
      promptParts.push(`--- Pasted Lesson Textbook Content ---\n${sanitizedText}`);
    }
    if (fileTextSections.length > 0) {
      promptParts.push(fileTextSections.join('\n\n'));
    }
    if (urlExtractedContext) {
      promptParts.push(`--- Content Extracted from Reference URLs ---\n${urlExtractedContext}`);
    }

    contentBlocks.push({
      type: 'text',
      text: promptParts.join('\n\n'),
    });

    const systemInstruction = customFrameworkText?.trim()
      ? `${DISPATCH_5512_SYSTEM_INSTRUCTION}\n\n--- USER-ATTACHED SUPPLEMENTAL FRAMEWORK CONTEXT ---\n${String(customFrameworkText).trim().slice(0, 16000)}`
      : DISPATCH_5512_SYSTEM_INSTRUCTION;

    const interaction = await ai.interactions.create({
      model: MODEL_NAME,
      system_instruction: systemInstruction,
      input: contentBlocks,
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: LESSON_PACKAGE_SCHEMA,
      },
      generation_config: {
        thinking_level: 'low',
      },
    });

    const rawOutput = interaction.output_text?.trim();
    if (!rawOutput) {
      return res.status(502).json({
        error: 'The model returned an empty response. Please try again with clearer lesson content.',
      });
    }

    const parsed = JSON.parse(rawOutput);

    // Ensure normalized step titles and question numbering
    const normalizedStepTitles = [
      'Step 1: Task Assignment',
      'Step 2: Task Execution',
      'Step 3: Reporting & Discussion',
      'Step 4: Conclusion & Evaluation',
    ] as const;

    if (Array.isArray(parsed?.lessonPlan?.teachingProgression)) {
      parsed.lessonPlan.teachingProgression = parsed.lessonPlan.teachingProgression
        .slice(0, 4)
        .map((act: Record<string, unknown>, idx: number) => ({
          ...act,
          activityNumber: idx + 1,
          implementationSteps: Array.isArray(act.implementationSteps)
            ? act.implementationSteps.slice(0, 4).map((st: Record<string, unknown>, sIdx: number) => ({
                ...st,
                stepTitle: normalizedStepTitles[sIdx],
              }))
            : [],
        }));
    }

    if (Array.isArray(parsed?.quiz)) {
      parsed.quiz = parsed.quiz.map((q: Record<string, unknown>, idx: number) => ({
        ...q,
        id: String(q.id || `q-${idx + 1}`),
        number: idx + 1,
        correctIndex: Math.min(Math.max(Number(q.correctIndex) || 0, 0), 3),
      }));
    }

    const lessonPackage = {
      id: `gen-${Date.now()}`,
      isSample: false,
      sourceLabel: safeFiles[0]?.name
        ? `Generated from ${String(safeFiles[0].name).slice(0, 50)}${safeFiles.length > 1 ? ` +${safeFiles.length - 1} more` : ''}`
        : safeWebUrl || safeDriveUrl
          ? 'Generated from URL source'
          : 'Generated from pasted text',
      generatedAt: new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      }),
      ...parsed,
    };

    return res.json({ lessonPackage });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    console.error('Lesson generation error:', message);

    if (message === 'MISSING_API_KEY') {
      return res.status(503).json({
        error:
          'GEMINI_API_KEY is not configured yet. Please add it in Settings > Secrets, or click "Load Sample Lesson" to explore the instant demo.',
      });
    }
    if (message.includes('API_KEY_INVALID') || message.includes('PERMISSION_DENIED') || message.includes('403')) {
      return res.status(403).json({
        error:
          'The Gemini API key appears invalid or lacks permission. Please verify it in Settings > Secrets.',
      });
    }
    if (message.includes('RESOURCE_EXHAUSTED') || message.includes('429')) {
      return res.status(429).json({
        error:
          'Gemini API rate limit reached. Please wait a moment and retry, or check your quota in Settings > Secrets.',
      });
    }

    return res.status(500).json({
      error:
        'Could not generate the lesson plan right now. Check your input content and try again, or use "Load Sample Lesson" for an instant demonstration.',
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Informatics 5512 server running on http://localhost:${PORT}`);
  });
}

startServer();
