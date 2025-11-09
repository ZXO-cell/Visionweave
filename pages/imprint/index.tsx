import Head from "next/head";
import React from "react";
import Navbar from "../../components/navigation/Navbar";
import Footer from "../../components/footer/footer";

function imprint() {
  return (
    <>
      <Head>
        <title>Imprint</title>
        <meta name="viewport" content="initial-scale=1.0, width=device-width" />
      </Head>
      <Navbar />
      <main>
        <div className="font-Outfit ml-46 md:ml-48 lg:ml-50  mt-3 md:mt-6 lg:mt-12 text-l">
          <h1 className="font-bold">Imprint</h1>
          <div className="text-justify">
            <p className="font-bold pt-6">Operator of the online shop:</p>
            <p className="pt-2">
              Visionweave <br />
              <br />
              Sample Street 123 <br />
              <br />
              12345 Sample City{" "}
            </p>

            <p className="font-bold pt-6">Contact:</p>
            <p className="pt-2">
              Email: info@visionweave.com <br />
              <br />
              Website: www.visioweave.org
            </p>

            <p className="font-bold pt-6">Represented by:</p>
            <p className="pt-2">
              Igor Lazarevic <br />
              <br />
              Karim Aistleitner <br />
              <br />
              Güney Özcan
            </p>

            <p className="font-bold pt-6">Commercial Register:</p>
            <p className="pt-2">
              Not registered in the commercial register <br />
              <br />
              VAT Identification Number: No VAT identification number available
            </p>

            <p className="font-bold pt-6">Responsible for the content:</p>
            <p className="pt-2">Igor Lazarevic</p>

            <p className="font-bold pt-6">
              Platform of the European Commission for Online Dispute Resolution
              (ODR):
            </p>
            <p className="pt-2">
              The European Commission provides a platform for online dispute
              resolution, which you can find at
              https://ec.europa.eu/consumers/odr/.
            </p>

            <p className="font-bold pt-6">
              Notice according to § 36 Consumer Dispute Resolution Act (VSBG):
            </p>
            <p className="pt-2">
              We are not willing or obliged to participate in dispute resolution
              proceedings before a consumer arbitration board.
            </p>

            <p className="font-bold pt-6">Disclaimer:</p>
            <p className="pt-2">
              We refer to our General Terms and Conditions (GTC), particularly
              Section 7 (Disclaimer),
              <br />
              and Section 9 (License Violation) for information on liability and
              terms of use regarding our products and services.
            </p>
            <p className="font-bold pt-6">Copyright:</p>
            <p className="pt-2 pb-16">
              We refer to our General Terms and Conditions (GTC), particularly
              Section 8 (Transfer of Usage Rights),
              <br />
              for information on copyright and the terms of use for our products
              and services.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default imprint;
