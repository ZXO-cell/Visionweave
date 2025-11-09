import Head from "next/head"
import { useRouter } from "next/router"
import { useState } from "react"
import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"

type Login = {
    auth: boolean
    login: () => void
    logout: (id: number) => void
  }
  
  export const useLogin = create(
    persist<Login>(
      (set, get) => ({ 
    auth: false,
    login: () => set((state) => ({ auth: true })),
    logout: () => set((state) => ({ auth: false })),
      }),
      {
        name: 'auth', // name of the item in the storage (must be unique)
        storage: createJSONStorage(() => sessionStorage), // (optional) by default, 'localStorage' is used
      },
    ),
  )

export default function Example() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const { auth, login } = useLogin()
    const router = useRouter()

    const handleLogin = () => {
        if (email == "admin" && password == "admin") {
            login()
            router.push("/admin")
        }
    }
    return (
      <>
      <Head>
        <title>Adminpanel</title>
        <meta name="viewport" content="initial-scale=1.0, width=device-width" />
      </Head>
        <div className="bg-gray-900 flex min-h-screen flex-1 flex-col justify-center px-6 py-12 lg:px-8">
          <div className="sm:mx-auto sm:w-full sm:max-w-sm">
            <img
              className="mx-auto h-10 w-auto"
              src="/logonav.png"
            />
            <h2 className="mt-10 text-center text-2xl font-bold leading-9 tracking-tight text-white">
              Admin Login
            </h2>
          </div>
  
          <div className="mt-5 sm:mx-auto sm:w-full sm:max-w-sm">
            <form className="space-y-6" onSubmit={(e) => {
                e.preventDefault()
                handleLogin()
            }}>
              <div>
                <label htmlFor="username" className="block text-sm font-medium leading-6 text-white">
                  Username
                </label>
                <div className="mt-2">
                  <input
                    id="username"
                    name="username"
                    type="text"
                    required
                    className="block w-full rounded-md border-0 bg-white/5 py-1.5 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6"
                    onChange={(e) => {
                        setEmail(e.target.value)
                    }}
                  />
                </div>
              </div>
  
              <div>
                <div className="flex items-center justify-between">
                  <label htmlFor="password" className="block text-sm font-medium leading-6 text-white">
                    Password
                  </label>
                </div>
                <div className="mt-2">
                  <input
                    id="password"
                    name="password"
                    type="password"
                    autoComplete="current-password"
                    required
                    className="block w-full rounded-md border-0 bg-white/5 py-1.5 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6"
                    onChange={(e) => {
                        setPassword(e.target.value)
                    }}
                  />
                </div>
              </div>
  
              <div>
                <button
                  type="submit"
                  className="flex w-full justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-indigo-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
                
                >
                  Sign in
                </button>
              </div>
            </form>
          </div>
        </div>
      </>
    )
  }
  