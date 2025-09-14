import { Inter } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
//Getting my own font from google fonts
const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Easy-Money",
  description: "One stop solution for all your financial needs.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.className}`}>
        {/*Header*/}

        <Header />{/*From components*/}

        <main className="min-h-screen">{children}</main>

        {/*Footer*/}

        <footer className="bg-blue-50 py-12">
          <div className="container mx-auto px-4 text-center text-gray-600">
            <p>© 2024 Easy-Money. All rights reserved.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
