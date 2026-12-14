import React, { useState } from 'react';
import {
  Check,
  CheckCircle2,
  AlertCircle,
  RotateCcw,
  Info,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Award,
  Camera,
} from 'lucide-react';
import { AppLanguage } from '../types';

export interface IncisorAnatomyCheckItem {
  id: string;
  name: string;
  fdiNumber: number; // FDI notation: 11, 12, 21, 22, 31, 32, 41, 42
  arch: 'maxillary' | 'mandibular';
  position: 'central' | 'lateral';
  side: 'right' | 'left';
  hindiName: string;
  marathiName: string;
  /** Normalized (0..1) focal coordinates in an anterior smile camera frame */
  focusCoords: { x: number; y: number };
  anatomicalRequirements: {
    incisalEdge: string; // e.g., straight horizontal incisal margin, slight mamelons or even wear
    mesiodistalContour: string; // crown shape: wider mesiodistally, rounded distal angle, sharp mesioincisal angle
    cingulumMarginalRidges: string; // lingual anatomy: lingual fossa, cingulum prominence
    cervicalLineMargin: string; // cementoenamel curvature facing incisally
  };
}

export const EIGHT_INCISORS: IncisorAnatomyCheckItem[] = [
  // Maxillary (Upper Arch) - Right to Left
  {
    id: 'tooth-12',
    name: 'Maxillary Right Lateral Incisor',
    fdiNumber: 12,
    arch: 'maxillary',
    position: 'lateral',
    side: 'right',
    hindiName: 'ऊपरी दायाँ पार्श्व कृन्तक (Tooth 12)',
    marathiName: 'वरील उजवा लॅटरल इन्सायझर (Tooth 12)',
    focusCoords: { x: 0.34, y: 0.39 },
    anatomicalRequirements: {
      incisalEdge: 'More rounded disto-incisal angle, slight slope toward distal.',
      mesiodistalContour: 'Narrower crown than central incisor, convex labial surface.',
      cingulumMarginalRidges: 'Prominent cingulum with deep lingual pit/fossa.',
      cervicalLineMargin: 'Convex curvature pointing towards root on labial, towards incisal on mesial.',
    },
  },
  {
    id: 'tooth-11',
    name: 'Maxillary Right Central Incisor',
    fdiNumber: 11,
    arch: 'maxillary',
    position: 'central',
    side: 'right',
    hindiName: 'ऊपरी दायाँ केंद्रीय कृन्तक (Tooth 11)',
    marathiName: 'वरील उजवा सेंट्रल इन्सायझर (Tooth 11)',
    focusCoords: { x: 0.45, y: 0.37 },
    anatomicalRequirements: {
      incisalEdge: 'Broad, straight horizontal cutting edge; sharp 90° mesioincisal angle.',
      mesiodistalContour: 'Widest anterior crown mesiodistally; trapezoidal/shovel-shaped contour.',
      cingulumMarginalRidges: 'Smooth, well-defined lingual fossa bounded by distinct marginal ridges.',
      cervicalLineMargin: 'Greatest curvature of cervical line (CEJ) of all teeth on mesial aspect.',
    },
  },
  {
    id: 'tooth-21',
    name: 'Maxillary Left Central Incisor',
    fdiNumber: 21,
    arch: 'maxillary',
    position: 'central',
    side: 'left',
    hindiName: 'ऊपरी बायाँ केंद्रीय कृन्तक (Tooth 21)',
    marathiName: 'वरील डावा सेंट्रल इन्सायझर (Tooth 21)',
    focusCoords: { x: 0.55, y: 0.37 },
    anatomicalRequirements: {
      incisalEdge: 'Symmetrical straight incisal edge; sharp mesioincisal corner, slightly rounded disto-incisal.',
      mesiodistalContour: 'Trapezoidal labial outline, subtle labial development grooves.',
      cingulumMarginalRidges: 'Broad lingual fossa and smooth cervical cingulum.',
      cervicalLineMargin: 'Deep mesial gingival scallop matching midline symmetry.',
    },
  },
  {
    id: 'tooth-22',
    name: 'Maxillary Left Lateral Incisor',
    fdiNumber: 22,
    arch: 'maxillary',
    position: 'lateral',
    side: 'left',
    hindiName: 'ऊपरी बायाँ पार्श्व कृन्तक (Tooth 22)',
    marathiName: 'वरील डावा लॅटरल इन्सायझर (Tooth 22)',
    focusCoords: { x: 0.66, y: 0.39 },
    anatomicalRequirements: {
      incisalEdge: 'Rounder disto-incisal angle than central; distinct incisal curvature.',
      mesiodistalContour: 'Delicate, curved crown silhouette; highly esthetic golden proportion ratio.',
      cingulumMarginalRidges: 'Deep lingual developmental groove and prominent marginal ridges.',
      cervicalLineMargin: 'Smooth scalloped cervical gingival margin.',
    },
  },

  // Mandibular (Lower Arch) - Right to Left
  {
    id: 'tooth-42',
    name: 'Mandibular Right Lateral Incisor',
    fdiNumber: 42,
    arch: 'mandibular',
    position: 'lateral',
    side: 'right',
    hindiName: 'निचला दायाँ पार्श्व कृन्तक (Tooth 42)',
    marathiName: 'खालील उजवा लॅटरल इन्सायझर (Tooth 42)',
    focusCoords: { x: 0.36, y: 0.62 },
    anatomicalRequirements: {
      incisalEdge: 'Incisal edge tilted slightly lingually on distal (curved arch alignment).',
      mesiodistalContour: 'Slightly wider and longer crown than mandibular central incisor.',
      cingulumMarginalRidges: 'Smooth lingual surface with subtle cingulum offset to distal.',
      cervicalLineMargin: 'Pronounced mesial cervical curvature convex toward incisal.',
    },
  },
  {
    id: 'tooth-41',
    name: 'Mandibular Right Central Incisor',
    fdiNumber: 41,
    arch: 'mandibular',
    position: 'central',
    side: 'right',
    hindiName: 'निचला दायाँ केंद्रीय कृन्तक (Tooth 41)',
    marathiName: 'खालील उजवा सेंट्रल इन्सायझर (Tooth 41)',
    focusCoords: { x: 0.46, y: 0.63 },
    anatomicalRequirements: {
      incisalEdge: 'Bilateral symmetrical, straight horizontal edge perpendicular to root axis.',
      mesiodistalContour: 'Smallest tooth in human dentition; narrowest crown with sharp 90° angles.',
      cingulumMarginalRidges: 'Very smooth lingual surface; indistinct ridges and subtle cingulum.',
      cervicalLineMargin: 'Uniform cervical curvature pointing toward incisal edge on proximal surfaces.',
    },
  },
  {
    id: 'tooth-31',
    name: 'Mandibular Left Central Incisor',
    fdiNumber: 31,
    arch: 'mandibular',
    position: 'central',
    side: 'left',
    hindiName: 'निचला बायाँ केंद्रीय कृन्तक (Tooth 31)',
    marathiName: 'खालील डावा सेंट्रल इन्सायझर (Tooth 31)',
    focusCoords: { x: 0.54, y: 0.63 },
    anatomicalRequirements: {
      incisalEdge: 'Perfect bilateral symmetry, straight incisal edge perpendicular to long axis.',
      mesiodistalContour: 'Narrow chisel-shaped crown with parallel proximal surfaces.',
      cingulumMarginalRidges: 'Flat to shallow lingual fossa without deep pits.',
      cervicalLineMargin: 'Uniform symmetrical gingival contour meeting midline.',
    },
  },
  {
    id: 'tooth-32',
    name: 'Mandibular Left Lateral Incisor',
    fdiNumber: 32,
    arch: 'mandibular',
    position: 'lateral',
    side: 'left',
    hindiName: 'निचला बायाँ पार्श्व कृन्तक (Tooth 32)',
    marathiName: 'खालील डावा लॅटरल इन्सायझर (Tooth 32)',
    focusCoords: { x: 0.64, y: 0.62 },
    anatomicalRequirements: {
      incisalEdge: 'Incisal edge twists distolingually to follow lower dental arch curvature.',
      mesiodistalContour: 'Asymmetrical fan shape; distal surface slightly shorter than mesial.',
      cingulumMarginalRidges: 'Smooth lingual fossa bounded by faint mesial and distal ridges.',
      cervicalLineMargin: 'Slightly curved cervical margin maintaining periodontal seal.',
    },
  },
];

