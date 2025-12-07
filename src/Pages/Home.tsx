import HeroSection from '../components/sections/HeroSection.tsx'
import PopularPlacesSection from "../components/sections/PopularPlacesSection.tsx";
import SweetMemoriesSection from "../components/sections/SweetMemoriesSection.tsx";
import BookTicketsSection from "../components/sections/BookTicketsSection.tsx";
import AdventuresSection from "../components/sections/AdventuresSection.tsx";
import ExploreMoreSection from "../components/sections/ExploreMoreSection.tsx";
import FooterSection from "../components/sections/FooterSection.tsx";

const Home = () => {
    return (
        <main>
            <HeroSection/>
            <PopularPlacesSection/>
            <SweetMemoriesSection/>
            <ExploreMoreSection/>
            <AdventuresSection/>
            <BookTicketsSection/>
            <FooterSection/>
        </main>
    );
};

export default Home;
