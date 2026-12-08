import type { Metadata } from 'next'

import ConfiguredPage from './components/ConfiguredPage'

import 'bootstrap/dist/css/bootstrap-grid.css'
import 'bootstrap/dist/css/bootstrap-utilities.css'
import './index.sass'


export const metadata: Metadata = {
  title: 'Lev Vasilev',
}


const LevPage = () => {
  return <ConfiguredPage />
}

export default LevPage
