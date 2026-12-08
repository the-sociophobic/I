import defaultConfig from '../configs/default'
import layoutConfig from '../configs/layoutConfig'


export const getConfig = (pageId?: string) => {
  switch (pageId) {
    case 'layout':
      return layoutConfig
    default:
      return defaultConfig
  }
}
