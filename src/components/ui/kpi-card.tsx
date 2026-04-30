type KpiCardProps = {
  label: string
  value: number
}

const KpiCard = (props: KpiCardProps) => {
  return(
    <div className="rounded-lg bg-white p-4 shadow-sm">
      <p className="text-sm text-slate-500">{props.label}</p>
      <p className="mt-2 text-3xl font-bold text-slate-900">{props.value}</p>
    </div>
  )
}

export default KpiCard
