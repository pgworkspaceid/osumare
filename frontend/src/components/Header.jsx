import { useState} from "react";
import { images } from "../assets/images.js";

function Header(){

    const [focus, setFocus] = useState(false);

    return(
        <section className="sticky top-0 z-50 w-full min-h-0 flex px-4 py-2 md:px-40 justify-between items-center
        bg-white/50 backdrop-blur-md">
            <img src={images.logo}/>
            <button className={`px-6 py-2 md:px-16
                border outline-none rounded-full font-bold
                hover:border-blue-500 hover:text-blue-500
                ${focus && 'text-white bg-blue-500 hover:text-white hover:border-white'}
                transition-colors`}
                onClick={() => setFocus(!focus)}>Contact us</button>
        </section>
    )
}

export default Header;