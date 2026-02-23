'use client'; // Required for useRouter

import { useRouter } from 'next/navigation';
import Image from "next/image";
import backgroundImage from "@/public/result.png";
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
    <main className="relative justify-center items-center w-full min-h-screen overflow-x-hidden">
      {/* Background Image */}
      <Image
        src={backgroundImage}
        alt="AKTU Campus Background"
        placeholder="blur"
        className='justify-center items-center flex-center'
      />


    </main>
  );
}