import { LevCodePanel } from '../../LevCodePanel'
import { projects as allProjects } from '../Config'

const Projects = ({ projects }: { projects: string[] }) => (
  <div className='lev__projects'>
    {allProjects
      .filter(project => projects.includes(project.id))
      .map(project => (
        <LevCodePanel
          key={project.id}
          files={[project.preview]}
          fontSize={17}
          className='mb-5'
          disableItemsEdit
        />
      ))}
  </div>
)

export default Projects
