import "./globals.css";

export const metadata = {
  title: "EchoesEngine AI Video Generator",
  description: "Public deployment shell and generator interface for EchoesEngine AI video creation."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
