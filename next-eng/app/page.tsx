import type { Metadata } from 'next'

import MainPageLayout from './components/MainPageLayout'

import 'bootstrap/dist/css/bootstrap-grid.css'
import 'bootstrap/dist/css/bootstrap-utilities.css'
import './styles/index.sass'


export const metadata: Metadata = {
  title: 'Lev Vasilev',
}


const LevPage = () => {
  return <MainPageLayout />
}

export default LevPage
