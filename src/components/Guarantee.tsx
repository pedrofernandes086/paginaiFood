import React from 'react';
import { CheckCircle, Clock } from 'lucide-react';

export default function Guarantee() {
  return (
    <section className="bg-gray-50 py-16 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <div className="bg-white p-6 md:p-12 rounded-2xl border border-gray-200 shadow-lg">
          <div className="flex justify-center mb-6 md:mb-8">
            <img 
              src="https://i.ibb.co/bgkZbKDH/Dz-CFJu0282483.webp"
              alt="Garantia"
              className="max-w-[120px] md:max-w-[150px] h-auto"
            />
          </div>
          
          <div className="mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Garantia incondicional de 15 dias
            </h2>
            
            {/* Texto para desktop */}
            <div className="hidden md:block bg-gray-50 p-6 rounded-lg border-l-4 border-red-600 mb-6">
              <p className="text-lg text-gray-700 leading-relaxed">
                Teste o conteúdo por 15 dias. Se não gostar ou achar que não é para você, devolvemos 100% do seu dinheiro. Sem perguntas.
              </p>
            </div>
            
            {/* Texto para mobile */}
            <div className="md:hidden space-y-4 mb-6">
              <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-red-600">
                <p className="text-lg font-semibold text-gray-900">✅ Teste por 15 dias</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-red-600">
                <p className="text-lg font-semibold text-gray-900">✅ Se não gostar, devolvemos tudo</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-red-600">
                <p className="text-lg font-semibold text-gray-900">✅ Sem letras miúdas</p>
              </div>
            </div>
          </div>
          
          <div className="flex flex-row justify-center items-center gap-4 md:gap-8 mb-8">
            <div className="text-center flex-1">
              <Clock size={24} className="text-red-600 mx-auto mb-2" />
              <h3 className="font-bold text-gray-900 text-sm md:text-base">15 Dias</h3>
              <p className="text-gray-600 text-xs md:text-sm">Para testar tudo</p>
            </div>
            <div className="text-center flex-1">
              <CheckCircle size={24} className="text-red-600 mx-auto mb-2" />
              <h3 className="font-bold text-gray-900 text-sm md:text-base">100% Seguro</h3>
              <p className="text-gray-600 text-xs md:text-sm">Devolução garantida</p>
            </div>
            <div className="text-center flex-1">
              <CheckCircle size={24} className="text-red-600 mx-auto mb-2" />
              <h3 className="font-bold text-gray-900 text-sm md:text-base">Sem Perguntas</h3>
              <p className="text-gray-600 text-xs md:text-sm">Processo simples</p>
            </div>
          </div>
          
          <button className="bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-8 md:px-12 rounded-lg text-lg md:text-xl transition-colors shadow-lg transform hover:scale-105 w-full md:w-auto">
            GARANTIR AGORA
          </button>
        </div>
      </div>
    </section>
  );
}