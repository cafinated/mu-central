import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  Easing,
} from "remotion";

const items = [
  { type: "lost", title: "Black wallet near the library", status: "Open" },
  { type: "found", title: "USB drive in cafeteria", status: "Open" },
  { type: "lost", title: "Blue headphones — 2nd floor", status: "Open" },
  { type: "found", title: "Student ID card", status: "Resolved" },
];

export const Scene3LostFound: React.FC = () => {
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
            background: "linear-gradient(135deg, #f59e0b, #f97316)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
        </div>
        <h2 style={{ color: "white", fontSize: 48, fontWeight: 700, margin: 0 }}>
          Lost &amp; Found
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
        Reconnect items with their owners
      </p>

      {/* Lost/Found toggle */}
      <div
        style={{
          display: "flex",
          gap: 8,
          marginLeft: 64,
          marginBottom: 32,
          opacity: interpolate(frame, [1 * fps, 1.5 * fps], [0, 1], {
            extrapolateRight: "clamp",
            extrapolateLeft: "clamp",
          }),
        }}
      >
        {["Lost", "Found"].map((tab, i) => (
          <div
            key={tab}
            style={{
              padding: "10px 28px",
              borderRadius: 9999,
              background:
                i === 0
                  ? "linear-gradient(135deg, #8b5cf6, #ec4899)"
                  : "rgba(255,255,255,0.05)",
              color: i === 0 ? "white" : "rgba(255,255,255,0.5)",
              fontSize: 16,
              fontWeight: 600,
            }}
          >
            {tab}
          </div>
        ))}
      </div>

      {/* Item cards in grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 16,
          marginLeft: 64,
          maxWidth: 900,
        }}
      >
        {items.map((item, i) => {
          const delay = 1.5 * fps + i * 10;
          const cardOpacity = interpolate(frame, [delay, delay + 12], [0, 1], {
            extrapolateRight: "clamp",
            extrapolateLeft: "clamp",
          });
          const cardScale = interpolate(frame, [delay, delay + 12], [0.9, 1], {
            extrapolateRight: "clamp",
            extrapolateLeft: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          });
          const isLost = item.type === "lost";
          const isResolved = item.status === "Resolved";

          return (
            <div
              key={i}
              style={{
                opacity: cardOpacity,
                scale: String(cardScale),
                padding: "20px 24px",
                borderRadius: 16,
                background: isResolved
                  ? "rgba(255,255,255,0.02)"
                  : "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
                <div
                  style={{
                    padding: "3px 10px",
                    borderRadius: 6,
                    background: isLost
                      ? "rgba(245,158,11,0.15)"
                      : "rgba(34,197,94,0.15)",
                    color: isLost ? "#f59e0b" : "#22c55e",
                    fontSize: 12,
                    fontWeight: 700,
                  }}
                >
                  {item.type.toUpperCase()}
                </div>
                <div
                  style={{
                    padding: "3px 10px",
                    borderRadius: 6,
                    background: isResolved
                      ? "rgba(107,114,128,0.15)"
                      : "rgba(139,92,246,0.15)",
                    color: isResolved ? "#9ca3af" : "#a78bfa",
                    fontSize: 12,
                    fontWeight: 600,
                  }}
                >
                  {item.status}
                </div>
              </div>
              <p
                style={{
                  color: "white",
                  fontSize: 18,
                  fontWeight: 500,
                  margin: 0,
                  opacity: isResolved ? 0.5 : 1,
                }}
              >
                {item.title}
              </p>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
