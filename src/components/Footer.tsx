import React from "react";
import { TabType } from "../types";
import { Mail, Phone, MessageCircle } from "lucide-react";

interface FooterProps {
  setActiveTab: (tab: TabType) => void;
  onNavigateHomeSection: (sectionId?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  setActiveTab,
  onNavigateHomeSection,
}) => {
  return (
    <footer
      id="contact"
      className="bg-[#1A120B] text-[#FAF6F0] border-t border-[#5C3A21] pt-14 pb-10 relative scroll-mt-20"
    >
      <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#5C3A21]/70">
          {/* Identity */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3.5">
              <img
                src="/assets/aistudio/IMG-20261118-WA0003_0c8b4770.jpg"
                alt="Spiritual Unity of the Tribes, Africa official logo"
                className="w-12 h-12 rounded-full object-cover object-top bg-[#FAF6F0] border border-[#D4A373]/70 shrink-0"
              />
              <span className="font-serif text-2xl font-bold text-white tracking-tight block">
                SUT Africa
              </span>
            </div>
            <p className="text-sm text-[#FAF6F0]/80 leading-relaxed max-w-md">
              Spiritual Unity of the Tribes, Africa is a movement fostering cross-cultural harmony, stewardship of the Mother Earth, and the preservation of African ancestral wisdom.
            </p>
            <p className="text-xs text-[#D4A373] italic font-wisdom">
              “Umuntu ngumuntu ngabantu” — I am because we are.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="font-serif text-base font-bold text-white">
              Navigation
            </h3>
            <ul className="space-y-2 text-sm text-[#D4A373]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateHomeSection()}
                  className="hover:text-white transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateHomeSection("about-sut-africa")}
                  className="hover:text-white transition-colors"
                >
                  About, Vision &amp; Mission
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateHomeSection("guiding-principles")}
                  className="hover:text-white transition-colors"
                >
                  Guiding Principles
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateHomeSection("healing-elements")}
                  className="hover:text-white transition-colors"
                >
                  Healing &amp; Elements
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateHomeSection("community-gallery")}
                  className="hover:text-white transition-colors"
                >
                  Community &amp; Culture
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab("lore");
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="hover:text-white transition-colors"
                >
                  Wisdom &amp; Lore
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateHomeSection("gatherings-notice")}
                  className="hover:text-white transition-colors"
                >
                  Gatherings
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-serif text-base font-bold text-white">
              Contact
            </h3>
            <address className="not-italic space-y-3">
              <p className="text-sm text-[#FAF6F0]/75 leading-relaxed">
                Paul Jubilee · Secretariat
              </p>
              <div className="space-y-2.5">
                <a
                  href="mailto:sut.afric@gmail.com"
                  className="flex items-center gap-2 text-sm font-medium text-[#FFB74D] hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 shrink-0" />
                  <span>sut.afric@gmail.com</span>
                </a>
                <a
                  href="tel:+254715913658"
                  className="flex items-center gap-2 text-sm font-medium text-[#FFB74D] hover:text-white transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  <span>+254 715 913 658</span>
                </a>
                <a
                  href="https://wa.me/254715913658"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm font-medium text-[#81C784] hover:text-white transition-colors"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </address>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#D4A373]/80">
          <p>
            © {new Date().getFullYear()} Spiritual Unity of the Tribes, Africa (SUT Africa).
          </p>
          <p>Rooted in Ubuntu</p>
        </div>
      </div>
    </footer>
  );
};
