import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Link2,
  Pause,
  Play,
  Shield,
  Square,
  Volume2,
  Film,
  AlertTriangle,
  Bug,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { LessonPackage } from '../types/lesson';

interface MultimediaHubProps {
  video: LessonPackage['video'];
  audioSections: LessonPackage['audioSections'];
}

const COVER_IMAGE_PATH = '/src/assets/images/cyber_safety_cover_1797756009493.jpg';

function toSafeEmbedUrl(raw: string): { kind: 'youtube' | 'mp4'; src: string } | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return null;
  }
  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return null;

  const host = parsed.hostname.toLowerCase();
  if (host.includes('youtube.com')) {
    const v = parsed.searchParams.get('v');
    if (v && /^[A-Za-z0-9_-]{6,15}$/.test(v)) {
      return { kind: 'youtube', src: `https://www.youtube.com/embed/${v}` };
    }
    const embedMatch = parsed.pathname.match(/^\/embed\/([A-Za-z0-9_-]{6,15})/);
    if (embedMatch) {
      return { kind: 'youtube', src: `https://www.youtube.com/embed/${embedMatch[1]}` };
    }
  }
  if (host === 'youtu.be') {
    const id = parsed.pathname.replace('/', '').trim();
    if (/^[A-Za-z0-9_-]{6,15}$/.test(id)) {
      return { kind: 'youtube', src: `https://www.youtube.com/embed/${id}` };
    }
  }
  if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(parsed.pathname)) {
    return { kind: 'mp4', src: parsed.href };
  }
  return null;
}

const TagIcon: React.FC<{ tag: string }> = ({ tag }) => {
  switch (tag) {
    case 'risks':
      return <AlertTriangle className="w-5 h-5 text-teal-300" />;
    case 'malware':
      return <Bug className="w-5 h-5 text-teal-300" />;
    case 'defender':
      return <ShieldCheck className="w-5 h-5 text-teal-300" />;
    case 'ethics':
      return <Users className="w-5 h-5 text-teal-300" />;
    default:
      return <Shield className="w-5 h-5 text-teal-300" />;
  }
};

