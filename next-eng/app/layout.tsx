import type { Metadata, Viewport } from 'next'
import { SiteLoadedProvider } from './components/SiteLoaded/Render'

import './globals.sass'


export const metadata: Metadata = {
  title: 'Lev Vasilev Portfolio',
  description: 'Lev Vasilev Portfolio',
}

export const viewport: Viewport = {
  viewportFit: 'cover',
  // themeColor: '#dec8f7',
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang='en'>
      <body>
        <div className='page-gradient' aria-hidden='true' />
        <SiteLoadedProvider>
          {children}
        </SiteLoadedProvider>
      </body>
    </html>
  )
}
