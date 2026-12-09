"use client";

import { languages, useLanguage } from "../modules/language/language";

export type ModalContent = {
    title: string;
    version?: string;
    sub?: string;
    text: string;
    settings?: boolean;
};

export function ModalWin({
    modal,
    onClose,
}: {
    modal: ModalContent | null;
    onClose: () => void;
}) {
    const { language, setLanguage, t } = useLanguage();
    if (!modal) return null

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/35 p-4">
            <section
                role="dialog"
                aria-modal="true"
                aria-labelledby="about-modal-title"
                className="max-h-[85dvh] w-full max-w-[800px] overflow-y-auto rounded-xl bg-white p-5 text-black shadow-xl sm:p-7"
            >
                <h2 id="about-modal-title" className="mb-3 text-2xl font-bold sm:text-3xl">
                    {modal.settings ? t.settings : modal.title}
                </h2>
                {modal.version && (
                    <p className="mb-3 text-sm uppercase tracking-wider font-bold text-green-600">
                        {modal.version}
                    </p>
                )}
                {modal.sub && (
                    <h2 className="mb-3 text-2xl font-bold uppercase text-black sm:text-[30px]">
                        {modal.sub}
                    </h2>
                )}
                {modal.settings ? (
                    <label className="flex flex-col gap-3 font-semibold" htmlFor="language-select">
                        {t.language}
                        <select
                            id="language-select"
                            value={language}
                            onChange={(event) => {
                                const selected = languages.find(
                                    ({ code }) => code === event.currentTarget.value,
                                );
                                if (selected) setLanguage(selected.code);
                            }}
                            className="rounded-lg border border-black/20 bg-white px-3 py-2 font-normal"
                        >
                            {languages.map(({ code, label }) => (
                                <option key={code} value={code}>{label}</option>
                            ))}
                        </select>
                    </label>
                ) : (
                    <p className="leading-7 font-semibold text-black/75">{modal.text}</p>
                )}
                <button
                    type="button"
                    onClick={onClose}
                    className="mt-8 cursor-pointer rounded-lg bg-black px-4 py-2 text-white"
                >
                    {t.close}
                </button>
            </section>
        </div>
    );
}