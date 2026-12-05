/** Renders "plain **highlighted** plain" with the highlighted parts in the foreground color. */
export function Rich({ text }: { text: string }) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith("**") && part.endsWith("**") ? (
      <span key={i} className="text-foreground">
        {part.slice(2, -2)}
      </span>
    ) : (
      part
    ),
  );
}
