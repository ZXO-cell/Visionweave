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
import { GetState, SetState, create } from 'zustand'
import { createJSONStorage, persist } from "zustand/middleware";

type Store = {
  items: Product[]
  add: (item: Product) => void
  remove: (id: number) => void
}

export const useStore = create(
  persist<Store>(
    (set, get) => ({ 
  items: [],
  add: (item) => set((state) => ({ items: [...state.items, item] })),
  remove: (id) => set((state) => ({ items: state.items.filter((product) => product.PK_Produkt_ID != id)}))
    }),
    {
      name: 'warenkorb', // name of the item in the storage (must be unique)
      storage: createJSONStorage(() => sessionStorage), // (optional) by default, 'localStorage' is used
    },
  ),
)


export const getServerSideProps = (async () => {
  // Fetch data from external API
  const products = await axios.post<Product[]>(
    "http://localhost:3000/api/products/",
    {
      IstPrivat: false,
    }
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
  const { items, add, remove } = useStore()

  const handleAdd = (product: Product) => {
    console.log("trying to add")
    if (items.filter(p => p.PK_Produkt_ID  === product.PK_Produkt_ID).length == 0) {
      add(product)
      console.log("added")
    }
  }
  console.log(items.length)
  return (
    <div className="flex flex-col h-screen">
      <Head>
        <title>Company Designs</title>
        <meta name="viewport" content="initial-scale=1.0, width=device-width" />
      </Head>
      <Navbar />

      <main className="grow">
        <div className="w-full bg-white">
          <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8">
          
          <div className="w-full transition p-2 flex justify-center items-center rounded-xl">
              <div className="grow"></div>
              <div className="hover:bg-gray-200 hover:cursor-pointer transition p-2.5 flex justify-center items-center rounded-xl" onClick={() => router.push("/pay")}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="w-6 h-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
                  />
                </svg>
                { items.length }
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 sm:gap-y-10 lg:grid-cols-4">
              {products.map((value) => (
                <div
                  key={value.PK_Produkt_ID}
                  className="group relative hover:cursor-pointer" onClick={() => handleAdd(value)}
                >
                  <div className="aspect-h-3 aspect-w-4 overflow-hidden rounded-lg bg-gray-100">
                    {/* <img src={"https://random.imagecdn.app/1152/864"} className="object-cover object-center" /> */}
                    <img
                      src={`/api/products/image?id=${value.PK_Produkt_ID}`}
                      className="object-cover object-center"
                    />
                    <div
                      className="flex items-end p-4 opacity-0 group-hover:opacity-100"
                      aria-hidden="true"
                    >
                      <div className="w-full rounded-md bg-white bg-opacity-75 px-4 py-2 text-center text-sm font-medium text-gray-900 backdrop-blur backdrop-filter">
                        Add to Cart
                      </div>
                    </div>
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
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default Company;
