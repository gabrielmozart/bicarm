import { Leaf, DollarSign, Box, RotateCcw } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Advantages() {
  const advantages = [
    {
      icon: Leaf,
      title: "Sustentabilidade e Economia Circular",
      description: "Utiliza resíduos que seriam descartados, transformando um problema em solução. Reduz drasticamente o impacto ambiental da produção.",
      stats: "Redução significativa de descarte orgânico"
    },
    {
      icon: DollarSign,
      title: "Custo-benefício",
      description: "Uso de resíduos comuns torna a solução mais barata que carvão ativado comercial ou membranas avançadas.",
      stats: "Acessível para pequenas e médias indústrias"
    },
    {
      icon: Box,
      title: "Modularidade",
      description: "Permite reparo e substituição apenas dos módulos saturados, otimizando a manutenção e personalização do tratamento.",
      stats: "Manutenção otimizada e eficiente"
    },
    {
      icon: RotateCcw,
      title: "Potencial de Reúso",
      description: "Material orgânico saturado pode ser reutilizado como biocombustível ou material para aterro com volume e risco reduzidos.",
      stats: "Ciclo de vida estendido dos materiais"
    }
  ];

  return (
    <section id="vantagens" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        {/* Header with Image */}
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 items-center mb-12 sm:mb-16">
          <div>
            <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 bg-emerald-100 rounded-full mb-4 sm:mb-6">
              <Leaf className="size-4 sm:size-5 text-emerald-700" />
              <span className="text-sm sm:text-base text-emerald-900">Vantagens Inovadoras</span>
            </div>
            
            <h2 className="text-slate-900 mb-4 sm:mb-6">
              Por que escolher o BiCAR-M?
            </h2>
            
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Um sistema que une sustentabilidade ambiental, viabilidade econômica e flexibilidade operacional para revolucionar o tratamento de água produzida
            </p>
          </div>

          <div className="rounded-xl sm:rounded-2xl overflow-hidden shadow-2xl">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1666804830091-56ba0e22becf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaXJjdWxhciUyMGVjb25vbXklMjByZWN5Y2xpbmd8ZW58MXx8fHwxNzYzNTk0NzE1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Circular economy and recycling"
              className="w-full h-[250px] sm:h-full object-cover"
            />
          </div>
        </div>

        {/* Advantages Grid */}
        <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
          {advantages.map((advantage, index) => (
            <div
              key={index}
              className="group relative p-6 sm:p-8 rounded-xl sm:rounded-2xl bg-gradient-to-br from-white to-emerald-50/30 border-2 border-slate-200 hover:border-emerald-400 hover:shadow-xl transition-all duration-300"
            >
              {/* Icon */}
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg sm:rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform shadow-lg">
                <advantage.icon className="size-6 sm:size-7 text-white" />
              </div>

              {/* Content */}
              <h3 className="text-slate-900 mb-3 sm:mb-4">
                {advantage.title}
              </h3>
              
              <p className="text-sm sm:text-base text-slate-600 mb-3 sm:mb-4 leading-relaxed">
                {advantage.description}
              </p>

              {/* Stats Badge */}
              <div className="inline-flex items-center px-3 py-1.5 rounded-full bg-emerald-100 border border-emerald-200">
                <span className="text-xs sm:text-sm text-emerald-800">{advantage.stats}</span>
              </div>

              {/* Decorative Element */}
              <div className="absolute top-4 right-4 w-20 h-20 bg-emerald-100 rounded-full opacity-0 group-hover:opacity-20 blur-2xl transition-opacity" />
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-12 sm:mt-16 p-8 sm:p-10 rounded-xl sm:rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-center">
          <h3 className="text-white mb-3 sm:mb-4">
            Transformando Resíduos em Soluções
          </h3>
          <p className="text-sm sm:text-base lg:text-lg text-emerald-100 max-w-3xl mx-auto">
            O BiCAR-M representa uma nova abordagem para o tratamento de água, onde sustentabilidade e eficiência caminham juntas para criar um futuro mais limpo e acessível
          </p>
        </div>
      </div>
    </section>
  );
}