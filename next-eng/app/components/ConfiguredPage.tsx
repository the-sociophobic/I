'use client'

import { useSyncExternalStore } from 'react'

import { LevCodePanel } from './LevCodePanel'
import { LevPanelReveal } from './LevCodePanel/Reveal'
import { getConfig } from '../utils/getConfig'
import defaultConfig from '../configs/default'


const subscribe = () => () => { }


const ConfiguredPage = () => {
  const config = useSyncExternalStore(subscribe, getConfig, () => defaultConfig)
  const {
    files,
    projects,
  } = config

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

export default ConfiguredPage
