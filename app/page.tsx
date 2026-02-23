'use client'; // Required for useRouter

import { useRouter } from 'next/navigation';
import Image from "next/image";
import backgroundImage from "@/public/backgroundImage.png";
import AKTULogo from "@/public/AKTULogo.png";
import { useState } from 'react';

export default function Home() {
  const router = useRouter();
  const [rollNumber, setRollNumber] = useState("");
  const [dob, setDob] = useState("");
  const handleSearch = () => {
    if (rollNumber.trim() !== "" && dob.trim() !== "") {
      // Navigate only if both are filled
      router.push("/results");
    } else {
      alert("कृपया सभी विवरण भरें (Please fill all details)");
    }
  };
  return (
    <main className="relative w-full min-h-screen overflow-x-hidden">
      {/* Background Image */}
      <Image
        src={backgroundImage}
        alt="AKTU Campus Background"
        placeholder="blur"
        quality={100}
        fill
        priority
        className="object-cover -z-10"
      />

      {/* Login Card Overlay */}
      <div className="relative z-10 flex items-center justify-center min-h-screen bg-black/10 py-6 sm:px-6 lg:px-8">
        {/* Responsive Width: 100% on mobile, 400px on desktop */}
        <div className="bg-white p-6 py-12 md:p-8 md:py-16 w-full max-w-[600px] min-h-[800px] h-[850px] shadow-2xl flex flex-col items-center justify-center rounded-none sm:rounded-sm">

          {/* AKTU Logo */}
          <div className="mb-4">
            <Image
              src={AKTULogo}
              width={100}
              height={100}
              alt="AKTU Logo"
              className="w-[200px] h-[200px] object-contain"
            />
          </div>

          <h1 className="text-[#8B2312] text-2xl md:text-3xl mb-6 md:mb-8 font-serif text-center">
            एकेटीयू वनव्यू
          </h1>

          {/* Form Inputs */}
          <div className="w-full space-y-5 md:space-y-6">
            <div className="relative">
              <input
                type="text"
                value={rollNumber}
                onChange={(e) => setRollNumber(e.target.value)}
                placeholder="अनुक्रमांक"
                className="w-full border border-gray-300 p-3 outline-none focus:border-gray-500 placeholder:text-gray-400 text-gray-900 text-sm md:text-base"
              />
              <span className="absolute right-3 top-4 text-red-500 text-xs">*</span>
            </div>

            <div className="relative">
              <input
                type="date"
                value={dob}
                onChange={(e) => setDob(e.target.value)}
                placeholder="जन्म तारीख"
                className="w-full border border-gray-300 p-3 outline-none focus:border-gray-500 placeholder:text-gray-400 text-gray-900 text-sm md:text-base"
              />
              <span className="absolute right-3 top-4 text-red-500 text-xs">*</span>
            </div>

            {/* Mock reCAPTCHA - Now Responsive */}
            <div className="flex items-center justify-between border border-gray-200 bg-[#f9f9f9] p-2 md:p-3 rounded-sm shadow-sm">
              <div className="flex items-center gap-2 md:gap-3">
                <input type="checkbox" className="w-5 h-5 md:w-6 md:h-6 border-gray-300 rounded" />
                <span className="text-xs md:text-sm font-sans text-gray-700">I'm not a robot</span>
              </div>
              <div className="flex flex-col items-center min-w-[60px]">
                <img
                  src="https://www.gstatic.com/recaptcha/api2/logo_48.png"
                  alt="recaptcha"
                  className="w-6 md:w-8"
                />
                <span className="text-[8px] md:text-[10px] text-gray-500">reCAPTCHA</span>
                <div className="text-[7px] md:text-[8px] text-gray-400">Privacy - Terms</div>
              </div>
            </div>

            {/* Submit Button */}
            <button type="button" onClick={handleSearch} className="w-full bg-[#6B140F] hover:bg-[#520f0b] text-white py-3 font-bold transition-colors text-sm md:text-base">
              खोजें
            </button>
          </div>

          {/* Footer Text */}
          <p className="mt-6 text-[10px] md:text-[11px] text-center text-gray-600 leading-tight">
            यह डॉ ए पी जे अब्दुल कलाम तकनीकी विश्वविद्यालय लखनऊ की <br className="hidden md:block"/> आधिकारिक ई० आर० पी० है। <br/>
            (ए०के०टी०यू-एस०डी०सी द्वारा संचालित)
          </p>
        </div>
      </div>
    </main>
  );
}