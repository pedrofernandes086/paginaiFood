import React, { useEffect, useRef } from 'react';

export default function Header() {
  const playerContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (playerContainerRef.current) {
      playerContainerRef.current.innerHTML = `
        <vturb-smartplayer
          id="vid-688ce588046e088eb8781ac6"
          style="display: block; width: 100%;">
        </vturb-smartplayer>
      `;

      const script = document.createElement('script');
      script.src = 'https://scripts.converteai.net/d9cc67f4-9552-42b3-9ad8-76eccb22b195/players/688ce588046e088eb8781ac6/v4/player.js';
      script.async = true;
      playerContainerRef.current.appendChild(script);
    }
  }, []);

  return (
    <section className="bg-white">
      <img 
        src="https://i.ibb.co/PvcgVs7v/Sem-nome-649-x-366-px.png" 
        alt="Cozinheira iFood" 
        className="w-full h-auto block"
      />

      <h1 className="text-[1.45rem] font-bold text-center p-4 text-gray-900 leading-tight">
        Transforme sua comida caseira em<br />
        um delivery de sucesso<br />
        e fature até <span className="text-[#E1191F]">R$5.000 por mês</span><br />
        sem sair de casa.
      </h1>

      <p className="text-base text-center leading-6 px-4 pb-4 text-gray-700">
        Aprenda o <strong>passo a passo</strong> para vender pelo <strong>iFood</strong>, mesmo que você <em>nunca tenha vendido nada online</em> e não tenha CNPJ.
      </p>

      {/* 🎯 PLAYER VAI AQUI */}
      <div
        ref={playerContainerRef}
        className="w-full max-w-[420px] mx-auto my-6"
      />

      <div className="text-center mb-8">
        <a 
          href="#formulario" 
          className="bg-green-500 hover:bg-green-600 text-white py-4 px-6 rounded-lg font-bold text-base no-underline inline-block w-[90%] max-w-[320px] transition-colors"
        >
          ATIVAR MEU DELIVERY AGORA
        </a>
      </div>
    </section>
  );
}
