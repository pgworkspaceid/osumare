import { images } from "../assets/images.js";
import GetStartedBtn from "../components/GetStartedBtn.jsx";

function RealEstate(){

    return(
        <section className="w-full h-full flex flex-col gap-10 md:gap-16 justify-center items-center ">
            <h2 className="text-xl md:text-4xl font-semibold">Real Estate-Focused Digital Mastery</h2>
            <div className="flex flex-col md:flex-row w-full gap-10 justify-center items-center">
                <img src={images.cuate} className="w-full md:w-1/2"/>
                <div className="flex flex-col items-center md:items-start gap-6">
                    <p className="text-2xl md:text-4xl text-center font-semibold">Unlock the Potential of Digital Real Estate Excellence</p>
                    <p className="text-base md:text-3xl font-light">At Osumare, we understand that the real estate 
                        landscape demands a digital presence that aligns with the intricacies of property marketing. 
                        Our range of specialized services is meticulously designed to catapult your brand's 
                        success in the ever-evolving digital property market.
                    </p>
                    <GetStartedBtn />
                </div>
            </div>
        </section>
    )
}

export default RealEstate;