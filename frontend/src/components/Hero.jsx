import { useState, useEffect } from "react";


function Hero(){

    const [focus, setFocus] = useState(false);

    useEffect(() => {
        if(!focus) return;

        const timer = setTimeout(() => {
            setFocus(false);
        }, 1500);

        return () => clearTimeout(timer);
    }, [focus]);
    
    return(
        <section className="flex-1 flex flex-col relative w-full text-2xl md:text-5xl justify-center items-center
        gap-3 md:gap-7">
            <div className="absolute -z-1 w-64 h-64 md:w-128 md:h-128 top-1/2 right-0 -translate-y-1/2 md:right-10
            bg-[radial-gradient(circle,rgba(0,255,255,0.2)_0%,transparent_75%)]"/>
            <p className="text-center">Elevate <span className="text-blue-500 font-semibold">Real Estate Success</span> with</p>
            <p className="text-center">Osumare's Digital Expertise</p>
            <p className="text-center text-base md:text-2xl font-light">Tailored Solutions for Thriving in the Digital Real Estate Landscape</p>

            <button className={`px-12 py-2 md:px-32 md:py-3
            text-white text-2xl font-semibold
            border-white rounded-full bg-blue-500 hover:shadow-[4px_4px_15px_5px_rgba(0,255,255,0.3)]
            active:scale-95 ${focus && 'shadow-[inset_0_0_10px_4px_rgba(0,0,0,0.5)] hover:shadow-[inset_0_0_10px_4px_rgba(0,0,0,0.5)]'}
            transition-all`} onClick={() => setFocus(true)}> Get started </button>
            
        </section>
    )
}

export default Hero;