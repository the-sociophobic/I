import { SiteLoadedProvider } from './components/SiteLoaded'
import localFont from 'next/font/local'
// import { Outfit } from 'next/font/google'

import type { Metadata, Viewport } from 'next'

import './styles/globals.sass'

const velthovenBlack = localFont({
  src: './fonts/Velthoven Black.woff2',
  variable: '--font-velthoven-black',
  weight: '400',
  style: 'normal',
  display: 'block',
  preload: true,
  fallback: ['serif'],
})

// const outfit = Outfit({ subsets: ['latin'], weight: '400', variable: '--font-outfit' })


export const metadata: Metadata = {
  metadataBase: new URL('https://i-am-lev.site'),
  title: 'Lev Vasilev Portfolio',
  description: 'Lev Vasilev Portfolio',
  openGraph: {
    title: 'Lev Vasilev Portfolio',
    description: 'Lev Vasilev Portfolio',
    images: ['/og-image.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.jpg'],
  },
}

export const viewport: Viewport = {
  viewportFit: 'cover',
  // themeColor: '#dec8f7',
}

const RootLayout = ({ children }: LayoutProps<'/'>) => {
  return (
    <html lang='en'>
      <body className={velthovenBlack.variable}>
        <div className='page-gradient' aria-hidden='true' />
        <SiteLoadedProvider>
          {children}
        </SiteLoadedProvider>
      </body>
    </html>
  )
}

export default RootLayout
