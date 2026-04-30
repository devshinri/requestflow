import type { Page } from '@/components/features/requests/types/page'

type HeaderProps = {
  currentPage: Page
}

const Header = (props: HeaderProps) => {
  const breadcrumbMap: Record<Page, string[]> = {
    dashboard: ['ホーム', 'ダッシュボード'],
    requests: ['ホーム', '申請一覧'],
    'request-detail': ['ホーム', '申請一覧', '申請詳細'],
    'request-new': ['ホーム', '申請一覧', '新規申請'],
  }

  const breadcrumbs = breadcrumbMap[props.currentPage]

  return (
    <header className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4">
      <div className="flex items-center gap-2 text-sm text-slate-500">
        {breadcrumbs.map((item, index) => (
          <div key={item} className="flex items-center gap-2">
            <span>{item}</span>
            {index < breadcrumbs.length - 1 && <span>/</span>}
          </div>
        ))}
      </div>

      <p className="font-medium text-slate-900">前城</p>
    </header>
  )
}

export default Header
