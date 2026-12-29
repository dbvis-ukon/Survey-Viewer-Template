"use client";

import type { SortDescriptor } from "react-aria-components";

import React, {
  memo,
  useDeferredValue,
  useMemo,
  useState,
} from "react";
import { Button, Link, Modal, SearchField, Table } from "@heroui/react";

import "./app.css";
import {
  GlyphImage,
  columnDataIdMap,
  columnMinWidths,
  getGlyphs,
  sideBarMap,
  tableDim,
  tableEntry,
  textColumns,
} from "./tableHelper.tsx";
import {
  defaultSort,
  entries,
  filterEntries,
  getValues,
  sortEntries,
} from "./tableData.ts";
import { DataFilter } from "./filterView.tsx";
import GlyphTooltip from "./glyphTooltip.tsx";

export interface TableViewProps {
  currentFilters: DataFilter[];
  filterMode: string;
  onOpenFilters: () => void;
}

const iconColumns = tableDim.filter((column) => !textColumns.includes(column));

function getColumnValues(entry: tableEntry, column: string) {
  return getValues(entry, columnDataIdMap.get(column)!);
}

// Dimensions that are not part of the sideBarMap are shown as text
function DimensionCell(props: { entry: tableEntry; column: string }) {
  const values = getColumnValues(props.entry, props.column);

  if (!sideBarMap.has(props.column)) return <>{values.join(", ")}</>;

  return (
    <div className="flex items-center gap-1">
      {getGlyphs(props.column, values).map((glyph) => (
        <span
          key={glyph.label}
          className="inline-flex shrink-0"
          data-tip={glyph.label}
        >
          <GlyphImage glyph={glyph} />
        </span>
      ))}
    </div>
  );
}

interface EntryRowProps {
  entry: tableEntry;
  onSelect: (entry: tableEntry) => void;
}

// Memoized, so that filtering only touches the rows that appear or disappear
const EntryRow = memo(function EntryRow(props: EntryRowProps) {
  const { entry, onSelect } = props;

  return (
    <tr className="table__row tabrow" onClick={() => onSelect(entry)}>
      <td className="table__cell cellTitle">
        {/* The click bubbles up to the row */}
        <button className="cursor-pointer text-left" type="button">
          {entry.title}
        </button>
      </td>
      <td className="table__cell cellAuthors">{entry.authors}</td>
      <td className="table__cell cellYear">{entry.year}</td>
      {iconColumns.map((column) => (
        <td key={column} className="table__cell cellGlyphs">
          <DimensionCell column={column} entry={entry} />
        </td>
      ))}
    </tr>
  );
});

function EntryDetails({ entry }: { entry: tableEntry }) {
  return (
    <>
      <Modal.Header className="flex flex-col gap-1 text-xl">
        <Modal.Heading>{`${entry.title} (${entry.year})`}</Modal.Heading>
      </Modal.Header>
      <Modal.Body className="wrap-anywhere">
        <b>Abstract</b>
        <p>{entry.abstract}</p>
        <b>Authors</b>
        <p>{entry.authors}</p>
        <b>Abbreviation in Paper:</b>
        <p>{entry.paper_bib_tag}</p>
        {entry.doi && (
          <>
            <b>DOI</b>
            <p>
              <Link href={"https://doi.org/" + entry.doi} target="_blank">
                {entry.doi}
              </Link>
            </p>
          </>
        )}
        {/* Add further details here */}
        {/* Explains the icons where there are no column headers and no hover */}
        <dl className="mt-3 flex flex-col gap-3 border-t border-separator pt-3 shell:hidden">
          {iconColumns.map((column) => {
            const values = getColumnValues(entry, column);
            const glyphs = getGlyphs(column, values);

            if (values.length === 0) return null;

            return (
              <div key={column}>
                <dt className="font-bold">{column}</dt>
                <dd className="mt-1 flex flex-wrap gap-x-4 gap-y-1">
                  {!sideBarMap.has(column) && values.join(", ")}
                  {glyphs.map((glyph) => (
                    <span
                      key={glyph.label}
                      className="flex items-center gap-1.5"
                    >
                      <GlyphImage glyph={{ ...glyph, label: "" }} size={20} />
                      {glyph.label}
                    </span>
                  ))}
                </dd>
              </div>
            );
          })}
        </dl>
      </Modal.Body>
    </>
  );
}

