import { readFile } from 'node:fs/promises'
import path from 'node:path'

import type { Config } from './MainPageLayout/Config'

const OpenGraphPage = async ({ config }: { config: Config }) => {
  const intro = config.files[0]
  const lines = intro?.contents ?? []
  const image = lines.find(line => typeof line !== 'string' && line.type === 'img')
  const imageData = image && typeof image !== 'string' && image.type === 'img'
    ? await readFile(path.join(process.cwd(), 'public', image.src.replace(/^\/+/, '')))
    : null

  return (
    <div
      style={{
        background: '#dec8f7',
        color: '#050408',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        padding: '64px',
        width: '100%',
      }}
    >
      <div style={{ color: '#8126a4', display: 'flex', fontSize: 32 }}>Lev Vasilev</div>
      <div style={{ display: 'flex', flexDirection: 'column', fontFamily: 'monospace', fontSize: 24, marginTop: 32, whiteSpace: 'pre-wrap' }}>
        {lines.map((line, index) => {
          if (typeof line === 'string') return <div key={index}>{line}</div>
          if (line.type === 'text') return <div key={index}>{line.text}</div>
          if (line.type === 'img') {
            // eslint-disable-next-line @next/next/no-img-element
            return imageData && line === image ? <img key={index} src={`data:image/png;base64,${imageData.toString('base64')}`} alt='' width={100} height={100} style={{ objectFit: 'contain' }} /> : null
          }
          return null
        })}
      </div>
    </div>
  )
}

export default OpenGraphPage
