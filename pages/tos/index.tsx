import Head from "next/head";
import React from "react";
import Navbar from "../../components/navigation/Navbar";
import Footer from "../../components/footer/footer";

function tos() {
  return (
    <>
      <Head>
        <title>TOS</title>
        <meta name="viewport" content="initial-scale=1.0, width=device-width" />
      </Head>
      <Navbar />
      <main>
        <div className="font-Outfit ml-46 md:ml-48 lg:ml-50  mt-3 md:mt-6 lg:mt-12 text-l">
          <h1 className="font-bold">
            General Terms and Conditions (GTC) for the Online Shop Visionweave
          </h1>
          <div className="text-justify">
            <p className="font-bold pt-6">1. Scope of Application</p>
            <p className="pt-2">
              The following General Terms and Conditions (GTC) apply to all
              contracts <br />
              concluded between Visionweave (hereinafter referred to as the
              &ldquo;Seller&rdquo;) and its
              <br />
              customers (hereinafter referred to as the &ldquo;Customer&rdquo;) within the
              framework of
              <br />
              the online shop Visionweave.
            </p>

            <p className="font-bold pt-6">2. Subject of the Contract</p>
            <p className="pt-2">
              Visionweave offers various designs and graphic products on the
              online shop.<br/> The Customer has the right to request
              changes to the purchased<br/> design within 14 days of receiving it.
              After the expiry of this 14-day period, the <br/> right to changes is no
              longer valid.
            </p>

            <p className="font-bold pt-6">3. Right of Withdrawal</p>
            <p className="pt-2">
              The Customer has the right to withdraw from the purchase contract
              within 14 <br/>days of receiving the design and request a refund. After
              the 14-day period, the<br/> right of withdrawal is no longer
              applicable. The Seller will refund the purchase<br/> price within 14
              days of receiving the Customer&apos;s withdrawal.
            </p>

            <p className="font-bold pt-6">4. Changes to the Design</p>
            <p className="pt-2">
              The Customer has the unrestricted right to make changes to the
              purchased<br/> design themselves. Visionweave optionally offers the
              Customer the opportunity<br/> to have the design revised within 14 days
              of receipt if the Customer wishes to<br/> make changes. The exact
              processing period will be communicated to the Customer in the <br/>
              order confirmation.
            </p>

            <p className="font-bold pt-6">5. Prices and Payment Terms</p>
            <p className="pt-2">
              The prices for the designs and graphic products are displayed on
              the Visionweave <br/> website and include the applicable value-added tax.
              The available payment <br/>methods can be viewed on the website.
            </p>

            <p className="font-bold pt-6">6. Warranty</p>
            <p className="pt-2">
              The Seller guarantees that the delivered designs correspond to the
              agreed <br/>contractual purpose. The Customer is obligated to promptly
              check the <br/> delivered designs for obvious defects upon receipt and
              to report any defects to <br/>the Seller without unnecessary delay.
            </p>

            <p className="font-bold pt-6">7. Disclaimer</p>
            <p className="pt-2">
              As the products from Visionweave are exclusively digital products,
              the Seller is<br/> not liable for any damages or losses arising from
              the use or acquisition of these <br/>digital products. The Seller
              assumes no liability for errors or defects in the<br/> delivered files.
              It is the Customer&apos;s responsibility to check the products for<br/>
              completeness and any potential defects upon receipt.
            </p>

            <p className="font-bold pt-6">8. Transfer of Usage Rights</p>
            <p className="pt-2">
              For designs purchased by customers, Visionweave grants the
              Customer a <br/>simple, non-exclusive usage right. This allows the
              Customer to use the <br/>purchased design for any desired purposes,
              including commercial and non-commercial use.<br/> Designs purchased by
              customers will not be resold or reused by Visionweave. <br/><br/>
              
              The usage
              right is not transferable and may not be passed on to third
              parties. <br/>The Customer has the unrestricted right to make changes
              to the purchased<br/> design themselves. Visionweave optionally offers
              the Customer the <br/>opportunity to have the design revised within 14
              days of receipt<br/> if the Customer wishes to make changes.
            </p>

            <p className="font-bold pt-6">License Violation</p>
            <p className="pt-2">
              9.1 In case of a violation of these usage rights provisions for
              designs,<br/> Visionweave reserves the right to take legal action and
              claim damages.
            </p>
            <p className="pt-2">
              9.2 The Customer agrees to indemnify Visionweave from any claims
              or lawsuits <br/> by third parties arising from a violation of these
              usage rights provisions.
            </p>

            <p className="font-bold pt-6">10. Data Protection</p>
            <p className="pt-2">
              The Visionweave&apos;s privacy policies are available for review on the
              website and are <br/>considered an integral part of these GTC.
            </p>

            <p className="font-bold pt-6">11. Final Provisions</p>
            <p className="pt-2">
              These GTC and all contracts between the Seller and the Customer
              are subject <br/> to German law. The place of performance for all
              obligations under the contract <br/> is the Visionweave registered office.
              The competent court at the Visionweave registered <br/> office has
              jurisdiction for all disputes related to this contract.
            </p>

            <p className="font-bold pt-6">Date: 18th October 2023</p>
            <p className="pt-2 pb-16">
              Visionweave <br/>Sample Street 123 <br/>12345 Sample City<br/>
                Email: info@visionweave.com <br/>
                Website: www.visionweave.org
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default tos;
