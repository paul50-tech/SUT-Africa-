import React, { useState, useEffect } from "react";
import { Proverb, TabType } from "../types";
import {
  ChevronRight,
  ChevronLeft,
  Globe2,
  TreePine,
  Users,
  Flame,
  ArrowRight,
  Eye,
  Target,
  Calendar,
  RefreshCw,
  X,
  Sprout,
  Wind,
  Droplets,
  HeartHandshake,
} from "lucide-react";

interface HomeTabProps {
  setActiveTab: (tab: TabType) => void;
  proverbs: Proverb[];
}

interface HeroSlide {
  id: number;
  title: string;
  subtitle: string;
  image: string;
  positionClass: string;
}

interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  image: string;
  positionClass: string;
}

const COUNCIL_CIRCLE_PHOTO: GalleryItem = {
  id: "council-circle",
  title: "Council Circle Around the Fire",
  caption:
    "Elders, youth, and community members gathered outdoors around the shared hearth with traditional stringed music.",
  image: "/assets/aistudio/1000955295_0d2d4aa9.jpg",
  positionClass: "object-center",
};

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 1,
    title: "The Spirit of Ubuntu",
    subtitle: "Sisterhood & Shared Joy",
    image: "/assets/aistudio/1001129401_6c424f99.jpg",
    positionClass: "object-top",
  },
  {
    id: 2,
    title: "Carrying Heritage Forward",
    subtitle: "The Rising Generation",
    image: "/assets/aistudio/1001201012_d8c26039.png",
    positionClass: "object-center",
  },
  {
    id: 3,
    title: "Many Lineages, Shared Light",
    subtitle: "Unity in Diversity",
    image: "/assets/aistudio/1001082619_734219e5.jpg",
    positionClass: "object-top",
  },
];

const COMMUNITY_GALLERY: GalleryItem[] = [
  {
    id: "gal-musician",
    title: "Keeper of Song",
    caption:
      "Traditional stringed music carried forward in handmade regalia—honoring Africa’s living oral and musical heritage.",
    image: "/assets/aistudio/1000955403_8f5d2342.jpg",
    positionClass: "object-top",
  },
  {
    id: "gal-meal",
    title: "The Shared Bowl",
    caption:
      "Ubuntu practiced in everyday life—women and children gathering around one meal as one extended family.",
    image: "/assets/aistudio/1001200981_4f6582c3.jpg",
    positionClass: "object-center",
  },
  {
    id: "gal-blessing",
    title: "Hands of Unity",
    caption:
      "Many hands lifted together in fellowship and blessing—reflecting shared responsibility and mutual care.",
    image: "/assets/aistudio/1001201003_af04097e.jpg",
    positionClass: "object-center",
  },
];

