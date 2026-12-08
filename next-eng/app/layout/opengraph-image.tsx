import { ImageResponse } from 'next/og'

import MainPageLayout from '../components/MainPageLayout'
import config from './Config'
import { withoutImageAnimations } from '../components/MainPageLayout/Config'

export const alt = 'Lev Vasilev Layout'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(
    <MainPageLayout config={withoutImageAnimations(config)} />,
    size,
  )
}
