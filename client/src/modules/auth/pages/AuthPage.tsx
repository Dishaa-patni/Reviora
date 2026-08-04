import { useState } from "react";


import recallifyPath from "../../../assets/illustrations/recallifyPath.png"
import LoginForm from "../components/LoginForm";
import SignUpForm from "../components/SignUpForm";


const AuthPage = () => {
  const [mode, setMode] = useState<"login" | "signup">("login");

  return (
    <main className="min-h-screen grid md:grid-cols-[40%_60%] bg-[#FAFAFD]">
      {/* Left Panel */}
      <section className="hidden md:flex min-h-screen items-center justify-center bg-gradient-to-br from-[#B19CD9] via-[#9D84C7] to-[#6F4FA3] px-10">
      <img
    src={recallifyPath}
    alt="Study Illustration"
    className="w-[420px] max-w-full object-contain"
  />
      </section>

      {/* Right Panel */}
      <section className="flex min-h-screen items-center justify-center bg-white px-6 py-12">
        <div className="w-full max-w-lg">
          <div className="mb-10 text-center">
            <h2 className="text-4xl font-bold text-[#0F0C1B]">
              {mode === "login" ? "Welcome Back" : "Create Account"}
            </h2>

            <p className="mt-3 text-sm text-[#6B657D]">
              {mode === "login"
                ? "Login to continue your revision journey"
                : "Sign up to start revising smarter"}
            </p>
          </div>

          {/* Toggle */}
          <div className="relative mb-10 grid grid-cols-2 rounded-full bg-[#F4F0FF] p-1">
            <div
              className={`absolute top-1 h-[calc(100%-8px)] w-[calc(50%-4px)] rounded-full bg-[#B19CD9] shadow-md transition-all duration-300 ${
                mode === "login" ? "left-1" : "left-[calc(50%+0px)]"
              }`}
            />

            <button
              type="button"
              onClick={() => setMode("login")}
              className={`relative z-10 rounded-full py-3 text-sm font-semibold transition cursor-pointer ${
                mode === "login" ? "text-white" : "text-[#6B657D]"
              }`}
            >
              Login
            </button>

            <button
              type="button"
              onClick={() => setMode("signup")}
              className={`relative z-10 rounded-full py-3 text-sm font-semibold transition cursor-pointer ${
                mode === "signup" ? "text-white" : "text-[#6B657D]"
              }`}
            >
              Sign Up
            </button>
          </div>

          {/* Form Placeholder */}
          <div className="rounded-[2rem] border border-[#F3ECFF] bg-white p-8 shadow-[0_20px_50px_rgba(177,156,217,0.18)]">
  {mode === "login" ? <LoginForm /> : <SignUpForm />}
</div>
        </div>
      </section>
    </main>
  );
};

export default AuthPage;