"use client";

import {
  Button,
  Description,
  Label,
  Modal,
  Radio,
  RadioGroup,
} from "@heroui/react";
import { Dispatch, useEffect, useState } from "react";

export interface FilterSettingsProps {
  isOpen: boolean;
  setFilteringSettingsIsOpen: Dispatch<React.SetStateAction<boolean>>;
  setFilterOption: Dispatch<React.SetStateAction<string>>;
}

export default function FilterSettings(props: FilterSettingsProps) {
  const [selected, setSelected] = useState("and-filter");

  const close = () => {
    props.setFilteringSettingsIsOpen(false);
  };

  const changeValue = (newVal: string) => {
    window.localStorage.setItem("filterMode", newVal);
    setSelected(newVal);
    props.setFilterOption(newVal);
  };

  useEffect(() => {
    const storedFilterMode = window.localStorage.getItem("filterMode");

    if (storedFilterMode != undefined) setSelected(storedFilterMode);
  }, []);

  return (
    <Modal
      isOpen={props.isOpen}
      onOpenChange={(open) => {
        if (!open) close();
      }}
    >
      <Modal.Backdrop style={{ zIndex: 200 }}>
        <Modal.Container size="lg">
          <Modal.Dialog>
            {({ close: onClose }) => (
              <>
                <Modal.Header className="flex flex-col gap-1">
                  <Modal.Heading>Filter Settings</Modal.Heading>
                </Modal.Header>
                <Modal.Body>
                  <RadioGroup value={selected} onChange={changeValue}>
                    <Label>Select the logic behind the filtering system</Label>
                    <Radio className="mt-3" value="and-filter">
                      <Radio.Content>
                        <Radio.Control>
                          <Radio.Indicator />
                        </Radio.Control>
                        <Label>
                          <b>AND</b> Logic
                        </Label>
                      </Radio.Content>
                      <Description>
                        When unchecking an option in the filter sidebar (e.g.
                        the &apos;abstract&apos; domain), all entries
                        containing this option (i.e. &apos;abstract&apos;
                        domain) will be hidden, even if they contain other
                        domains too.
                      </Description>
                    </Radio>
                    <Radio className="mt-3" value="or-filter">
                      <Radio.Content>
                        <Radio.Control>
                          <Radio.Indicator />
                        </Radio.Control>
                        <Label>
                          <b>OR</b> Logic
                        </Label>
                      </Radio.Content>
                      <Description>
                        When unchecking an option in the filter sidebar (e.g.
                        the &apos;abstract&apos; domain), all entries
                        containing only this option (i.e. &apos;abstract&apos;
                        domain) will be hidden, but if they contain other
                        domains too that are still active, they will still be
                        shown.
                      </Description>
                    </Radio>
                  </RadioGroup>
                </Modal.Body>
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
  );
}
