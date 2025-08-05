import React from 'react';
import { Check, Heart, Home, Clock, TrendingUp, Shield, Users } from 'lucide-react';

const benefits = [
  { icon: Heart, text: "Você já cozinha todos os dias — agora vai ganhar por isso." },
  { icon: Home, text: "Não precisa de restaurante, nem ponto comercial." },
  { icon: Shield, text: "Comece com o que você já tem em casa." },
  { icon: Clock, text: "Faça pelo menos R$1.300 trabalhando 2 horas por dia." },
  { icon: TrendingUp, text: "Aprenda a montar um cardápio irresistível e vender todos os dias." },
  { icon: Check, text: "Você só cozinha quando o pedido é feito — nada de desperdício ou comida sobrando." },
  { icon: Users, text: "Ideal para mulheres que querem mais liberdade, tempo com os filhos e renda própria." }
];

export default function Benefits() {
  return (
    <section className="bg-gray-50 py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-gray-900 text-center mb-12">
          Porque devo entrar para o <span className="text-red-600">ifood</span>?
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {benefits.map((benefit, index) => {
            const IconComponent = benefit.icon;
            return (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow border-l-4 border-red-600">
                <div className="flex items-start space-x-4">
                  <div className="bg-red-600 p-3 rounded-full flex-shrink-0">
                    <IconComponent size={24} className="text-white" />
                  </div>
                  <div>
                    <span className="text-gray-900 font-semibold text-lg leading-relaxed">
                      {benefit.text}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="text-center">
          <button className="bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-12 rounded-lg text-xl transition-colors shadow-lg transform hover:scale-105">
            QUERO COMEÇAR AGORA
          </button>
        </div>
      </div>
    </section>
  );
}