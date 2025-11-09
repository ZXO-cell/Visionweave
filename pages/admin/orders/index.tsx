import Head from "next/head";
import React, { useState } from "react";
import Navbar from "../../../components/navigation/Navbar";
import Footer from "../../../components/footer/footer";
import Link from "next/link";
import Image from "next/image";
import { GetServerSideProps, InferGetServerSidePropsType } from "next";
import { Product } from "@/pages/api/products";
import axios from "axios";
import { faker } from "@faker-js/faker/locale/de";
import { useRouter } from "next/router";
import { AdminSidepanel } from "@/components/adminsidepanel/adminsidepanel";
import { Order } from "@/pages/api/orders";
import moment from "moment";
import { bestellung_Status } from "@prisma/client";

type Bestellung = {
  PK_Bestellung_ID: number;
  FK_Warenkorb_ID: number;
  Status: bestellung_Status;
  Bestelldatum: Date;
  Lieferadresse: string;
  Lieferdatum: Date;
  Gesamtpreis: number;
  ZahlungsID: string;
  warenkorb: Warenkorb;
}

type Warenkorb = {
  PK_Warenkorb_ID: number;
  FK_Konto_ID: number;
  PayedFor: boolean;
  konto: Konto;
}

type Konto = {
  PK_Konto_ID: number;
  Vorname: string;
  Nachname: string;
  Telefonnummer: string;
  EMail: string;
  Passwort: string;
  Adresse: string;
}

export const getServerSideProps = (async () => {
  // Fetch data from external API
  const orders = await axios.post<Bestellung[]>(
    "http://localhost:3000/api/orders/"
  );
  
  // Pass data to the page via props
  return {
    props: {
      orders: orders.data,
    },
  };
}) satisfies GetServerSideProps<{ orders: Bestellung[] }>;

function Company({
  orders,
}: InferGetServerSidePropsType<typeof getServerSideProps>) {
  const router = useRouter()

  const handleDelete = async (id: number) => {
    try {
      const response = await axios.post("http://localhost:3000/api/products/delete", {
        PK_Produkt_ID: id
      })

      if (response) {
        router.reload()
      }
    }
    catch (err) {
      console.log(err)
    }
  }

  return (
    <div className="flex flex-col h-screen">
      <Head>
        <title>Adminpanel</title>
        <meta name="viewport" content="initial-scale=1.0, width=device-width" />
      </Head>
      <AdminSidepanel />

      <main className="ml-72">
        <div className="h-24 ml-12">
          <p className="font-Outfit text-4xl font-bold p-2 text-black">
            Orders
          </p>
        </div>

        <div className="w-full bg-white">
          <div className="mx-auto max-w-2xl p-4 lg:max-w-7xl lg:px-8">
          <table className="min-w-full divide-y divide-gray-300">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6">
                      Bestellnummer
                    </th>
                    <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                      Name
                    </th>
                    <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                      Email
                    </th>
                    <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                      Bestelldatum
                    </th>
                    <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                      Status
                    </th>
                    <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                      Gesamtpreis
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  {orders.map((order) => (
                    <tr key={order.PK_Bestellung_ID}>
                      <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
                        #{order.PK_Bestellung_ID}
                      </td>
                      <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
                        {order.warenkorb.konto.Nachname} {order.warenkorb.konto.Vorname}
                      </td>
                      <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">{order.warenkorb.konto.EMail}</td>
                      <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">{moment(order.Bestelldatum).format("DD.MM.YYYY").toLocaleString()}</td>
                      <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">{order.Status}</td>
                      <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">{order.Gesamtpreis}€</td>
                    </tr>
                  ))}
                </tbody>
              </table>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Company;
