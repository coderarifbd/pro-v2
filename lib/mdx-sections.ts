export interface MdxSection {
  heading: string;
  paragraphs: string[];
}

/**
 * Strips MDX JSX comments ({/* ... *\/}) and parses ## headings + paragraphs
 * so TODO notes in content files never render on live pages.
 */
export function parseProjectSections(body: string): MdxSection[] {
  const cleaned = body.replace(/\{\/\*[\s\S]*?\*\/\}/g, "").trim();
  if (!cleaned) return [];

  const blocks = cleaned.split(/^##\s+/m).filter((b) => b.trim().length > 0);

  return blocks
    .map((block) => {
      const lines = block.split(/\r?\n/);
      const heading = (lines.shift() ?? "").trim();
      const paragraphs = lines
        .join("\n")
        .split(/\n\s*\n/)
        .map((p) => p.replace(/\s+/g, " ").trim())
        .filter(Boolean);

      return { heading, paragraphs };
    })
    .filter((section) => section.heading && section.paragraphs.length > 0);
}
