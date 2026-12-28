import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";

type SceneData = {
  start: number;
  end: number;
  eyebrow: string;
  title: string;
  body: string;
  kind?: "hero" | "feature" | "quiet";
};

const scenes: SceneData[] = [
  {
    start: 0, end: 180,
    eyebrow: "A SIGNAL IN THE NOISE",
    title: "EVERYTHING\nSTARTS WITH\nA QUESTION.",
    body: "A blank screen. A thought. A possibility.",
    kind: "hero",
  },
  {
    start: 180, end: 420,
    eyebrow: "NOT A PERSON. NOT MAGIC.",
    title: "A TOOL FOR\nHUMAN IDEAS.",
    body: "Language becomes a sketch. A sketch becomes code. Code becomes something real.",
    kind: "quiet",
  },
  {
    start: 420, end: 690,
    eyebrow: "THINK BEYOND THE FIRST ANSWER",
    title: "REASONING.",
    body: "Break a hard question into smaller ones. Check assumptions. Keep going.",
    kind: "feature",
  },
  {
    start: 690, end: 960,
    eyebrow: "FROM ABSTRACT TO UNDERSTANDABLE",
    title: "MAKE SENSE\nOF COMPLEXITY.",
    body: "Explore patterns, connect ideas, and explain what once felt out of reach.",
    kind: "feature",
  },
  {
    start: 960, end: 1230,
    eyebrow: "IDEAS SHOULD BECOME THINGS",
    title: "WRITE.\nDESIGN.\nCREATE.",
    body: "Turn a rough thought into a first draft, a plan, or a prototype.",
    kind: "feature",
  },
  {
    start: 1230, end: 1500,
    eyebrow: "AND YES, BUILD SOFTWARE",
    title: "CODE.\nTEST.\nREBUILD.",
    body: "Find the bug. Understand the failure. Make the next version better.",
    kind: "feature",
  },
  {
    start: 1500, end: 1830,
    eyebrow: "THE NUMBERS ARE NOT THE POINT",
    title: "CAPABILITY\nMEANS NOTHING\nWITHOUT PURPOSE.",
    body: "The point is what people make possible with the right tools.",
    kind: "quiet",
  },
  {
    start: 1830, end: 2160,
    eyebrow: "AND THEN SUKIEOS ENTERED THE CHAT",
    title: "BUILD. BREAK.\nREBUILD.",
    body: "Curiosity is the part that makes the future move.",
    kind: "hero",
  },
  {
    start: 2160, end: 2364,
    eyebrow: "OPENAI · GPT-6",
    title: "MAKE\nSOMETHING\nMATTER.",
    body: "The next idea could be yours.",
    kind: "hero",
  },
];

const Scene: React.FC<{ scene: SceneData; duration: number }> = ({
  scene,
  duration,
}) => {
  // Remotion's useCurrentFrame() resets to zero inside each Sequence.
  // Use this local frame for scene animation; do not subtract scene.start.
  const frame = useCurrentFrame();
  const globalFrame = scene.start + frame;

  const enter = interpolate(frame, [0, 24], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const leave = interpolate(frame, [duration - 24, duration], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const lift = interpolate(frame, [0, 28], [64, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const glow = 0.55 + 0.45 * Math.sin(globalFrame / 17);
  const isFeature = scene.kind === "feature";

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        padding: "0 78px",
        opacity: enter * leave,
      }}
    >
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 80% 28%, rgba(255,103,54,.23), transparent 42%), radial-gradient(ellipse at 8% 82%, rgba(71,91,255,.20), transparent 42%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 30,
          border: "1px solid rgba(255,255,255,.17)",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 75,
          left: 80,
          right: 80,
          display: "flex",
          justifyContent: "space-between",
          fontFamily: "Arial",
          fontSize: 17,
          letterSpacing: 4,
          color: "rgba(255,255,255,.42)",
        }}
      >
        <span>OPENAI / RESEARCH REEL</span>
        <span>2026</span>
      </div>

      <div style={{ position: "relative", transform: `translateY(${lift}px)` }}>
        <div
          style={{
            fontFamily: "Arial",
            fontSize: 20,
            fontWeight: 700,
            letterSpacing: 5,
            color: "#ff9a70",
            marginBottom: 34,
          }}
        >
          {scene.eyebrow}
        </div>
        <div
          style={{
            fontFamily: "Arial Black, Arial",
            fontSize: isFeature ? 142 : 104,
            fontWeight: 900,
            lineHeight: 0.93,
            letterSpacing: -5,
            color: "#fffaf4",
            whiteSpace: "pre-line",
            textShadow: `0 0 ${30 + glow * 30}px rgba(255,113,69,.20)`,
          }}
        >
          {scene.title}
        </div>
        <div
          style={{
            fontFamily: "Arial",
            fontSize: 31,
            lineHeight: 1.35,
            color: "rgba(255,250,244,.82)",
            marginTop: 34,
            maxWidth: 850,
          }}
        >
          {scene.body}
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 82,
          left: 80,
          right: 80,
          display: "flex",
          justifyContent: "space-between",
          fontFamily: "Arial",
          fontSize: 15,
          letterSpacing: 3,
          color: "rgba(255,255,255,.35)",
        }}
      >
        <span>GPT-6 / SIGNAL_001</span>
        <span>{String(Math.floor(globalFrame / 30)).padStart(2, "0")} SEC</span>
      </div>
    </AbsoluteFill>
  );
};

export const GPT6Reel: React.FC = () => {
  const frame = useCurrentFrame();

  const flash =
    frame > 1826 && frame < 1840
      ? interpolate(frame, [1826, 1832, 1840], [0, 0.8, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  const pulse = 0.5 + 0.5 * Math.sin((frame * Math.PI * 2) / 16.36);

  return (
    <AbsoluteFill style={{ background: "#07080d", overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.035) 1px,transparent 1px), linear-gradient(90deg,rgba(255,255,255,.035) 1px,transparent 1px)",
          backgroundSize: "56px 56px",
          opacity: 0.38,
        }}
      />
      <AbsoluteFill
        style={{
          border: "3px solid rgba(255,128,82,.18)",
          opacity: pulse * 0.55,
        }}
      />

      {scenes.map((scene) => {
        const duration = scene.end - scene.start;
        return (
          <Sequence
            key={scene.start}
            from={scene.start}
            durationInFrames={duration}
          >
            <Scene scene={scene} duration={duration} />
          </Sequence>
        );
      })}

      <AbsoluteFill
        style={{ background: "white", opacity: flash, pointerEvents: "none" }}
      />
      <Audio
        src={staticFile("custom-song.mp3")}
        volume={(f) =>
          interpolate(f, [0, 40, 2320, 2364], [0, 0.88, 0.88, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        }
      />
    </AbsoluteFill>
  );
};
