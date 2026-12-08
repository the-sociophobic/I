import { ImageResponse } from 'next/og'

import OpenGraphPage from '../components/OpenGraphPage'
import config from './Config'
import defaultConfig from '../components/MainPageLayout/Config'

export const alt = 'Lev Vasilev Layout'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function Image() {
  return new ImageResponse(
    await OpenGraphPage({ config: { ...defaultConfig, ...config } }),
    size,
  )
}
