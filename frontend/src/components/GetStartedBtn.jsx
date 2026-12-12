import { useState, useEffect } from "react";

function GetStartedBtn(){

    const [focus, setFocus] = useState(false);
    useEffect(() => {
        if(!focus) return;

        const timer = setTimeout(() => {
            setFocus(false);
        }, 1500);

        return () => clearTimeout(timer);

    },[focus]);

    return(
        <button className={`px-12 py-2 md:px-16 md:py-4 bg-blue-500
        text-white text-lg rounded-full 
        hover:shadow-[4px_4px_15px_5px_rgba(0,255,255,0.3)]
        ${focus && 'shadow-[inset_0_0_10px_4px_rgba(0,0,0,0.5)] hover:shadow-[inset_0_0_10px_4px_rgba(0,0,0,0.5)]'}
        active:scale-95 transition-all`}
        onClick={() => setFocus(true)}>
            Get started
        </button>
    )
}

export default GetStartedBtn;