import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Book, Globe, Users2, FileText, MessageCircle, Search } from "lucide-react";

export function Skills() {
  const skillCategories = [
    {
      icon: Book,
      title: "Conhecimentos Acadêmicos",
      skills: [
        "Análise de textos religiosos",
        "Metodologia de pesquisa",
        "História das religiões",
        "Teorias sociológicas",
        "Antropologia cultural",
        "Ética e moral"
      ]
    },
    {
      icon: MessageCircle,
      title: "Habilidades Interpessoais",
      skills: [
        "Comunicação efetiva",
        "Escuta ativa",
        "Trabalho em equipe",
        "Mediação de conflitos",
        "Empatia cultural",
        "Liderança colaborativa"
      ]
    },
    {
      icon: Search,
      title: "Competências Analíticas",
      skills: [
        "Pensamento crítico",
        "Análise comparativa",
        "Pesquisa qualitativa",
        "Interpretação de dados",
        "Síntese de informações",
        "Argumentação acadêmica"
      ]
    }
  ];

  const languages = [
    { language: "Português", level: "Nativo" },
    { language: "Inglês", level: "Intermediário" },
    { language: "Espanhol", level: "Básico" }
  ];

  return (
    <section id="skills" className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Habilidades & Competências
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-600 to-pink-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-purple-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900">{category.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <Badge
                      key={skillIndex}
                      variant="secondary"
                      className="bg-purple-50 text-purple-700 hover:bg-purple-100"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </Card>
            );
          })}
        </div>

        <div className="max-w-2xl mx-auto">
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center">
                <Globe className="w-5 h-5 text-purple-600" />
              </div>
              <h3 className="font-semibold text-gray-900">Idiomas</h3>
            </div>
            <div className="space-y-4">
              {languages.map((lang, index) => (
                <div key={index} className="flex items-center justify-between">
                  <span className="text-gray-700 font-medium">{lang.language}</span>
                  <Badge className="bg-gradient-to-r from-purple-600 to-pink-600">
                    {lang.level}
                  </Badge>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
