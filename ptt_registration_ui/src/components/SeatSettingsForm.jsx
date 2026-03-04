import { useState, useEffect } from 'react'
import { useRegistration } from '../contexts/RegistrationContext'

export default function SeatSettingsForm() {
  const { adminSeatInfo, updateMaxSeats, showToast } = useRegistration()
  const [maxSeats, setMaxSeats] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (adminSeatInfo?.max_seats != null) {
      setMaxSeats(String(adminSeatInfo.max_seats))
    }
  }, [adminSeatInfo])

  const handleSubmit = async (e) => {
    e.preventDefault()
    const num = parseInt(maxSeats, 10)

    if (!maxSeats || isNaN(num)) {
      setError('กรุณากรอกจำนวนที่นั่ง')
      return
    }
    if (num < 0) {
      setError('จำนวนที่นั่งต้องไม่น้อยกว่า 0')
      return
    }
    if (adminSeatInfo?.total_registered && num < adminSeatInfo.total_registered) {
      setError(`จำนวนที่นั่งต้องไม่น้อยกว่าจำนวนผู้ลงทะเบียน (${adminSeatInfo.total_registered} คน)`)
      return
    }

    setError('')
    setLoading(true)
    const result = await updateMaxSeats(num)
    setLoading(false)

    if (result.success) {
      showToast('success', 'บันทึกการตั้งค่าสำเร็จ')
    } else {
      showToast('error', result.message)
    }
  }

  return (
    <div className="card">
      <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
        <svg className="w-5 h-5 text-ptt-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        ตั้งค่าจำนวนที่นั่ง
      </h2>

      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 items-start">
        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            จำนวนที่นั่งสูงสุด
          </label>
          <input
            type="number"
            min="0"
            value={maxSeats}
            onChange={(e) => {
              setMaxSeats(e.target.value)
              setError('')
            }}
            placeholder="เช่น 100"
            className={`input-field ${error ? 'border-red-400 focus:ring-red-400' : ''}`}
          />
          {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="btn-primary mt-6 flex items-center gap-2 flex-shrink-0"
        >
          {loading ? (
            <>
              <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              กำลังบันทึก...
            </>
          ) : (
            <>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
              </svg>
              บันทึก
            </>
          )}
        </button>
      </form>
    </div>
  )
}
