import React, { useState, useRef } from 'react';
import { supabase } from "../supabaseClient";
import { useNavigate } from "react-router-dom";
import { ChevronRight, ChevronLeft, Image as ImageIcon } from 'lucide-react';

export default function WriteArticle() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  
  const [formData, setFormData] = useState({
    title: '', authorName: '', type: 'Blog', category: 'Tarif', readTime: '', content: ''
  });

  const handlePublish = async () => {
    if (!formData.title || !formData.content) return alert("Başlık ve içerik zorunludur!");
    setLoading(true);
    try {
      let finalImageUrl = 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=1000';
      
      if (selectedImage) {
        const fileName = `${Math.random()}.${selectedImage.name.split('.').pop()}`;
        const { error: upError } = await supabase.storage.from('images').upload(fileName, selectedImage);
        if (upError) throw upError;
        finalImageUrl = supabase.storage.from('images').getPublicUrl(fileName).data.publicUrl;
      }

      const { error } = await supabase.from('articles').insert([{ 
        ...formData, 
        author_name: formData.authorName || 'the Barnie\'s Club',
        publish_date: new Date().toISOString().split('T')[0],
        image_url: finalImageUrl 
      }]);

      if (error) throw error;
      navigate("/");
    } catch (err) { alert(err.message); } finally { setLoading(false); }
  };

  return (
    <div className="max-w-3xl mx-auto py-16 px-6 font-sans">
      <div className="flex justify-center gap-4 mb-12">
        {[1, 2, 3].map(s => (
          <div key={s} className={`h-1.5 w-12 rounded-full ${currentStep >= s ? 'bg-[#84cc16]' : 'bg-stone-100'}`} />
        ))}
      </div>

      <div className="bg-white p-10 rounded-[32px] border border-stone-100 shadow-sm">
        {currentStep === 1 && (
          <div className="space-y-6 animate-in fade-in">
            <h2 className="text-2xl font-serif font-bold italic">Ne Paylaşmak İstersin?</h2>
            <div className="grid grid-cols-2 gap-4">
              {['Blog', 'Recipe'].map(t => (
                <button key={t} onClick={() => setFormData({...formData, type: t})} className={`p-8 rounded-2xl border-2 transition-all ${formData.type === t ? 'border-[#84cc16] bg-lime-50' : 'border-stone-50'}`}>
                  <span className="font-black text-[10px] uppercase tracking-widest">{t === 'Blog' ? 'Blog Yazısı' : 'Yemek Tarifi'}</span>
                </button>
              ))}
            </div>
            <input type="text" placeholder="Başlık" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full p-4 bg-stone-50 rounded-xl outline-none" />
          </div>
        )}

        {currentStep === 2 && (
          <div className="space-y-6 animate-in fade-in">
            <textarea rows="6" placeholder="Hikayeni veya tarifini buraya yaz..." value={formData.content} onChange={e => setFormData({...formData, content: e.target.value})} className="w-full p-6 bg-stone-50 rounded-2xl outline-none" />
            <div className="grid grid-cols-2 gap-4">
              <input type="text" placeholder="Yazar Adı" value={formData.authorName} onChange={e => setFormData({...formData, authorName: e.target.value})} className="p-4 bg-stone-50 rounded-xl outline-none text-sm" />
              <input type="number" placeholder="Süre (Dk)" value={formData.readTime} onChange={e => setFormData({...formData, readTime: e.target.value})} className="p-4 bg-stone-50 rounded-xl outline-none text-sm" />
            </div>
          </div>
        )}

        {currentStep === 3 && (
          <div className="text-center space-y-6 animate-in zoom-in-95">
            <div className="py-12 border-2 border-dashed border-stone-100 rounded-[32px] bg-stone-50">
              <input type="file" ref={fileInputRef} onChange={e => setSelectedImage(e.target.files[0])} className="hidden" />
              <button onClick={() => fileInputRef.current.click()} className="flex flex-col items-center mx-auto gap-3 text-stone-400 hover:text-[#84cc16]">
                <ImageIcon size={48} strokeWidth={1} />
                <span className="text-[10px] font-black uppercase tracking-widest">{selectedImage ? selectedImage.name : 'Görsel Seç'}</span>
              </button>
            </div>
          </div>
        )}

        <div className="mt-12 flex justify-between">
          <button onClick={() => setCurrentStep(s => s - 1)} disabled={currentStep === 1} className="text-[10px] font-black uppercase tracking-widest text-stone-400 disabled:opacity-0">Geri</button>
          {currentStep < 3 ? (
            <button onClick={() => setCurrentStep(s => s + 1)} className="bg-[#84cc16] text-white px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg shadow-lime-100">İlerle</button>
          ) : (
            <button onClick={handlePublish} disabled={loading} className="bg-black text-white px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-widest">{loading ? '...' : 'Yayınla'}</button>
          )}
        </div>
      </div>
    </div>
  );
}