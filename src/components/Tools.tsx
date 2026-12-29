import Image from "next/image";

// [name, logo file in /public/marks, or a two-letter mark when there is no logo file]
const tools = [
  ["Blender", "blender-256.png"],
  ["Maya", "maya.svg"],
  ["Unreal Engine", "unreal.svg"],
  ["Unity", "unity.svg"],
  ["D5 Render", "d5.png"],
  ["Substance 3D Painter", "painter.svg"],
  ["Photoshop", "photoshop.svg"],
  ["Illustrator", "illustrator.svg"],
  ["Animate CC", "animate.svg"],
  ["After Effects", "effects.svg"],
  ["Premiere Pro", "premiere.svg"],
];

const ai = [
  ["Claude", "claude.svg"],
  ["ChatGPT", "chatgpt.svg"],
  ["Gemini", "gemini.svg"],
  ["Grok", "grok.svg"],
  ["Perplexity", "perplexity.svg"],
  ["Midjourney", "midjourney.svg"],
  ["Higgsfield", "higgsfield.svg"],
  ["Runway ML", "runway.svg"],
  ["Kling AI", "kling.svg"],
  ["Seedance 2.5", "bytedance.svg"],
  ["Seedream", "bytedance.svg"],
  ["MAGI-2", "sand.png"],
  ["HappyWan", "happywan.png"],
  ["Google Flow", "flow.png"],
  ["Pika Labs", "pika.svg"],
  ["ElevenLabs", "elevenlabs.svg"],
];

const Grid = ({ of }: { of: string[][] }) => (
  <ul className="tool-grid">
    {of.map(([name, file]) => (
      <li key={name} data-glass>
        {file.includes(".") ? (
          <span className="tool-icon">
            <Image src={`${process.env.NEXT_PUBLIC_BASE_PATH}/marks/${file}`} alt="" width={60} height={60} className={name === "Unreal Engine" ? "on-light" : undefined} />
          </span>
        ) : (
          <span className="tool-icon mono" aria-hidden="true">{file}</span>
        )}
        {name}
      </li>
    ))}
  </ul>
);

/** Shot 8, over his shoulder: we look at the tools with him. */
export default function Tools() {
  return (
    <section id="tools" data-shot className="scene right tools" aria-labelledby="tools-title">
      <div className="col">
        <p className="eyebrow" data-rise>Toolkit</p>
        <h2 id="tools-title" data-letters>Tools I use</h2>
        <p className="lead" data-rise>Blender is my base. From there I choose by destination: Unity for XR, Unreal Engine for real-time environments, D5 Render for architecture.</p>
        <Grid of={tools} />
      </div>
    </section>
  );
}

/** Still shot 8: the AI tools, in a section of their own. */
export function AiTools() {
  return (
    <section id="ai" className="scene right tools ai" aria-labelledby="ai-title">
      <div className="col">
        <p className="eyebrow" data-rise>AI toolkit</p>
        <h2 id="ai-title" data-letters>AI tools</h2>
        <p className="lead" data-rise>AI tools I use alongside my 3D work, for images, video, voice and research.</p>
        <Grid of={ai} />
      </div>
    </section>
  );
}
