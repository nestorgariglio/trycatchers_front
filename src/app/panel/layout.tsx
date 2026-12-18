import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Panel de gestión | TryCatchers",
  description: "Área operativa y administrativa de TryCatchers.",
};

export default function PanelLayout({ children }: LayoutProps<"/panel">) {
  return <>{children}</>;
}
