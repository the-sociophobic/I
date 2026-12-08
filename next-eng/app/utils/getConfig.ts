import defaultConfig from '../configs/default'
import layoutConfig from '../configs/layoutConfig'
import { getUser } from './getUser'


export const getConfig = () => {
  const user = getUser()

  switch (user) {
    case 'layout':
      return layoutConfig
    default:
      return defaultConfig
  }
}
