import { Suspense } from 'react'

import MainPageLayout from '../components/MainPageLayout'
import { getConfig } from '../utils/getConfig'

import 'bootstrap/dist/css/bootstrap-grid.css'
import 'bootstrap/dist/css/bootstrap-utilities.css'
import '../index.sass'

type PageProps = { params: Promise<{ pageId: string }> }

const PageContent = async ({ params }: PageProps) => {
  const { pageId } = await params
  return <MainPageLayout config={getConfig(pageId)} />
}

export default function Page({ params }: PageProps) {
  return (
    <Suspense fallback={null}>
      <PageContent params={params} />
    </Suspense>
  )
}
