import { useState } from 'react'
import StatusBadge from '@/components/ui/status-badge'
import type {
  Request,
  RequestStatus,
  RequestType,
} from '@/components/features/requests/types/request'

type RequestsPageProps = {
  requests: Request[]
  onSelectRequest: (requestId: string) => void
  onCreateRequest: () => void
}

const RequestsPage = (props: RequestsPageProps) => {
  const [searchKeyword, setSearchKeyword] = useState('')
  const [selectedStatus, setSelectedStatus] = useState<'all' | RequestStatus>('all')
  const [selectedType, setSelectedType] = useState<'all' | RequestType>('all')

  const filteredRequests = props.requests.filter((request) => {
    const matchesKeyword =
      searchKeyword === '' || request.title.includes(searchKeyword)

    const matchesStatus =
      selectedStatus === 'all' || request.status === selectedStatus

    const matchesType =
      selectedType === 'all' || request.type === selectedType

    return matchesKeyword && matchesStatus && matchesType
  })

  const handleResetFilters = () => {
    setSearchKeyword('')
    setSelectedStatus('all')
    setSelectedType('all')
  }

  return (
    <div className="space-y-6">
      <section className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold text-slate-900">申請一覧</h2>
        <button
          className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white"
          onClick={props.onCreateRequest}
        >
          新規申請
        </button>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-4">
        <div className="flex gap-4">
          <input
            type="text"
            placeholder="検索..."
            className="flex-1 rounded-lg border border-slate-300 px-4 py-2"
            value={searchKeyword}
            onChange={(event) => setSearchKeyword(event.target.value)}
          />

          <select
            className="rounded-lg border border-slate-300 px-4 py-2"
            value={selectedStatus}
            onChange={(event) =>
              setSelectedStatus(event.target.value as 'all' | RequestStatus)
            }
          >
            <option value="all">全てのステータス</option>
            <option value="下書き">下書き</option>
            <option value="承認済み">承認済み</option>
            <option value="差し戻し">差し戻し</option>
            <option value="申請中">申請中</option>
          </select>

          <select
            className="rounded-lg border border-slate-300 px-4 py-2"
            value={selectedType}
            onChange={(event) =>
              setSelectedType(event.target.value as 'all' | RequestType)
            }
          >
            <option value="all">全ての種類</option>
            <option value="備品購入">備品購入</option>
            <option value="休暇申請">休暇申請</option>
            <option value="経費申請">経費申請</option>
          </select>

          <button
            className="rounded-lg bg-red-600 px-4 py-2 text-white"
            onClick={handleResetFilters}
          >
            リセット
          </button>
        </div>
      </section>

      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <table className="min-w-full">
          <thead>
            <tr className="border-b border-slate-200 text-left text-sm text-slate-500">
              <th className="px-6 py-4">申請ID</th>
              <th className="px-6 py-4">タイトル</th>
              <th className="px-6 py-4">種類</th>
              <th className="px-6 py-4">ステータス</th>
              <th className="px-6 py-4">申請日</th>
            </tr>
          </thead>

          <tbody>
            {filteredRequests.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-8 text-center text-sm text-slate-500">
                  該当する申請がありません
                </td>
              </tr>
            ) : (
              filteredRequests.map((request) => (
                <tr
                  className="cursor-pointer border-b border-slate-200 text-left text-sm text-slate-500 hover:bg-slate-50"
                  key={request.id}
                  onClick={() => props.onSelectRequest(request.id)}
                >
                  <td className="px-6 py-4">{request.id}</td>
                  <td className="px-6 py-4">{request.title}</td>
                  <td className="px-6 py-4">{request.type}</td>
                  <td className="px-6 py-4">
                    <StatusBadge status={request.status} />
                  </td>
                  <td className="px-6 py-4">{request.applicationDate}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </section>
    </div>
  )
}

export default RequestsPage