export interface IncisorChecklistState {
  [toothId: string]: {
    incisalEdgeVerified: boolean;
    mesiodistalContourVerified: boolean;
    cingulumVerified: boolean;
    cervicalMarginVerified: boolean;
    isFullyVerified: boolean;
    notes?: string;
  };
}

export function createInitialIncisorChecklist(): IncisorChecklistState {
  const initial: IncisorChecklistState = {};
  EIGHT_INCISORS.forEach((tooth) => {
    initial[tooth.id] = {
      incisalEdgeVerified: false,
      mesiodistalContourVerified: false,
      cingulumVerified: false,
      cervicalMarginVerified: false,
      isFullyVerified: false,
    };
  });
  return initial;
}

interface IncisorChecklistProps {
  language?: AppLanguage | 'hinglish';
  onAllVerified?: () => void;
  className?: string;
  checklist?: IncisorChecklistState;
  onChecklistChange?: (next: IncisorChecklistState) => void;
  activeToothId?: string;
  onActiveToothChange?: (toothId: string) => void;
  onInspectInCamera?: (toothId: string) => void;
}

export const IncisorChecklist: React.FC<IncisorChecklistProps> = ({
  language = 'en',
  onAllVerified,
  className = '',
  checklist: controlledChecklist,
  onChecklistChange,
  activeToothId: controlledActiveToothId,
  onActiveToothChange,
  onInspectInCamera,
}) => {
  const isHindi = language === 'hi';
  const isMarathi = language === 'mr';

  // State mapping for each tooth verification (controlled or uncontrolled)
  const [internalChecklist, setInternalChecklist] = useState<IncisorChecklistState>(
    createInitialIncisorChecklist
  );
  const [internalActiveToothId, setInternalActiveToothId] = useState<string>('tooth-11');
  const [archFilter, setArchFilter] = useState<'all' | 'maxillary' | 'mandibular'>('all');
  const [showAnatomyGuide, setShowAnatomyGuide] = useState<boolean>(false);

  const checklist = controlledChecklist ?? internalChecklist;
  const activeToothId = controlledActiveToothId ?? internalActiveToothId;

  const updateChecklist = (
    updater: (prev: IncisorChecklistState) => IncisorChecklistState
  ) => {
    const next = updater(checklist);
    if (onChecklistChange) {
      onChecklistChange(next);
    } else {
      setInternalChecklist(next);
    }
    const newVerified = EIGHT_INCISORS.filter((t) => next[t.id]?.isFullyVerified).length;
    if (newVerified === 8 && onAllVerified) {
      onAllVerified();
    }
  };

  const setActiveToothId = (toothId: string) => {
    if (onActiveToothChange) {
      onActiveToothChange(toothId);
    } else {
      setInternalActiveToothId(toothId);
    }
  };

  // Compute stats
  const verifiedCount = EIGHT_INCISORS.filter((t) => checklist[t.id]?.isFullyVerified).length;
  const progressPercent = Math.round((verifiedCount / 8) * 100);

  // Toggle quick complete for a tooth
  const toggleToothFull = (toothId: string) => {
    updateChecklist((prev) => {
      const current = prev[toothId];
      const nextState = !current?.isFullyVerified;
      return {
        ...prev,
        [toothId]: {
          incisalEdgeVerified: nextState,
          mesiodistalContourVerified: nextState,
          cingulumVerified: nextState,
          cervicalMarginVerified: nextState,
          isFullyVerified: nextState,
        },
      };
    });
  };

  // Toggle individual criteria
  const toggleCriterion = (
    toothId: string,
    field: 'incisalEdgeVerified' | 'mesiodistalContourVerified' | 'cingulumVerified' | 'cervicalMarginVerified'
  ) => {
    updateChecklist((prev) => {
      const current = prev[toothId] || {
        incisalEdgeVerified: false,
        mesiodistalContourVerified: false,
        cingulumVerified: false,
        cervicalMarginVerified: false,
        isFullyVerified: false,
      };

      const updatedTooth = {
        ...current,
        [field]: !current[field],
      };

      // Recalculate full verification
      updatedTooth.isFullyVerified =
        updatedTooth.incisalEdgeVerified &&
        updatedTooth.mesiodistalContourVerified &&
        updatedTooth.cingulumVerified &&
        updatedTooth.cervicalMarginVerified;

      return {
        ...prev,
        [toothId]: updatedTooth,
      };
    });
  };

  // Mark all verified
  const markAllVerified = () => {
    updateChecklist(() => {
      const updated: IncisorChecklistState = {};
      EIGHT_INCISORS.forEach((t) => {
        updated[t.id] = {
          incisalEdgeVerified: true,
          mesiodistalContourVerified: true,
          cingulumVerified: true,
          cervicalMarginVerified: true,
          isFullyVerified: true,
        };
      });
      return updated;
    });
  };

  // Reset all
  const resetChecklist = () => {
    updateChecklist(() => createInitialIncisorChecklist());
  };

  const activeTooth = EIGHT_INCISORS.find((t) => t.id === activeToothId) || EIGHT_INCISORS[0];
  const activeToothState = checklist[activeTooth.id] || {
    incisalEdgeVerified: false,
    mesiodistalContourVerified: false,
    cingulumVerified: false,
    cervicalMarginVerified: false,
    isFullyVerified: false,
  };

  const filteredTeeth = EIGHT_INCISORS.filter((tooth) => {
    if (archFilter === 'maxillary') return tooth.arch === 'maxillary';
    if (archFilter === 'mandibular') return tooth.arch === 'mandibular';
    return true;
  });

  return (
    <div
      id="incisor-visual-checklist"
      className={`bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden ${className}`}
    >
      {/* Header bar with progress */}
      <div className="p-4 bg-gradient-to-r from-teal-800 via-teal-700 to-emerald-800 text-white">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-teal-600/50 border border-teal-400/30 text-teal-100">
                <ShieldCheck className="w-4 h-4 text-emerald-300" />
              </span>
              <h3 className="text-sm font-bold tracking-tight">
                {isHindi
                  ? 'आठ कृन्तक (Incisors) ज्यामिति एवं शारीरिक रचना चेकलिस्ट'
                  : isMarathi
                  ? 'आठ इन्सायझर्स (Incisors) रचना व आकार तपासणी यादी'
                  : '8-Incisor Geometry & Anatomy Verification Checklist'}
              </h3>
            </div>
            <p className="text-xs text-teal-100/90 leading-relaxed">
              {isHindi
                ? 'मुँह के 8 सामने वाले दाँतों (4 ऊपरी + 4 निचले कृन्तक) की सटीक शारीरिक बनावट की पुष्टि करें।'
                : 'Systematically verify each of the eight human incisors against clinical anatomical requirements.'}
            </p>
          </div>

          <div className="text-right shrink-0">
            <div className="text-lg font-black tracking-tight text-emerald-300">
              {verifiedCount} / 8
            </div>
            <span className="text-[10px] uppercase font-bold text-teal-200/90 tracking-wider">
              {progressPercent === 100 ? 'All Verified' : 'Incisors Verified'}
            </span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-3.5 space-y-1.5">
          <div className="w-full bg-teal-950/40 rounded-full h-2 overflow-hidden border border-teal-500/20">
            <div
              className="bg-gradient-to-r from-emerald-400 to-teal-300 h-full rounded-full transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-[11px] text-teal-200/80">
            <span>{progressPercent}% Geometric Compliance</span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={markAllVerified}
                className="text-[10.5px] font-semibold text-emerald-200 hover:text-white underline cursor-pointer"
              >
                Mark All Verified
              </button>
              <span>•</span>
              <button
                type="button"
                onClick={resetChecklist}
                className="text-[10.5px] font-semibold text-teal-200 hover:text-white underline cursor-pointer"
              >
                Reset
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Visual Dentition Arch Selector: 8 Incisors Diagram */}
      <div className="p-3.5 bg-slate-50 border-b border-slate-200 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-bold text-slate-700">Arch Filter:</span>
            <div className="inline-flex rounded-lg bg-slate-200/70 p-0.5 text-[11px] font-semibold">
              <button
                type="button"
                onClick={() => setArchFilter('all')}
                className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                  archFilter === 'all'
                    ? 'bg-white text-slate-900 shadow-2xs font-bold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                All 8 Teeth
              </button>
              <button
                type="button"
                onClick={() => setArchFilter('maxillary')}
                className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                  archFilter === 'maxillary'
                    ? 'bg-white text-slate-900 shadow-2xs font-bold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Maxillary (Upper 4)
              </button>
              <button
                type="button"
                onClick={() => setArchFilter('mandibular')}
                className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                  archFilter === 'mandibular'
                    ? 'bg-white text-slate-900 shadow-2xs font-bold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Mandibular (Lower 4)
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowAnatomyGuide(!showAnatomyGuide)}
            className="text-xs text-teal-700 hover:text-teal-900 font-semibold flex items-center gap-1 cursor-pointer"
          >
            <Info className="w-3.5 h-3.5" />
            <span>{showAnatomyGuide ? 'Hide Guide' : 'Anatomy Criteria'}</span>
            {showAnatomyGuide ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
          </button>
        </div>

        {/* Anatomical Reference Primer Drawer */}
        {showAnatomyGuide && (
          <div className="p-3 bg-teal-50/80 border border-teal-200 rounded-xl text-xs text-teal-950 space-y-2 animate-in fade-in duration-200">
            <div className="flex items-center gap-1.5 font-bold text-teal-900">
              <Sparkles className="w-4 h-4 text-teal-600" />
              <span>Standard Clinical Geometry Criteria for Incisors:</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-teal-900/90 leading-relaxed">
              <div className="p-2 bg-white/80 rounded-lg border border-teal-100">
                <span className="font-bold text-teal-800 block">1. Incisal Edge & Margin:</span>
                Proper incisal biting ridge geometry without fracture, excessive attrition, or irregular jagged steps.
              </div>
              <div className="p-2 bg-white/80 rounded-lg border border-teal-100">
                <span className="font-bold text-teal-800 block">2. Mesiodistal Crown Silhouette:</span>
                Distinct mesioincisal and distoincisal angles respecting anatomical taper toward the cervical third.
              </div>
              <div className="p-2 bg-white/80 rounded-lg border border-teal-100">
                <span className="font-bold text-teal-800 block">3. Cingulum & Marginal Ridges:</span>
                Lingual anatomical fossa curvature, marginal ridge convergence, and intact basal cingulum.
              </div>
              <div className="p-2 bg-white/80 rounded-lg border border-teal-100">
                <span className="font-bold text-teal-800 block">4. Cervical Line (CEJ) & Gingival Margin:</span>
                Consistent scalloped contour pointing toward incisal edge on proximal surfaces.
              </div>
            </div>
          </div>
        )}

        {/* 8-Incisor Visual Diagram Buttons (Dental Arch Representation) */}
        <div className="space-y-2">
          {/* Maxillary (Upper Arch) */}
          {(archFilter === 'all' || archFilter === 'maxillary') && (
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[10px] font-bold text-slate-500 uppercase tracking-wider px-1">
                <span>Maxillary (Upper) Arch</span>
                <span>FDI #12, 11 | #21, 22</span>
              </div>
              <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
                {EIGHT_INCISORS.slice(0, 4).map((tooth) => {
                  const isVerified = checklist[tooth.id]?.isFullyVerified;
                  const isSelected = tooth.id === activeToothId;
                  return (
                    <button
                      key={tooth.id}
                      type="button"
                      onClick={() => setActiveToothId(tooth.id)}
                      className={`relative p-2 rounded-xl text-left border transition-all cursor-pointer flex flex-col justify-between min-h-[64px] ${
                        isSelected
                          ? 'border-teal-600 bg-teal-50/70 ring-2 ring-teal-600/30 shadow-xs'
                          : isVerified
                          ? 'border-emerald-200 bg-emerald-50/50 hover:bg-emerald-50 text-slate-800'
                          : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-black text-slate-900 bg-slate-200/60 px-1.5 py-0.5 rounded">
                          #{tooth.fdiNumber}
                        </span>
                        {isVerified ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        ) : (
                          <div className="w-3.5 h-3.5 rounded-full border border-slate-300" />
                        )}
                      </div>
                      <div className="mt-1">
                        <span className="text-[10px] font-bold text-slate-800 line-clamp-1 block">
                          {tooth.position === 'central' ? 'Central' : 'Lateral'} ({tooth.side[0].toUpperCase()})
                        </span>
                        <span className="text-[9px] text-slate-500 block truncate">
                          {tooth.arch === 'maxillary' ? 'Upper' : 'Lower'}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Mandibular (Lower Arch) */}
          {(archFilter === 'all' || archFilter === 'mandibular') && (
            <div className="space-y-1 pt-1">
              <div className="flex items-center justify-between text-[10px] font-bold text-slate-500 uppercase tracking-wider px-1">
                <span>Mandibular (Lower) Arch</span>
                <span>FDI #42, 41 | #31, 32</span>
              </div>
              <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
                {EIGHT_INCISORS.slice(4, 8).map((tooth) => {
                  const isVerified = checklist[tooth.id]?.isFullyVerified;
                  const isSelected = tooth.id === activeToothId;
                  return (
                    <button
                      key={tooth.id}
                      type="button"
                      onClick={() => setActiveToothId(tooth.id)}
                      className={`relative p-2 rounded-xl text-left border transition-all cursor-pointer flex flex-col justify-between min-h-[64px] ${
                        isSelected
                          ? 'border-teal-600 bg-teal-50/70 ring-2 ring-teal-600/30 shadow-xs'
                          : isVerified
                          ? 'border-emerald-200 bg-emerald-50/50 hover:bg-emerald-50 text-slate-800'
                          : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-black text-slate-900 bg-slate-200/60 px-1.5 py-0.5 rounded">
                          #{tooth.fdiNumber}
                        </span>
                        {isVerified ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        ) : (
                          <div className="w-3.5 h-3.5 rounded-full border border-slate-300" />
                        )}
                      </div>
                      <div className="mt-1">
                        <span className="text-[10px] font-bold text-slate-800 line-clamp-1 block">
                          {tooth.position === 'central' ? 'Central' : 'Lateral'} ({tooth.side[0].toUpperCase()})
                        </span>
                        <span className="text-[9px] text-slate-500 block truncate">
                          {tooth.arch === 'maxillary' ? 'Upper' : 'Lower'}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Active Tooth Verification Detail Panel */}
      <div className="p-4 space-y-4">
        {/* Active Tooth Title & Quick Action */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-3 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded-md bg-teal-700 text-white font-black text-xs">
                FDI #{activeTooth.fdiNumber}
              </span>
              <h4 className="text-sm font-bold text-slate-900">
                {activeTooth.name}
              </h4>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              {isHindi ? activeTooth.hindiName : isMarathi ? activeTooth.marathiName : `${activeTooth.arch === 'maxillary' ? 'Upper' : 'Lower'} Arch • ${activeTooth.side.toUpperCase()} Quadrant`}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {onInspectInCamera && (
              <button
                type="button"
                onClick={() => onInspectInCamera(activeTooth.id)}
                className="py-2 px-3 rounded-xl text-xs font-bold bg-teal-600 hover:bg-teal-700 text-white shadow-xs transition-all cursor-pointer inline-flex items-center gap-1.5"
              >
                <Camera className="w-3.5 h-3.5" />
                <span>Inspect #{activeTooth.fdiNumber} in Camera</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => toggleToothFull(activeTooth.id)}
              className={`py-2 px-3.5 rounded-xl text-xs font-bold transition-all cursor-pointer inline-flex items-center justify-center gap-2 ${
                activeToothState.isFullyVerified
                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-300'
              }`}
            >
              <Check className="w-4 h-4" />
              <span>
                {activeToothState.isFullyVerified
                  ? 'Marked as Fully Verified'
                  : 'Mark All Criteria Satisfied'}
              </span>
            </button>
          </div>
        </div>

        {/* 4 Anatomical Requirements Criteria for the Active Incisor */}
        <div className="space-y-2.5">
          <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
            Anatomical Verification Requirements
          </span>

          {/* Criterion 1: Incisal Edge */}
          <div
            onClick={() => toggleCriterion(activeTooth.id, 'incisalEdgeVerified')}
            className={`p-3 rounded-xl border transition-all cursor-pointer flex items-start gap-3 ${
              activeToothState.incisalEdgeVerified
                ? 'border-emerald-300 bg-emerald-50/60'
                : 'border-slate-200 bg-white hover:bg-slate-50'
            }`}
          >
            <div className="pt-0.5 shrink-0">
              <div
                className={`w-5 h-5 rounded-md flex items-center justify-center border transition-colors ${
                  activeToothState.incisalEdgeVerified
                    ? 'bg-emerald-600 border-emerald-600 text-white'
                    : 'border-slate-300 bg-white'
                }`}
              >
                {activeToothState.incisalEdgeVerified && <Check className="w-3.5 h-3.5 stroke-[3]" />}
              </div>
            </div>
            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-900">
                  1. Incisal Edge & Margin Geometry
                </span>
                {activeToothState.incisalEdgeVerified && (
                  <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-emerald-100 text-emerald-800">
                    Compliant
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {activeTooth.anatomicalRequirements.incisalEdge}
              </p>
            </div>
          </div>

          {/* Criterion 2: Mesiodistal Crown Silhouette */}
          <div
            onClick={() => toggleCriterion(activeTooth.id, 'mesiodistalContourVerified')}
            className={`p-3 rounded-xl border transition-all cursor-pointer flex items-start gap-3 ${
              activeToothState.mesiodistalContourVerified
                ? 'border-emerald-300 bg-emerald-50/60'
                : 'border-slate-200 bg-white hover:bg-slate-50'
            }`}
          >
            <div className="pt-0.5 shrink-0">
              <div
                className={`w-5 h-5 rounded-md flex items-center justify-center border transition-colors ${
                  activeToothState.mesiodistalContourVerified
                    ? 'bg-emerald-600 border-emerald-600 text-white'
                    : 'border-slate-300 bg-white'
                }`}
              >
                {activeToothState.mesiodistalContourVerified && <Check className="w-3.5 h-3.5 stroke-[3]" />}
              </div>
            </div>
            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-900">
                  2. Mesiodistal Contour & Angles
                </span>
                {activeToothState.mesiodistalContourVerified && (
                  <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-emerald-100 text-emerald-800">
                    Compliant
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {activeTooth.anatomicalRequirements.mesiodistalContour}
              </p>
            </div>
          </div>

          {/* Criterion 3: Cingulum & Marginal Ridges */}
          <div
            onClick={() => toggleCriterion(activeTooth.id, 'cingulumVerified')}
            className={`p-3 rounded-xl border transition-all cursor-pointer flex items-start gap-3 ${
              activeToothState.cingulumVerified
                ? 'border-emerald-300 bg-emerald-50/60'
                : 'border-slate-200 bg-white hover:bg-slate-50'
            }`}
          >
            <div className="pt-0.5 shrink-0">
              <div
                className={`w-5 h-5 rounded-md flex items-center justify-center border transition-colors ${
                  activeToothState.cingulumVerified
                    ? 'bg-emerald-600 border-emerald-600 text-white'
                    : 'border-slate-300 bg-white'
                }`}
              >
                {activeToothState.cingulumVerified && <Check className="w-3.5 h-3.5 stroke-[3]" />}
              </div>
            </div>
            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-900">
                  3. Cingulum & Lingual Fossa Geometry
                </span>
                {activeToothState.cingulumVerified && (
                  <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-emerald-100 text-emerald-800">
                    Compliant
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {activeTooth.anatomicalRequirements.cingulumMarginalRidges}
              </p>
            </div>
          </div>

          {/* Criterion 4: Cervical Line (CEJ) & Gingival Margin */}
          <div
            onClick={() => toggleCriterion(activeTooth.id, 'cervicalMarginVerified')}
            className={`p-3 rounded-xl border transition-all cursor-pointer flex items-start gap-3 ${
              activeToothState.cervicalMarginVerified
                ? 'border-emerald-300 bg-emerald-50/60'
                : 'border-slate-200 bg-white hover:bg-slate-50'
            }`}
          >
            <div className="pt-0.5 shrink-0">
              <div
                className={`w-5 h-5 rounded-md flex items-center justify-center border transition-colors ${
                  activeToothState.cervicalMarginVerified
                    ? 'bg-emerald-600 border-emerald-600 text-white'
                    : 'border-slate-300 bg-white'
                }`}
              >
                {activeToothState.cervicalMarginVerified && <Check className="w-3.5 h-3.5 stroke-[3]" />}
              </div>
            </div>
            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-900">
                  4. Cervical Margin (CEJ) Scallop
                </span>
                {activeToothState.cervicalMarginVerified && (
                  <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-emerald-100 text-emerald-800">
                    Compliant
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {activeTooth.anatomicalRequirements.cervicalLineMargin}
              </p>
            </div>
          </div>
        </div>

        {/* Completion Milestone Card */}
        {progressPercent === 100 && (
          <div className="p-3.5 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl shadow-xs flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
              <Award className="w-6 h-6 text-yellow-300" />
            </div>
            <div>
              <h5 className="text-xs font-bold">All 8 Incisors Anatomically Verified!</h5>
              <p className="text-[11px] text-white/90 leading-tight">
                All 4 maxillary and 4 mandibular incisors have fulfilled their geometric requirements (incisal edge, contour, cingulum, and cervical margin).
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
