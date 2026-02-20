

export const MainBlogCard = ({ title, description, image, author, date }) => (

  <article className="group flex gap-8 py-10 border-b border-stone-100 last:border-0 cursor-pointer">
    
    <img src={image} className="h-[220px] w-[340px] shrink-0 rounded-[24px] object-cover transition-transform duration-500 group-hover:scale-105" alt={title} />
    <div className="flex flex-col gap-2 py-1">
      <h3 className="text-2xl font-bold group-hover:text-lime-700">{title}</h3>
      <p className="line-clamp-2 text-sm text-stone-500 italic">{description}</p>
      <div className="mt-auto flex items-center gap-3">
        <div className="size-8 rounded-full bg-stone-100" />
        <span className="text-xs font-bold">{author}</span>
        <span className="size-1 rounded-full bg-stone-300" />
        <span className="text-xs text-stone-400">{date}</span>
      </div>
    </div>
  </article>
);