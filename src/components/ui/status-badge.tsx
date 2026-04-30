import type { RequestStatus } from '@/components/features/requests/types/request'

type StatusBadgeProps = {
  status: RequestStatus
}

const StatusBadge = (props: StatusBadgeProps) => {
  const statusClassMap: Record<RequestStatus, string> = {
    下書き: 'bg-slate-100 text-slate-700',
    申請中: 'bg-blue-100 text-blue-700',
    承認済み: 'bg-green-100 text-green-700',
    差し戻し: 'bg-red-100 text-red-700',
  }

  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${statusClassMap[props.status]}`}
    >
      {props.status}
    </span>
  )
}

export default StatusBadge
