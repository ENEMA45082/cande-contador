import './globals.css'

export const metadata = {
  title: 'Contador de Amor 💕',
  description: 'Cuenta regresiva hasta el regreso de mi amor',
}

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}
