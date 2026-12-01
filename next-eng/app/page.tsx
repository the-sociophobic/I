import type { Metadata } from 'next'
import 'bootstrap/dist/css/bootstrap-grid.css'
import LevCodePanel from './components/LevCodePanel'
import LevPanelReveal from './components/LevCodePanel/Reveal'
import './index.sass'
import { CodeFile, ImageOrText } from './components/LevCodePanel/codeFiles'

export const metadata: Metadata = {
  title: 'Lev Vasilev',
}

const files: CodeFile[] = [
  {
    name: 'index.ts',
    contents: [
      '// I develop state of art apps',
      { type: 'text', text: '', speed: .2 },
      { type: 'text', text: '', speed: .2 },
      { type: 'text', text: '', speed: .2 },
      { type: 'img', src: '/greenfrog.png', maxWidth: '100px' }
    ]
  },
]

const demoContents: ImageOrText[] = ['// Test line', { type: 'img', src: '/greenfrog.png', maxWidth: '100px' }, '// Test line']

const projectFiles: CodeFile[][] = [
  [{ name: 'kiss-graph.com', contents: demoContents }],
  [{ name: 'Layout3d', contents: demoContents }],
  [{ name: 'Fabriq', contents: demoContents }],
  [{ name: 'Artists UBI', contents: demoContents }],
]

export default function LevPage() {
  return (
    <main className='lev'>
      <section className='lev__section' aria-labelledby='lev-title'>
        <div className='container'>
          <h1 className='lev__title' id='lev-title'><span>I’m</span> Lev Vasilev</h1>
          <LevPanelReveal>
            <LevCodePanel files={files} typed focus />
            {/* <LevFrog bottom={10} right={10} /> */}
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
