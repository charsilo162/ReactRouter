import { assets } from "../assets/assets";
export const Hero = () => {
    return (
      <section className="relative">
    <div className="absolute inset-0">
      <img 
        src={assets.hero}
        alt="Van at night with roof top tent" 
        className="w-full h-full object-cover brightness-75"
      />
    </div>
    
    <div className="relative max-w-5xl mx-auto px-6 py-32 md:py-48 text-center text-white">
      <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
        Don't squeeze in a sedan<br/>when you could relax in a van.
      </h1>
      
      <p className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto">
        Our mission is to enliven your road trip with the perfect travel van rental. 
        Our vans can go off without a hitch (Hitch costs extra 😏)
      </p>

      <p className="text-lg md:text-xl mb-12">
        Our team is full of vanlife enthusiasts who know firsthand the magic of touring the world on wheels.
      </p>

      <div className="bg-orange-100/90 text-gray-900 inline-block rounded-xl px-10 py-6">
        <p className="text-xl md:text-2xl font-semibold mb-4">
          Your destination is waiting.<br/>Your van is ready.
        </p>
        <a href="vans.html" 
           className="mt-4 inline-block bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 px-10 rounded-lg text-lg transition">
          Explore vans
        </a>
      </div>
    </div>
  </section>
    );
}