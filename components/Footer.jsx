import React from "react";
import Image from "next/image";
import logo from "../app/assets/logo.png";

const Footer = () => {
  return (
    <footer className="w-fullborder-b backdrop-blur py-2 supports-[backdrop-filter]:backdrop-blur bg-background/60">
      <div className="container mx-auto flex flex-col items-center justify-center px-4">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Image src={logo} alt="Logo" width={40} height={40} />
          <span className="text-lg font-semibold">Skycast</span>
        </div>

        {/* Made by */}
        <p className="text-sm text-gray-400 mt-4 md:mt-0">
          Made with ❤️ by Ankit Kharel
        </p>
      </div>
    </footer>
  );
};

export default Footer;
