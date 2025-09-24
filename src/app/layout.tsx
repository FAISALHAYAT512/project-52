import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Tourism in Pakistan",
  description: "Explore the beauty of Pakistan's tourism and destinations",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header className="bg-green-700 text-white p-4">
          <nav className="flex justify-center gap-6 font-semibold text-lg">
            <Link href="/">Home</Link>
            <Link href="/destinations">Destinations</Link>
            <Link href="/contact">Contact</Link>
          </nav>
        </header>

        <main>{children}</main>

        <footer className="bg-gray-900 text-white text-center p-4 mt-8">
          © {new Date().getFullYear()} Tourism in Pakistan | Developed by Faisal Hayat
        </footer>
      </body>
    </html>
  );
}
