import { useEffect, useCallback, useRef } from 'react'
import { useRegistration } from '../contexts/RegistrationContext'
import SeatInfoCards from '../components/SeatInfoCards'
import RegistrationForm from '../components/RegistrationForm'
import DataTable from '../components/DataTable'

const COLUMNS = [
  {
    key: 'no',
    label: 'ลำดับ',
    sortable: false,
    render: (_row, idx, page, limit) => (page - 1) * limit + idx + 1,
  },
  { key: 'first_name', label: 'ชื่อ', sortable: true },
  { key: 'last_name', label: 'นามสกุล', sortable: true },
]

export default function UserPage() {
  const { seatInfo, registrations, publicLoading, fetchSeatInfo, fetchRegistrations } = useRegistration()

  const queryRef = useRef({ page: 1, limit: 10, sort: 'created_date', order: 'desc', keyword: '' })

  const loadList = useCallback((overrides = {}) => {
    queryRef.current = { ...queryRef.current, ...overrides }
    const { page, limit, sort, order, keyword } = queryRef.current
    fetchRegistrations({ page, limit, sort, order, keyword: keyword || undefined })
  }, [fetchRegistrations])

  useEffect(() => {
    fetchSeatInfo()
    loadList()
  }, [fetchSeatInfo, loadList])

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="text-center">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">ลงทะเบียนเข้างาน</h1>
        <p className="mt-1 text-gray-500 text-sm sm:text-base">กรุณากรอกข้อมูลให้ครบถ้วนเพื่อยืนยันการเข้าร่วมงาน</p>
      </div>

      <SeatInfoCards seatInfo={seatInfo} loading={!seatInfo && publicLoading} />

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-2">
          <RegistrationForm
            onSuccess={() => loadList({ page: 1 })}
          />
        </div>

        <div className="lg:col-span-3">
          <div className="mb-3">
            <h2 className="text-base font-semibold text-gray-800 flex items-center gap-2">
              <svg className="w-4 h-4 text-ptt-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              รายชื่อผู้ลงทะเบียน
            </h2>
          </div>
          <DataTable
            columns={COLUMNS}
            data={registrations.data}
            total={registrations.total}
            page={registrations.page}
            limit={registrations.limit}
            loading={publicLoading}
            onSearch={(keyword) => loadList({ keyword, page: 1 })}
            onSort={(sort, order) => loadList({ sort, order, page: 1 })}
            onPageChange={(page) => loadList({ page })}
          />
        </div>
      </div>
    </main>
  )
}
