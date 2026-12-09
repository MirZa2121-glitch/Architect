'use client'

import { useState } from "react"
import { Aside, Navigation } from "./aside";
import { ModalWin, type ModalContent } from "./modalWin";
import { useLanguage } from "../modules/language/language";

export default function Header() {
    const { t } = useLanguage();
    const [open, setOpen] = useState(false);
    const [navigationOpen, setNavigationOpen] = useState(false);
    const [activeModal, setActiveModal] = useState<ModalContent | null>(null);

    return (    
        <>
            <header>
                <div className="w-full px-4 mx-auto lg:max-w-7xl">
                    <div className="flex items-center py-6 sm:py-10">
                        <ul className="flex w-full items-center justify-between">
                            <li>
                                <button
                                    type="button"
                                    className="cursor-pointer"
                                    onClick={() => {
                                        setNavigationOpen(false);
                                        setOpen(true);
                                    }}
                                    aria-expanded={open}
                                    aria-controls="main-aside"
                                >
                                    <img src="/img/icon/Setting.svg" alt={t.settingButton} className="w-10 hover:rotate-[50deg] duration-150 sm:w-13"/>
                                </button>
                            </li>

                            <li>
                                <button
                                    type="button"
                                    className="cursor-pointer"
                                    onClick={() => {
                                        setOpen(false);
                                        setNavigationOpen(true);
                                    }}
                                    aria-expanded={navigationOpen}
                                    aria-controls="main-navigation"
                                >
                                    <img src="/img/icon/Map.svg" alt={t.mapButton} className="w-10 hover:scale-[1.2] hover:rotate-6 duration-150 sm:w-13"/>
                                </button>
                            </li>
                        </ul>
                    </div>
                </div>
            </header>
            <Aside
                open={open}
                onClose={() => setOpen(false)}
                onOpenModal={(modal) => {
                    setActiveModal(modal);
                }}
            />
            <Navigation open={navigationOpen} onClose={() => setNavigationOpen(false)} />
            <ModalWin modal={activeModal} onClose={() => setActiveModal(null)} />
        </>
    )
}