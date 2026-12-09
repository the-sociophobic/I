import type { CodeFile } from '../LevCodePanel/codeFiles'

export type Config = {
  id: string
  title: CodeFile[]
  projects: string[]
}

export type Project = { id: string; preview: CodeFile }

export const withoutImageAnimations = (config: Partial<Config>): Partial<Config> => ({
  ...config,
  title: config.title?.map(file => ({
    ...file,
    contents: file.contents.map(line => typeof line === 'object' && line.type === 'img' ? { ...line, appearPixelated: false } : line),
  })),
})


const id = 'default'

const title: CodeFile[] = [
  {
    name: 'index.ts',
    speed: 1.4,
    contents: [
      { type: 'img', src: '/greenfrog.png', maxWidth: '100px', appearPixelated: true, duration: 5500 },
      { type: 'text', text: '' },
      { type: 'text', delay: 2000, text: '// 10 years I work in tech companies' },
      { type: 'text', text: '' },
      '// in Russia, Berlin, Switzerland, Armenia, UAE',
      { type: 'text', text: '' },
      '// I developed 3d-engine that works on any device: iOS, Windows, Android, etc',
      { type: 'text', text: '' },
      `// It is used for:
- big-data
- e-commerse
- games
`,
      '// Check out My Projects !',
    ]
  },
]

export const projects: Project[] = [
  {
    id: 'kiss-graph.com',
    preview: {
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
    }
  },
  {
    id: 'Layout3d',
    preview: {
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
    }
  },
  {
    id: 'Artists UBI',
    preview: {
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
    }
  },
  {
    id: 'Fabriq',
    preview: {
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
    }
  },
]

const config: Config = { id, title, projects: projects.map(project => project.id) }

export default config
