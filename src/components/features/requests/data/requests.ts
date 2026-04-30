import type { Request } from "../types/request"

const requests: Request[] = [
  { id: 'REQ-001', title: 'ノートパソコン購入', type: '備品購入', applicant: '山田太郎', applicationDate: '2026/04/15', status: '申請中'  },
  { id: 'REQ-002', title: '夏季休暇申請', type: '休暇申請', applicant: '大城花子', applicationDate: '2026/04/10', status: '承認済み'  },
  { id: 'REQ-003', title: '交通費精算', type: '経費申請', applicant: '喜屋武学', applicationDate: '2026/04/15', status: '差し戻し'  },
  { id: 'REQ-004', title: 'モニター購入', type: '備品購入', applicant: 'John', applicationDate: '2026/04/18', status: '下書き'  },
]

export default requests
