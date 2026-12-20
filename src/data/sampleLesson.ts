import { LessonPackage } from '../types/lesson';

export const SAMPLE_LESSON_RAW_TEXT = `Lesson 9: Safety in Cyberspace
Grade 10 Informatics — Kết nối tri thức với cuộc sống (2 Periods)

1. Some risks on the Internet:
- Fake news and misinformation: Fabricated articles, manipulated photos/videos, and rumors spread rapidly on social media to cause panic, distort opinions, or drive clicks.
- Online scams (phishing & social engineering): Attackers impersonate banks, teachers, police, or friends via email, SMS, or messaging apps to trick victims into clicking malicious links, sharing OTP codes, or transferring money.
- Personal data leaks: Exposing full names, ID numbers, phone numbers, home addresses, schedules, or passwords through careless sharing, insecure websites, or data breaches.
- Cyberbullying and online harassment: Insulting, mocking, excluding, spreading rumors, or threatening individuals via digital platforms, causing emotional and psychological harm.
- Internet addiction and unhealthy usage: Excessive time spent gaming, scrolling social media, or streaming disrupts sleep, academic performance, posture, vision, and real-world relationships.

2. Malware (Malicious Software):
- Virus: Malicious code that attaches itself to legitimate host files or programs. It replicates when the host file is executed and can corrupt, overwrite, or destroy data.
- Worm: A standalone self-replicating program that does NOT need to attach to a host file. It spreads automatically across local networks and the Internet by exploiting software vulnerabilities or via infected emails/USB drives, consuming bandwidth and degrading system performance.
- Trojan (Trojan Horse): Disguised as useful, safe software (cracked games, fake utilities, email attachments). Once opened, it opens a hidden backdoor for attackers. Common subtypes include:
  * Spyware: Secretly collects browsing habits, personal files, and account credentials.
  * Keylogger: Silently records every keystroke typed on the keyboard to steal passwords, bank details, and private messages.

3. Practical Exercise: Protecting computers with Windows Defender (Microsoft Defender Antivirus):
- Navigation path: Start Menu -> Settings -> Privacy & security (or Update & Security on Windows 10) -> Windows Security -> Virus & threat protection.
- Scan Options:
  * Quick scan: Checks common areas where malware hides (startup folders, active memory, system registry) in 1–5 minutes. Ideal for routine daily or weekly checks.
  * Full scan: Inspects every file and running program on all hard drives and storage partitions. Takes 30–60+ minutes. Recommended after suspected infection or unusual system behavior.
  * Custom scan: Scans a specific folder, file, or external USB drive selected by the user before opening unfamiliar materials.`;

