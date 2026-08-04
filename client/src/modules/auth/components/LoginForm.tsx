import { Lock, Mail } from "lucide-react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { toast } from "sonner"
import axios from "axios"
import { useNavigate } from "react-router-dom"
import InputField from "../../../components/ui/InputField"
import { loginSchema, type LoginFormValues } from "../schemas/auth.schema"
import { useLogin } from "../hooks/useLogin"

const LoginForm = ()=>{
    const navigate = useNavigate();
    const {register , handleSubmit , formState : {errors}} = useForm<LoginFormValues>(
        {
          resolver: zodResolver(loginSchema),
          mode: "onChange"
        }
       )

       const loginMutation = useLogin();

       const handleLoginForm = (data: LoginFormValues)=>{
        loginMutation.mutate(data , 
          {
            onSuccess: (response)=>{
              toast.success(response?.message)
              navigate("/home");
            },
    
            onError: (error)=>{
              if (axios.isAxiosError(error)) {
                toast.error(error.response?.data?.message || "Something went wrong");
                return;
              }

              toast.error("Something went wrong");
            }
    
          }
        )
       }

    return (
        <>
        <form onSubmit={handleSubmit(handleLoginForm)}>
            <InputField
            type="email"
            icon={Mail}
            placeholder="Enter your email"
            registration={register("email")}
            error={errors.email?.message}
            />

         
            <InputField
            type="password"
            icon={Lock}
            placeholder="Enter your password"
            registration={register("password")}
            error={errors.password?.message}
            />

           <div className="flex justify-center">

            <button   type="button" className="text-sm font-medium text-[#B19CD9] hover:text-[#9D84C7] cursor-pointer">Forgot Password</button>
           </div>
           <button type="submit" disabled={loginMutation.isPending} className="w-full rounded-full bg-[#0F0C1B] py-4 font-semibold text-white shadow-lg transition hover:scale-[1.01] hover:shadow-xl cursor-pointer">{loginMutation.isPending ? "Logging in..." : "Login"}</button>
        </form>
        </>
    )
}

export default LoginForm
