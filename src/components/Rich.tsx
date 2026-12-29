/** Text from the data files: **words** stand out in a warm tint; with `numbers`, figures such as 30+ stand out too. */
export default function Rich({ text, numbers = false }: { text: string; numbers?: boolean }) {
  return text.split(numbers ? /(\*\*.+?\*\*|\d+\+)/ : /(\*\*.+?\*\*)/).filter(Boolean).map((part, i) =>
    part.startsWith("**") ? <strong key={i} className="hl">{part.slice(2, -2)}</strong>
      : numbers && /^\d+\+$/.test(part) ? <strong key={i} className="big">{part}</strong>
        : part,
  );
}
