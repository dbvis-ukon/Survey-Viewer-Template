"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Button, Drawer, Link } from "@heroui/react";
import OverviewTable from "./overviewTable";
import FilterView, { DataFilter } from "./filterView";
import "./app.css";

// Change authors here
const authors = [
  { name: "Author", affiliation: "1", href: "#", orcid: "0000-0000-0000-0000" },
  { name: "Author", affiliation: "2", href: "#", orcid: "0000-0000-0000-0000" },
];

// Change institutions here
const institutions = [
  { name: "1: University 1", href: "#" },
  { name: "2: University 2", href: "#" },
];

export default function Page() {
  const [currentFilters, setCurrentFilters] = useState<DataFilter[]>([]);
  const [filtersAreOpen, setFiltersAreOpen] = useState(false);
  const [filterMode, setFilterMode] = useState("and-filter");

  useEffect(() => {
    const storedFilterMode = window.localStorage.getItem("filterMode");

    if (storedFilterMode) setFilterMode(storedFilterMode);
  }, []);

  const filterView = (
    <FilterView
      currentFilters={currentFilters}
      setCurrentFilters={setCurrentFilters}
      setFilterOption={setFilterMode}
    />
  );

  // "shell" is defined in globals.css: the page fills the screen and only the
  // table scrolls. On phones, the whole page scrolls instead.
  return (
    <div className="flex min-h-dvh flex-col shell:h-dvh shell:overflow-hidden">
      <header className="flex w-full shrink-0 flex-col gap-3 border-b border-separator bg-background px-4 py-3 shell:flex-row shell:items-center shell:gap-5 shell:px-6">
        {/* Add logos here */}
        <div className="flex h-14 w-[200px] shrink-0 items-center justify-center bg-black text-white shell:h-20">
          Logo Area
        </div>
        <div className="min-w-0 flex-1 text-left">
          {/* Change name here */}
          <h1 className="text-xl font-bold leading-tight text-balance dark:text-white lg:text-2xl xl:text-3xl">
            Survey Viewer Template
          </h1>
          <div className="mt-2 flex flex-wrap gap-x-1.5 gap-y-1 text-xs text-gray-700 xl:text-sm">
            {authors.map((author, i) => (
              <span
                key={i}
                className="inline-flex items-center whitespace-nowrap"
              >
                <a className="link" href={author.href} target="_blank">
                  {author.name}
                  <sup>{author.affiliation}</sup>
                </a>
                <a
                  className="ml-1"
                  href={`https://orcid.org/${author.orcid}`}
                  target="_blank"
                >
                  <Image
                    alt={`ORCID of ${author.name}`}
                    height={14}
                    src="/icons/default/orcid.svg"
                    width={14}
                  />
                </a>
                {i < authors.length - 1 && ","}
              </span>
            ))}
          </div>
          <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-0.5 text-[0.7rem] text-gray-700">
            {institutions.map((institution) => (
              <a
                key={institution.name}
                className="link"
                href={institution.href}
                target="_blank"
              >
                {institution.name}
              </a>
            ))}
          </div>
        </div>
      </header>

      <div className="flex flex-1 flex-row shell:min-h-0">
        <aside className="hidden w-60 shrink-0 overflow-y-auto border-r border-[#ccc] bg-[#f9f9f9] p-4 shell:lg:block">
          {filterView}
        </aside>
        <main className="flex min-w-0 flex-1 flex-col p-4 shell:min-h-0">
          <OverviewTable
            currentFilters={currentFilters}
            filterMode={filterMode}
            onOpenFilters={() => setFiltersAreOpen(true)}
          />
        </main>
      </div>

      {/* Below the dialogs (200), as the filter settings open on top of it */}
      <Drawer.Backdrop
        isOpen={filtersAreOpen}
        style={{ zIndex: 190 }}
        onOpenChange={setFiltersAreOpen}
      >
        <Drawer.Content placement="left">
          <Drawer.Dialog aria-label="Filters" className="p-4">
            <Drawer.Body>{filterView}</Drawer.Body>
            <Drawer.Footer>
              <Button fullWidth onPress={() => setFiltersAreOpen(false)}>
                Show results
              </Button>
            </Drawer.Footer>
          </Drawer.Dialog>
        </Drawer.Content>
      </Drawer.Backdrop>

      <footer className="z-[100] flex shrink-0 flex-wrap items-center justify-center gap-x-6 gap-y-2 bg-[#f2f2f2] p-[0.8rem] text-xs shadow-[0_-1px_3px_rgba(0,0,0,0.1)] md:justify-between">
        {/* Change date of last update here */}
        <div>Last Update: xx.xx.xxxx</div>
        <div className="flex items-center gap-1">
          Survey Viewer Template by
          <Link
            className="link text-xs"
            href="https://www.vis.uni-konstanz.de/en/members/joos"
            target="_blank"
          >
            Lucas Joos
          </Link>
          <a
            href="https://github.com/dbvis-ukon/Survey-Viewer-Template"
            target="_blank"
          >
            <Image
              alt="GitHub"
              height={14}
              src="/icons/default/github.svg"
              width={14}
            />
          </a>
        </div>
        {/* Change email here */}
        <Link className="link" href="mailto:mail@mail.com" target="_blank">
          <Image
            alt="Email"
            height={18}
            src="/icons/default/email.svg"
            width={18}
          />
        </Link>
      </footer>
    </div>
  );
}
