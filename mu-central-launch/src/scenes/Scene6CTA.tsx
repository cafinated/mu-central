import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  Easing,
} from "remotion";

export const Scene6CTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fadeIn = interpolate(frame, [0, 0.5 * fps], [0, 1], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });

  // Pulsing glow
  const glowScale = interpolate(
    frame % (2 * fps),
    [0, fps, 2 * fps],
    [1, 1.15, 1],
    { extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill
      style={{
        opacity: fadeIn,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* Large gradient glow behind */}
      <div
        style={{
          position: "absolute",
          width: 800,
          height: 800,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%)",
          filter: "blur(40px)",
          scale: String(glowScale),
        }}
      />

      <div
        style={{
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 24,
        }}
      >
        {/* Users icon */}
        <div
          style={{
            opacity: interpolate(frame, [0.3 * fps, 1 * fps], [0, 1], {
              extrapolateRight: "clamp",
              extrapolateLeft: "clamp",
            }),
            scale: String(
              interpolate(frame, [0.3 * fps, 1 * fps], [0.5, 1], {
                extrapolateRight: "clamp",
                extrapolateLeft: "clamp",
                easing: Easing.spring({ damping: 12 }),
              })
            ),
          }}
        >
          <div
            style={{
              width: 80,
              height: 80,
              borderRadius: 24,
              background: "linear-gradient(135deg, #8b5cf6, #ec4899)",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              boxShadow: "0 20px 60px rgba(139, 92, 246, 0.4)",
            }}
          >
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
          </div>
        </div>

        {/* Headline */}
        <h2
          style={{
            color: "white",
            fontSize: 64,
            fontWeight: 800,
            margin: 0,
            letterSpacing: "-1px",
            opacity: interpolate(frame, [0.8 * fps, 1.5 * fps], [0, 1], {
              extrapolateRight: "clamp",
              extrapolateLeft: "clamp",
            }),
            transform: `translateY(${interpolate(frame, [0.8 * fps, 1.5 * fps], [30, 0], {
              extrapolateRight: "clamp",
              extrapolateLeft: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            })}px)`,
          }}
        >
          Join your campus community
        </h2>

        {/* Subtitle */}
        <p
          style={{
            color: "rgba(255,255,255,0.5)",
            fontSize: 28,
            margin: 0,
            opacity: interpolate(frame, [1.5 * fps, 2.2 * fps], [0, 1], {
              extrapolateRight: "clamp",
              extrapolateLeft: "clamp",
            }),
          }}
        >
          Sign up with your @mastersunion.org email
        </p>

        {/* CTA Button */}
        <div
          style={{
            opacity: interpolate(frame, [2 * fps, 2.8 * fps], [0, 1], {
              extrapolateRight: "clamp",
              extrapolateLeft: "clamp",
            }),
            transform: `scale(${interpolate(frame, [2 * fps, 2.8 * fps], [0.8, 1], {
              extrapolateRight: "clamp",
              extrapolateLeft: "clamp",
              easing: Easing.spring({ damping: 15 }),
            })})`,
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 12,
              padding: "20px 48px",
              borderRadius: 9999,
              background: "linear-gradient(135deg, #8b5cf6, #ec4899)",
              color: "white",
              fontSize: 24,
              fontWeight: 700,
              boxShadow: "0 16px 50px rgba(139, 92, 246, 0.4)",
            }}
          >
            Get started
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </div>
        </div>

        {/* Logo watermark */}
        <div
          style={{
            position: "absolute",
            bottom: 60,
            opacity: interpolate(frame, [3 * fps, 4 * fps], [0, 0.3], {
              extrapolateRight: "clamp",
              extrapolateLeft: "clamp",
            }),
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: 10,
              background: "linear-gradient(135deg, #8b5cf6, #ec4899)",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
          </div>
          <span style={{ color: "white", fontSize: 20, fontWeight: 700, letterSpacing: "-0.5px" }}>
            MU{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #8b5cf6, #ec4899)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Central
            </span>
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
