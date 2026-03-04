export default function SeatInfoCards({ seatInfo, loading }) {
  const { max_seats, total_registered, remaining_seats } = seatInfo || {}

  const isFull = remaining_seats === 0
  const isLow = max_seats && remaining_seats > 0 && remaining_seats / max_seats <= 0.1

  const remainingColor = isFull
    ? 'text-red-600'
    : isLow
    ? 'text-yellow-600'
    : 'text-ptt-green'

  const remainingBg = isFull
    ? 'bg-red-50 border-red-200'
    : isLow
    ? 'bg-yellow-50 border-yellow-200'
    : 'bg-green-50 border-green-200'

  const Skeleton = () => (
    <div className="h-8 w-20 bg-gray-200 rounded animate-pulse mx-auto" />
  )

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div className={`card flex flex-col items-center text-center border ${remainingBg}`}>
        <p className="text-sm font-medium text-gray-500 mb-2">ที่นั่งคงเหลือ</p>
        {loading ? (
          <Skeleton />
        ) : (
          <p className={`text-4xl font-bold ${remainingColor}`}>
            {remaining_seats ?? '—'}
          </p>
        )}
        {isFull && !loading && (
          <span className="mt-2 text-xs font-semibold text-red-600 bg-red-100 px-2 py-0.5 rounded-full">
            เต็มแล้ว
          </span>
        )}
        {isLow && !loading && (
          <span className="mt-2 text-xs font-semibold text-yellow-700 bg-yellow-100 px-2 py-0.5 rounded-full">
            ใกล้เต็ม
          </span>
        )}
      </div>

      <div className="card flex flex-col items-center text-center border border-gray-100">
        <p className="text-sm font-medium text-gray-500 mb-2">ผู้ลงทะเบียนทั้งหมด</p>
        {loading ? (
          <Skeleton />
        ) : (
          <p className="text-4xl font-bold text-gray-800">{total_registered ?? '—'}</p>
        )}
        <p className="mt-2 text-xs text-gray-400">คน</p>
      </div>

      <div className="card flex flex-col items-center text-center border border-gray-100">
        <p className="text-sm font-medium text-gray-500 mb-2">จำนวนที่นั่งสูงสุด</p>
        {loading ? (
          <Skeleton />
        ) : (
          <p className="text-4xl font-bold text-gray-800">{max_seats ?? '—'}</p>
        )}
        <p className="mt-2 text-xs text-gray-400">ที่นั่ง</p>
      </div>
    </div>
  )
}
