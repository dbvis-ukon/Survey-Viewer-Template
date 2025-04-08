"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Navbar, Link } from "@heroui/react";
import OverviewTable from "./overviewTable";
import FilterView, { DataFilter } from "./filterView";
import "./app.css";

export default function Page() {
  const [currentFilters, setCurrentFilters] = useState<DataFilter[]>([]);
  const [filterMode, setfilterMode] = useState("and-filter");

  return (
    <div
      style={{
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        height: "100vh",
        margin: 0,
        padding: 0,
      }}
    >
      <Navbar
        isBordered
        position="sticky"
        maxWidth="full"
        className="flex flex-row justify-between items-center h-28"
      >
        {/* Add logos here */}
        <div
          className="flex-col flex items-center justify-center gap-4 w-[200px] h-full"
          style={{
            backgroundColor: "black",
            color: "white",
          }}
        >
          <div className="flex flex-row gap-3">Logo Area</div>
        </div>
        <div className="flex-grow min-w-0 px-3 text-left">
          {/* Change name here */}
          <h1
            className="font-bold dark:text-white truncate"
            style={{
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
              fontSize: "clamp(16px, 2.5vw, 2rem)",
            }}
          >
            Survey Viewer Template
          </h1>
          <div
            className="text-base gap-1 flex flex-row text-gray-700 truncate"
            style={{
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
              fontSize: "clamp(10px, 1.0vw, 1rem)",
            }}
          >
            {/* Change authors here */}
            <div className="flex place-items-center">
              <Link
                style={{
                  marginLeft: "3px",
                  fontSize: "clamp(10px, 1.0vw, 1rem)",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
                color="foreground"
                className="link"
                href="#"
                target="_blank"
              >
                Author<sup>1</sup>
              </Link>
              <a href="https://orcid.org/0000-0000-0000-0000" target="_blank">
                <Image
                  className="ml-1"
                  width={14}
                  height={14}
                  alt="orcid"
                  src="/icons/default/orcid.svg"
                />
              </a>
              ,
            </div>
            <div className="flex place-items-center">
              <Link
                style={{
                  fontSize: "clamp(10px, 1.0vw, 1rem)",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
                color="foreground"
                className="link"
                href="#"
                target="_blank"
              >
                Author<sup>2</sup>
              </Link>
              <a href="https://orcid.org/0000-0000-0000-0000" target="_blank">
                <Image
                  className="ml-1"
                  width={14}
                  height={14}
                  alt="orcid"
                  src="/icons/default/orcid.svg"
                />
              </a>
            </div>
          </div>
          {/* Change institutions here */}
          <p>
            <Link
              style={{
                marginLeft: "3px",
                fontSize: "clamp(10px, 0vw, 0.7rem)",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
              className="text-xs text-gray-700 link"
              color="foreground"
              href="#"
              target="_blank"
            >
              1: University 1
            </Link>{" "}
            &nbsp;{" "}
            <Link
              style={{
                fontSize: "clamp(10px, 0vw, 0.7rem)",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
              className="text-xs text-gray-700 link"
              color="foreground"
              href="#"
              target="_blank"
            >
              2: University 2
            </Link>
          </p>
        </div>
      </Navbar>

      <div
        style={{
          display: "flex",
          flexDirection: "row",
          flex: 1,
          overflow: "hidden",
        }}
      >
        <aside
          style={{
            flex: "0 0 240px",
            borderRight: "1px solid #ccc",
            backgroundColor: "#f9f9f9",
            padding: "1rem",
            overflowY: "auto",
          }}
        >
          <FilterView
            setFilterOption={setfilterMode}
            currentFilters={currentFilters}
            setCurrentFilters={setCurrentFilters}
          />
        </aside>
        <main
          style={{
            flex: 1,
            padding: "1rem",
            overflowY: "hidden",
            overflowX: "hidden",
          }}
        >
          <OverviewTable
            setFilterMode={setfilterMode}
            filterMode={filterMode}
            currentFilters={currentFilters}
            setCurrentFilters={setCurrentFilters}
          />
        </main>
      </div>
      <footer
        style={{
          backgroundColor: "#f2f2f2",
          padding: "0.8rem",
          textAlign: "center",
          flexShrink: 0,
          boxShadow: "0 -1px 3px rgba(0, 0, 0, 0.1)",
          zIndex: 100,
        }}
        className="flex text-xs flex-row justify-between items-center"
      >
        {/* Change date of last update here */}
        <div>Last Update: xx.xx.xxxx</div>
        <div className="flex items-center gap-1">
          Survey Viewer Template by <Link
              className="text-xs text-gray-700 link"
              color="foreground"
              href="https://www.vis.uni-konstanz.de/en/members/joos"
              target="_blank"
            >
              Lucas Joos
            </Link>
          <a href="https://github.com/dbvis-ukon/Survey-Viewer-Template" target="_blank">
            <Image
              width={14}
              height={14}
              alt="github"
              src="/icons/default/github.svg"
            />
          </a>
        </div>
        <div className="flex space-x-4">
          {/* Change email here */}
          <Link className="link" href="mailto:mail@mail.com" target="_blank">
            <Image
              width={18}
              height={18}
              alt="email"
              src="/icons/default/email.svg"
            />
          </Link>
        </div>
      </footer>
    </div>
  );
}
