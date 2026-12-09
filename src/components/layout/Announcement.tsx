import { defaultAnnouncement } from '@/lib/announcement'
import { useCatalog } from '@/store/catalog'

/** Moving text bar at the very top of the website. The admin edits it in Settings. */
export default function Announcement() {
  const text = useCatalog((s) => s.settings.announcement) ?? defaultAnnouncement
  const messages = text.split('\n').map((line) => line.trim()).filter(Boolean)
  if (!messages.length) return null

  // enough copies that one half is wider than a screen, so the loop has no gap
  const half = Array.from({ length: Math.ceil(6 / messages.length) }, () => messages).flat()
  const items = (hidden = false) => (
    <div className={`flex shrink-0 items-center ${hidden ? 'motion-reduce:hidden' : ''}`} aria-hidden={hidden || undefined}>
      {half.map((message, i) => (
        <span key={i} className="flex items-center whitespace-nowrap">
          <span className="px-8">{message}</span>
          <span aria-hidden="true" className="opacity-60">—</span>
        </span>
      ))}
    </div>
  )

  return (
    <div role="region" aria-label="Announcements" className="overflow-hidden bg-primary py-2 text-xs font-extrabold uppercase tracking-widest text-primary-foreground">
      <div className="marquee flex w-max motion-reduce:w-full motion-reduce:justify-center">
        {items()}
        {items(true)}
      </div>
    </div>
  )
}
