"use client";

import "./app.css";

export const glyphSize = 25;

export const tableDim = [
  "Title",
  "Authors",
  "Year",
  // Add name of own dimensions here
  "Dimension 1",
  "Dimension 2",
  "Dimension 3",
];

// Shown as plain text, all other dimensions are shown as icons
export const textColumns = ["Title", "Authors", "Year"];

// Put your own size requirements here
export const columnMinWidths: Record<string, string> = {
  Title: "300px",
  Authors: "200px",
};

export interface tableEntry {
  id: string;
  title: string;
  authors: string;
  doi: string;
  abstract: string;
  year: string;
  paper_bib_tag: string;
  // Add type of own dimensions here
  dim1: string;
  dim2: string[];
  dim3: string;
}

export const columnDataIdMap = new Map([
  ["Title", "title"],
  ["Authors", "authors"],
  ["Year", "year"],
  // Connect name to id in data here
  ["Dimension 1", "dim1"],
  ["Dimension 2", "dim2"],
  ["Dimension 3", "dim3"],
]);

// Put your own maps here
export const dim1Map = new Map([
  ["One", "happy.svg"],
  ["Two", "neutral.svg"],
  ["Three", "sad.svg"],
]);

export const dim2Map = new Map([
  ["One", "heart.svg"],
  ["Two", "star.svg"],
  ["Three", "house.svg"],
]);

export const dim3Map = new Map([
  ["One", "pin.svg"],
  ["Two", "scissors.svg"],
  ["Three", "clock.svg"],
]);

// Connect names to maps here
export const sideBarMap = new Map([
  ["Dimension 1", dim1Map],
  ["Dimension 2", dim2Map],
  ["Dimension 3", dim3Map],
]);

export interface Glyph {
  label: string;
  src: string;
}

/** Icons for the given values of a table column. */
export function getGlyphs(column: string, values: string[]): Glyph[] {
  const icons = sideBarMap.get(column);

  return values.flatMap((label) => {
    const icon = icons?.get(label);

    return icon ? [{ label, src: `/icons/${icon}` }] : [];
  });
}

export function GlyphImage({
  glyph,
  size = glyphSize,
}: {
  glyph: Glyph;
  size?: number;
}) {
  // The icons are static SVGs, which next/image would not optimize anyway
  return (
    <img
      src={glyph.src}
      height={size}
      width={size}
      alt={glyph.label}
      className="shrink-0 object-contain"
      style={{ width: size, height: size, maxWidth: "none" }}
    />
  );
}
