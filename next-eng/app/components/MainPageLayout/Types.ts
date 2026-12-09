import { CodeFile } from '../LevCodePanel/codeFiles'


export type MainPageLayoutProps = {
  id: string
  title: CodeFile[]
  projects: string[]
}

export type Project = { id: string; preview: CodeFile }
