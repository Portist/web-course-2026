export default function Notice({ notice }) {
  if (!notice?.message) {
    return null
  }
  return (
    <div className={`notice notice--${notice.kind}`} role={notice.kind === 'error' ? 'alert' : 'status'}>
      {notice.message}
    </div>
  )
}
