"use client";

import React, { useState, useEffect, Dispatch } from "react";
import {
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
  Spinner,
  Link,
  Button,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  Input,
  Image,
} from "@heroui/react";

import { SortDescriptor } from "@react-types/shared";

import "./app.css";
import Data from "../data/data.json";

import {
  tableEntry,
  tableDim,
  columnDataIdMap,
  // Import your own functions here
  getDim1Cell,
  getDim2Cell,
  getDim3Cell,
} from "./tableHelper.tsx";
import { DataFilter } from "./filterView.tsx";

export interface TableViewProps {
  currentFilters: DataFilter[];
  setCurrentFilters: Dispatch<React.SetStateAction<DataFilter[]>>;
  filterMode: string;
  setFilterMode: Dispatch<React.SetStateAction<string>>;
}

export default function OverviewTable(props: TableViewProps) {
  const [allTableRows, setAllTableRows] = useState<tableEntry[]>([]);
  const [tableRows, setTableRows] = useState<tableEntry[]>([]);
  const [tableDimensions, setTableDimensions] = useState<string[]>(tableDim);
  const [selectedPaper, setSelectedPaper] = useState<tableEntry>();
  const [idPaperMap, setIdPaperMap] = useState<Map<string, tableEntry>>(
    new Map()
  );
  const [sortDescriptor, setSortDescriptor] = useState<SortDescriptor>({
    direction: "ascending",
    column: "title",
  });
  const [searchValue, setSearchValue] = useState("");
  const [currentFilters, setCurrentFilters] = [
    props.currentFilters,
    props.setCurrentFilters,
  ];

  useEffect(() => {
    const data: tableEntry[] = Data as tableEntry[];

    data.sort((a, b) => {
      let first: string = a.title;
      let second: string = b.title;
      let cmp = first.localeCompare(second);

      return cmp;
    });

    let storedFilterMode = window.localStorage.getItem("filterMode");

    if (storedFilterMode == undefined)
      window.localStorage.setItem("filterMode", "and-filter");
    else props.setFilterMode(storedFilterMode);

    const map: Map<string, tableEntry> = new Map();

    data.forEach((d) => {
      map.set(d.id, d);
    });

    setTableDimensions(tableDimensions);
    setIdPaperMap(map);
    setAllTableRows([...data]);
    setTableRows([...data]);
    setCurrentFilters([]);
  }, []);

  useEffect(() => {
    onFilteringChange(searchValue);
  }, [currentFilters, props.filterMode]);

  function mapDataRowToTableRow(entry: tableEntry) {
    return (
      <TableRow
        key={entry.id}
        className="tabrow"
        onClick={(r) => openModalForPaper(r.target)}
      >
        <TableCell className="text-tiny">{entry.title}</TableCell>
        <TableCell className="text-tiny">{entry.authors}</TableCell>
        <TableCell className="text-tiny">{entry.year}</TableCell>
        <TableCell>
          <div className="flex space-x-1">{getDim1Cell(entry.dim1)}</div>
        </TableCell>
        <TableCell>
          <div className="flex space-x-1">{getDim2Cell(entry.dim2)}</div>
        </TableCell>
        <TableCell>
          <div className="flex space-x-1">{getDim3Cell(entry.dim3)}</div>
        </TableCell>
      </TableRow>
    );
  }

  function getModalText(entry: tableEntry) {
    return (
      <>
        <ModalHeader className="flex flex-col gap-1 text-xl">
          {entry.title + " (" + entry.year + ")"}
        </ModalHeader>
        <ModalBody>
          <b>Abstract</b>
          <p>{entry.abstract}</p>
          <b>Authors</b>
          <p>{entry.authors}</p>
          <b>Abbreviation in Paper:</b>
          <p>{entry.paper_bib_tag}</p>
          {entry.doi != "" && (
            <>
              <b>DOI</b>
              <p>
                <Link href={"https://doi.org/" + entry.doi} target="_blank">
                  {entry.doi}
                </Link>
              </p>
            </>
          )}
        </ModalBody>
      </>
    );
  }

  function openModalForPaper(e: EventTarget) {
    if (e == undefined) return;

    let tr_el: any = e;
    let counter = 0;

    while (tr_el.tagName != "TR" || counter > 20) {
      tr_el = tr_el.parentNode;
      counter += 1;
    }

    if (tr_el.tagName == "TR") {
      const paperId = tr_el.attributes["data-key"].value;

      if (paperId != undefined) {
        const entry = idPaperMap.get(String(paperId));

        if (entry) {
          setSelectedPaper(entry);
        }
      }
    }
  }

  const sortTable = (desc: SortDescriptor) => {
    const column = columnDataIdMap.get(desc.column.toString());

    if (!column) return;

    allTableRows.sort((a, b) => {
      let first: any = a[column as keyof tableEntry];
      let second: any = b[column as keyof tableEntry];

      let cmp = 0;

      if (Array.isArray(first)) {
        const first_arr: string[] = first;
        const second_arr: string[] = second;

        if (first_arr.length == 0 && second_arr.length != 0) {
          cmp = -1;
        } else if (first_arr.length != 0 && second_arr.length == 0) {
          cmp = 1;
        } else if (first_arr.length == 0 && second_arr.length == 0) {
          cmp = 0;
        } else {
          if (first_arr.length != second_arr.length)
            cmp = first_arr.length - second_arr.length;
          else {
            cmp = first_arr[0].localeCompare(second_arr[0]);
          }
        }

        if (cmp == 0) cmp = a.title.localeCompare(b.title);
      } else {
        cmp = first.localeCompare(second);

        if (cmp == 0) cmp = a.title.localeCompare(b.title);
      }

      if (sortDescriptor.direction === "ascending") {
        cmp *= -1;
      }

      return cmp;
    });

    const tableRowKeyMap = new Map(
      tableRows.map((item, index) => [item.id, index])
    );

    let sortedRows = allTableRows.filter((entry) => {
      return tableRowKeyMap.has(entry.id);
    });

    sortDescriptor.column = desc.column;
    sortDescriptor.direction =
      sortDescriptor.direction === "ascending" ? "descending" : "ascending";
    setSortDescriptor(sortDescriptor);
    setAllTableRows([...allTableRows]);
    setTableRows([...sortedRows]);
  };

  const onClear = () => {
    setSearchValue("");
  };

  const onFilteringChange = (value: string) => {
    if (allTableRows.length < 1) return;

    const value_lower = value.toLowerCase();
    let rows = allTableRows;

    if (value != "" || currentFilters.length > 0) {
      rows = allTableRows.filter((entry) => {
        // Search
        if (value != "") {
          if (
            !entry.title.toLowerCase().includes(value_lower) &&
            !entry.authors.toLowerCase().includes(value_lower) &&
            !entry.abstract.toLowerCase().includes(value_lower)
          )
            return false;
        }

        let include = true;
        // Filter Options

        if (currentFilters.length > 0) {
          if (props.filterMode == "and-filter") {
            // AND FILTER

            currentFilters.forEach((filter) => {
              const dim = filter.dimension;
              const filter_val = filter.value;
              const entry_vals = entry[dim as keyof tableEntry];

              // Put own filter specifications for certain dimensions here, as seen in this example:
              // if (dim == "dim1") {
              //   if (filter_val == "Whatever") {
              //     if ((entry_vals as string) != "") {
              //       include = false;

              //       return false;
              //     }
              //   } else if (filter_val == "Something else") {
              //     if ((entry_vals as string) == "") {
              //       include = false;

              //       return false;
              //     }
              //   }
              // }

              if (Array.isArray(entry_vals)) {
                if (
                  (entry_vals as string[]).findIndex((el) => {
                    return el === filter_val;
                  }) >= 0
                ) {
                  include = false;

                  return false;
                }
              } else {
                if ((entry_vals as string) === filter_val) {
                  include = false;

                  return false;
                }
              }
            });

            if (!include) return false;
          } else {
            // OR FILTER

            const exludedDims = new Set([
              "id",
              "title",
              "authors",
              "doi",
              "abstract",
              "year",
              "paper_bib_tag",
            ]);
            const keys = Object.keys(entry);

            keys.forEach((key) => {
              if (!exludedDims.has(key)) {
                const exlusionValues = new Set();

                currentFilters.forEach((filter) => {
                  if (!include) return;

                  if (filter.dimension == key) {
                    exlusionValues.add(filter.value);
                  }
                });

                if (exlusionValues.size > 0) {
                  let entryV: string | string[] =
                    entry[key as keyof tableEntry];
                  let entryVals = Array.isArray(entryV)
                    ? (entryV as string[])
                    : [entryV as string];

                  if (
                    entryVals.length < 1 ||
                    (entryVals.length == 1 && entryVals[0] == "")
                  )
                    return true;

                  entryVals = entryVals.filter((entryVal) => {
                    return !exlusionValues.has(entryVal);
                  });

                  if (entryVals.length < 1) {
                    include = false;

                    return false;
                  }
                }
              }
            });

            return include;
          }
        }

        return true;
      });
    }
    setTableRows([...rows]);
    setSearchValue(value);
  };

  return (
    <>
      <Input
        isClearable
        className="w-full sm:max-w-[44%] mb-3"
        placeholder="Search by title, abstract, authors, ..."
        size="sm"
        startContent={
          <Image
            src="/icons/default/search.svg"
            height={18}
            width={18}
            alt="search"
          />
        }
        value={searchValue}
        onClear={() => onClear()}
        onValueChange={onFilteringChange}
      />
      <Table
        isStriped
        aria-label="Overview Table"
        className="overviewTable"
        classNames={{
          base: "max-h-[calc(100%-40px)] overflow-scroll",
          thead: "tableHeader",
        }}
        isHeaderSticky={true}
        selectionMode="none"
        sortDescriptor={sortDescriptor}
        style={{ margin: "-6px" }}
        onSortChange={sortTable}
      >
        <TableHeader>
          {tableDimensions.map(function (item) {
            let minWidth = "1px";

            if (item == "Title") minWidth = "300px";
            else if (item == "Authors") minWidth = "200px";
            // Put your own size requirements here

            return (
              <TableColumn
                key={item}
                allowsSorting
                style={{ minWidth: minWidth }}
              >
                {item}
              </TableColumn>
            );
          })}
        </TableHeader>
        <TableBody
          emptyContent={
            <>
              {allTableRows.length == 0 && <Spinner size="lg" />}
              {allTableRows.length != 0 && <span>No Entries...</span>}
            </>
          }
        >
          {tableRows.length < 1
            ? []
            : tableRows.map((entry) => mapDataRowToTableRow(entry))}
        </TableBody>
      </Table>
      <Modal
        isOpen={selectedPaper != undefined}
        size="5xl"
        onClose={() => setSelectedPaper(undefined)}
      >
        {selectedPaper && (
          <ModalContent>
            {(onClose) => (
              <>
                {getModalText(selectedPaper)}
                <ModalFooter>
                  <Button color="primary" onPress={onClose}>
                    Close
                  </Button>
                </ModalFooter>
              </>
            )}
          </ModalContent>
        )}
      </Modal>
    </>
  );
}
