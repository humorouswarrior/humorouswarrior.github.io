import { Outfit } from "next/font/google";
import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";

const outfit = Outfit({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"], display: "swap" });

export const metadata = {
  title: "Vaibhav Khandelwal · Software Engineer",
  description:
    "Routing/IP software engineer at Ciena: network automation over gNMI, gNSI and OpenConfig, and self-hosted AI tools that verify their answers.",
  openGraph: {
    title: "Vaibhav Khandelwal · Software Engineer",
    description:
      "Network automation at Ciena and AI tools that show their sources: an MCP server, verified document Q&A and a multi-agent support assistant.",
    url: "https://humorouswarrior.github.io/Portfolio/",
    type: "website",
  },
  icons: { icon: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/favicon.svg` },
};

export const viewport = { themeColor: "#121212" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={outfit.className}>{children}</body>
    </html>
  );
}
