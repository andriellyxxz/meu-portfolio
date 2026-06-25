// About.tsx
import { Card } from "./ui/card";
import { BookOpen, Users, Lightbulb, Target } from "lucide-react";

export function About() {
  const interests = [
    {
      icon: BookOpen,
      title: "Pesquisa Acadêmica",
      description: "Interessada em estudos sobre pluralismo religioso e diálogo inter-religioso"
    },
    {
      icon: Users,
      title: "Diversidade Cultural",
      description: "Exploração das manifestações religiosas em diferentes contextos culturais"
    },
    {
      icon: Lightbulb,
      title: "Análise Crítica",
      description: "Desenvolvimento de pensamento crítico sobre fenômenos religiosos contemporâneos"
    },
    {
      icon: Target,
      title: "Projetos Sociais",
      description: "Aplicação do conhecimento em iniciativas de inclusão e diálogo social"
    }
  ];

  return (
    <section id="about" className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Sobre Mim
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
        </div>

        <div className="max-w-3xl mx-auto mb-12">
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            Como estudante do curso de Ciências da Religião, busco compreender as complexidades 
            das expressões religiosas e sua influência na formação da sociedade. Minha jornada 
            acadêmica me permite desenvolver uma visão crítica e respeitosa sobre a diversidade 
            de crenças e práticas religiosas.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed">
            Acredito que o conhecimento sobre diferentes tradições religiosas é fundamental para 
            promover o diálogo, a tolerância e o entendimento mútuo em uma sociedade cada vez 
            mais plural e diversificada.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {interests.map((interest, index) => {
            const Icon = interest.icon;
            return (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow border-2 hover:border-blue-200">
                <div className="w-12 h-12 rounded-lg bg-blue-50 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{interest.title}</h3>
                <p className="text-sm text-gray-600">{interest.description}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}