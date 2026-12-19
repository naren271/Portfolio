import Image from "next/image";

const tools = [
  ["Blender", "blender.png"],
  ["Unreal Engine", "unreal.svg"],
  ["Unity", "unity.svg"],
  ["D5 Render", "d5.png"],
  ["Claude", "claude.svg"],
  ["ChatGPT", "chatgpt.svg"],
  ["Substance 3D Painter", "painter.svg"],
  ["Photoshop", "photoshop.svg"],
  ["Illustrator", "illustrator.svg"],
  ["Premiere Pro", "premiere.svg"],
  ["After Effects", "effects.svg"],
];

/** Runs sideways without a stop, like the news line on TV. The second list makes the loop seamless. */
export default function Tools() {
  return (
    <section id="tools" className="tools" aria-labelledby="tools-title">
      <div className="sec-inner">
        <h2 id="tools-title">Tools I use</h2>
        <div className="ticker">
          {[false, true].map((copy) => (
            <ul key={String(copy)} aria-hidden={copy || undefined}>
              {tools.map(([name, file]) => (
                <li key={name}>
                  <Image src={`${process.env.NEXT_PUBLIC_BASE_PATH}/marks/${file}`} alt="" width={40} height={40} loading="eager" className={name === "Unreal Engine" ? "on-light" : undefined} />
                  {name}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
