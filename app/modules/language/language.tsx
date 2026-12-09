"use client";

import {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export const languages = [
  { code: "RU", label: "Русский" },
  { code: "EN", label: "English" },
  { code: "SWE", label: "Svenska" },
  { code: "AZE", label: "Azərbaycan dili" },
  { code: "ES", label: "Español" },
] as const;

export type Language = (typeof languages)[number]["code"];

const translations = {
  RU: {
    settings: "Настройки",
    language: "Язык",
    close: "Закрыть",
    main: "Главная",
    mainNavigation: "Основная навигация",
    projects: "Проекты",
    portfolio: "Портфолио",
    about: "О нас",
    closeNavigation: "Закрыть навигацию",
    settingButton: "Открыть настройки",
    mapButton: "Открыть навигацию",
    author: "Автор",
    model3D: "3D-модель",
    documents: "О проекте",
    homeTitle: "Главная",
    homeText: "Добро пожаловать в пространство архитектуры.",
    aboutTitle: "Проект Mirza Glitch",
    aboutVersion: "Версия ARCH v1.0",
    aboutGreeting: "Как дела!",
    aboutText: "Первая версия! Это первый выпуск сайта Architect. Собрать всё воедино было непросто, но мой мозг наконец заработал на полную (особенно после месяца разработки). По сути, это проект об архитектурной фирме. Я не совсем знаю, как выглядят такие фирмы, но постарался создать подходящую атмосферу. Вот что получилось! Проект полностью создан на Next.js, TypeScript и React. Я также использовал Figma для прототипа, который в чём-то (а может, и во многом) похож на итоговый результат, и Blender. Интерфейс и элементы, связанные с Blender, оказались самыми простыми; всё остальное было настоящим адским приключением! Ладно, не буду больше утомлять вас своими жалобами — приятного тестирования! С наилучшими пожеланиями, Mirza Glich! С Рождеством!",
  },
  EN: {
    settings: "Settings",
    language: "Language",
    close: "Close",
    main: "Main",
    mainNavigation: "Main navigation",
    projects: "Projects",
    portfolio: "Portfolio",
    about: "About us",
    closeNavigation: "Close navigation",
    settingButton: "Open settings",
    mapButton: "Open navigation",
    author: "Author",
    model3D: "3D model",
    documents: "About the project",
    homeTitle: "Home",
    homeText: "Welcome to the architecture workspace.",
    aboutTitle: "Project by Mirza Glitch",
    aboutVersion: "Version ARCH v1.0",
    aboutGreeting: "Wuzzup!",
    aboutText: "Version one! This is the first version of the Architect website. It was quite a challenge to put it all together, but my brain really kicked into high gear (especially after a month of development). Essentially, it’s a project centered around an architectural firm. I don’t actually know what such firms look like, but I tried to create something that would fit the vibe. So, here’s what we’ve got! The project is built entirely using Next.js, TypeScript, and React. I also used Figma to create a prototype—which, in some ways (or perhaps quite closely), resembles the final result—along with Blender. The UI and the Blender-related elements were the easiest parts to develop; the rest was a wild, hellish ride! Anyway, I won’t bore you any further with my grumbling—happy testing! Best regards, Mirza Glich! Merry Christmas!",
  },
  SWE: {
    settings: "Inställningar",
    language: "Språk",
    close: "Stäng",
    main: "Hem",
    mainNavigation: "Huvudnavigering",
    projects: "Projekt",
    portfolio: "Portfolio",
    about: "Om oss",
    closeNavigation: "Stäng navigeringen",
    settingButton: "Öppna inställningar",
    mapButton: "Öppna navigeringen",
    author: "Författare",
    model3D: "3D-modell",
    documents: "Om projektet",
    homeTitle: "Hem",
    homeText: "Välkommen till arkitekturens arbetsyta.",
    aboutTitle: "Projekt av Mirza Glitch",
    aboutVersion: "Version ARCH v1.0",
    aboutGreeting: "Tjena!",
    aboutText: "Version ett! Det här är den första versionen av Architect-webbplatsen. Det var en rejäl utmaning att få ihop allt, men hjärnan kom verkligen igång (särskilt efter en månads utveckling). I grunden handlar projektet om en arkitektbyrå. Jag vet egentligen inte hur sådana byråer ser ut, men jag försökte skapa rätt känsla. Så här blev det! Projektet är helt byggt med Next.js, TypeScript och React. Jag använde också Figma för att skapa en prototyp som på vissa sätt (kanske till och med ganska mycket) liknar slutresultatet, samt Blender. Gränssnittet och Blender-delarna var enklast att utveckla; resten var en vild och rätt helvetisk resa! Nåväl, jag ska inte tråka ut dig mer med mitt gnäll — hoppas du får en trevlig testning! Varma hälsningar, Mirza Glich! God jul!",
  },
  AZE: {
    settings: "Parametrlər",
    language: "Dil",
    close: "Bağla",
    main: "Ana səhifə",
    mainNavigation: "Əsas naviqasiya",
    projects: "Layihələr",
    portfolio: "Portfolio",
    about: "Haqqımızda",
    closeNavigation: "Naviqasiyanı bağla",
    settingButton: "Parametrləri aç",
    mapButton: "Naviqasiyanı aç",
    author: "Müəllif",
    model3D: "3D model",
    documents: "Layihə haqqında",
    homeTitle: "Ana səhifə",
    homeText: "Memarlıq iş məkanına xoş gəlmisiniz.",
    aboutTitle: "Mirza Glitch tərəfindən layihə",
    aboutVersion: "ARCH versiyası v1.0",
    aboutGreeting: "Salam!",
    aboutText: "Birinci versiya! Bu, Architect veb-saytının ilk versiyasıdır. Hər şeyi bir araya gətirmək xeyli çətin oldu, amma beynim nəhayət tam gücü ilə işləməyə başladı (xüsusilə bir aylıq inkişafdan sonra). Əslində, bu layihə memarlıq şirkəti haqqındadır. Belə şirkətlərin necə göründüyünü dəqiq bilmirəm, amma uyğun ab-hava yaratmağa çalışdım. Bax, ortaya bu çıxdı! Layihə tamamilə Next.js, TypeScript və React ilə hazırlanıb. Həmçinin yekun nəticəyə müəyyən qədər (bəlkə də xeyli) bənzəyən prototip yaratmaq üçün Figma və Blender-dən istifadə etdim. İnterfeys və Blender ilə bağlı hissələr hazırlaması ən asan olanlar idi; qalanı isə çılğın və əməlli-başlı məşəqqətli bir macəra oldu! Nə isə, gileylərimlə səni daha çox yormayım — xoş testlər! Hörmətlə, Mirza Glich! Milad bayramınız mübarək!",
  },
  ES: {
    settings: "Configuración",
    language: "Idioma",
    close: "Cerrar",
    main: "Inicio",
    mainNavigation: "Navegación principal",
    projects: "Proyectos",
    portfolio: "Portafolio",
    about: "Sobre nosotros",
    closeNavigation: "Cerrar navegación",
    settingButton: "Abrir configuración",
    mapButton: "Abrir navegación",
    author: "Autor",
    model3D: "Modelo 3D",
    documents: "Sobre el proyecto",
    homeTitle: "Inicio",
    homeText: "Te damos la bienvenida al espacio de arquitectura.",
    aboutTitle: "Proyecto de Mirza Glitch",
    aboutVersion: "Versión ARCH v1.0",
    aboutGreeting: "¿Qué tal!",
    aboutText: "¡Primera versión! Esta es la primera versión del sitio web Architect. Reunirlo todo fue todo un reto, pero mi cerebro por fin se puso a toda marcha (sobre todo después de un mes de desarrollo). En esencia, es un proyecto centrado en un estudio de arquitectura. No sé exactamente cómo son estos estudios, pero intenté crear una atmósfera que encajara. ¡Y esto es lo que tenemos! El proyecto está creado íntegramente con Next.js, TypeScript y React. También usé Figma para crear un prototipo que, en algunos aspectos (o quizá en muchos), se parece al resultado final, además de Blender. La interfaz y los elementos relacionados con Blender fueron las partes más fáciles; lo demás fue una aventura intensa y bastante infernal. En fin, no te aburro más con mis quejas: ¡que disfrutes probándolo! Un cordial saludo, Mirza Glich. ¡Feliz Navidad!",
  },
};

const htmlLanguages: Record<Language, string> = {
  RU: "ru",
  EN: "en",
  SWE: "sv",
  AZE: "az",
  ES: "es",
};

const languageEvent = "architect-language-change";

function subscribeToLanguage(onChange: () => void) {
  if (typeof window === "undefined") return () => {};

  window.addEventListener(languageEvent, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(languageEvent, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function getStoredLanguage(): string {
  if (typeof window === "undefined") return "EN";

  return localStorage.getItem("architect-language") ?? "EN";
}

function getServerLanguage(): string {
  return "EN";
}

const LanguageContext = createContext<{
  language: Language;
  setLanguage: (language: Language) => void;
  t: typeof translations.EN;
} | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const savedLanguage: string = useSyncExternalStore<string>(
    subscribeToLanguage,
    getStoredLanguage,
    getServerLanguage,
  );
  const language: Language =
    languages.find(({ code }) => code === savedLanguage)?.code ?? "EN";

  useEffect(() => {
    document.documentElement.lang = htmlLanguages[language];
  }, [language]);

  const setLanguage = (nextLanguage: Language) => {
    if (typeof window === "undefined") return;

    localStorage.setItem("architect-language", nextLanguage);
    window.dispatchEvent(new Event(languageEvent));
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t: translations[language] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used inside LanguageProvider");
  return context;
}