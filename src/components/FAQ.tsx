import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const faqData = [
  {
    question: "❓Preciso ter CNPJ pra começar a vender pelo iFood?",
    answer: "Não! Você pode começar como pessoa física (CPF) na maioria dos aplicativos. No curso, eu ensino exatamente como se cadastrar e, quando necessário, como abrir um MEI de forma simples e gratuita."
  },
  {
    question: "❓Preciso ter um restaurante ou estrutura profissional?",
    answer: "De jeito nenhum! Você vai trabalhar da sua própria cozinha, com os utensílios que já tem em casa. O curso mostra como organizar tudo de forma eficiente sem gastar nada a mais."
  },
  {
    question: "❓Funciona pra quem nunca vendeu nada na vida?",
    answer: "Sim! O método foi criado pensando especialmente em mulheres que nunca tiveram um negócio próprio. Tudo é explicado do zero, passo a passo, de forma simples e clara."
  },
  {
    question: "❓Eu vou precisar aparecer ou gravar vídeos?",
    answer: "Não! Você só precisa tirar fotos dos seus pratos (e eu ensino como fazer isso com o celular). Não precisa aparecer, fazer stories ou gravar vídeos. O foco é na comida!"
  },
  {
    question: "❓Em quanto tempo posso começar a vender?",
    answer: "Em média, nossas alunas conseguem fazer o primeiro pedido entre 3 a 7 dias após começar o curso. Tudo depende do seu ritmo, mas o processo é bem rápido!"
  },
  {
    question: "❓O curso é online? Posso assistir do celular?",
    answer: "Sim! O curso é 100% online e você pode assistir de qualquer dispositivo - celular, tablet ou computador. As aulas ficam disponíveis 24h por dia, pra sempre."
  },
  {
    question: "❓Como funciona a garantia?",
    answer: "Você tem 15 dias para testar todo o conteúdo. Se não gostar ou achar que não é pra você, é só pedir o reembolso que devolvemos 100% do valor, sem questionamentos."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-gray-50 py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-gray-900 text-center mb-16">
          Perguntas <span className="text-red-600">Frequentes</span>
        </h2>
        
        <div className="space-y-4 mb-12">
          {faqData.map((faq, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200">
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full p-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <h3 className="font-bold text-gray-900 text-lg pr-4">
                  {faq.question}
                </h3>
                {openIndex === index ? (
                  <ChevronUp size={24} className="text-red-600 flex-shrink-0" />
                ) : (
                  <ChevronDown size={24} className="text-red-600 flex-shrink-0" />
                )}
              </button>
              
              {openIndex === index && (
                <div className="px-6 pb-6">
                  <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-red-600">
                    <p className="text-gray-700 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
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