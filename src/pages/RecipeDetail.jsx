import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { supabase } from "../supabaseClient";
import { ChevronLeft } from "lucide-react";

export default function RecipeDetail() {
  const { id } = useParams();
  const [data, setData] = useState(null);

  useEffect(() => {
    const getDetail = async () => {
      const { data } = await supabase.from('articles').select('*').eq('id', id).single();
      if (data) setData(data);
    };
    getDetail();
  }, [id]);

  if (!data) return <div className="py-20 text-center font-serif italic text-stone-400">Yükleniyor...</div>;

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      
      
      <Link to="/" className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-stone-400 hover:text-black mb-12">
        <ChevronLeft size={14} /> Geri Dön
      </Link>

      <div className="grid md:grid-cols-2 gap-16 items-start">
        
        
        <section>
          <h1 className="text-4xl md:text-5xl font-serif font-medium text-stone-900 leading-tight mb-8">
            {data.title}
          </h1>
          
          <div className="flex gap-8 mb-10 pb-8 border-b border-stone-100">
            <div>
              <p className="text-[10px] text-stone-400 uppercase tracking-widest mb-1">Yazar</p>
              <p className="text-sm font-bold">{data.author_name || "VeganVibe"}</p>
            </div>
            <div>
              <p className="text-[10px] text-stone-400 uppercase tracking-widest mb-1">Yayınlanma</p>
              <p className="text-sm font-medium text-stone-500">{data.publish_date}</p>
            </div>
          </div>

          <p className="text-lg text-stone-600 leading-relaxed whitespace-pre-line font-light italic">
            {data.content}
          </p>
        </section>

        
        <aside className="sticky top-24">
          <img 
            src={data.image_url} 
            className="w-full h-[600px] object-cover rounded-[2.5rem] shadow-sm grayscale-[10%] hover:grayscale-0 transition-all duration-700"
            alt={data.title} 
          />
        </aside>

      </div>
    </div>
  );
}