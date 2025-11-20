import { Layers, Filter, Droplet, Sparkles } from "lucide-react";

export function Structure() {
  const modules = [
    {
      number: "01",
      icon: Filter,
      title: "Módulo de Pré-filtração",
      subtitle: "Remoção de Sólidos e Óleos",
      material: "Fibra de coco não processada e serragem bruta",
      function: "Remover sólidos suspensos de maior tamanho e adsorver óleos e graxas livres através da característica lipofílica de certas fibras.",
      color: "from-amber-500 to-orange-500"
    },
    {
      number: "02",
      icon: Droplet,
      title: "Módulo de Adsorção",
      subtitle: "Contaminantes Orgânicos",
      material: "Carvão Ativado de Resíduo Orgânico (CARO)",
      function: "Adsorver grandes quantidades de matéria orgânica dissolvida, VOCs e outros poluentes industriais, funcionando como o principal 'limpador' da água produzida.",
      color: "from-blue-500 to-cyan-500"
    },
    {
      number: "03",
      icon: Sparkles,
      title: "Módulo de Bioadsorção Seletiva",
      subtitle: "Contaminantes Emergentes e Metais",
      material: "Biomassa Funcionalizada (BFCE)",
      function: "Tratamento de polimento, removendo contaminantes mais difíceis como metais pesados, antibióticos e outros contaminantes emergentes.",
      color: "from-emerald-500 to-teal-500"
    }
  ];

  return (
    <section id="estrutura" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-slate-50 scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 bg-white rounded-full border border-slate-200 mb-4 sm:mb-6">
            <Layers className="size-4 sm:size-5 text-slate-700" />
            <span className="text-sm sm:text-base text-slate-700">Estrutura e Funcionamento</span>
          </div>
          
          <h2 className="text-slate-900 mb-4 sm:mb-6 px-4">
            Sistema de Leito Fixo em Três Estágios
          </h2>
          
          <p className="text-base sm:text-lg text-slate-600 max-w-3xl mx-auto px-4">
            O purificador BiCAR-M é uma coluna de leito fixo composta por até três estágios principais, cada um especializado em um tipo específico de contaminante
          </p>
        </div>

        {/* Modules */}
        <div className="space-y-6 sm:space-y-8">
          {modules.map((module, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-xl sm:rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300"
            >
              {/* Gradient Bar */}
              <div className={`absolute left-0 top-0 bottom-0 w-1.5 sm:w-2 bg-gradient-to-b ${module.color}`} />
              
              <div className="p-6 sm:p-8 pl-8 sm:pl-10">
                <div className="flex flex-col lg:flex-row gap-6 sm:gap-8">
                  {/* Left Side - Icon and Number */}
                  <div className="flex lg:flex-col items-center lg:items-start gap-4 lg:gap-6">
                    <div className={`relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl sm:rounded-2xl bg-gradient-to-br ${module.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                      <module.icon className="size-8 sm:size-10 text-white" />
                      <div className="absolute -top-1 -right-1 sm:-top-2 sm:-right-2 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-slate-900 text-white flex items-center justify-center text-xs">
                        {module.number}
                      </div>
                    </div>
                  </div>

                  {/* Right Side - Content */}
                  <div className="flex-1">
                    <h3 className="text-slate-900 mb-2">
                      {module.title}
                    </h3>
                    
                    <p className={`text-sm sm:text-base bg-gradient-to-r ${module.color} bg-clip-text text-transparent mb-4 sm:mb-6`}>
                      {module.subtitle}
                    </p>

                    <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
                      <div>
                        <div className="text-xs sm:text-sm text-slate-500 mb-2">
                          Material Utilizado
                        </div>
                        <p className="text-sm sm:text-base text-slate-700">
                          {module.material}
                        </p>
                      </div>
                      
                      <div>
                        <div className="text-xs sm:text-sm text-slate-500 mb-2">
                          Função Principal
                        </div>
                        <p className="text-sm sm:text-base text-slate-700">
                          {module.function}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Info Box */}
        <div className="mt-8 sm:mt-12 p-4 sm:p-6 rounded-lg sm:rounded-xl bg-blue-50 border-l-4 border-blue-500">
          <p className="text-sm sm:text-base text-slate-700">
            <span className="text-slate-900">Modularidade:</span> Diferentes combinações de módulos podem ser usadas para tratar águas produzidas com perfis de contaminação distintos, permitindo reparo e substituição apenas dos módulos saturados.
          </p>
        </div>
      </div>
    </section>
  );
}