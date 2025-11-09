import Head from "next/head";
import React from "react";
import Navbar from "../../components/navigation/Navbar";
import Footer from "../../components/footer/footer";
import Link from "next/link";
import Image from "next/image";
import { CompanyCategory } from "../../components/CompanyCategory";
import { PrivateCategory } from "../../components/PrivateCategory";
import { useRouter } from "next/router";

function Explore() {
  const router = useRouter()
  return (
    <div className="flex flex-col h-screen">
      <Head>
        <title>Explore</title>
        <meta name="viewport" content="initial-scale=1.0, width=device-width" />
      </Head>
      <Navbar />
      

      <>
      {/*
        This example requires updating your template:

        ```
        <html class="h-full bg-gray-50">
        <body class="h-full">
        ```
      */}
      <div className="grid h-full grid-cols-1 grid-rows-2 lg:grid-cols-2 lg:grid-rows-1 grow">
        <div className="relative flex text-blue-800 fill-blue-800" style={{backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 52 26' height='40' width='40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill-rule='evenodd'%3E%3Cg %3E%3Cpath d='M10 10c0-2.21-1.79-4-4-4-3.314 0-6-2.686-6-6h2c0 2.21 1.79 4 4 4 3.314 0 6 2.686 6 6 0 2.21 1.79 4 4 4 3.314 0 6 2.686 6 6 0 2.21 1.79 4 4 4v2c-3.314 0-6-2.686-6-6 0-2.21-1.79-4-4-4-3.314 0-6-2.686-6-6zm25.464-1.95l8.486 8.486-1.414 1.414-8.486-8.486 1.414-1.414z' /%3E%3C/g%3E%3C/g%3E%3C/svg%3E%0A")`}}>
          <div className="relative flex w-full flex-col items-start justify-end bg-black bg-opacity-85 p-8 sm:p-12 hover:bg-opacity-80 transition duration-200 ease-in-out">
            <p className="mt-1 text-2xl font-semibold text-white">Designs for yourself</p>
            <a
              onClick={() => router.push("/explore/private")}
              className="mt-4 rounded-md bg-white px-4 py-2.5 text-sm font-medium text-gray-900 hover:bg-gray-300 transition hover:cursor-pointer"
            >
              Shop now
            </a>
          </div>
        </div>
        <div className="relative flex overflow-hidden">
          {/* <img
            src="https://tailwindui.com/img/ecommerce-images/home-page-02-edition-02.jpg"
            alt=""
            className="absolute inset-0 h-full w-full object-cover object-center"
          /> */}
          <CompanyCategory className="absolute inset-0 w-full object-cover stroke-blue-800" />
          <div className="relative flex w-full flex-col items-start justify-end bg-black bg-opacity-85 p-8 sm:p-12 hover:bg-opacity-80 transition duration-200 ease-in-out">
            <p className="mt-1 text-2xl font-semibold text-white">Designs for companies</p>
            <a
              onClick={() => router.push("/explore/company")}
              className="mt-4 rounded-md bg-white px-4 py-2.5 text-sm font-medium text-gray-900 hover:bg-gray-300 transition hover:cursor-pointer"
            >
              Shop now
            </a>
          </div>
        </div>
      </div>
    </>
      <Footer />
    </div>
  );
}

export default Explore;
