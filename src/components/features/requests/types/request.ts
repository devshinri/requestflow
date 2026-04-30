export type RequestStatus = '下書き' | '承認済み' | '差し戻し' | '申請中'
export type RequestType = '備品購入' | '休暇申請' | '経費申請'

export type Request = {
  id: string
  title: string
  type: RequestType
  applicant: string
  applicationDate: string
  status: RequestStatus
}
