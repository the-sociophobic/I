'use client'

import { useEffect, useState } from 'react'

import { LevCodePanel } from '../../LevCodePanel'
import { projects as allProjects } from './Config'

const Projects = ({ projects }: { projects: string[] }) => {
  const [windowLoaded, setWindowLoaded] = useState(false)

  useEffect(() => {
    const showProjects = () => setWindowLoaded(true)
    if (document.readyState === 'complete') {
      const timer = window.setTimeout(showProjects, 0)
      return () => window.clearTimeout(timer)
    }

    window.addEventListener('load', showProjects, { once: true })
    return () => window.removeEventListener('load', showProjects)
  }, [])

  if (!windowLoaded) return null

  return (
    <div className='lev__projects'>
      {allProjects
        .filter(project => projects.includes(project.id))
        .map(project => (
          <LevCodePanel
            key={project.id}
            files={[project.preview]}
            fontSize={17}
            fontSizeMobile={15}
            className='mb-5'
            disableItemsEdit
          />
        ))}
    </div>
  )
}

export default Projects