export default function OverviewTable(props: TableViewProps) {
  const { currentFilters, filterMode } = props;
  const [selectedPaper, setSelectedPaper] = useState<tableEntry>();
  const [searchValue, setSearchValue] = useState("");
  const [sort, setSort] = useState(defaultSort);

  // Typing and toggling stay responsive, the rows follow with lower priority.
  // All inputs are deferred together so that they always fit to each other.
  const view = useDeferredValue(
    useMemo(
      () => ({ currentFilters, filterMode, searchValue, sort }),
      [currentFilters, filterMode, searchValue, sort],
    ),
  );

  const sortedEntries = useMemo(
    () => sortEntries(entries, view.sort),
    [view.sort],
  );

  const rows = useMemo(
    () =>
      filterEntries(
        sortedEntries,
        view.searchValue,
        view.currentFilters,
        view.filterMode,
      ).map((entry) => (
        <EntryRow
          key={entry.id}
          entry={entry}
          onSelect={setSelectedPaper}
        />
      )),
    [sortedEntries, view],
  );

  const sortBy = (column: string, direction: SortDescriptor["direction"]) =>
    setSort({ column, direction });
  const oppositeDirection =
    sort.direction === "ascending" ? "descending" : "ascending";

  return (
    <>
      <div className="sticky top-0 z-20 -mx-4 -mt-4 mb-3 flex flex-wrap items-center gap-2 bg-background px-4 py-3 shell:static shell:m-0 shell:mb-3 shell:p-0">
        <SearchField
          aria-label="Search"
          className="min-w-0 flex-1 shell:max-w-[28rem]"
          value={searchValue}
          onChange={setSearchValue}
        >
          <SearchField.Group>
            <SearchField.SearchIcon>
              <img
                alt=""
                height={16}
                src="/icons/default/search.svg"
                width={16}
              />
            </SearchField.SearchIcon>
            <SearchField.Input
              className="min-w-0"
              placeholder="Search by title, abstract, authors, ..."
            />
            <SearchField.ClearButton />
          </SearchField.Group>
        </SearchField>
        <Button
          className="shell:lg:hidden"
          variant={currentFilters.length > 0 ? "primary" : "secondary"}
          onPress={props.onOpenFilters}
        >
          Filters
          {currentFilters.length > 0 && ` (${currentFilters.length})`}
        </Button>
        <div className="flex w-full items-center gap-2 text-sm sm:w-auto shell:hidden">
          <label className="shrink-0" htmlFor="sort-column">
            Sort by
          </label>
          <select
            className="h-10 min-w-0 flex-1 rounded-xl border border-border bg-surface px-3 text-base"
            id="sort-column"
            value={String(sort.column)}
            onChange={(e) => sortBy(e.target.value, sort.direction)}
          >
            {tableDim.map((column) => (
              <option key={column}>{column}</option>
            ))}
          </select>
          <Button
            isIconOnly
            aria-label={`Sort ${oppositeDirection}`}
            variant="secondary"
            onPress={() => sortBy(String(sort.column), oppositeDirection)}
          >
            {sort.direction === "ascending" ? "↑" : "↓"}
          </Button>
        </div>
      </div>

      <Table className="overviewTable shell:min-h-0 shell:grid-rows-[minmax(0,1fr)]">
        <Table.ScrollContainer className="shell:overflow-auto">
          {/* Plain table elements: the collection behind Table.Content is
              rebuilt on every change, which made filtering slow. */}
          <table aria-label="Overview Table" className="table__content">
            <thead className="table__header sticky top-0 z-10">
              <tr>
                {tableDim.map((column) => {
                  const isSorted = view.sort.column === column;

                  return (
                    <th
                      key={column}
                      aria-sort={isSorted ? view.sort.direction : undefined}
                      className="table__column"
                      scope="col"
                      style={{ minWidth: columnMinWidths[column] }}
                    >
                      <button
                        className="w-full cursor-pointer text-left hover:text-foreground"
                        type="button"
                        onClick={() => sortBy(column, oppositeDirection)}
                      >
                        <Table.SortableColumnHeader
                          sortDirection={
                            isSorted ? view.sort.direction : undefined
                          }
                        >
                          {column}
                        </Table.SortableColumnHeader>
                      </button>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody className="table__body">
              {rows.length > 0 ? (
                rows
              ) : (
                <tr className="table__row">
                  <td className="table__cell" colSpan={tableDim.length}>
                    No Entries...
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </Table.ScrollContainer>
      </Table>
      <GlyphTooltip />

      <Modal
        isOpen={selectedPaper != undefined}
        onOpenChange={(open) => {
          if (!open) setSelectedPaper(undefined);
        }}
      >
        <Modal.Backdrop style={{ zIndex: 200 }}>
          <Modal.Container size="lg">
            <Modal.Dialog>
              {({ close: onClose }) => (
                <>
                  {selectedPaper && (
                    <EntryDetails entry={selectedPaper} />
                  )}
                  <Modal.Footer>
                    <Button variant="primary" onPress={onClose}>
                      Close
                    </Button>
                  </Modal.Footer>
                </>
              )}
            </Modal.Dialog>
          </Modal.Container>
        </Modal.Backdrop>
      </Modal>
    </>
  );
}
