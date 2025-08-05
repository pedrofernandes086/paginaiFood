import React from 'react';
import { Gift, BookOpen, Camera, Users, Star } from 'lucide-react';

const bonuses = [
  {
    icon: BookOpen,
    title: "Cardápio Pronto",
    description: "20 receitas virais já testadas",
    value: "R$127,90"
  },
  {
    icon: Camera,
    title: "Modelos de fotos e descrições",
    description: "para o app",
    value: "R$147,00"
  },
  {
    icon: Users,
    title: "Grupo VIP das alunas",
    description: "no WhatsApp",
    value: "R$47,00"
  },
  {
    icon: Star,
    title: "Mini-aula",
    description: "Como conseguir 10 avaliações 5 estrelas nos primeiros dias",
    value: "R$67,00"
  }
];

export default function Bonuses() {
  return (
    <section className="bg-gray-50 py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            🎁 Bônus exclusivos somente hoje
          </h2>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {bonuses.map((bonus, index) => {
            const IconComponent = bonus.icon;
            return (
              <div key={index} className="bg-white p-6 rounded-lg border border-gray-200 text-center hover:shadow-lg transition-shadow">
                <div className="bg-red-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <IconComponent size={32} className="text-white" />
                </div>
                <h3 className="font-bold text-gray-900 text-lg mb-2">
                  {bonus.title}
                </h3>
                <p className="text-gray-700 mb-4">
                  {bonus.description}
                </p>
                <div className="mt-3 text-center">
                  <p className="text-gray-700 font-medium text-base line-through relative">
                    {bonus.value}
                  </p>
                  <p className="text-red-600 font-bold text-lg mt-1">
                    Agora por R$0
                  </p>
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="text-center">
          <div className="bg-gradient-to-r from-green-500 to-green-600 p-6 rounded-lg text-white mb-8">
            <p className="text-2xl font-bold mb-2">
              Você vai economizar R$388,90
            </p>
            <p className="text-lg">
              e ainda garantir todos os bônus sem pagar nada a mais!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}