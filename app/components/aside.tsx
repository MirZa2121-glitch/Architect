import Link from "next/link";
import type { ModalContent } from "./modalWin";
import { useLanguage } from "../modules/language/language";

type AsideProps = {
  open: boolean;
  onClose: () => void;
  onOpenModal: (modal: ModalContent) => void;
};

export function Aside({ open, onClose, onOpenModal }: AsideProps) {
  const { t } = useLanguage();

  return (
    <aside
      id="main-aside"
      className={`fixed inset-y-0 left-0 z-50 flex w-28 flex-col items-center justify-end overflow-y-auto border-r border-[#d8d8d8] bg-[#353535] px-2 pb-4 transition-transform duration-300 sm:w-[145px] sm:px-4 ${
        open ? "translate-x-0" : "-translate-x-full"
      }`}
      aria-hidden={!open}
    >
      <nav className="flex w-full flex-col items-center" aria-label={t.main}>
        <button
          type="button"
          className="my-[clamp(0.75rem,8vh,8.75rem)] flex h-[52px] w-[52px] shrink-0 cursor-pointer items-center justify-center"
          aria-label={t.close}
          onClick={onClose}
        >
          <img
            src="/img/icon/Close.svg"
            alt=""
            className="h-7 w-7 object-contain rotate-45 duration-150 hover:rotate-[-3deg] sm:h-8 sm:w-8"
          />
        </button>

        <button
          type="button"
          className="my-[clamp(0.25rem,3vh,2.5rem)] flex h-[60px] w-[60px] shrink-0 cursor-pointer items-center justify-center transition-transform duration-150 hover:scale-[1.2]"
          aria-label={t.settings}
          onClick={() =>
            onOpenModal({
              title: t.settings,
              text: "",
              settings: true,
            })
          }
        >
          <img
            src="/img/icon/Setting-2.svg"
            alt=""
            className="h-14 w-14 object-contain sm:h-20 sm:w-20"/>
        </button>

        <button
          type="button"
          className="my-[clamp(0.25rem,3vh,2.5rem)] flex h-[52px] w-[52px] shrink-0 cursor-pointer items-center justify-center transition-transform duration-150 hover:scale-[1.2]"
          aria-label={t.documents}
          onClick={() =>
            onOpenModal({
              title: t.aboutTitle,
              version: t.aboutVersion,
              sub: t.aboutGreeting,
              text: t.aboutText,
            })
          }
        >
          <img
            src="/img/icon/page.svg"
            alt=""
            className="h-12 w-12 object-contain sm:h-15 sm:w-15"
          />
        </button>

        <button
          type="button"
          className="my-[clamp(0.25rem,3vh,2.5rem)] flex h-[52px] w-[52px] shrink-0 cursor-pointer items-center justify-center transition-transform duration-150 hover:scale-[1.2]"
          aria-label={t.homeTitle}
          onClick={() =>
            onOpenModal({
              title: t.homeTitle,
              text: t.homeText,
            })
          }
        >
          <img
            src="/img/icon/Home.svg"
            alt=""
            className="h-12 w-12 object-contain sm:h-15 sm:w-15"
          />
        </button>

        <button
          type="button"
          className="mt-[clamp(0.25rem,3vh,2.5rem)] flex h-[52px] w-[52px] shrink-0 items-center justify-center text-[40px] text-green-500 sm:text-[50px]"
          aria-label={t.author}>
            G
        </button>
      </nav>
    </aside>
  );
}

type NavigationProps = {
  open: boolean;
  onClose: () => void;
};

export function Navigation({ open, onClose }: NavigationProps) {
  const { t } = useLanguage();
  const links = [
    { label: t.main, href: "/" },
    { label: t.projects, href: "/projects" },
    { label: t.portfolio, href: "/services" },
    { label: t.about, href: "/about" },
  ];

  return (
    <>
      {open && (
        <button
          type="button"
          className="fixed inset-0 z-40 cursor-default bg-black/20"
          aria-label={t.closeNavigation}
          onClick={onClose}
        />
      )}
      <aside
        id="main-navigation"
        className={`fixed inset-y-0 right-0 z-50 w-[320px] max-w-[85vw] overflow-y-auto border-l border-[#d8d8d8] bg-[#353535] px-7 py-6 text-white shadow-2xl transition-transform duration-300 ease-out sm:px-10 sm:py-8 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
        aria-hidden={!open}
      >
        <nav className="flex h-full flex-col"         aria-label={t.mainNavigation}>
          <button
            type="button"
            className="mb-8 flex h-12 w-12 cursor-pointer items-center justify-center self-end sm:mb-12"
            aria-label={t.closeNavigation}
            onClick={onClose}
          >
            <img
              src="/img/icon/Close.svg"
              alt=""
              className="h-7 w-7 object-contain rotate-45 hover:rotate-[-3deg] duration-150"
            />
          </button>

          <ul className="flex flex-col gap-7">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={onClose}
                  className="group flex items-center gap-4 text-xl transition-colors duration-150 hover:text-green-500"
                >
                  <span className="h-px w-0 bg-green-500 transition-all duration-150 group-hover:w-8" />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
    </>
  );
}