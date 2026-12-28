import { useCallback, useEffect, useRef, useState } from "react";
import type { MouseEvent as ReactMouseEvent, TouchEvent as ReactTouchEvent } from "react";
import { useTheme } from "@/contexts/ThemeContext";
import { playPopSound } from "@/hooks/useAudio";

type Point3 = [number, number, number];
type Point2 = [number, number];
type Shape = "tabung" | "kerucut";

const rotatePoint = ([x, y, z]: Point3, rotX: number, rotY: number): Point3 => {
  const rx = (rotX * Math.PI) / 180;
  const ry = (rotY * Math.PI) / 180;
  const x1 = x * Math.cos(ry) + z * Math.sin(ry);
  const z1 = -x * Math.sin(ry) + z * Math.cos(ry);
  return [x1, y * Math.cos(rx) - z1 * Math.sin(rx), y * Math.sin(rx) + z1 * Math.cos(rx)];
};

const projectPoint = ([x, y, z]: Point3): Point2 => {
  const perspective = 480 / (480 + z + 80);
  return [160 + x * perspective, 145 + y * perspective];
};

const useInViewport = <T extends HTMLElement>() => {
  const elementRef = useRef<T>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;
    if (typeof IntersectionObserver === "undefined") {
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => setIsInView(entry.isIntersecting), { rootMargin: "80px" });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return { elementRef, isInView };
};

