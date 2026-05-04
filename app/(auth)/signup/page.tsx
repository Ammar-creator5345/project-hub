"use client";
import CustomButton from "@/components/ui/button";
import { useState } from "react";
import Link from "next/link";
import { FcGoogle } from "react-icons/fc";

const SignUp = () => {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const handleSignIn = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  };

  return (
    <div>
      <div className="w-[30%] shadow-md border bg-white border-[#e4dbdb] m-auto mt-20 p-5 rounded-4xl">
        <div className="mt-4">
          <h1 className="text-2xl font-bold text-center">Join ProjectHub</h1>
          <p className="text-center text-sm text-secondary-text-color">
            Create to your account
          </p>
        </div>
        <form onSubmit={handleSignIn}>
          <div className="w-[80%] m-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email Address"
              className="w-full rounded-full border border-[#d1c6c6] text-[15px] px-4 flex-center p-2 shadow-md mt-3 outline-none"
            />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full rounded-full border border-[#d1c6c6] text-[15px] p-2 px-4 flex-center shadow-md mt-3 outline-none"
            />
          </div>
          <div className="flex-center mt-3">
            <CustomButton title="Create Account" buttonType="submit" />
          </div>
        </form>

        <div className="mt-3 flex-center">
          <button className="w-[80%] flex-center gap-2 rounded-full border cursor-pointer border-[#d1c6c6] bg-white p-2 shadow-md text-sm font-medium hover:bg-gray-100 transition-all">
            <FcGoogle size={20} />
            Sign up with Google
          </button>
        </div>

        <div className="flex-center text-center text-secondary-text-color mt-3 text-sm gap-1">
          <p>Already have an account?</p>
          <Link
            href="login"
            className="transition-all hover:text-blue-600 hover:underline"
          >
            Log in
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
