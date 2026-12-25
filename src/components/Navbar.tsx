import React, { useState } from "react";
import { TabType } from "../types";
import { Menu, X } from "lucide-react";

interface NavbarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  onNavigateHomeSection: (sectionId?: string) => void;
  onScrollToContact: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onNavigateHomeSection,
  onScrollToContact,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleOpenLore = () => {
    setActiveTab("lore");
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleHomeSection = (sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigateHomeSection(sectionId);
  };

  const handlePrefetchLore = () => {
    import("./LoreTab");
  };

  return (
    <header className="sticky top-0 z-50 bg-[#1A120B]/95 backdrop-blur-md text-[#FAF6F0] border-b border-[#5C3A21]/60">
      <div className="h-1 w-full bg-gradient-to-r from-[#D4A373] via-[#E65100] to-[#2E7D32]" />

      <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-8 h-16 sm:h-20">
          {/* Zone 1: Brand Emblem & Wordmark */}
          <button
            type="button"
            onClick={() => handleHomeSection()}
            className="flex items-center gap-3 group whitespace-nowrap shrink-0 cursor-pointer"
          >
            <img
              src="/assets/aistudio/IMG-20261118-WA0003_0c8b4770.jpg"
              alt="SUT Africa emblem"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full object-cover object-top bg-[#FAF6F0] border border-[#D4A373]/70 shrink-0"
            />
            <span className="font-serif text-lg sm:text-xl font-bold tracking-tight text-white group-hover:text-[#FFB74D] transition-colors">
              SUT Africa
            </span>
          </button>

          {/* Zone 2: Clean Single-Line Navigation Links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#D4A373]">
            <button
              type="button"
              onClick={() => handleHomeSection()}
              className={`whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 ${
                activeTab === "home"
                  ? "text-white border-[#E65100]"
                  : "border-transparent hover:text-white"
              }`}
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => handleHomeSection("about-sut-africa")}
              className="whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:text-white transition-colors"
            >
              About
            </button>
            <button
              type="button"
              onClick={() => handleHomeSection("guiding-principles")}
              className="whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:text-white transition-colors"
            >
              Principles
            </button>
            <button
              type="button"
              onClick={() => handleHomeSection("community-gallery")}
              className="whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:text-white transition-colors"
            >
              Community
            </button>
            <button
              type="button"
              onClick={handleOpenLore}
              onMouseEnter={handlePrefetchLore}
              onFocus={handlePrefetchLore}
              className={`whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 ${
                activeTab === "lore"
                  ? "text-white border-[#E65100]"
                  : "border-transparent hover:text-white"
              }`}
            >
              Wisdom &amp; Lore
            </button>
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="hidden md:flex items-center shrink-0">
            <button
              type="button"
              onClick={onScrollToContact}
              className="px-4 py-2 rounded-xl bg-[#E65100] hover:bg-[#BF360C] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              Contact
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-[#FAF6F0] hover:bg-[#3E2315] transition-colors shrink-0"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#1A120B] border-b border-[#5C3A21] px-4 pt-2 pb-5 space-y-1">
          <button
            type="button"
            onClick={() => handleHomeSection()}
            className={`block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              activeTab === "home" ? "bg-[#3E2315] text-white" : "text-[#D4A373] hover:text-white"
            }`}
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => handleHomeSection("about-sut-africa")}
            className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[#D4A373] hover:text-white transition-colors"
          >
            About
          </button>
          <button
            type="button"
            onClick={() => handleHomeSection("guiding-principles")}
            className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[#D4A373] hover:text-white transition-colors"
          >
            Principles
          </button>
          <button
            type="button"
            onClick={() => handleHomeSection("community-gallery")}
            className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[#D4A373] hover:text-white transition-colors"
          >
            Community
          </button>
          <button
            type="button"
            onClick={handleOpenLore}
            className={`block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              activeTab === "lore" ? "bg-[#3E2315] text-white" : "text-[#D4A373] hover:text-white"
            }`}
          >
            Wisdom &amp; Lore
          </button>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onScrollToContact();
              }}
              className="w-full py-2.5 rounded-lg bg-[#E65100] hover:bg-[#BF360C] text-white text-sm font-semibold transition-colors"
            >
              Contact
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
