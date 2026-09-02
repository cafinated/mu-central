import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  Easing,
} from "remotion";

const features = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
    title: "In-App Messaging",
    description: "Chat with buyers and sellers instantly",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
        <path d="m19 21-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
      </svg>
    ),
    title: "Saved Items",
    description: "Bookmark notices, items, and listings",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
        <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
    title: "Public Profiles",
    description: "View anyone's posts and activity",
  },
];

export const Scene5NewFeatures: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fadeIn = interpolate(frame, [0, 0.5 * fps], [0, 1], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        opacity: fadeIn,
        padding: 80,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* Header */}
      <div
        style={{
          textAlign: "center",
          marginBottom: 60,
          opacity: interpolate(frame, [0, 0.8 * fps], [0, 1], {
            extrapolateRight: "clamp",
            extrapolateLeft: "clamp",
          }),
        }}
      >
        <div
          style={{
            display: "inline-flex",
            padding: "8px 20px",
            borderRadius: 9999,
            background: "rgba(139,92,246,0.15)",
            border: "1px solid rgba(139,92,246,0.3)",
            color: "#a78bfa",
            fontSize: 14,
            fontWeight: 600,
            marginBottom: 20,
          }}
        >
          ✨ New Features
        </div>
        <h2 style={{ color: "white", fontSize: 52, fontWeight: 700, margin: 0 }}>
          Everything you need
        </h2>
      </div>

      {/* Feature cards */}
      <div style={{ display: "flex", gap: 32 }}>
        {features.map((feature, i) => {
          const delay = 0.8 * fps + i * 12;
          const cardOpacity = interpolate(frame, [delay, delay + 15], [0, 1], {
            extrapolateRight: "clamp",
            extrapolateLeft: "clamp",
          });
          const cardY = interpolate(frame, [delay, delay + 15], [50, 0], {
            extrapolateRight: "clamp",
            extrapolateLeft: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          });

          return (
            <div
              key={i}
              style={{
                opacity: cardOpacity,
                transform: `translateY(${cardY}px)`,
                width: 320,
                padding: "40px 32px",
                borderRadius: 24,
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: 20,
                  background: "linear-gradient(135deg, #8b5cf6, #ec4899)",
                  display: "inline-flex",
                  justifyContent: "center",
                  alignItems: "center",
                  marginBottom: 24,
                  boxShadow: "0 12px 40px rgba(139, 92, 246, 0.3)",
                }}
              >
                {feature.icon}
              </div>
              <h3
                style={{
                  color: "white",
                  fontSize: 22,
                  fontWeight: 700,
                  margin: "0 0 12px 0",
                }}
              >
                {feature.title}
              </h3>
              <p
                style={{
                  color: "rgba(255,255,255,0.5)",
                  fontSize: 16,
                  margin: 0,
                  lineHeight: 1.5,
                }}
              >
                {feature.description}
              </p>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
