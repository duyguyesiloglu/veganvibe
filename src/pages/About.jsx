import React from 'react';
import veganvibe from "../assets/veganvibe.png";

export default function About() {
  return (
    <div className="bg-white min-h-screen">
      <section className="max-w-[1000px] mx-auto pt-16 pb-10 px-4">
        <h2 className="text-5xl font-serif font-light text-stone-800 text-center tracking-tight leading-tight">
          Sürdürülebilir Bir Mutfak, <br />
          <span className="italic">Samimi Bir Hikaye.</span>
        </h2>
        <div className="w-20 h-[1px] bg-[#84cc16] mx-auto mt-10"></div>
      </section>

      
      <section className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center px-8 pb-24">
        <div className="relative group">
          <div className="absolute -inset-4 bg-stone-30 rounded-[40px] -z-10 group-hover:bg-stone-100 transition-colors"></div>
          <img 
            src={veganvibe} 
            alt="The Barnie's Club" 
            className="w-full h-[500px] object-cover rounded-[32px] shadow-sm"
          />
        </div>
        <div className="flex flex-col gap-8">
          <div className="space-y-6">
            <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-[#84cc16]">Biz Kimiz?</h3>
            <p className="text-xl text-stone-600 leading-relaxed font-light">
              <strong className="text-stone-900 font-bold">VeganVibe</strong>, bir mutfaktan daha fazlası; doğaya, canlılara ve tabağımıza koyduğumuz her bir malzemeye duyduğumuz saygının bir yansımasıdır.
            </p>
            <p className="text-stone-500 leading-loose">
              Amacımız, bitki bazlı mutfağın sınırlarını zorlayarak estetik ve lezzeti bir araya getirmek. Mevsimsel döngülere saygı duyan, atıksız mutfak prensiplerini benimseyen ve sürdürülebilirliği bir zorunluluktan ziyade bir sanat formu olarak gören bir topluluk inşa ediyoruz. Burada her tarif, daha bilinçli bir geleceğe bırakılmış bir izdir.
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-6 mt-4">
            <div className="p-6 bg-stone-50 rounded-2xl">
              <span className="text-2xl mb-3 block">🌿</span>
              <h4 className="font-bold text-stone-900 mb-2 text-sm">Bitki Bazlı</h4>
              <p className="text-xs text-stone-400">Tamamen vegan ve doğal içeriklerle hazırlanan tarifler.</p>
            </div>
            <div className="p-6 bg-stone-50 rounded-2xl">
              <span className="text-2xl mb-3 block">🤝</span>
              <h4 className="font-bold text-stone-900 mb-2 text-sm">Topluluk</h4>
              <p className="text-xs text-stone-400">İmece usulü paylaşım ve ortak öğrenme kültürü.</p>
            </div>
          </div>
        </div>
      </section>
      
    </div>
  );
}