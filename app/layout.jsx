import "./globals.css";
import LenisProvider from "../components/LenisProvider";

export const metadata = {
  title: "CareerPilot AI | Career Readiness Platform",
  description: "An AI-assisted career readiness platform for university students."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="cupcake">
      <body>
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}
