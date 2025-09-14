export const metadata = {
  title: "Mi Tienda",
  description: "Proyecto base con Next.js y Tailwind",
}

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}
