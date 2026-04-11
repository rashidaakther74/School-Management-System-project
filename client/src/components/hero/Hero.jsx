const Hero = () => {
  return (
    <div
      className="hero min-h-[calc(100vh-12rem)] bg-base-200"
      style={{
       
        backgroundImage:
          "url(https://images.unsplash.com/photo-1541339907198-e08756defefe?q=80&w=1600&auto=format&fit=crop)",
        backgroundPosition: 'center 30%',
      }}
    >
    
      <div className="hero-overlay bg-black/70 backdrop-blur-[2px]"></div>
      
      <div className="hero-content text-center text-neutral-content p-6 md:p-10">
        <div className="max-w-3xl space-y-6">
          
          
          <div className="inline-flex items-center justify-center px-4 py-1 rounded-full bg-white/10 border border-white/20 text-xs md:text-sm font-medium tracking-wider uppercase text-white/90">
             🏫 EST. 1995 | Excellence in Education
          </div>

          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight text-white">
            Shaping Leaders of <span className="text-primary">Tomorrow</span>
          </h1>
          
         
          <p className="text-base md:text-lg text-white/80 leading-relaxed max-w-2xl mx-auto">
            Welcome to Our School, where academic brilliance meets holistic development. We provide a nurturing environment that inspires curiosity, fosters creativity, and prepares students for a dynamic future.
          </p>
          
          
          <div className="flex flex-wrap gap-4 justify-center pt-6">
            <button className="btn btn-primary btn-md md:btn-lg rounded-full px-8 shadow-xl shadow-primary/20 hover:scale-105 transition-all duration-300 font-bold">
              Admissions Open
            </button>
            <button className="btn btn-outline btn-md md:btn-lg rounded-full px-8 text-white border-white/50 hover:bg-white/10 hover:border-white transition-all duration-300">
              Explore Campus
            </button>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default Hero;