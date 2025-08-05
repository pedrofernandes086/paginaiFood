import React from 'react';
import { CreditCard, Clock, Target } from 'lucide-react';

export default function PricingRepeat() {
  return (
    <section className="bg-white py-16 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">
          Você ainda pode entrar por apenas:
        </h2>
        
        <div className="bg-gray-50 p-8 rounded-2xl border border-gray-200 mb-8">
          <div className="text-5xl font-bold text-green-600 mb-4">
            R$37,90 à vista ou 4x de R$9,48
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 my-8">
            <div className="flex items-center justify-center">
              <span className="text-gray-900">🕐 Acesso imediato e vitalício</span>
            </div>
            <div className="flex items-center justify-center">
              <span className="text-gray-900">🎯 Comece hoje e já tenha sua comida no app em poucos dias</span>
            </div>
            <div className="flex items-center justify-center">
              <span className="text-gray-900">💳 Pagamento 100% seguro</span>
            </div>
          </div>
          
          <button
  onClick={() => {
    window.open("https://pay.kirvano.com/6ed4e104-c74c-4656-aa80-a7b2ab20ef71", "_blank");
  }}
  className="bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-12 rounded-lg text-xl transition-colors shadow-lg transform hover:scale-105 w-full md:w-auto"
>
  EU QUERO ESSA TRANSFORMAÇÃO
</button>

        </div>
        
        <div className="bg-red-600 text-white py-3 px-6 rounded-full inline-block">
          <span className="font-bold">⚡ ÚLTIMAS HORAS DA PROMOÇÃO</span>
        </div>
      </div>
    </section>
  );
}