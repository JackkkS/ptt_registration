import { useEffect, useCallback, useRef, useState } from 'react'
import { useRegistration } from '../contexts/RegistrationContext'
import SeatInfoCards from '../components/SeatInfoCards'
import SeatSettingsForm from '../components/SeatSettingsForm'
import DataTable from '../components/DataTable'

function ConfirmDialog({ name, onConfirm, onCancel, loading }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-black/40" onClick={onCancel} />
      <div className="relative bg-white rounded-xl shadow-xl p-6 w-full max-w-sm">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
            <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">ยืนยันการลบ</h3>
            <p className="text-sm text-gray-500 mt-0.5">
              ลบ <span className="font-medium text-gray-800">{name}</span> ออกจากระบบ?
            </p>
          </div>
        </div>
        <p className="text-xs text-gray-400 mb-5">ข้อมูลจะถูก delete ออกจากระบบ</p>
        <div className="flex gap-3 justify-end">
          <button
            onClick={onCancel}
            disabled={loading}
            className="btn-secondary text-sm px-4 py-2"
          >
            ยกเลิก
          </button>
          <button
            onClick={onConfirm}
            disabled={loading}
            className="flex items-center gap-1.5 bg-red-600 hover:bg-red-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors disabled:opacity-50"
          >
            {loading ? (
              <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
            ) : (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            )}
            ลบ
          </button>
        </div>
      </div>
    </div>
  )
}

export default function AdminDashboardPage() {
  const {
    adminSeatInfo,
    adminRegistrations,
    adminLoading,
    fetchAdminSettings,
    fetchAdminRegistrations,
    deleteRegistration,
    showToast,
  } = useRegistration()

  const [confirmTarget, setConfirmTarget] = useState(null)
  const [deleteLoading, setDeleteLoading] = useState(false)

  const queryRef = useRef({ page: 1, limit: 10, sort: 'created_date', order: 'desc', keyword: '' })

  const loadList = useCallback((overrides = {}) => {
    queryRef.current = { ...queryRef.current, ...overrides }
    const { page, limit, sort, order, keyword } = queryRef.current
    fetchAdminRegistrations({ page, limit, sort, order, keyword: keyword || undefined })
  }, [fetchAdminRegistrations])

  useEffect(() => {
    fetchAdminSettings()
    loadList()
  }, [fetchAdminSettings, loadList])

  const handleDeleteConfirm = async () => {
    if (!confirmTarget) return
    setDeleteLoading(true)
    const result = await deleteRegistration(confirmTarget.id)
    setDeleteLoading(false)
    setConfirmTarget(null)
    if (result.success) {
      showToast('success', `ลบ ${confirmTarget.name} เรียบร้อย`)
      loadList()
    } else {
      showToast('error', result.message)
    }
  }

  const COLUMNS = [
    {
      key: 'no',
      label: 'ลำดับ',
      sortable: false,
      render: (_row, idx, page, limit) => (page - 1) * limit + idx + 1,
    },
    { key: 'first_name', label: 'ชื่อ', sortable: true },
    { key: 'last_name', label: 'นามสกุล', sortable: true },
    { key: 'phone', label: 'เบอร์โทร', sortable: true },
    {
      key: 'actions',
      label: '',
      sortable: false,
      render: (row) => (
        <button
          onClick={() => setConfirmTarget({ id: row._id, name: `${row.first_name} ${row.last_name}` })}
          className="flex items-center gap-1 text-xs text-red-500 hover:text-red-700 hover:bg-red-50 px-2 py-1 rounded-lg transition-colors"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
          ลบ
        </button>
      ),
    },
  ]

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {confirmTarget && (
        <ConfirmDialog
          name={confirmTarget.name}
          onConfirm={handleDeleteConfirm}
          onCancel={() => setConfirmTarget(null)}
          loading={deleteLoading}
        />
      )}

      <div>
        <div className="flex items-center gap-2 mb-1">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-ptt-green text-white">
            Admin
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="mt-1 text-gray-500 text-sm">จัดการข้อมูลการลงทะเบียนและตั้งค่าจำนวนที่นั่ง</p>
      </div>

      <SeatInfoCards seatInfo={adminSeatInfo} loading={!adminSeatInfo && adminLoading} />

      <SeatSettingsForm />

      <div>
        <h2 className="text-base font-semibold text-gray-800 mb-3 flex items-center gap-2">
          <svg className="w-4 h-4 text-ptt-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          รายชื่อผู้ลงทะเบียนทั้งหมด
        </h2>
        <DataTable
          columns={COLUMNS}
          data={adminRegistrations.data}
          total={adminRegistrations.total}
          page={adminRegistrations.page}
          limit={adminRegistrations.limit}
          loading={adminLoading}
          onSearch={(keyword) => loadList({ keyword, page: 1 })}
          onSort={(sort, order) => loadList({ sort, order, page: 1 })}
          onPageChange={(page) => loadList({ page })}
        />
      </div>
    </main>
  )
}
