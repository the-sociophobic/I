import { readFile } from 'node:fs/promises'
import path from 'node:path'

import type { MainPageLayoutProps } from './MainPageLayout/Types'
import type { ImageOrText } from './LevCodePanel/codeFiles'

const OpenGraphPage = async ({ config }: { config: MainPageLayoutProps }) => {
  const intro = config.title[0]
  const lines = intro?.contents ?? []
  const image = lines.find(line => typeof line !== 'string' && line.type === 'img')
  const imageData = image && typeof image !== 'string' && image.type === 'img'
    ? await readFile(path.join(process.cwd(), 'public', image.src.replace(/^\/+/, '')))
    : null
  const rows = lines.flatMap<ImageOrText>(line => {
    if (typeof line === 'string') return line.split(/\r\n?|\n/)
    if (line.type === 'text') return line.text.split(/\r\n?|\n/)
    return [line]
  })

  return (
    <div
      style={{
        background: 'radial-gradient(ellipse at 30% 25%, #a0bdd3 0%, #aeade3 45%, #dec8f7 92%)',
        color: '#050408',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', width: 720 }}>
        <div style={{ display: 'flex', fontSize: 48, fontWeight: 800, marginBottom: 30 }}>
          <span style={{ color: '#8126a4' }}>I’m</span><span style={{ marginLeft: 12 }}>Lev Vasilev</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', background: '#2d2955', border: '1px solid #222041', color: '#aa9aef' }}>
          <div style={{ display: 'flex', height: 36, borderBottom: '1px solid #161432' }}>
            <div style={{ display: 'flex', alignItems: 'center', padding: '0 16px', background: '#1e1b3c', borderBottom: '2px solid #e6ce55', color: '#fff', fontSize: 15 }}>
              <span style={{ color: '#79c9d8', marginRight: 8, fontWeight: 700 }}>TS</span>{intro?.name ?? 'index.ts'}
            </div>
          </div>
          <div style={{ display: 'flex', height: 22, paddingLeft: 20, fontSize: 12 }}>src › {intro?.name ?? 'index.ts'}</div>
          <div style={{ display: 'flex', flexDirection: 'column', paddingBottom: 18, fontSize: 16 }}>
            {rows.map((line, index) => (
              <div key={index} style={{ display: 'flex', minHeight: 23 }}>
                <div style={{ display: 'flex', justifyContent: 'flex-end', width: 55, paddingRight: 16, color: '#9d8fe0', background: '#29254e' }}>{index + 1}</div>
                <div style={{ display: 'flex', flex: 1, paddingLeft: 4, color: typeof line === 'string' && line.trimStart().startsWith('//') ? '#d59aff' : '#a2ffff', whiteSpace: 'pre-wrap' }}>
                  {typeof line === 'string' ? line || ' ' : line.type === 'img' && imageData && line === image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={`data:image/png;base64,${imageData.toString('base64')}`} alt='' width={76} height={76} style={{ objectFit: 'contain' }} />
                  ) : ' '}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default OpenGraphPage
