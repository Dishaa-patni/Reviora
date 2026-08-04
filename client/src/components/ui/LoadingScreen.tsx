import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const LoadingScreen = () => {

  const navigate = useNavigate();

  useEffect(()=>{
    const timer = setTimeout(()=>{
      navigate("/revision")
    },3000);

    //cleanup function
    return ()=>clearTimeout(timer);
  },[navigate])
    return (
      <section className="min-h-screen flex items-center justify-center bg-[#FAFAFD] px-6">
        <div className="text-center">
          <div className="mx-auto mb-8 h-36 w-36 rounded-full bg-gradient-to-br from-[#F7D6FF] via-[#B19CD9] to-[#7B5EA7] shadow-2xl animate-pulse" />
  
          <h2 className="text-2xl md:text-3xl font-bold text-[#0F0C1B]">
            Wait, Recallify AI is understanding your context...
          </h2>
  
          <div className="mt-6 flex justify-center gap-3">
            <span className="h-3 w-3 rounded-full bg-[#B19CD9] animate-bounce" />
            <span className="h-3 w-3 rounded-full bg-[#B19CD9] animate-bounce [animation-delay:150ms]" />
            <span className="h-3 w-3 rounded-full bg-[#B19CD9] animate-bounce [animation-delay:300ms]" />
          </div>
        </div>
      </section>
    );
  };
  
  export default LoadingScreen;