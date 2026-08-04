import { BrowserRouter, Routes , Route } from "react-router-dom";
import Home from "./modules/home/pages/Home";
import LoadingScreen from "./components/ui/LoadingScreen";
import RevisionChatPage from "./modules/revision/pages/RevisionChatPage";
import AuthPage from "./modules/auth/pages/AuthPage";
import { Toaster } from "sonner";



function App() {

  return (
   <BrowserRouter>
   <Routes>
    <Route path="/" element={<AuthPage/>}/>
    <Route path="/home" element={<Home/>} />
    <Route path= "/loading" element = {<LoadingScreen/>}/>
    <Route path="/revision" element = {<RevisionChatPage/>}/>
   </Routes>


   <Toaster
        position="top-right"
        richColors
        closeButton
      />
   </BrowserRouter>
  );
}

export default App;