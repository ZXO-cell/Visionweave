import Head from "next/head";
import React from "react";
import Navbar from "../../components/navigation/Navbar";
import Footer from "../../components/footer/footer";

function privacy() {
  return (
    <>
      <Head>
        <title>Privacy Policy</title>
        <meta name="viewport" content="initial-scale=1.0, width=device-width" />
      </Head>
      <Navbar />
      <main>
        <div className="font-Outfit ml-46 md:ml-48 lg:ml-50  mt-3 md:mt-6 lg:mt-12 text-l">
          <h1 className="font-bold">
            Privacy Policy for the Online Shop for Designs
          </h1>
          <div className="text-justify">
            <p className="font-bold pt-6">1. Data Controller</p>
            <p className="pt-2">Visionweave, Sample Street 123</p>

            <p className="font-bold pt-6">2. Purpose of Data Processing</p>
            <p className="pt-2">
              We process personal data of our customers solely for the following
              purposes: <br />
              • To process orders and deliveries. <br />
              • To contact and communicate with our customers. <br />
              • For billing and invoicing. <br />
              • For customer support and assistance. <br />
              • For personalization and improvement of our services. <br />
              • To comply with legal obligations. <br />
              • For the management of customer accounts, if they exist.
              <br />
            </p>

            <p className="font-bold pt-6">3. Lawfulness of Data Processing</p>
            <p className="pt-2">
              The processing of personal data is based on one or more of the
              following legal grounds: <br />
              • Processing is necessary for the performance of a contract.{" "}
              <br />
              • Processing is necessary to comply with legal obligations. <br />
              • Processing is based on the consent of the data subject. <br />
              • Processing serves legitimate interests, provided they do not
              override the interests, fundamental rights, and freedoms of the
              data subject.
              <br />
            </p>

            <p className="font-bold pt-6">4. Types of Personal Data</p>
            <p className="pt-2">
              We process the following categories of personal data: <br />
              • Contact Information: Name, address, email address, phone number.{" "}
              <br />
              • Payment Information: Bank details, credit card information.{" "}
              <br />
              • Order Details: Product information, order history. <br />
              • Communication: Emails and messages exchanged between us and
              customers. <br />
            </p>

            <p className="font-bold pt-6">
              5. Data Minimization and Retention Period
            </p>
            <p className="pt-2">
              We retain personal data only for as long as necessary for the
              purposes mentioned above.
              <br />
              The specific retention period varies depending on the purpose and
              legal obligations.
              <br />
              Generally, data is deleted when it is no longer needed or when the
              data subject withdraws their consent.
            </p>

            <p className="font-bold pt-6">6. Rights of Data Subjects</p>
            <p className="pt-2">
              Under the GDPR, data subjects have various rights concerning their
              personal data, including: <br />
              • The right to access and information. <br />
              • The right to rectification. <br />
              • The right to erasure (&ldquo;right to be forgotten&rdquo;). <br />
              • The right to restriction of processing. <br />
              • The right to data portability. <br />
              • The right to object. <br />
              Customers can exercise these rights by
              contacting our Data Protection Officer or our customer service
              department.
              <br />
            </p>

            <p className="font-bold pt-6">7. Data Security</p>
            <p className="pt-2">
              We implement appropriate technical and organizational measures to
              protect
              <br />
              personal data from loss, misuse, and unauthorized access.
            </p>

            <p className="font-bold pt-6">8. Data Breaches</p>
            <p className="pt-2 pb-16">
              In the event of a data breach that poses a risk to the rights and
              freedoms of data
              <br />
              subjects, we will notify the data protection authority and
              affected individuals in accordance with legal requirements. <br />{" "}
              <br />
              This Privacy Policy is intended to ensure compliance with GDPR
              guidelines. Please note that privacy laws <br />
              may vary by region, and it is important to ensure compliance with
              all relevant laws and regulations.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default privacy;
