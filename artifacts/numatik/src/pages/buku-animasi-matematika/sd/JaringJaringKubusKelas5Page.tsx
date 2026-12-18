import { useCallback, useEffect, useRef, useState } from "react";
import { Sparkles } from "lucide-react";
import PageNavigation from "@/components/PageNavigation";
import Starfield from "@/components/Starfield";
import { useTheme } from "@/contexts/ThemeContext";
import { playPopSound } from "@/hooks/useAudio";

const NET_PATTERNS: [number, number][][] = [
  [[1,0],[0,1],[1,1],[2,1],[1,2],[1,3]],
  [[0,0],[1,0],[2,0],[3,0],[1,1],[2,-1]],
  [[0,0],[0,1],[0,2],[1,1],[2,1],[3,1]],
  [[0,0],[0,1],[0,2],[1,2],[1,3],[1,4]],
  [[0,0],[0,1],[1,1],[1,2],[1,3],[2,1]],
  [[0,0],[0,1],[1,1],[1,2],[1,3],[2,2]],
  [[0,0],[0,1],[1,1],[1,2],[1,3],[2,3]],
  [[0,0],[0,1],[1,1],[1,2],[2,1],[3,1]],
  [[0,0],[0,1],[1,1],[1,2],[2,2],[2,3]],
  [[0,0],[0,1],[1,1],[2,1],[2,2],[3,1]],
  [[0,0],[0,1],[1,1],[2,1],[3,1],[3,2]],
];

type FName = "front" | "back" | "left" | "right" | "top" | "bottom";
const ALL_FACES: FName[] = ["front", "back", "left", "right", "top", "bottom"];
const FACE_COLORS: Record<FName, string> = {
  front: "#1769ff",
  back: "#7c3aed",
  left: "#00a86b",
  right: "#f97316",
  top: "#facc15",
  bottom: "#ef3340",
};
const OPEN_ORDER: FName[] = ["top", "left", "right", "bottom", "front"];
const S = 80;
const H = S / 2;
const TRANS = "transform 1.6s cubic-bezier(0.4, 0, 0.2, 1)";

const getFaceLabels = (lang: string): Record<FName, string> => {
  if (lang === "en") return { front: "FRONT", back: "BACK", left: "LEFT", right: "RIGHT", top: "TOP", bottom: "BOTTOM" };
  if (lang === "ja") return { front: "前", back: "後", left: "左", right: "右", top: "上", bottom: "下" };
  return { front: "DEPAN", back: "BELAKANG", left: "KIRI", right: "KANAN", top: "ATAS", bottom: "BAWAH" };
};

const CUBE_S = 90;
const CUBE_H = CUBE_S / 2;
const FACE_TRANSFORMS: Record<FName, string> = {
  front: `translateZ(${CUBE_H}px)`,
  back: `rotateY(180deg) translateZ(${CUBE_H}px)`,
  left: `rotateY(-90deg) translateZ(${CUBE_H}px)`,
  right: `rotateY(90deg) translateZ(${CUBE_H}px)`,
  top: `rotateX(90deg) translateZ(${CUBE_H}px)`,
  bottom: `rotateX(-90deg) translateZ(${CUBE_H}px)`,
};

