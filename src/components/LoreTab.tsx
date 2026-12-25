import React, { useState, useEffect } from "react";
import { LoreArticle, Proverb } from "../types";
import {
  RefreshCw,
  ChevronRight,
  X,
  Link2,
  Check,
  MapPin,
  Users,
  BookOpen,
  Sprout,
} from "lucide-react";

interface LoreTabProps {
  articles: LoreArticle[];
  proverbs: Proverb[];
}

export const LoreTab: React.FC<LoreTabProps> = ({ articles, proverbs }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [activeArticle, setActiveArticle] = useState<LoreArticle | null>(() => {
    if (typeof window === "undefined") return null;
    const match = window.location.hash.match(/^#lore\/(.+)$/);
    if (!match) return null;
    return articles.find((a) => a.id === match[1]) || null;
  });
  const [proverbIndex, setProverbIndex] = useState<number>(0);
  const [proverbTheme, setProverbTheme] = useState<string>("all");
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [copiedLink, setCopiedLink] = useState(false);

  const openArticle = (article: LoreArticle) => {
    setActiveArticle(article);
    setCopiedLink(false);
    if (typeof window !== "undefined") {
      window.history.pushState(null, "", `#lore/${article.id}`);
    }
  };

  const closeArticle = () => {
    setActiveArticle(null);
    setCopiedLink(false);
    if (typeof window !== "undefined" && window.location.hash.startsWith("#lore/")) {
      window.history.pushState(null, "", "#lore");
    }
  };

  const handleCopyArticleLink = async (articleId: string) => {
    if (typeof window === "undefined") return;
    const url = `${window.location.origin}${window.location.pathname}#lore/${articleId}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      setCopiedLink(false);
    }
  };

  useEffect(() => {
    const syncArticleFromHash = () => {
      const match = window.location.hash.match(/^#lore\/(.+)$/);
      if (match) {
        const found = articles.find((a) => a.id === match[1]) || null;
        setActiveArticle(found);
      } else if (window.location.hash === "#lore") {
        setActiveArticle(null);
      }
    };
    window.addEventListener("hashchange", syncArticleFromHash);
    return () => window.removeEventListener("hashchange", syncArticleFromHash);
  }, [articles]);

  useEffect(() => {
    if (!activeArticle) return;
    const prevTitle = document.title;
    document.title = `${activeArticle.title} | SUT Africa`;
    const descEl = document.querySelector('meta[name="description"]');
    const prevDesc = descEl?.getAttribute("content") || "";
    if (descEl) descEl.setAttribute("content", activeArticle.summary);

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeArticle();
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.title = prevTitle;
      if (descEl && prevDesc) descEl.setAttribute("content", prevDesc);
    };
  }, [activeArticle]);

  const filteredProverbs =
    proverbTheme === "all"
      ? proverbs
      : proverbs.filter((p) => p.theme === proverbTheme);

  const currentProverb =
    filteredProverbs[proverbIndex % filteredProverbs.length] || proverbs[0];

  const handleNextProverb = () => {
    setProverbIndex((prev) => (prev + 1) % filteredProverbs.length);
  };

  const filteredArticles =
    selectedCategory === "all"
      ? articles
      : articles.filter((a) => a.category === selectedCategory);

  const isPortraitArticle = (id: string) => id === "lore-8";

  return (
    <div className="space-y-16 pb-12">
      {/* 1. HEADER & PROVERB EXPLORER */}
      <section className="bg-[#1A120B] text-white rounded-3xl p-8 sm:p-12 border border-[#5C3A21] shadow-xl space-y-10">
        <div className="max-w-3xl space-y-4">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FFB74D]">
            Ancestral Wisdom Library
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight text-balance">
            Wisdom Offerings &amp; Lore
          </h1>
          <p className="text-base sm:text-lg text-[#FAF6F0]/85 leading-relaxed">
            Real African sacred places, local-language teachings, elder stewardship traditions, and proverbs from across the continent—honoring every distinct lineage.
          </p>
        </div>

        <div className="bg-[#241810] rounded-2xl p-6 sm:p-8 border border-[#5C3A21] space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#5C3A21]/70">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#D4A373]">
              <span className="text-white font-serif text-base font-bold">
                African Proverbs
              </span>
              <span aria-hidden="true">·</span>
              <span>{currentProverb.theme}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                {(proverbIndex % filteredProverbs.length) + 1} / {filteredProverbs.length}
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <select
                aria-label="Filter proverbs by theme"
                value={proverbTheme}
                onChange={(e) => {
                  setProverbTheme(e.target.value);
                  setProverbIndex(0);
                }}
                className="px-3 py-2 rounded-lg bg-[#1A120B] border border-[#5C3A21] text-xs font-medium text-[#FAF6F0] focus:outline-none focus:border-[#FFB74D]"
              >
                <option value="all">All Themes ({proverbs.length})</option>
                <option value="Unity">Unity</option>
                <option value="Nature & Earth">Nature &amp; Earth</option>
                <option value="Wisdom">Wisdom</option>
                <option value="Community">Community</option>
                <option value="Patience & Courage">Patience &amp; Courage</option>
              </select>

              <button
                type="button"
                onClick={handleNextProverb}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#E65100] hover:bg-[#BF360C] text-white text-xs font-semibold transition-colors whitespace-nowrap"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Next Proverb</span>
              </button>
            </div>
          </div>

          <div className="text-center py-4 sm:px-6 space-y-4">
            <p className="font-wisdom text-2xl sm:text-3xl text-white italic leading-snug text-balance">
              “{currentProverb.quote}”
            </p>
            <div className="text-xs font-semibold text-[#FFB74D]">
              <span>{currentProverb.tribe}</span>
              <span aria-hidden="true" className="mx-2 text-[#D4A373]">·</span>
              <span className="text-[#FAF6F0]/85">{currentProverb.country}</span>
            </div>
            <p className="text-sm sm:text-base text-[#FAF6F0]/85 max-w-2xl mx-auto leading-relaxed">
              {currentProverb.meaning}
            </p>
            {currentProverb.pronunciationHint && (
              <p className="text-xs text-[#D4A373] italic">
                {currentProverb.pronunciationHint}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* 2. SACRED COSMOLOGY & GEOGRAPHIC LORE */}
      <section className="space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-[#D4A373]/40">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8C5319]">
              Readings &amp; Living Geography ({articles.length})
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1A120B] tracking-tight">
              Sacred Cosmology &amp; Geographic Lore
            </h2>
            <p className="text-sm sm:text-[15px] text-[#5C4033] leading-relaxed">
              Each reading shares the real place, stewarding peoples, local-language concepts, living practice, and ecological care behind Africa’s sacred landscapes.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { id: "all", label: "All" },
              { id: "Sacred Geography", label: "Mountains & Waters" },
              { id: "Sacred Sites & Heritage", label: "Sacred Sites" },
              { id: "Sacred Flora & Fauna", label: "Trees & Ecology" },
              { id: "Cosmology", label: "Rivers" },
              { id: "Mythology", label: "Ubuntu" },
            ].map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                  selectedCategory === cat.id
                    ? "bg-[#1A120B] text-white"
                    : "bg-[#FAF6F0] text-[#5C4033] hover:bg-white border border-[#D4A373]/50"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {filteredArticles.map((article) => (
            <article
              key={article.id}
              onClick={() => openArticle(article)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  openArticle(article);
                }
              }}
              className="bg-white rounded-2xl overflow-hidden border border-[#D4A373]/50 hover:border-[#8C5319] transition-colors cursor-pointer group flex flex-col justify-between shadow-sm"
            >
              <div>
                <div className="relative h-60 overflow-hidden bg-gradient-to-br from-[#3E2315] via-[#2A1810] to-[#1A120B]">
                  {!failedImages[article.id] && (
                    <img
                      src={article.image}
                      alt={article.title}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      decoding="async"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [article.id]: true }))
                      }
                      className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ${
                        isPortraitArticle(article.id) ? "object-top" : "object-center"
                      }`}
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A120B]/90 via-[#1A120B]/35 to-transparent" />
                  <div className="absolute bottom-4 left-6 right-6 space-y-1.5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FFB74D]">
                      {article.category} · {article.region}
                    </p>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-white leading-tight">
                      {article.title}
                    </h3>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <div className="space-y-1.5 text-xs text-[#5C4033]">
                    <p className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#8C5319] shrink-0" />
                      <span className="font-medium text-[#1A120B]">{article.location}</span>
                    </p>
                    <p className="flex items-start gap-1.5">
                      <Users className="w-3.5 h-3.5 text-[#8C5319] shrink-0 mt-0.5" />
                      <span>
                        {article.peoples.slice(0, 5).join(", ")}
                        {article.peoples.length > 5 ? ` +${article.peoples.length - 5} more` : ""}
                      </span>
                    </p>
                  </div>

                  <p className="text-sm text-[#3E2B22] leading-relaxed">
                    {article.summary}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-4 border-t border-[#D4A373]/30 flex items-center justify-between text-xs font-semibold text-[#8C5319]">
                <span>
                  {article.readTime} · {article.sacredTerms.length} local terms
                </span>
                <span className="inline-flex items-center gap-1 text-[#BF360C] group-hover:text-[#E65100]">
                  <span>Read Full Lore</span>
                  <ChevronRight className="w-4 h-4" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3. ENRICHED ARTICLE READER MODAL */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn"
          onClick={closeArticle}
        >
          <div
            className="bg-[#FAF6F0] rounded-3xl max-w-3xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-[#D4A373] relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-64 sm:h-72 bg-gradient-to-br from-[#3E2315] via-[#2A1810] to-[#1A120B]">
              {!failedImages[activeArticle.id] && (
                <img
                  src={activeArticle.image}
                  alt={activeArticle.title}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedImages((prev) => ({ ...prev, [activeArticle.id]: true }))
                  }
                  className={`w-full h-full object-cover ${
                    isPortraitArticle(activeArticle.id) ? "object-top" : "object-center"
                  }`}
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A120B] via-[#1A120B]/45 to-transparent" />
              <button
                type="button"
                onClick={closeArticle}
                aria-label="Close story"
                className="absolute top-4 right-4 p-2 rounded-full bg-[#1A120B]/80 hover:bg-[#E65100] text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-6 left-6 right-6 space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FFB74D]">
                  {activeArticle.category} · {activeArticle.region}
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white leading-tight text-balance">
                  {activeArticle.title}
                </h2>
              </div>
            </div>

            <div className="p-6 sm:p-10 space-y-7">
              <p className="font-wisdom text-lg text-[#5C4033] italic leading-relaxed">
                {activeArticle.subtitle}
              </p>

              {/* Place & Stewarding Peoples */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 px-5 rounded-2xl bg-white border border-[#D4A373]/45 text-sm">
                <div className="space-y-1">
                  <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#8C5319]">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Location</span>
                  </p>
                  <p className="font-medium text-[#1A120B]">{activeArticle.location}</p>
                </div>
                <div className="space-y-1">
                  <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#8C5319]">
                    <Users className="w-3.5 h-3.5" />
                    <span>Stewarding Peoples</span>
                  </p>
                  <p className="text-[#3E2B22]">{activeArticle.peoples.join(", ")}</p>
                </div>
              </div>

              {/* Story Narrative */}
              <div className="space-y-4 text-[15px] sm:text-base text-[#2C221E] leading-[1.78]">
                {activeArticle.fullText.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>

              {/* Living Vocabulary / Sacred Terms */}
              <div className="space-y-3 pt-2">
                <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#8C5319]">
                  <BookOpen className="w-4 h-4 shrink-0" />
                  <span>Living Vocabulary &amp; Sacred Terms</span>
                </h3>
                <dl className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {activeArticle.sacredTerms.map((item) => (
                    <div
                      key={item.term}
                      className="rounded-xl bg-white border border-[#D4A373]/45 p-4 space-y-1"
                    >
                      <dt className="font-serif text-base font-bold text-[#1A120B]">
                        {item.term}
                      </dt>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#BF360C]">
                        {item.language}
                      </p>
                      <dd className="text-xs text-[#5C4033] leading-relaxed pt-1">
                        {item.meaning}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Living Practice & Stewardship Today */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-[#1A120B] text-white p-5 space-y-2">
                  <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-[#FFB74D]">
                    Living Cultural Practice
                  </h3>
                  <p className="text-sm text-[#FAF6F0]/90 leading-relaxed">
                    {activeArticle.livingPractice}
                  </p>
                </div>
                <div className="rounded-2xl bg-white border border-[#D4A373]/50 p-5 space-y-2">
                  <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.15em] text-[#2E7D32]">
                    <Sprout className="w-4 h-4 shrink-0" />
                    <span>Stewardship Today</span>
                  </h3>
                  <p className="text-sm text-[#3E2B22] leading-relaxed">
                    {activeArticle.stewardshipNote}
                  </p>
                </div>
              </div>

              {/* Related Proverb */}
              <blockquote className="rounded-2xl bg-[#241810] text-white p-6 text-center space-y-2">
                <p className="font-wisdom text-lg sm:text-xl italic leading-snug">
                  “{activeArticle.relatedProverb.quote}”
                </p>
                <footer className="text-xs font-semibold text-[#FFB74D]">
                  {activeArticle.relatedProverb.source}
                </footer>
              </blockquote>

              <div className="pt-4 border-t border-[#D4A373]/40 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs font-medium text-[#8C5319]">
                  SUT Africa · Sacred Cosmology &amp; Geographic Lore
                </span>
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleCopyArticleLink(activeArticle.id)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white hover:bg-[#FAF6F0] border border-[#D4A373]/60 text-[#3E2B22] text-xs font-semibold transition-colors"
                  >
                    {copiedLink ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#2E7D32]" />
                        <span>Link Copied</span>
                      </>
                    ) : (
                      <>
                        <Link2 className="w-3.5 h-3.5 text-[#8C5319]" />
                        <span>Copy Link</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={closeArticle}
                    className="px-5 py-2 rounded-lg bg-[#1A120B] hover:bg-[#3E2315] text-white text-xs font-semibold transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
