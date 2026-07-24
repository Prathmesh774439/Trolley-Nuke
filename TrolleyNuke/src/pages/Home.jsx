// import HeroBackground from './HeroBackground';


const Home = () => {

  return (
    <div className="min-h-[85vh] flex flex-col justify-center px-8 md:px-20 max-w-5xl">
   

      <p className="border border-(--border) rounded-full px-4 py-1 w-fit text-(--primary) font-semibold tracking-widest text-sm mb-4">
  NEW COLLECTION 2025
</p>

      <h1 className="text-6xl md:text-8xl font-bold font-['Space_Grotesk',sans-serif] leading-[1.05]">
        Buy less.
      </h1>
      <h1 className="text-6xl md:text-8xl font-bold font-['Space_Grotesk',sans-serif] leading-[1.05] mb-6">
        Buy Better.
      </h1>

      <p className="text-(--text-secondary) text-lg max-w-xl mb-8">
        Curated essentials for people who care about craft. <br />
        No filler, no fluff — just pieces that earn their place.
      </p>

      <div className="flex gap-4">
        <button className="bg-(--primary) hover:bg-(--accent) text-white font-semibold rounded px-6 py-3 transition-colors cursor-pointer">
          Explore Collections
        </button>
        <button className="border border-(--border) hover:border-(--primary) text-(--text-primary) font-semibold rounded px-6 py-3 transition-colors cursor-pointer">
          Our Story
        </button>
      </div>
    </div>
  )
}

export default Home