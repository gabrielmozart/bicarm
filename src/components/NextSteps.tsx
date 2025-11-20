import { Beaker, Microscope, FlaskConical, CheckCircle2 } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function NextSteps() {
  const steps = [
    {
      icon: FlaskConical,
      title: "Otimização do CARO",
      description: "Definir as condições ideais de pirólise para diferentes resíduos (temperatura, tempo) para maximizar a área superficial do carvão ativado.",
      tasks: [
        "Testes com cascas de coco",
        "Análise de caroços de açaí",
        "Estudos com bagaço de cana",
        "Otimização de parâmetros"
      ]
    },
    {
      icon: Microscope,
      title: "Funcionalização da BFCE",
      description: "Estudar diferentes métodos de tratamento químico ou biológico da biomassa para aumentar a afinidade de adsorção por classes específicas de contaminantes.",
      tasks: [
        "Tratamento químico da biomassa",
        "Testes de biodegradação",
        "Análise de contaminantes emergentes",
        "Validação de eficiência"
      ]
    },
    {
      icon: Beaker,
      title: "Testes de Coluna",
      description: "Realizar testes de fluxo em laboratório com amostras de água produzida real para medir a capacidade máxima de adsorção e a vida útil de cada módulo.",
      tasks: [
        "Coleta de amostras reais",
        "Testes de fluxo contínuo",
        "Medição de capacidade",
        "Análise de vida útil"
      ]
    }
  ];

  return (
    <section id="proximos-passos" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-slate-50 scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 bg-white rounded-full border border-slate-200 mb-4 sm:mb-6">
            <Beaker className="size-4 sm:size-5 text-slate-700" />
            <span className="text-sm sm:text-base text-slate-700">Próximos Passos</span>
          </div>
          
          <h2 className="text-slate-900 mb-4 sm:mb-6 px-4">
            Validação e Pesquisa
          </h2>
          
          <p className="text-base sm:text-lg text-slate-600 max-w-3xl mx-auto px-4">
            Para validar e aprimorar o BiCAR-M, são necessárias pesquisas focadas em três áreas principais de desenvolvimento
          </p>
        </div>

        {/* Image */}
        <div className="mb-12 sm:mb-16 rounded-xl sm:rounded-2xl overflow-hidden shadow-2xl">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1655814563963-0fe0a7d6c279?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYWJvcmF0b3J5JTIwcmVzZWFyY2glMjBzY2llbmNlfGVufDF8fHx8MTc2MzU1NjczMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Laboratory research"
            className="w-full h-[300px] sm:h-[400px] object-cover"
          />
        </div>

        {/* Steps Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className="group bg-white rounded-xl sm:rounded-2xl p-6 sm:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-200 hover:border-blue-300"
            >
              {/* Icon */}
              <div className="relative mb-4 sm:mb-6">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
                  <step.icon className="size-7 sm:size-8 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 sm:-top-2 sm:-right-2 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-slate-900 text-white flex items-center justify-center text-xs sm:text-sm">
                  {index + 1}
                </div>
              </div>

              {/* Content */}
              <h3 className="text-slate-900 mb-3 sm:mb-4">
                {step.title}
              </h3>
              
              <p className="text-sm sm:text-base text-slate-600 mb-4 sm:mb-6 leading-relaxed">
                {step.description}
              </p>

              {/* Tasks */}
              <div className="space-y-2 sm:space-y-3">
                <div className="text-xs sm:text-sm text-slate-500 mb-2 sm:mb-3">
                  Atividades principais:
                </div>
                {step.tasks.map((task, taskIndex) => (
                  <div key={taskIndex} className="flex items-start gap-2">
                    <CheckCircle2 className="size-3.5 sm:size-4 text-blue-600 mt-0.5 flex-shrink-0" />
                    <span className="text-xs sm:text-sm text-slate-600">{task}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Timeline Info */}
        <div className="mt-12 sm:mt-16 grid sm:grid-cols-3 gap-6 sm:gap-8">
          <div className="text-center p-4 sm:p-6 rounded-lg sm:rounded-xl bg-white border border-slate-200">
            <div className="text-slate-900 mb-2">
              Fase 1
            </div>
            <p className="text-sm sm:text-base text-slate-600">Pesquisa e Desenvolvimento</p>
          </div>
          
          <div className="text-center p-4 sm:p-6 rounded-lg sm:rounded-xl bg-white border border-slate-200">
            <div className="text-slate-900 mb-2">
              Fase 2
            </div>
            <p className="text-sm sm:text-base text-slate-600">Testes em Laboratório</p>
          </div>
          
          <div className="text-center p-4 sm:p-6 rounded-lg sm:rounded-xl bg-white border border-slate-200">
            <div className="text-slate-900 mb-2">
              Fase 3
            </div>
            <p className="text-sm sm:text-base text-slate-600">Validação em Campo</p>
          </div>
        </div>
      </div>
    </section>
  );
}