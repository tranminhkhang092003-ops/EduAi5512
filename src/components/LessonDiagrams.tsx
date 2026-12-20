import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, ShieldAlert, ShieldCheck, Info } from 'lucide-react';
import { LessonPackage } from '../types/lesson';

interface LessonDiagramsProps {
  diagrams: LessonPackage['diagrams'];
}

export const LessonDiagrams: React.FC<LessonDiagramsProps> = ({ diagrams }) => {
  const [selectedConceptId, setSelectedConceptId] = useState<string>(
    diagrams.concepts[0]?.id ?? ''
  );
  const [activeScanId, setActiveScanId] = useState<string>(
    diagrams.practiceModes[0]?.id ?? ''
  );

  const selectedConcept =
    diagrams.concepts.find((c) => c.id === selectedConceptId) ?? diagrams.concepts[0];
  const activeScan =
    diagrams.practiceModes.find((m) => m.id === activeScanId) ?? diagrams.practiceModes[0];

  // Radial positions around center (220, 175) inside a 440x350 SVG viewBox
  const centerX = 220;
  const centerY = 175;
  const radiusX = 148;
  const radiusY = 118;

  const nodePositions = diagrams.concepts.map((_, index) => {
    const angle = (-Math.PI / 2) + (index * 2 * Math.PI) / diagrams.concepts.length;
    return {
      x: Math.round(centerX + radiusX * Math.cos(angle)),
      y: Math.round(centerY + radiusY * Math.sin(angle)),
    };
  });

  const severityMeta = (severity: 'High' | 'Medium' | 'Elevated') => {
    if (severity === 'High') {
      return {
        label: 'High Risk',
        color: '#B91C1C',
        bg: '#FEF2F2',
        Icon: ShieldAlert,
      };
    }
    if (severity === 'Elevated') {
      return {
        label: 'Elevated Risk',
        color: '#B45309',
        bg: '#FFFBEB',
        Icon: AlertTriangle,
      };
    }
    return {
      label: 'Moderate Risk',
      color: '#0F766E',
      bg: '#F0FDFA',
      Icon: Info,
    };
  };

  const tonePalette = {
    navy: { header: '#0F2B4C', soft: '#EFF4F9', stroke: '#94A3B8', text: '#0F2B4C' },
    teal: { header: '#0F766E', soft: '#F0FDFA', stroke: '#5EEAD4', text: '#115E59' },
    amber: { header: '#B45309', soft: '#FFFBEB', stroke: '#FCD34D', text: '#92400E' },
    slate: { header: '#334155', soft: '#F1F5F9', stroke: '#CBD5E1', text: '#1E293B' },
  };

  return (
    <div id="diagrams" className="space-y-8 scroll-mt-24">
      {/* Diagram 1: Interactive Concept / Online Risks Overview SVG */}
      <section className="bg-white border border-slate-200 rounded-xl shadow-xs p-6 lg:p-8">
        <div className="mb-6">
          <p className="text-xs font-medium text-teal-700 mb-1">Visual Infographic 01</p>
          <h3 className="text-xl font-semibold text-[#0F2B4C] tracking-tight">
            {diagrams.conceptMapTitle}
          </h3>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">{diagrams.conceptMapSubtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 bg-[#F8FAFC] border border-slate-200/80 rounded-lg p-4 flex items-center justify-center">
            <svg
              viewBox="0 0 440 350"
              className="w-full h-auto max-w-[480px]"
              role="img"
              aria-label={diagrams.conceptMapTitle}
            >
              <defs>
                <radialGradient id="hubGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#0D9488" stopOpacity="0.14" />
                  <stop offset="100%" stopColor="#0D9488" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Ambient orbital rings */}
              <circle cx={centerX} cy={centerY} r="132" fill="none" stroke="#E2E8F0" strokeDasharray="4 4" />
              <circle cx={centerX} cy={centerY} r="88" fill="url(#hubGlow)" />

              {/* Spokes */}
              {diagrams.concepts.map((concept, idx) => {
                const pos = nodePositions[idx];
                const isSelected = concept.id === selectedConcept?.id;
                return (
                  <line
                    key={`spoke-${concept.id}`}
                    x1={centerX}
                    y1={centerY}
                    x2={pos.x}
                    y2={pos.y}
                    stroke={isSelected ? '#0D9488' : '#CBD5E1'}
                    strokeWidth={isSelected ? 2.5 : 1.5}
                    strokeDasharray={isSelected ? undefined : '3 3'}
                    className="transition-all duration-200"
                  />
                );
              })}

              {/* Center Hub */}
              <g>
                <circle cx={centerX} cy={centerY} r="50" fill="#0F2B4C" />
                <circle cx={centerX} cy={centerY} r="44" fill="none" stroke="#14B8A6" strokeWidth="1.5" strokeOpacity="0.65" />
                <text
                  x={centerX}
                  y={centerY - 4}
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="11"
                  fontWeight="600"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  {diagrams.conceptCenterLabel.split(' ').slice(0, 1).join(' ')}
                </text>
                <text
                  x={centerX}
                  y={centerY + 12}
                  textAnchor="middle"
                  fill="#99F6E4"
                  fontSize="10.5"
                  fontWeight="500"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  {diagrams.conceptCenterLabel.split(' ').slice(1).join(' ') || 'Overview'}
                </text>
              </g>

              {/* Outer Concept Nodes */}
              {diagrams.concepts.map((concept, idx) => {
                const pos = nodePositions[idx];
                const isSelected = concept.id === selectedConcept?.id;
                const words = concept.label.split(' ');
                const line1 = words.slice(0, 2).join(' ');
                const line2 = words.slice(2).join(' ');
                const sev = severityMeta(concept.severity);

                return (
                  <g
                    key={concept.id}
                    transform={`translate(${pos.x}, ${pos.y})`}
                    onClick={() => setSelectedConceptId(concept.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedConceptId(concept.id);
                      }
                    }}
                    role="button"
                    tabIndex={0}
                    aria-pressed={isSelected}
                    className="cursor-pointer outline-none focus-visible:opacity-90"
                  >
                    <rect
                      x="-62"
                      y="-26"
                      width="124"
                      height="52"
                      rx="8"
                      fill={isSelected ? '#0F2B4C' : '#FFFFFF'}
                      stroke={isSelected ? '#0D9488' : '#CBD5E1'}
                      strokeWidth={isSelected ? 2 : 1.25}
                      className="transition-colors duration-150"
                    />
                    <rect
                      x="-54"
                      y="-18"
                      width="4"
                      height="36"
                      rx="2"
                      fill={isSelected ? '#14B8A6' : sev.color}
                    />
                    <text
                      x="3"
                      y={line2 ? '-3' : '4'}
                      textAnchor="middle"
                      fill={isSelected ? '#FFFFFF' : '#0F172A'}
                      fontSize="11"
                      fontWeight="600"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                    >
                      {line1}
                    </text>
                    {line2 && (
                      <text
                        x="3"
                        y="12"
                        textAnchor="middle"
                        fill={isSelected ? '#CBD5E1' : '#475569'}
                        fontSize="10.5"
                        fontWeight="500"
                        fontFamily="Plus Jakarta Sans, sans-serif"
                      >
                        {line2}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>

          {selectedConcept && (() => {
            const sev = severityMeta(selectedConcept.severity);
            const SevIcon = sev.Icon;
            return (
              <div className="lg:col-span-5 flex flex-col justify-between space-y-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-2">
                    <span>{selectedConcept.category}</span>
                    <span aria-hidden="true">·</span>
                    <span
                      className="inline-flex items-center gap-1 font-medium"
                      style={{ color: sev.color }}
                    >
                      <SevIcon className="w-3.5 h-3.5 shrink-0" />
                      {sev.label}
                    </span>
                  </div>
                  <h4 className="text-lg font-semibold text-[#0F2B4C] mb-2">
                    {selectedConcept.label}
                  </h4>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {selectedConcept.summary}
                  </p>
                </div>

                <div className="space-y-4 pt-4 border-t border-slate-200">
                  <div>
                    <p className="text-xs font-semibold text-slate-500 mb-1">Real-world example</p>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      {selectedConcept.example}
                    </p>
                  </div>
                  <div className="bg-[#F0FDFA] rounded-lg p-3.5">
                    <p className="text-xs font-semibold text-teal-800 flex items-center gap-1.5 mb-1">
                      <ShieldCheck className="w-4 h-4 shrink-0" />
                      How to stay protected
                    </p>
                    <p className="text-sm text-slate-800 leading-relaxed">
                      {selectedConcept.prevention}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {diagrams.concepts.map((c) => (
                    <button
                      key={`btn-${c.id}`}
                      type="button"
                      onClick={() => setSelectedConceptId(c.id)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        c.id === selectedConcept.id
                          ? 'bg-[#0F2B4C] text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {c.label}
                    </button>
                  ))}
                </div>
              </div>
            );
          })()}
        </div>
      </section>

      {/* Diagram 2: Malware Comparison Architecture SVG */}
      <section className="bg-white border border-slate-200 rounded-xl shadow-xs p-6 lg:p-8">
        <div className="mb-6">
          <p className="text-xs font-medium text-teal-700 mb-1">Visual Infographic 02</p>
          <h3 className="text-xl font-semibold text-[#0F2B4C] tracking-tight">
            {diagrams.comparisonTitle}
          </h3>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">{diagrams.comparisonSubtitle}</p>
        </div>

        {/* Crisp SVG Comparison Flow Header */}
        <div className="overflow-x-auto pb-2">
          <svg
            viewBox="0 0 920 180"
            className="w-full min-w-[680px] h-auto mb-5"
            role="img"
            aria-label={diagrams.comparisonTitle}
          >
            {/* Background lane */}
            <rect x="0" y="0" width="920" height="180" rx="10" fill="#F8FAFC" stroke="#E2E8F0" />
            {diagrams.comparisonRows.map((row, i) => {
              const count = diagrams.comparisonRows.length;
              const gap = 16;
              const usableW = 920 - 32 - gap * (count - 1);
              const cardW = usableW / count;
              const x = 16 + i * (cardW + gap);
              const tone = tonePalette[row.accentTone] ?? tonePalette.navy;

              return (
                <g key={row.name} transform={`translate(${x}, 18)`}>
                  <rect
                    width={cardW}
                    height="104"
                    rx="8"
                    fill="#FFFFFF"
                    stroke="#CBD5E1"
                    strokeWidth="1"
                  />
                  <rect width={cardW} height="34" rx="8" fill={tone.header} />
                  <rect y="22" width={cardW} height="12" fill={tone.header} />
                  <text
                    x="14"
                    y="22"
                    fill="#FFFFFF"
                    fontSize="12.5"
                    fontWeight="600"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    {row.name}
                  </text>
                  <text
                    x="14"
                    y="54"
                    fill="#475569"
                    fontSize="10.5"
                    fontWeight="500"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    {row.subtype.slice(0, 28)}
                  </text>
                  <rect x="14" y="66" width={cardW - 28} height="24" rx="5" fill={tone.soft} />
                  <text
                    x={cardW / 2}
                    y="82"
                    textAnchor="middle"
                    fill={tone.text}
                    fontSize="10.5"
                    fontWeight="600"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    {row.hostDependency}
                  </text>
                  {/* Downward connector to defense layer */}
                  <line
                    x1={cardW / 2}
                    y1="104"
                    x2={cardW / 2}
                    y2="128"
                    stroke="#94A3B8"
                    strokeWidth="1.5"
                    strokeDasharray="3 3"
                  />
                  <polygon
                    points={`${cardW / 2 - 4},125 ${cardW / 2 + 4},125 ${cardW / 2},132`}
                    fill="#0D9488"
                  />
                </g>
              );
            })}

            {/* Unified Defense Layer Bar */}
            <rect x="16" y="138" width="888" height="28" rx="6" fill="#0F2B4C" />
            <text
              x="460"
              y="156"
              textAnchor="middle"
              fill="#F0FDFA"
              fontSize="11.5"
              fontWeight="600"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              Defense Layer · Windows Defender Real-Time Protection + Updated OS + Safe User Habits
            </text>
          </svg>
        </div>

        {/* Accessible Tabular Matrix */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                <th className="py-2.5 pr-4 whitespace-nowrap">Type</th>
                <th className="py-2.5 px-4 whitespace-nowrap">Spread Vector</th>
                <th className="py-2.5 px-4 whitespace-nowrap">Stealth / Disguise</th>
                <th className="py-2.5 px-4 whitespace-nowrap">Primary Impact</th>
                <th className="py-2.5 pl-4 whitespace-nowrap">Key Defense</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {diagrams.comparisonRows.map((row) => (
                <tr key={`row-${row.name}`} className="align-top">
                  <td className="py-3.5 pr-4 font-semibold text-[#0F2B4C] whitespace-nowrap">
                    {row.name}
                  </td>
                  <td className="py-3.5 px-4 text-slate-700 leading-relaxed min-w-[180px]">
                    {row.spreadVector}
                  </td>
                  <td className="py-3.5 px-4 text-slate-700 leading-relaxed min-w-[180px]">
                    {row.stealthMechanism}
                  </td>
                  <td className="py-3.5 px-4 text-slate-700 leading-relaxed min-w-[180px]">
                    {row.primaryImpact}
                  </td>
                  <td className="py-3.5 pl-4 text-teal-800 font-medium leading-relaxed min-w-[180px]">
                    {row.defenseTip}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Diagram 3: Windows Defender / Practice Scan Modes Comparator */}
      <section className="bg-white border border-slate-200 rounded-xl shadow-xs p-6 lg:p-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-medium text-teal-700 mb-1">Visual Infographic 03</p>
            <h3 className="text-xl font-semibold text-[#0F2B4C] tracking-tight">
              {diagrams.practiceTitle}
            </h3>
            <p className="text-sm text-slate-600 mt-1">{diagrams.practiceSubtitle}</p>
          </div>
          <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start md:self-auto">
            {diagrams.practiceModes.map((mode) => (
              <button
                key={mode.id}
                type="button"
                onClick={() => setActiveScanId(mode.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  mode.id === activeScan?.id
                    ? 'bg-white text-[#0F2B4C] shadow-xs'
                    : 'text-slate-600 hover:text-[#0F2B4C]'
                }`}
              >
                {mode.name}
              </button>
            ))}
          </div>
        </div>

        {activeScan && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-5">
              {/* SVG metric bars */}
              {[
                { label: 'Scan Scope (Areas Checked)', value: activeScan.scopePercent, fill: '#0F2B4C' },
                { label: 'Inspection Depth', value: activeScan.depthPercent, fill: '#0D9488' },
                { label: 'Relative Speed', value: activeScan.speedPercent, fill: '#0284C7' },
              ].map((metric) => (
                <div key={metric.label} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-medium text-slate-700">
                    <span>{metric.label}</span>
                    <span className="font-mono tabular-nums text-[#0F2B4C]">{metric.value}%</span>
                  </div>
                  <svg viewBox="0 0 400 12" className="w-full h-3" aria-hidden="true">
                    <rect x="0" y="0" width="400" height="12" rx="6" fill="#E2E8F0" />
                    <rect
                      x="0"
                      y="0"
                      width={Math.max(12, Math.round((metric.value / 100) * 400))}
                      height="12"
                      rx="6"
                      fill={metric.fill}
                      className="transition-all duration-300"
                    />
                  </svg>
                </div>
              ))}
              <p className="text-xs font-mono text-slate-500 pt-2">
                Navigation path: {activeScan.navigationPath}
              </p>
            </div>

            <div className="lg:col-span-5 bg-[#F8FAFC] border border-slate-200 rounded-lg p-5 space-y-4">
              <div className="flex items-baseline justify-between gap-2">
                <h4 className="text-base font-semibold text-[#0F2B4C]">{activeScan.name}</h4>
                <span className="text-xs font-mono tabular-nums text-teal-700 font-medium whitespace-nowrap">
                  Est. {activeScan.durationLabel}
                </span>
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500 mb-1">What it inspects</p>
                <p className="text-sm text-slate-700 leading-relaxed">{activeScan.whatItScans}</p>
              </div>
              <div className="pt-3 border-t border-slate-200">
                <p className="text-xs font-semibold text-slate-500 mb-1 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-teal-700" />
                  Best time to run
                </p>
                <p className="text-sm text-slate-800 leading-relaxed">{activeScan.whenToUse}</p>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
