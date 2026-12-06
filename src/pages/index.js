import { HomePage } from './home'
import { LinxPage } from './linx'
import { NeemuPage } from './neemu'
import { ComAtomicPage } from './comatomic'
import { SemAtomicPage } from './sematomic'

export const routes = [
  { path: '/', Component: HomePage },
  { path: '/linx', Component: LinxPage },
  { path: '/neemu', Component: NeemuPage },
  { path: '/comAtomic', Component: ComAtomicPage },
  { path: '/semAtomic', Component: SemAtomicPage }
]
