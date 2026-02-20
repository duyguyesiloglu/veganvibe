import { useEffect, useState } from "react";
import { supabase } from "../supabaseClient"; 
import { MainBlogCard } from "../components/MainBlogCard";
import { TastyRecipe } from "../components/TastyRecipe";
import { Link } from 'react-router-dom'; 

export default function Home() {
  const [articles, setArticles] = useState([]);
  const [recipes, setRecipes] = useState([]);

  // Verileri çekme işlemi
  useEffect(() => {
    const getData = async () => {
      const { data: art } = await supabase.from('articles').select('*');
      const { data: rec } = await supabase.from('recipes').select('*');
      if (art) setArticles(art);
      if (rec) setRecipes(rec);
    };
    getData();
  }, []);

  return (
    <main className="mx-auto max-w-7xl px-6 py-16 grid md:grid-cols-12 gap-16">
      
      <section className="md:col-span-8 space-y-12">
        {articles.map((item) => (
          <Link to={`/blog/${item.id}`} key={item.id} className="block">
            <MainBlogCard 
              title={item.title} 
              image={item.image_url} 
              description={item.content}
              author={item.author_name} 
              date={item.publish_date}
            />
          </Link>
        ))}
      </section>
      <aside className="md:col-span-4">
        <h2 className="font-serif text-2xl italic mb-8">Popüler Tarifler</h2>
        <div className="space-y-6">
          {recipes.map((recipe) => (
            <Link to={`/recipe/${recipe.id}`} key={recipe.id} className="block">
              <TastyRecipe 
                title={recipe.title}
                author={recipe.author}
                image={recipe.image_url}
              />
            </Link>
          ))}
        </div>
      </aside>

    </main>
  );
}