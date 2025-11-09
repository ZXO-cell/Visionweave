// Import necessary styles and components
import Head from "next/head";
import React from "react";
import Navbar from "../../components/navigation/Navbar";
import Footer from "../../components/footer/footer";
import {AdminSidepanel} from "../../components/adminsidepanel/adminsidepanel";
import Image from "next/image";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { faker } from '@faker-js/faker/locale/de';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export const options = {
  responsive: true,
  plugins: {
    legend: {
      display: false
    },
    title: {
      display: true,
      text: 'Umsatz der letzten 6 Monate',
    },
  },
};

const labels = ['August', 'September', 'Oktober', 'November', 'Dezember', 'Januar'];
const chartValues = ['213', '251', '190', '211', '261', '280'];

export const data = {
  labels,
  datasets: [
    {
      label: 'Dataset 1',
      data: chartValues,
      borderColor: '#1e40af',
      backgroundColor: '#1e40af',
    },
  ],
};

function Index() {
  return (
    <>
      <Head>
        <title>Adminpanel</title>
        <meta name="viewport" content="initial-scale=1.0, width=device-width" />
      </Head>

      {/* <Navbar /> */}
      <div className="flex">
        <AdminSidepanel />
        <main className="w-full p-6">
      
          {/* Dashboard Header */}
          <div id="dashboardHeader" className="bg-white w-svh h-24">
            <p className="font-Outfit text-4xl font-bold pt-2 md:pt-4 lg:pt-6 pl-2 md:pl-4 lg:pl-">
              Dashboard
            </p>
          </div>
          {/* Middle Section" */}
          <div id="infoBoxes" className="flex space-x-48 justify-center">
            {/* 3 Middle Boxes" */}
            <div
              id="incomeBox"
              className="bg-white h-60 w-60 rounded-lg shadow-bluegrad-50 shadow-xl mt-8 md:mt-12 lg:mt-16"
            >
              <Image
                src="/incomeIcon.png"
                height={100}
                width={100}
                alt="IncomeIcon"
                className="m-auto mt-2 md:mt-4 lg:mt-8"
              />

              <p
                id="incomeCount"
                className="text-center font-Outfit mt-1.5 md:mt-3 lg:mt-6"
              >
                Gesamtumsatz
              </p>

              <p className="text-center font-Outfit mt-0.75 md:mt-1.5 lg:mt-3 text-blue-600 text-l">
                3464 €
              </p>
            </div>

            <div
              id="orderBox"
              className="bg-white h-60 w-60 rounded-lg shadow-bluegrad-50 shadow-xl mt-8 md:mt-12 lg:mt-16 ml-4 md:ml-8 lg:ml-12"
            >
              <Image
                src="/orderIcon.png"
                height={100}
                width={100}
                alt="orderIcon"
                className="m-auto mt-2 md:mt-4 lg:mt-8"
              />
              <p
                id="orderCount"
                className="text-center font-Outfit mt-2 md:mt-4 lg:mt-8"
              >
                Bestellungen
              </p>

              <p className="text-center font-Outfit mt-0.75 md:mt-1.5 lg:mt-3 text-blue-600 text-l">
                69
              </p>
            </div>

            <div
              id="visitBox"
              className="bg-white h-60 w-60 rounded-lg shadow-bluegrad-50 shadow-xl mt-8 md:mt-12 lg:mt-16 ml-4 md:ml-8 lg:ml-12"
            >
              <Image
                src="/visitIcon.png"
                height={100}
                width={100}
                alt="visitIcon"
                className="m-auto mt-2 md:mt-4 lg:mt-8"
              />
              <p
                id="visitsCount"
                className="text-center font-Outfit mt-1.5 md:mt-3 lg:mt-6"
              >
                Gesamtanzahl Besucher
              </p>

              <p className="text-center font-Outfit mt-0.75 md:mt-1.5 lg:mt-3 text-blue-600 text-l">
                420
              </p>
            </div>
          </div>

          {/* Graph */}
          <div className="w-full flex flex-col justify-center items-center">
          <div className="w-2/4 m-12">
          <Line options={options} data={data} />
          </div>

          </div>
        </main>
      </div>
      
      {/* <Footer /> */}
    </>
  );
}

export default Index;
