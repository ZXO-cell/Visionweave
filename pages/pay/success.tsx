import Head from "next/head";
import Navbar from "../../components/navigation/Navbar";
import { useEffect, useState } from "react";
import { GetServerSideProps, InferGetServerSidePropsType } from "next";
import { useStore } from "../explore/company";
import { faker } from "@faker-js/faker/locale/de_AT";

export const getServerSideProps = (async () => {
    const orderNumber: number = Math.floor(Math.random() * (999999 - 100000 + 1) + 100000)

    return { props: { orderNumber } }
  }) satisfies GetServerSideProps<{ orderNumber: number }>

  
export default function PaymentSuccess({
    orderNumber,
  }: InferGetServerSidePropsType<typeof getServerSideProps>) {

    const { items } = useStore();

    return (
        <div>
      <Head>
        <title>Payment Success</title>
        <meta name="viewport" content="initial-scale=1.0, width=device-width" />
      </Head>
      <Navbar />
      <main className="bg-white px-4 pb-24 pt-16 sm:px-6 sm:pt-24 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-3xl">
        <div className="max-w-xl">
          <h1 className="text-base font-medium text-blue-800">Thank you!</h1>
          <p className="mt-2 text-4xl font-bold tracking-tight">It&apos;s on the way! 🎉</p>
          <p className="mt-2 text-base text-gray-500">Your order #{orderNumber} has been registered and will soon be delivered via email.</p>
        </div>

        <div className="mt-10 border-t border-gray-200">
          <h2 className="sr-only">Your order</h2>

          <h3 className="sr-only">Items</h3>
          {items.map((product) => (
            <div key={product.PK_Produkt_ID} className="flex space-x-6 border-b border-gray-200 py-10">
              <img
                src={`/api/products/image?id=${product.PK_Produkt_ID}`}
                className="h-20 w-20 flex-none rounded-lg bg-gray-100 object-cover object-center sm:h-40 sm:w-40"
              />
              <div className="flex flex-auto flex-col">
                <div>
                  <h4 className="font-medium text-gray-900">
                    <span>{product.Bezeichnung}</span>
                  </h4>
                  <p className="max-w-80 mt-2 text-sm text-gray-600 truncate">{product.Beschreibung}</p>
                </div>
                <div className="mt-6 flex flex-1 items-end">
                  <dl className="flex space-x-4 divide-x divide-gray-200 text-sm sm:space-x-6">
                    
                    <div className="flex">
                      <dt className="font-semibold text-gray-900">Price</dt>
                      <dd className="ml-2 text-gray-700">{product.Preis}€</dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          ))}

          <div className="sm:ml-40 sm:pl-6">
            <h3 className="sr-only">Summary</h3>

            <dl className="space-y-6 border-t border-gray-200 pt-10 text-sm">
              <div className="flex justify-between">
                <dt className="font-medium text-gray-900">Subtotal</dt>
                <dd className="text-gray-700">{items.reduce((acc, obj) => acc + parseFloat(obj.Preis as unknown as string), 0)}€</dd>
              </div>
              <div className="flex justify-between">
                <dt className="font-medium text-gray-900">Tax</dt>
                <dd className="text-gray-700">{items.reduce((acc, obj) => acc + parseFloat(obj.Preis as unknown as string), 0)*0.2}€</dd>
              </div>
              <div className="flex justify-between">
                <dt className="font-medium text-gray-900">Total</dt>
                <dd className="text-gray-900">{items.reduce((acc, obj) => acc + parseFloat(obj.Preis as unknown as string), 0) + items.reduce((acc, obj) => acc + parseFloat(obj.Preis as unknown as string), 0)*0.2}€</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </main>
      </div>
    )
}