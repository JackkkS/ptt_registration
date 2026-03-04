import { useRegistration } from '../contexts/RegistrationContext'

export default function Toast() {
  const { toast } = useRegistration()

  if (!toast) return null

  const isSuccess = toast.type === 'success'

  return (
    <div
      className={`fixed top-20 right-4 z-50 flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg text-white text-sm font-medium max-w-sm animate-fade-in
        ${isSuccess ? 'bg-ptt-green' : 'bg-red-500'}`}
    >
      {isSuccess ? (
        <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      ) : (
        <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      )}
      <span>{toast.message}</span>
    </div>
  )
}
