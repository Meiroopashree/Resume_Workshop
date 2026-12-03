import "./globals.css";

export const metadata = {
  title: "AI Resume Analyzer",
  description: "Get instant AI feedback on your resume — built live at the Full-Stack AI workshop",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
