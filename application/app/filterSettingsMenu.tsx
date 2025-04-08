"use client";

import {
    Modal,
    ModalContent,
    ModalHeader,
    ModalBody,
    ModalFooter
} from "@heroui/modal";
import { Button, RadioGroup, Radio } from "@heroui/react";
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
    }

    useEffect(() => {
        let storedFilterMode = window.localStorage.getItem("filterMode");

        if (storedFilterMode != undefined)
            setSelected(storedFilterMode);
    }, []);

    return (
        <Modal
            size="xl"
            style={{
                zIndex: 200,
            }}
            isOpen={props.isOpen}
            onClose={close}
        >
            <ModalContent>
                {(onClose) => (
                    <>
                        <ModalHeader className="flex flex-col gap-1">
                            Filter Settings
                        </ModalHeader>
                        <ModalBody>
                            <RadioGroup value={selected} onValueChange={changeValue} color="warning" label="Select the logic behind the filtering system">
                                <Radio className="mt-3" description="When unchecking an option in the filter sidebar (e.g. the 'abstract' domain), all entries containing this option (i.e. 'abstract' domain) will be hidden, even if they contain other domains too." value="and-filter">
                                    <b>AND</b> Logic
                                </Radio>
                                <Radio className="mt-3" description="When unchecking an option in the filter sidebar (e.g. the 'abstract' domain), all entries containing only this option (i.e. 'abstract' domain) will be hidden, but if they contain other domains too that are still active, they will still be shown." value="or-filter">
                                    <b>OR</b> Logic
                                </Radio>

                            </RadioGroup>

                        </ModalBody>
                        <ModalFooter>
                            <Button color="primary" onPress={onClose}>
                                Close
                            </Button>
                        </ModalFooter>
                    </>
                )}
            </ModalContent>
        </Modal>
    );
}



