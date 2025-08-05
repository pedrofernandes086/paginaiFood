import React from 'react';
import { Users, Award, Heart } from 'lucide-react';

export default function Teacher() {
  return (
    <section className="bg-gray-50 py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-gray-900 text-center mb-16">
          👩🏽‍💼 Conheça: <span className="text-red-600">Regina Volpato</span>
        </h2>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  Regina Volpato
                </h3>
                <p className="text-lg text-red-600 font-semibold mb-4">
                  CEO do iFood
                </p>
              </div>
              
              <div className="bg-gray-50 p-6 rounded-lg border-l-4 border-red-600 mb-8">
                <p className="text-lg text-gray-700 leading-relaxed italic">
                  "Criamos esse conteúdo para ajudar quem quer começar seu delivery com o pé direito."
                </p>
              </div>
              
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center bg-gray-50 p-4 rounded-lg">
                  <Users size={32} className="text-red-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-gray-900 mb-2">1500+</div>
                  <div className="text-sm text-gray-600 leading-tight">
                    Parceiros<br />ativos
                  </div>
                </div>
                <div className="text-center bg-gray-50 p-4 rounded-lg">
                  <Award size={32} className="text-red-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-gray-900 mb-2">10+</div>
                  <div className="text-sm text-gray-600 leading-tight">
                    Anos de<br />experiência
                  </div>
                </div>
                <div className="text-center bg-gray-50 p-4 rounded-lg">
                  <Heart size={32} className="text-red-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-gray-900 mb-2">100%</div>
                  <div className="text-sm text-gray-600 leading-tight">
                    Dedicação
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="order-1 lg:order-2 text-center">
            <div className="relative inline-block">
              <img 
                src="https://i.ibb.co/TBj4Gt3S/regina-volpato-696x464.jpg"
                alt="Camila Duarte"
                className="w-80 h-96 object-cover rounded-2xl shadow-2xl"
              />
              <div className="absolute -inset-1 bg-gradient-to-r from-red-600 to-red-700 rounded-2xl blur opacity-25"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}