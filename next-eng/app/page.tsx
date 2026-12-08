import type { Metadata } from 'next'

import MainPageLayout from './components/MainPageLayout'
import { getConfig } from './utils/getConfig'

import 'bootstrap/dist/css/bootstrap-grid.css'
import 'bootstrap/dist/css/bootstrap-utilities.css'
import './index.sass'


export const metadata: Metadata = {
  title: 'Lev Vasilev',
}


const LevPage = () => {
  return <MainPageLayout config={getConfig()} />
}

export default LevPage
