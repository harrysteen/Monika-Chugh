// The heading font (Beautique Display) has no "ñ", so browsers draw that letter in a
// different font and it looks wrong (e.g. in "Pañcha"). This draws a normal "n" from the
// heading font with the font's own "˜" accent placed over it instead (see .tilde-n in globals.css).
export function headingText(text) {
  if (typeof text !== 'string' || !text.includes('ñ')) return text;
  return text.split('ñ').flatMap((part, i) =>
    i === 0 ? [part] : [<span key={i} className="tilde-n">n</span>, part]
  );
}
