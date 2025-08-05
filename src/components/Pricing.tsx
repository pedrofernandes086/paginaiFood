import React from 'react';
import { Check, Shield, CheckCircle, Lock } from 'lucide-react';

export default function Pricing() {
  const studentAvatars = [
    "https://i.ibb.co/R5MtBvv/pauta48-foto3-1.webp",
    "https://i.ibb.co/qM7sbt7s/images.jpg",
    "https://i.ibb.co/yjYNzKJ/download-7.jpg",
    "https://i.ibb.co/0pDTv9LQ/download-6.jpg",
    "https://i.ibb.co/R43ZjjSN/download-5.jpg"
  ];

  const benefits = [
    "Acesso às receitas secretas que mais vendem",
    "Acesso imediato às aulas",
    "Todos os bônus já inclusos",
    "Certificado de conclusão",
    "Suporte direto pelo WhatsApp",
    "Grupo exclusivo com outras alunas",
    "Garantia total de 15 dias"
  ];

  return (
    <section id="oferta1" className="bg-white py-16 px-4">
      <div className="max-w-4xl mx-auto text-center">
        {/* Destaque das alunas */}
        <div className="mb-12">
          <div className="flex justify-center items-center mb-4 -space-x-2">
            {studentAvatars.map((avatar, index) => (
              <img 
                key={index}
                src={avatar}
                alt={`Aluna ${index + 1}`}
                className="w-16 h-16 rounded-full border-4 border-white object-cover"
              />
            ))}
          </div>
          <p className="text-xl font-bold text-gray-900">
            👩‍🍳 +18 mil parceiros cadastrados
          </p>
        </div>

        {/* Título principal */}
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
            Preço promocional
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold text-red-600">
            por tempo limitado!
          </h3>
        </div>

        {/* Lista de benefícios */}
        <div className="bg-gray-50 p-8 rounded-2xl border border-gray-200 mb-8">
          <div className="grid md:grid-cols-2 gap-4 mb-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-center text-left">
                <Check size={20} className="text-red-600 mr-3 flex-shrink-0" />
                <span className="text-gray-900">{benefit}</span>
              </div>
            ))}
          </div>

          {/* Bloco de preço */}
          <div className="mb-8">
            <p className="text-xl text-gray-600 mb-4">
              DE <span className="line-through text-red-600">R$197</span> POR APENAS:
            </p>
            
            <div className="mb-6">
              <div className="bg-green-600 text-white py-4 px-8 rounded-lg inline-block mb-4">
                <span className="text-4xl font-bold">R$ 37,90 à vista</span>
              </div>
              <p className="text-2xl text-gray-900">
                ou 4x de R$ 9,48 no cartão
              </p>
            </div>
          </div>

<button
  onClick={() => {
    window.open("https://pay.kirvano.com/6ed4e104-c74c-4656-aa80-a7b2ab20ef71", "_blank");
  }}
  className="bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-8 rounded-lg text-xl transition-colors shadow-lg transform hover:scale-105 w-full md:w-auto mb-8 block text-center"
>
  QUERO COMEÇAR A LUCRAR!
</button>



          {/* Ícones de segurança */}
          <div className="flex flex-row items-center justify-center space-x-4 md:space-x-8">
            <div className="flex flex-col items-center">
              <Shield size={24} className="text-green-500 mb-2" />
              <span className="text-xs md:text-sm text-gray-600">🛡️ Compra Segura</span>
            </div>
            <div className="flex flex-col items-center">
              <CheckCircle size={24} className="text-green-500 mb-2" />
              <span className="text-xs md:text-sm text-gray-600">✅ Satisfação Garantida</span>
            </div>
            <div className="flex flex-col items-center">
              <Lock size={24} className="text-green-500 mb-2" />
              <span className="text-xs md:text-sm text-gray-600">🔒 Privacidade Protegida</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