const Solid3D = ({ shape }: { shape: Shape }) => {
  const { isDark } = useTheme();
  const { elementRef, isInView } = useInViewport<HTMLDivElement>();
  const [rotX, setRotX] = useState(-22);
  const [rotY, setRotY] = useState(28);
  const [isDragging, setIsDragging] = useState(false);
  const dragRef = useRef({ sx: 0, sy: 0, bx: -22, by: 28 });
  const rotationRef = useRef({ x: -22, y: 28 });
  const draggingRef = useRef(false);

  useEffect(() => {
    if (!isInView) return;
    let frameId = 0;
    let lastTimestamp = 0;
    const animate = (timestamp: number) => {
      if (!draggingRef.current && lastTimestamp) {
        const nextY = rotationRef.current.y + (timestamp - lastTimestamp) * 0.028;
        rotationRef.current.y = nextY;
        setRotY(nextY);
      }
      lastTimestamp = timestamp;
      frameId = requestAnimationFrame(animate);
    };
    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [isInView]);

  const onMouseMove = useCallback((event: MouseEvent) => {
    if (!draggingRef.current) return;
    const nextY = dragRef.current.by + (event.clientX - dragRef.current.sx) * 0.55;
    const nextX = dragRef.current.bx + (event.clientY - dragRef.current.sy) * 0.55;
    rotationRef.current = { x: nextX, y: nextY };
    setRotX(nextX);
    setRotY(nextY);
  }, []);
  const onMouseUp = useCallback(() => {
    draggingRef.current = false;
    setIsDragging(false);
  }, []);
  const onTouchMove = useCallback((event: TouchEvent) => {
    if (!draggingRef.current) return;
    event.preventDefault();
    const touch = event.touches[0];
    const nextY = dragRef.current.by + (touch.clientX - dragRef.current.sx) * 0.55;
    const nextX = dragRef.current.bx + (touch.clientY - dragRef.current.sy) * 0.55;
    rotationRef.current = { x: nextX, y: nextY };
    setRotX(nextX);
    setRotY(nextY);
  }, []);
  const onTouchEnd = useCallback(() => {
    draggingRef.current = false;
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

  const beginDrag = (event: ReactMouseEvent<HTMLDivElement> | ReactTouchEvent<HTMLDivElement>) => {
    const point = "touches" in event ? event.touches[0] : event;
    draggingRef.current = true;
    setIsDragging(true);
    dragRef.current = { sx: point.clientX, sy: point.clientY, bx: rotX, by: rotY };
  };

  const segments = 28;
  const top = Array.from({ length: segments }, (_, index) => {
    const angle = (2 * Math.PI * index) / segments;
    return rotatePoint([Math.cos(angle) * 58, -57.5, Math.sin(angle) * 58], rotX, rotY);
  });
  const bottom = Array.from({ length: segments }, (_, index) => {
    const angle = (2 * Math.PI * index) / segments;
    return rotatePoint([Math.cos(angle) * 58, 57.5, Math.sin(angle) * 58], rotX, rotY);
  });
  const top2d = top.map(projectPoint);
  const bottom2d = bottom.map(projectPoint);
  const faces = Array.from({ length: segments }, (_, index) => {
    const next = (index + 1) % segments;
    const vertices = shape === "tabung"
      ? [top2d[index], top2d[next], bottom2d[next], bottom2d[index]]
      : [bottom2d[index], bottom2d[next], projectPoint(rotatePoint([0, -57.5, 0], rotX, rotY))];
    const depth = shape === "tabung"
      ? (top[index][2] + top[next][2] + bottom[next][2] + bottom[index][2]) / 4
      : (bottom[index][2] + bottom[next][2]) / 3;
    return { index, depth, points: vertices.map(([x, y]) => `${x},${y}`).join(" ") };
  }).sort((a, b) => b.depth - a.depth);
  const topCenter = projectPoint(rotatePoint([0, -57.5, 0], rotX, rotY));
  const bottomCenter = projectPoint(rotatePoint([0, 57.5, 0], rotX, rotY));
  const topPoints = top2d.map(([x, y]) => `${x},${y}`).join(" ");
  const bottomPoints = bottom2d.map(([x, y]) => `${x},${y}`).join(" ");
  const cylinderDiameterStart = projectPoint(rotatePoint([-58, -57.5, 0], rotX, rotY));
  const cylinderDiameterEnd = projectPoint(rotatePoint([58, -57.5, 0], rotX, rotY));
  const cylinderRadiusEnd = projectPoint(rotatePoint([0, 57.5, 58], rotX, rotY));
  const cylinderHeightStart = projectPoint(rotatePoint([58, -57.5, 0], rotX, rotY));
  const cylinderHeightEnd = projectPoint(rotatePoint([58, 57.5, 0], rotX, rotY));
  const coneRadiusEnd = projectPoint(rotatePoint([0, 57.5, 58], rotX, rotY));
  const coneHeightMid: Point2 = [(topCenter[0] + bottomCenter[0]) / 2, (topCenter[1] + bottomCenter[1]) / 2];
  const coneSlantMid: Point2 = [(topCenter[0] + coneRadiusEnd[0]) / 2, (topCenter[1] + coneRadiusEnd[1]) / 2];
  const shellClass = isDark ? "border-slate-700 bg-slate-900/80" : "border-slate-300 bg-slate-100";
  const textClass = isDark ? "text-white/60" : "text-slate-600";
  const measureLabelFill = isDark ? "#0f172a" : "#f8fafc";
  const measureLabelText = isDark ? "#f8fafc" : "#0f172a";
  const measureLabelBorder = isDark ? "#cbd5e1" : "#334155";
  const sideFill = (index: number) => `hsla(${Math.floor((index / segments) * 60) + 180},80%,55%,0.88)`;

  return (
    <div
      ref={elementRef}
      className={`mx-auto w-1/2 rounded-xl border p-4 ${shellClass}`}
      style={{ touchAction: "none", cursor: isDragging ? "grabbing" : "grab" }}
      onMouseDown={beginDrag}
      onTouchStart={beginDrag}
    >
      <p className={`mb-3 text-center text-xs font-body ${textClass}`}>Drag untuk memutar · Klik dan geser untuk eksplorasi</p>
      <svg viewBox="0 0 320 290" className="mx-auto block h-auto w-full max-w-[320px]">
        {faces.map((face) => (
          <polygon key={face.index} points={face.points} fill={sideFill(face.index)} stroke="rgba(255,255,255,0.3)" strokeWidth="0.8" />
        ))}
        {shape === "tabung" ? (
          <>
            <polygon points={bottomPoints} fill="rgb(99,102,241)" stroke="#a5b4fc" strokeWidth="1.2" />
            <polygon points={topPoints} fill="rgb(99,102,241)" stroke="#a5b4fc" strokeWidth="1.2" />
            <g fontFamily="monospace" fontSize="11" fontWeight="bold" textAnchor="middle">
              <line x1={cylinderDiameterStart[0]} y1={cylinderDiameterStart[1]} x2={cylinderDiameterEnd[0]} y2={cylinderDiameterEnd[1]} stroke="#facc15" strokeWidth="2.5" strokeDasharray="5,3" />
              <rect x={(cylinderDiameterStart[0] + cylinderDiameterEnd[0]) / 2 - 48} y={(cylinderDiameterStart[1] + cylinderDiameterEnd[1]) / 2 - 19} width="96" height="17" rx="4" fill={measureLabelFill} stroke={measureLabelBorder} strokeWidth="1" />
              <text x={(cylinderDiameterStart[0] + cylinderDiameterEnd[0]) / 2} y={(cylinderDiameterStart[1] + cylinderDiameterEnd[1]) / 2 - 7} fill={measureLabelText}>d (diameter)</text>
              <line x1={bottomCenter[0]} y1={bottomCenter[1]} x2={cylinderRadiusEnd[0]} y2={cylinderRadiusEnd[1]} stroke="#fb923c" strokeWidth="3" />
              <circle cx={bottomCenter[0]} cy={bottomCenter[1]} r="3" fill="#fb923c" />
              <rect x={(bottomCenter[0] + cylinderRadiusEnd[0]) / 2 - 43} y={(bottomCenter[1] + cylinderRadiusEnd[1]) / 2 + 2} width="86" height="17" rx="4" fill={measureLabelFill} stroke={measureLabelBorder} strokeWidth="1" />
              <text x={(bottomCenter[0] + cylinderRadiusEnd[0]) / 2} y={(bottomCenter[1] + cylinderRadiusEnd[1]) / 2 + 14} fill={measureLabelText}>r (jari-jari)</text>
              <line x1={cylinderHeightStart[0]} y1={cylinderHeightStart[1]} x2={cylinderHeightEnd[0]} y2={cylinderHeightEnd[1]} stroke="#4ade80" strokeWidth="3" />
              <rect x={(cylinderHeightStart[0] + cylinderHeightEnd[0]) / 2 - 22} y={(cylinderHeightStart[1] + cylinderHeightEnd[1]) / 2 - 8} width="78" height="17" rx="4" fill={measureLabelFill} stroke={measureLabelBorder} strokeWidth="1" />
              <text x={(cylinderHeightStart[0] + cylinderHeightEnd[0]) / 2 + 17} y={(cylinderHeightStart[1] + cylinderHeightEnd[1]) / 2 + 4} fill={measureLabelText}>t (tinggi)</text>
            </g>
          </>
        ) : (
          <>
            <polygon points={topPoints} fill="rgba(100,150,200,0.06)" stroke="#ffffff55" strokeWidth="0.8" />
            <polygon points={bottomPoints} fill="rgba(99,102,241,0.75)" stroke="#a5b4fc" strokeWidth="1.2" />
            <circle cx={topCenter[0]} cy={topCenter[1]} r="5" fill="#facc15" />
            <g fontFamily="monospace" fontSize="10" fontWeight="bold" textAnchor="middle">
              <rect x={topCenter[0] + 7} y={topCenter[1] - 11} width="67" height="17" rx="4" fill={measureLabelFill} stroke={measureLabelBorder} strokeWidth="1" />
              <text x={topCenter[0] + 40} y={topCenter[1] + 1} fill={measureLabelText}>T (puncak)</text>
              <line x1={topCenter[0]} y1={topCenter[1]} x2={coneRadiusEnd[0]} y2={coneRadiusEnd[1]} stroke="#facc15" strokeWidth="3" />
              <rect x={coneSlantMid[0] + 14} y={coneSlantMid[1] - 15} width="112" height="17" rx="4" fill={measureLabelFill} stroke={measureLabelBorder} strokeWidth="1" />
              <text x={coneSlantMid[0] + 70} y={coneSlantMid[1] - 3} fill={measureLabelText}>s (garis pelukis)</text>
              <line x1={topCenter[0]} y1={topCenter[1]} x2={bottomCenter[0]} y2={bottomCenter[1]} stroke="#4ade80" strokeWidth="2.5" strokeDasharray="5,3" />
              <rect x={coneHeightMid[0] - 52} y={coneHeightMid[1] - 10} width="76" height="17" rx="4" fill={measureLabelFill} stroke={measureLabelBorder} strokeWidth="1" />
              <text x={coneHeightMid[0] - 14} y={coneHeightMid[1] + 2} fill={measureLabelText}>t (tinggi)</text>
              <line x1={bottomCenter[0]} y1={bottomCenter[1]} x2={coneRadiusEnd[0]} y2={coneRadiusEnd[1]} stroke="#fb923c" strokeWidth="3" />
              <rect x={(bottomCenter[0] + coneRadiusEnd[0]) / 2 - 43} y={(bottomCenter[1] + coneRadiusEnd[1]) / 2 + 3} width="86" height="17" rx="4" fill={measureLabelFill} stroke={measureLabelBorder} strokeWidth="1" />
              <text x={(bottomCenter[0] + coneRadiusEnd[0]) / 2} y={(bottomCenter[1] + coneRadiusEnd[1]) / 2 + 15} fill={measureLabelText}>r (jari-jari)</text>
            </g>
          </>
        )}
      </svg>
      <div className={`mt-2 flex flex-wrap justify-center gap-3 text-[10px] font-body ${textClass}`}>
        {shape === "tabung" ? (
          <>
            <span className="flex items-center gap-1"><span className="inline-block h-3 w-3 rounded-sm bg-cyan-400" />Selimut</span>
            <span className="flex items-center gap-1"><span className="inline-block h-3 w-3 rounded-sm bg-indigo-400" />Tutup Atas &amp; Bawah</span>
          </>
        ) : (
          <>
            <span className="flex items-center gap-1"><span className="inline-block h-3 w-3 rounded-sm bg-cyan-400" />SELIMUT (juring lingkaran, r=s)</span>
            <span className="flex items-center gap-1"><span className="inline-block h-3 w-3 rounded-sm bg-indigo-400" />ALAS (lingkaran, r=r)</span>
          </>
        )}
      </div>
    </div>
  );
};

const Cone3D = () => {
  return (
    <div className="space-y-3">
      <Solid3D shape="kerucut" />
      <div className="flex justify-center">
        <button
          type="button"
          onClick={() => playPopSound()}
          className="rounded-lg border border-cyan-600 bg-cyan-900/50 px-3 py-1.5 text-xs font-bold text-cyan-200"
        >
          🔺 Kerucut 3D
        </button>
      </div>
    </div>
  );
};

export const KerucutAnimationTKA = () => <Cone3D />;

const Sphere3D = () => {
  const { isDark } = useTheme();
  const { elementRef, isInView } = useInViewport<HTMLDivElement>();
  const [spinY, setSpinY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [showLabels, setShowLabels] = useState(true);
  const dragRef = useRef({ sx: 0, base: 0 });
  const draggingRef = useRef(false);

  useEffect(() => {
    if (!isInView) return;
    let frameId = 0;
    let lastTimestamp = 0;
    const animate = (timestamp: number) => {
      if (!draggingRef.current && lastTimestamp) setSpinY((current) => current + (timestamp - lastTimestamp) * 0.03);
      lastTimestamp = timestamp;
      frameId = requestAnimationFrame(animate);
    };
    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [isInView]);

  const onMouseMove = useCallback((event: MouseEvent) => {
    if (draggingRef.current) setSpinY(dragRef.current.base + (event.clientX - dragRef.current.sx) * 0.8);
  }, []);
  const onMouseUp = useCallback(() => {
    draggingRef.current = false;
    setIsDragging(false);
  }, []);
  const onTouchMove = useCallback((event: TouchEvent) => {
    if (!draggingRef.current) return;
    event.preventDefault();
    setSpinY(dragRef.current.base + (event.touches[0].clientX - dragRef.current.sx) * 0.8);
  }, []);
  const onTouchEnd = useCallback(() => {
    draggingRef.current = false;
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

  const beginDrag = (event: ReactMouseEvent<SVGSVGElement> | ReactTouchEvent<SVGSVGElement>) => {
    const point = "touches" in event ? event.touches[0] : event;
    draggingRef.current = true;
    setIsDragging(true);
    dragRef.current = { sx: point.clientX, base: spinY };
  };
  const cx = 150;
  const cy = 150;
  const radius = 90;
  const longitudeLines = Array.from({ length: 6 }, (_, index) => ((index * 180) / 6 + spinY) % 180);
  const shellClass = isDark ? "border-slate-700 bg-slate-900/80" : "border-slate-300 bg-slate-100";
  const textClass = isDark ? "text-white/60" : "text-slate-600";
  const measureLabelFill = isDark ? "#0f172a" : "#f8fafc";
  const measureLabelText = isDark ? "#f8fafc" : "#0f172a";
  const measureLabelBorder = isDark ? "#cbd5e1" : "#334155";

  return (
    <div ref={elementRef} className={`mx-auto w-1/2 space-y-4 rounded-xl border p-4 ${shellClass}`}>
      <p className={`text-center text-xs font-body ${textClass}`}>Drag untuk memutar bola · Klik tombol untuk menampilkan/menyembunyikan label</p>
      <svg
        viewBox="0 0 300 300"
        className="mx-auto block h-auto w-full max-w-[300px]"
        style={{ cursor: isDragging ? "grabbing" : "grab", touchAction: "none" }}
        onMouseDown={beginDrag}
        onTouchStart={beginDrag}
      >
        <defs>
          <radialGradient id="tkaSphereGrad" cx="35%" cy="30%" r="65%">
            <stop offset="0%" stopColor="#7dd3fc" />
            <stop offset="40%" stopColor="#3b82f6" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#1e3a5f" stopOpacity="0.95" />
          </radialGradient>
          <radialGradient id="tkaSphereShine" cx="30%" cy="28%" r="35%">
            <stop offset="0%" stopColor="white" stopOpacity="0.35" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>
          <clipPath id="tkaSphereClip"><circle cx={cx} cy={cy} r={radius} /></clipPath>
          <filter id="tkaSphereShadow"><feDropShadow dx="4" dy="6" stdDeviation="10" floodColor="#000" floodOpacity="0.5" /></filter>
          <style>{`@keyframes tkaSpherePulse{0%,100%{opacity:.7}50%{opacity:1}}.tka-sphere-pulse{animation:tkaSpherePulse 3s ease-in-out infinite}`}</style>
        </defs>
        <ellipse cx={cx} cy={cy + radius + 12} rx={radius * 0.75} ry="12" fill="rgba(0,0,0,0.35)" />
        <circle cx={cx} cy={cy} r={radius} fill="url(#tkaSphereGrad)" filter="url(#tkaSphereShadow)" />
        <g clipPath="url(#tkaSphereClip)">
          {[-60, -30, 0, 30, 60].map((latitude) => {
            const radians = (latitude * Math.PI) / 180;
            const rx = radius * Math.cos(radians);
            return (
              <ellipse
                key={latitude}
                cx={cx}
                cy={cy - radius * Math.sin(radians)}
                rx={rx}
                ry={rx * 0.25}
                fill="none"
                stroke={latitude === 0 ? "#facc15" : "#ffffff"}
                strokeWidth={latitude === 0 ? 1.8 : 0.9}
                opacity={latitude === 0 ? 0.8 : 0.35}
                strokeDasharray={latitude === 0 ? undefined : "4,3"}
              />
            );
          })}
          {longitudeLines.map((angle, index) => {
            const rx = radius * Math.abs(Math.sin((angle * Math.PI) / 180));
            return <ellipse key={index} cx={cx} cy={cy} rx={rx < 2 ? 0 : rx} ry={radius} fill="none" stroke="#fff" strokeWidth="0.9" opacity="0.3" strokeDasharray="5,4" />;
          })}
        </g>
        <circle cx={cx} cy={cy} r={radius} fill="url(#tkaSphereShine)" />
        <circle cx={cx} cy={cy} r={radius} fill="none" stroke="#93c5fd" strokeWidth="1.5" />
        {showLabels && (
          <g>
            <line x1={cx - radius} y1={cy} x2={cx + radius} y2={cy} stroke="#facc15" strokeWidth="2" strokeDasharray="6,4" opacity="0.9" className="tka-sphere-pulse" />
            <rect x={cx - 58} y={cy - radius - 25} width="116" height="18" rx="4" fill={measureLabelFill} stroke={measureLabelBorder} strokeWidth="1" />
            <text x={cx} y={cy - radius - 12} fill={measureLabelText} fontSize="10" fontFamily="monospace" fontWeight="bold" textAnchor="middle">d = 2r (diameter)</text>
            <line x1={cx} y1={cy} x2={cx + radius} y2={cy} stroke="#f97316" strokeWidth="2.5" />
            <circle cx={cx} cy={cy} r="4" fill="#f97316" />
            <circle cx={cx + radius} cy={cy} r="4" fill="#f97316" />
            <rect x={cx + radius / 2 - 48} y={cy + 11} width="96" height="18" rx="4" fill={measureLabelFill} stroke={measureLabelBorder} strokeWidth="1" />
            <text x={cx + radius / 2} y={cy + 24} fill={measureLabelText} fontSize="10" fontFamily="monospace" fontWeight="bold" textAnchor="middle">r (jari-jari)</text>
            <text x={cx - 10} y={cy + 4} fill="#e0e7ff" fontSize="9" fontFamily="monospace">O</text>
          </g>
        )}
      </svg>
      <div className="flex flex-wrap justify-center gap-2">
        <button type="button" onClick={() => { playPopSound(); setShowLabels((value) => !value); }} className="rounded-lg border border-blue-600 bg-blue-900/60 px-3 py-1.5 text-xs font-bold text-blue-300">
          {showLabels ? "🔵 Sembunyikan Label" : "🔵 Tampilkan Label"}
        </button>
        <button type="button" onClick={() => { playPopSound(); setSpinY(0); }} className="rounded-lg border border-slate-600 bg-slate-800/60 px-3 py-1.5 text-xs font-bold text-slate-300">
          ↺ Reset Posisi
        </button>
      </div>
      <div className={`flex flex-wrap justify-center gap-2 text-[10px] font-body ${textClass}`}>
        <span className="flex items-center gap-1"><span className="inline-block h-0.5 w-4 bg-yellow-400" />Khatulistiwa</span>
        <span className="flex items-center gap-1"><span className="inline-block h-0.5 w-4 bg-white opacity-40" />Lintang/Bujur</span>
        <span className="flex items-center gap-1"><span className="inline-block h-3 w-3 rounded-full bg-orange-400" />Jari-jari (r)</span>
      </div>
    </div>
  );
};

export const TabungAnimationTKA = () => <Solid3D shape="tabung" />;

export const TabungSifatTKA = () => {
  const { isDark } = useTheme();
  return (
    <div className="space-y-2 rounded-lg border border-cyan-700/50 bg-cyan-950/60 p-4">
      <p className="font-semibold text-cyan-300">Sifat-Sifat Utama Tabung</p>
      <ul className={`space-y-1 text-xs ${isDark ? "text-white/75" : "text-slate-700"}`}>
        <li>• <strong className="text-yellow-300">Memiliki 3 buah sisi:</strong> sisi alas (bawah) berbentuk lingkaran, sisi tutup (atas) berbentuk lingkaran, dan 1 sisi lengkung yang disebut <strong className="text-yellow-300">selimut tabung</strong>.</li>
        <li>• <strong className="text-yellow-300">Alas dan tutup kongruen serta sejajar berbentuk lingkaran:</strong> ukuran dan jari-jari lingkaran alas sama persis dengan tutupnya.</li>
        <li>• <strong className="text-yellow-300">2 rusuk lengkung:</strong> terletak di batas pertemuan alas dengan selimut serta tutup dengan selimut.</li>
        <li>• <strong className="text-yellow-300">Tidak memiliki titik sudut:</strong> karena tidak ada pertemuan sudut tajam antarbidang datar.</li>
      </ul>
    </div>
  );
};

export const KerucutSifatTKA = () => {
  const { isDark } = useTheme();
  return (
    <div className="space-y-2 rounded-lg border border-cyan-700/50 bg-cyan-950/60 p-4">
      <p className="font-semibold text-cyan-300">📌 Sifat-sifat Kerucut:</p>
      <ul className={`space-y-1 text-xs ${isDark ? "text-white/75" : "text-slate-700"}`}>
        <li>• Memiliki <strong className="text-yellow-300">1 sisi lengkung</strong> (selimut) dan <strong className="text-yellow-300">1 sisi datar</strong> (alas lingkaran)</li>
        <li>• Memiliki <strong className="text-yellow-300">1 titik puncak (apex)</strong> dan <strong className="text-yellow-300">1 rusuk lengkung</strong> (keliling alas)</li>
        <li>• Jari-jari alas dilambangkan <strong>r</strong></li>
        <li>• Tinggi kerucut (jarak puncak ke pusat alas) dilambangkan <strong>t</strong></li>
        <li>• Garis pelukis (jarak puncak ke titik tepi alas) dilambangkan <strong>s</strong></li>
      </ul>
    </div>
  );
};

export const BolaSifatTKA = () => {
  const { isDark } = useTheme();
  return (
    <div className="space-y-2 rounded-lg border border-cyan-700/50 bg-cyan-950/60 p-4">
      <p className="font-semibold text-cyan-300">📌 Sifat-sifat Bola:</p>
      <ul className={`space-y-1 text-xs ${isDark ? "text-white/75" : "text-slate-700"}`}>
        <li>• Memiliki <strong className="text-yellow-300">1 sisi lengkung</strong> (permukaan) dan <strong className="text-yellow-300">tidak memiliki rusuk maupun titik sudut</strong></li>
        <li>• Setiap titik pada permukaan berjarak <strong className="text-yellow-300">sama</strong> terhadap pusat (= r)</li>
        <li>• Bola adalah <strong className="text-yellow-300">bangun simetri sempurna</strong> — tampak sama dari semua arah</li>
        <li>• Diameter bola <strong>d = 2r</strong></li>
      </ul>
    </div>
  );
};

export const BolaAnimationTKA = () => <Sphere3D />;
