import { icons } from "../assets/icons.js";
import { images } from "../assets/images.js"; 
import AdvantageCard from "../components/AdvantageCard.jsx";

function Navigation(){

    const advantages = [
        {
            title:"We are good at what we do.",
            description:"We do it the best.",
            image:icons.icon9
        },
    ];
    return(
        <section className="w-full h-full flex flex-col gap-18 justify-center items-center ">
            <div className="flex flex-col items-center gap-8">
                <h2 className="text-xl md:text-4xl text-center font-semibold">Navigating Real Estate's Digital Landscape</h2>
                <p className="text-2xl text-center font-light">Insights for Real Estate Marketing Advantage</p>
            </div>
            <div className="flex flex-col justify-start md:flex-row gap-4 w-full h-full">
                <div className="flex gap-2 w-full md:w-1/2">
                    {advantages.map((item, index) => {
                        return(
                            <div key={index} className="">
                                <AdvantageCard data={item}/>
                            </div>
                        )
                    })}
                </div>
                <img src={images.expert} className="w-full md:w-1/2 h-auto"/>
            </div>
        </section>
    )
}

export default Navigation;