export const SAMPLE_LESSON_9: LessonPackage = {
  id: 'sample-lesson-9-grade-10',
  isSample: true,
  sourceLabel: 'Pre-loaded Textbook Sample · Grade 10 Informatics (Kết nối tri thức với cuộc sống)',
  generatedAt: 'Standard Template',
  lessonPlan: {
    header: {
      school: 'Nguyen Hue High School',
      department: 'Informatics – Technology',
      teacherName: 'Informatics Teaching Group',
      lessonTitle: 'Lesson 9: Safety in Cyberspace',
      subjectAndGrade: 'Informatics — Grade 10',
      textbookSeries: 'Kết nối tri thức với cuộc sống',
      duration: '2 Periods (90 minutes)',
      academicYear: '2026–2027',
    },
    objectives: {
      knowledge: [
        'Identify and explain common risks in cyberspace: fake news/misinformation, online scams (phishing), personal data leaks, cyberbullying, and internet addiction.',
        'Classify major types of malicious software (malware): Virus, Worm, and Trojan (including Spyware and Keylogger subtypes), clearly distinguishing how they spread, disguise themselves, and harm devices.',
        'Demonstrate basic cybersecurity hygiene and hands-on protection using Windows Defender (Quick scan, Full scan, and Custom scan).',
      ],
      competencies: {
        general: [
          'Self-control and self-learning: Proactively evaluate suspicious links, emails, and downloads before taking action online.',
          'Communication and collaboration: Work effectively in pairs or small groups to analyze real-world cybersecurity scenarios and share preventive solutions.',
          'Problem-solving and creativity: Select the appropriate defense strategy or Windows Defender scan mode for specific device symptoms and risk situations.',
        ],
        subjectSpecific: [
          'NLb (Application of ICT in learning and daily life): Safely navigate digital environments, configure built-in OS antivirus protection, and execute Quick, Full, and Custom scans in Windows Security.',
          'NLc (Digital citizenship and safe behavior): Recognize legal, ethical, and safety responsibilities when sharing information and interacting on social networks.',
          'NLd (Information evaluation): Verify source credibility to distinguish accurate news from fabricated or manipulated online content.',
        ],
      },
      qualities: [
        'Responsibility: Protect personal accounts, family devices, and classmates’ privacy when operating on shared networks and school lab computers.',
        'Honesty and empathy: Refuse to create, amplify, or participate in cyberbullying, fake news, or unauthorized data sharing.',
        'Diligence: Maintain consistent digital hygiene habits such as updating operating systems, avoiding pirated software, and performing regular security scans.',
      ],
    },
    equipmentAndMaterials: {
      teacher: [
        'Projector or interactive smartboard connected to the instructor workstation with Windows 10/11.',
        'Lesson 9 slide deck, illustrated real-life scenario cards (phishing SMS, fake news screenshot, infected USB case).',
        'Visual comparison infographics (Online Risks Overview and Malware Architecture: Virus vs. Worm vs. Trojan).',
        'Assessment rubric, exit quiz sheet (Teacher Answer Key), and prepared safe sample folder for Custom Scan practice.',
      ],
      students: [
        'Grade 10 Informatics Textbook (Kết nối tri thức với cuộc sống), pages covering Topic 2 — Lesson 9.',
        'Student notebook, pen, and printed or digital Lesson 9 self-study summary worksheet.',
        'Computer lab workstation running Windows 10/11 with Microsoft Defender Antivirus enabled (offline or isolated lab network).',
      ],
    },
    teachingProgression: [
      {
        activityNumber: 1,
        title: 'Activity 1: Warm-up / Problem Identification',
        vietnameseTitle: 'Hoạt động 1: Xác định vấn đề / nhiệm vụ học tập',
        durationMinutes: 10,
        objective:
          'Activate students’ prior experiences with online safety incidents and create cognitive curiosity about recognizing digital threats and defending personal computers.',
        content:
          'Students inspect three realistic daily scenarios displayed on the screen: (1) an urgent SMS claiming a bank account is locked with a shortened link, (2) a classmate’s photo edited into a humiliating meme, and (3) a laptop slowing down sharply right after downloading a "free cracked game" from an unknown forum.',
        expectedProduct:
          'Concise oral responses and quick group sticky-note classifications identifying at least one online risk and one suspected security consequence for each scenario.',
        implementationSteps: [
          {
            stepTitle: 'Step 1: Task Assignment',
            teacherAction:
              'Project the three scenario cards on the board. Ask students to pair up with a seatmate and answer within 3 minutes: "What is happening in each scenario, what harm could occur, and how would you react?"',
            studentAction:
              'Observe the displayed scenarios attentively, form pairs, and clarify the discussion prompt.',
            keyNote: 'Ensure no real personal phone numbers or active phishing URLs are used.',
          },
          {
            stepTitle: 'Step 2: Task Execution',
            teacherAction:
              'Circulate around the classroom, listen to pair discussions, and encourage quiet students to draw from harmless everyday experiences with social media or downloads.',
            studentAction:
              'Analyze the three scenarios with a partner, jot down short bullet predictions (e.g., scam link, cyberbullying, possible virus/Trojan), and agree on one response to share.',
          },
          {
            stepTitle: 'Step 3: Reporting & Discussion',
            teacherAction:
              'Invite 3 pairs (one per scenario) to present briefly. Ask follow-up questions: "Have you heard of similar cases?" and "Why do people still click these links or download these files?"',
            studentAction:
              'Present pair answers clearly; other pairs add observations or challenge an assumption respectfully.',
          },
          {
            stepTitle: 'Step 4: Conclusion & Evaluation',
            teacherAction:
              'Synthesize responses and frame the lesson challenge: cyberspace brings huge benefits, yet hidden risks and malware threaten data, finances, and well-being. Introduce Lesson 9: Safety in Cyberspace.',
            studentAction:
              'Listen, note the lesson title and central learning question into notebooks, and transition into Activity 2.',
          },
        ],
      },
      {
        activityNumber: 2,
        title: 'Activity 2: New Knowledge Formation',
        vietnameseTitle: 'Hoạt động 2: Hình thành kiến thức mới',
        durationMinutes: 35,
        objective:
          'Enable students to classify five core online risks, differentiate Virus, Worm, and Trojan (with Spyware/Keylogger subtypes), and understand the purpose of the three Windows Defender scan modes.',
        content:
          'Part 2.1 — Five Online Risks (Fake news, Online scams, Personal data leaks, Cyberbullying, Internet addiction). Part 2.2 — Malware taxonomy comparing host dependency, spread vector, disguise/stealth, and damage. Part 2.3 — Demonstration of Windows Security → Virus & threat protection.',
        expectedProduct:
          'Completed two-part study matrix in student notebooks summarizing (a) the 5 online risks with concrete preventive actions, and (b) the comparative table of Virus vs. Worm vs. Trojan/Spyware/Keylogger.',
        implementationSteps: [
          {
            stepTitle: 'Step 1: Task Assignment',
            teacherAction:
              'Divide the class into 4 cooperative groups using the Jigsaw method: Groups 1 & 2 analyze the 5 online risks and prevention habits (textbook + concept infographic); Groups 3 & 4 compare Virus, Worm, and Trojan/Spyware/Keylogger using the architecture diagram. Time limit: 12 minutes.',
            studentAction:
              'Receive group worksheet cards, assign group roles (leader, recorder, presenter, timekeeper), and review the reading target.',
            keyNote: 'Provide guiding questions for each column: Host file needed? How does it spread? What harm occurs?',
          },
          {
            stepTitle: 'Step 2: Task Execution',
            teacherAction:
              'Monitor group progress, clarify distinctions (e.g., why a Worm spreads independently over networks while a Virus attaches to a host file), and ensure accurate terminology for Spyware and Keylogger.',
            studentAction:
              'Read the textbook section, cross-check the visual SVG comparison diagram, discuss examples, and populate the structured comparison matrix on poster paper or digital worksheet.',
          },
          {
            stepTitle: 'Step 3: Reporting & Discussion',
            teacherAction:
              'Call one group from each topic to present (4 minutes each) and invite the paired group to critique or add missing details. Then demonstrate Windows Security live on the projector, highlighting Quick scan, Full scan, and Custom scan.',
            studentAction:
              'Present findings, respond to peer questions, compare their notes against peer charts, and observe the instructor’s Windows Defender navigation path step by step.',
          },
          {
            stepTitle: 'Step 4: Conclusion & Evaluation',
            teacherAction:
              'Standardize core definitions on the board: highlight the 3 key malware distinctions (host-attached Virus, standalone network-spreading Worm, disguised Trojan carrying Spyware/Keylogger) and confirm the rule of thumb for choosing Quick, Full, or Custom scans.',
            studentAction:
              'Update and verify notebook summaries, highlight unfamiliar terms (phishing, keylogger, spyware, ransomware), and ask clarifying questions.',
          },
        ],
      },
      {
        activityNumber: 3,
        title: 'Activity 3: Practice',
        vietnameseTitle: 'Hoạt động 3: Luyện tập',
        durationMinutes: 25,
        objective:
          'Consolidate conceptual accuracy through targeted diagnostic scenarios and develop practical fluency executing virus scans in Windows Defender.',
        content:
          'Task 3.1 (Hands-on Lab, 15 min): Students open Windows Security on their lab PC, inspect protection status, run a Quick scan, and execute a Custom scan targeting a designated practice folder (simulating a USB check). Task 3.2 (Concept Check, 10 min): Students complete the 6-question interactive multiple-choice quiz using hints where needed.',
        expectedProduct:
          'Screenshot or lab log recording the Windows Defender scan completion time, items scanned, and zero-threat verification status, plus individual completion of the 6-question checkpoint quiz.',
        implementationSteps: [
          {
            stepTitle: 'Step 1: Task Assignment',
            teacherAction:
              'Distribute the lab checklist and assign Task 3.1 (Windows Defender Quick + Custom scan) followed by Task 3.2 (Interactive Quiz — Student Mode with hints available if stuck). Remind students NOT to disable real-time protection.',
            studentAction:
              'Log in to lab workstations, open the checklist, and confirm the target folder path for the Custom scan exercise.',
          },
          {
            stepTitle: 'Step 2: Task Execution',
            teacherAction:
              'Walk between rows assisting students who have different Windows 10 vs. Windows 11 menu paths ("Update & Security" vs. "Privacy & security"). Observe safe lab behavior.',
            studentAction:
              'Navigate to Start → Settings → Windows Security → Virus & threat protection. Perform a Quick scan, record scan count/duration, then run a Custom scan on the instructor-supplied folder. Afterward, answer all 6 quiz items independently.',
          },
          {
            stepTitle: 'Step 3: Reporting & Discussion',
            teacherAction:
              'Ask 2–3 students to report their Quick scan duration and explain why Custom scan is faster and smarter than Full scan when checking a single USB drive. Review common quiz misconceptions using class polling.',
            studentAction:
              'Share observed scan metrics (number of files scanned, elapsed time) and defend reasoning for quiz choices using lesson vocabulary.',
          },
          {
            stepTitle: 'Step 4: Conclusion & Evaluation',
            teacherAction:
              'Confirm practical proficiency across workstations, clarify any missed quiz items using pedagogical explanations from the Teacher Guide, and praise careful, accurate navigation.',
            studentAction:
              'Verify their recorded lab results, correct any conceptual gaps in notebooks, and close Windows Security cleanly.',
          },
        ],
      },
      {
        activityNumber: 4,
        title: 'Activity 4: Application',
        vietnameseTitle: 'Hoạt động 4: Vận dụng',
        durationMinutes: 20,
        objective:
          'Transfer classroom knowledge into real-life household and personal digital safety planning beyond the school computer lab.',
        content:
          'Students design a practical "Personal & Family Cyber Safety Action Plan" (1-page poster, checklist, or digital card) addressing: (1) verifying suspicious news/messages, (2) preventing personal data leaks on social media, (3) avoiding malware when downloading study files, and (4) setting a weekly Windows Defender maintenance schedule.',
        expectedProduct:
          'A concise, actionable 5-rule Family Cyber Safety Checklist completed individually or in pairs, ready to share at home and submitted at the start of the next period.',
        implementationSteps: [
          {
            stepTitle: 'Step 1: Task Assignment',
            teacherAction:
              'Present the real-world design brief and clear evaluation criteria (relevance to home devices, concrete action steps, clear readability, zero technical jargon that parents cannot follow). Assign as final synthesis started in class and finished at home.',
            studentAction:
              'Read the design brief and rubric criteria carefully, choosing paper flyer or digital slide/doc format.',
          },
          {
            stepTitle: 'Step 2: Task Execution',
            teacherAction:
              'Coach students during the first 10 minutes as they draft their 5 rules, prompting them to tailor advice for younger siblings or grandparents who may be targeted by online scams.',
            studentAction:
              'Draft concrete safety actions (e.g., "Never read aloud an OTP code over the phone," "Always run a Custom scan on unfamiliar USB drives," "Verify breaking news across 2 official outlets," "Run Quick scan every Friday").',
          },
          {
            stepTitle: 'Step 3: Reporting & Discussion',
            teacherAction:
              'Select 2 students to preview their draft checklist aloud (2 minutes each) so classmates can gather practical ideas before polishing at home.',
            studentAction:
              'Share draft highlights and suggest one helpful tip for a classmate’s family safety guide.',
          },
          {
            stepTitle: 'Step 4: Conclusion & Evaluation',
            teacherAction:
              'Wrap up Lesson 9 by reinforcing the core principle: technical tools like Windows Defender work best when paired with informed, skeptical, and empathetic human habits. Preview submission deadline and the upcoming lesson.',
            studentAction:
              'Record homework submission date and exit reflection ("One online habit I will change starting today").',
          },
        ],
      },
    ],
  },
  studentSummary: {
    overview:
      'Staying safe in cyberspace means combining smart online habits with reliable technical protection. In Lesson 9, you will learn how to spot five major online risks, tell the difference between viruses, worms, and Trojans (including spyware and keyloggers), and run security scans with Windows Defender.',
    keyTakeaways: [
      'Always verify shocking or urgent messages before sharing them — fake news and scams rely on panic and speed.',
      'Never share passwords, OTP codes, national ID details, or private photos with strangers or unverified websites.',
      'A Virus needs a host file to spread, a Worm spreads automatically over networks, and a Trojan pretends to be safe software.',
      'Spyware quietly collects your personal habits and data; a Keylogger specifically records every key you type.',
      'Use Windows Defender Quick scan for weekly checkups, Custom scan for USB drives/folders, and Full scan when infection is suspected.',
    ],
    vocabulary: [
      {
        term: 'Phishing',
        definition:
          'A type of online scam where attackers pretend to be trusted organizations or people to steal passwords, OTP codes, or money.',
      },
      {
        term: 'Cyberbullying',
        definition:
          'Using digital messages, comments, or edited images to insult, threaten, humiliate, or intentionally exclude someone.',
      },
      {
        term: 'Virus',
        definition:
          'Malicious code that attaches to a legitimate host file or program and activates when a user runs that file.',
      },
      {
        term: 'Worm',
        definition:
          'Standalone malware that copies and spreads itself automatically across networks without needing a host file.',
      },
      {
        term: 'Trojan Horse',
        definition:
          'Malware disguised as a useful or harmless program (such as a free game or cracked utility) that grants attackers hidden access.',
      },
      {
        term: 'Keylogger',
        definition:
          'A covert type of spyware that records keyboard strokes to capture account passwords, messages, and banking information.',
      },
    ],
    practiceSteps: [
      {
        step: 'Open Windows Security',
        detail:
          'Press Start → Settings → Privacy & security (Windows 11) or Update & Security (Windows 10) → Windows Security.',
      },
      {
        step: 'Select Virus & threat protection',
        detail:
          'Confirm that Real-time protection is turned ON before beginning any manual scan.',
      },
      {
        step: 'Run a Quick scan',
        detail:
          'Click "Quick scan" to inspect startup folders, active memory, and common malware locations in 1–5 minutes.',
      },
      {
        step: 'Explore Scan options for Custom & Full scans',
        detail:
          'Click "Scan options" to pick "Custom scan" for a specific USB drive/folder, or "Full scan" to check every file across all drives.',
      },
    ],
  },
  diagrams: {
    conceptMapTitle: 'Five Core Risks in Cyberspace',
    conceptMapSubtitle:
      'Select any risk node on the interactive map to review a real-world example and practical prevention habit.',
    conceptCenterLabel: 'Cyberspace Safety',
    concepts: [
      {
        id: 'fake-news',
        label: 'Fake News',
        category: 'Information Risk',
        severity: 'Elevated',
        summary:
          'Fabricated articles, rumors, and altered images or videos designed to mislead readers, provoke panic, or generate clicks.',
        example:
          'A viral post claims school exams are canceled tomorrow using an edited screenshot with no official source link.',
        prevention:
          'Cross-check headlines on at least two reputable news outlets or official school/government websites before sharing.',
      },
      {
        id: 'online-scams',
        label: 'Online Scams',
        category: 'Financial & Identity Risk',
        severity: 'High',
        summary:
          'Fraudulent messages, calls, or fake login pages impersonating banks, teachers, or friends to steal money or OTP codes.',
        example:
          'An SMS warns your bank account will be frozen in 10 minutes unless you click a look-alike link and enter your password.',
        prevention:
          'Never click urgent links or share OTP codes. Verify requests directly by calling the person or official hotline.',
      },
      {
        id: 'data-leaks',
        label: 'Personal Data Leaks',
        category: 'Privacy Risk',
        severity: 'High',
        summary:
          'Unintentional exposure of sensitive details (ID number, home address, phone number, passwords, schedules) online.',
        example:
          'Posting a photo of a new student ID card or boarding pass on social media with readable personal barcodes and numbers.',
        prevention:
          'Use strong unique passwords, enable two-factor authentication (2FA), and restrict social media audience settings.',
      },
      {
        id: 'cyberbullying',
        label: 'Cyberbullying',
        category: 'Social & Emotional Risk',
        severity: 'Elevated',
        summary:
          'Repeated insulting, mocking, threatening, or spreading cruel rumors about someone through chats, comments, or memes.',
        example:
          'A group chat creates and shares manipulated photos of a classmate to embarrass them across the grade.',
        prevention:
          'Do not engage or reshare. Save screenshots as evidence, block the offender, and inform a trusted teacher or parent.',
      },
      {
        id: 'internet-addiction',
        label: 'Internet Addiction',
        category: 'Health & Study Risk',
        severity: 'Medium',
        summary:
          'Compulsive gaming, short-video scrolling, or endless chatting that harms sleep, grades, posture, and family life.',
        example:
          'Staying awake until 2:00 AM scrolling feeds on school nights, leading to fatigue, eye strain, and missed homework.',
        prevention:
          'Set daily screen-time limits, turn off non-essential notifications while studying, and keep devices out of bed.',
      },
    ],
    comparisonTitle: 'Malware Comparison Architecture',
    comparisonSubtitle:
      'Compare how major malware families attach, spread, hide, and affect a computer — and how Windows Defender responds.',
    comparisonRows: [
      {
        name: 'Virus',
        subtype: 'File / Boot-sector infector',
        hostDependency: 'Requires Host File',
        spreadVector: 'Opening infected documents, executables, or USB files',
        stealthMechanism: 'Embeds malicious code inside normal-looking program files',
        primaryImpact: 'Corrupts, modifies, or deletes user files and destabilizes the OS',
        defenseTip: 'Avoid pirated downloads; scan unfamiliar files before opening',
        accentTone: 'navy',
      },
      {
        name: 'Worm',
        subtype: 'Network self-replicator',
        hostDependency: 'Standalone',
        spreadVector: 'Auto-spreads across LAN/Internet via OS flaws and emails',
        stealthMechanism: 'Runs silently in memory with no user click needed after breach',
        primaryImpact: 'Congests network bandwidth, slows PCs, and drops extra payloads',
        defenseTip: 'Keep Windows OS patched and maintain an active firewall',
        accentTone: 'teal',
      },
      {
        name: 'Trojan Horse',
        subtype: 'Backdoor / Dropper',
        hostDependency: 'Disguised App',
        spreadVector: 'Tricks users via cracked games, fake installers, or attachments',
        stealthMechanism: 'Masquerades as helpful or entertaining software while hiding intent',
        primaryImpact: 'Opens remote attacker access or installs spyware/ransomware',
        defenseTip: 'Install apps only from official stores and verified publishers',
        accentTone: 'amber',
      },
      {
        name: 'Spyware & Keylogger',
        subtype: 'Surveillance Trojan subtype',
        hostDependency: 'Covert Monitor',
        spreadVector: 'Bundled inside Trojans, dubious browser extensions, or fake updates',
        stealthMechanism: 'Conceals background processes and logs keystrokes invisibly',
        primaryImpact: 'Steals passwords, banking PINs, browsing history, and private chats',
        defenseTip: 'Use Windows Defender Full scan and enable 2FA on critical accounts',
        accentTone: 'slate',
      },
    ],
    practiceTitle: 'Windows Defender Scan Modes',
    practiceSubtitle:
      'Choose the right scan mode in Settings → Windows Security → Virus & threat protection.',
    practiceModes: [
      {
        id: 'quick-scan',
        name: 'Quick Scan',
        durationLabel: '1–5 min',
        scopePercent: 32,
        depthPercent: 48,
        speedPercent: 95,
        whatItScans:
          'Active memory, startup folders, Windows registry keys, and the most common directories where malware hides.',
        whenToUse:
          'Routine daily or weekly checkups when your computer behaves normally.',
        navigationPath: 'Windows Security → Virus & threat protection → Quick scan',
      },
      {
        id: 'custom-scan',
        name: 'Custom Scan',
        durationLabel: '1–10 min',
        scopePercent: 54,
        depthPercent: 86,
        speedPercent: 78,
        whatItScans:
          'Specific folders, downloaded archives, or external USB flash drives chosen manually by the user.',
        whenToUse:
          'Immediately after plugging in a classmate’s USB drive or downloading an unfamiliar project folder.',
        navigationPath: 'Virus & threat protection → Scan options → Custom scan → Scan now',
      },
      {
        id: 'full-scan',
        name: 'Full Scan',
        durationLabel: '30–60+ min',
        scopePercent: 100,
        depthPercent: 100,
        speedPercent: 25,
        whatItScans:
          'Every single file, folder, and running program across all internal drives and storage partitions.',
        whenToUse:
          'After suspected malware infection, pop-up ads, severe unexplained slowdowns, or before major backups.',
        navigationPath: 'Virus & threat protection → Scan options → Full scan → Scan now',
      },
    ],
  },
  video: {
    title: 'Visual Explainer: Safety in Cyberspace & Windows Defender',
    description:
      'Step through the animated chapter storyboard below, or switch to an external YouTube or MP4 educational clip for classroom projection.',
    suggestedUrl: '',
    storyboard: [
      {
        chapter: 'Chapter 1 · Hook',
        durationSec: 12,
        headline: 'Every click leaves a footprint in cyberspace',
        narration:
          'Modern students learn, communicate, and create online every day. Knowing how to recognize digital traps is just as essential as knowing how to search or code.',
        bullets: [
          'Scams, fake news, and malware often exploit urgency or curiosity.',
          'Strong habits protect both your device and your personal identity.',
        ],
        visualTag: 'shield',
      },
      {
        chapter: 'Chapter 2 · Risks',
        durationSec: 15,
        headline: 'Spot the five everyday online risks early',
        narration:
          'Watch out for fake news, online phishing scams, personal data leaks, cyberbullying, and internet addiction. Pause before clicking, sharing, or posting private details.',
        bullets: [
          'Verify dramatic headlines across two official sources.',
          'Never share OTP codes or ID numbers over messages.',
        ],
        visualTag: 'risks',
      },
      {
        chapter: 'Chapter 3 · Malware',
        durationSec: 16,
        headline: 'Virus vs. Worm vs. Trojan & Keylogger',
        narration:
          'A virus needs a host file to travel, a worm spreads independently over networks, and a Trojan disguises itself as useful software—sometimes secretly installing spyware or keyloggers.',
        bullets: [
          'Virus → Attaches to a host file and activates when opened.',
          'Worm → Self-replicates across networks without host files.',
          'Trojan → Hides behind fake apps, games, or cracks.',
        ],
        visualTag: 'malware',
      },
      {
        chapter: 'Chapter 4 · Practice',
        durationSec: 14,
        headline: 'Defend your PC with Windows Defender',
        narration:
          'Open Windows Security and choose the scan that fits the moment: Quick scan for routine checks, Custom scan for USB drives, and Full scan when you suspect an infection.',
        bullets: [
          'Keep Real-time protection enabled at all times.',
          'Scan borrowed USB flash drives before opening any file.',
        ],
        visualTag: 'defender',
      },
      {
        chapter: 'Chapter 5 · Action',
        durationSec: 11,
        headline: 'Be a responsible digital citizen',
        narration:
          'Technical tools are only half the shield. Pair Windows Defender with empathy, critical thinking, and strong two-factor passwords at school and at home.',
        bullets: [
          'Report cyberbullying and preserve screenshots as evidence.',
          'Share your 5-rule Family Safety Checklist at home.',
        ],
        visualTag: 'ethics',
      },
    ],
  },
  audioSections: [
    {
      id: 'sec-overview',
      title: '1. Lesson Overview & Online Risks',
      text: 'Welcome to Lesson 9: Safety in Cyberspace, from Grade 10 Informatics. The Internet connects us to knowledge, friends, and opportunity, but it also introduces five major risks. First, fake news and misinformation spread rumors that cause confusion. Second, online scams, such as phishing messages, impersonate trusted institutions to steal passwords, OTP codes, or money. Third, personal data leaks happen when sensitive details like ID numbers or home addresses are exposed carelessly. Fourth, cyberbullying uses digital messages or edited images to hurt others emotionally. Fifth, internet addiction disrupts sleep, eye health, and schoolwork when screen time goes unmanaged.',
    },
    {
      id: 'sec-malware',
      title: '2. Understanding Malware Types',
      text: 'Malicious software, or malware, is designed to damage systems or steal private data. Remember three core categories. A virus attaches itself to a legitimate host file and activates when you open that file. A worm is a standalone program that spreads automatically across networks without needing a host file, consuming bandwidth and slowing computers down. A Trojan horse disguises itself as useful or entertaining software, such as a cracked game. Once installed, a Trojan can open a backdoor or drop spyware, including keyloggers that silently record every key you type to steal passwords.',
    },
    {
      id: 'sec-defender',
      title: '3. Practical Protection with Windows Defender',
      text: 'Windows includes a reliable built-in antivirus tool called Windows Defender, found inside Settings, Windows Security, Virus and threat protection. Make sure Real-time protection stays switched on. You have three scan modes: Quick scan checks common hiding spots in just a few minutes for routine checkups. Custom scan checks a specific folder or borrowed USB drive before you open unfamiliar files. Full scan inspects every single file on all drives and takes thirty to sixty minutes or longer, making it the right choice whenever you suspect an infection.',
    },
  ],
  quiz: [
    {
      id: 'q1',
      number: 1,
      cognitiveLevel: 'Remember',
      question:
        'Which type of malware is a standalone program that spreads automatically across computer networks WITHOUT needing to attach to a host file?',
      options: ['Virus', 'Worm', 'Keylogger', 'Adware'],
      correctIndex: 1,
      hint: 'Think about which malware behaves independently on a network and reproduces on its own without hitching a ride inside a document or executable.',
      explanation:
        'A Worm is self-contained and automatically replicates across LANs and the Internet by exploiting vulnerabilities or emails—no host file required. In contrast, a Virus must attach itself to an existing host file and wait to be executed, while a Keylogger focuses on silently recording keystrokes.',
    },
    {
      id: 'q2',
      number: 2,
      cognitiveLevel: 'Understand',
      question:
        'A student downloads a "free cracked version" of a paid photo editor from an unknown forum. After installing it, their passwords are stolen. What type of malware was most likely disguised inside that installer?',
      options: [
        'Boot-sector Virus only',
        'System Firewall',
        'Trojan Horse carrying Spyware',
        'Disk Defragmenter',
      ],
      correctIndex: 2,
      hint: 'Recall the ancient Greek story: something that looks inviting and helpful on the outside, while hiding a threat inside.',
      explanation:
        'A Trojan Horse masquerades as legitimate, appealing software (like a free cracked app or game). Once installed by the user, it executes a hidden payload—frequently Spyware or a Keylogger—to capture credentials. System Firewall and Disk Defragmenter are legitimate Windows utilities, not malware.',
    },
    {
      id: 'q3',
      number: 3,
      cognitiveLevel: 'Apply',
      question:
        'Your classmate hands you a USB flash drive containing slides for a group presentation. Which Windows Defender scan mode is the BEST balance of speed and safety to check the USB before opening any files?',
      options: ['Quick scan', 'Full scan', 'Custom scan', 'Offline restart only'],
      correctIndex: 2,
      hint: 'You want to inspect one specific external drive thoroughly without waiting an hour for every file on your entire hard disk.',
      explanation:
        'Custom scan lets you target the exact USB drive or folder thoroughly within minutes, inspecting every file inside that removable drive. Quick scan only checks common Windows system locations (it may skip a USB drive), whereas Full scan checks all internal drives unnecessarily slowly.',
    },
    {
      id: 'q4',
      number: 4,
      cognitiveLevel: 'Apply',
      question:
        'You receive an urgent SMS saying: "Your bank account will be locked in 15 minutes! Tap bit.ly/verify-now and enter your password and OTP code." What is the safest response?',
      options: [
        'Click the link quickly to prevent the lock, then change your password later.',
        'Reply to the SMS asking whether the message is genuine.',
        'Do not click the link or share the OTP; delete/report the SMS and contact your bank via its official hotline or app.',
        'Forward the message to friends so they can click it first to test if it works.',
      ],
      correctIndex: 2,
      hint: 'Legitimate banks never pressure customers to share one-time passwords through shortened text-message links.',
      explanation:
        'This is a classic phishing scam relying on urgency and impersonation. Clicking the link exposes your credentials, replying confirms your phone number is active to scammers, and forwarding risks infecting or scamming friends. Always verify independently via official channels.',
    },
    {
      id: 'q5',
      number: 5,
      cognitiveLevel: 'Understand',
      question:
        'What is the specific danger of a Keylogger installed silently on a school or home computer?',
      options: [
        'It physically damages the keyboard switches by overheating them.',
        'It secretly records every keystroke typed, allowing attackers to capture passwords and private messages.',
        'It permanently locks the monitor resolution to low quality.',
        'It turns off the computer every time a student opens a web browser.',
      ],
      correctIndex: 1,
      hint: 'Break the compound word into two parts: "Key" + "logger" (something that writes down or keeps a record).',
      explanation:
        'A Keylogger is a covert Spyware subtype that monitors and logs every key pressed on the keyboard, silently transmitting sensitive entries such as passwords, bank PINs, and personal conversations to an attacker. It never causes physical hardware overheating.',
    },
    {
      id: 'q6',
      number: 6,
      cognitiveLevel: 'Analyze',
      question:
        'Which combination of habits best demonstrates strong protection against BOTH personal data leaks and cyberbullying?',
      options: [
        'Posting full ID cards publicly so friends know it is your real account, and arguing angrily with trolls.',
        'Using one simple password everywhere and resharing unverified rumors about classmates.',
        'Keeping privacy settings tight with 2FA enabled, avoiding sharing sensitive personal details, and saving evidence while blocking and reporting harassment.',
        'Installing cracked apps for free privacy tools and deleting all social media messages immediately before telling anyone.',
      ],
      correctIndex: 2,
      hint: 'Look for the response that protects private account access proactively AND follows safe reporting steps when harassment occurs.',
      explanation:
        'Effective digital citizenship pairs technical privacy safeguards (tight audience settings, two-factor authentication, minimal exposure of ID details) with constructive response steps for cyberbullying (do not retaliate, save screenshots as evidence, block the account, and notify a trusted adult or teacher).',
    },
  ],
};
