import StatusBadge from '@/components/ui/status-badge'
import type { Request, RequestStatus } from '@/components/features/requests/types/request'

type RequestDetailPageProps = {
  requestId: string
  requests: Request[]
  onBack: () => void
  onUpdateStatus: (requestId: string, nextStatus: RequestStatus) => void
}

const RequestDetailPage = (props: RequestDetailPageProps) => {
  const request = props.requests.find((item) => item.id === props.requestId)

  if (!request) {
    return (
      <div className="space-y-6">
        <section>
          <h2 className="text-2xl font-semibold text-slate-900">申請詳細</h2>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-6">
          <p className="text-slate-600">対象の申請が見つかりません</p>
        </section>

        <section>
          <button
            className="rounded-lg border border-slate-300 px-4 py-2"
            onClick={props.onBack}
          >
            戻る
          </button>
        </section>
      </div>
    )
  }

  const isPending = request.status === '申請中'

  return (
    <div className="space-y-6">
      <section>
        <h2 className="text-2xl font-semibold text-slate-900">申請詳細</h2>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="space-y-4">
          <p className="flex items-center justify-between border-b border-slate-100 pb-3">
            <span className="font-medium text-slate-500">申請ID</span>
            <span className="text-slate-900">{request.id}</span>
          </p>

          <p className="flex items-center justify-between border-b border-slate-100 pb-3">
            <span className="font-medium text-slate-500">タイトル</span>
            <span className="text-slate-900">{request.title}</span>
          </p>

          <p className="flex items-center justify-between border-b border-slate-100 pb-3">
            <span className="font-medium text-slate-500">種類</span>
            <span className="text-slate-900">{request.type}</span>
          </p>

          <p className="flex items-center justify-between border-b border-slate-100 pb-3">
            <span className="font-medium text-slate-500">ステータス</span>
            <StatusBadge status={request.status} />
          </p>

          <p className="flex items-center justify-between border-b border-slate-100 pb-3">
            <span className="font-medium text-slate-500">申請日</span>
            <span className="text-slate-900">{request.applicationDate}</span>
          </p>

          <p className="flex items-center justify-between">
            <span className="font-medium text-slate-500">申請者</span>
            <span className="text-slate-900">{request.applicant}</span>
          </p>
        </div>
      </section>

      <section className="flex gap-3">
        {isPending && (
          <>
            <button
              className="rounded-lg bg-green-600 px-4 py-2 text-white"
              onClick={() => props.onUpdateStatus(request.id, '承認済み')}
            >
              承認
            </button>

            <button
              className="rounded-lg bg-red-600 px-4 py-2 text-white"
              onClick={() => props.onUpdateStatus(request.id, '差し戻し')}
            >
              差し戻し
            </button>
          </>
        )}

        <button
          className="rounded-lg border border-slate-300 px-4 py-2"
          onClick={props.onBack}
        >
          戻る
        </button>
      </section>
    </div>
  )
}

export default RequestDetailPage
