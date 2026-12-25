import React, { useState, useEffect } from "react";
import { TabType } from "./types";
import { LORE_ARTICLES, PROVERBS } from "./data/initialData";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { HomeTab } from "./components/HomeTab";

const LoreTab = React.lazy(() =>
  import("./components/LoreTab").then((m) => ({ default: m.LoreTab }))
);

const prefetchLore = () => {
  import("./components/LoreTab");
};

const HOME_SECTION_IDS = new Set([
  "about-sut-africa",
  "guiding-principles",
  "healing-elements",
  "foundational-pillars",
  "community-gallery",
  "gatherings-notice",
  "contact",
]);

function getInitialTabFromHash(): TabType {
  if (typeof window === "undefined") return "home";
  const hash = window.location.hash;
  return hash === "#lore" || hash.startsWith("#lore/") ? "lore" : "home";
}

export default function App() {
  const [activeTab, setActiveTabState] = useState<TabType>(getInitialTabFromHash);

  const setActiveTab = (tab: TabType) => {
    setActiveTabState(tab);
    if (typeof window !== "undefined") {
      const targetHash = tab === "lore" ? "#lore" : "#home";
      if (window.location.hash !== targetHash) {
        window.history.pushState(null, "", targetHash);
      }
    }
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      const initialHash = window.location.hash.replace(/^#/, "");
      if (HOME_SECTION_IDS.has(initialHash)) {
        setTimeout(() => {
          document.getElementById(initialHash)?.scrollIntoView({ behavior: "smooth" });
        }, 120);
      }

      if ("requestIdleCallback" in window) {
        (window as any).requestIdleCallback(prefetchLore, { timeout: 2500 });
      } else {
        setTimeout(prefetchLore, 1200);
      }

      const handleHashChange = () => {
        const hash = window.location.hash.replace(/^#/, "");
        if (hash === "lore" || hash.startsWith("lore/")) {
          setActiveTabState("lore");
          if (hash === "lore") {
            window.scrollTo({ top: 0, behavior: "smooth" });
          }
        } else {
          setActiveTabState("home");
          if (HOME_SECTION_IDS.has(hash)) {
            setTimeout(() => {
              document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
            }, 60);
          } else {
            window.scrollTo({ top: 0, behavior: "smooth" });
          }
        }
      };

      window.addEventListener("hashchange", handleHashChange);
      return () => window.removeEventListener("hashchange", handleHashChange);
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const baseUrl = `${window.location.origin}${window.location.pathname}`;
    const absoluteLogo = `${window.location.origin}/assets/aistudio/IMG-20261118-WA0003_0c8b4770.jpg`;

    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute("content", content);
    };

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = baseUrl;

    let ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement("meta");
      ogUrl.setAttribute("property", "og:url");
      document.head.appendChild(ogUrl);
    }
    ogUrl.setAttribute("content", baseUrl);

    setMeta('meta[property="og:image"]', absoluteLogo);
    setMeta('meta[name="twitter:image"]', absoluteLogo);

    if (activeTab === "lore") {
      const title = "Wisdom & Lore – African Proverbs | SUT Africa";
      const desc =
        "Explore Luo, Kikuyu, Maasai, and Pan-African proverbs alongside reflections on sacred geography, ecology, and Ubuntu.";
      document.title = title;
      setMeta('meta[name="description"]', desc);
      setMeta('meta[property="og:title"]', title);
      setMeta('meta[property="og:description"]', desc);
      setMeta('meta[name="twitter:title"]', title);
      setMeta('meta[name="twitter:description"]', desc);
    } else {
      const title = "SUT Africa – Spiritual Unity of the Tribes";
      const desc =
        "SUT Africa unites diverse African tribes in Ubuntu to heal communities, honor elders, preserve proverbs, and steward Mother Earth.";
      document.title = title;
      setMeta('meta[name="description"]', desc);
      setMeta('meta[property="og:title"]', title);
      setMeta('meta[property="og:description"]', desc);
      setMeta('meta[name="twitter:title"]', title);
      setMeta('meta[name="twitter:description"]', desc);
    }
  }, [activeTab]);

  const scrollToHomeSection = (sectionId?: string) => {
    setActiveTabState("home");
    if (typeof window !== "undefined") {
      const targetHash = sectionId ? `#${sectionId}` : "#home";
      if (window.location.hash !== targetHash) {
        window.history.pushState(null, "", targetHash);
      }
    }
    if (!sectionId) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
    }, 60);
  };

  const scrollToContact = () => {
    if (typeof window !== "undefined" && window.location.hash !== "#contact") {
      window.history.pushState(null, "", "#contact");
    }
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen w-full bg-[#18120D] text-[#FAF6F0] flex flex-col font-sans selection:bg-[#E65100] selection:text-white">
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onNavigateHomeSection={scrollToHomeSection}
        onScrollToContact={scrollToContact}
      />

      <main className="flex-1 w-full bg-tribal-pattern text-[#2C221E] pt-8 sm:pt-12 pb-20">
        <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-8">
          <React.Suspense
            fallback={
              <div className="flex items-center justify-center min-h-[45vh]">
                <div className="w-10 h-10 rounded-full border-4 border-[#D4A373] border-t-[#E65100] animate-spin" />
              </div>
            }
          >
            {activeTab === "home" && (
              <HomeTab setActiveTab={setActiveTab} proverbs={PROVERBS} />
            )}

            {activeTab === "lore" && (
              <LoreTab articles={LORE_ARTICLES} proverbs={PROVERBS} />
            )}
          </React.Suspense>
        </div>
      </main>

      <Footer
        setActiveTab={setActiveTab}
        onNavigateHomeSection={scrollToHomeSection}
      />
    </div>
  );
}
