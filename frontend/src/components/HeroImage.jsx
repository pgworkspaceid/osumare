import { images } from "../assets/images.js";

function HeroImage(){

    return(
        <section className="relative w-[90%] md:w-[60%] mx-auto [container-type:inline-size]">
        <img src={images.bro} className="block w-full h-auto" />
        <div className="absolute flex items-center justify-center
            text-center overflow-hidden"
            style={{
            left: "20%",
            top: "30%",
            width: "28%",
            height: "21.5%",
            }} >
            <p className="text-white font-semibold text-[4.2cqw] text-center">
            We Need<br/>Marketing
            </p>
        </div>
        </section>
    )
}

export default HeroImage;