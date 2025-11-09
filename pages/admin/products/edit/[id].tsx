import { AdminSidepanel } from "@/components/adminsidepanel/adminsidepanel";
import { Product } from "@/pages/api/products";
import { PhotoIcon, UserCircleIcon } from "@heroicons/react/24/solid";
import axios from "axios";
import { GetServerSideProps, InferGetServerSidePropsType } from "next";
import Head from "next/head";
import { useRouter } from "next/router";
import { useState } from "react";

export const getServerSideProps = (async ({ query }) => {
  // Fetch data from external API
  try {
    const product = await axios.post<Product[]>(
      "http://localhost:3000/api/products/",
      {
        PK_Produkt_ID: parseInt(query["id"] as string),
      }
    );
    console.log(product.data);
    return {
      props: {
        product: product.data[0] as Product,
      },
    };
  } catch (err) {
    return {
      props: {
        product: {} as Product,
      },
      redirect: {
        permanent: false,
        destination: "/admin/products",
      },
    };
  }

  // Pass data to the page via props
}) satisfies GetServerSideProps<{ product: Product }>;

export default function EditProduct({
  product,
}: InferGetServerSidePropsType<typeof getServerSideProps>) {
  const [bezeichnung, setBezeichnung] = useState(product.Bezeichnung);
  const [beschreibung, setBeschreibung] = useState(product.Beschreibung);
  const [preis, setPreis] = useState(product.Preis);
  const [istPrivat, setPrivat] = useState(product.IstPrivat);

  const router = useRouter();
  const handleSubmit = async () => {
    try {
      const response = await axios.post(
        "/api/products/update",
        {
          PK_Produkt_ID: product.PK_Produkt_ID,
          Bezeichnung: bezeichnung,
          Beschreibung: beschreibung,
          Preis: preis,
          IstPrivat: istPrivat,
          FK_Produktart_ID: product.FK_Produktart_ID,
        }
      );

      if (response) {
        router.push("/admin/products");
      }
    } catch (err) {
      console.log(err);
    }
  };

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
            Edit Product
          </p>
        </div>
        <div className="w-full bg-white">
          <div className="mx-auto max-w-2xl p-4 lg:max-w-7xl lg:px-8">
            <form>
              <div className="space-y-12">
                <div className="border-b border-gray-900/10 pb-12">
                  <h2 className="text-xl font-semibold leading-7 text-gray-900">
                    Product Information
                  </h2>
                  <div className="mt-5 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
                    <div className="sm:col-span-3">
                      <label
                        htmlFor="Bezeichnung"
                        className="block text-sm font-medium leading-6 text-gray-900"
                      >
                        Product Name
                      </label>
                      <div className="mt-2">
                        <input
                          type="text"
                          name="Bezeichnung"
                          id="Bezeichnung"
                          defaultValue={product.Bezeichnung}
                          autoComplete="ProductName"
                          className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-800 sm:text-sm sm:leading-6"
                          onChange={(e) => {
                            setBezeichnung(e.target.value);
                          }}
                        />
                      </div>
                    </div>

                    <div className="col-span-full">
                      <label
                        htmlFor="product-photo"
                        className="block text-sm font-medium leading-6 text-gray-900"
                      >
                        Product photo
                      </label>
                      <div className="mt-2 flex justify-center rounded-lg border border-dashed border-gray-900/25 px-6 py-10">
                        <div className="text-center">
                          <PhotoIcon
                            className="mx-auto h-12 w-12 text-gray-300"
                            aria-hidden="true"
                          />
                          <div className="mt-4 flex text-sm leading-6 text-gray-600">
                            <label
                              htmlFor="file-upload"
                              className="relative cursor-pointer rounded-md bg-white font-semibold text-blue-800 focus-within:outline-none focus-within:ring-2 focus-within:ring-blue-800 focus-within:ring-offset-2 hover:text-blue-700"
                            >
                              <span>Upload a file</span>
                              <input
                                id="file-upload"
                                name="file-upload"
                                type="file"
                                className="sr-only"
                              />
                            </label>
                            <p className="pl-1">or drag and drop</p>
                          </div>
                          <p className="text-xs leading-5 text-gray-600">
                            PNG, JPG, GIF up to 10MB
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="col-span-full">
                      <label
                        htmlFor="Beschreibung"
                        className="block text-sm font-medium leading-6 text-gray-900"
                      >
                        Description
                      </label>
                      <div className="mt-2">
                        <textarea
                          id="Beschreibung"
                          name="Beschreibung"
                          defaultValue={product.Beschreibung}
                          rows={3}
                          className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-800 sm:text-sm sm:leading-6"
                          onChange={(e) => {
                            setBeschreibung(e.target.value);
                          }}
                        />
                      </div>
                    </div>

                    <div className="sm:col-span-3">
                      <label
                        htmlFor="Preis"
                        className="block text-sm font-medium leading-6 text-gray-900"
                      >
                        Price
                      </label>
                      <div className="mt-2">
                        <input
                          type="number"
                          step="0.01"
                          min="0"
                          name="Preis"
                          id="Preis"
                          defaultValue={product.Preis}
                          autoComplete="ProductName"
                          className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-800 sm:text-sm sm:leading-6"
                          onChange={(e) => {
                            setPreis(parseFloat(e.target.value));
                          }}
                        />
                      </div>
                    </div>

                    <div className="relative flex items-end pb-1.5 sm:ml-4 gap-x-3">
                      <div className="flex items-center h-6">
                        <input
                          id="IstPrivat"
                          name="IstPrivat"
                          type="checkbox"
                          defaultChecked={product.IstPrivat}
                          className="h-4 w-4 rounded border-gray-300 text-blue-800 focus:ring-blue-800"
                          onChange={(e) => {
                            setPrivat(e.target.value as unknown as boolean);
                          }}
                        />
                      </div>
                      <div className="text-sm leading-6">
                        <label
                          htmlFor="IstPrivat"
                          className="font-medium text-gray-900"
                        >
                          Is Private
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-end gap-x-6">
                <button
                  type="button"
                  className="text-sm font-semibold leading-6 text-gray-900"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="rounded-md bg-blue-800 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800"
                  onClick={() => handleSubmit()}
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}
