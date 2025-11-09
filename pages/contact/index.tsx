import Head from "next/head";
import React from "react";
import Navbar from "../../components/navigation/Navbar";
import Footer from "../../components/footer/footer";

function contact() {
  return (
    <>
      <Head>
        <title>Contact</title>
        <meta name="viewport" content="initial-scale=1.0, width=device-width" />
      </Head>
      
      <Navbar />
      <main>
      <div className="flex flex-col min-h-screen">
        <div className="font-Outfit ml-46 md:ml-48 lg:ml-50  mt-3 md:mt-6 lg:mt-12 text-l">
          <h1 className="font-bold">Contact for help here:</h1>

          <p className="font-Outfit">
            If assistence is needed, please contact us under the <br/>
             E-Mail: info@visionweave.com 
             <br/><br/>
             </p>
             <p className="font-Outfit font-bold">
             or
             </p>
             <p>
             <br/>
             Call our service hotline under: +43 0660 12345678 
          </p>

          <p className="font-Outfit pt-4">
            The service hotline is open from 8am to 7:30 pm UTC +1. <br/> If contact outside the time table its unable to reach us, please write an email for faster assistence.
          </p>

          
        </div>
        </div>
      </main>
      <Footer />
      
    </>
  );
}

export default contact;
