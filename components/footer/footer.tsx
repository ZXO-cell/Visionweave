import React from "react";
import Link from "next/link";
import Image from "next/image";

const Footer: React.FC = () => {
  return (
    <div className="bg-dark-50 flex justify-center items-center p-4 w-full">
      <div className="flex items-center space-x-4">
        <Image
          src="/logonav.png"
          width={30}
          height={30}
          alt="VisionweaveNavLogo"
        />
        <p className="text-white font-Outfit ml-1 md:ml-2 lg:ml-4">&copy;2024 Visionweave</p>
      </div>
      <div className="flex items-center space-x-8 ml-16 md:ml-20 lg:ml-24">
        <Link href="/tos" passHref>
          <p className="text-white font-Outfit hover:text-blue-300 transition ease-in-out delay-50">TOS</p>
        </Link>
        <Link href="/privacy" passHref>
          <p className="text-white font-Outfit hover:text-blue-300 transition ease-in-out delay-50">Privacy Policy</p>
        </Link>
        <Link href="/imprint" passHref>
          <p className="text-white font-Outfit hover:text-blue-300 transition ease-in-out delay-50">Imprint</p>
        </Link>
      </div>
    </div>
  );
};

export default Footer;
