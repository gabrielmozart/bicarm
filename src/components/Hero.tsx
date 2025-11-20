import { ArrowDown, Droplets } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1601436155223-9b6f9c287cd1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXRlciUyMGZpbHRyYXRpb24lMjBsYXllcnMlMjBhYnN0cmFjdHxlbnwxfHx8fDE3NjM2NTYyMTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Water filtration process with layers"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-blue-900/80 via-blue-900/70 to-slate-900/90" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
        <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 bg-blue-500/20 backdrop-blur-sm rounded-full border border-blue-400/30 mb-6 sm:mb-8">
          <Droplets className="size-4 sm:size-5 text-blue-300" />
          <span className="text-sm sm:text-base text-blue-200">Inovação em Purificação de Água</span>
        </div>

        <h1 className="text-white mb-4 sm:mb-6 max-w-4xl mx-auto">
          BiCAR-M
        </h1>
        
        <p className="text-lg sm:text-xl lg:text-2xl text-blue-100 mb-6 sm:mb-8 max-w-3xl mx-auto px-4">
          Biofiltro Modular de Carbono Ativado e Biomassa
        </p>

        <p className="text-base sm:text-lg text-blue-200/90 mb-8 sm:mb-12 max-w-3xl mx-auto leading-relaxed px-4">
          Sistema de purificação modular e descentralizado que transforma resíduos orgânicos em tecnologia sustentável para tratamento de água produzida
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center px-4">
          <button
            onClick={() => scrollToSection("conceito")}
            className="inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors shadow-lg shadow-blue-900/50"
          >
            Conheça o Projeto
            <ArrowDown className="ml-2 size-4 sm:size-5" />
          </button>
          <button
            onClick={() => scrollToSection("vantagens")}
            className="inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors backdrop-blur-sm border border-white/20"
          >
            Ver Vantagens
          </button>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce hidden sm:block">
          <ArrowDown className="size-6 text-blue-300" />
        </div>
      </div>
    </div>
  );
}