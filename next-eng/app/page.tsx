import type { Metadata } from 'next'
import 'bootstrap/dist/css/bootstrap-grid.css'
import LevCodePanel from './components/LevCodePanel'
import LevFrog from './components/LevFrog'
import './index.sass'

export const metadata: Metadata = {
  title: 'Lev Vasilev',
}

const files = [
  {
    name: 'index.ts',
    contents: `// I develop state of art apps

`
  },
]

export default function LevPage() {
  return (
    <main className='lev'>
      <div className='container'>
        <h1 className='lev__title'><span>I’m</span> Lev Vasilev</h1>
        <div className='lev__panel-wrap'>
          <LevCodePanel files={files} />
          <LevFrog bottom={10} right={10} />
        </div>
      </div>
    </main>
  )
}
