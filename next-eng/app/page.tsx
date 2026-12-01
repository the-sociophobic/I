import type { Metadata } from 'next'
import 'bootstrap/dist/css/bootstrap-grid.css'
import LevCodePanel from './components/LevCodePanel'
import LevFrog from './components/LevFrog'
import LevPanelReveal from './components/LevPanelReveal'
import './index.sass'

export const metadata: Metadata = {
  title: 'Lev Vasilev',
}

const files = [
  {
    name: 'index.ts',
    contents: `// I develop state of art apps`
  },
]

const projectFiles = [
  [{ name: 'kiss-graph.com', contents: '' }],
  [{ name: 'Layout3d', contents: '' }],
  [{ name: 'Fabriq', contents: '' }],
  [{ name: 'Artists UBI', contents: '' }],
]

export default function LevPage() {
  return (
    <main className='lev'>
      <section className='lev__section' aria-labelledby='lev-title'>
        <div className='container'>
          <h1 className='lev__title' id='lev-title'><span>I’m</span> Lev Vasilev</h1>
          <LevPanelReveal>
            <LevCodePanel files={files} typed focus />
            <LevFrog bottom={10} right={10} />
          </LevPanelReveal>
        </div>
      </section>
      <section className='lev__section' aria-labelledby='projects-title'>
        <div className='container'>
          <h2 className='lev__title' id='projects-title'><span>My</span> Projects</h2>
          <div className='lev__projects'>
            {projectFiles.map((files) => (
              <LevCodePanel key={files[0].name} files={files} />
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
