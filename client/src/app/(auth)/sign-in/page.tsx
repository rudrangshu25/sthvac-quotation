"use client";

import React, { useEffect, useState } from "react";
import { AiOutlineClose } from "react-icons/ai";
import Link from "next/link";

const SignInForm = () => {
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    console.log("Form submitted");
  };

  return (
    <form noValidate onSubmit={handleSubmit}>
      <div className="mb-4">
        <input
          type="text"
          className="w-full bg-blue-50 min-h-[48px] leading-10 px-4 p-2 rounded-lg outline-none border border-transparent focus:border-blue-600"
          id="email"
          placeholder="Enter Email Address"
        />
      </div>
      <div className="mb-4">
        <input
          type="password"
          className="w-full bg-blue-50 min-h-[48px] leading-10 px-4 p-2 rounded-lg outline-none border border-transparent focus:border-blue-600"
          id="password"
          placeholder="Enter Password"
        />
      </div>
      <div className="mb-4">
        <input
          type="checkbox"
          className="mr-2"
          id="remember-me"
          defaultChecked
        />
        <label className="font-normal" htmlFor="remember-me">
          Remember me
        </label>
      </div>
      <button className="bg-indigo-900 text-white py-3 px-6 rounded w-full">
        Log In
      </button>
      <button className="hover:text-blue-600 py-2 px-4 rounded-lg w-full justify-end">
        Forget your password?
      </button>
    </form>
  );
};

const SignIn10 = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  // Don't render the interactive form until mounted
  if (!mounted) return null;

  return (
    <section className="relative  px-14 py-14 md:py-24 bg-white text-zinc-900">
      <Link
        href="/"
        className="absolute top-4 right-4 z-10 p-2 rounded-full bg-blue-600 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
        aria-label="Go to home page"
      >
        <AiOutlineClose className="w-6 h-6 text-white" />
      </Link>

      <div className="container px-4 mx-auto">
        <div className="grid grid-cols-6 gap-6 h-full">
          <div className="col-span-6 md:col-span-2 lg:col-span-3">
            <div
              className="bg-cover bg-center bg-no-repeat min-h-[150px] rounded-3xl hidden md:block w-full md:w-[200%] lg:w-[150%] h-full"
              style={{ backgroundImage: "url(/gallery4.jpg)" }}
            ></div>
          </div>
          <div className="col-span-6 md:col-span-4 lg:col-span-3 py-12">
            <div className="max-w-lg w-full h-full mx-auto">
              <div className="bg-white shadow-xl rounded-2xl p-6 md:p-8 lg:p-12">
                <h2 className="text-indigo-900 text-2xl font-bold mb-3">
                  Welcome to S T HVAC SALES & SERVICES
                </h2>
                <div className="flex items-center mb-6 md:mb-12">
                  <p className="mb-0 mr-2 opacity-50">Don&apos;t have an account?</p>
                  <a href="/sign-up">Create Account</a>
                </div>

                <SignInForm />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SignIn10;
