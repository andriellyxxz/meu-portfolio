// Portfolio.tsx
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import {
  ArrowLeft,
  BookOpen,
  User,
  Target,
  Lightbulb,
  Activity,
  Eye,
  FileText,
  Download,
  Calendar,
  Video,
  MessageSquare,
  Edit,
  Users,
  Presentation,
  CheckCircle,
  FileImage
} from "lucide-react";
import { Badge } from "./ui/badge";

export function Portfolio({ onBack }: { onBack: () => void }) {
  const activities = [
    {
      id: 1,
      date: "25/02/2026",
      title: "Seminário de Integração Universitária",
      type: "Seminário",
      description: "PGCC de Oficina de Desenho Instrucional e Planejamento de Aulas",
      aprendizado: "O seminário foi fundamental para entender a estrutura e os objetivos da disciplina. A apresentação do PGCC nos permitiu visualizar todo o percurso formativo que teríamos ao longo do semestre, compreendendo a importância do planejamento de aulas como ferramenta essencial para a prática docente.",
      contribuicao: "Esta atividade contribuiu significativamente para minha formação ao me apresentar a metodologia da disciplina e os resultados esperados. Pude compreender que o planejamento não é apenas uma exigência burocrática, mas um instrumento que organiza e dá sentido à prática pedagógica."
    },
    {
      id: 2,
      date: "04/03/2026",
      title: "Exposição: Caráter Pedagógico da Oficina",
      type: "Aula Presencial",
      description: "PGCC DO COMPONENTE - Apresentação do plano de ensino e metodologia",
      aprendizado: "A exposição sobre o caráter pedagógico da oficina foi esclarecedora para compreender como a disciplina se conecta com a prática docente. Os textos de Danilo Gandin e Menegolla & Martins trouxeram uma base teórica consistente sobre a importância do planejamento.",
      contribuicao: "Compreender o planejamento como um ato político-pedagógico transformou minha visão sobre a docência. A leitura dos capítulos iniciais me fez refletir sobre como o planejamento vai além da organização de conteúdos, envolvendo escolhas éticas e metodológicas."
    },
    {
      id: 3,
      date: "11/03/2026",
      title: "Leitura Individual com Questionário",
      type: "Atividade Não-Presencial",
      description: "Planejamento na sala de aula - Danilo Gandin",
      aprendizado: "A leitura de 'O Planejamento de Aulas' de Gandin me proporcionou uma compreensão mais profunda sobre a dimensão política do planejamento docente. Percebi que planejar não é apenas organizar conteúdos, mas também tomar decisões sobre que tipo de sociedade queremos construir através da educação.",
      contribuicao: "Esta atividade foi crucial para desenvolver minha capacidade de análise crítica sobre os processos de ensino-aprendizagem. O questionário me ajudou a sistematizar o conhecimento e a refletir sobre a aplicação prática dos conceitos estudados."
    },
    {
      id: 4,
      date: "11/03/2026",
      title: "Reflexão Individual: Planejamento Docente",
      type: "Reflexão",
      description: '"O que entendo por Planejamento docente?" - Por que planejar? Como planejar?',
      aprendizado: "A reflexão sobre o planejamento docente me fez perceber que planejar é um ato de responsabilidade social. O texto de Menegolla me mostrou que o planejamento deve considerar o currículo, a área de conhecimento e a realidade da sala de aula de forma integrada.",
      contribuicao: "Essa reflexão individual me ajudou a construir minha própria concepção sobre planejamento, entendendo-o como um processo contínuo que envolve diagnóstico, planejamento, execução e avaliação, sempre com foco no desenvolvimento do estudante."
    },
    {
      id: 5,
      date: "18/03/2026",
      title: "Fundamentos do Design Instrucional",
      type: "Aula Expositiva",
      description: "Design instrucional contextualizado: educação e tecnologia - Andrea Filatro",
      aprendizado: "A aula sobre fundamentos do Design Instrucional foi uma introdução valiosa a uma área que integra educação e tecnologia. Compreender os princípios do design instrucional me abriu horizontes sobre como planejar experiências de aprendizagem mais eficientes e engajadoras.",
      contribuicao: "Este conteúdo ampliou minha visão sobre as possibilidades metodológicas na educação. Entender que o design instrucional pode ser aplicado em diferentes contextos, do presencial ao virtual, me preparou para atuar em diversos cenários educacionais."
    },
    {
      id: 6,
      date: "18/03/2026",
      title: "Estudo de Texto - Mapa Conceitual",
      type: "Atividade Não-Presencial",
      description: "Design instrucional contextualizado - Andrea Filatro",
      aprendizado: "A elaboração do mapa conceitual sobre Design Instrucional foi um exercício fundamental de síntese e organização do conhecimento. Consegui visualizar as relações entre os diferentes conceitos e como eles se articulam na prática educacional.",
      contribuicao: "Esta atividade desenvolveu minha habilidade de organizar informações complexas de forma visual e estruturada. O mapa conceitual se tornou uma ferramenta valiosa para meu estudo, pois permite uma compreensão mais integrada dos conteúdos.",
      hasImage: true,
      imageFile: "mapa-conceitual.jpeg"
    },
    {
      id: 7,
      date: "25/03/2026",
      title: "Estudo de Texto - Mapa Conceitual",
      type: "Atividade Não-Presencial",
      description: "Design instrucional Contextualizado - Andrea Filatro",
      aprendizado: "Aprofundar o estudo sobre Design Instrucional com os textos de Filatro me permitiu compreender a importância de contextualizar o planejamento educacional. Percebi que não existe uma fórmula única, mas sim princípios que devem ser adaptados a cada realidade.",
      contribuicao: "Esta atividade contribuiu para minha formação ao me mostrar como o design instrucional pode ser aplicado de forma prática e criativa. A possibilidade de elaborar um mapa conceitual me ajudou a internalizar os conceitos de maneira mais significativa."
    },
    {
      id: 8,
      date: "01/04/2026",
      title: "Organização de Conteúdos Segundo A. Zabala",
      type: "Aula Expositiva",
      description: "As sequências didáticas e as sequências de conteúdo - A. Zabala",
      aprendizado: "A aula sobre Zabala me mostrou a importância de organizar os conteúdos de forma sequencial e progressiva. Compreendi que uma sequência didática bem planejada considera não apenas o conteúdo, mas também as atividades, os recursos e os processos de avaliação.",
      contribuicao: "Este conteúdo foi fundamental para minha formação como docente, pois me deu ferramentas concretas para planejar sequências didáticas que promovam uma aprendizagem significativa. Entendi que a organização dos conteúdos deve considerar a complexidade e a inter-relação entre os temas."
    },
    {
      id: 9,
      date: "01/04/2026",
      title: "Preparação de Quadro de Organização",
      type: "Atividade Prática",
      description: "Organização preliminar de conteúdos para sequência didática",
      aprendizado: "A preparação do quadro de organização preliminar foi um exercício prático que me permitiu aplicar os conceitos de Zabala na construção de uma sequência didática. Aprendi a selecionar e organizar conteúdos de forma coerente e significativa.",
      contribuicao: "Esta atividade prática foi essencial para desenvolver minha capacidade de planejamento. Ao construir o quadro, percebi a importância de estabelecer uma progressão lógica entre os conteúdos e de considerar os pré-requisitos necessários para a aprendizagem."
    },
    {
      id: 10,
      date: "08/04/2026",
      title: "Portfólio como Produto Final",
      type: "Exposição Dialogada",
      description: "Portfólio como nosso produto final - Estruturação e objetivos",
      aprendizado: "Entender que o portfólio seria nosso produto final mudou minha perspectiva sobre a avaliação. Compreendi que o portfólio não é apenas uma coleção de trabalhos, mas uma narrativa da nossa trajetória de aprendizagem.",
      contribuicao: "Esta atividade me mostrou o valor do portfólio como instrumento formativo. Percebi que documentar e refletir sobre o processo de aprendizagem é tão importante quanto o produto final, e que essa prática contribui para o desenvolvimento da autonomia e da capacidade reflexiva."
    },
    {
      id: 11,
      date: "15/04/2026",
      title: "Estudo de Texto - Exercício-Roteiro",
      type: "Atividade Não-Presencial",
      description: "As Sequências Didáticas e as Sequências de Conteúdo - A. Zabala",
      aprendizado: "O estudo aprofundado de Zabala com exercício-roteiro me permitiu compreender as nuances das sequências didáticas. Aprendi que uma sequência didática envolve não apenas a organização de conteúdos, mas também a seleção de atividades, a gestão do tempo e a avaliação contínua.",
      contribuicao: "Esta atividade me preparou para elaborar sequências didáticas mais completas e contextualizadas. O roteiro me guiou na reflexão sobre cada etapa do planejamento, garantindo que nenhum aspecto importante fosse negligenciado.",
      hasPdf: true,
      pdfFile: "A-ZABALA.pdf"
    },
    {
      id: 12,
      date: "22/04/2026",
      title: "Sequência Didática - Vídeo e Texto",
      type: "Atividade Multimídia",
      description: "Análise de vídeo 'Sequência Didática - Como e por que fazer?' e Cap. 3 de Zabala",
      aprendizado: "A combinação de vídeo e texto sobre sequência didática foi muito enriquecedora. O vídeo trouxe exemplos práticos que facilitaram a compreensão do conteúdo teórico de Zabala. Percebi a importância de planejar atividades que estejam alinhadas com os objetivos de aprendizagem.",
      contribuicao: "Esta atividade me mostrou como diferentes recursos podem ser integrados para potencializar a aprendizagem. A análise do vídeo me deu referências concretas para planejar minhas próprias sequências didáticas, considerando a diversidade de estratégias e recursos.",
      hasPdf: true,
      pdfFile: "Sequencia3.pdf"
    },
    {
      id: 13,
      date: "22/04/2026",
      title: "Planejamento das Dinâmicas de Grupo",
      type: "Planejamento",
      description: "Organização da sala e dinâmicas para a sequência didática",
      aprendizado: "Planejar as dinâmicas de grupo me fez refletir sobre a importância da interação entre os estudantes no processo de aprendizagem. Entendi que a organização da sala de aula e as dinâmicas propostas podem facilitar ou dificultar a construção do conhecimento.",
      contribuicao: "Esta atividade contribuiu para minha formação ao me mostrar que o planejamento vai além do conteúdo, envolvendo também a gestão da sala de aula. Aprendi a considerar o espaço físico, a disposição dos alunos e as interações como elementos fundamentais do planejamento."
    },
    {
      id: 14,
      date: "29/04/2026",
      title: "Exercício de Fixação de Conteúdos",
      type: "Atividade Não-Presencial",
      description: "Função Social do Ensino - Cap. 2 de A Prática Educativa - A. Zabala",
      aprendizado: "O estudo sobre a função social do ensino me fez refletir sobre o papel da educação na sociedade. Compreendi que a escola não é apenas um espaço de transmissão de conhecimento, mas também de formação de cidadãos críticos e conscientes.",
      contribuicao: "Esta atividade foi fundamental para compreender a dimensão social e política do ensino. Entender que a educação tem uma função social me motiva a planejar aulas que não apenas transmitam conteúdos, mas que também contribuam para a formação de sujeitos transformadores da realidade."
    },
    {
      id: 15,
      date: "06/05/2026",
      title: "Função Social do Ensino e Sequência Didática",
      type: "Aula",
      description: "Integração dos capítulos 2 e 3 de A Prática Educativa - A. Zabala",
      aprendizado: "Integrar os capítulos sobre função social e sequência didática foi um momento de síntese importante. Percebi que a organização dos conteúdos e das atividades deve estar sempre alinhada com a função social do ensino, garantindo que a aprendizagem seja significativa e transformadora.",
      contribuicao: "Esta integração teórica me deu uma visão mais holística do planejamento. Compreendi que as sequências didáticas devem ser construídas considerando não apenas os aspectos técnicos, mas também os valores e objetivos sociais da educação."
    },
    {
      id: 16,
      date: "13/05/2026",
      title: "Estruturação Inicial do Portfólio",
      type: "Oficina",
      description: "Portfólio como instrumento formativo - Estruturação inicial",
      aprendizado: "A oficina de estruturação do portfólio me mostrou como organizar e apresentar minha trajetória de aprendizagem. Compreendi que o portfólio é um espaço de reflexão e autoavaliação, onde posso evidenciar não apenas os resultados, mas também o processo de construção do conhecimento.",
      contribuicao: "Esta atividade me preparou para desenvolver uma prática reflexiva sobre minha formação. A construção do portfólio como instrumento formativo me incentivou a documentar e analisar criticamente minhas experiências de aprendizagem."
    },
    {
      id: 17,
      date: "20/05/2026",
      title: "Discussão sobre Construção de Portfólio",
      type: "Discussão",
      description: "Troca de experiências e orientações sobre o portfólio",
      aprendizado: "A discussão sobre a construção do portfólio foi um espaço valioso de troca de experiências. Ouvir as perspectivas dos colegas e as orientações do professor me ajudou a enriquecer meu próprio portfólio e a considerar diferentes formas de documentar a aprendizagem.",
      contribuicao: "Esta discussão me mostrou a importância da colaboração e da partilha na formação docente. Percebi que o portfólio pode ser um instrumento não apenas individual, mas também coletivo, que permite a troca de saberes e experiências."
    },
    {
      id: 18,
      date: "27/05/2026",
      title: "Elaboração de Plano de Aula",
      type: "Produção",
      description: "Produção de materiais instrucionais - Elaboração de Plano de Aula",
      aprendizado: "A elaboração do plano de aula foi um exercício prático que integrou todos os conhecimentos construídos ao longo da disciplina. Aprendi a estruturar um plano de aula considerando objetivos, conteúdos, metodologias, recursos e avaliação de forma articulada.",
      contribuicao: "Esta atividade foi a culminância do processo de aprendizagem, pois me permitiu aplicar na prática todos os conceitos estudados. A elaboração do plano de aula me deu segurança para planejar minhas futuras aulas e me preparou para a prática docente."
    },
    {
      id: 19,
      date: "03/06/2026",
      title: "Apresentação Parcial e Feedback",
      type: "Oficina Prática",
      description: "Apresentação parcial e feedback - Reelaboração final da sequência e materiais",
      aprendizado: "A apresentação parcial e o feedback foram momentos de aprendizagem significativa. Receber devolutivas construtivas sobre meu trabalho me permitiu identificar pontos de melhoria e refinar minha sequência didática e meus materiais.",
      contribuicao: "Esta atividade me ensinou a importância do processo de revisão e reelaboração no planejamento. Compreendi que o planejamento não é um ato final, mas um processo contínuo que envolve reflexão, avaliação e aperfeiçoamento constante."
    },
    {
      id: 20,
      date: "17/06/2026",
      title: "Plano de Aula e Sequência Didática",
      type: "Aula Expositiva",
      description: "Observação da prática - Plano de Aula e Sequência didática",
      aprendizado: "A observação da prática de planejamento foi um momento de integração de todos os conhecimentos. Pude visualizar como os conceitos teóricos se aplicam na prática docente e como o planejamento se materializa em ações concretas na sala de aula.",
      contribuicao: "Esta atividade consolidou minha compreensão sobre a importância do planejamento articulado entre plano de aula e sequência didática. Percebi que ambos são complementares e que juntos garantem a coerência e a qualidade do processo de ensino-aprendizagem."
    },
    {
      id: 21,
      date: "24/06/2026",
      title: "Entrega de Portfólio - Avaliação Final",
      type: "Avaliação",
      description: "Entrega de Portfólio - Avaliação final do componente curricular",
      aprendizado: "A entrega do portfólio final representa a culminância de toda uma trajetória de aprendizagem. Este processo me ensinou a documentar, refletir e avaliar criticamente meu próprio desenvolvimento ao longo do semestre.",
      contribuicao: "Esta atividade final consolidou minha capacidade de autoavaliação e reflexão sobre o processo formativo. O portfólio se tornou um instrumento valioso para minha prática futura, pois me permite revisitar e valorizar minha trajetória de aprendizagem."
    }
  ];

  const getTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      "Seminário": "bg-blue-100 text-blue-700",
      "Aula Presencial": "bg-green-100 text-green-700",
      "Atividade Não-Presencial": "bg-yellow-100 text-yellow-700",
      "Reflexão": "bg-purple-100 text-purple-700",
      "Aula Expositiva": "bg-indigo-100 text-indigo-700",
      "Atividade Prática": "bg-orange-100 text-orange-700",
      "Exposição Dialogada": "bg-cyan-100 text-cyan-700",
      "Atividade Multimídia": "bg-pink-100 text-pink-700",
      "Planejamento": "bg-teal-100 text-teal-700",
      "Aula": "bg-emerald-100 text-emerald-700",
      "Oficina": "bg-rose-100 text-rose-700",
      "Discussão": "bg-violet-100 text-violet-700",
      "Produção": "bg-amber-100 text-amber-700",
      "Oficina Prática": "bg-red-100 text-red-700",
      "Avaliação": "bg-gray-100 text-gray-700"
    };
    return colors[type] || "bg-gray-100 text-gray-700";
  };

  const getTypeIcon = (type: string) => {
    const icons: Record<string, React.ReactNode> = {
      "Seminário": <Users className="w-4 h-4" />,
      "Aula Presencial": <Users className="w-4 h-4" />,
      "Atividade Não-Presencial": <FileText className="w-4 h-4" />,
      "Reflexão": <MessageSquare className="w-4 h-4" />,
      "Aula Expositiva": <Presentation className="w-4 h-4" />,
      "Atividade Prática": <Edit className="w-4 h-4" />,
      "Exposição Dialogada": <MessageSquare className="w-4 h-4" />,
      "Atividade Multimídia": <Video className="w-4 h-4" />,
      "Planejamento": <Edit className="w-4 h-4" />,
      "Aula": <Users className="w-4 h-4" />,
      "Oficina": <Edit className="w-4 h-4" />,
      "Discussão": <MessageSquare className="w-4 h-4" />,
      "Produção": <FileText className="w-4 h-4" />,
      "Oficina Prática": <Edit className="w-4 h-4" />,
      "Avaliação": <CheckCircle className="w-4 h-4" />
    };
    return icons[type] || <FileText className="w-4 h-4" />;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-200 px-4 py-3 flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={onBack} className="text-gray-600 hover:bg-gray-100">
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div>
          <h1 className="font-bold text-gray-900 text-lg leading-tight">Portfólio Acadêmico</h1>
          <p className="text-xs text-gray-500">Oficina de Design Instrucional & Planejamento de Aulas — UERN</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
        {/* 1. IDENTIFICAÇÃO */}
        <Card className="p-6 border-l-4 border-l-blue-600">
          <h2 className="text-sm font-semibold text-blue-700 uppercase tracking-wide mb-4 flex items-center gap-2">
            <User className="w-4 h-4" /> 1. Identificação
          </h2>
          <div className="grid sm:grid-cols-2 gap-3 text-sm text-gray-700">
            <div><span className="font-medium">Nome do estudante:</span> Andrielly Tavares da Costa</div>
            <div><span className="font-medium">Disciplina:</span> Oficina de Design Instrucional e Planejamento de Aulas</div>
            <div><span className="font-medium">Professor(a):</span> William de Macedo Virgínio</div>
            <div><span className="font-medium">Período letivo:</span> 3º período</div>
            <div className="sm:col-span-2"><span className="font-medium">Instituição:</span> UERN — Universidade do Estado do Rio Grande do Norte</div>
          </div>
        </Card>

        {/* 2. APRESENTAÇÃO DO PORTFÓLIO */}
        <Card className="p-6 border-l-4 border-l-blue-600">
          <h2 className="text-sm font-semibold text-blue-700 uppercase tracking-wide mb-4 flex items-center gap-2">
            <BookOpen className="w-4 h-4" /> 2. Apresentação do Portfólio
          </h2>
          <p className="text-gray-700 leading-relaxed">
            Este portfólio foi desenvolvido como produto final da disciplina Oficina de Design Instrucional e Planejamento de Aulas, ministrada pelo Professor William de Macedo Virgínio. Seu objetivo é documentar e refletir sobre minha trajetória de aprendizagem ao longo do 3º período do curso de Ciências da Religião.
          </p>
          <p className="text-gray-700 leading-relaxed mt-3">
            Ao longo deste semestre, tive a oportunidade de explorar fundamentos teóricos e práticos sobre planejamento educacional, desde os conceitos básicos até a elaboração de sequências didáticas e planos de aula. Este portfólio reúne as principais atividades realizadas, as reflexões desenvolvidas e as produções pedagógicas construídas, evidenciando meu processo de formação como futura docente.
          </p>
          <p className="text-gray-700 leading-relaxed mt-3">
            O leitor encontrará aqui uma narrativa da minha trajetória formativa, fundamentada em autores como Danilo Gandin, M. Menegolla, Andrea Filatro e Antoni Zabala, além das atividades práticas que me permitiram aplicar os conhecimentos construídos. Este portfólio representa não apenas um requisito acadêmico, mas um instrumento de reflexão e autoavaliação que contribuiu significativamente para minha formação.
          </p>
        </Card>

        {/* 3. MINHA TRAJETÓRIA FORMATIVA ATÉ AQUI */}
        <Card className="p-6 border-l-4 border-l-blue-600">
          <h2 className="text-sm font-semibold text-blue-700 uppercase tracking-wide mb-4 flex items-center gap-2">
            <Target className="w-4 h-4" /> 3. Minha Trajetória Formativa até Aqui
          </h2>
          <p className="text-gray-700 leading-relaxed">
            Minha trajetória no curso de Ciências da Religião até o 3º período tem sido marcada por descobertas significativas sobre a diversidade das expressões religiosas e seu impacto na sociedade. Desde o início, meu interesse pela compreensão do fenômeno religioso como elemento fundamental da cultura humana tem guiado minha formação acadêmica.
          </p>
          <p className="text-gray-700 leading-relaxed mt-3">
            Ao longo desses três períodos, enfrentei desafios que me fizeram crescer como estudante e como pessoa. A necessidade de desenvolver uma visão crítica e respeitosa sobre diferentes tradições religiosas me levou a aprofundar meus estudos em áreas como antropologia, sociologia e história das religiões. Cada disciplina contribuiu para construir uma base sólida de conhecimento sobre o fenômeno religioso.
          </p>
          <p className="text-gray-700 leading-relaxed mt-3">
            Minha relação com o Ensino Religioso tem se fortalecido à medida que compreendo sua importância na formação integral dos estudantes. A disciplina Oficina de Design Instrucional e Planejamento de Aulas foi especialmente significativa, pois me proporcionou ferramentas concretas para planejar práticas pedagógicas que valorizem a diversidade religiosa e promovam o diálogo inter-religioso.
          </p>
          <p className="text-gray-700 leading-relaxed mt-3">
            As descobertas sobre o planejamento educacional transformaram minha visão sobre a docência. Compreender que o planejamento vai além da organização de conteúdos, envolvendo escolhas éticas, metodológicas e políticas, me fez perceber a responsabilidade social do educador. Esta disciplina me preparou para construir aulas que não apenas transmitam conhecimento, mas que também formem cidadãos críticos e conscientes.
          </p>
        </Card>

        {/* 4. FUNDAMENTAÇÃO TEÓRICA */}
        <Card className="p-6 border-l-4 border-l-blue-600">
          <h2 className="text-sm font-semibold text-blue-700 uppercase tracking-wide mb-4 flex items-center gap-2">
            <Lightbulb className="w-4 h-4" /> 4. Fundamentação Teórica
          </h2>
          
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold text-gray-800">Conceitos importantes sobre o fenômeno religioso</h4>
              <p className="text-gray-700 leading-relaxed text-sm mt-1">
                Ao longo do curso, compreendi que o fenômeno religioso é uma dimensão fundamental da experiência humana, que transcende as definições simplistas de crença ou prática. As abordagens antropológicas e sociológicas me mostraram como a religião está profundamente enraizada nas estruturas sociais, culturais e identitárias das comunidades. Estudar o fenômeno religioso a partir de diferentes perspectivas me permitiu desenvolver uma visão mais ampla e respeitosa sobre a diversidade de expressões espirituais.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-gray-800">Discussões sobre laicidade, diversidade e diálogo inter-religioso</h4>
              <p className="text-gray-700 leading-relaxed text-sm mt-1">
                Os debates sobre laicidade e diversidade religiosa foram fundamentais para minha formação. Aprendi que o Estado laico não significa ausência de religião, mas sim a garantia de que todas as expressões religiosas possam coexistir em igualdade de condições. O diálogo inter-religioso surgiu como uma ferramenta essencial para a construção de uma sociedade mais tolerante e respeitosa. Essas discussões me prepararam para atuar em contextos educacionais diversos, promovendo o respeito à pluralidade religiosa.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-gray-800">BNCC e DCNER</h4>
              <p className="text-gray-700 leading-relaxed text-sm mt-1">
                O estudo da Base Nacional Comum Curricular (BNCC) e das Diretrizes Curriculares Nacionais para o Ensino Religioso (DCNER) foi essencial para compreender o lugar do Ensino Religioso no currículo escolar. A BNCC estabelece o Ensino Religioso como uma área de conhecimento que contribui para a formação do cidadão, respeitando a laicidade do Estado. As DCNER, por sua vez, orientam a prática pedagógica, garantindo que o Ensino Religioso seja oferecido de forma plural e respeitosa.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-gray-800">Textos, autores e teorias que marcaram minha aprendizagem</h4>
              <ul className="list-disc list-inside text-gray-700 text-sm space-y-1 mt-1">
                <li><strong>Danilo Gandin</strong> - "O Planejamento" e "O Planejamento de Aulas": a dimensão política do planejamento educativo</li>
                <li><strong>M. Menegolla e Ilza Martins</strong> - "Por que Planejar, Como Planejar": fundamentos práticos do planejamento docente</li>
                <li><strong>Andrea Filatro</strong> - "Design Instrucional Contextualizado": integração entre educação e tecnologia</li>
                <li><strong>Antoni Zabala</strong> - "A Prática Educativa": sequências didáticas e função social do ensino</li>
              </ul>
              <p className="text-gray-700 leading-relaxed text-sm mt-2">
                Esses autores me proporcionaram uma base teórica sólida, que aliada às reflexões pessoais, me permitiu construir minha própria concepção sobre o planejamento educacional e seu papel na formação de sujeitos críticos e autônomos.
              </p>
            </div>
          </div>
        </Card>

        {/* 5. ATIVIDADES DESENVOLVIDAS NA DISCIPLINA */}
        <Card className="p-6 border-l-4 border-l-blue-600">
          <h2 className="text-sm font-semibold text-blue-700 uppercase tracking-wide mb-4 flex items-center gap-2">
            <Activity className="w-4 h-4" /> 5. Atividades Desenvolvidas na Disciplina
          </h2>
          
          <div className="space-y-6">
            {activities.map((activity, index) => (
              <div key={activity.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <Badge className={getTypeColor(activity.type)}>
                      {getTypeIcon(activity.type)} {activity.type}
                    </Badge>
                    <span className="text-xs text-gray-400">#{String(index + 1).padStart(2, '0')}</span>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-gray-500">
                    <Calendar className="w-3 h-3" />
                    <span>{activity.date}</span>
                  </div>
                </div>

                <h4 className="text-base font-semibold text-gray-900 mb-1">{activity.title}</h4>
                <p className="text-sm text-gray-600 mb-3">{activity.description}</p>

                <div className="space-y-2 text-sm">
                  <div>
                    <span className="font-semibold text-gray-700">📖 O que aprendi:</span>
                    <p className="text-gray-600 mt-0.5">{activity.aprendizado}</p>
                  </div>
                  <div>
                    <span className="font-semibold text-gray-700">🎯 Contribuição para minha formação:</span>
                    <p className="text-gray-600 mt-0.5">{activity.contribuicao}</p>
                  </div>
                </div>

                {/* Download Section - PDFs */}
                {activity.hasPdf && activity.pdfFile && (
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <div className="bg-blue-50 rounded-lg p-4 border-2 border-blue-200 hover:border-blue-400 transition-colors">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                            <FileText className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <p className="font-semibold text-gray-800 text-sm">Material da Atividade</p>
                            <p className="text-xs text-gray-500">PDF disponível para download</p>
                          </div>
                        </div>
                        <a
                          href={`/${activity.pdfFile}`}
                          download
                          className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium text-sm transition-colors shadow-sm hover:shadow-md"
                        >
                          <Download className="w-4 h-4" />
                          Baixar PDF
                        </a>
                      </div>
                    </div>
                  </div>
                )}

                {/* Download Section - Apenas 1 Mapa Conceitual (atividade 6) */}
                {activity.id === 6 && activity.hasImage && activity.imageFile && (
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <div className="bg-purple-50 rounded-lg p-4 border-2 border-purple-200 hover:border-purple-400 transition-colors">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                            <FileImage className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <p className="font-semibold text-gray-800 text-sm">Mapa Conceitual</p>
                            <p className="text-xs text-gray-500">Clique para baixar a imagem</p>
                          </div>
                        </div>
                        <a
                          href={`/${activity.imageFile}`}
                          download
                          className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg font-medium text-sm transition-colors shadow-sm hover:shadow-md"
                        >
                          <Download className="w-4 h-4" />
                          Baixar Imagem
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </Card>

        {/* 6. OBSERVAÇÃO DE AULAS / PRÁTICAS PEDAGÓGICAS */}
        <Card className="p-6 border-l-4 border-l-blue-600">
          <h2 className="text-sm font-semibold text-blue-700 uppercase tracking-wide mb-4 flex items-center gap-2">
            <Eye className="w-4 h-4" /> 6. Observação de Aulas / Práticas Pedagógicas
          </h2>
          
          <div className="border border-gray-200 rounded-lg p-4">
            <h4 className="font-semibold text-gray-800">Oficina Prática - Apresentação Parcial e Feedback</h4>
            <p className="text-sm text-gray-600 mt-1"><span className="font-medium">Local:</span> UERN - Campus Avançado de Natal</p>
            <p className="text-sm text-gray-600"><span className="font-medium">Data:</span> 03/06/2026</p>
            
            <div className="mt-3 space-y-3 text-sm">
              <div>
                <span className="font-semibold text-gray-700">📝 Descrição da experiência:</span>
                <p className="text-gray-600 mt-0.5">
                  Durante a oficina prática, apresentei minha sequência didática e os materiais instrucionais desenvolvidos ao longo do semestre para a turma e para o professor. Foi um momento de partilha e troca de experiências, onde cada estudante pôde compartilhar suas produções e receber contribuições dos colegas e do professor.
                </p>
              </div>
              <div>
                <span className="font-semibold text-gray-700">🔍 Análise crítica:</span>
                <p className="text-gray-600 mt-0.5">
                  A experiência de apresentar meu trabalho para os colegas foi desafiadora e enriquecedora. Percebi que o feedback dos outros estudantes trouxe perspectivas que eu não havia considerado, enriquecendo minha proposta. A análise crítica do professor foi fundamental para identificar pontos fortes e aspectos que poderiam ser aprimorados.
                </p>
              </div>
              <div>
                <span className="font-semibold text-gray-700">📚 Relação com a teoria estudada:</span>
                <p className="text-gray-600 mt-0.5">
                  Esta prática esteve diretamente relacionada aos estudos de Zabala sobre sequências didáticas e à função social do ensino. A experiência de planejar, apresentar e reelaborar uma sequência didática me permitiu aplicar os conceitos teóricos na prática, compreendendo a importância da reflexão e do aperfeiçoamento contínuo no planejamento educacional.
                </p>
              </div>
              <div>
                <span className="font-semibold text-gray-700">💡 O que faria diferente em uma próxima vez:</span>
                <p className="text-gray-600 mt-0.5">
                  Em uma próxima oportunidade, dedicaria mais tempo à preparação da apresentação, buscando recursos visuais mais elaborados para comunicar melhor minha proposta. Além disso, tentaria envolver mais os colegas na discussão, criando um espaço mais interativo de troca de ideias.
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* 7. PRODUÇÕES PEDAGÓGICAS */}
        <Card className="p-6 border-l-4 border-l-blue-600">
          <h2 className="text-sm font-semibold text-blue-700 uppercase tracking-wide mb-4 flex items-center gap-2">
            <FileText className="w-4 h-4" /> 7. Produções Pedagógicas
          </h2>

          <div className="space-y-4">
            <div className="border border-gray-200 rounded-lg p-4">
              <h4 className="font-semibold text-gray-800">Plano de Aula - Ensino Religioso</h4>
              <p className="text-sm text-gray-600 mt-1">
                <span className="font-medium">Objetivo:</span> Desenvolver uma aula sobre diversidade religiosa para estudantes do Ensino Fundamental, promovendo o diálogo inter-religioso e o respeito à pluralidade de crenças.
              </p>
              <p className="text-sm text-gray-600 mt-2">
                <span className="font-medium">Descrição:</span> O plano de aula foi elaborado a partir dos referenciais teóricos estudados ao longo da disciplina, considerando os objetivos de aprendizagem, a organização dos conteúdos, as metodologias ativas e os processos de avaliação. A aula propõe atividades que estimulam a reflexão e o debate, utilizando recursos como vídeos, textos e dinâmicas de grupo para promover uma aprendizagem significativa sobre a diversidade religiosa.
              </p>
            </div>

            <div className="border border-gray-200 rounded-lg p-4">
              <h4 className="font-semibold text-gray-800">Sequência Didática - Função Social do Ensino</h4>
              <p className="text-sm text-gray-600 mt-1">
                <span className="font-medium">Objetivo:</span> Propor uma sequência didática que articule os conteúdos sobre função social do ensino com a prática pedagógica no Ensino Religioso.
              </p>
              <p className="text-sm text-gray-600 mt-2">
                <span className="font-medium">Descrição:</span> A sequência didática foi construída a partir dos capítulos 2 e 3 de "A Prática Educativa" de Zabala, integrando a função social do ensino com a organização de conteúdos em sequências didáticas. O planejamento contempla atividades que conectam os temas estudados à realidade dos estudantes, promovendo uma aprendizagem contextualizada e significativa.
              </p>
            </div>

            <div className="border border-gray-200 rounded-lg p-4">
              <h4 className="font-semibold text-gray-800">Mapa Conceitual - Design Instrucional</h4>
              <p className="text-sm text-gray-600 mt-1">
                <span className="font-medium">Objetivo:</span> Sistematizar os conceitos fundamentais do Design Instrucional a partir dos textos de Andrea Filatro.
              </p>
              <p className="text-sm text-gray-600 mt-2">
                <span className="font-medium">Descrição:</span> O mapa conceitual foi elaborado como ferramenta de organização e síntese do conhecimento sobre Design Instrucional. A atividade permitiu visualizar as relações entre os diferentes conceitos e como eles se articulam na prática educacional, contribuindo para a internalização dos conteúdos estudados.
              </p>
            </div>
          </div>
        </Card>

        <div className="h-8" />
      </div>
    </div>
  );
}