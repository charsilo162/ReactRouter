export const Page404 = () =>{
    return(
      
 
<div className="tail-container bg-zinc-950 text-white min-h-screen flex items-center justify-center overflow-hidden relative">
    {/* <!-- Background grid --> */}
    <div className="absolute inset-0 bg-[linear-gradient(to_right,#27272a_1px,transparent_1px),linear-gradient(to_bottom,#27272a_1px,transparent_1px)] bg-[size:50px_50px] opacity-30"></div>
    
    <div className="max-w-2xl mx-auto px-6 text-center relative z-10">
        {/* <!-- 404 Number --> */}
        <div className="relative mb-8">
            <h1 className="title-font text-[180px] md:text-[220px] font-black tracking-[-0.05em] leading-none text-transparent bg-clip-text bg-gradient-to-br from-violet-400 via-fuchsia-500 to-cyan-400 glitch">
                404
            </h1>
            {/* <!-- Glow effect --> */}
            <div className="absolute inset-0 text-[180px] md:text-[220px] font-black tracking-[-0.05em] leading-none text-violet-500/10 blur-3xl">
                404
            </div>
        </div>

        {/* <!-- Message --> */}
        <div className="space-y-4 mb-12">
            <p className="text-4xl md:text-5xl font-semibold title-font tracking-tight">
                Oops! Lost in the void
            </p>
            <p className="text-xl text-zinc-400 max-w-md mx-auto">
                The page you're looking for has been abducted by aliens or simply doesn't exist anymore.
            </p>
        </div>

        {/* <!-- Illustration --> */}
        <div className="flex justify-center mb-12">
            <div className="relative w-48 h-48">
                {/* <!-- Simple SVG robot illustration --> */}
                <svg width="192" height="192" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-2xl">
                    {/* <!-- Body --> */}
                    <rect x="60" y="80" width="80" height="90" rx="15" fill="#27272a" stroke="#a1a1aa" stroke-width="12"/>
                    {/* <!-- Head --> */}
                    <rect x="75" y="45" width="50" height="45" rx="10" fill="#27272a" stroke="#a1a1aa" stroke-width="12"/>
                    {/* <!-- Eyes --> */}
                    <circle cx="92" cy="65" r="8" fill="#22d3ee"/>
                    <circle cx="108" cy="65" r="8" fill="#22d3ee"/>
                    {/* <!-- Mouth --> */}
                    <path d="M85 80 Q100 88 115 80" stroke="#a1a1aa" stroke-width="6" stroke-linecap="round"/>
                    {/* <!-- Antenna --> */}
                    <line x1="100" y1="45" x2="100" y2="25" stroke="#a1a1aa" stroke-width="10"/>
                    <circle cx="100" cy="20" r="8" fill="#f472b6"/>
                    {/* <!-- Arms --> */}
                    <rect x="35" y="95" width="25" height="45" rx="8" fill="#27272a" stroke="#a1a1aa" stroke-width="10" transform="rotate(-25 47.5 117.5)"/>
                    <rect x="140" y="95" width="25" height="45" rx="8" fill="#27272a" stroke="#a1a1aa" stroke-width="10" transform="rotate(25 152.5 117.5)"/>
                </svg>
            </div>
        </div>

        {/* <!-- Buttons --> */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/" 
               className="group relative inline-flex items-center justify-center px-10 py-5 bg-white text-zinc-950 font-semibold text-lg rounded-2xl overflow-hidden transition-all hover:scale-105 active:scale-95">
                <span className="relative z-10 flex items-center gap-3">
                    <i className="fa-solid fa-house"></i>
                    TAKE ME HOME
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-violet-400 to-cyan-400 opacity-0 group-hover:opacity-10 transition-all"></div>
            </a>
            
            <button onclick="window.history.back()" 
                    className="group inline-flex items-center justify-center px-10 py-5 border-2 border-zinc-700 hover:border-white font-semibold text-lg rounded-2xl transition-all hover:scale-105 active:scale-95">
                <span className="flex items-center gap-3">
                    <i className="fa-solid fa-arrow-left"></i>
                    GO BACK
                </span>
            </button>
        </div>

       
        <p className="mt-16 text-xs text-zinc-500 tracking-widest">
            ERROR CODE • 404 • PAGE NOT FOUND
        </p>
    </div>
    </div>

    )
}