export const MultimediaHub: React.FC<MultimediaHubProps> = ({ video, audioSections }) => {
  // Video storyboard state
  const [videoMode, setVideoMode] = useState<'storyboard' | 'url'>('storyboard');
  const [slideIndex, setSlideIndex] = useState(0);
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);
  const [customUrlInput, setCustomUrlInput] = useState(video.suggestedUrl || '');
  const [appliedUrl, setAppliedUrl] = useState<{ kind: 'youtube' | 'mp4'; src: string } | null>(
    video.suggestedUrl ? toSafeEmbedUrl(video.suggestedUrl) : null
  );
  const [urlError, setUrlError] = useState('');
  const [coverFailed, setCoverFailed] = useState(false);

  // Audio TTS state
  const [speechSupported] = useState(
    () => typeof window !== 'undefined' && 'speechSynthesis' in window
  );
  const [activeAudioIdx, setActiveAudioIdx] = useState(0);
  const [ttsStatus, setTtsStatus] = useState<'idle' | 'playing' | 'paused'>('idle');
  const [autoRead, setAutoRead] = useState(false);
  const [speechRate, setSpeechRate] = useState(1);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceUri, setSelectedVoiceUri] = useState('');
  const autoReadRef = useRef(autoRead);
  autoReadRef.current = autoRead;

  const slides = video.storyboard;
  const activeSlide = slides[slideIndex] ?? slides[0];

  // Auto-advance storyboard when playing
  useEffect(() => {
    if (!isPlayingVideo || videoMode !== 'storyboard' || slides.length <= 1) return;
    const ms = Math.max(4500, (activeSlide?.durationSec || 8) * 450);
    const timer = window.setTimeout(() => {
      if (slideIndex < slides.length - 1) {
        setSlideIndex((prev) => prev + 1);
      } else {
        setIsPlayingVideo(false);
        setSlideIndex(0);
      }
    }, ms);
    return () => window.clearTimeout(timer);
  }, [isPlayingVideo, slideIndex, slides.length, videoMode, activeSlide]);

  // Reset storyboard when lesson changes
  useEffect(() => {
    setSlideIndex(0);
    setIsPlayingVideo(false);
    setActiveAudioIdx(0);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setTtsStatus('idle');
  }, [video.title, audioSections]);

  // Load browser speech voices
  useEffect(() => {
    if (!speechSupported) return;
    const loadVoices = () => {
      const list = window.speechSynthesis.getVoices();
      const english = list.filter((v) => v.lang.toLowerCase().startsWith('en'));
      const pool = english.length > 0 ? english : list;
      setVoices(pool);
      if (pool.length > 0 && !selectedVoiceUri) {
        setSelectedVoiceUri(pool[0].voiceURI);
      }
    };
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
    return () => {
      window.speechSynthesis.cancel();
      window.speechSynthesis.onvoiceschanged = null;
    };
  }, [speechSupported, selectedVoiceUri]);

  const speakSection = (idx: number) => {
    if (!speechSupported || !audioSections[idx]) return;
    window.speechSynthesis.cancel();
    const sec = audioSections[idx];
    const utterance = new SpeechSynthesisUtterance(`${sec.title}. ${sec.text}`);
    utterance.rate = speechRate;
    const match = voices.find((v) => v.voiceURI === selectedVoiceUri);
    if (match) utterance.voice = match;
    utterance.lang = match?.lang || 'en-US';

    utterance.onstart = () => {
      setActiveAudioIdx(idx);
      setTtsStatus('playing');
    };
    utterance.onend = () => {
      if (autoReadRef.current && idx < audioSections.length - 1) {
        speakSection(idx + 1);
      } else {
        setTtsStatus('idle');
      }
    };
    utterance.onerror = () => setTtsStatus('idle');
    window.speechSynthesis.speak(utterance);
  };

  const handlePlay = () => {
    if (!speechSupported) return;
    if (ttsStatus === 'paused') {
      window.speechSynthesis.resume();
      setTtsStatus('playing');
      return;
    }
    speakSection(activeAudioIdx);
  };

  const handlePause = () => {
    if (!speechSupported || ttsStatus !== 'playing') return;
    window.speechSynthesis.pause();
    setTtsStatus('paused');
  };

  const handleStop = () => {
    if (!speechSupported) return;
    window.speechSynthesis.cancel();
    setTtsStatus('idle');
  };

  const handleApplyVideoUrl = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = toSafeEmbedUrl(customUrlInput);
    if (!parsed) {
      setUrlError('Enter a valid YouTube link (youtube.com/watch?v=... or youtu.be/...) or a direct .mp4 video URL.');
      return;
    }
    setUrlError('');
    setAppliedUrl(parsed);
    setIsPlayingVideo(false);
    setVideoMode('url');
  };

  const activeAudio = audioSections[activeAudioIdx] ?? audioSections[0];

  return (
    <div id="media" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch scroll-mt-24">
      {/* Video Illustration Panel */}
      <section className="lg:col-span-7 bg-white border border-slate-200 rounded-xl shadow-xs p-6 flex flex-col">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <p className="text-xs font-medium text-teal-700 mb-0.5">Video Illustration</p>
            <h3 className="text-lg font-semibold text-[#0F2B4C] tracking-tight">{video.title}</h3>
          </div>
          <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
            <button
              type="button"
              onClick={() => setVideoMode('storyboard')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
                videoMode === 'storyboard'
                  ? 'bg-white text-[#0F2B4C] shadow-xs'
                  : 'text-slate-600 hover:text-[#0F2B4C]'
              }`}
            >
              <Film className="w-3.5 h-3.5" />
              Explainer Player
            </button>
            <button
              type="button"
              onClick={() => setVideoMode('url')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
                videoMode === 'url'
                  ? 'bg-white text-[#0F2B4C] shadow-xs'
                  : 'text-slate-600 hover:text-[#0F2B4C]'
              }`}
            >
              <Link2 className="w-3.5 h-3.5" />
              External URL
            </button>
          </div>
        </div>

        {videoMode === 'storyboard' && activeSlide ? (
          <div className="flex-1 flex flex-col">
            <div className="relative rounded-lg overflow-hidden aspect-video bg-[#091B31] flex flex-col justify-between">
              {!coverFailed ? (
                <img
                  src={COVER_IMAGE_PATH}
                  alt="Cybersecurity lesson illustration showing a digital shield protecting connected computers"
                  referrerPolicy="no-referrer"
                  onError={() => setCoverFailed(true)}
                  className="absolute inset-0 w-full h-full object-cover opacity-35"
                />
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-[#0F2B4C] via-[#133A5C] to-[#0F766E]/60" />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#091B31] via-[#091B31]/75 to-[#091B31]/55" />

              {/* Chapter Top Bar */}
              <div className="relative z-10 flex items-center justify-between px-5 pt-4 text-xs text-slate-200">
                <span className="inline-flex items-center gap-2 font-medium">
                  <TagIcon tag={activeSlide.visualTag} />
                  {activeSlide.chapter}
                </span>
                <span className="font-mono tabular-nums text-teal-200">
                  Slide {slideIndex + 1} / {slides.length}
                </span>
              </div>

              {/* Center Storyboard Message */}
              <div className="relative z-10 px-6 py-4 max-w-xl">
                <h4 className="text-xl sm:text-2xl font-semibold text-white tracking-tight leading-snug mb-2">
                  {activeSlide.headline}
                </h4>
                <p className="text-sm text-slate-200 leading-relaxed mb-3">
                  {activeSlide.narration}
                </p>
                <ul className="space-y-1 text-xs sm:text-sm text-teal-100">
                  {activeSlide.bullets.map((b, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-teal-400 shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Player Controls */}
              <div className="relative z-10 px-5 pb-4 pt-2 space-y-2.5">
                <div className="flex items-center gap-1.5">
                  {slides.map((s, idx) => (
                    <button
                      key={s.chapter}
                      type="button"
                      onClick={() => setSlideIndex(idx)}
                      aria-label={`Jump to ${s.chapter}`}
                      className="flex-1 h-1.5 rounded-full overflow-hidden bg-white/20 cursor-pointer"
                    >
                      <span
                        className={`block h-full transition-all duration-300 ${
                          idx < slideIndex
                            ? 'w-full bg-teal-400'
                            : idx === slideIndex
                              ? isPlayingVideo
                                ? 'w-3/4 bg-teal-300'
                                : 'w-full bg-white'
                              : 'w-0'
                        }`}
                      />
                    </button>
                  ))}
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setIsPlayingVideo((p) => !p)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-md bg-teal-600 text-white hover:bg-teal-500 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {isPlayingVideo ? (
                        <>
                          <Pause className="w-3.5 h-3.5" />
                          Pause
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5" />
                          Play Preview
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => setSlideIndex((i) => Math.max(0, i - 1))}
                      disabled={slideIndex === 0}
                      aria-label="Previous chapter"
                      className="p-1.5 rounded-md text-slate-200 hover:bg-white/10 disabled:opacity-40 cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setSlideIndex((i) => Math.min(slides.length - 1, i + 1))}
                      disabled={slideIndex === slides.length - 1}
                      aria-label="Next chapter"
                      className="p-1.5 rounded-md text-slate-200 hover:bg-white/10 disabled:opacity-40 cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                  <span className="text-xs text-slate-300 hidden sm:inline">
                    Interactive lesson preview
                  </span>
                </div>
              </div>
            </div>
            <p className="text-xs text-slate-500 mt-3">{video.description}</p>
          </div>
        ) : (
          <div className="flex-1 flex flex-col space-y-4">
            <form onSubmit={handleApplyVideoUrl} className="flex flex-col sm:flex-row gap-2">
              <input
                type="url"
                value={customUrlInput}
                onChange={(e) => setCustomUrlInput(e.target.value)}
                placeholder="https://www.youtube.com/watch?v=... or direct .mp4 URL"
                className="flex-1 px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600/30 focus:border-teal-600"
              />
              <button
                type="submit"
                className="px-4 py-2 text-xs font-medium bg-[#0F2B4C] text-white rounded-lg hover:bg-[#1A3B63] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Load Video
              </button>
            </form>
            {urlError && <p className="text-xs text-red-700">{urlError}</p>}

            <div className="aspect-video rounded-lg overflow-hidden border border-slate-200 bg-slate-900 flex items-center justify-center">
              {appliedUrl ? (
                appliedUrl.kind === 'youtube' ? (
                  <iframe
                    src={appliedUrl.src}
                    title={video.title}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                ) : (
                  <video controls className="w-full h-full" src={appliedUrl.src}>
                    Your browser does not support video playback.
                  </video>
                )
              ) : (
                <div className="text-center px-6 text-slate-300 space-y-2">
                  <Film className="w-8 h-8 mx-auto text-teal-400" />
                  <p className="text-sm font-medium text-white">Paste a YouTube or MP4 link above</p>
                  <p className="text-xs text-slate-400 max-w-sm">
                    Use any classroom-approved cybersecurity clip, or switch back to the built-in Explainer Player for offline demo reliability.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </section>

      {/* Auto-Read Audio (TTS) Player */}
      <section className="lg:col-span-5 bg-white border border-slate-200 rounded-xl shadow-xs p-6 flex flex-col justify-between">
        <div className="space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-teal-700 mb-0.5">Auto-Read Audio (TTS)</p>
              <h3 className="text-lg font-semibold text-[#0F2B4C] tracking-tight">
                Listen to Lesson Summary
              </h3>
            </div>
            {/* Compact SVG equalizer */}
            <div className="flex items-end gap-1 h-6 pt-1" aria-hidden="true">
              {[0.1, 0.25, 0.4, 0.18].map((delay, i) => (
                <span
                  key={i}
                  className={`w-1 rounded-full ${
                    ttsStatus === 'playing' ? 'bg-teal-600 eq-bar' : 'bg-slate-300 h-2'
                  }`}
                  style={
                    ttsStatus === 'playing'
                      ? { height: '22px', animationDelay: `${delay}s` }
                      : undefined
                  }
                />
              ))}
            </div>
          </div>

          {!speechSupported ? (
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-3.5 text-xs text-amber-900">
              Web Speech synthesis is unavailable in this browser. You can still read the narration script below.
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handlePlay}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-lg bg-teal-700 text-white hover:bg-teal-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Play className="w-3.5 h-3.5" />
                {ttsStatus === 'paused' ? 'Resume' : 'Play'}
              </button>
              <button
                type="button"
                onClick={handlePause}
                disabled={ttsStatus !== 'playing'}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50 disabled:opacity-45 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Pause className="w-3.5 h-3.5" />
                Pause
              </button>
              <button
                type="button"
                onClick={handleStop}
                disabled={ttsStatus === 'idle'}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50 disabled:opacity-45 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Square className="w-3.5 h-3.5" />
                Stop
              </button>
            </div>
          )}

          {/* Controls row: Auto-read toggle + Speed */}
          <div className="flex flex-wrap items-center justify-between gap-3 py-3 border-y border-slate-100 text-xs">
            <label className="inline-flex items-center gap-2 cursor-pointer text-slate-700 font-medium select-none">
              <input
                type="checkbox"
                checked={autoRead}
                onChange={(e) => setAutoRead(e.target.checked)}
                className="rounded border-slate-300 text-teal-700 focus:ring-teal-600"
              />
              Auto-read next section
            </label>
            <div className="flex items-center gap-1.5 text-slate-600">
              <span>Speed</span>
              {[0.85, 1, 1.2].map((rate) => (
                <button
                  key={rate}
                  type="button"
                  onClick={() => setSpeechRate(rate)}
                  className={`px-2 py-1 rounded font-mono tabular-nums cursor-pointer ${
                    speechRate === rate
                      ? 'bg-[#0F2B4C] text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {rate}×
                </button>
              ))}
            </div>
          </div>

          {voices.length > 0 && (
            <div className="flex items-center gap-2 text-xs">
              <Volume2 className="w-3.5 h-3.5 text-slate-500 shrink-0" />
              <select
                value={selectedVoiceUri}
                onChange={(e) => setSelectedVoiceUri(e.target.value)}
                aria-label="Select reading voice"
                className="flex-1 min-w-0 px-2.5 py-1.5 border border-slate-200 rounded-md bg-white text-slate-700 truncate focus:outline-none focus:ring-2 focus:ring-teal-600/30"
              >
                {voices.map((v) => (
                  <option key={v.voiceURI} value={v.voiceURI}>
                    {v.name} ({v.lang})
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Section List */}
          <div className="space-y-2">
            {audioSections.map((sec, idx) => {
              const isActive = idx === activeAudioIdx;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => {
                    setActiveAudioIdx(idx);
                    if (ttsStatus === 'playing') {
                      speakSection(idx);
                    }
                  }}
                  className={`w-full text-left px-3.5 py-2.5 rounded-lg border transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#F0FDFA] border-teal-500/60 text-[#0F2B4C]'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                    <span className="truncate">{sec.title}</span>
                    {isActive && ttsStatus === 'playing' && (
                      <span className="text-teal-700 shrink-0">Reading</span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Script Readout */}
        {activeAudio && (
          <div className="mt-4 pt-3 border-t border-slate-100">
            <p className="text-xs text-slate-500 mb-1">Active transcript</p>
            <p className="text-xs text-slate-700 leading-relaxed max-h-28 overflow-y-auto pr-1">
              {activeAudio.text}
            </p>
          </div>
        )}
      </section>
    </div>
  );
};
