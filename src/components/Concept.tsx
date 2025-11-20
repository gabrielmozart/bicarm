import { Lightbulb, Leaf, Recycle, Box } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Concept() {
  const features = [
    {
      icon: Recycle,
      title: "CARO",
      subtitle: "Carvão Ativado de Resíduo Orgânico",
      description: "Produção de carvão ativado com alta área de superfície a partir da pirólise de resíduos como cascas de coco, caroços de açaí ou bagaço de cana."
    },
    {
      icon: Leaf,
      title: "BFCE",
      subtitle: "Biomassa Funcionalizada para Contaminantes Emergentes",
      description: "Resíduos orgânicos tratados quimicamente ou termicamente para aumentar a capacidade de adsorver metais pesados e contaminantes emergentes."
    },
    {
      icon: Box,
      title: "Sistema Modular",
      subtitle: "Flexível e Personalizável",
      description: "Módulos filtrantes intercambiáveis que permitem personalização do tratamento para diferentes tipos de contaminantes."
    }
  ];

  return (
    <section id="conceito" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 bg-blue-100 rounded-full mb-4 sm:mb-6">
            <Lightbulb className="size-4 sm:size-5 text-blue-600" />
            <span className="text-sm sm:text-base text-blue-900">O Conceito Principal</span>
          </div>
          
          <h2 className="text-slate-900 mb-4 sm:mb-6 px-4">
            Inovação em Três Elementos
          </h2>
          
          <p className="text-base sm:text-lg text-slate-600 max-w-3xl mx-auto px-4">
            A inovação reside na integração de três elementos em um sistema modular, transformando resíduos orgânicos em uma solução sustentável para purificação de água
          </p>
        </div>

        {/* Image */}
        <div className="mb-12 sm:mb-16 rounded-xl sm:rounded-2xl overflow-hidden shadow-2xl">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1757065824225-76d339b10f43?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY3RpdmF0ZWQlMjBjYXJib24lMjBmaWx0ZXJ8ZW58MXx8fHwxNzYzNjA4MzQ5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Activated carbon filter"
            className="w-full h-[300px] sm:h-[400px] object-cover"
          />
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-6 sm:p-8 rounded-xl sm:rounded-2xl bg-gradient-to-br from-slate-50 to-blue-50/50 border border-slate-200 hover:shadow-xl hover:border-blue-300 transition-all duration-300"
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg sm:rounded-xl bg-blue-600 flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform">
                <feature.icon className="size-6 sm:size-7 text-white" />
              </div>
              
              <h3 className="text-slate-900 mb-2">
                {feature.title}
              </h3>
              
              <p className="text-sm sm:text-base text-blue-600 mb-3 sm:mb-4">
                {feature.subtitle}
              </p>
              
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Info Box */}
        <div className="mt-12 sm:mt-16 p-6 sm:p-8 rounded-xl sm:rounded-2xl bg-gradient-to-r from-blue-600 to-blue-700 text-white">
          <h3 className="text-white mb-3 sm:mb-4">
            Por que BiCAR-M?
          </h3>
          <p className="text-sm sm:text-base text-blue-100 leading-relaxed">
            O BiCAR-M (do inglês Biomass and Activated Carbon Residue - Modular) utiliza descartes orgânicos comuns de baixo custo (como cascas de coco, bagaço de cana, ou borra de café) como matéria-prima principal. Isso torna o sistema altamente sustentável e econômico, ideal para tratamento de água produzida em diferentes indústrias (petróleo e gás, alimentos, têxtil, etc.).
          </p>
        </div>
      </div>
    </section>
  );
}