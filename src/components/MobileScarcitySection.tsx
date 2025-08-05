import React from 'react';
import { Clock } from 'lucide-react';

export default function MobileScarcitySection() {
  return (
    <section className="bg-red-600 py-12 px-4">
      <div className="max-w-md mx-auto text-center text-white">
        {/* Título principal */}
        <div className="mb-6">
          <h2 className="text-3xl font-bold">
            ⚠️ Vagas Limitadas
          </h2>
        </div>
        
        {/* Subheadline */}
        <div className="mb-8">
          <p className="text-xl font-bold text-yellow-200 py-3 px-4 rounded-lg">
            ULTIMA VAGA COM DESCONTO!
          </p>
        </div>
        
        {/* Barra de progresso */}
        <div className="mb-6">
          <div className="w-full bg-red-200 rounded-full h-10 mb-3 relative overflow-hidden">
            <div 
              className="bg-red-700 h-10 rounded-full flex items-center justify-center text-white font-bold text-lg transition-all duration-1000" 
              style={{width: '90%'}}
            >
              90%
            </div>
          </div>
          <p className="text-lg font-semibold mb-6">
            90% das vagas com desconto já foram preenchidas
          </p>
        </div>
        
        {/* Texto adicional */}
        <div className="mb-8 space-y-3">
          <p className="text-sm">
            Após finalizar as vagas com desconto o valor voltará a ser <span className="text-yellow-400 font-bold">R$197</span>.
          </p>
          <p className="text-base">
            Clique abaixo para garantir sua vaga no preço promocional.
          </p>
        </div>
        
        {/* Botão CTA */}
        <div className="mb-8">
          <button className="bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-8 rounded-full text-xl transition-colors shadow-lg transform hover:scale-105 w-full max-w-xs">
            Quero a vaga
          </button>
        </div>
        
        {/* Ícones de segurança em linha horizontal */}
        <div className="mb-8 flex justify-center items-center space-x-8">
          <div className="text-center">
            <div className="text-2xl mb-1">🛡️</div>
            <p className="text-sm">Compra Segura</p>
          </div>
          <div className="text-center">
            <div className="text-2xl mb-1">✅</div>
            <p className="text-sm">Satisfação Garantida</p>
          </div>
          <div className="text-center">
            <div className="text-2xl mb-1">🔒</div>
            <p className="text-sm">Privacidade Protegida</p>
          </div>
        </div>
        
        {/* Rodapé de urgência */}
        <div className="flex flex-col items-center justify-center">
          <Clock size={24} className="text-yellow-400 mb-2" />
          <span className="text-yellow-400 font-normal text-sm">Restam apenas algumas horas!</span>
        </div>
      </div>
    </section>
  );
}