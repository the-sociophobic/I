import MainPageLayout from '../components/MainPageLayout'
import config from './Config'

import 'bootstrap/dist/css/bootstrap-grid.css'
import 'bootstrap/dist/css/bootstrap-utilities.css'
import '../styles/index.sass'

export default function LayoutPage() {
  return <MainPageLayout {...config} />
}
