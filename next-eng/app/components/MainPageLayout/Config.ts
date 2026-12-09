import type { CodeFile } from '../LevCodePanel/codeFiles'
import { projects } from './Projects/Config'
import { MainPageLayoutProps } from './Types'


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

const config: MainPageLayoutProps = { id, title, projects: projects.map(project => project.id) }

export default config
