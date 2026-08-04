import type { LucideIcon } from "lucide-react";
import type { UseFormRegisterReturn } from "react-hook-form";


type InputFieldProps = {
    icon: LucideIcon;
    type: string ; 
    placeholder: string;
    error?: string
    registration: UseFormRegisterReturn
}

const InputField = ({
    icon: Icon,
    type,
    placeholder,
    registration,
    error
}:InputFieldProps)=>{
 return (
    <>
     <div className="mb-5">
      <div className="relative">
        <Icon className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#6B657D]" />

        <input
          type={type}
          placeholder={placeholder}
          {...registration}
          className={`w-full rounded-2xl border bg-[#FAFAFD] py-4 pl-12 pr-4 text-sm outline-none transition focus:ring-2 ${
            error
              ? "border-red-500 focus:border-red-500 focus:ring-red-200"
              : "border-[#E5E1F0] focus:border-[#B19CD9] focus:ring-[#B19CD9]/30"
          }`}
        />
      </div>

      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
    </>
 )
}

export default InputField