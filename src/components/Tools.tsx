import Image from "next/image";

// [name, logo file in /public/marks, or a two-letter mark when there is no logo file]. AI tools last.
const tools = [
  ["Blender", "blender-256.png"],
  ["Maya", "Ma"],
  ["Unreal Engine", "unreal.svg"],
  ["Unity", "unity.svg"],
  ["D5 Render", "d5.png"],
  ["Substance 3D Painter", "painter.svg"],
  ["Photoshop", "photoshop.svg"],
  ["Illustrator", "illustrator.svg"],
  ["Animate CC", "An"],
  ["After Effects", "effects.svg"],
  ["Premiere Pro", "premiere.svg"],
  ["Claude", "claude.svg"],
  ["ChatGPT", "chatgpt.svg"],
];

export default function Tools() {
  return (
    <section id="tools" className="sec tools" aria-labelledby="tools-title">
      <div className="sec-inner">
        <div className="sec-head">
          <p className="eyebrow">Toolkit</p>
          <h2 id="tools-title">Tools I use</h2>
        </div>
        <ul className="tool-grid">
          {tools.map(([name, file]) => (
            <li key={name}>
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
      </div>
    </section>
  );
}
