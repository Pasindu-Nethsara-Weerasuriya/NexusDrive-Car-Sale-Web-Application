import type { Metadata } from "next";
import { Syncopate, Plus_Jakarta_Sans, Geist } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import { cn } from "@/lib/utils";
import { Toaster } from "sonner";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const syncopate = Syncopate({

  weight:["400", "700"],

  variable: "--font-syncopate",

  subsets: ["latin"],

});

const jakarta = Plus_Jakarta_Sans({

  variable: "--font-jakarta",

  subsets: ["latin"],

});

export const metadata: Metadata = {

  title: "Nexus Drive",

  description: "Driven By Innovation",

  icons: {

    icon:"/images/favicon.png",

  }

};

export default function RootLayout({

  children,

}: Readonly<{

  children: React.ReactNode;

}>) {

  return (

    <html lang="en" className={cn("h-full", "antialiased", syncopate.variable, jakarta.variable, "font-sans", geist.variable)} >

      <body className="min-h-full flex flex-col">

        <Header/>

        {/* sooner notification */}

        <Toaster richColors position="top-right" closeButton theme="system"/>

        {/* sooner notification */}

        {children}

        <Footer/>
        
      </body>

    </html>

  );

}
