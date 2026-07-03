import CraftTechniques from "./components/Crafttechniques";
import ExportCollection from "./components/ExportCollection";
import GarmentFairSection from "./components/GarmentFairSection";
import HeroSection from "./components/HeroSection";
import ReviewsSection from "./components/ReviewsSection";
import WelcomeSection from "./components/WelcomeSection";
import Dayal from "./components/WhyChooseUs";


export default function Home() {
  return (
    <>
      <HeroSection />
      <WelcomeSection />
      <Dayal />
      <CraftTechniques />
      <ExportCollection />
      <GarmentFairSection />
      <ReviewsSection />
    </>
  );
}