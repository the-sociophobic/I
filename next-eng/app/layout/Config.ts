import type { CodeFile } from '../components/LevCodePanel/codeFiles'
import type { Config } from '../components/MainPageLayout/Config'


const id = 'layout'

const title: CodeFile[] = [
  {
    name: 'index.ts',
    speed: 1.4,
    contents: [
      { type: 'img', src: '/greenfrog.png', maxWidth: '200px', appearPixelated: true, duration: 4500 },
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

const config: Partial<Config> = { id, title, projects: ['kiss-graph.com', 'Artists UBI', 'Fabriq'] }

export default config
