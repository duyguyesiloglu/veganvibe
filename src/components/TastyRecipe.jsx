export const TastyRecipe = ({ title, author, image }) => (
  <div className="flex items-center gap-3 group cursor-pointer">
    <img 
      src={image} 
      className="size-16 shrink-0 rounded-xl object-cover shadow-sm transition-transform group-hover:scale-105" 
      alt={title} 
    />
    <div className="flex flex-col">
      <h4 className="text-sm font-bold leading-tight group-hover:text-lime-600 line-clamp-1">
        {title}
      </h4>
      <p className="text-[10px] font-medium text-stone-400 uppercase tracking-tighter">
        {author}
      </p>
    </div>
  </div>
);