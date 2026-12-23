import type { Metadata } from "next";
import { Moderation } from "@/components/admin/Moderation";

export const metadata: Metadata = {
  title: "Administration",
  robots: { index: false, follow: false },
};

// Page réservée aux administrateurs : le serveur refuse les données à tout autre compte
export default function AdminPage() {
  return <Moderation />;
}
