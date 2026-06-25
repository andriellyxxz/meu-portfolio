// Header.tsx
import { Menu, FolderOpen } from "lucide-react";
import { Button } from "./ui/button";
import { useState } from "react";

export function Header({ onOpenPortfolio }: { onOpenPortfolio: () => void }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm border-b border-gray-200">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="font-bold text-xl text-gray-900">
            Andrielly Tavares
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection("home")}
              className="text-gray-700 hover:text-gray-900 transition-colors"
            >
              Início
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="text-gray-700 hover:text-gray-900 transition-colors"
            >
              Sobre
            </button>
            <button
              onClick={() => scrollToSection("education")}
              className="text-gray-700 hover:text-gray-900 transition-colors"
            >
              Educação
            </button>
            <Button
              onClick={onOpenPortfolio}
              size="sm"
              className="bg-blue-600 hover:bg-blue-700 gap-2"
            >
              <FolderOpen className="w-4 h-4" />
              Portfólio
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <Menu className="w-5 h-5" />
          </Button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 space-y-2 border-t border-gray-100">
            <button
              onClick={() => scrollToSection("home")}
              className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-50 rounded-md transition-colors"
            >
              Início
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-50 rounded-md transition-colors"
            >
              Sobre
            </button>
            <button
              onClick={() => scrollToSection("education")}
              className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-50 rounded-md transition-colors"
            >
              Educação
            </button>
            <button
              onClick={() => { onOpenPortfolio(); setIsMenuOpen(false); }}
              className="block w-full text-left px-4 py-2 text-blue-600 font-medium hover:bg-blue-50 rounded-md transition-colors"
            >
              Portfólio
            </button>
          </div>
        )}
      </nav>
    </header>
  );
}