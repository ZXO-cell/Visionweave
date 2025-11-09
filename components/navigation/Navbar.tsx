import React from "react";
import Link from "next/link";
import Image from "next/image";

const Navbar = () => {
  return (
    <div className="bg-dark-50 flex items-center justify-between top-0 left-0 right-0 p-4">
      <div className="flex items-center">
        <Image
          src="/logonav.png"
          width={30}
          height={30}
          alt="VisionweaveNavLogo"
          className="ml-40 md:ml-44 lg:ml-48"
        />
        <Link href="../" passHref>
          <h1 className="text-white ml-4 font-CinzelDecorative font-bold hover:text-blue-300 transition ease-in-out delay-50">
            Visionweave
          </h1>
        </Link>
      </div>
      <div className="flex space-x-16 mr-20 md:mr-24 lg:mr-28">
        <Link href="../about" passHref>
          <p className="text-white font-Outfit hover:text-blue-300 transition ease-in-out delay-50">about</p>
        </Link>
        <Link href="../contact" passHref>
          <p className="text-white font-Outfit hover:text-blue-300 transition ease-in-out delay-50">contact</p>
        </Link>
        <Link href="../explore" passHref>
          <p className="text-white font-Outfit hover:text-blue-300 transition ease-in-out delay-50">explore</p>
        </Link>
      </div>
    </div>
  );
};

export default Navbar;