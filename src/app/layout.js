// import { Geist, Geist_Mono } from "next/font/google";
// import "./globals.css";

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

// export const metadata = {
//   title: "Launch Pulse - Futuristic Next.js App",
//   description: "A cutting-edge black-themed Next.js application with 3D elements and futuristic animations",
//   keywords: "nextjs, react, 3d, animations, futuristic, black theme, framer motion, launch pulse",
//   authors: [{ name: "Launch Pulse Team" }],
//   viewport: "width=device-width, initial-scale=1",
//   themeColor: "#000000",
// };

// export default function RootLayout({ children }) {
//   return (
//      <html lang="en">
//       <body className={`${geistSans.variable} ${geistMono.variable} antialiased flex flex-col min-h-screen`}>
//         <Header />
//         <main className="flex-grow">{children}</main>
//         <Footer />
//       </body>
//     </html>
//   );
// }

import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/footer";
import LaunchPulseLoginNav from "@/components/LaunchPulseLoginNav";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Launch Pulse - Futuristic Next.js App",
  description:
    "A cutting-edge black-themed Next.js application with 3D elements and futuristic animations",
  keywords:
    "nextjs, react, 3d, animations, futuristic, black theme, framer motion, launch pulse",
  authors: [{ name: "Launch Pulse Team" }],
  viewport: "width=device-width, initial-scale=1",
  themeColor: "#000000",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased flex flex-col min-h-screen bg-black text-white`}
      >
        <LaunchPulseLoginNav/>
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
