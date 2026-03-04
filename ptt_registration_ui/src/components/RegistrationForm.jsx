import { useState } from 'react'
import { useRegistration } from '../contexts/RegistrationContext'

export default function RegistrationForm({ onSuccess }) {
  const { register, showToast, seatInfo } = useRegistration()

  const [form, setForm] = useState({ first_name: '', last_name: '', phone: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const isNotConfigured = seatInfo !== null && seatInfo?.max_seats === null
  const isFull = seatInfo?.remaining_seats === 0
  const isDisabled = isNotConfigured || isFull

  const validate = () => {
    const errs = {}
    if (!form.first_name.trim()) errs.first_name = 'กรุณากรอกชื่อ'
    if (!form.last_name.trim()) errs.last_name = 'กรุณากรอกนามสกุล'
    if (!form.phone.trim()) {
      errs.phone = 'กรุณากรอกเบอร์โทร'
    } else if (!/^0\d{9}$/.test(form.phone.trim())) {
      errs.phone = 'เบอร์โทรต้องเป็นตัวเลข 10 หลัก และขึ้นต้นด้วย 0 (เช่น 0812345678)'
    }
    return errs
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    const sanitized = name === 'phone' ? value.replace(/\D/g, '').slice(0, 10) : value
    setForm((prev) => ({ ...prev, [name]: sanitized }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }

    setLoading(true)
    const result = await register({
      first_name: form.first_name.trim(),
      last_name: form.last_name.trim(),
      phone: form.phone.trim(),
    })
    setLoading(false)

    if (result.success) {
      showToast('success', 'ลงทะเบียนสำเร็จ!')
      setForm({ first_name: '', last_name: '', phone: '' })
      setErrors({})
      onSuccess?.()
    } else {
      showToast('error', result.message)
    }
  }

  return (
    <div className="card">
      <h2 className="text-lg font-semibold text-gray-800 mb-5 flex items-center gap-2">
        <svg className="w-5 h-5 text-ptt-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
        </svg>
        ลงทะเบียนเข้างาน
      </h2>

      {isNotConfigured && (
        <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg flex items-center gap-2 text-yellow-800 text-sm">
          <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          ยังไม่ได้กำหนดจำนวนที่นั่ง กรุณาติดต่อผู้ดูแลระบบ
        </div>
      )}
      {isFull && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2 text-red-700 text-sm">
          <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          ขณะนี้ที่นั่งเต็มแล้ว ไม่สามารถลงทะเบียนได้
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              ชื่อ <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="first_name"
              value={form.first_name}
              onChange={handleChange}
              disabled={isDisabled || loading}
              placeholder="สมชาย"
              className={`input-field ${errors.first_name ? 'border-red-400 focus:ring-red-400' : ''}`}
            />
            {errors.first_name && (
              <p className="mt-1 text-xs text-red-500">{errors.first_name}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              นามสกุล <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="last_name"
              value={form.last_name}
              onChange={handleChange}
              disabled={isDisabled || loading}
              placeholder="ใจดี"
              className={`input-field ${errors.last_name ? 'border-red-400 focus:ring-red-400' : ''}`}
            />
            {errors.last_name && (
              <p className="mt-1 text-xs text-red-500">{errors.last_name}</p>
            )}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            เบอร์โทรศัพท์ <span className="text-red-500">*</span>
          </label>
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            disabled={isDisabled || loading}
            placeholder="0812345678"
            maxLength={10}
            inputMode="numeric"
            className={`input-field ${errors.phone ? 'border-red-400 focus:ring-red-400' : ''}`}
          />
          <p className="mt-1 text-xs text-gray-400">{form.phone.length}/10 หลัก</p>
          {errors.phone && (
            <p className="mt-1 text-xs text-red-500">{errors.phone}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={isDisabled || loading}
          className="btn-primary w-full flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              กำลังลงทะเบียน...
            </>
          ) : (
            <>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              ลงทะเบียน
            </>
          )}
        </button>
      </form>
    </div>
  )
}
