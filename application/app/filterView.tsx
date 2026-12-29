"use client";

import React, { memo, useCallback, useState, Dispatch } from "react";
import Image from "next/image";
import { Accordion, Button, Switch, Tooltip } from "@heroui/react";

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

interface FilterOptionProps {
  dimension: string;
  value: string;
  icon: string;
  isOn: boolean;
  onChange: (dimension: string, value: string, checked: boolean) => void;
}

const FilterOption = memo(function FilterOption(props: FilterOptionProps) {
  const { dimension, value, icon, isOn, onChange } = props;

  return (
    <div className="accordionItem flex flex-row justify-between place-items-center">
      <div className="align-middle flex flex-row gap-1">
        <Image
          src={`/icons/${icon}`}
          height={20}
          width={20}
          alt=""
          className="w-5 h-5 shrink-0 object-contain"
        />
        <div className="accordionItemOption">{value}</div>
      </div>
      <Switch
        aria-label={value}
        isSelected={isOn}
        size="sm"
        onChange={(checked) => onChange(dimension, value, checked)}
      >
        <Switch.Content>
          <Switch.Control>
            <Switch.Thumb />
          </Switch.Control>
        </Switch.Content>
      </Switch>
    </div>
  );
});

export default function FilterView(props: FilterViewProps) {
  const { currentFilters, setCurrentFilters } = props;
  const [selectedKeys, setSelectedKeys] = useState(
    // The first dimension is expanded at the beginning
    new Set([`item-${Array.from(sideBarMap.keys())[0]}`]),
  );
  const [filterSettingsIsOpen, setFilterSettingsIsOpen] = useState(false);

  function isSwitchOn(filter: DataFilter): boolean {
    return !currentFilters.some(
      (f) => f.value === filter.value && f.dimension === filter.dimension,
    );
  }

  const switchChanged = useCallback(
    (dimension: string, value: string, checked: boolean) => {
      setCurrentFilters((filters) => {
        const others = filters.filter(
          (f) => f.value !== value || f.dimension !== dimension,
        );

        return checked ? others : [...others, { dimension, value }];
      });
    },
    [setCurrentFilters],
  );

  function getAccordionItem(dim: string) {
    const dim_data_name = columnDataIdMap.get(dim)!;
    const dMap: Map<string, string> = sideBarMap.get(dim)!;

    return Array.from(dMap.entries()).map(([value, icon]) => (
      <FilterOption
        key={`${dim_data_name}-${value}`}
        dimension={dim_data_name}
        icon={icon}
        isOn={isSwitchOn({ dimension: dim_data_name, value })}
        value={value}
        onChange={switchChanged}
      />
    ));
  }

  return (
    <>
      <FilterSettings
        isOpen={filterSettingsIsOpen}
        setFilterOption={props.setFilterOption}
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
          <Tooltip delay={0}>
            <Button
              isIconOnly
              aria-label="Filter Settings"
              size="sm"
              variant="ghost"
              onPress={() => setFilterSettingsIsOpen(true)}
            >
              <Image width={20} height={20} alt="" src="/icons/default/settings.svg" />
            </Button>
            <Tooltip.Content>Filter Settings</Tooltip.Content>
          </Tooltip>
        </div>
      </div>

      <Accordion
        allowsMultipleExpanded
        className="mt-2"
        expandedKeys={selectedKeys}
        variant="surface"
        onExpandedChange={(keys) => setSelectedKeys(keys as Set<string>)}
      >
        {Array.from(sideBarMap.keys()).map((dim) => (
          <Accordion.Item key={`item-${dim}`} id={`item-${dim}`}>
            <Accordion.Heading>
              <Accordion.Trigger aria-label={dim}>
                <span className="filterElementHeadline">
                  {dim}
                </span>
                <Accordion.Indicator />
              </Accordion.Trigger>
            </Accordion.Heading>
            <Accordion.Panel>
              <Accordion.Body>
                <div className="flex flex-col">{getAccordionItem(dim)}</div>
              </Accordion.Body>
            </Accordion.Panel>
          </Accordion.Item>
        ))}
      </Accordion>
    </>
  );
}
