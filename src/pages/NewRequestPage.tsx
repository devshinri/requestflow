import { useState } from 'react'
import type { RequestType } from '@/components/features/requests/types/request'

export type NewRequestInput = {
  title: string
  type: RequestType
  applicant: string
  applicationDate: string
}

type NewRequestPageProps = {
  onSubmit: (newRequest: NewRequestInput) => void
  onCancel: () => void
}

type FormErrors = {
  title?: string
  applicant?: string
  applicationDate?: string
}

const TITLE_MAX_LENGTH = 50

const NewRequestPage = (props: NewRequestPageProps) => {
  const [title, setTitle] = useState('')
  const [type, setType] = useState<RequestType>('備品購入')
  const [applicant, setApplicant] = useState('')
  const [applicationDate, setApplicationDate] = useState('')
  const [errors, setErrors] = useState<FormErrors>({})

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {}
    const today = new Date().toISOString().split('T')[0]

    if (title.trim() === '') {
      nextErrors.title = 'タイトルを入力してください'
    } else if (title.trim().length > TITLE_MAX_LENGTH) {
      nextErrors.title = `タイトルは${TITLE_MAX_LENGTH}文字以内で入力してください`
    }

    if (applicant.trim() === '') {
      nextErrors.applicant = '申請者を入力してください'
    }

    if (applicationDate === '') {
      nextErrors.applicationDate = '申請日を選択してください'
    } else if (applicationDate < today) {
      nextErrors.applicationDate = '申請日は今日以降を選択してください'
    }

    return nextErrors
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const nextErrors = validate()
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      return
    }

    props.onSubmit({
      title: title.trim(),
      type,
      applicant: applicant.trim(),
      applicationDate,
    })
  }

  const today = new Date().toISOString().split('T')[0]

  return (
    <div className="space-y-6">
      <section>
        <h2 className="text-2xl font-semibold text-slate-900">新規申請</h2>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <form className="space-y-4" onSubmit={handleSubmit} noValidate>
          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-700">
              タイトル
            </label>
            <input
              type="text"
              className="w-full rounded-lg border border-slate-300 px-4 py-2"
              value={title}
              onChange={(event) => {
                setTitle(event.target.value)
                setErrors((prev) => ({ ...prev, title: undefined }))
              }}
            />
            <p className="text-xs text-slate-500">
              {title.trim().length}/{TITLE_MAX_LENGTH}
            </p>
            {errors.title && (
              <p className="text-sm text-red-600">{errors.title}</p>
            )}
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-700">
              種類
            </label>
            <select
              className="w-full rounded-lg border border-slate-300 px-4 py-2"
              value={type}
              onChange={(event) => setType(event.target.value as RequestType)}
            >
              <option value="備品購入">備品購入</option>
              <option value="休暇申請">休暇申請</option>
              <option value="経費申請">経費申請</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-700">
              申請者
            </label>
            <input
              type="text"
              className="w-full rounded-lg border border-slate-300 px-4 py-2"
              value={applicant}
              onChange={(event) => {
                setApplicant(event.target.value)
                setErrors((prev) => ({ ...prev, applicant: undefined }))
              }}
            />
            {errors.applicant && (
              <p className="text-sm text-red-600">{errors.applicant}</p>
            )}
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-700">
              申請日
            </label>
            <input
              type="date"
              className="w-full rounded-lg border border-slate-300 px-4 py-2"
              value={applicationDate}
              min={today}
              onChange={(event) => {
                setApplicationDate(event.target.value)
                setErrors((prev) => ({ ...prev, applicationDate: undefined }))
              }}
            />
            {errors.applicationDate && (
              <p className="text-sm text-red-600">{errors.applicationDate}</p>
            )}
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white"
            >
              作成
            </button>

            <button
              type="button"
              className="rounded-lg border border-slate-300 px-4 py-2"
              onClick={props.onCancel}
            >
              キャンセル
            </button>
          </div>
        </form>
      </section>
    </div>
  )
}

export default NewRequestPage
