import type { Request } from '@/components/features/requests/types/request'

type KpiCardProps = {
  label: string
  value: number
}

type DashboardPageProps = {
  requests: Request[]
}

const KpiCard = (props: KpiCardProps) => {
  return (
    <div className="rounded-lg bg-white p-4 shadow-sm">
      <p className="text-sm text-slate-500">{props.label}</p>
      <p className="mt-2 text-3xl font-bold text-slate-900">{props.value}</p>
    </div>
  )
}

const DashboardPage = (props: DashboardPageProps) => {
  const totalCount = props.requests.length

  const pendingCount = props.requests.filter(
    (request) => request.status === '申請中'
  ).length

  const approvedCount = props.requests.filter(
    (request) => request.status === '承認済み'
  ).length

  return (
    <div className="space-y-6">
      <section>
        <h2 className="text-2xl font-semibold text-slate-900">ダッシュボード</h2>
      </section>

      <section className="grid grid-cols-3 gap-4">
        <KpiCard label="総申請数" value={totalCount} />
        <KpiCard label="申請中" value={pendingCount} />
        <KpiCard label="承認済み" value={approvedCount} />
      </section>
    </div>
  )
}

export default DashboardPage
