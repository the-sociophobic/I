import { FC } from 'react'

import { LevCodePanel } from '../LevCodePanel'
import { LevPanelReveal } from '../LevCodePanel/Reveal'
import Projects from './Projects'
import defaultConfig from './Config'
import { type MainPageLayoutProps } from './Types'


const MainPageLayout: FC<Partial<MainPageLayoutProps>> = (config) => {
  const {
    title,
    projects,
  } = { ...defaultConfig, ...config }

  return (
    <main className='lev'>
      <section className='lev__section lev__section--intro lev__section--top-padding' aria-labelledby='lev-title'>
        <div className='container'>
          <h1 className='lev__title' id='lev-title'><span>I’m</span> Lev Vasilev</h1>
          <LevPanelReveal padding='17px'>
            <LevCodePanel
              files={title}
              fontSize={19}
              fontSizeMobile={16}
              // typed
              disableItemsEdit
            />
          </LevPanelReveal>
        </div>
      </section>
      <section className='lev__section' aria-labelledby='projects-title'>
        <div className='container'>
          <h2 className='lev__title' id='projects-title'><span>My</span> Projects</h2>
          <Projects projects={projects} />
        </div>
      </section>
    </main>
  )
}

export default MainPageLayout
