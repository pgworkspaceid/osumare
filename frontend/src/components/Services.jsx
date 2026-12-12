import { icons } from "../assets/icons.js";
import ServiceCard from "../components/ServiceCard.jsx";
import GetStartedBtn from "./GetStartedBtn.jsx";

function Services(){

    const services = [
        {
            title:"Automotive SEO",
            description:"Drive Your Success with Automotive SEO: Ignite Online Visibility and Outrace the Competition. Accelerate Your Business Growth Today",
            image:icons.icon1
        },
        {
            title:"PPC Precision",
            description:"Maximize visibility and drive quality traffic with meticulously targeted Pay-Per-Click campaigns.",
            image:icons.icon2
        },
        {
            title:"Social Acceleration",
            description:"Engage and influence your audience across social media platforms, amplifying your brand's presence and connection.",
            image:icons.icon3
        },
        {
            title:"Content Excellence",
            description:"Craft compelling, automotive-specific content that resonates with enthusiasts and drives engagement.",
            image:icons.icon4
        },
        {
            title:"Web Design",
            description:"Transform visitors into customers with high-performance websites designed for seamless user experiences and increased conversions.",
            image:icons.icon5
        },
        {
            title:"Data-Driven Insights",
            description:"Leverage data to refine your strategies, making informed decisions that drive revenue growth.",
            image:icons.icon6
        },
        {
            title:"End-to-End Solutions",
            description:"From initial awareness to post-purchase loyalty, we offer full-funnel solutions that guide customers through every step of their journey.",
            image:icons.icon7
        },
        {
            title:"Video marketing",
            description:"Unleash the Power of Video Marketing: Captivate, Engage, and Elevate Your Brand with Compelling Visual Stories.",
            image:icons.icon8
        },
        
    ]
    
    return(
        <section className="w-full flex flex-col items-center gap-12">
            <div className="flex flex-col items-center gap-6">
                <h2 className="text-xl md:text-4xl font-semibold">Our Service Offerings</h2>
                <p className="text-2xl font-light text-center"> Strategies that Drive Property Market Excellence</p>
            </div>
            <div className="flex flex-wrap justify-between gap-y-12">
                {services.map((item, index) => {
                    return(
                        <div key={index} className="w-1/2 md:w-1/4">
                            <ServiceCard data={item}/>
                        </div>
                    )
                })}
            </div>
            <GetStartedBtn />
        </section>
    )
}

export default Services;