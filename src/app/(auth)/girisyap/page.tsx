import type { Metadata } from "next";
import { AuthExperience } from "@/components/auth/AuthExperience";

export const metadata: Metadata = {
  title: "Giriş Yap",
  description:
    "Davetiyenizin durumunu, tema ayarlarını ve misafir yanıtlarını yönetmek için çift panelinize giriş yapın.",
};

export default function LoginPage() {
  return <AuthExperience />;
}
