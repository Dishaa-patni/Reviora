import { Lock, Mail, User } from "lucide-react"
import {useForm} from "react-hook-form"

import { zodResolver } from "@hookform/resolvers/zod"
import InputField from "../../../components/ui/InputField"
import { registerSchema, type RegisterFormValues } from "../schemas/auth.schema"
import { useRegister } from "../hooks/useRegister"
import { toast } from "sonner";
import axios from "axios"


const SignUpForm = ()=>{

   const {register , handleSubmit ,   reset,formState : {errors}} = useForm<RegisterFormValues>(
    {
      resolver: zodResolver(registerSchema),
      mode: "onChange"
    }
   )
   const registerMutation = useRegister();

   const handleSignUpForm= (data: RegisterFormValues)=>{
    registerMutation.mutate(data , 
      {
        onSuccess: (response)=>{
          toast.success(response?.message)

          reset();
        },

        onError: (error)=>{
          if (axios.isAxiosError(error)) {
            toast.error(error.response?.data?.message || "Something went wrong");
            return;
          }
        }

      }
     
    )
   }
    return (
        <>
        <form  onSubmit={handleSubmit(handleSignUpForm)} >

    <div>

<InputField
type="text"
icon= {User}
placeholder="Enter your fullName"
registration={register("fullName")}
error={errors.fullName?.message}
/>

<InputField
type="email"
icon= {Mail}
placeholder="Enter your email"
registration={register("email")}
error={errors.email?.message}
/>

<InputField
type="password"
icon= {Lock}
placeholder="Enter your password"
registration={register("password")}
error={errors.password?.message}
/>

<InputField
type="password"
icon= {Lock}
placeholder="Enter your confirmed password"
registration={register("confirmPassword")}
error={errors.confirmPassword?.message}
/>


              </div>
  

           
           <button type="submit" disabled={registerMutation.isPending} className="w-full rounded-full bg-[#0F0C1B] py-4 font-semibold text-white shadow-lg transition hover:scale-[1.01] hover:shadow-xl cursor-pointer">  {registerMutation.isPending ? "Creating account..." : "Sign Up"}</button>
        </form>
        </>
    )
}

export default SignUpForm