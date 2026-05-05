"use client";

export default function VoiceWidget() {
  return (
    // @ts-expect-error — elevenlabs-convai is a custom web component loaded via CDN script
    <elevenlabs-convai agent-id={process.env.NEXT_PUBLIC_ELEVENLABS_AGENT_ID} />
  );
}
