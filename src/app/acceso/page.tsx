import { AuthCard } from "./auth-card";

export const metadata = {
  title: "Acceso · Arcade Vault",
};

export default function AccesoPage() {
  return (
    <div className="flex animate-fade-in items-center justify-center px-5 py-[60px]">
      <AuthCard />
    </div>
  );
}
