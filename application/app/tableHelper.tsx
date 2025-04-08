"use client";

import Image from "next/image";
import { Tooltip } from "@heroui/react";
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

// Put your own functions here
export function getDim1Cell(dim1: string) {
  return (
    <Tooltip content={dim1}>
      <Image
        src={"/icons/" + dim1Map.get(dim1)}
        height={glyphSize}
        width={glyphSize}
        alt={dim1}
      />
    </Tooltip>
  );
}

export function getDim2Cell(dim2: string[]) {
  return dim2.map((d) => (
    <Tooltip content={d} key={d}>
      <Image
        src={"/icons/" + dim2Map.get(d)}
        height={glyphSize}
        width={glyphSize}
        alt={d}
      />
    </Tooltip>
  ));
}

export function getDim3Cell(dim3: string) {
  return (
    <Tooltip content={dim3}>
      <Image
        src={"/icons/" + dim3Map.get(dim3)}
        height={glyphSize}
        width={glyphSize}
        alt={dim3}
      />
    </Tooltip>
  );
}
