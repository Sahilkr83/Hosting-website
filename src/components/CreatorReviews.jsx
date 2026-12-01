import { Star } from 'lucide-react'

const reviews = [
  ['DonVision', 'DV', 'Crazy Hosting! no lag at all'],
  ['NotRexy', 'NR', 'Great hosting for creators — smooth and reliable.'],
  ['Eagle Hawk Eye Gaming', 'EH', 'Reliable hosting for gaming videos and community servers.'],
  ['Bulky Star', 'BS', 'Solid performance and support — great for creators.'],
  ['Insane RMK', 'IR', 'Fast servers and solid support for gaming content.'],
  ['kapes Haha', 'KH', 'Smooth gameplay and solid hosting for content creators.'],
]

export default function CreatorReviews() {
  return (
    <div className="grid overflow-hidden rounded-[12px] border border-line bg-line gap-px sm:grid-cols-2 lg:grid-cols-3">
      {reviews.map(([name, initials, quote]) => (
        <figure key={name} className="flex min-h-[175px] min-w-0 flex-col bg-panel p-5 sm:p-6">
          <div className="flex gap-1 text-[#d7ba90]" role="img" aria-label="5 out of 5 stars">{Array.from({ length: 5 }, (_, index) => <Star key={index} size={12} fill="currentColor" aria-hidden="true" />)}</div>
          <blockquote className="mt-3 text-[16px] leading-relaxed font-semibold text-ink">“{quote}”</blockquote>
          <figcaption className="mt-auto flex items-center gap-3 pt-6">
            <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-[6px] border border-line bg-raised text-xs font-extrabold text-muted">{initials}</span>
            <div className="min-w-0"><cite className="block text-sm font-extrabold text-white not-italic">{name}</cite><span className="block text-[12px] font-semibold text-faint">YouTube creator</span></div>
          </figcaption>
        </figure>
      ))}
    </div>
  )
}
