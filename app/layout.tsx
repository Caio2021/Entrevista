import type { Metadata, Viewport } from "next"

export const metadata: Metadata = {
  title: "LW Tecnologia - Processo Seletivo",
  description: "Sistema de avaliacao de entrevistas para processo seletivo da LW Tecnologia",
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a1628",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  )
}
