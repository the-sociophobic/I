import type { Metadata } from 'next'
import './globals.sass'

export const metadata: Metadata = {
  title: 'Lev Vasilev Portfolio',
  description: 'Lev Vasilev Portfolio',
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang='en'>
      <body>{children}</body>
    </html>
  )
}
