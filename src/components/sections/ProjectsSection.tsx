import { useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Clock,
  Code2,
  Copy,
  ExternalLink,
  Layers,
  Play,
  RotateCcw,
  Terminal,
} from "lucide-react";
import { AnimatedSection } from "../common/AnimatedSection";
import { SpotlightCard } from "../common/SpotlightCard";

type StageStatus = "Waiting" | "Executing" | "Completed" | "Blocked";

interface SimStage {
  id: number;
  title: string;
  module: string;
  detail: string;
}

const ROVER_STAGES: SimStage[] = [
  { id: 0, title: "Ultrasonic Sweep", module: "HC-SR04 + Servo", detail: "Scan 180° arc & compute obstacle clearance." },
  { id: 1, title: "Human Detection", module: "PIR Sensor", detail: "Detect infrared motion signature in rescue zone." },
  { id: 2, title: "Environment Read", module: "DHT11 Sensor", detail: "Sample ambient temperature & humidity telemetry." },
  { id: 3, title: "Motor Arbitration", module: "L298N Driver", detail: "Acquire steering lock & execute safe vector." },
  { id: 4, title: "Live Video Frame", module: "ESP32-CAM", detail: "Stream rescue feed to operator dashboard." },
];

const CORE_CODE = `// Arduino Rescue Rover — Safe Resource-Ordered Control Loop (C++)
// Time: O(1) per sensor tick | Space: O(1) fixed SRAM buffers

struct RoverTelemetry {
  float distanceCm;
  bool humanDetected;
  float tempC;
};

void executeRescueCycle(RoverTelemetry &t) {
  // 1. Ultrasonic scan with servo sweep
  t.distanceCm = readUltrasonicCM(TRIG_PIN, ECHO_PIN);

  // 2. Human & environmental sensing
  t.humanDetected = digitalRead(PIR_PIN) == HIGH;
  t.tempC = dht.readTemperature();

  // 3. Deterministic motor arbitration (avoids circular lock)
  if (t.distanceCm < 25.0f) {
    haltMotors();
    int bestAngle = scanClearDirection();
    steerToward(bestAngle);
  } else {
    driveForward(180);
  }

  // 4. Push telemetry packet alongside ESP32-CAM MJPEG stream
  transmitTelemetry(t);
}`;

