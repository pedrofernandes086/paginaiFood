import React from 'react';
import { Cookie, UtensilsCrossed, TrendingUp, Sandwich, Coffee, Wheat, Salad, Package, MapPin } from 'lucide-react';

const menuCategories = [
  {
    icon: Cookie,
    title: "🍰 Doces caseiros",
    description: "(brigadeiro gourmet, bolo no pote, pudim)",
    color: "from-red-400 to-red-600"
  },
  {
    icon: UtensilsCrossed,
    title: "🍛 Marmitas caseiras", 
    description: "(arroz, feijão, bife, strogonoff, escondidinho)",
    color: "from-red-400 to-red-600"
  },
  {
    icon: TrendingUp,
    title: "📈 Receitas virais",
    description: "(morango do amor, coxinha de 1kg, hot dog prensado, hambúrguer artesanal)",
    color: "from-red-400 to-red-600"
  },
  {
    icon: Sandwich,
    title: "🥟 Salgados variados",
    description: "(empada, pastel, quibe, enroladinho de salsicha)",
    color: "from-red-400 to-red-600"
  },
  {
    icon: Coffee,
    title: "🥤 Sucos detox e naturais",
    description: "(couve com limão, beterraba com laranja)",
    color: "from-red-400 to-red-600"
  },
  {
    icon: Wheat,
    title: "🥖 Pães e bolos simples",
    description: "pra café da manhã",
    color: "from-red-400 to-red-600"
  },
  {
    icon: Salad,
    title: "🥗 Pratos fitness acessíveis",
    description: "(frango, batata-doce, salada)",
    color: "from-red-400 to-red-600"
  },
  {
    icon: Package,
    title: "🍞 Kit lanche",
    description: "pra empresas e vizinhança",
    color: "from-red-400 to-red-600"
  },
  {
    icon: MapPin,
    title: "🍲 Comidas regionais",
    description: "(feijão tropeiro, baião de dois, mungunzá)",
    color: "from-red-400 to-red-600"
  }
];

export default function Menu() {
  return (
    <section className="bg-white py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-gray-900 text-center mb-4">
          O que você vai colocar no <span className="text-red-600">cardápio</span>
        </h2>
        
        <p className="text-xl text-center text-gray-700 mb-16">
          Receitas fáceis, lucrativas e que <span className="font-bold text-green-600">vendem muito!</span>
        </p>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {menuCategories.map((category, index) => {
            const IconComponent = category.icon;
            return (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow border border-gray-200">
                <div className={`bg-gradient-to-r ${category.color} w-16 h-16 rounded-full flex items-center justify-center mb-4`}>
                  <IconComponent size={32} className="text-white" />
                </div>
                <h3 className="font-bold text-gray-900 text-lg mb-2">
                  {category.title}
                </h3>
                <p className="text-gray-600">
                  {category.description}
                </p>
              </div>
            );
          })}
        </div>
        
        <div className="bg-gradient-to-r from-red-500 to-red-600 p-8 rounded-lg text-center text-white">
          <p className="text-xl font-bold mb-4">
            📦 Tudo pensado pra vender por delivery, com custo baixo e lucro direto no bolso.
          </p>
          <p className="text-lg">
            Receitas testadas e aprovadas por milhares de parceiros que já faturam com comida caseira!
          </p>
        </div>
      </div>
    </section>
  );
}