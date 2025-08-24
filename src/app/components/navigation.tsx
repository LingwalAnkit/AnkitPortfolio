"use client";

interface NavigationProps {
  sections: { id: string; title: string }[];
  activeSection: string;
  scrollToSection: (sectionId: string) => void;
}

export default function Navigation({
  sections,
  activeSection,
  scrollToSection,
}: NavigationProps) {
  return (
    <nav className="hidden md:block fixed left-8 top-1/2 -translate-y-1/2 z-40">
      {sections.map(({ id, title }) => (
        <div key={id} className="mb-4 text-left">
          <button
            onClick={() => scrollToSection(id)}
            className="group flex items-center gap-2 text-sm"
          >
            <span
              className={`transition-all duration-300 ${
                activeSection === id ? "text-[#fefeff]" : "text-[#969696]"
              }`}
            >
              {title}
            </span>
          </button>
        </div>
      ))}
    </nav>
  );
}
