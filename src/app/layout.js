import "./globals.css";

export const metadata = {
  title: "Devsinc Job Monitor",
  description: "Alerts for new Associate Software Engineer jobs at Devsinc",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
