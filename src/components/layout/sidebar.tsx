import type { Page } from '@/components/features/requests/types/page'

type SidebarProps = {
  currentPage: Page
  onChangePage: (page: Page) => void
}

const Sidebar = (props: SidebarProps) => {
  const isRequestsActive =
    props.currentPage === 'requests' ||
    props.currentPage === 'request-detail' ||
    props.currentPage === 'request-new'

  return (
    <aside className="w-60 bg-slate-900 px-4 py-6 text-white">
      <h1 className="mb-6 text-2xl font-bold">RequestFlow</h1>

      <nav className="flex flex-col gap-3">
        <button
          onClick={() => props.onChangePage('dashboard')}
          className={
            props.currentPage === 'dashboard'
              ? 'rounded bg-slate-700 px-2 py-1 text-left'
              : 'rounded px-2 py-1 text-left hover:bg-slate-800'
          }
        >
          ダッシュボード
        </button>

        <button
          onClick={() => props.onChangePage('requests')}
          className={
            isRequestsActive
              ? 'rounded bg-slate-700 px-2 py-1 text-left'
              : 'rounded px-2 py-1 text-left hover:bg-slate-800'
          }
        >
          申請一覧
        </button>
      </nav>
    </aside>
  )
}

export default Sidebar
