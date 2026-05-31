import "./globals.css";

export const metadata = {
  title: "Stacks Puzzle Game",
  description: "A fully pro on-chain puzzle game on Stacks.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
