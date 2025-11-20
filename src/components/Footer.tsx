import { Droplets, Mail, MessageCircle, MessageSquare } from "lucide-react";

export function Footer() {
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
    <footer className="bg-slate-900 text-white py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12 mb-8 sm:mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="flex items-center gap-2 mb-4 group"
            >
              <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Droplets className="size-6 text-white" />
              </div>
              <span className="text-lg sm:text-xl text-white">BiCAR-M</span>
            </button>
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed mb-4 sm:mb-6">
              Biofiltro Modular de Carbono Ativado e Biomassa - Uma solução inovadora e sustentável para purificação de água produzida, transformando resíduos orgânicos em tecnologia de ponta.
            </p>
            <div className="flex gap-3 sm:gap-4">
              <a
                href="https://wa.me/+5585997185488"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-slate-800 hover:bg-slate-700 flex items-center justify-center transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="size-5" />
              </a>
              <a
                href="mailto:eloquimicojr@gmail.com"
                className="w-10 h-10 rounded-lg bg-slate-800 hover:bg-slate-700 flex items-center justify-center transition-colors"
                aria-label="Email"
              >
                <Mail className="size-5" />
              </a>
              <button
                onClick={() => scrollToSection("contato")}
                className="w-10 h-10 rounded-lg bg-slate-800 hover:bg-slate-700 flex items-center justify-center transition-colors"
                aria-label="Mensagem"
              >
                <MessageSquare className="size-5" />
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white mb-3 sm:mb-4">
              Navegação
            </h3>
            <ul className="space-y-2 sm:space-y-3">
              <li>
                <button
                  onClick={() => scrollToSection("conceito")}
                  className="text-sm sm:text-base text-slate-400 hover:text-white transition-colors text-left"
                >
                  Conceito
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("estrutura")}
                  className="text-sm sm:text-base text-slate-400 hover:text-white transition-colors text-left"
                >
                  Estrutura
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("vantagens")}
                  className="text-sm sm:text-base text-slate-400 hover:text-white transition-colors text-left"
                >
                  Vantagens
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("proximos-passos")}
                  className="text-sm sm:text-base text-slate-400 hover:text-white transition-colors text-left"
                >
                  Próximos Passos
                </button>
              </li>
            </ul>
          </div>

          {/* Research Areas */}
          <div>
            <h3 className="text-white mb-3 sm:mb-4">
              Áreas de Pesquisa
            </h3>
            <ul className="space-y-2 sm:space-y-3">
              <li className="text-sm sm:text-base text-slate-400">
                Carvão Ativado
              </li>
              <li className="text-sm sm:text-base text-slate-400">
                Biomassa Funcionalizada
              </li>
              <li className="text-sm sm:text-base text-slate-400">
                Tratamento de Água
              </li>
              <li className="text-sm sm:text-base text-slate-400">
                Economia Circular
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 sm:pt-8 border-t border-slate-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-400 text-xs sm:text-sm text-center md:text-left">
              © 2025 BiCAR-M. Projeto científico de pesquisa e desenvolvimento.
            </p>
            <div className="flex flex-wrap justify-center gap-4 sm:gap-6 text-xs sm:text-sm">
              <a href="#" className="text-slate-400 hover:text-white transition-colors">
                Privacidade
              </a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors">
                Termos de Uso
              </a>
              <button
                onClick={() => scrollToSection("contato")}
                className="text-slate-400 hover:text-white transition-colors"
              >
                Contato
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}