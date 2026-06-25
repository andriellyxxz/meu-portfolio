// Hero.tsx
import { Button } from "./ui/button";
import { Github, Linkedin, Mail, Instagram, FolderOpen } from "lucide-react";

export function Hero({ onOpenPortfolio }: { onOpenPortfolio: () => void }) {
  return (
    <section id="home" className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="space-y-2">
              <p className="text-blue-600 font-medium">Olá, eu sou</p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900">
                Andrielly Tavares
                <br />
                <span className="text-blue-600">
                  da Costa
                </span>
              </h1>
              <div className="mt-3">
                <button
                  onClick={onOpenPortfolio}
                  className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium text-sm transition-colors group"
                >
                  <FolderOpen className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  <span>Ver Portfólio Acadêmico</span>
                </button>
              </div>
            </div>
            <p className="text-lg text-gray-600 leading-relaxed">
              Estudante do 3º período de Ciências da Religião, apaixonada por compreender
              as diferentes expressões religiosas e seus impactos na sociedade contemporânea.
            </p>
            <div>
              <Button
                onClick={onOpenPortfolio}
                className="bg-blue-600 hover:bg-blue-700 gap-2"
              >
                <FolderOpen className="w-4 h-4" />
                Meu Portfólio Acadêmico
              </Button>
            </div>
            <div className="flex gap-4 pt-2">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-700 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-700 transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-700 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-700 transition-colors"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
          <div className="relative">
            <div className="relative w-full max-w-md mx-auto">
              <div className="absolute inset-0 bg-blue-400 rounded-full blur-3xl opacity-20"></div>
              <div className="relative rounded-full w-full aspect-square overflow-hidden shadow-xl border-4 border-white">
                <img
                  src="/andrielly.jpeg"
                  alt="Andrielly Tavares da Costa"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}