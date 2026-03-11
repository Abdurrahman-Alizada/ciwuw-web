"use client";

import { Montserrat } from "next/font/google";
import ReactGA from "react-ga4";
import { Provider } from "react-redux";
import { useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import "bootstrap/dist/css/bootstrap.css";
import "./globals.css";
import "../assets/css/index.css";
import "react-toastify/dist/ReactToastify.css";

import store from "@/lib/store";
import { Suspense } from "react";
import Spinner from "../components/spinner/spinner";
import { SessionProvider } from "next-auth/react";
import { ToastContainer } from "react-toastify";
import Script from "next/script";

const inter = Montserrat({
  subsets: ["latin"],
  weight: ["100", "500"],
});

export default function RootLayout({ children }) {
  useEffect(() => {
    ReactGA.initialize("G-YSHYRCQTQS"); // Replace with your GA4 measurement ID
  }, []);

  return (
    <html lang="en">
      <head>
        <Script
          src="https://cdn.jsdelivr.net/npm/react/umd/react.production.min.js"
          strategy="afterInteractive"
          crossOrigin="anonymous"
        />
        <Script
          src="https://cdn.jsdelivr.net/npm/react-dom/umd/react-dom.production.min.js"
          strategy="afterInteractive"
          crossOrigin="anonymous"
        />
        <Script
          src="https://cdn.jsdelivr.net/npm/react-bootstrap@next/dist/react-bootstrap.min.js"
          strategy="afterInteractive"
          crossOrigin="anonymous"
        />
      </head>
      <body className={inter.className}>
        <Toaster />
        <ToastContainer
          position="top-right"
          autoClose={2000}
          hideProgressBar={true}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          theme="colored"
          pauseOnHover
        />
        <Provider store={store}>
          <SessionProvider>
            <Suspense fallback={<Spinner />}>
              {children}
            </Suspense>
          </SessionProvider>
        </Provider>
      </body>
    </html>
  );
}
