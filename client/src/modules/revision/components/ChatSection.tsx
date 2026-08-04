import { ArrowLeft, Bot, Mic, Send, User } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { mockMessages } from "../../../data/mockRevisionData";

const ChatSection = () => {
  const navigate = useNavigate();

  return (
    <main className="flex flex-1 flex-col">
      {/* Header */}
      <header className="border-b border-[#E5E1F0] bg-white px-6 py-4">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate("/")}
            className="rounded-full p-2 transition hover:bg-[#F3E8FF] cursor-pointer"
          >
            <ArrowLeft className="h-5 w-5 text-[#6B657D]" />
          </button>

          <div>
            <h1 className="text-xl font-semibold text-[#0F0C1B]">
              AI Revision Session
            </h1>
            <p className="text-sm text-[#6B657D]">Question 1 of 3</p>
          </div>
        </div>
      </header>

      {/* Messages Area */}
      <section className="flex-1 overflow-y-auto px-6 py-8">
        <div className="mx-auto max-w-4xl space-y-6">
        

          {mockMessages.map((message)=>(

            <div key= {message.id} className={`flex items-start gap-3 ${message.role=="user" ? "justify-end" : ""}`}>

                {message.role == "ai" ? (
<>
<div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F3E8FF] text-[#B19CD9]">
              <Bot size={20} />
            </div>

            <div className="max-w-2xl rounded-2xl border border-[#E5E1F0] bg-white px-6 py-4 shadow-sm">
              <p className="text-[#0F0C1B]">{message.content}</p>
            </div>
          
</>
                ):(
<>
<div className="max-w-2xl rounded-2xl bg-[#F3E8FF] px-6 py-4 text-[#0F0C1B] shadow-sm">
              <p>{message.content}</p>
            </div>

            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0F0C1B] text-white">
              <User size={20} />
            </div>
</>
                )}
            </div>
          ))}
         
        </div>
      </section>

      {/* Input Area */}
      <footer className="border-t border-[#E5E1F0] bg-white px-6 py-4">
        <div className="mx-auto max-w-4xl">
          <div className="flex items-end gap-3">
            <textarea
              placeholder="Type your answer here..."
              rows={2}
              className="w-full resize-none rounded-2xl border border-[#E5E1F0] px-4 py-3 outline-none focus:ring-2 focus:ring-[#B19CD9]/30"
            />

            <button
              type="button"
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F3E8FF] text-[#B19CD9] transition hover:bg-[#B19CD9] hover:text-white cursor-pointer"
            >
              <Mic size={20} />
            </button>

            <button
              type="button"
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#B19CD9] text-white shadow-lg transition hover:bg-[#9D84C7] cursor-pointer"
            >
              <Send size={20} />
            </button>
          </div>
        </div>
      </footer>
    </main>
  );
};

export default ChatSection;