import Head from "next/head";
import Navbar from "../../components/navigation/Navbar";
import { useState } from "react";
import { PaymentInputsWrapper, usePaymentInputs } from "react-payment-inputs";
import images from "react-payment-inputs/images";
import { CheckIcon, ClockIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { useStore } from "../explore/company";
import { faker } from "@faker-js/faker/locale/de";

const products = [
  {
    id: 1,
    name: 'Basic Tee',
    href: '#',
    price: '$32.00',
    color: 'Sienna',
    inStock: true,
    size: 'Large',
    imageSrc: 'https://tailwindui.com/img/ecommerce-images/shopping-cart-page-01-product-01.jpg',
    imageAlt: "Front of men's Basic Tee in sienna.",
  },
]


export default function Pay() {
  const [type, setType] = useState("paypal");
  const {
    wrapperProps,
    getCardImageProps,
    getCardNumberProps,
    getExpiryDateProps,
    getCVCProps,
  } = usePaymentInputs();

  const { items, remove } = useStore();

  const handleRemove = (id: number) => {
    remove(id)
  }

  return (
    <div>
      <Head>
        <title>Checkout</title>
        <meta name="viewport" content="initial-scale=1.0, width=device-width" />
      </Head>
      <Navbar />

      <div className="bg-white">
        <div className="mx-auto max-w-2xl px-4 pb-24 pt-16 sm:px-6 lg:max-w-7xl lg:px-8">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Shopping Cart
          </h1>
          <form
            className="mt-12 lg:grid lg:grid-cols-12 lg:items-start lg:gap-x-12 xl:gap-x-16"
            action={"/pay/success"}
          >
            <section aria-labelledby="cart-heading" className="lg:col-span-7">
            <h2 id="cart-heading" className="sr-only">
              Items in your shopping cart
            </h2>

            <ul role="list" className="divide-y divide-gray-200 border-b border-t border-gray-200">
              {items.map((product, productIdx) => (
                <li key={product.PK_Produkt_ID} className="flex py-6 sm:py-10">
                  <div className="flex-shrink-0">
                    <img
                      src={`/api/products/image?id=${product.PK_Produkt_ID}`}
                      className="h-24 w-24 rounded-md object-cover object-center sm:h-48 sm:w-48"
                    />
                  </div>

                  <div className="ml-4 flex flex-1 flex-col justify-between sm:ml-6">
                    <div className="relative pr-9 sm:grid sm:grid-cols-2 sm:gap-x-6 sm:pr-0">
                      <div>
                        <div className="flex justify-between">
                          <h3 className="text-sm">
                            <span className="font-medium text-gray-700 hover:text-gray-800">
                              {product.Bezeichnung}
                            </span>
                          </h3>
                        </div>
                        <div className="mt-1 flex text-sm">
                          <p className="text-gray-500 truncate">{product.Beschreibung}</p>
                        </div>
                        <p className="mt-1 text-sm font-medium text-gray-900">{product.Preis}€</p>
                      </div>

                      <div className="mt-4 sm:mt-0 sm:pr-9">
                        <div className="absolute right-0 top-0">
                          <button type="button" className="-m-2 inline-flex p-2 text-gray-400 hover:text-gray-500" onClick={() => handleRemove(product.PK_Produkt_ID)}>
                            <span className="sr-only">Remove</span>
                            <XMarkIcon className="h-5 w-5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </section>

            {/* Order summary */}
            <section
              aria-labelledby="summary-heading"
              className="mt-16 rounded-lg bg-gray-50 px-4 py-6 sm:p-6 lg:col-span-5 lg:mt-0 lg:p-8"
            >
              <h2
                id="summary-heading"
                className="text-lg font-medium text-gray-900"
              >
                Order summary
              </h2>

              <dl className="mt-6 space-y-4">
                <div className="flex items-center justify-between">
                  <dt className="text-sm text-gray-600">Subtotal</dt>
                  <dd className="text-sm font-medium text-gray-900">{items.reduce((acc, obj) => acc + parseFloat(obj.Preis as unknown as string), 0)}€</dd>
                </div>
                <div className="flex items-center justify-between border-t border-gray-200 pt-4">
                  <dt className="flex items-center text-sm text-gray-600">
                    <span>Taxes</span>
                  </dt>
                  <dd className="text-sm font-medium text-gray-900">{items.reduce((acc, obj) => acc + parseFloat(obj.Preis as unknown as string), 0)*0.20}€</dd>
                </div>
                <div className="flex items-center justify-between border-t border-gray-200 pt-4">
                  <dt className="text-base font-medium text-gray-900">
                    Order total
                  </dt>
                  <dd className="text-base font-medium text-gray-900">{items.reduce((acc, obj) => acc + parseFloat(obj.Preis as unknown as string), 0) + items.reduce((acc, obj) => acc + parseFloat(obj.Preis as unknown as string), 0)*0.20}€</dd>
                </div>
              </dl>

              <div className="mt-6 flex flex-col">
                <h2
                  id="summary-heading"
                  className="text-lg font-medium text-gray-900 mb-2"
                >
                  Personal information
                </h2>
                <label
                  htmlFor="email-address"
                  className="block text-sm font-medium text-gray-700"
                >
                  Email
                </label>
                <div className="mt-1">
                  <input
                    type="email"
                    id="email-address"
                    name="email-address"
                    autoComplete="email"
                    className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-700 focus:ring-blue-700 sm:text-sm"
                    required
                  />
                </div>
              </div>

              <div className="space-y-4 flex flex-col mt-6">
                <h2
                  id="summary-heading"
                  className="text-lg font-medium text-gray-900"
                >
                  Payment method
                </h2>
                <div className="flex items-center">
                  <input
                    id="paypal"
                    name="payment-type"
                    type="radio"
                    className="h-4 w-4 border-gray-300 text-blue-800 focus:ring-blue-700"
                    defaultChecked
                    onClick={() => setType("paypal")}
                  />
                  <label
                    htmlFor="paypal"
                    className="ml-3 block text-sm font-medium text-gray-700"
                  >
                    PayPal
                  </label>
                </div>
                <div className="flex items-center">
                  <input
                    id="card"
                    name="payment-type"
                    type="radio"
                    className="h-4 w-4 border-gray-300 text-blue-800 focus:ring-blue-700"
                    onClick={() => setType("card")}
                  />
                  <label
                    htmlFor="card"
                    className="ml-3 block text-sm font-medium text-gray-700"
                  >
                    Card
                  </label>
                </div>
              </div>

              {type == "paypal" && (
                <div className="flex flex-col mt-6 gap-2">
                  <div>
                    <label
                      htmlFor="paypal-email-address"
                      className="block text-sm font-medium text-gray-700"
                    >
                      PayPal Email
                    </label>
                    <div className="mt-1">
                      <input
                        type="email"
                        id="paypal-email-address"
                        name="paypal-email-address"
                        autoComplete="email"
                        className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-700 focus:ring-blue-700 sm:text-sm"
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="paypal-password"
                      className="block text-sm font-medium text-gray-700"
                    >
                      PayPal Password
                    </label>
                    <div className="mt-1">
                      <input
                        type="password"
                        id="paypal-password"
                        name="paypal-password"
                        className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-700 focus:ring-blue-700 sm:text-sm"
                        required
                      />
                    </div>
                  </div>
                </div>
              )}

              {type == "card" && (
                <div className="flex flex-col mt-6">
                  <PaymentInputsWrapper {...wrapperProps}>
                    {/* @ts-ignore */}
                    <svg {...getCardImageProps({ images })} />
                    <input
                      {...getCardNumberProps()}
                      className="focus:ring-0"
                      required
                    />
                    <input
                      {...getExpiryDateProps()}
                      className="focus:ring-0"
                      required
                    />
                    <input
                      {...getCVCProps()}
                      className="focus:ring-0"
                      required
                    />
                  </PaymentInputsWrapper>
                </div>
              )}

              <div className="mt-6 flex items-center">
                <input
                  type="checkbox"
                  required
                  className="h-4 w-4 rounded border-gray-300 text-blue-800 focus:ring-blue-700"
                />
                <div className="ml-2">
                  <label
                    htmlFor="same-as-shipping"
                    className="text-sm font-medium text-gray-900"
                  >
                    I accept the terms and conditions
                  </label>
                </div>
              </div>

              <div className="mt-6">
                <button
                  type="submit"
                  className={`w-full rounded-md border border-transparent px-4 py-3 text-base font-medium text-white shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-700 focus:ring-offset-2 focus:ring-offset-gray-5 transition ${items.reduce((acc, obj) => acc + parseFloat(obj.Preis as unknown as string), 0) == 0 ? "hover:cursor-not-allowed bg-gray-300 hover:bg-gray-400" : "bg-blue-800 hover:bg-blue-900"}`}
                  disabled={items.reduce((acc, obj) => acc + parseFloat(obj.Preis as unknown as string), 0) == 0}
                >
                  Pay {type == "paypal" ? "with Paypal" : "with Card"}
                </button>
              </div>
            </section>
          </form>
        </div>
      </div>
    </div>
  );
}
