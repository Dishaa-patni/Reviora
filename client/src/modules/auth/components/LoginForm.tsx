import { Lock, Mail } from "lucide-react"

const LoginForm = ()=>{
    return (
        <>
        <form  className="space-y-5">
            <div className="relative">
            <Mail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#6B657D]" />
           <input
           type="email"
           placeholder="Enter your email"
           className="w-full rounded-2xl border border-[#E5E1F0] bg-[#FAFAFD] py-4 pl-12 pr-4 text-sm outline-none transition focus:border-[#B19CD9] focus:ring-2 focus:ring-[#B19CD9]/30"
           />
           </div>

         
           <div className="relative">
          <Lock className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#6B657D]" />

          <input
            type="password"
            placeholder="Enter your password"
            className="w-full rounded-2xl border border-[#E5E1F0] bg-[#FAFAFD] py-4 pl-12 pr-4 text-sm outline-none transition focus:border-[#B19CD9] focus:ring-2 focus:ring-[#B19CD9]/30"
          />
        </div>

           <div className="flex justify-center">

            <button   type="button" className="text-sm font-medium text-[#B19CD9] hover:text-[#9D84C7] cursor-pointer">Forgot Password</button>
           </div>
           <button type="submit" className="w-full rounded-full bg-[#0F0C1B] py-4 font-semibold text-white shadow-lg transition hover:scale-[1.01] hover:shadow-xl cursor-pointer">Login</button>
        </form>
        </>
    )
}

export default LoginForm