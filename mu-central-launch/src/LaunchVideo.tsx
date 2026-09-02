import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
} from "remotion";
import { Scene1Hero } from "./scenes/Scene1Hero";
import { Scene2Notices } from "./scenes/Scene2Notices";
import { Scene3LostFound } from "./scenes/Scene3LostFound";
import { Scene4Marketplace } from "./scenes/Scene4Marketplace";
import { Scene5NewFeatures } from "./scenes/Scene5NewFeatures";
import { Scene6CTA } from "./scenes/Scene6CTA";

export const LaunchVideo: React.FC = () => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();

  // Background gradient that shifts over time
  const hue = interpolate(frame, [0, 1350], [270, 320], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(135deg, hsl(${hue}, 80%, 8%) 0%, hsl(${hue + 30}, 70%, 12%) 50%, hsl(${hue + 60}, 60%, 10%) 100%)`,
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
      }}
    >
      {/* Scene 1: Hero / Logo Reveal (0-8s) */}
      <Sequence from={0} durationInFrames={8 * fps}>
        <Scene1Hero />
      </Sequence>

      {/* Scene 2: Notice Board (8-16s) */}
      <Sequence from={8 * fps} durationInFrames={8 * fps}>
        <Scene2Notices />
      </Sequence>

      {/* Scene 3: Lost & Found (16-24s) */}
      <Sequence from={16 * fps} durationInFrames={8 * fps}>
        <Scene3LostFound />
      </Sequence>

      {/* Scene 4: Marketplace (24-32s) */}
      <Sequence from={24 * fps} durationInFrames={8 * fps}>
        <Scene4Marketplace />
      </Sequence>

      {/* Scene 5: New Features (32-38s) */}
      <Sequence from={32 * fps} durationInFrames={6 * fps}>
        <Scene5NewFeatures />
      </Sequence>

      {/* Scene 6: CTA (38-45s) */}
      <Sequence from={38 * fps} durationInFrames={7 * fps}>
        <Scene6CTA />
      </Sequence>
    </AbsoluteFill>
  );
};