export function ProjectsSection() {
  const [viewMode, setViewMode] = useState<"visual" | "code">("visual");
  const [statuses, setStatuses] = useState<StageStatus[]>(ROVER_STAGES.map(() => "Waiting"));
  const [banner, setBanner] = useState("Ready — step through the autonomous rescue pipeline or trigger a deadlock demo.");
  const [isDeadlocked, setIsDeadlocked] = useState(false);
  const [copied, setCopied] = useState(false);

  const timersRef = useRef<number[]>([]);

  const clearAllTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearAllTimers();
  }, []);

  const resetSim = () => {
    clearAllTimers();
    setIsDeadlocked(false);
    setStatuses(ROVER_STAGES.map(() => "Waiting"));
    setBanner("Pipeline reset. Ready to execute.");
  };

  const runSafeSimulation = () => {
    clearAllTimers();
    setIsDeadlocked(false);
    setStatuses(ROVER_STAGES.map(() => "Waiting"));
    setBanner("Executing deterministic 5-stage autonomous rescue cycle...");

    ROVER_STAGES.forEach((stage, idx) => {
      const startId = window.setTimeout(() => {
        setStatuses((prev) => prev.map((s, i) => (i === idx ? "Executing" : s)));
        setBanner(`Stage ${idx + 1}/5 executing: ${stage.title} (${stage.module})`);
      }, idx * 700);

      const doneId = window.setTimeout(() => {
        setStatuses((prev) => prev.map((s, i) => (i === idx ? "Completed" : s)));
        if (idx === ROVER_STAGES.length - 1) {
          setBanner("All 5 stages completed safely — obstacle cleared and live stream active.");
        }
      }, idx * 700 + 520);

      timersRef.current.push(startId, doneId);
    });
  };

  const runDeadlockDemo = () => {
    clearAllTimers();
    setIsDeadlocked(true);
    setStatuses(["Completed", "Completed", "Executing", "Blocked", "Waiting"]);
    setBanner(
      "DEADLOCK TRAP: Motor Arbitration holds Bus-A waiting for Sensor Lock-B, while Environment Read holds Lock-B waiting for Bus-A. Circular wait detected."
    );
  };

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(CORE_CODE);
      setCopied(true);
      const id = window.setTimeout(() => setCopied(false), 1800);
      timersRef.current.push(id);
    } catch {
      // Clipboard blocked
    }
  };

  const renderIcon = (status: StageStatus) => {
    if (status === "Completed") return <CheckCircle2 size={16} strokeWidth={1.75} className="text-cream" aria-hidden="true" />;
    if (status === "Executing") return <Play size={16} strokeWidth={1.75} className="text-cream animate-pulse" aria-hidden="true" />;
    if (status === "Blocked") return <AlertTriangle size={16} strokeWidth={1.75} className="text-red-400" aria-hidden="true" />;
    return <Clock size={16} strokeWidth={1.5} className="text-cream/40" aria-hidden="true" />;
  };

  return (
    <AnimatedSection id="projects" ariaLabelledBy="projects-heading" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="font-serif text-lg text-cream/55">05 / Selected Work</p>
            <h2 id="projects-heading" className="mt-2 font-serif text-4xl text-cream sm:text-5xl">
              Flagship Systems & Interactive Simulator
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="https://transify20-production.up.railway.app"
              target="_blank"
              rel="noopener noreferrer"
              className="neu-editorial-primary inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium tracking-wider uppercase"
            >
              <span>Transify Care Live</span>
              <ExternalLink size={14} strokeWidth={1.5} aria-hidden="true" />
            </a>
            <a
              href="https://github.com/Safin313-REBORN/Transify_2.0"
              target="_blank"
              rel="noopener noreferrer"
              className="neu-editorial-btn inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium tracking-wider uppercase text-cream"
            >
              <Code2 size={14} strokeWidth={1.5} aria-hidden="true" />
              <span>Transify Repo</span>
            </a>
          </div>
        </div>

        {/* Flagship Transify Care highlight */}
        <SpotlightCard className="mt-10 p-7 sm:p-9">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-xs tracking-widest uppercase text-cream/55">
                AI Builders Congress · HealthSphere AI: CareAnywhere
              </p>
              <h3 className="mt-2 font-serif text-3xl text-cream sm:text-4xl">Transify Care</h3>
              <p className="mt-3 text-sm leading-relaxed text-cream/75 sm:text-base">
                Healthcare expansion of Transify 2.0 recognizing sign-language gestures, UEB Grade 1 Braille,
                and real-time speech-to-text / text-to-speech. Redesigned page by page in Figma and paired with
                a nine-slide, 180-second narrated pitch deck.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 lg:max-w-xs lg:justify-end">
              {["Sign Language", "UEB Braille", "STT / TTS", "Figma Redesign", "180s Pitch"].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-cream/80"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </SpotlightCard>

        {/* Interactive Dual-View Simulator: Arduino-Based Rescue Rover */}
        <div className="mt-8 rounded-3xl border border-white/10 bg-white/[0.025] p-6 backdrop-blur-2xl sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 md:flex-row md:items-center">
            <div>
              <p className="text-xs tracking-widest uppercase text-cream/55">
                Interactive Embedded Pipeline · Arduino Uno + ESP32-CAM
              </p>
              <h3 className="mt-1 font-serif text-2xl text-cream sm:text-3xl">
                Arduino-Based Rescue Rover Simulator
              </h3>
            </div>

            <div className="inline-flex rounded-full border border-white/10 bg-black/60 p-1">
              <button
                type="button"
                onClick={() => setViewMode("visual")}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs tracking-wider uppercase transition-colors ${
                  viewMode === "visual" ? "bg-cream text-black font-medium" : "text-cream/65 hover:text-cream"
                }`}
              >
                <Layers size={13} strokeWidth={1.5} aria-hidden="true" />
                Visual Story
              </button>
              <button
                type="button"
                onClick={() => setViewMode("code")}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs tracking-wider uppercase transition-colors ${
                  viewMode === "code" ? "bg-cream text-black font-medium" : "text-cream/65 hover:text-cream"
                }`}
              >
                <Terminal size={13} strokeWidth={1.5} aria-hidden="true" />
                Code & Engine
              </button>
            </div>
          </div>

          {viewMode === "visual" ? (
            <div className="mt-6">
              <div
                role="status"
                aria-live="polite"
                className={`rounded-xl border px-4 py-3 text-xs leading-relaxed sm:text-sm ${
                  isDeadlocked
                    ? "border-red-400/40 bg-red-950/30 text-red-200"
                    : "border-white/10 bg-black/50 text-cream/85"
                }`}
              >
                {banner}
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {ROVER_STAGES.map((stage, idx) => {
                  const status = statuses[idx];
                  return (
                    <div
                      key={stage.id}
                      className={`rounded-2xl border p-4 transition-colors ${
                        status === "Blocked"
                          ? "border-red-400/50 bg-red-950/20"
                          : status === "Executing"
                          ? "border-cream/50 bg-white/[0.06]"
                          : status === "Completed"
                          ? "border-white/25 bg-white/[0.04]"
                          : "border-white/10 bg-black/40"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[11px] text-cream/50">0{idx + 1}</span>
                        {renderIcon(status)}
                      </div>
                      <h4 className="mt-3 font-serif text-lg text-cream">{stage.title}</h4>
                      <p className="mt-0.5 font-mono text-[11px] text-cream/55">{stage.module}</p>
                      <p className="mt-2 text-xs leading-relaxed text-cream/70">{stage.detail}</p>
                      <p className="mt-3 font-mono text-[10px] tracking-wider uppercase text-cream/60">
                        {status}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={runSafeSimulation}
                  className="neu-editorial-primary inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium tracking-wider uppercase"
                >
                  <Play size={14} strokeWidth={1.5} aria-hidden="true" />
                  Run Safe Cycle
                </button>
                <button
                  type="button"
                  onClick={runDeadlockDemo}
                  className="neu-editorial-btn inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium tracking-wider uppercase text-cream"
                >
                  <AlertTriangle size={14} strokeWidth={1.5} aria-hidden="true" />
                  What is a Deadlock?
                </button>
                <button
                  type="button"
                  onClick={resetSim}
                  className="neu-editorial-btn inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium tracking-wider uppercase text-cream/80"
                >
                  <RotateCcw size={14} strokeWidth={1.5} aria-hidden="true" />
                  Reset
                </button>
              </div>
            </div>
          ) : (
            <div className="mt-6">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-t-2xl border border-b-0 border-white/10 bg-black/80 px-4 py-3">
                <div className="flex items-center gap-4 font-mono text-xs text-cream/70">
                  <span>rescue_rover.ino (C++)</span>
                  <span className="rounded border border-white/10 px-2 py-0.5 text-[11px]">Time: O(1)</span>
                  <span className="rounded border border-white/10 px-2 py-0.5 text-[11px]">Space: O(1)</span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="neu-editorial-btn inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs text-cream"
                >
                  {copied ? (
                    <>
                      <Check size={13} strokeWidth={1.75} aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy size={13} strokeWidth={1.5} aria-hidden="true" />
                      Copy Code
                    </>
                  )}
                </button>
              </div>
              <pre className="overflow-x-auto rounded-b-2xl border border-white/10 bg-[#050505] p-5 font-mono text-xs leading-relaxed text-cream/85">
                <code>{CORE_CODE}</code>
              </pre>
            </div>
          )}
        </div>
      </div>
    </AnimatedSection>
  );
}
