import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  Easing,
} from "remotion";

const categories = [
  { label: "Academic", color: "#3b82f6", bg: "rgba(59,130,246,0.15)" },
  { label: "Events", color: "#a855f7", bg: "rgba(168,85,247,0.15)" },
  { label: "Urgent", color: "#ef4444", bg: "rgba(239,68,68,0.15)" },
  { label: "General", color: "#6b7280", bg: "rgba(107,114,128,0.15)" },
];

const notices = [
  {
    title: "Mid-term Exam Schedule Released",
    category: "Academic",
    pinned: true,
  },
  {
    title: "Annual Tech Fest — Register Now",
    category: "Events",
    pinned: false,
  },
  {
    title: "Campus WiFi Maintenance Tonight",
    category: "Urgent",
    pinned: false,
  },
];

export const Scene2Notices: React.FC = () => {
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
      }}
    >
      {/* Section label */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 16,
          marginBottom: 16,
          opacity: interpolate(frame, [0, 0.8 * fps], [0, 1], {
            extrapolateRight: "clamp",
            extrapolateLeft: "clamp",
          }),
        }}
      >
        <div
          style={{
            width: 48,
            height: 48,
            borderRadius: 14,
            background: "linear-gradient(135deg, #8b5cf6, #ec4899)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
            <path d="M13.73 21a2 2 0 0 1-3.46 0" />
          </svg>
        </div>
        <h2 style={{ color: "white", fontSize: 48, fontWeight: 700, margin: 0 }}>
          Notice Board
        </h2>
      </div>

      <p
        style={{
          color: "rgba(255,255,255,0.5)",
          fontSize: 24,
          margin: "0 0 40px 64px",
          opacity: interpolate(frame, [0.5 * fps, 1.2 * fps], [0, 1], {
            extrapolateRight: "clamp",
            extrapolateLeft: "clamp",
          }),
        }}
      >
        Academic updates, events, and campus announcements
      </p>

      {/* Category pills */}
      <div
        style={{
          display: "flex",
          gap: 12,
          marginBottom: 32,
          marginLeft: 64,
          opacity: interpolate(frame, [1 * fps, 1.5 * fps], [0, 1], {
            extrapolateRight: "clamp",
            extrapolateLeft: "clamp",
          }),
        }}
      >
        {categories.map((cat, i) => (
          <div
            key={cat.label}
            style={{
              padding: "8px 20px",
              borderRadius: 9999,
              background: cat.bg,
              border: `1px solid ${cat.color}33`,
              color: cat.color,
              fontSize: 14,
              fontWeight: 600,
              opacity: interpolate(frame, [1 * fps + i * 5, 1.5 * fps + i * 5], [0, 1], {
                extrapolateRight: "clamp",
                extrapolateLeft: "clamp",
              }),
              transform: `translateY(${interpolate(frame, [1 * fps + i * 5, 1.5 * fps + i * 5], [20, 0], {
                extrapolateRight: "clamp",
                extrapolateLeft: "clamp",
                easing: Easing.bezier(0.16, 1, 0.3, 1),
              })}px)`,
            }}
          >
            {cat.label}
          </div>
        ))}
      </div>

      {/* Notice cards */}
      <div style={{ display: "flex", flexDirection: "column", gap: 16, marginLeft: 64 }}>
        {notices.map((notice, i) => {
          const delay = 1.5 * fps + i * 12;
          const cardOpacity = interpolate(frame, [delay, delay + 15], [0, 1], {
            extrapolateRight: "clamp",
            extrapolateLeft: "clamp",
          });
          const cardX = interpolate(frame, [delay, delay + 15], [40, 0], {
            extrapolateRight: "clamp",
            extrapolateLeft: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          });
          const cat = categories.find((c) => c.label === notice.category)!;

          return (
            <div
              key={i}
              style={{
                opacity: cardOpacity,
                transform: `translateX(${cardX}px)`,
                display: "flex",
                alignItems: "center",
                gap: 16,
                padding: "20px 28px",
                borderRadius: 16,
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.08)",
                maxWidth: 700,
              }}
            >
              {notice.pinned && (
                <div
                  style={{
                    padding: "4px 10px",
                    borderRadius: 6,
                    background: "linear-gradient(135deg, #8b5cf6, #ec4899)",
                    color: "white",
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: "0.5px",
                  }}
                >
                  PINNED
                </div>
              )}
              <div
                style={{
                  padding: "4px 12px",
                  borderRadius: 6,
                  background: cat.bg,
                  color: cat.color,
                  fontSize: 12,
                  fontWeight: 600,
                }}
              >
                {notice.category}
              </div>
              <span style={{ color: "white", fontSize: 20, fontWeight: 500 }}>
                {notice.title}
              </span>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
