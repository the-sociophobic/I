import type { Metadata } from 'next'

import 'bootstrap/dist/css/bootstrap-grid.css'
import 'bootstrap/dist/css/bootstrap-utilities.css'
import './index.sass'

import { LevCodePanel } from './components/LevCodePanel'
import { LevPanelReveal } from './components/LevCodePanel/Reveal'

import type { CodeFile } from './components/LevCodePanel/codeFiles'


export const metadata: Metadata = {
  title: 'Lev Vasilev',
}

const files: CodeFile[] = [
  {
    name: 'index.ts',
    contents: [
      { type: 'img', src: '/greenfrog.png', maxWidth: '100px', appearPixelated: true },
      { type: 'text', delay: 1500, text: '// 10 years I work in tech companies' },
      { type: 'text', text: '', speed: .2 },
      '// in Russia, Berlin, Switzerland, Armenia, UAE',
      { type: 'text', text: '', speed: .2 },
      '// I developed 3d-engine that works on any device: iOS, Windows, Android, etc',
      { type: 'text', text: '', speed: .2 },
      `// It is used for:
- big-data
- e-commerse
- floorplan editor
- games
`,
      '// Check out My Projects !',
    ]
  },
]

const projects: CodeFile[] = [
  {
    name: 'kiss-graph.com',
    contents: [
      '// Social 3d graph (in browser)',
      '',
      'My pet project. Users submit gossips about who kissed who)) Site renders it into interactive 3D graph',
      'Real time render of 2k+ nodes. Can add new nodes and recalculate graph 3D structure',
      '',
      { type: 'button', title: 'Try', link: 'https://kiss-graph.com', newTab: true },
      '',
      { type: 'img', src: '/kiss-graph.jpg', maxWidth: '90%', appearPixelated: true }
    ]
  },
  {
    name: 'Layout3d',
    contents: [
      '// 3D apartment floorplan editor (in browser)',
      '',
      '2023-2026 I worked full time on development of a browser-based apartment floorplan editor',
      'I architected and developed full 3d visualisation system. Procedural generation and rendering of 3D apartment scenes from 2D plan. Plan edits in 3D sync with 2D and vice versa',
      'I engineered a multi-level background caching and pre-calculation system for user editing scenarios, ensuring instant switching between floor slices. Complex scenes kept native browser FPS',
      '',
      { type: 'button', title: 'Unreleased', newTab: true },
      '',
      { type: 'img', src: '/Layout3d.jpg', maxWidth: '90%', appearPixelated: true }
    ]
  },
  {
    name: 'Artists UBI',
    contents: [
      '// Landing with 3D game (in browser)',
      '',
      'I developed simple 3D game for AR-theater promo',
      '',
      { type: 'button', title: 'Try', link: 'https://the-sociophobic.github.io/Vilisov-BBD', newTab: true },
      '',
      { type: 'img', src: '/UBI.jpg', maxWidth: '90%', appearPixelated: true }
    ]
  },
  {
    name: 'Fabriq',
    contents: [
      '// E-commerce platfotm with 3D interface (in browser)',
      '',
      'In 2023 I worked as a Web3D developer on NDA project. I made 3D visualization of 10k+ items. Wrote a lot of custom shaders and optimisations',
      'All in all it looked like Assassin\'s Creed Animus))',
      '',
      { type: 'button', title: 'Unreleased' },
      '',
      { type: 'img', src: '/Fabriq.jpg', maxWidth: '90%', appearPixelated: true }
    ]
  },
]

const LevPage = () => {
  return (
    <main className='lev'>
      <section className='lev__section lev__section--top-padding' aria-labelledby='lev-title'>
        <div className='container'>
          <h1 className='lev__title' id='lev-title'><span>I’m</span> Lev Vasilev</h1>
          <LevPanelReveal>
            <LevCodePanel
              files={files}
              fontSize={17}
              typed
              // focus
              disableItemsEdit
            />
          </LevPanelReveal>
        </div>
      </section>
      <section className='lev__section' aria-labelledby='projects-title'>
        <div className='container'>
          <h2 className='lev__title' id='projects-title'><span>My</span> Projects</h2>
          <div className='lev__projects'>
            {projects.map(project => (
              <LevCodePanel
                key={project.name}
                files={[project]}
                fontSize={17}
                className='mb-5'
                disableItemsEdit
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

export default LevPage
