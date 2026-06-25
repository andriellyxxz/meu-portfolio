// Education.tsx
import { Card } from "./ui/card";
import { GraduationCap, Calendar, MapPin, BookOpen } from "lucide-react";

export function Education() {
  return (
    <section id="education" className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Formação Acadêmica
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
        </div>

        <div className="max-w-3xl mx-auto">
          <Card className="p-8 border-l-4 border-l-blue-600 hover:shadow-lg transition-shadow">
            <div className="flex items-start gap-6">
              <div className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0">
                <GraduationCap className="w-8 h-8 text-white" />
              </div>

              <div className="flex-1">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  Bacharelado em Ciências da Religião
                </h3>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Calendar className="w-4 h-4" />
                    <span>3º Período - Em andamento</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <MapPin className="w-4 h-4" />
                    <span>UERN — Universidade do Estado do Rio Grande do Norte</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <BookOpen className="w-4 h-4" />
                    <span>Oficina de Design Instrucional & Planejamento de Aulas</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <span className="font-medium">Professor:</span>
                    <span>William de Macedo Virgínio</span>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          <div className="mt-8 grid sm:grid-cols-3 gap-6">
            <Card className="p-6 text-center bg-gray-50 border-0 hover:bg-gray-100 transition-colors">
              <div className="text-3xl font-bold text-blue-600 mb-2">3º</div>
              <div className="text-sm text-gray-600">Período Atual</div>
            </Card>
            <Card className="p-6 text-center bg-gray-50 border-0 hover:bg-gray-100 transition-colors">
              <div className="text-3xl font-bold text-blue-600 mb-2">2025</div>
              <div className="text-sm text-gray-600">Ano de Ingresso</div>
            </Card>
            <Card className="p-6 text-center bg-gray-50 border-0 hover:bg-gray-100 transition-colors">
              <div className="text-3xl font-bold text-blue-600 mb-2">2029</div>
              <div className="text-sm text-gray-600">Previsão de Conclusão</div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}