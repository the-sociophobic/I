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
      { type: 'text', delay: 2000, text: '// I\'m a Web Developer with 10+ yrs experience' },
      // { type: 'text', text: '' },
      '// I worked in Russia, Berlin, Switzerland, Armenia, UAE',
      // { type: 'text', text: '' },
      '// My passion is web 3d. I used it for:',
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
