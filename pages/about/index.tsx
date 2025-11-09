import Head from "next/head";
import React from "react";
import Navbar from "../../components/navigation/Navbar";
import Footer from "../../components/footer/footer";

function About() {
  return (
    <>
      <Head>
        <title>About Us</title>
        <meta name="viewport" content="initial-scale=1.0, width=device-width" />
      </Head>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <div className="font-Outfit ml-46 md:ml-48 lg:ml-50  mt-3 md:mt-6 lg:mt-12 text-l">
            <h1 className="font-bold">About Us</h1>
            <p className="text-justify pt-4">
              Welcome to Visionweave, your personal window into the world of
              creative design!
              <br />
              We are passionate design enthusiasts dedicated to the mission of
              providing <br />
              top-notch, unique, and inspiring designs for you and your
              projects.
              <br />
              Our team of talented designers works tirelessly to create designs
              that evoke
              <br />
              emotions, tell stories, and visually impress. Our focus is on
              diversity, innovation, and
              <br /> quality to ensure that we offer the perfect design for
              every occasion and taste. <br />
              Whether you&apos;re a startup entrepreneur in search of a distinctive
              logo, a DIY enthusiast <br />
              looking to enhance your home, or a professional graphic designer
              seeking inspiration, you&apos;ve come <br />
              to the right place. We offer a wide range of design categories,
              and our continually expanding collection
              <br /> will delight and inspire you. Our customers are our top
              priority, and we place great emphasis on <br />
              customer satisfaction. That&apos;s why we provide user-friendly search
              features, secure payment options, and
              <br /> excellent customer support. We want to ensure that your
              shopping experience at Visionweave is
              <br /> as smooth and enjoyable as possible. Step into our world of
              designs and let the creativity <br />
              and variety of our products inspire you. At Visionweave, we firmly
              believe that design can change
              <br /> the world, and we look forward to helping you bring your
              creative visions to life.
              <br />
              Thank you for choosing us to meet your design needs. We are proud
              to be a part of your creative journey.
            </p>
            <p className="font-bold pt-4">Your Visionweave Team</p>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}

export default About;
