import type { CodeFile } from '../LevCodePanel/codeFiles'
import { projects } from './Projects/Config'
import { MainPageLayoutProps } from './Types'


const id = 'default'

const title: CodeFile[] = [
  {
    name: 'index.ts',
    speed: 1.4,
    contents: [
      { type: 'img', src: '/greenfrog.png', maxWidth: '100px', appearPixelated: true, duration: 5000, imgRevealDelay: 1000 },
      // { type: 'text', text: '' },
      { type: 'text', delay: 2000, text: '// I have 10+ years experience in web development' },
      // { type: 'text', text: '' },
      '// I worked in Russia, Berlin, Switzerland, Armenia, UAE',
      // { type: 'text', text: '' },
      '// My passion is 3d development. I used it for:',
      // { type: 'text', text: '' },
      `- big-data
- e-commerse
- room editor
- games
`,
    ]
  },
]

const config: MainPageLayoutProps = { id, title, projects: projects.map(project => project.id) }

export default config
