import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  Easing,
} from "remotion";

export const Scene1Hero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Gradient blob rotation
  const blobRotation = interpolate(frame, [0, 8 * fps], [0, 360]);

  // Logo scale animation
  const logoScale = interpolate(frame, [0.5 * fps, 1.5 * fps], [0, 1], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
    easing: Easing.spring({ damping: 12, stiffness: 100 }),
  });

  const logoOpacity = interpolate(frame, [0.5 * fps, 1.2 * fps], [0, 1], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });

  // Title text
  const titleY = interpolate(frame, [1.5 * fps, 2.5 * fps], [60, 0], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const titleOpacity = interpolate(frame, [1.5 * fps, 2.5 * fps], [0, 1], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });

  // Subtitle
  const subtitleOpacity = interpolate(frame, [2.5 * fps, 3.5 * fps], [0, 1], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });

  // Badge
  const badgeOpacity = interpolate(frame, [3 * fps, 4 * fps], [0, 1], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });

  // Fade out at end
  const fadeOut = interpolate(frame, [7 * fps, 8 * fps], [1, 0], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        opacity: fadeOut,
      }}
    >
      {/* Gradient blobs */}
      <div
        style={{
          position: "absolute",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(139,92,246,0.3) 0%, transparent 70%)",
          filter: "blur(60px)",
          transform: `rotate(${blobRotation}deg) translate(-100px, -50px)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 500,
          height: 500,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(236,72,153,0.25) 0%, transparent 70%)",
          filter: "blur(50px)",
          transform: `rotate(${-blobRotation}deg) translate(100px, 50px)`,
        }}
      />

      {/* Logo icon */}
      <div
        style={{
          opacity: logoOpacity,
          scale: String(logoScale),
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 24,
        }}
      >
        {/* Shield icon */}
        <div
          style={{
            width: 100,
            height: 100,
            borderRadius: 24,
            background: "linear-gradient(135deg, #8b5cf6, #ec4899)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            boxShadow: "0 20px 60px rgba(139, 92, 246, 0.4)",
          }}
        >
          <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          </svg>
        </div>

        {/* Title */}
        <div
          style={{
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
            textAlign: "center",
          }}
        >
          <h1
            style={{
              fontSize: 88,
              fontWeight: 800,
              color: "white",
              margin: 0,
              letterSpacing: "-2px",
              lineHeight: 1,
            }}
          >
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
          </h1>
        </div>

        {/* Subtitle */}
        <p
          style={{
            opacity: subtitleOpacity,
            fontSize: 32,
            color: "rgba(255,255,255,0.6)",
            margin: 0,
            fontWeight: 400,
          }}
        >
          Your campus, all in one place
        </p>

        {/* Badge */}
        <div
          style={{
            opacity: badgeOpacity,
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: "12px 24px",
            borderRadius: 9999,
            border: "1px solid rgba(139, 92, 246, 0.3)",
            background: "rgba(139, 92, 246, 0.1)",
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" strokeWidth="2">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          </svg>
          <span style={{ color: "#a78bfa", fontSize: 14, fontWeight: 500 }}>
            Restricted to @mastersunion.org students
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
