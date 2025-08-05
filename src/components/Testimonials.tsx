import React, { useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { ChevronLeft, ChevronRight } from 'lucide-react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const testimonials = [
  {
    name: "Larissa",
    age: "62 anos",
    location: "MG",
    text: "Achei que por ser do interior ninguém ia comprar. Mas com o curso do iFood, consegui montar meu delivery e hoje vendo todos os dias.",
    avatar: "https://i.ibb.co/Nn3NV9dD/images.jpg"
  },
  {
    name: "Gisele",
    age: "58 anos",
    location: "BA", 
    text: "Nunca imaginei empreender, ainda mais em cidade pequena. Mas com o suporte do curso, tive toda a ajuda pra começar.",
    avatar: "https://i.ibb.co/1JrMFjBT/images-1.jpg"
  },
  {
    name: "Maria",
    age: "60 anos",
    location: "SP",
    text: "Com o passo a passo do curso, subi meu cardápio em 2 dias. Já recebi meus primeiros pedidos.",
    avatar: "https://i.ibb.co/LmC6B2w/image-processing20210723-5162-v8v3gg.jpg"
  },
  {
    name: "Camila",
    age: "32 anos",
    location: "RJ",
    text: "Eu achava que só dava certo pra quem já vendia. Mas o curso mostrou que qualquer um pode começar com o celular.",
    avatar: "https://i.ibb.co/SDXpFwFn/image-card-03.webp"
  },
  {
    name: "João",
    age: "40 anos",
    location: "PE",
    text: "Consegui sair do desemprego. Hoje tenho meu delivery de salgados e faço minha própria renda.",
    avatar: "https://i.ibb.co/QjXGcnNz/image-card-04.webp"
  },
  {
    name: "Rafaela",
    age: "38 anos",
    location: "PR",
    text: "Montei meu delivery de casa mesmo, só com o que já tinha na cozinha. Tudo graças ao curso do iFood.",
    avatar: "https://i.ibb.co/JwmKhN2R/image-card-07.webp"
  }
];

export default function Testimonials() {
  return (
    <section className="depoimentos py-8 px-4" style={{ backgroundColor: '#8B0000' }}>
      <div className="max-w-6xl mx-auto">
        <h2 className="titulo text-2xl font-bold text-white text-center mb-8">
          O que nossos <span className="text-red-200">alunos</span> dizem sobre o curso do iFood
        </h2>
        
        <div className="swiper mySwiper">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={20}
            slidesPerView={1}
            navigation={{
              nextEl: '.swiper-button-next',
              prevEl: '.swiper-button-prev',
            }}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
            }}
            breakpoints={{
              640: {
                slidesPerView: 1.2,
                spaceBetween: 20,
              },
              768: {
                slidesPerView: 2,
                spaceBetween: 30,
              },
              1024: {
                slidesPerView: 2.5,
                spaceBetween: 30,
              },
            }}
            className="pb-12"
          >
            {testimonials.map((testimonial, index) => (
              <SwiperSlide key={index}>
                <div className="card bg-white rounded-lg p-4 shadow-lg h-full">
                  <img 
                    src={testimonial.avatar} 
                    alt={testimonial.name}
                    className="w-full h-48 object-cover rounded-lg mb-4"
                  />
                  
                  <p className="texto text-gray-900 font-bold mb-3 leading-relaxed">
                    💬 "{testimonial.text}"
                  </p>
                  
                  <span className="nome text-gray-600 text-sm">
                    — {testimonial.name}, {testimonial.age} — {testimonial.location}
                  </span>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          
          {/* Custom Navigation buttons */}
          <div className="swiper-button-next !text-white !text-2xl after:!content-[''] flex items-center justify-center">
            <ChevronRight size={24} className="text-white" />
          </div>
          <div className="swiper-button-prev !text-white !text-2xl after:!content-[''] flex items-center justify-center">
            <ChevronLeft size={24} className="text-white" />
          </div>
        </div>
        
        <div className="text-center mt-8">
          <button className="bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-12 rounded-lg text-xl transition-colors shadow-lg transform hover:scale-105">
            QUERO TER ESSE RESULTADO
          </button>
        </div>
      </div>
    </section>
  );
}