import { useCallback, useEffect, useRef, useState } from "react";
import type { MouseEvent as ReactMouseEvent, TouchEvent as ReactTouchEvent } from "react";
import { useTheme } from "@/contexts/ThemeContext";

type Point3 = [number, number, number];
type Point2 = [number, number];

const rotateX = (v: Point3, angle: number): Point3 => [
  v[0],
  v[1] * Math.cos(angle) - v[2] * Math.sin(angle),
  v[1] * Math.sin(angle) + v[2] * Math.cos(angle),
];
const rotateY = (v: Point3, angle: number): Point3 => [
  v[0] * Math.cos(angle) + v[2] * Math.sin(angle),
  v[1],
  -v[0] * Math.sin(angle) + v[2] * Math.cos(angle),
];
const project = (v: Point3, fov = 480, scale = 1.6): Point2 => {
  const tz = v[2] + fov;
  return [(v[0] * fov * scale) / tz, (v[1] * fov * scale) / tz];
};
const cross2d = (ax: number, ay: number, bx: number, by: number) => ax * by - ay * bx;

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

const CubeHero = () => {
  const { isDark } = useTheme();
  const { elementRef, isInView } = useInViewport<HTMLDivElement>();
  const [rotX, setRotX] = useState(-22);
  const [rotY, setRotY] = useState(35);
  const [isDragging, setIsDragging] = useState(false);
  const dragRef = useRef({ sx: 0, sy: 0, bx: -22, by: 35 });
  const isDragRef = useRef(false);
  const tickRef = useRef(0);
  const rotYRef = useRef(35);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isInView) return;
    const animate = () => {
      if (!isDragRef.current) {
        tickRef.current += 1;
        rotYRef.current += 0.22;
        setRotY(rotYRef.current);
        setRotX(-18 + Math.sin(tickRef.current * 0.012) * 22);
      }
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [isInView]);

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

  const cubeSize = 70;
  const halfCubeSize = cubeSize / 2;
  const labels = { front: "DEPAN", back: "BELAKANG", left: "KIRI", right: "KANAN", top: "ATAS", bottom: "BAWAH" };
  const faces = [
    { key: "front", color: "#3b82f6", transform: `translateZ(${halfCubeSize}px)` },
    { key: "back", color: "#8b5cf6", transform: `rotateY(180deg) translateZ(${halfCubeSize}px)` },
    { key: "left", color: "#22c55e", transform: `rotateY(-90deg) translateZ(${halfCubeSize}px)` },
    { key: "right", color: "#f97316", transform: `rotateY(90deg) translateZ(${halfCubeSize}px)` },
    { key: "top", color: "#eab308", transform: `rotateX(90deg) translateZ(${halfCubeSize}px)` },
    { key: "bottom", color: "#ef4444", transform: `rotateX(-90deg) translateZ(${halfCubeSize}px)` },
  ];

  const beginDrag = (event: ReactMouseEvent<HTMLDivElement> | ReactTouchEvent<HTMLDivElement>) => {
    const point = "touches" in event ? event.touches[0] : event;
    isDragRef.current = true;
    setIsDragging(true);
    dragRef.current = { sx: point.clientX, sy: point.clientY, bx: rotX, by: rotY };
  };

  return (
    <div
      ref={elementRef}
      className={`w-full select-none rounded-xl border ${isDark ? "border-slate-700/50 bg-slate-900/70" : "border-gray-200 bg-gray-100"}`}
      style={{ padding: "12px 0 8px", cursor: isDragging ? "grabbing" : "grab", touchAction: "none" }}
      onMouseDown={beginDrag}
      onTouchStart={beginDrag}
    >
      <p className={`mb-1 text-center font-body ${isDark ? "text-white/40" : "text-slate-500"}`} style={{ fontSize: 9 }}>
        Berputar otomatis · Drag untuk memutar sendiri
      </p>
      <div className="mx-auto flex items-center justify-center overflow-visible" style={{ width: cubeSize, height: cubeSize, marginTop: 28, marginBottom: 28 }}>
        <div style={{ width: cubeSize, height: cubeSize, position: "relative", transformStyle: "preserve-3d", transform: `perspective(700px) rotateX(${rotX}deg) rotateY(${rotY}deg)` }}>
          {faces.map((face) => (
            <div key={face.key} style={{
              position: "absolute", width: cubeSize, height: cubeSize, transform: face.transform,
              background: face.color, opacity: 0.92, border: "2px solid rgba(255,255,255,0.35)",
              borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: "inset 0 0 18px rgba(0,0,0,0.25)",
            }}>
              <span style={{ color: "var(--icon-color)", fontSize: 8, fontWeight: 700, letterSpacing: 1, fontFamily: "monospace", textShadow: "0 1px 3px rgba(0,0,0,0.5)" }}>
                {labels[face.key as keyof typeof labels]}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const BalokHero = () => {
  const { isDark } = useTheme();
  const { elementRef, isInView } = useInViewport<HTMLDivElement>();
  const [rotX, setRotX] = useState(-22);
  const [rotY, setRotY] = useState(35);
  const [isDragging, setIsDragging] = useState(false);
  const isDragRef = useRef(false);
  const dragRef = useRef({ sx: 0, sy: 0, bx: -22, by: 35 });
  const tickRef = useRef(0);
  const rotYRef = useRef(35);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isInView) return;
    const animate = () => {
      if (!isDragRef.current) {
        tickRef.current += 1;
        rotYRef.current += 0.22;
        setRotY(rotYRef.current);
        setRotX(-18 + Math.sin(tickRef.current * 0.012) * 20);
      }
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [isInView]);

  const onMouseMove = useCallback((event: MouseEvent) => {
    if (!isDragRef.current) return;
    const nextY = dragRef.current.by - (event.clientX - dragRef.current.sx) * 0.55;
    const nextX = dragRef.current.bx + (event.clientY - dragRef.current.sy) * 0.55;
    rotYRef.current = nextY;
    setRotY(nextY);
    setRotX(nextX);
  }, []);
  const onMouseUp = useCallback(() => {
    isDragRef.current = false;
    setIsDragging(false);
  }, []);
  const onTouchMove = useCallback((event: TouchEvent) => {
    if (!isDragRef.current) return;
    event.preventDefault();
    const touch = event.touches[0];
    const nextY = dragRef.current.by - (touch.clientX - dragRef.current.sx) * 0.55;
    const nextX = dragRef.current.bx + (touch.clientY - dragRef.current.sy) * 0.55;
    rotYRef.current = nextY;
    setRotY(nextY);
    setRotX(nextX);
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

  const vertices: Point3[] = [
    [-27.5, -18, 20], [27.5, -18, 20], [27.5, 18, 20], [-27.5, 18, 20],
    [-27.5, -18, -20], [27.5, -18, -20], [27.5, 18, -20], [-27.5, 18, -20],
  ];
  const faceDefs = [
    { idx: [0, 1, 2, 3], color: "#3b82f6", label: "DEPAN" },
    { idx: [5, 4, 7, 6], color: "#8b5cf6", label: "BELAKANG" },
    { idx: [4, 0, 3, 7], color: "#22c55e", label: "KIRI" },
    { idx: [1, 5, 6, 2], color: "#f97316", label: "KANAN" },
    { idx: [4, 5, 1, 0], color: "#eab308", label: "ATAS" },
    { idx: [3, 2, 6, 7], color: "#ef4444", label: "BAWAH" },
  ];
  const rx = (rotX * Math.PI) / 180;
  const ry = (rotY * Math.PI) / 180;
  const transformed = vertices.map((vertex) => rotateX(rotateY(vertex, ry), rx));
  const projected = transformed.map((vertex) => project(vertex));
  const visibleFaces = faceDefs.map((face) => {
    const averageZ = face.idx.reduce((sum, index) => sum + transformed[index][2], 0) / face.idx.length;
    const points = face.idx.map((index) => projected[index]);
    const area = cross2d(points[1][0] - points[0][0], points[1][1] - points[0][1], points[points.length - 1][0] - points[0][0], points[points.length - 1][1] - points[0][1]);
    return { ...face, averageZ, points };
  }).sort((a, b) => b.averageZ - a.averageZ);

  const beginDrag = (event: ReactMouseEvent<HTMLDivElement> | ReactTouchEvent<HTMLDivElement>) => {
    const point = "touches" in event ? event.touches[0] : event;
    isDragRef.current = true;
    setIsDragging(true);
    dragRef.current = { sx: point.clientX, sy: point.clientY, bx: rotX, by: rotY };
  };

  return (
    <div
      ref={elementRef}
      className={`w-full select-none rounded-xl border ${isDark ? "border-slate-700/50 bg-slate-900/70" : "border-gray-200 bg-white"}`}
      style={{ padding: "10px 0 8px", cursor: isDragging ? "grabbing" : "grab", touchAction: "none" }}
      onMouseDown={beginDrag}
      onTouchStart={beginDrag}
    >
      <p className={`mb-1 text-center font-body ${isDark ? "text-white/40" : "text-gray-400"}`} style={{ fontSize: 9 }}>
        Berputar otomatis · Drag untuk memutar sendiri
      </p>
      <svg viewBox="0 0 280 220" className="my-1 mx-auto block" style={{ width: "75%", overflow: "visible" }}>
        {visibleFaces.map((face, index) => {
          const points = face.points.map(([x, y]) => `${140 + x},${110 + y}`).join(" ");
          const mx = face.points.reduce((sum, point) => sum + point[0], 0) / face.points.length;
          const my = face.points.reduce((sum, point) => sum + point[1], 0) / face.points.length;
          return (
            <g key={index}>
              <polygon points={points} fill={face.color} stroke="rgba(255,255,255,0.5)" strokeWidth={1.5} strokeLinejoin="round" />
              <text x={140 + mx} y={113 + my} fill="var(--icon-color)" fontSize={8} fontFamily="monospace" fontWeight="bold" textAnchor="middle" dominantBaseline="middle">{face.label}</text>
            </g>
          );
        })}
      </svg>
      <div className="mt-1 flex flex-wrap justify-center gap-1.5">
        {faceDefs.map((face) => (
          <div key={face.label} className="flex items-center gap-1">
            <div className="h-2.5 w-2.5 rounded-sm" style={{ background: face.color }} />
            <span className={`font-body ${isDark ? "text-white/45" : "text-gray-500"}`} style={{ fontSize: 9 }}>{face.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const makePrismaVerts = (n: number, radius: number, height: number): Point3[] => {
  const vertices: Point3[] = [];
  for (let i = 0; i < n; i++) {
    const angle = (2 * Math.PI * i) / n - Math.PI / 2;
    vertices.push([radius * Math.cos(angle), height / 2, radius * Math.sin(angle)]);
  }
  for (let i = 0; i < n; i++) {
    const angle = (2 * Math.PI * i) / n - Math.PI / 2;
    vertices.push([radius * Math.cos(angle), -height / 2, radius * Math.sin(angle)]);
  }
  return vertices;
};

const makePrismaFaces = (n: number, baseLabel: string) => {
  const palette = ["#ef4444", "#eab308", "#3b82f6", "#22c55e", "#f97316", "#ec4899", "#06b6d4", "#a78bfa"];
  const faces: { indices: number[]; color: string; label: string }[] = [
    { indices: Array.from({ length: n }, (_, i) => i), color: palette[0], label: baseLabel },
    { indices: Array.from({ length: n }, (_, i) => n + (n - 1 - i)), color: palette[1], label: "▲" },
  ];
  for (let i = 0; i < n; i++) {
    const next = (i + 1) % n;
    faces.push({ indices: [i, next, n + next, n + i], color: palette[(i + 2) % palette.length], label: `S${i + 1}` });
  }
  return faces;
};

const RotatingPrisma = ({ n, label, radius, height }: { n: number; label: string; radius: number; height: number }) => {
  const { isDark } = useTheme();
  const { elementRef, isInView } = useInViewport<HTMLDivElement>();
  const [rotX, setRotX] = useState(-22);
  const [rotY, setRotY] = useState(n * 30);
  const [isDragging, setIsDragging] = useState(false);
  const isDragRef = useRef(false);
  const dragRef = useRef({ sx: 0, sy: 0, bx: -22, by: n * 30 });
  const tickRef = useRef(n * 20);
  const rotYRef = useRef(n * 30);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isInView) return;
    const animate = () => {
      if (!isDragRef.current) {
        tickRef.current += 1;
        rotYRef.current += 0.2;
        setRotY(rotYRef.current);
        setRotX(-18 + Math.sin(tickRef.current * 0.013) * 18);
      }
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [isInView]);

  const onMouseMove = useCallback((event: MouseEvent) => {
    if (!isDragRef.current) return;
    const nextY = dragRef.current.by - (event.clientX - dragRef.current.sx) * 0.55;
    const nextX = dragRef.current.bx + (event.clientY - dragRef.current.sy) * 0.55;
    rotYRef.current = nextY;
    setRotY(nextY);
    setRotX(nextX);
  }, []);
  const onMouseUp = useCallback(() => {
    isDragRef.current = false;
    setIsDragging(false);
  }, []);
  const onTouchMove = useCallback((event: TouchEvent) => {
    if (!isDragRef.current) return;
    const touch = event.touches[0];
    const nextY = dragRef.current.by - (touch.clientX - dragRef.current.sx) * 0.55;
    const nextX = dragRef.current.bx + (touch.clientY - dragRef.current.sy) * 0.55;
    rotYRef.current = nextY;
    setRotY(nextY);
    setRotX(nextX);
  }, []);
  const onTouchEnd = useCallback(() => {
    isDragRef.current = false;
    setIsDragging(false);
  }, []);
  useEffect(() => {
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onTouchEnd);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, [onMouseMove, onMouseUp, onTouchMove, onTouchEnd]);

  const rx = (rotX * Math.PI) / 180;
  const ry = (rotY * Math.PI) / 180;
  const vertices = makePrismaVerts(n, radius, height);
  const faceDefs = makePrismaFaces(n, "ALAS");
  const transformed = vertices.map((vertex) => rotateX(rotateY(vertex, ry), rx));
  const projected = transformed.map((vertex) => project(vertex, 380, 1.3));
  const faces = faceDefs.map((face) => {
    const averageZ = face.indices.reduce((sum, index) => sum + transformed[index][2], 0) / face.indices.length;
    const points = face.indices.map((index) => projected[index]);
    const area = cross2d(points[1][0] - points[0][0], points[1][1] - points[0][1], points[points.length - 1][0] - points[0][0], points[points.length - 1][1] - points[0][1]);
    return { ...face, averageZ, points, visible: area < 0 };
  }).sort((a, b) => b.averageZ - a.averageZ);

  const beginDrag = (event: ReactMouseEvent<HTMLDivElement> | ReactTouchEvent<HTMLDivElement>) => {
    const point = "touches" in event ? event.touches[0] : event;
    isDragRef.current = true;
    setIsDragging(true);
    dragRef.current = { sx: point.clientX, sy: point.clientY, bx: rotX, by: rotY };
  };

  return (
    <div
      ref={elementRef}
      className={`flex min-w-0 flex-1 select-none flex-col items-center rounded-xl border px-1 py-2 ${isDark ? "border-slate-700/50 bg-slate-900/60" : "border-gray-200 bg-white"}`}
      style={{ cursor: isDragging ? "grabbing" : "grab" }}
      onMouseDown={beginDrag}
      onTouchStart={beginDrag}
    >
      <span className={`mb-1 font-body text-[10px] font-semibold ${isDark ? "text-white/70" : "text-gray-600"}`}>{label}</span>
      <svg viewBox="0 0 170 180" style={{ width: "100%", maxWidth: 160, overflow: "visible" }}>
        {faces.map((face, index) => {
          const points = face.points.map(([x, y]) => `${85 + x},${90 + y}`).join(" ");
          const mx = face.points.reduce((sum, point) => sum + point[0], 0) / face.points.length;
          const my = face.points.reduce((sum, point) => sum + point[1], 0) / face.points.length;
          return (
            <g key={index}>
              <polygon points={points} fill={face.color} stroke={isDark ? "rgba(255,255,255,0.5)" : "rgba(30,41,59,0.35)"} strokeWidth={1.2} strokeLinejoin="round" />
              <text x={85 + mx} y={93 + my} fill="var(--icon-color)" fontSize={7} fontFamily="monospace" fontWeight="bold" textAnchor="middle" dominantBaseline="middle">{face.label}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

const PrismaHero = () => {
  const { isDark } = useTheme();
  const legend = [["#ef4444", "ALAS"], ["#eab308", "TUTUP"], ["#3b82f6", "SISI"]];
  return (
    <div className={`${isDark ? "border-slate-700/50 bg-slate-900/70" : "border-gray-200 bg-white"} space-y-2 rounded-xl border p-3`}>
      <p className={`text-center font-body text-[9px] ${isDark ? "text-white/40" : "text-gray-400"}`}>Berputar otomatis · Drag untuk memutar sendiri</p>
      <div className="flex gap-2">
        <RotatingPrisma n={3} label="Prisma Segitiga" radius={38} height={60} />
        <RotatingPrisma n={4} label="Prisma Segiempat" radius={34} height={58} />
        <RotatingPrisma n={5} label="Prisma Segilima" radius={34} height={56} />
      </div>
      <div className="flex flex-wrap justify-center gap-x-3 gap-y-0.5">
        {legend.map(([color, label]) => (
          <div key={label} className="flex items-center gap-1">
            <div className="h-2.5 w-2.5 rounded-sm" style={{ background: color }} />
            <span className={`font-body text-[9px] ${isDark ? "text-white/45" : "text-gray-500"}`}>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const makeLimasVerts = (n: number, radius: number, height: number): Point3[] => {
  const vertices: Point3[] = [];
  for (let i = 0; i < n; i++) {
    const angle = (2 * Math.PI * i) / n - Math.PI / 2;
    vertices.push([radius * Math.cos(angle), height * 0.55, radius * Math.sin(angle)]);
  }
  vertices.push([0, -height * 0.45, 0]);
  return vertices;
};

const makeLimasFaces = (n: number) => {
  const palette = ["#3b82f6", "#ef4444", "#eab308", "#22c55e", "#f97316", "#ec4899", "#06b6d4", "#a78bfa"];
  const apex = n;
  return [
    { indices: Array.from({ length: n }, (_, i) => i), color: palette[0], label: "ALAS" },
    ...Array.from({ length: n }, (_, i) => {
      const next = (i + 1) % n;
      return { indices: [i, next, apex], color: palette[(i + 1) % palette.length], label: `Δ${i + 1}` };
    }),
  ];
};

const RotatingLimas = ({ n, label, radius }: { n: number; label: string; radius: number }) => {
  const { isDark } = useTheme();
  const { elementRef, isInView } = useInViewport<HTMLDivElement>();
  const [rotX, setRotX] = useState(-22);
  const [rotY, setRotY] = useState(n * 40);
  const [isDragging, setIsDragging] = useState(false);
  const isDragRef = useRef(false);
  const dragRef = useRef({ sx: 0, sy: 0, bx: -22, by: n * 40 });
  const tickRef = useRef(n * 30);
  const rotYRef = useRef(n * 40);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isInView) return;
    const animate = () => {
      if (!isDragRef.current) {
        tickRef.current += 1;
        rotYRef.current += 0.2;
        setRotY(rotYRef.current);
        setRotX(-18 + Math.sin(tickRef.current * 0.013) * 18);
      }
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [isInView]);

  const onMouseMove = useCallback((event: MouseEvent) => {
    if (!isDragRef.current) return;
    const nextY = dragRef.current.by - (event.clientX - dragRef.current.sx) * 0.55;
    const nextX = dragRef.current.bx + (event.clientY - dragRef.current.sy) * 0.55;
    rotYRef.current = nextY;
    setRotY(nextY);
    setRotX(nextX);
  }, []);
  const onMouseUp = useCallback(() => {
    isDragRef.current = false;
    setIsDragging(false);
  }, []);
  const onTouchMove = useCallback((event: TouchEvent) => {
    if (!isDragRef.current) return;
    const touch = event.touches[0];
    const nextY = dragRef.current.by - (touch.clientX - dragRef.current.sx) * 0.55;
    const nextX = dragRef.current.bx + (touch.clientY - dragRef.current.sy) * 0.55;
    rotYRef.current = nextY;
    setRotY(nextY);
    setRotX(nextX);
  }, []);
  const onTouchEnd = useCallback(() => {
    isDragRef.current = false;
    setIsDragging(false);
  }, []);
  useEffect(() => {
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onTouchEnd);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, [onMouseMove, onMouseUp, onTouchMove, onTouchEnd]);

  const rx = (rotX * Math.PI) / 180;
  const ry = (rotY * Math.PI) / 180;
  const vertices = makeLimasVerts(n, radius, 65);
  const faceDefs = makeLimasFaces(n);
  const transformed = vertices.map((vertex) => rotateX(rotateY(vertex, ry), rx));
  const projected = transformed.map((vertex) => project(vertex, 380, 1.3));
  const faces = faceDefs.map((face) => {
    const averageZ = face.indices.reduce((sum, index) => sum + transformed[index][2], 0) / face.indices.length;
    const points = face.indices.map((index) => projected[index]);
    const area = cross2d(points[1][0] - points[0][0], points[1][1] - points[0][1], points[points.length - 1][0] - points[0][0], points[points.length - 1][1] - points[0][1]);
    return { ...face, averageZ, points, visible: area < 0 };
  }).sort((a, b) => b.averageZ - a.averageZ);

  const beginDrag = (event: ReactMouseEvent<HTMLDivElement> | ReactTouchEvent<HTMLDivElement>) => {
    const point = "touches" in event ? event.touches[0] : event;
    isDragRef.current = true;
    setIsDragging(true);
    dragRef.current = { sx: point.clientX, sy: point.clientY, bx: rotX, by: rotY };
  };

  return (
    <div
      ref={elementRef}
      className={`flex min-w-0 flex-1 select-none flex-col items-center rounded-xl border px-1 py-2 ${isDark ? "border-slate-700/50 bg-slate-900/60" : "border-gray-200 bg-gray-100"}`}
      style={{ cursor: isDragging ? "grabbing" : "grab" }}
      onMouseDown={beginDrag}
      onTouchStart={beginDrag}
    >
      <span className={`mb-1 font-body text-[10px] font-semibold ${isDark ? "text-white/70" : "text-slate-600"}`}>{label}</span>
      <svg viewBox="0 0 170 176" style={{ width: "100%", maxWidth: 160, overflow: "visible" }}>
        {faces.map((face, index) => {
          const points = face.points.map(([x, y]) => `${85 + x},${88 + y}`).join(" ");
          const mx = face.points.reduce((sum, point) => sum + point[0], 0) / face.points.length;
          const my = face.points.reduce((sum, point) => sum + point[1], 0) / face.points.length;
          return (
            <g key={index}>
              <polygon points={points} fill={face.color} stroke={isDark ? "rgba(255,255,255,0.5)" : "rgba(30,41,59,0.35)"} strokeWidth={1.2} strokeLinejoin="round" />
              <text x={85 + mx} y={91 + my} fill="var(--icon-color)" fontSize={7} fontFamily="monospace" fontWeight="bold" textAnchor="middle" dominantBaseline="middle">{face.label}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

const LimasHero = () => {
  const { isDark } = useTheme();
  return (
    <div className={`${isDark ? "border-slate-700/50 bg-slate-900/70" : "border-gray-200 bg-gray-100"} space-y-2 rounded-xl border p-3`}>
      <p className={`text-center font-body text-[9px] ${isDark ? "text-white/40" : "text-slate-500"}`}>Berputar otomatis · Drag untuk memutar</p>
      <div className="flex gap-2">
        <RotatingLimas n={3} label="Limas Segitiga" radius={38} />
        <RotatingLimas n={4} label="Limas Segiempat" radius={36} />
        <RotatingLimas n={5} label="Limas Segilima" radius={34} />
      </div>
      <div className="flex flex-wrap justify-center gap-x-3 gap-y-0.5">
        {[["#3b82f6", "ALAS"], ["#ef4444", "SISI Δ"]].map(([color, label]) => (
          <div key={label} className="flex items-center gap-1">
            <div className="h-2.5 w-2.5 rounded-sm" style={{ background: color }} />
            <span className={`font-body text-[9px] ${isDark ? "text-white/45" : "text-slate-500"}`}>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export const KubusSlide1VisualTKA = CubeHero;
export const BalokSlide1VisualTKA = BalokHero;
export const PrismaSlide1VisualTKA = PrismaHero;
export const LimasSlide1VisualTKA = LimasHero;
