"use client";

import React, { useState, useEffect, Dispatch } from "react";
import Image from "next/image";
import {
  Button,
  Accordion,
  AccordionItem,
  Switch,
  Tooltip,
} from "@heroui/react";

import "./app.css";
import { sideBarMap, columnDataIdMap } from "./tableHelper.tsx";
import FilterSettings from "./filterSettingsMenu.tsx";

// A paper is excluded if it has the 'value' for the 'dimension'
export interface DataFilter {
  dimension: string;
  value: string;
}

export interface FilterViewProps {
  currentFilters: DataFilter[];
  setCurrentFilters: Dispatch<React.SetStateAction<DataFilter[]>>;
  setFilterOption: Dispatch<React.SetStateAction<string>>;
}

export default function FilterView(props: FilterViewProps) {
  const [filterDimensions, setFilterDimensions] = useState<string[]>([]);
  const [selectedKeys, setSelectedKeys] = React.useState(
    new Set(["item-Domain"])
  );
  const [filterSettingsIsOpen, setFilterSettingsIsOpen] = useState(false);
  const [currentFilters, setCurrentFilters] = [
    props.currentFilters,
    props.setCurrentFilters,
  ];

  useEffect(() => {
    const map = sideBarMap;
    setFilterDimensions(Array.from(map.keys()));

    setSelectedKeys(new Set(["item-Domain"]));
  }, []);

  function isSwitchOn(filter: DataFilter): boolean {
    return !currentFilters.some(
      (f) => f.value === filter.value && f.dimension === filter.dimension
    );
  }

  function switchChanged(
    filter: DataFilter,
    evt: React.ChangeEvent<HTMLInputElement>
  ) {
    const checked = evt.target.checked;
    let nextFilters = [...currentFilters];

    if (checked) {
      nextFilters = nextFilters.filter(
        (f) => f.value !== filter.value || f.dimension !== filter.dimension
      );
    } else {
      nextFilters.push(filter);
    }
    setCurrentFilters(nextFilters);
  }

  function getAccordionItem(dim: string) {
    const dim_data_name = columnDataIdMap.get(dim)!;
    const dMap: Map<string, string> = sideBarMap.get(dim)!;

    return Array.from(dMap.keys()).map((key) => {
      const switchFilter: DataFilter = { dimension: dim_data_name, value: key };
      return (
        <div
          key={`${dim_data_name}-${key}`}
          className="accordionItem flex flex-row justify-between place-items-center"
        >
          <div className="align-middle flex flex-row gap-1">
            <Image
              src={`/icons/${dMap.get(key)}`}
              height={20}
              width={20}
              alt={key}
            />
            <div className="accordionItemOption">{key}</div>
          </div>
          <div>
            <Switch
              isSelected={isSwitchOn(switchFilter)}
              onChange={(evt) => switchChanged(switchFilter, evt)}
              size="sm"
            />
          </div>
        </div>
      );
    });
  }

  return (
    <>
      <FilterSettings
        setFilterOption={props.setFilterOption}
        isOpen={filterSettingsIsOpen}
        setFilteringSettingsIsOpen={setFilterSettingsIsOpen}
      />
      <div className="filterBarHeader flex flex-row justify-between place-items-center">
        <div className="ml-2 filterHeadline">Filtering</div>
        <div className="flex flex-row justify-end gap-2">
          {currentFilters.length > 0 && (
            <Button size="sm" onPress={() => setCurrentFilters([])}>
              Reset
            </Button>
          )}
          <Tooltip content="Filter Settings">
            <Image
              className="link"
              width={20}
              height={20}
              alt="Filter Settings"
              src="/icons/default/settings.svg"
              onClick={() => setFilterSettingsIsOpen(true)}
            />
          </Tooltip>
        </div>
      </div>

      <Accordion
        variant="shadow"
        className="mt-2"
        selectionMode="multiple"
        selectedKeys={selectedKeys}
        onSelectionChange={(keys) => setSelectedKeys(keys as Set<string>)}
      >
        {filterDimensions.map((dim) => (
          <AccordionItem
            key={`item-${dim}`}
            classNames={{
              title: "filterElementHeadline",
              titleWrapper: "filterTitleWrapper",
            }}
            aria-label={dim}
            title={dim}
          >
            <div className="flex flex-col">{getAccordionItem(dim)}</div>
          </AccordionItem>
        ))}
      </Accordion>
    </>
  );
}
