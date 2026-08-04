
import SidebarHistory from "../components/SidebarHistory";
import ChatSection from "../components/ChatSection";
import Navbar from "../../../components/layout/Navbar";


const RevisionChatPage = () => {

  return (
    <div className="flex h-screen bg-[#FAFAFD]">
      {/* Sidebar */}
      <Navbar/>
     <SidebarHistory/>

      {/* Main Chat Area */}
      <ChatSection/>
    </div>
  );
};

export default RevisionChatPage;