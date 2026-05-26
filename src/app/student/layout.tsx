import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Plataforma educativa",
  robots: {
    index: false,
    follow: false,
  },
};

export default function StudentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
