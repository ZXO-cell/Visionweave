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

export const getServerSideProps = (async () => {
  // Fetch data from external API
  const products = await axios.post<Product[]>(
    "http://localhost:3000/api/products/"
  );

  // Pass data to the page via props
  return {
    props: {
      products: products.data,
    },
  };
}) satisfies GetServerSideProps<{ products: Product[] }>;

function Company({
  products,
}: InferGetServerSidePropsType<typeof getServerSideProps>) {
  const router = useRouter()

  const handleDelete = async (id: number) => {
    try {
      const response = await axios.post("/api/products/delete", {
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
            Products
          </p>
        </div>

        <div className="w-full bg-white">
          <div className="mx-auto max-w-2xl p-4 lg:max-w-7xl lg:px-8">
          <div className="w-48 rounded-md bg-gray-200 hover:bg-gray-300 px-4 py-2 text-center text-sm font-medium text-gray-900 backdrop-blur backdrop-filter transition hover:cursor-pointer" onClick={() => { router.push("/admin/products/add")}}>
                        Add new product
                      </div>
            <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 sm:gap-y-10 lg:grid-cols-4">
              {products.map((value) => (
                <div
                  key={value.PK_Produkt_ID}
                  className="group relative hover:cursor-pointer"
                >
                  <div className="aspect-h-3 aspect-w-4 overflow-hidden rounded-lg bg-gray-100">
                    {/* <img src={"https://random.imagecdn.app/1152/864"} className="object-cover object-center" /> */}
                    <img
                      src={`https://picsum.photos/id/${value.PK_Produkt_ID}/500/500`}
                      className="object-cover object-center"
                    />
                  </div>
                  <div className="mt-4 flex items-center justify-between space-x-8 text-base font-medium text-gray-900">
                    <h3>
                      <span>
                        <span aria-hidden="true" className="absolute inset-0" />
                        {value.Bezeichnung}
                      </span>
                    </h3>
                    <p>{value.Preis}€</p>
                  </div>
                  <p className="mt-1 text-sm text-gray-500 truncate">
                    {value.Beschreibung}
                  </p>
                  <div className="flex flex-col">
                  <div
                      className="w-full flex flex-row justify-between gap-4 my-2"
                      aria-hidden="true"
                    >
                      <div className="w-full rounded-md bg-gray-200 hover:bg-gray-300 px-4 py-2 text-center text-sm font-medium text-gray-900 backdrop-blur backdrop-filter transition" onClick={() => { router.push(`/admin/products/edit/${value.PK_Produkt_ID}`)}}>
                        Edit
                      </div>
                      <div className="w-full rounded-md bg-gray-200 hover:bg-gray-300 px-4 py-2 text-center text-sm font-medium text-gray-900 backdrop-blur backdrop-filter transition" onClick={() => { handleDelete(value.PK_Produkt_ID)}}  >
                        Delete
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Company;
