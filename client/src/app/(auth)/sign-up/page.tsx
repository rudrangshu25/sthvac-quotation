"use client";

import React, { useEffect, useState } from "react";
import { AiOutlineClose } from "react-icons/ai";
import Link from "next/link";

const SignUpForm = () => {
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    console.log("Sign-up form submitted");
  };

  return (
    <form noValidate onSubmit={handleSubmit}>
      <div className="mb-4">
        <input
          type="text"
          className="w-full bg-blue-50 min-h-[48px] px-4 py-2 rounded-lg outline-none border border-transparent focus:border-blue-600"
          id="name"
          placeholder="Enter Name"
        />
      </div>
      <div className="mb-4">
        <input
          type="email"
          className="w-full bg-blue-50 min-h-[48px] px-4 py-2 rounded-lg outline-none border border-transparent focus:border-blue-600"
          id="email"
          placeholder="Enter Email Address"
        />
      </div>
      <div className="mb-4">
        <input
          type="text"
          className="w-full bg-blue-50 min-h-[48px] px-4 py-2 rounded-lg outline-none border border-transparent focus:border-blue-600"
          id="employee-id"
          placeholder="Enter Employee ID"
        />
      </div>
      <div className="mb-4">
        <input
          type="text"
          className="w-full bg-blue-50 min-h-[48px] px-4 py-2 rounded-lg outline-none border border-transparent focus:border-blue-600"
          id="phone-number"
          placeholder="Enter Phone Number"
        />
      </div>
      <div className="mb-4">
        <input
          type="password"
          className="w-full bg-blue-50 min-h-[48px] px-4 py-2 rounded-lg outline-none border border-transparent focus:border-blue-600"
          id="password"
          placeholder="Enter Password"
        />
      </div>
      <div className="mb-4">
        <input
          type="password"
          className="w-full bg-blue-50 min-h-[48px] px-4 py-2 rounded-lg outline-none border border-transparent focus:border-blue-600"
          id="confirm-password"
          placeholder="Confirm Password"
        />
      </div>
      <button
        type="submit"
        className="bg-indigo-900 text-white py-3 px-6 rounded w-full mb-4"
      >
        Create Account
      </button>
    </form>
  );
};

const SignUp10 = () => {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <section className="relative px-4 sm:px-6 md:px-14 py-14 md:py-24 bg-white text-zinc-900">
      <Link
        href="/"
        className="absolute top-4 right-4 z-10 p-2 rounded-full bg-blue-600 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
        aria-label="Go to home page"
      >
        <AiOutlineClose className="w-6 h-6 text-white" />
      </Link>

      <div className="container px-4 mx-auto">
        {/* Use single column layout on mobile for better width usage */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-6 h-full">
          {/* Left image side (unchanged) */}
          <div className="col-span-1 md:col-span-2 lg:col-span-3">
            <div
              className="bg-cover bg-center bg-no-repeat min-h-[150px] rounded-3xl hidden md:block w-full md:w-[200%] lg:w-[150%] h-full"
              style={{ backgroundImage: "url(/background3.jpg)" }}
            ></div>
          </div>

          {/* Form side */}
          <div className="col-span-1 md:col-span-4 lg:col-span-3 py-6 sm:py-8">
            <div className="w-full max-w-full sm:max-w-md md:max-w-lg mx-auto">
              <div className="bg-white shadow-xl rounded-2xl p-6 sm:p-8 lg:p-12">
                <h2 className="text-indigo-900 text-2xl font-bold mb-3">
                  Create an Account
                </h2>
                <div className="flex items-center mb-6 md:mb-12">
                  <p className="mb-0 mr-2 opacity-50">
                    Already have an account?
                  </p>
                  <Link href="/sign-in">Log In</Link>
                </div>

                <SignUpForm />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SignUp10;
