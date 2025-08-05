import React from 'react';
import { Smartphone, BookOpen, Rocket, MessageCircle } from 'lucide-react';

const steps = [
  {
    icon: Smartphone,
    title: "Passo 1 – Ative seu delivery",
    bgColor: "bg-white",
    textColor: "text-gray-900",
    borderColor: "border-red-600",
    items: [
      "Aprenda a se cadastrar nos apps",
      "Siga o passo a passo pronto pra configurar tudo",
      "Use só o celular e o que você já tem em casa"
    ]
  },
  {
    icon: BookOpen,
    title: "Passo 2 – Escolha receitas validadas e monte seu cardápio",
    bgColor: "bg-gray-50",
    textColor: "text-gray-900",
    borderColor: "border-red-600",
    items: [
      "Selecione pratos prontos que já vendem muito",
      "Use o modelo de cardápio e fotos que você vai receber",
      "Só copiar, ajustar o nome e começar"
    ]
  },
  {
    icon: Rocket,
    title: "Passo 3 – Publique e comece a vender",
    bgColor: "bg-white",
    textColor: "text-gray-900",
    borderColor: "border-red-600",
    items: [
      "Suba o cardápio nos apps com nosso guia",
      "Use descrições e imagens que já deram certo",
      "Comece a receber pedidos com estratégia pronta"
    ]
  },
  {
    icon: MessageCircle,
    title: "Passo 4 – Divulgue no WhatsApp e receba mais pedidos",
    bgColor: "bg-gray-50",
    textColor: "text-gray-900",
    borderColor: "border-red-600",
    items: [
      "Envie as imagens e textos que já preparamos pra você",
      "Use a mesma tática que nossas alunas usaram pra lotar o delivery",
      "Conquiste clientes sem gastar com anúncio"
    ]
  }
];

export default function WhatYouLearn() {
  return (
    <section className="bg-white py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-gray-900 text-center mb-4">
          O que vai <span className="text-red-600">aprender</span>
        </h2>
        
        <p className="text-xl text-center text-gray-600 mb-16">
          4 passos para sair do zero e lucrar ainda hoje com seu negócio!
        </p>
        
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {steps.map((step, index) => {
            const IconComponent = step.icon;
            return (
              <div key={index} className={`${step.bgColor} p-8 rounded-lg shadow-lg border-l-4 ${step.borderColor}`}>
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center mr-4">
                    <IconComponent size={32} className="text-white" />
                  </div>
                  <h3 className={`text-xl font-bold ${step.textColor}`}>
                    {step.title}
                  </h3>
                </div>
                
                <div className="space-y-3">
                  {step.items.map((item, itemIndex) => (
                    <div key={itemIndex} className="flex items-start">
                      <span className="text-red-600 mr-3 mt-1">▶</span>
                      <p className={`${step.textColor} leading-relaxed`}>
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="text-center">
          <button className="bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-12 rounded-lg text-xl transition-colors shadow-lg transform hover:scale-105">
            EU QUERO APRENDER
          </button>
        </div>
      </div>
    </section>
  );
}