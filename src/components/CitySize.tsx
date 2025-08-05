import React from 'react';
import { MapPin, Building, Users, Smartphone, Instagram, Camera } from 'lucide-react';

export default function CitySize() {
  return (
    <section className="bg-gray-50 py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-16">
          📍 Independente de onde você mora, dá pra <span className="text-red-600">lucrar</span> — e eu te mostro <span className="text-red-600">como!</span>
        </h2>
        
        <div className="space-y-8">
          {/* Cidade Pequena */}
          <div className="bg-white p-6 md:p-8 rounded-lg w-full border-l-4 border-red-600 shadow-md">
            <div className="flex items-center mb-6">
              <MapPin size={32} className="text-red-600 mr-4" />
              <h3 className="text-xl font-bold text-gray-900">
                🏡 Mora em cidade pequena? Isso pode ser uma vantagem!
              </h3>
            </div>
            
            <div className="space-y-3 mb-6">
              <div className="flex items-center">
                <span className="text-green-600 mr-3">✅</span>
                <span className="text-gray-900">Menos concorrência</span>
              </div>
              <div className="flex items-center">
                <span className="text-green-600 mr-3">✅</span>
                <span className="text-gray-900">As pessoas valorizam mais o caseiro</span>
              </div>
              <div className="flex items-center">
                <span className="text-green-600 mr-3">✅</span>
                <span className="text-gray-900">Custos menores com entrega</span>
              </div>
              <div className="flex items-center">
                <span className="text-green-600 mr-3">✅</span>
                <span className="text-gray-900">Mais confiança por ser "da cidade"</span>
              </div>
            </div>
            
            <div className="bg-red-50 p-4 rounded-lg border-l-4 border-red-600">
              <div className="flex items-start">
                <Instagram size={24} className="text-red-600 mr-3 mt-1 flex-shrink-0" />
                <p className="text-gray-900 text-sm">
                  <strong>💡</strong> Mesmo que o iFood ainda não esteja ativo aí, você vai aprender a vender pelo WhatsApp e Instagram. A estrutura do curso funciona com ou sem aplicativo!
                </p>
              </div>
            </div>
          </div>
          
          {/* Cidade Grande */}
          <div className="bg-white p-6 md:p-8 rounded-lg w-full border-l-4 border-red-600 shadow-md">
            <div className="flex items-center mb-6">
              <Building size={32} className="text-red-600 mr-4" />
              <h3 className="text-xl font-bold text-gray-900">
                🏙️ Mora em cidade grande? Você vai se destacar no meio dos grandões!
              </h3>
            </div>
            
            <div className="space-y-3 mb-6">
              <div className="flex items-center">
                <span className="text-green-600 mr-3">✅</span>
                <span className="text-gray-900">Comida caseira com sabor de verdade</span>
              </div>
              <div className="flex items-center">
                <span className="text-green-600 mr-3">✅</span>
                <span className="text-gray-900">Preços acessíveis que quebram a concorrência</span>
              </div>
              <div className="flex items-center">
                <span className="text-green-600 mr-3">✅</span>
                <span className="text-gray-900">Cardápios criativos que ninguém mais tem</span>
              </div>
            </div>
            
            <div className="bg-red-50 p-4 rounded-lg border-l-4 border-red-600">
              <div className="flex items-start">
                <Camera size={24} className="text-red-400 mr-3 mt-1 flex-shrink-0" />
                <p className="text-gray-900 text-sm">
                  <strong>📸</strong> Você ainda aprende a usar fotos que chamam atenção, descrições que vendem e marketing que faz você subir no app — mesmo sendo nova.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}