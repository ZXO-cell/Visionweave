import Head from "next/head";
import React from "react";
import Navbar from "../components/navigation/Navbar";
import Footer from "../components/footer/footer";
import Link from "next/link";

function Index() {
  return (
    <>
      <Head>
        <title>Visionweave</title>
        <meta name="viewport" content="initial-scale=1.0, width=device-width" />
      </Head>
      <Navbar />
      <main className="flex">
        <div className="flex-shrink-0">
          <p className="font-bold font-Outfit text-4xl ml-80 md:ml-84 lg:ml-88 mt-16 md:mt-20 lg:mt-24">
            Explore <br /> And Create <br /> Your Design
          </p>
          <p className="font-Outfit ml-80 md:ml-84 lg:ml-88 mt-0.5 md:mt-2 lg:mt-4">
            Visionweave draw my design.
          </p>
          <Link href="/explore">
          <button className="border-solid bg-dark-100 rounded-3xl h-12 text-white font-Outfit w-36 ml-80 md:ml-84 lg:ml-88 mt-2 md:mt-6 lg:mt-10 hover:bg-blue-500 transition ease-in-out delay-50" id="exploreBtn">
            Explore
          </button>
          </Link>
          
        </div>

        {/* This is the box right of the Explore that is meant to be a slideshow */}
        <div className="bg-gradient-to-l from-bluegrad-50 to-bluegrad-100 w-60 h-50 ml-4 md:ml-8 lg:ml-12 mt-16 md:mt-20 lg:mt-24 rounded-3xl">
          {/* Adjust the margin to move the div further to the right */}
        </div>
      </main>

      {/* This is the section of the gradiented Background with the two Headers*/}
      <div id="gradText" className="bg-gradient-to-t from-bluegrad-50 to-bluegrad-100 h-[600px] w-svh mt-44 md:mt-48 lg:mt-52 flex justify-center items-center space-x-80">
        {/* This div will appear below everything else */}
        <div id="homeBranding" className="mr-48">
          <h1 className="text-white font-Outfit text-5xl">Branding</h1>
          <p className="text-white font-Outfit text-l pt-16">
              Creativity & Individuality
          </p>
          <p className="text-white font-Outfit text-l pt-4">
              Efficiency & Profenssionalism
          </p>
          <p className="text-white font-Outfit text-l pt-4">
              Community & Collaboration
          </p>
        </div>
        <div id="homeAdvantage">
          <h1 className="text-white font-Outfit text-5xl">Your Advantage</h1>
          <p className="text-white font-Outfit text-l pt-16">
          We are able to create an unique branding with an <br/>individual marketing approach for our customer. <br/>
           A branding that not only looks great but also work’s <br/> win-oriented.
            Our customer can lean back <br/> and appreciate the work of our designers.
          </p>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Index;
