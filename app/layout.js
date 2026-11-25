import "./globals.css";
import DBProvider from "@/components/DBProvider";
import Nav from "@/components/Nav";

export const metadata = { title: "Grammar Practice", description: "Practice sentence structure, nouns, tenses, pronouns and modifiers" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <DBProvider>
          <Nav />
          <main className="wrap">{children}</main>
        </DBProvider>
      </body>
    </html>
  );
}
