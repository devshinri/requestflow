import { useEffect, useState } from 'react'
import Main from '@/components/layout/main'
import Header from '@/components/layout/header'
import Sidebar from '@/components/layout/sidebar'
import DashboardPage from '@/pages/DashboardPage'
import RequestsPage from '@/pages/RequestsPage'
import RequestDetailPage from '@/pages/RequestDetailPage'
import NewRequestPage, { type NewRequestInput } from '@/pages/NewRequestPage'
import type { Page } from '@/components/features/requests/types/page'
import requests from '@/components/features/requests/data/requests'
import type { Request, RequestStatus } from '@/components/features/requests/types/request'

const STORAGE_KEY = 'requestflow-requests'

const App = () => {
  const [requestList, setRequestList] = useState<Request[]>(() => {
    try {
      const savedRequests = localStorage.getItem(STORAGE_KEY)

      if (!savedRequests) {
        return requests
      }

      const parsedRequests = JSON.parse(savedRequests) as Request[]

      if (!Array.isArray(parsedRequests)) {
        return requests
      }

      return parsedRequests
    } catch {
      return requests
    }
  })

  const [currentPage, setCurrentPage] = useState<Page>('requests')
  const [selectedRequestId, setSelectedRequestId] = useState('')
  const [feedbackMessage, setFeedbackMessage] = useState('')

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(requestList))
  }, [requestList])

  useEffect(() => {
    if (feedbackMessage === '') {
      return
    }

    const timerId = window.setTimeout(() => {
      setFeedbackMessage('')
    }, 3000)

    return () => {
      window.clearTimeout(timerId)
    }
  }, [feedbackMessage])

  const onSelectRequest = (requestId: string) => {
    setSelectedRequestId(requestId)
    setCurrentPage('request-detail')
  }

  const onBack = () => {
    setCurrentPage('requests')
  }

  const onCreateRequest = () => {
    setCurrentPage('request-new')
  }

  const onCancelCreateRequest = () => {
    setCurrentPage('requests')
  }

  const onSubmitNewRequest = (newRequest: NewRequestInput) => {
    const nextNumber =
      Math.max(
        ...requestList.map((request) => Number(request.id.replace('REQ-', ''))),
        0
      ) + 1

    const nextId = `REQ-${String(nextNumber).padStart(3, '0')}`

    const createdRequest: Request = {
      id: nextId,
      title: newRequest.title.trim(),
      type: newRequest.type,
      applicant: newRequest.applicant.trim(),
      applicationDate: newRequest.applicationDate.replaceAll('-', '/'),
      status: '申請中',
    }

    setRequestList((prev) => [...prev, createdRequest])
    setSelectedRequestId(nextId)
    setCurrentPage('request-detail')
    setFeedbackMessage('申請を作成しました')
  }

  const handleUpdateRequestStatus = (
    requestId: string,
    nextStatus: RequestStatus
  ) => {
    setRequestList((prev) =>
      prev.map((request) =>
        request.id === requestId
          ? { ...request, status: nextStatus }
          : request
      )
    )

    if (nextStatus === '承認済み') {
      setFeedbackMessage('申請を承認しました')
    }

    if (nextStatus === '差し戻し') {
      setFeedbackMessage('申請を差し戻しました')
    }
  }

  return (
    <div className="flex min-h-screen">
      <Sidebar currentPage={currentPage} onChangePage={setCurrentPage} />

      <div className="flex flex-1 flex-col">
        <Header currentPage={currentPage} />

        {feedbackMessage !== '' && (
          <div className="border-b border-green-200 bg-green-50 px-6 py-3 text-sm text-green-700">
            {feedbackMessage}
          </div>
        )}

        <Main>
          {currentPage === 'dashboard' && (
            <DashboardPage requests={requestList} />
          )}

          {currentPage === 'requests' && (
            <RequestsPage
              requests={requestList}
              onSelectRequest={onSelectRequest}
              onCreateRequest={onCreateRequest}
            />
          )}

          {currentPage === 'request-detail' && (
            <RequestDetailPage
              requestId={selectedRequestId}
              requests={requestList}
              onBack={onBack}
              onUpdateStatus={handleUpdateRequestStatus}
            />
          )}

          {currentPage === 'request-new' && (
            <NewRequestPage
              onSubmit={onSubmitNewRequest}
              onCancel={onCancelCreateRequest}
            />
          )}
        </Main>
      </div>
    </div>
  )
}

export default App
