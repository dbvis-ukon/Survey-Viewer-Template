import type { SortDescriptor } from "react-aria-components";
import type { DataFilter } from "./filterView.tsx";

import Data from "../data/data.json";

import { tableEntry, columnDataIdMap } from "./tableHelper.tsx";

// A fixed locale keeps the server-rendered order identical to the client's
const collator = new Intl.Collator("en");

export const defaultSort: SortDescriptor = {
  column: "Title",
  direction: "ascending",
};

export const entries = Data as tableEntry[];

// Lower-cased once per entry instead of on every key stroke
const searchTexts = new Map(
  entries.map((entry) => [
    entry,
    // Add further searchable fields here
    [entry.title, entry.authors, entry.abstract].map((s) => s.toLowerCase()),
  ]),
);

/**
 * All values of an entry for a dimension. They have to match the values in the
 * map of the dimension, as they are used for the icons and for the filtering.
 */
export function getValues(entry: tableEntry, dimension: string): string[] {
  const raw = entry[dimension as keyof tableEntry] as
    | string
    | string[]
    | undefined;

  if (raw === undefined) return [];

  // Put own specifications for certain dimensions here, for example to show
  // whether there is a link to the code of a paper:
  // if (dimension === "code") return [raw === "" ? "Not Available" : "Available"];

  return (Array.isArray(raw) ? raw : [raw]).filter((value) => value !== "");
}

/**
 * AND: hide an entry as soon as one of its values is switched off.
 * OR: hide an entry only if all its values of a dimension are switched off.
 */
export function filterEntries(
  allEntries: tableEntry[],
  search: string,
  filters: DataFilter[],
  filterMode: string,
): tableEntry[] {
  const query = search.toLowerCase();
  const excluded = new Map<string, Set<string>>();

  filters.forEach(({ dimension, value }) => {
    if (!excluded.has(dimension)) excluded.set(dimension, new Set());
    excluded.get(dimension)!.add(value);
  });

  return allEntries.filter((entry) => {
    if (query && !searchTexts.get(entry)!.some((text) => text.includes(query)))
      return false;

    for (const [dimension, excludedValues] of Array.from(excluded)) {
      const values = getValues(entry, dimension);
      const isExcluded = (value: string) => excludedValues.has(value);

      if (
        filterMode === "and-filter"
          ? values.some(isExcluded)
          : values.length > 0 && values.every(isExcluded)
      )
        return false;
    }

    return true;
  });
}

function compareValues(first: any, second: any): number {
  if (!Array.isArray(first)) return collator.compare(first, second);
  if (first.length !== second.length) return first.length - second.length;
  if (first.length === 0) return 0;

  return collator.compare(first[0], second[0]);
}

export function sortEntries(
  allEntries: tableEntry[],
  sort: SortDescriptor,
): tableEntry[] {
  const column = columnDataIdMap.get(String(sort.column));

  if (!column) return allEntries;

  const sign = sort.direction === "ascending" ? 1 : -1;

  return [...allEntries].sort(
    (a: any, b: any) =>
      sign *
      (compareValues(a[column], b[column]) ||
        collator.compare(a.title, b.title)),
  );
}
