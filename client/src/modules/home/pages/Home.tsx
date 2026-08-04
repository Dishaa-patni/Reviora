import Navbar from "../../../components/layout/Navbar";
import HeroSection from "../components/HeroSection";
import HowItWorks from "../components/HowItWorks";
import { useRef } from "react";


const Home = () => {

    const howItWorksRef = useRef<HTMLElement | null>(null)

    const handleGetStarted = ()=>{
     howItWorksRef.current?.scrollIntoView({
        behavior:"smooth"
     })
    }

  return (
    <>
      <Navbar />
      <HeroSection onGetStarted = {handleGetStarted}/>
      <HowItWorks  howItWorksRef={howItWorksRef}/>
    </>
  );
};

export default Home;