function SimpleRotatableCube({ lang }: { lang: string }) {
  const { isDark } = useTheme();
  const [rotX, setRotX] = useState(-22);
  const [rotY, setRotY] = useState(35);
  const [isDragging, setIsDragging] = useState(false);
  const dragRef = useRef({ sx: 0, sy: 0, bx: -22, by: 35 });
  const isDragRef = useRef(false);
  const rafRef = useRef<number | null>(null);
  const tickRef = useRef(0);
  const rotYRef = useRef(35);

  useEffect(() => {
    const animate = () => {
      if (!isDragRef.current) {
        tickRef.current += 1;
        rotYRef.current += 0.22;
        const rx = -18 + Math.sin(tickRef.current * 0.012) * 22;
        setRotY(rotYRef.current);
        setRotX(rx);
      }
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const onMouseDown = (event: React.MouseEvent) => {
    isDragRef.current = true;
    setIsDragging(true);
    dragRef.current = { sx: event.clientX, sy: event.clientY, bx: rotX, by: rotY };
  };
  const onMouseMove = useCallback((event: MouseEvent) => {
    if (!isDragRef.current) return;
    rotYRef.current = dragRef.current.by + (event.clientX - dragRef.current.sx) * 0.55;
    setRotY(rotYRef.current);
    setRotX(dragRef.current.bx - (event.clientY - dragRef.current.sy) * 0.55);
  }, []);
  const onMouseUp = useCallback(() => {
    isDragRef.current = false;
    setIsDragging(false);
  }, []);
  const onTouchStart = (event: React.TouchEvent) => {
    const touch = event.touches[0];
    isDragRef.current = true;
    setIsDragging(true);
    dragRef.current = { sx: touch.clientX, sy: touch.clientY, bx: rotX, by: rotY };
  };
  const onTouchMove = useCallback((event: TouchEvent) => {
    if (!isDragRef.current) return;
    event.preventDefault();
    const touch = event.touches[0];
    rotYRef.current = dragRef.current.by + (touch.clientX - dragRef.current.sx) * 0.55;
    setRotY(rotYRef.current);
    setRotX(dragRef.current.bx - (touch.clientY - dragRef.current.sy) * 0.55);
  }, []);
  const onTouchEnd = useCallback(() => {
    isDragRef.current = false;
    setIsDragging(false);
  }, []);

  useEffect(() => {
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, [onMouseMove, onMouseUp, onTouchMove, onTouchEnd]);

  const faceLabels = getFaceLabels(lang);
  const autoHint = lang === "en" ? "Auto-rotating · Drag to rotate manually"
    : lang === "ja" ? "自動回転中 · ドラッグで手動回転"
      : "Berputar otomatis · Drag untuk memutar sendiri";

  return (
    <div
      className={isDark ? "bg-slate-900/70 border border-slate-700/50 rounded-xl select-none" : "bg-gray-100 border border-gray-200 rounded-xl select-none"}
      style={{ padding: "12px 0 8px", cursor: isDragging ? "grabbing" : "grab", touchAction: "none" }}
      onMouseDown={onMouseDown}
      onTouchStart={onTouchStart}
    >
      <p className={`text-center font-body mb-1 ${isDark ? "text-white/40" : "text-slate-500"}`} style={{ fontSize: 9 }}>
        {autoHint}
      </p>
      <div className="mx-auto flex items-center justify-center overflow-visible"
        style={{ width: CUBE_S, height: CUBE_S, margin: "0 auto", marginTop: 28, marginBottom: 28 }}>
        <div style={{ width: CUBE_S, height: CUBE_S, position: "relative", transformStyle: "preserve-3d",
          transform: `perspective(700px) rotateX(${rotX}deg) rotateY(${rotY}deg)` }}>
          {(Object.keys(FACE_TRANSFORMS) as FName[]).map(face => (
            <div key={face} style={{ position: "absolute", width: CUBE_S, height: CUBE_S,
              transform: FACE_TRANSFORMS[face], background: FACE_COLORS[face],
              opacity: 1, border: "2px solid rgba(255,255,255,0.85)", borderRadius: 6,
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: "0 0 0 1px rgba(0,0,0,0.16)" }}>
              <span style={{ color: "var(--icon-color)", fontSize: 8, fontWeight: 700,
                letterSpacing: 1, fontFamily: "monospace", textShadow: "0 1px 3px rgba(0,0,0,0.5)" }}>
                {faceLabels[face]}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const FacePanel = ({
  face, isNext, isOpen, onClickFace, onClickNext, style, faceLabels, clickLabel,
}: {
  face: FName; isNext: boolean; isOpen: boolean;
  onClickFace: () => void; onClickNext: () => void;
  style?: React.CSSProperties; faceLabels: Record<FName, string>; clickLabel: string;
}) => {
  const color = FACE_COLORS[face];
  return (
    <div onClick={onClickFace}
      style={{ position: "absolute", width: S, height: S, cursor: "pointer", transformStyle: "preserve-3d", ...style }}>
      <div style={{ position: "absolute", inset: 0, background: color,
        opacity: 1,
        border: isNext ? "3px solid #ffffff" : "2px solid rgba(255,255,255,0.85)",
        borderRadius: 6, display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center", userSelect: "none",
        boxShadow: "0 0 0 1px rgba(0,0,0,0.12)" }}>
        <span style={{ color: "var(--icon-color)", fontSize: 9, fontWeight: 700, letterSpacing: 1, fontFamily: "monospace" }}>
          {faceLabels[face]}
        </span>
        {isNext ? (
          <button onClick={event => { event.stopPropagation(); onClickNext(); }}
            style={{ marginTop: 5, background: "rgba(255,255,255,0.25)",
              border: "1.5px solid var(--icon-stroke)", borderRadius: 10, color: "var(--icon-color)",
              fontSize: 7, fontWeight: 700, padding: "2px 7px", cursor: "pointer", letterSpacing: 0.5 }}>
            {clickLabel}
          </button>
        ) : (
          <span style={{ color: "rgba(255,255,255,0.5)", fontSize: 6, marginTop: 3, fontFamily: "monospace" }}>
            {isOpen ? "▣" : "□"}
          </span>
        )}
      </div>
      <div style={{ position: "absolute", inset: 0, background: color, opacity: 1,
        border: "2px solid rgba(255,255,255,0.85)", borderRadius: 6,
        transform: "rotateY(180deg)", backfaceVisibility: "hidden" }} />
    </div>
  );
};

function InteractiveCube3D({ lang }: { lang: string }) {
  const { isDark } = useTheme();
  const [openFaces, setOpenFaces] = useState<Set<FName>>(new Set());
  const [seqStep, setSeqStep] = useState(-1);
  const [rotX, setRotX] = useState(-22);
  const [rotY, setRotY] = useState(32);
  const [isDragging, setIsDragging] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const dragRef = useRef({ startX: 0, startY: 0, baseRotX: -22, baseRotY: 32 });

  const allOpen = OPEN_ORDER.every(face => openFaces.has(face));
  const allClosed = openFaces.size === 0;
  const isOpen = (face: FName) => openFaces.has(face);

  const toggleFace = useCallback((face: FName) => {
    if (face === "back" || isDragging || isTransitioning) return;
    playPopSound();
    setOpenFaces(previous => {
      const next = new Set(previous);
      if (next.has(face)) next.delete(face);
      else next.add(face);
      return next;
    });
  }, [isDragging, isTransitioning]);

  const openAll = () => {
    if (isTransitioning) return;
    playPopSound();
    setIsTransitioning(true);
    setRotX(-52);
    setRotY(0);
    setTimeout(() => {
      setOpenFaces(new Set(OPEN_ORDER));
      setSeqStep(-1);
    }, 300);
    setTimeout(() => setIsTransitioning(false), 2200);
  };
  const closeAll = () => {
    if (isTransitioning) return;
    playPopSound();
    setIsTransitioning(true);
    setOpenFaces(new Set());
    setSeqStep(-1);
    setTimeout(() => {
      setRotX(-22);
      setRotY(32);
    }, 400);
    setTimeout(() => setIsTransitioning(false), 2200);
  };
  const startSequential = () => {
    if (isTransitioning) return;
    playPopSound();
    setOpenFaces(new Set());
    setRotX(-22);
    setRotY(32);
    setSeqStep(0);
  };
  const openNextSeq = () => {
    if (seqStep < 0 || seqStep >= OPEN_ORDER.length || isTransitioning) return;
    playPopSound();
    setIsTransitioning(true);
    const face = OPEN_ORDER[seqStep];
    setOpenFaces(previous => new Set(previous).add(face));
    const isLast = seqStep === OPEN_ORDER.length - 1;
    if (isLast) {
      setSeqStep(-1);
      setTimeout(() => {
        setRotX(-52);
        setRotY(0);
      }, 400);
    } else {
      setSeqStep(seqStep + 1);
    }
    setTimeout(() => setIsTransitioning(false), 1800);
  };

  const onMouseDown = (event: React.MouseEvent) => {
    setIsDragging(true);
    dragRef.current = { startX: event.clientX, startY: event.clientY, baseRotX: rotX, baseRotY: rotY };
  };
  const onMouseMove = useCallback((event: MouseEvent) => {
    if (!isDragging) return;
    setRotY(dragRef.current.baseRotY + (event.clientX - dragRef.current.startX) * 0.5);
    setRotX(dragRef.current.baseRotX - (event.clientY - dragRef.current.startY) * 0.5);
  }, [isDragging]);
  const onMouseUp = useCallback(() => setIsDragging(false), []);
  const onTouchStart = (event: React.TouchEvent) => {
    const touch = event.touches[0];
    setIsDragging(true);
    dragRef.current = { startX: touch.clientX, startY: touch.clientY, baseRotX: rotX, baseRotY: rotY };
  };
  const onTouchMove = useCallback((event: TouchEvent) => {
    if (!isDragging) return;
    event.preventDefault();
    const touch = event.touches[0];
    setRotY(dragRef.current.baseRotY + (touch.clientX - dragRef.current.startX) * 0.5);
    setRotX(dragRef.current.baseRotX - (touch.clientY - dragRef.current.startY) * 0.5);
  }, [isDragging]);
  const onTouchEnd = useCallback(() => setIsDragging(false), []);

  useEffect(() => {
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, [onMouseMove, onMouseUp, onTouchMove, onTouchEnd]);

  const faceLabels = getFaceLabels(lang);
  const nextFace = seqStep >= 0 ? OPEN_ORDER[seqStep] : null;
  const hint = lang === "en"
    ? `Drag to rotate · Click face to unfold/fold · ${faceLabels.back} (purple) = fixed net base`
    : lang === "ja"
      ? `ドラッグで回転 · 面をクリックで展開/折りたたみ · ${faceLabels.back}（紫）= 展開図の固定基点`
      : `Drag untuk memutar · Klik sisi untuk membongkar/melipat · Sisi ${faceLabels.back} (ungu) = tumpuan tetap jaring-jaring`;
  const baseLabel = lang === "en" ? "★ base" : lang === "ja" ? "★ 基点" : "★ tumpuan";
  const btnSeq = lang === "en" ? "▶ Unfold Step by Step" : lang === "ja" ? "▶ 順番に展開" : "▶ Bongkar Bertahap";
  const btnAll = lang === "en" ? "⊞ Unfold All" : lang === "ja" ? "⊞ 全展開" : "⊞ Bongkar Semua";
  const btnClose = lang === "en" ? "⊟ Fold Back" : lang === "ja" ? "⊟ 元に戻す" : "⊟ Satukan Kembali";
  const baseNote = lang === "en" ? "★ = net base (fixed)" : lang === "ja" ? "★ = 展開図の基点（固定）" : "★ = tumpuan jaring-jaring";
  const clickLabel = lang === "en" ? "CLICK" : lang === "ja" ? "クリック" : "KLIK";
  const commonFaceProps = (face: FName) => ({
    face,
    isNext: nextFace === face,
    isOpen: isOpen(face),
    onClickFace: () => { if (!isDragging) toggleFace(face); },
    onClickNext: openNextSeq,
    faceLabels,
    clickLabel,
  });

  return (
    <div className={isDark ? "bg-slate-900/80 border border-slate-700 rounded-xl p-4 space-y-4" : "bg-white/90 border border-gray-200 rounded-xl p-4 space-y-4"}>
      <p className={isDark ? "text-white/60 text-xs text-center font-body" : "text-slate-600 text-xs text-center font-body"}>{hint}</p>
      <div className="relative mx-auto flex items-center justify-center select-none overflow-visible"
        style={{ width: "100%", height: 360, cursor: isDragging ? "grabbing" : "grab", touchAction: "none" }}
        onMouseDown={onMouseDown} onTouchStart={onTouchStart}>
        <div style={{ width: S, height: S, position: "relative", transformStyle: "preserve-3d",
          transform: `perspective(860px) rotateX(${rotX}deg) rotateY(${rotY}deg)`,
          transition: isDragging ? "none" : "transform 0.6s ease" }}>
          <div style={{ position: "absolute", top: 0, left: 0, width: S, height: S,
            transformStyle: "preserve-3d", transform: `translateZ(-${H}px)`, transition: TRANS }}>
            <div style={{ position: "absolute", width: S, height: S, transformStyle: "preserve-3d", top: 0, left: 0 }}>
                  <div style={{ position: "absolute", inset: 0, background: FACE_COLORS.back, opacity: 1,
                    border: "2px solid rgba(255,255,255,0.85)", borderRadius: 6,
                display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
                    userSelect: "none", boxShadow: "0 0 0 1px rgba(0,0,0,0.12)",
                cursor: "default", pointerEvents: "none" }}>
                <span style={{ color: "var(--icon-color)", fontSize: 9, fontWeight: 700, letterSpacing: 1, fontFamily: "monospace" }}>
                  {faceLabels.back}
                </span>
                <span style={{ color: "rgba(255,255,255,0.7)", fontSize: 7, marginTop: 3, fontFamily: "monospace" }}>
                  {baseLabel}
                </span>
              </div>
            </div>
          </div>
          <div style={{ position: "absolute", top: 0, left: 0, width: S, height: 0, transformStyle: "preserve-3d",
            transformOrigin: "50% 0% 0",
            transform: isOpen("top") ? `translateZ(-${H}px) rotateX(0deg)` : `translateZ(-${H}px) rotateX(-90deg)`,
            transition: TRANS }}>
            <FacePanel {...commonFaceProps("top")} style={{ top: -S, left: 0 }} />
          </div>
          <div style={{ position: "absolute", top: S, left: 0, width: S, height: 0, transformStyle: "preserve-3d",
            transformOrigin: "50% 0% 0",
            transform: isOpen("bottom") ? `translateZ(-${H}px) rotateX(0deg)` : `translateZ(-${H}px) rotateX(90deg)`,
            transition: TRANS }}>
            <FacePanel {...commonFaceProps("bottom")} style={{ top: 0, left: 0 }} />
            <div style={{ position: "absolute", top: S, left: 0, width: S, height: 0, transformStyle: "preserve-3d",
              transformOrigin: "50% 0% 0",
              transform: isOpen("front") ? "rotateX(0deg)" : "rotateX(90deg)", transition: TRANS }}>
              <FacePanel {...commonFaceProps("front")} style={{ top: 0, left: 0 }} />
            </div>
          </div>
          <div style={{ position: "absolute", top: 0, left: 0, width: 0, height: S, transformStyle: "preserve-3d",
            transformOrigin: "0% 50% 0",
            transform: isOpen("left") ? `translateZ(-${H}px) rotateY(0deg)` : `translateZ(-${H}px) rotateY(90deg)`,
            transition: TRANS }}>
            <FacePanel {...commonFaceProps("left")} style={{ top: 0, left: -S }} />
          </div>
          <div style={{ position: "absolute", top: 0, left: S, width: 0, height: S, transformStyle: "preserve-3d",
            transformOrigin: "0% 50% 0",
            transform: isOpen("right") ? `translateZ(-${H}px) rotateY(0deg)` : `translateZ(-${H}px) rotateY(-90deg)`,
            transition: TRANS }}>
            <FacePanel {...commonFaceProps("right")} style={{ top: 0, left: 0 }} />
          </div>
        </div>
      </div>
      <div className="flex flex-wrap gap-2 justify-center">
        <button onClick={startSequential}
          className="px-3 py-1.5 text-xs font-bold bg-cyan-900/60 border border-cyan-600 text-cyan-300 rounded-lg hover:bg-cyan-800/60 transition-colors cursor-pointer font-body">
          {btnSeq}
        </button>
        <button onClick={openAll} disabled={allOpen}
          className="px-3 py-1.5 text-xs font-bold bg-orange-900/60 border border-orange-600 text-orange-300 rounded-lg hover:bg-orange-800/60 transition-colors cursor-pointer font-body disabled:opacity-40">
          {btnAll}
        </button>
        <button onClick={closeAll} disabled={allClosed}
          className="px-3 py-1.5 text-xs font-bold bg-violet-900/60 border border-violet-600 text-violet-300 rounded-lg hover:bg-violet-800/60 transition-colors cursor-pointer font-body disabled:opacity-40">
          {btnClose}
        </button>
      </div>
      <div className="flex flex-wrap gap-1.5 justify-center">
        {ALL_FACES.map(face => (
          <div key={face} className="flex items-center gap-1">
            <div className="w-3 h-3 rounded-sm" style={{ background: FACE_COLORS[face] }} />
            <span className={isDark ? "text-white/50 text-[10px] font-body" : "text-slate-500 text-[10px] font-body"}>{faceLabels[face]}{face === "back" ? " ★" : ""}</span>
          </div>
        ))}
      </div>
      <p className={isDark ? "text-white/30 text-[9px] text-center font-body" : "text-slate-400 text-[9px] text-center font-body"}>{baseNote}</p>
    </div>
  );
}

const NET_COLORS = ["#1769ff", "#7c3aed", "#00a86b", "#f97316", "#facc15", "#ef3340"];
const NET_FACE_NUMBERS: Record<FName, number>[] = [
  { top: 1, left: 2, back: 3, right: 4, bottom: 5, front: 6 },
  { left: 1, back: 2, right: 3, front: 4, bottom: 5, top: 6 },
  { top: 1, back: 2, bottom: 3, right: 4, front: 5, left: 6 },
  { top: 1, back: 2, bottom: 3, right: 4, front: 5, left: 6 },
];
const HINGED_NET_SIZE = 44;
const HINGED_NET_HALF = HINGED_NET_SIZE / 2;
const HINGED_NET_TRANSITION = "transform 1.15s cubic-bezier(0.4, 0, 0.2, 1)";

const HingedNetFace = ({
  face,
  number,
  style,
}: {
  face: FName;
  number: number;
  style?: React.CSSProperties;
}) => (
  <div
    style={{
      position: "absolute",
      width: HINGED_NET_SIZE,
      height: HINGED_NET_SIZE,
      transformStyle: "preserve-3d",
      ...style,
    }}
  >
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: FACE_COLORS[face],
        border: "2px solid rgba(255,255,255,0.9)",
        borderRadius: 5,
        color: "white",
        fontSize: 13,
        fontWeight: 800,
        fontFamily: "monospace",
        boxShadow: "0 0 0 1px rgba(0,0,0,0.12)",
        backfaceVisibility: "hidden",
      }}
    >
      {number}
    </div>
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: FACE_COLORS[face],
        border: "2px solid rgba(255,255,255,0.9)",
        borderRadius: 5,
        transform: "rotateY(180deg)",
        backfaceVisibility: "hidden",
        color: "white",
        fontSize: 13,
        fontWeight: 800,
        fontFamily: "monospace",
      }}
    >
      <span style={{ transform: "scaleX(-1)" }}>{number}</span>
    </div>
  </div>
);

function HingedNetPreview({
  faceNumbers,
  variant,
  lang,
}: {
  faceNumbers: Record<FName, number>;
  variant: 1 | 2 | 3 | 4;
  lang: string;
}) {
  const { isDark } = useTheme();
  const [isOpen, setIsOpen] = useState(true);
  const number = (face: FName) => faceNumbers[face];
  const labels = {
    unfold: lang === "en" ? "Unfold" : lang === "ja" ? "展開" : "Bongkar",
    assemble: lang === "en" ? "Assemble" : lang === "ja" ? "折りたたむ" : "Satukan",
    net: lang === "en" ? "Cube net" : lang === "ja" ? "立方体の展開図" : "Jaring-jaring kubus",
    cube: lang === "en" ? "Assembled cube" : lang === "ja" ? "組み立てた立方体" : "Kubus tersusun",
  };
  const buttonClass = (active: boolean, tone: "cyan" | "violet") =>
    active
      ? `rounded-lg border px-3 py-1.5 text-[10px] font-bold cursor-pointer transition-colors ${
          tone === "cyan"
            ? "border-cyan-500 bg-cyan-900/80 text-cyan-200 hover:bg-cyan-800"
            : "border-violet-500 bg-violet-900/80 text-violet-200 hover:bg-violet-800"
        }`
      : "rounded-lg border border-slate-600 bg-slate-800/40 px-3 py-1.5 text-[10px] font-bold text-slate-500 cursor-default";
  const hinge = (transform: string): React.CSSProperties => ({
    position: "absolute",
    transformStyle: "preserve-3d",
    transition: HINGED_NET_TRANSITION,
    transform,
  });

  const patternOne = (
    <>
      <div style={{ ...hinge(`translateZ(-${HINGED_NET_HALF}px)`), top: 0, left: 0, width: HINGED_NET_SIZE, height: HINGED_NET_SIZE }}>
        <HingedNetFace face="back" number={number("back")} />
      </div>
      <div style={{ ...hinge(`translateZ(-${HINGED_NET_HALF}px) rotateX(${isOpen ? 0 : -90}deg)`), top: 0, left: 0, width: HINGED_NET_SIZE, height: 0, transformOrigin: "50% 0% 0" }}>
        <HingedNetFace face="top" number={number("top")} style={{ top: -HINGED_NET_SIZE, left: 0 }} />
      </div>
      <div style={{ ...hinge(`translateZ(-${HINGED_NET_HALF}px) rotateX(${isOpen ? 0 : 90}deg)`), top: HINGED_NET_SIZE, left: 0, width: HINGED_NET_SIZE, height: 0, transformOrigin: "50% 0% 0" }}>
        <HingedNetFace face="bottom" number={number("bottom")} style={{ top: 0, left: 0 }} />
        <div style={{ ...hinge(`rotateX(${isOpen ? 0 : 90}deg)`), top: HINGED_NET_SIZE, left: 0, width: HINGED_NET_SIZE, height: 0, transformOrigin: "50% 0% 0" }}>
          <HingedNetFace face="front" number={number("front")} style={{ top: 0, left: 0 }} />
        </div>
      </div>
      <div style={{ ...hinge(`translateZ(-${HINGED_NET_HALF}px) rotateY(${isOpen ? 0 : 90}deg)`), top: 0, left: 0, width: 0, height: HINGED_NET_SIZE, transformOrigin: "0% 50% 0" }}>
        <HingedNetFace face="left" number={number("left")} style={{ top: 0, left: -HINGED_NET_SIZE }} />
      </div>
      <div style={{ ...hinge(`translateZ(-${HINGED_NET_HALF}px) rotateY(${isOpen ? 0 : -90}deg)`), top: 0, left: HINGED_NET_SIZE, width: 0, height: HINGED_NET_SIZE, transformOrigin: "0% 50% 0" }}>
        <HingedNetFace face="right" number={number("right")} style={{ top: 0, left: 0 }} />
      </div>
    </>
  );
  const patternTwo = (
    <>
      <div style={{ ...hinge(`translateZ(-${HINGED_NET_HALF}px)`), top: 0, left: 0, width: HINGED_NET_SIZE, height: HINGED_NET_SIZE }}>
        <HingedNetFace face="back" number={number("back")} />
      </div>
      <div style={{ ...hinge(`translateZ(-${HINGED_NET_HALF}px) rotateY(${isOpen ? 0 : 90}deg)`), top: 0, left: 0, width: 0, height: HINGED_NET_SIZE, transformOrigin: "0% 50% 0" }}>
        <HingedNetFace face="left" number={number("left")} style={{ top: 0, left: -HINGED_NET_SIZE }} />
      </div>
      <div style={{ ...hinge(`translateZ(-${HINGED_NET_HALF}px) rotateY(${isOpen ? 0 : -90}deg)`), top: 0, left: HINGED_NET_SIZE, width: 0, height: HINGED_NET_SIZE, transformOrigin: "0% 50% 0" }}>
        <HingedNetFace face="right" number={number("right")} style={{ top: 0, left: 0 }} />
        <div style={{ ...hinge(`rotateY(${isOpen ? 0 : -90}deg)`), top: 0, left: HINGED_NET_SIZE, width: 0, height: HINGED_NET_SIZE, transformOrigin: "0% 50% 0" }}>
          <HingedNetFace face="front" number={number("front")} style={{ top: 0, left: 0 }} />
        </div>
        <div style={{ ...hinge(`rotateX(${isOpen ? 0 : -90}deg)`), top: 0, left: 0, width: HINGED_NET_SIZE, height: 0, transformOrigin: "50% 0% 0" }}>
          <HingedNetFace face="top" number={number("top")} style={{ top: -HINGED_NET_SIZE, left: 0 }} />
        </div>
      </div>
      <div style={{ ...hinge(`translateZ(-${HINGED_NET_HALF}px) rotateX(${isOpen ? 0 : 90}deg)`), top: HINGED_NET_SIZE, left: 0, width: HINGED_NET_SIZE, height: 0, transformOrigin: "50% 0% 0" }}>
        <HingedNetFace face="bottom" number={number("bottom")} style={{ top: 0, left: 0 }} />
      </div>
    </>
  );
  const patternThree = (
    <>
      <div style={{ ...hinge(`translateZ(-${HINGED_NET_HALF}px)`), top: 0, left: 0, width: HINGED_NET_SIZE, height: HINGED_NET_SIZE }}>
        <HingedNetFace face="back" number={number("back")} />
      </div>
      <div style={{ ...hinge(`translateZ(-${HINGED_NET_HALF}px) rotateX(${isOpen ? 0 : -90}deg)`), top: 0, left: 0, width: HINGED_NET_SIZE, height: 0, transformOrigin: "50% 0% 0" }}>
        <HingedNetFace face="top" number={number("top")} style={{ top: -HINGED_NET_SIZE, left: 0 }} />
      </div>
      <div style={{ ...hinge(`translateZ(-${HINGED_NET_HALF}px) rotateX(${isOpen ? 0 : 90}deg)`), top: HINGED_NET_SIZE, left: 0, width: HINGED_NET_SIZE, height: 0, transformOrigin: "50% 0% 0" }}>
        <HingedNetFace face="bottom" number={number("bottom")} style={{ top: 0, left: 0 }} />
      </div>
      <div style={{ ...hinge(`translateZ(-${HINGED_NET_HALF}px) rotateY(${isOpen ? 0 : -90}deg)`), top: 0, left: HINGED_NET_SIZE, width: 0, height: HINGED_NET_SIZE, transformOrigin: "0% 50% 0" }}>
        <HingedNetFace face="right" number={number("right")} style={{ top: 0, left: 0 }} />
        <div style={{ ...hinge(`rotateY(${isOpen ? 0 : -90}deg)`), top: 0, left: HINGED_NET_SIZE, width: 0, height: HINGED_NET_SIZE, transformOrigin: "0% 50% 0" }}>
          <HingedNetFace face="front" number={number("front")} style={{ top: 0, left: 0 }} />
          <div style={{ ...hinge(`rotateY(${isOpen ? 0 : -90}deg)`), top: 0, left: HINGED_NET_SIZE, width: 0, height: HINGED_NET_SIZE, transformOrigin: "0% 50% 0" }}>
            <HingedNetFace face="left" number={number("left")} style={{ top: 0, left: 0 }} />
          </div>
        </div>
      </div>
    </>
  );
  const patternFour = (
    <>
      <div style={{ ...hinge(`translateZ(-${HINGED_NET_HALF}px)`), top: 0, left: 0, width: HINGED_NET_SIZE, height: HINGED_NET_SIZE }}>
        <HingedNetFace face="back" number={number("back")} />
      </div>
      <div style={{ ...hinge(`translateZ(-${HINGED_NET_HALF}px) rotateX(${isOpen ? 0 : -90}deg)`), top: 0, left: 0, width: HINGED_NET_SIZE, height: 0, transformOrigin: "50% 0% 0" }}>
        <HingedNetFace face="top" number={number("top")} style={{ top: -HINGED_NET_SIZE, left: 0 }} />
      </div>
      <div style={{ ...hinge(`translateZ(-${HINGED_NET_HALF}px) rotateX(${isOpen ? 0 : 90}deg)`), top: HINGED_NET_SIZE, left: 0, width: HINGED_NET_SIZE, height: 0, transformOrigin: "50% 0% 0" }}>
        <HingedNetFace face="bottom" number={number("bottom")} style={{ top: 0, left: 0 }} />
        <div style={{ ...hinge(`rotateY(${isOpen ? 0 : -90}deg)`), top: 0, left: HINGED_NET_SIZE, width: 0, height: HINGED_NET_SIZE, transformOrigin: "0% 50% 0" }}>
          <HingedNetFace face="right" number={number("right")} style={{ top: 0, left: 0 }} />
          <div style={{ ...hinge(`rotateX(${isOpen ? 0 : 90}deg)`), top: HINGED_NET_SIZE, left: 0, width: HINGED_NET_SIZE, height: 0, transformOrigin: "50% 0% 0" }}>
            <HingedNetFace face="front" number={number("front")} style={{ top: 0, left: 0 }} />
            <div style={{ ...hinge(`rotateX(${isOpen ? 0 : 90}deg)`), top: HINGED_NET_SIZE, left: 0, width: HINGED_NET_SIZE, height: 0, transformOrigin: "50% 0% 0" }}>
              <HingedNetFace face="left" number={number("left")} style={{ top: 0, left: 0 }} />
            </div>
          </div>
        </div>
      </div>
    </>
  );

  return (
    <div className="w-full">
      <div className="relative mx-auto overflow-visible" style={{ width: 230, height: 184, perspective: 820 }}
        aria-label={isOpen ? labels.net : labels.cube}>
        <div className="absolute left-1/2 top-1/2"
          style={{ width: HINGED_NET_SIZE, height: HINGED_NET_SIZE, marginLeft: -HINGED_NET_HALF,
            marginTop: -HINGED_NET_HALF, transformStyle: "preserve-3d", transform: "rotateX(-18deg) rotateY(28deg)" }}>
          {variant === 1 ? patternOne : variant === 2 ? patternTwo : variant === 3 ? patternThree : patternFour}
        </div>
      </div>
      <p className={`text-center text-[10px] font-body ${isOpen ? (isDark ? "text-white/50" : "text-slate-500") : "text-emerald-500"}`}>
        {isOpen ? labels.net : labels.cube}
      </p>
      <div className="mt-2 flex justify-center gap-2">
        <button type="button" onClick={() => setIsOpen(true)} className={buttonClass(!isOpen, "cyan")}>{labels.unfold}</button>
        <button type="button" onClick={() => setIsOpen(false)} className={buttonClass(isOpen, "violet")}>{labels.assemble}</button>
      </div>
    </div>
  );
}

type NetDirection = "up" | "down" | "left" | "right";
const NET_DIRECTIONS: { direction: NetDirection; dc: number; dr: number }[] = [
  { direction: "up", dc: 0, dr: -1 },
  { direction: "down", dc: 0, dr: 1 },
  { direction: "left", dc: -1, dr: 0 },
  { direction: "right", dc: 1, dr: 0 },
];
const NET_HINGE_SIZE = 40;
const NET_HINGE_HALF = NET_HINGE_SIZE / 2;
const NET_HINGE_TRANSITION = "transform 1.15s cubic-bezier(0.4, 0, 0.2, 1)";

type HingedNetNode = {
  index: number;
  direction?: NetDirection;
  children: HingedNetNode[];
};

const getNetTree = (cells: [number, number][]): HingedNetNode => {
  const cellIndex = new Map(cells.map(([column, row], index) => [`${column},${row}`, index]));
  const degree = (index: number) => {
    const [column, row] = cells[index];
    return NET_DIRECTIONS.filter(({ dc, dr }) => cellIndex.has(`${column + dc},${row + dr}`)).length;
  };
  const rootIndex = cells.reduce((best, _cell, index) =>
    degree(index) > degree(best) ? index : best, 0);
  const visited = new Set<number>([rootIndex]);
  const directionByIndex = new Map<number, NetDirection>();
  const parentByIndex = new Map<number, number>();
  const queue = [rootIndex];

  while (queue.length > 0) {
    const parentIndex = queue.shift()!;
    const [column, row] = cells[parentIndex];
    for (const { direction, dc, dr } of NET_DIRECTIONS) {
      const childIndex = cellIndex.get(`${column + dc},${row + dr}`);
      if (childIndex === undefined || visited.has(childIndex)) continue;
      visited.add(childIndex);
      parentByIndex.set(childIndex, parentIndex);
      directionByIndex.set(childIndex, direction);
      queue.push(childIndex);
    }
  }

  const buildNode = (index: number): HingedNetNode => ({
    index,
    direction: directionByIndex.get(index),
    children: cells
      .map((_, childIndex) => childIndex)
      .filter(childIndex => parentByIndex.get(childIndex) === index)
      .map(buildNode),
  });
  return buildNode(rootIndex);
};

const FrontHingedNetCell = ({
  index,
  children,
  style,
}: {
  index: number;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}) => (
  <div style={{ position: "absolute", width: NET_HINGE_SIZE, height: NET_HINGE_SIZE, transformStyle: "preserve-3d", ...style }}>
    <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center",
      background: NET_COLORS[index], border: "2px solid rgba(255,255,255,0.9)", borderRadius: 5, color: "white",
      fontSize: 12, fontWeight: 800, fontFamily: "monospace", boxShadow: "0 0 0 1px rgba(0,0,0,0.12)",
      backfaceVisibility: "hidden" }}>
      {index + 1}
    </div>
    <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center",
      background: NET_COLORS[index], border: "2px solid rgba(255,255,255,0.9)", borderRadius: 5, transform: "rotateY(180deg)",
      backfaceVisibility: "hidden", color: "white", fontSize: 12, fontWeight: 800, fontFamily: "monospace" }}>
      <span style={{ transform: "scaleX(-1)" }}>{index + 1}</span>
    </div>
    {children}
  </div>
);

function FrontHingedNetPreview({
  cells,
  lang,
  hingeAngles,
  hingeDelays,
  viewTransform = "rotateX(-18deg) rotateY(28deg)",
}: {
  cells: [number, number][];
  lang: string;
  hingeAngles?: Partial<Record<number, number>>;
  hingeDelays?: Partial<Record<number, number>>;
  viewTransform?: string;
}) {
  const { isDark } = useTheme();
  const [isOpen, setIsOpen] = useState(true);
  const tree = getNetTree(cells);
  const labels = {
    unfold: lang === "en" ? "Unfold" : lang === "ja" ? "展開" : "Bongkar",
    assemble: lang === "en" ? "Assemble" : lang === "ja" ? "折りたたむ" : "Satukan",
    net: lang === "en" ? "Cube net" : lang === "ja" ? "立方体の展開図" : "Jaring-jaring kubus",
    cube: lang === "en" ? "Assembled cube" : lang === "ja" ? "組み立てた立方体" : "Kubus tersusun",
  };
  const buttonClass = (active: boolean, tone: "cyan" | "violet") =>
    active
      ? `rounded-lg border px-3 py-1.5 text-[10px] font-bold cursor-pointer transition-colors ${
          tone === "cyan"
            ? "border-cyan-500 bg-cyan-900/80 text-cyan-200 hover:bg-cyan-800"
            : "border-violet-500 bg-violet-900/80 text-violet-200 hover:bg-violet-800"
        }`
      : "rounded-lg border border-slate-600 bg-slate-800/40 px-3 py-1.5 text-[10px] font-bold text-slate-500 cursor-default";
  const hingeFor = (direction: NetDirection, depth: number, index: number): React.CSSProperties => {
    const defaultAngle = direction === "up"
      ? (isOpen ? 0 : -90)
      : direction === "down"
        ? (isOpen ? 0 : 90)
        : direction === "left"
          ? (isOpen ? 0 : 90)
          : (isOpen ? 0 : -90);
    const angle = isOpen ? 0 : hingeAngles?.[index] ?? defaultAngle;
    const position = direction === "up"
      ? { top: 0, left: 0, width: NET_HINGE_SIZE, height: 0, transformOrigin: "50% 0% 0" }
      : direction === "down"
        ? { top: NET_HINGE_SIZE, left: 0, width: NET_HINGE_SIZE, height: 0, transformOrigin: "50% 0% 0" }
        : direction === "left"
          ? { top: 0, left: 0, width: 0, height: NET_HINGE_SIZE, transformOrigin: "0% 50% 0" }
          : { top: 0, left: NET_HINGE_SIZE, width: 0, height: NET_HINGE_SIZE, transformOrigin: "0% 50% 0" };
    return {
      position: "absolute",
      ...position,
      transformStyle: "preserve-3d",
      transform: `rotate${direction === "up" || direction === "down" ? "X" : "Y"}(${angle}deg)`,
      transition: NET_HINGE_TRANSITION,
      transitionDelay: isOpen ? "0ms" : `${hingeDelays?.[index] ?? Math.max(0, depth - 1) * 180}ms`,
    };
  };
  const renderNode = (node: HingedNetNode, depth = 0): React.ReactNode => {
    const cellPosition = !node.direction
      ? { top: 0, left: 0 }
      : node.direction === "up"
        ? { top: -NET_HINGE_SIZE, left: 0 }
        : node.direction === "left"
          ? { top: 0, left: -NET_HINGE_SIZE }
          : { top: 0, left: 0 };
    const cell = (
      <FrontHingedNetCell index={node.index} style={cellPosition}>
        {node.children.map(child => renderNode(child, depth + 1))}
      </FrontHingedNetCell>
    );
    if (!node.direction) return cell;
    return <div key={node.index} style={hingeFor(node.direction, depth, node.index)}>{cell}</div>;
  };

  return (
    <div className="w-full">
      <div className="relative mx-auto overflow-visible" style={{ width: 230, height: 184, perspective: 820 }}
        aria-label={isOpen ? labels.net : labels.cube}>
        <div className="absolute left-1/2 top-1/2"
          style={{ width: NET_HINGE_SIZE, height: NET_HINGE_SIZE, marginLeft: -NET_HINGE_HALF,
            marginTop: -NET_HINGE_HALF, transform: viewTransform, transformStyle: "preserve-3d" }}>
          {renderNode(tree)}
        </div>
      </div>
      <p className={`text-center text-[10px] font-body ${isOpen ? (isDark ? "text-white/50" : "text-slate-500") : "text-emerald-500"}`}>
        {isOpen ? labels.net : labels.cube}
      </p>
      <div className="mt-2 flex justify-center gap-2">
        <button type="button" onClick={() => { playPopSound(); setIsOpen(true); }} className={buttonClass(!isOpen, "cyan")}>
          {labels.unfold}
        </button>
        <button type="button" onClick={() => { playPopSound(); setIsOpen(false); }} className={buttonClass(isOpen, "violet")}>
          {labels.assemble}
        </button>
      </div>
    </div>
  );
}

function NetGallery({ lang }: { lang: string }) {
  const { isDark } = useTheme();
  const netLabel = lang === "en" ? "Net" : lang === "ja" ? "展開図" : "Jaring";
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {NET_PATTERNS.map((cells, index) => (
        <div key={index} className={isDark
          ? "flex flex-col items-center gap-2 rounded-lg border border-cyan-700/60 bg-slate-800/60 p-3"
          : "flex flex-col items-center gap-2 rounded-lg border border-cyan-300 bg-gray-100 p-3"}>
          <span className={isDark ? "text-[10px] font-bold font-body text-white/50" : "text-[10px] font-bold font-body text-slate-500"}>
            {netLabel} #{index + 1}
          </span>
          {index < 4 ? (
            <HingedNetPreview faceNumbers={NET_FACE_NUMBERS[index]} variant={(index + 1) as 1 | 2 | 3 | 4} lang={lang} />
          ) : (
            <FrontHingedNetPreview
              cells={cells}
              lang={lang}
              hingeAngles={index === 4 ? { 0: -90, 1: 90, 3: 90, 4: 90, 5: -90 } : undefined}
              hingeDelays={index === 4 ? { 0: 1150 } : undefined}
            />
          )}
        </div>
      ))}
    </div>
  );
}

export default function JaringJaringKubusKelas5Page() {
  const { isDark } = useTheme();
  const cardClass = isDark
    ? "rounded-3xl border border-white/10 bg-white/[0.06] shadow-xl shadow-black/20"
    : "rounded-3xl border border-white/80 bg-white/90 shadow-xl shadow-violet-200/40";

  return (
    <main
      className={`min-h-screen ${
        isDark
          ? "bg-gradient-to-b from-slate-950 via-indigo-950 to-slate-900 text-white"
          : "bg-gradient-to-b from-sky-50 via-violet-50 to-amber-50 text-slate-900"
      }`}
    >
      {isDark && <Starfield />}
      <PageNavigation prevPath="/buku-animasi-matematika" />
      <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-24 sm:px-7">
        <header className={`${cardClass} mb-6 overflow-hidden p-6 sm:p-9`}>
          <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-violet-500/10 px-4 py-2 text-xs font-black tracking-wide text-violet-600 dark:text-violet-200">
            <Sparkles size={16} aria-hidden="true" />
            KELAS 5 • BANGUN RUANG
          </p>
          <h1 className="text-3xl font-black leading-tight sm:text-5xl">
            Jaring-jaring Kubus
          </h1>
          <p className="mt-4 max-w-3xl text-base font-semibold leading-7 opacity-80 sm:text-lg">
            Jaring-jaring kubus adalah susunan enam persegi sama besar yang
            dapat dilipat menjadi kubus. Amati modelnya, lalu jelajahi 11 pola
            jaring-jaring kubus yang berbeda.
          </p>
        </header>

        <div className={`${cardClass} mb-6 p-3 sm:p-4`}>
          <SimpleRotatableCube lang="id" />
        </div>

        <section
          aria-labelledby="ayo-bermain"
          className={`mb-6 overflow-hidden rounded-3xl border-4 p-5 shadow-xl sm:p-8 ${
            isDark
              ? "border-amber-400/70 bg-gradient-to-br from-amber-950 via-rose-950 to-cyan-950 text-white shadow-amber-950/30"
              : "border-amber-300 bg-gradient-to-br from-amber-100 via-rose-50 to-cyan-100 text-slate-900 shadow-amber-500/10"
          }`}
        >
          <div className="mb-5 text-center">
            <p className="mb-2 text-3xl" aria-hidden="true">🎉✂️📦</p>
            <h2 id="ayo-bermain" className="text-2xl font-black sm:text-3xl">
              Ayo Bermain!
            </h2>
            <p className="mx-auto mt-2 max-w-2xl font-semibold leading-7 opacity-80">
              Siapkan kotak kardus berbentuk kubus dan ajak kawan-kawanmu.
              Yuk, kita ubah kotak menjadi bentuk datar!
            </p>
          </div>

          <ol className="grid gap-3 md:grid-cols-2">
            <li className="rounded-2xl bg-white/80 p-4 font-semibold leading-7 text-slate-800 shadow-sm">
              <span className="mr-2 inline-grid h-8 w-8 place-items-center rounded-full bg-violet-600 font-black text-white">1</span>
              Bentuklah kelompok bersama kawan terdekatmu. Bawalah dari rumah
              sebuah kotak kardus berbentuk kubus.
            </li>
            <li className="rounded-2xl bg-white/80 p-4 font-semibold leading-7 text-slate-800 shadow-sm">
              <span className="mr-2 inline-grid h-8 w-8 place-items-center rounded-full bg-rose-500 font-black text-white">2</span>
              Irislah beberapa rusuk kubus seperti yang ditunjukkan pada gambar
              gunting di bawah ini. Gunakan gunting dengan hati-hati dan minta
              bantuan orang dewasa bila perlu.
              <figure className="mt-4 rounded-xl border-2 border-cyan-200 bg-white p-3">
                <img
                  src="/images/aktivitas-gunting-rusuk-kubus.svg"
                  alt="Gambar kubus putih dengan gunting yang sejajar pada beberapa rusuk yang akan diiris"
                  className="mx-auto mt-3 max-h-72 w-full max-w-sm object-contain"
                  loading="lazy"
                />
                <figcaption className="mt-2 text-center text-xs font-bold text-slate-500">
                  Gunting ditunjukkan pada beberapa rusuk kubus, termasuk rusuk bawah.
                </figcaption>
              </figure>
            </li>
            <li className="rounded-2xl bg-white/80 p-4 font-semibold leading-7 text-slate-800 shadow-sm">
              <span className="mr-2 inline-grid h-8 w-8 place-items-center rounded-full bg-cyan-600 font-black text-white">3</span>
              Bukalah bagian-bagian yang sudah digunting, kemudian ratakan
              kardusnya. Lihat, sisi-sisinya kini terbentang!
            </li>
            <li className="rounded-2xl bg-white/80 p-4 font-semibold leading-7 text-slate-800 shadow-sm">
              <span className="mr-2 inline-grid h-8 w-8 place-items-center rounded-full bg-emerald-600 font-black text-white">4</span>
              Amati hasilnya. Benda atau bentuk apakah yang kamu peroleh?
            </li>
          </ol>

          <div className="mt-5 rounded-2xl border-2 border-white/70 bg-white/75 p-4 text-slate-800 sm:p-5">
            <p className="font-bold leading-7">
              Nah, Sobat Numatik, tahukah kamu apa yang kamu lakukan dalam
              permainan tadi? Kamu belajar membuat jaring-jaring kubus dan
              balok. Seru, ya!
            </p>
            <p className="mt-3 font-semibold leading-7">
              Bagaimana bentuk jaring-jaring kubus yang kelompokmu peroleh?
              Coba bandingkan dengan jaring-jaring kubus animasi di bawah ini.
              Ayo, cari tahu apakah bentuknya sama atau berbeda!
            </p>
          </div>
        </section>

        <section className={`${cardClass} mb-6 p-5 sm:p-7`} aria-labelledby="cube-net-demo">
          <h2 id="cube-net-demo" className="mb-4 text-xl font-black sm:text-2xl">
            Dari kubus menjadi jaring-jaring
          </h2>
          <p className="mb-5 max-w-3xl leading-7 opacity-80">
            Kubus mempunyai enam sisi berbentuk persegi. Ketika sisi-sisinya
            dibuka pada rusuknya, keenam persegi membentuk jaring-jaring.
            Pastikan setiap sisi muncul tepat satu kali dan tidak bertumpuk.
          </p>
          <InteractiveCube3D lang="id" />
        </section>

        <section className={`${cardClass} p-5 sm:p-7`} aria-labelledby="cube-net-patterns">
          <h2 id="cube-net-patterns" className="mb-2 text-xl font-black sm:text-2xl">
            11 pola jaring-jaring kubus
          </h2>
          <p className="mb-5 max-w-3xl leading-7 opacity-80">
            Hanya ada 11 susunan berbeda yang dapat dilipat menjadi kubus.
            Hitung enam persegi pada setiap pola dan bayangkan lipatannya.
          </p>
          <NetGallery lang="id" />
          <p className="mt-5 rounded-2xl border-l-4 border-amber-400 bg-amber-300/10 px-4 py-3 text-sm font-semibold leading-6">
            Cara memeriksa: bayangkan melipat setiap persegi. Jaring-jaring yang
            benar menutup keenam sisi kubus tanpa celah dan tanpa ada sisi yang
            bertumpuk.
          </p>
        </section>
      </div>
    </main>
  );
}
