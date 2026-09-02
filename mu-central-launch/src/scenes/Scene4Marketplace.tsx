import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  Easing,
} from "remotion";

const listings = [
  { title: "Data Structures Textbook", price: "₹450", condition: "Used", category: "Books" },
  { title: "MacBook Air M2", price: "₹65,000", condition: "Like New", category: "Electronics" },
  { title: "Study Desk + Chair", price: "₹2,500", condition: "Used", category: "Furniture" },
];

export const Scene4Marketplace: React.FC = () => {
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
            background: "linear-gradient(135deg, #22c55e, #14b8a6)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
            <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
            <path d="M3 6h18" />
            <path d="M16 10a4 4 0 0 1-8 0" />
          </svg>
        </div>
        <h2 style={{ color: "white", fontSize: 48, fontWeight: 700, margin: 0 }}>
          Buy &amp; Sell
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
        Peer-to-peer marketplace — no middlemen
      </p>

      {/* Category pills */}
      <div
        style={{
          display: "flex",
          gap: 12,
          marginLeft: 64,
          marginBottom: 32,
          opacity: interpolate(frame, [1 * fps, 1.5 * fps], [0, 1], {
            extrapolateRight: "clamp",
            extrapolateLeft: "clamp",
          }),
        }}
      >
        {["All", "Books", "Electronics", "Furniture"].map((cat, i) => (
          <div
            key={cat}
            style={{
              padding: "8px 20px",
              borderRadius: 9999,
              background: i === 0 ? "rgba(139,92,246,0.2)" : "rgba(255,255,255,0.05)",
              color: i === 0 ? "#a78bfa" : "rgba(255,255,255,0.4)",
              fontSize: 14,
              fontWeight: 600,
            }}
          >
            {cat}
          </div>
        ))}
      </div>

      {/* Listing cards */}
      <div
        style={{
          display: "flex",
          gap: 20,
          marginLeft: 64,
        }}
      >
        {listings.map((listing, i) => {
          const delay = 1.5 * fps + i * 15;
          const cardOpacity = interpolate(frame, [delay, delay + 15], [0, 1], {
            extrapolateRight: "clamp",
            extrapolateLeft: "clamp",
          });
          const cardY = interpolate(frame, [delay, delay + 15], [40, 0], {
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
                width: 280,
                borderRadius: 20,
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.08)",
                overflow: "hidden",
              }}
            >
              {/* Image placeholder */}
              <div
                style={{
                  height: 160,
                  background: `linear-gradient(135deg, rgba(139,92,246,0.2), rgba(236,72,153,0.15))`,
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5">
                  <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
                  <circle cx="9" cy="9" r="2" />
                  <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
                </svg>
              </div>
              <div style={{ padding: "16px 20px" }}>
                <div style={{ display: "flex", gap: 8, marginBottom: 8 }}>
                  <div
                    style={{
                      padding: "3px 8px",
                      borderRadius: 6,
                      background: "rgba(255,255,255,0.08)",
                      color: "rgba(255,255,255,0.5)",
                      fontSize: 11,
                      fontWeight: 600,
                    }}
                  >
                    {listing.category}
                  </div>
                  <div
                    style={{
                      padding: "3px 8px",
                      borderRadius: 6,
                      background: "rgba(139,92,246,0.15)",
                      color: "#a78bfa",
                      fontSize: 11,
                      fontWeight: 600,
                    }}
                  >
                    {listing.condition}
                  </div>
                </div>
                <h3
                  style={{
                    color: "white",
                    fontSize: 18,
                    fontWeight: 600,
                    margin: "0 0 8px 0",
                  }}
                >
                  {listing.title}
                </h3>
                <p
                  style={{
                    background: "linear-gradient(135deg, #8b5cf6, #ec4899)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    fontSize: 22,
                    fontWeight: 700,
                    margin: 0,
                  }}
                >
                  {listing.price}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