export const HomeTab: React.FC<HomeTabProps> = ({ setActiveTab, proverbs }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [activePillar, setActivePillar] = useState<number>(0);
  const [proverbIndex, setProverbIndex] = useState<number>(0);
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) return;
    }
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!lightboxItem) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxItem(null);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightboxItem]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  const prevSlide = () =>
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const featuredProverb = proverbs[proverbIndex % proverbs.length];

  const pillars = [
    {
      title: "Unity in Diversity",
      subtitle: "Many drums, one song",
      icon: <Users className="w-5 h-5" />,
      content:
        "We do not come together to become the same. Each tribe carries its own language, rhythm, and ancestral gift—and our differences are the very reason we gather around the circle.",
    },
    {
      title: "Healing & Stewardship",
      subtitle: "Land, air, water & fire",
      icon: <TreePine className="w-5 h-5" />,
      content:
        "Healing begins when we mend our bond with the soil, the morning wind, the rivers, and the hearth. We hold Mother Earth in trust for children yet unborn.",
    },
    {
      title: "Living Libraries",
      subtitle: "Elders & youth together",
      icon: <Flame className="w-5 h-5" />,
      content:
        "When an elder passes in Africa, a library is lost. Upholding the voices of elders helps the rising generation stand rooted—whole in mind, body, spirit, and heart.",
    },
    {
      title: "Kinship Across Borders",
      subtitle: "Shared Ubuntu heritage",
      icon: <Globe2 className="w-5 h-5" />,
      content:
        "Long before colonial borders divided Africa into 54 nations, our peoples traded, intermarried, and forged treaties of kinship. We mend old divisions while honoring every distinct lineage.",
    },
  ];

  const livingPrinciples = [
    {
      number: "01",
      title: "Many Roads to the Creator",
      proverb: "The rain falls on every homestead without asking its name.",
      description:
        "No preaching, no proselytizing, and no partisan politics. We welcome people of every faith and ancestral tradition, trusting that the Creator is not in competition with Himself.",
    },
    {
      number: "02",
      title: "No Guests, Only Kin in the Circle",
      proverb: "Everyone brings a stick of firewood to the evening hearth.",
      description:
        "Rooted in the spirit of harambee and the shared compound, there are no spectators here. Every person participates freely from the heart—sharing wisdom, labor, song, and care.",
    },
    {
      number: "03",
      title: "A Living Way, Not Merely Words",
      proverb: "Ubuntu is heard less in speeches and seen more at the shared bowl.",
      description:
        "Ubuntu, Utu, Botho, and Hunhu live in daily conduct—how we greet a stranger, listen with patience, forgive old hurts, and treat every living creature with dignity.",
    },
    {
      number: "04",
      title: "Elders & Youth Walking Together",
      proverb: "The young run fast, yet the elders know the bends in the path.",
      description:
        "Elders hold calm counsel so young people grow strong mentally, physically, spiritually, and emotionally—carrying their ancestral identity forward with pride.",
    },
  ];

  const sevenPrejudices = [
    {
      num: "01",
      name: "Age",
      detail: "Youth and elders teach each other; neither tender shoot nor deep root stands alone.",
    },
    {
      num: "02",
      name: "Economics",
      detail: "Before the earth and the ancestors, wealth and status confer no higher seat.",
    },
    {
      num: "03",
      name: "Education",
      detail: "Classroom learning and ancestral wisdom stand as equals around the council tree.",
    },
    {
      num: "04",
      name: "Gender",
      detail: "Women and men, mothers and fathers, hold complementary pillars of the homestead.",
    },
    {
      num: "05",
      name: "Politics",
      detail: "Partisan quarrels remain outside the compound so every neighbor sits in peace.",
    },
    {
      num: "06",
      name: "Race & Lineage",
      detail: "Our varied skins, tongues, and customs are distinct threads making the cloth whole.",
    },
    {
      num: "07",
      name: "Religion",
      detail: "Every sincere prayer rises to the same sky; no road is forced upon another.",
    },
  ];

  const healingElements = [
    {
      title: "The Land",
      subtitle: "Soil, roots & sacred groves",
      icon: <Sprout className="w-5 h-5" />,
      text: "Returning our hands to the soil restores forgotten belonging. Caring for sacred groves, native seeds, and ancestral grounds heals both community and earth.",
    },
    {
      title: "The Air",
      subtitle: "Breath, song & open speech",
      icon: <Wind className="w-5 h-5" />,
      text: "Every tribe breathes the same morning wind. Healing moves through honest listening, forgiveness spoken aloud, drums, lullabies, and prayers carried across the hills.",
    },
    {
      title: "The Water",
      subtitle: "Rivers, springs & shared rain",
      icon: <Droplets className="w-5 h-5" />,
      text: "A river passes through many nations without belonging to only one. Protecting springs and watersheds heals the living bond between highlands and valleys.",
    },
    {
      title: "The Fire",
      subtitle: "Hearth, counsel & renewal",
      icon: <Flame className="w-5 h-5" />,
      text: "Around the shared fire, harsh words soften and stories knit generations back together—rekindling warmth, courage, and peace in the human spirit.",
    },
  ];

  return (
    <div className="space-y-20 pb-12">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[78vh] flex items-center justify-center overflow-hidden rounded-3xl bg-[#1A120B] text-white shadow-xl border border-[#5C3A21]">
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              idx === currentSlide
                ? "opacity-100 scale-105 transition-transform duration-[12000ms]"
                : "opacity-0 scale-100 pointer-events-none"
            }`}
          >
            <img
              src={slide.image}
              alt={slide.title}
              referrerPolicy="no-referrer"
              loading={idx === 0 ? "eager" : "lazy"}
              decoding={idx === 0 ? "sync" : "async"}
              fetchPriority={idx === 0 ? "high" : "low"}
              className={`w-full h-full object-cover ${slide.positionClass}`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A120B] via-[#1A120B]/65 to-black/55" />
          </div>
        ))}

        <div className="relative z-20 max-w-4xl mx-auto px-5 sm:px-8 text-center py-20 space-y-8">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#FFB74D]">
            Spiritual Unity of the Tribes · Africa
          </p>

          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-[1.12] text-balance">
            Unity in Diversity to{" "}
            <span className="text-[#FFB74D]">Heal &amp; Steward Mother Earth</span>
          </h1>

          <div className="max-w-3xl mx-auto p-6 sm:p-8 rounded-2xl bg-[#1A120B]/80 backdrop-blur-md border border-[#D4A373]/35">
            <p className="font-wisdom text-base sm:text-xl text-[#FAF6F0] italic leading-relaxed">
              “We are diverse tribes carrying distinct tongues, drums, and ancestral lineages. We gather not to erase our differences, but because our diversity is why we unite—walking side by side in{" "}
              <span className="text-[#FFB74D] not-italic font-semibold">Ubuntu</span> to heal our communities and steward the land, the air, the waters, and all life upon Mother Earth.”
            </p>
            <p className="mt-4 text-xs uppercase tracking-[0.18em] text-[#D4A373] font-semibold">
              SUT Africa Declaration
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <button
              type="button"
              onClick={() => scrollToSection("about-sut-africa")}
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#E65100] hover:bg-[#BF360C] text-white font-semibold text-sm sm:text-base transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <span>About SUT Africa</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveTab("lore");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#2A1810]/90 hover:bg-[#3E2315] border border-[#D4A373]/60 text-[#FAF6F0] font-semibold text-sm sm:text-base transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <span>Explore Wisdom &amp; Lore</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Slide controls */}
          <div className="pt-4 space-y-2">
            <div className="flex items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={prevSlide}
                className="p-1.5 rounded-full bg-black/50 hover:bg-black/80 text-[#FFB74D] border border-[#5C3A21] transition-colors"
                aria-label="Previous slide"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              {HERO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setCurrentSlide(idx)}
                  className={`transition-all duration-300 rounded-full h-1.5 ${
                    idx === currentSlide ? "w-10 bg-[#FFB74D]" : "w-2 bg-[#5C3A21] hover:bg-[#8C5319]"
                  }`}
                  aria-label={`View slide ${idx + 1}: ${slide.title}`}
                />
              ))}
              <button
                type="button"
                onClick={nextSlide}
                className="p-1.5 rounded-full bg-black/50 hover:bg-black/80 text-[#FFB74D] border border-[#5C3A21] transition-colors"
                aria-label="Next slide"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-[#D4A373]">
              <span className="text-white font-medium">{HERO_SLIDES[currentSlide].title}</span>
              <span aria-hidden="true"> · </span>
              <span>{HERO_SLIDES[currentSlide].subtitle}</span>
            </p>
          </div>
        </div>
      </section>

      {/* 2. ABOUT SUT AFRICA: VISION, MISSION & VALUES */}
      <section id="about-sut-africa" className="w-full scroll-mt-24">
        <div className="rounded-3xl bg-[#FAF6F0] border border-[#D4A373]/60 shadow-lg p-7 sm:p-12 lg:p-14 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5 space-y-5">
              <div className="flex items-center gap-4">
                <img
                  src="/assets/aistudio/IMG-20261118-WA0003_0c8b4770.jpg"
                  alt="Official Spiritual Unity of the Tribes Africa emblem"
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover bg-[#FAF6F0] border border-[#D4A373]/60 shadow-sm shrink-0"
                />
                <div className="space-y-1">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8C5319]">
                    About SUT Africa
                  </p>
                  <p className="text-xs font-medium text-[#5C4033]">
                    Spiritual Unity of the Tribes · Africa
                  </p>
                </div>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1A120B] tracking-tight leading-tight text-balance">
                Rooted in Ubuntu, Honoring Every Lineage
              </h2>
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#5C4033]">
                <span>54 Nations</span>
                <span aria-hidden="true" className="text-[#D4A373]">·</span>
                <span>Unity in Diversity</span>
                <span aria-hidden="true" className="text-[#D4A373]">·</span>
                <span>Ancestral Healing</span>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5 text-[15px] sm:text-base text-[#3E2B22] leading-[1.7] max-w-[68ch]">
              <p>
                <strong className="font-semibold text-[#1A120B]">Spiritual Unity of the Tribes (SUT) Africa</strong> is a grassroots spiritual and cultural movement bringing together elders, healers, storytellers, land stewards, and youth across Africa’s diverse nations. Many rivers flow into the same lake without losing their name—our distinct tongues, songs, and traditions are the very reason we gather.
              </p>
              <p>
                Standing in kinship with the global <em>Spiritual Unity of the Tribes</em> tradition, SUT Africa translates timeless indigenous principles into an African ancestral path—grounded in healing, reverence for the living earth, and <strong className="font-semibold text-[#1A120B]">Ubuntu</strong> (<em>Utu, Botho, Hunhu</em>): <em>“I am because we are.”</em>
              </p>
            </div>
          </div>

          {/* Authentic community group photo */}
          <figure className="overflow-hidden rounded-2xl border border-[#D4A373]/50 bg-[#1A120B]">
            <div className="aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden">
              <img
                src="/assets/aistudio/1000955299_b425e5f1.jpg"
                alt="SUT Africa community members smiling together outdoors"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-[50%_72%]"
              />
            </div>
            <figcaption className="px-5 py-3.5 bg-[#1A120B] text-xs sm:text-sm text-[#FAF6F0]/85 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <span className="font-medium text-white">Twin Life Community Members in Fellowship</span>
              <span className="text-[#D4A373]">Walking together across cultures in the spirit of Ubuntu</span>
            </figcaption>
          </figure>

          <hr className="border-t border-[#D4A373]/40" />

          {/* Vision & Mission */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
            <div className="rounded-2xl bg-[#1A120B] text-white p-8 sm:p-10 flex flex-col justify-between space-y-8">
              <div className="space-y-5">
                <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.18em] text-[#FFB74D]">
                  <Eye className="w-4 h-4 shrink-0" />
                  <span>Our Vision</span>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white leading-snug text-balance">
                  Many Rivers, One Shared Circle
                </h3>
                <p className="text-[15px] sm:text-base text-[#FAF6F0]/90 leading-[1.75] tracking-[0.01em]">
                  We envision an Africa—and a global Indigenous family—where diverse tribes keep their unique voices while walking side by side in dignity, healing inherited wounds, leaving prejudice behind, and stewarding the land, air, and waters for future generations.
                </p>
              </div>

              <div className="pt-5 border-t border-[#5C3A21] flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#D4A373]">
                <span>Unity in Diversity</span>
                <span aria-hidden="true">·</span>
                <span>Ancestral Healing</span>
                <span aria-hidden="true">·</span>
                <span>Living Heritage</span>
              </div>
            </div>

            <div className="rounded-2xl bg-white text-[#1A120B] border border-[#D4A373]/50 p-8 sm:p-10 flex flex-col justify-between space-y-6">
              <div className="space-y-5">
                <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.18em] text-[#BF360C]">
                  <Target className="w-4 h-4 shrink-0" />
                  <span>Our Mission</span>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#1A120B] leading-snug text-balance">
                  Turning Ancestral Wisdom into Action
                </h3>
                <ul className="space-y-3.5 text-sm sm:text-[15px] text-[#3E2B22] leading-relaxed">
                  <li className="flex gap-3">
                    <span className="font-mono text-xs font-bold text-[#8C5319] pt-1 shrink-0 tabular-nums">01.</span>
                    <span>
                      <strong className="font-semibold text-[#1A120B]">Foster Inter-Tribal Fellowship</strong> — Cultivate respectful dialogue, unity, and shared understanding among diverse communities across Africa.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-mono text-xs font-bold text-[#8C5319] pt-1 shrink-0 tabular-nums">02.</span>
                    <span>
                      <strong className="font-semibold text-[#1A120B]">Honor Living Elder Wisdom</strong> — Uphold the voices of elders, healers, and oral historians so their teachings continue to guide future generations.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-mono text-xs font-bold text-[#8C5319] pt-1 shrink-0 tabular-nums">03.</span>
                    <span>
                      <strong className="font-semibold text-[#1A120B]">Preserve Sacred Ecology</strong> — Safeguard indigenous farming, sacred groves, watersheds, and traditional care for biodiversity.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-mono text-xs font-bold text-[#8C5319] pt-1 shrink-0 tabular-nums">04.</span>
                    <span>
                      <strong className="font-semibold text-[#1A120B]">Empower Youth &amp; Oral Traditions</strong> — Encourage young people to carry forward African proverbs, storytelling, languages, and cultural identity.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <hr className="border-t border-[#D4A373]/40" />

          {/* Core Values */}
          <div className="space-y-6">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8C5319]">
              Our Core Values
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="space-y-2">
                <h4 className="font-serif text-lg font-bold text-[#1A120B]">Unity in Diversity</h4>
                <p className="text-sm text-[#5C4033] leading-relaxed">
                  We celebrate our distinct tongues, songs, and customs—each drum keeps its rhythm so the circle’s song grows richer.
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-serif text-lg font-bold text-[#1A120B]">Ancestral Healing</h4>
                <p className="text-sm text-[#5C4033] leading-relaxed">
                  Mending wounds between tribes, generations, and the earth through honest council, humility, and forgiveness.
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-serif text-lg font-bold text-[#1A120B]">Elder &amp; Youth Counsel</h4>
                <p className="text-sm text-[#5C4033] leading-relaxed">
                  Protecting living libraries of wisdom while nurturing youth whole in mind, body, spirit, and heart.
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-serif text-lg font-bold text-[#1A120B]">Living Ecology</h4>
                <p className="text-sm text-[#5C4033] leading-relaxed">
                  Honoring land, air, rivers, forests, and wildlife as sacred relatives held in trust for the future.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. GUIDING PRINCIPLES OF THE AFRICAN CIRCLE */}
      <section id="guiding-principles" className="w-full scroll-mt-24 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8C5319]">
            Principles of the Circle
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1A120B] tracking-tight text-balance">
            How We Gather in Respect &amp; Diversity
          </h2>
          <p className="text-base text-[#5C4033] leading-relaxed">
            Inspired by the shared global Spiritual Unity of the Tribes tradition and shaped by African ancestral counsel—honoring every distinct tribe as equal kin.
          </p>
        </div>

        {/* Featured unobstructed community council fire circle photo */}
        <button
          type="button"
          onClick={() => setLightboxItem(COUNCIL_CIRCLE_PHOTO)}
          className="group w-full text-left overflow-hidden rounded-3xl border border-[#D4A373]/60 bg-[#1A120B] shadow-md block cursor-pointer"
        >
          <div className="aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden">
            <img
              src={COUNCIL_CIRCLE_PHOTO.image}
              alt={COUNCIL_CIRCLE_PHOTO.title}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-500"
            />
          </div>
          <div className="px-6 py-4 bg-[#1A120B] text-xs sm:text-sm text-[#FAF6F0]/85 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
            <span className="font-semibold text-white group-hover:text-[#FFB74D] transition-colors">
              {COUNCIL_CIRCLE_PHOTO.title}
            </span>
            <span className="text-[#D4A373]">
              {COUNCIL_CIRCLE_PHOTO.caption}
            </span>
          </div>
        </button>

        {/* Four Living Principles */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {livingPrinciples.map((principle) => (
            <div
              key={principle.number}
              className="rounded-2xl bg-white border border-[#D4A373]/50 p-7 sm:p-8 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <span className="font-mono text-xs font-bold text-[#8C5319] tabular-nums">
                  {principle.number}
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#1A120B] leading-snug">
                  {principle.title}
                </h3>
                <p className="font-wisdom text-sm italic text-[#BF360C]">
                  “{principle.proverb}”
                </p>
                <p className="text-sm sm:text-[15px] text-[#3E2B22] leading-relaxed">
                  {principle.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Sweeping the Compound: Leaving Behind the Seven Prejudices */}
        <div className="rounded-3xl bg-[#1A120B] text-white border border-[#5C3A21] p-7 sm:p-11 lg:p-12 space-y-8 shadow-lg">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FFB74D]">
              Sweeping the Compound
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white leading-tight text-balance">
              Leaving Behind the Seven Prejudices
            </h3>
            <p className="text-sm sm:text-[15px] text-[#FAF6F0]/85 leading-relaxed">
              Before the elders open counsel around the fire, the ground is swept clean. In unity in diversity, we actively lay down seven divisions that keep peoples apart:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {sevenPrejudices.map((item) => (
              <div
                key={item.num}
                className="rounded-2xl bg-[#241810] border border-[#5C3A21]/80 p-5 space-y-2"
              >
                <span className="font-mono text-[11px] font-bold text-[#FFB74D] tabular-nums">
                  {item.num}
                </span>
                <h4 className="font-serif text-lg font-bold text-white">
                  {item.name}
                </h4>
                <p className="text-xs sm:text-sm text-[#FAF6F0]/80 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
            <div className="rounded-2xl bg-[#2E1E14] border border-[#D4A373]/40 p-5 flex flex-col justify-center space-y-2">
              <p className="font-wisdom text-base italic text-[#FFD8B5] leading-snug">
                “When the spider webs unite, they can tie up a lion.”
              </p>
              <p className="text-xs text-[#D4A373]">
                Our diversity is our strength when every strand holds its place.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. HEALING THROUGH THE LIVING ELEMENTS */}
      <section id="healing-elements" className="w-full scroll-mt-24">
        <div className="rounded-3xl bg-[#FAF6F0] border border-[#D4A373]/60 shadow-sm p-7 sm:p-12 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-7 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#8C5319]">
                <HeartHandshake className="w-4 h-4 shrink-0" />
                <span>Healing &amp; Sacred Ecology</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1A120B] tracking-tight text-balance">
                Healing Together Through Land, Air, Water &amp; Fire
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm sm:text-[15px] text-[#5C4033] leading-relaxed">
              In African tradition, spiritual unity is not abstract—it is a living act of healing between people, ancestors, and the elements that sustain all breath and soil.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {healingElements.map((el) => (
              <div
                key={el.title}
                className="rounded-2xl bg-white border border-[#D4A373]/45 p-6 space-y-4 flex flex-col"
              >
                <div className="w-11 h-11 rounded-xl bg-[#FAF6F0] border border-[#D4A373]/50 text-[#BF360C] flex items-center justify-center shrink-0">
                  {el.icon}
                </div>
                <div className="space-y-1">
                  <h3 className="font-serif text-xl font-bold text-[#1A120B]">
                    {el.title}
                  </h3>
                  <p className="text-xs font-medium text-[#8C5319]">
                    {el.subtitle}
                  </p>
                </div>
                <p className="text-sm text-[#5C4033] leading-relaxed">
                  {el.text}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-6 border-t border-[#D4A373]/40 flex flex-col md:flex-row md:items-center justify-between gap-4 text-sm text-[#3E2B22]">
            <p className="leading-relaxed max-w-3xl">
              <strong className="font-semibold text-[#1A120B]">A Note on Respectful Protocols:</strong>{" "}
              Whenever future gatherings convene, sacred moments are honored with quiet presence and cameras put away—and participants from every region are welcomed to carry a handful of home soil or water as a living sign of unity in diversity.
            </p>
          </div>
        </div>
      </section>

      {/* 5. FOUNDATIONAL PILLARS */}
      <section id="foundational-pillars" className="w-full scroll-mt-24">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8C5319]">
            Foundational Pillars
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1A120B] tracking-tight text-balance">
            Many Tribes, Shared Ancestral Roots
          </h2>
          <p className="text-base text-[#5C4033] leading-relaxed">
            Across 54 African nations and thousands of languages, we honor every difference while walking together toward healing and stewardship of the earth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {pillars.map((pillar, idx) => {
            const isSelected = activePillar === idx;
            return (
              <div
                key={pillar.title}
                onClick={() => setActivePillar(idx)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActivePillar(idx);
                  }
                }}
                className={`cursor-pointer rounded-2xl p-7 transition-all duration-200 border flex flex-col justify-between ${
                  isSelected
                    ? "bg-[#1A120B] text-white border-[#E65100] shadow-lg"
                    : "bg-white text-[#1A120B] border-[#D4A373]/50 hover:border-[#8C5319]"
                }`}
              >
                <div className="space-y-4">
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center ${
                      isSelected ? "bg-[#E65100] text-white" : "bg-[#FAF6F0] text-[#BF360C] border border-[#D4A373]/40"
                    }`}
                  >
                    {pillar.icon}
                  </div>
                  <div className="space-y-1">
                    <span
                      className={`text-[11px] font-bold uppercase tracking-[0.16em] block tabular-nums ${
                        isSelected ? "text-[#FFB74D]" : "text-[#8C5319]"
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <h3 className="font-serif text-xl font-bold tracking-tight">{pillar.title}</h3>
                    <p
                      className={`text-xs italic font-wisdom ${
                        isSelected ? "text-[#FFD8B5]" : "text-[#8C5319]"
                      }`}
                    >
                      “{pillar.subtitle}”
                    </p>
                  </div>
                  <p
                    className={`text-sm leading-relaxed ${
                      isSelected ? "text-[#FAF6F0]/90" : "text-[#5C4033]"
                    }`}
                  >
                    {pillar.content}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveTab("lore");
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className={`mt-7 pt-4 border-t flex items-center justify-between text-xs font-bold uppercase tracking-wider w-full transition-colors ${
                    isSelected
                      ? "border-[#5C3A21] text-[#FFB74D] hover:text-white"
                      : "border-[#D4A373]/30 text-[#8C5319] hover:text-[#1A120B]"
                  }`}
                >
                  <span>Explore Wisdom</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. GLIMPSES OF COMMUNITY & CULTURE */}
      <section id="community-gallery" className="w-full scroll-mt-24 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8C5319]">
              Living Heritage
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1A120B] tracking-tight text-balance">
              Glimpses of Community &amp; Culture
            </h2>
            <p className="text-base text-[#5C4033] leading-relaxed">
              Moments of music, hospitality, and blessing that reflect the shared spirit of Ubuntu.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {COMMUNITY_GALLERY.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxItem(item)}
              className="group text-left bg-white rounded-2xl overflow-hidden border border-[#D4A373]/50 hover:border-[#8C5319] transition-colors flex flex-col shadow-sm cursor-pointer"
            >
              <div className="aspect-[4/5] w-full overflow-hidden bg-[#1A120B]">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  className={`w-full h-full object-cover ${item.positionClass} group-hover:scale-105 transition-transform duration-500`}
                />
              </div>
              <div className="p-6 space-y-1.5 flex-1">
                <h3 className="font-serif text-xl font-bold text-[#1A120B] group-hover:text-[#BF360C] transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-[#5C4033] leading-relaxed">
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 5. PROVERB OF THE MOMENT */}
      {featuredProverb && (
        <section className="w-full">
          <div className="rounded-3xl bg-[#1A120B] text-white border border-[#5C3A21] p-8 sm:p-12 shadow-lg">
            <div className="max-w-3xl mx-auto text-center space-y-5">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FFB74D]">
                Proverb of the Moment · {featuredProverb.theme}
              </p>
              <blockquote className="font-wisdom text-2xl sm:text-3xl italic text-white leading-snug text-balance">
                “{featuredProverb.quote}”
              </blockquote>
              <p className="text-xs font-semibold text-[#D4A373]">
                {featuredProverb.tribe} · {featuredProverb.country}
              </p>
              <p className="text-sm sm:text-[15px] text-[#FAF6F0]/80 leading-relaxed max-w-xl mx-auto">
                {featuredProverb.meaning}
              </p>
              <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setProverbIndex((prev) => (prev + 1) % proverbs.length)}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#2A1810] hover:bg-[#3E2315] border border-[#5C3A21] text-[#FAF6F0] text-sm font-semibold transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <RefreshCw className="w-4 h-4 text-[#FFB74D]" />
                  <span>Next Proverb</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab("lore");
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#E65100] hover:bg-[#BF360C] text-white text-sm font-semibold transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <span>Explore Full Wisdom Library</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 6. GATHERINGS NOTICE (NO ACTIVE EVENT) */}
      <section id="gatherings-notice" className="w-full scroll-mt-24">
        <div className="rounded-3xl bg-white border border-[#D4A373]/60 p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#8C5319]">
              <Calendar className="w-4 h-4 shrink-0" />
              <span>Gatherings</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1A120B] tracking-tight">
              Future Gatherings Will Be Announced Here
            </h2>
            <p className="text-sm sm:text-[15px] text-[#5C4033] leading-relaxed">
              There are no gatherings currently scheduled. When upcoming council meetings or community gatherings are confirmed, dates and details will be shared on this page.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setActiveTab("lore");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="px-6 py-3 rounded-xl bg-[#1A120B] hover:bg-[#3E2315] text-white text-sm font-semibold transition-colors inline-flex items-center justify-center gap-2 shrink-0 whitespace-nowrap"
          >
            <span>Read Wisdom &amp; Lore</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Gallery Lightbox Modal */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-fadeIn"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="bg-[#FAF6F0] rounded-3xl max-w-2xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-[#D4A373] relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close photo"
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-[#1A120B]/85 hover:bg-[#E65100] text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="bg-[#1A120B] flex items-center justify-center max-h-[70vh] overflow-hidden">
              <img
                src={lightboxItem.image}
                alt={lightboxItem.title}
                className={`w-full max-h-[70vh] object-contain ${lightboxItem.positionClass}`}
              />
            </div>
            <div className="p-6 sm:p-8 space-y-2">
              <h3 className="font-serif text-2xl font-bold text-[#1A120B]">
                {lightboxItem.title}
              </h3>
              <p className="text-sm sm:text-base text-[#5C4033] leading-relaxed">
                {lightboxItem.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
