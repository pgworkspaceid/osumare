import Header from "../components/Header.jsx";
import Hero from "../components/Hero.jsx";
import HeroImage from "../components/HeroImage.jsx";
import RealEstate from "../components/RealEstate.jsx";
import Services from "../components/Services.jsx";

function Home(){

    return(
        <main className="">
            <Header />
            <div className="min-h-[calc(100vh-300px)] md:min-h-[calc(100vh-150px)] flex flex-col px-4 py-2 md:px-40">
                <Hero />
            </div>
            <div className=" flex flex-col gap-18 md:gap-32 px-4 py-2 md:px-40">
                <HeroImage />
                <RealEstate />
                <Services />
            </div>
        </main>
    )
}

export default Home;