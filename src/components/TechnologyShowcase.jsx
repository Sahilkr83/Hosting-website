import { Link } from 'react-router-dom'
import { secondary, surface } from './Experience.jsx'

const cards = [
  {
    category: 'Control panels',
    title: 'Manage your site from one place',
    description: 'Choose a web hosting stack, then manage site files, databases and domain settings from its control panel.',
    details: ['Site files', 'Databases', 'Domain settings'],
    image: 'panels',
    action: 'Explore web hosting',
    to: '/web',
  },
  {
    category: 'Operating systems',
    title: 'Start with the OS you need',
    description: 'Choose a Linux or Windows template for your KVM VPS. With root access, you can configure the packages and services your workload needs.',
    details: ['Linux', 'Windows', 'Full root access'],
    image: 'systems',
    action: 'Explore VPS templates',
    to: '/vps',
  },
  {
    category: 'Server hardware',
    title: 'AMD Ryzen processors',
    description: 'Explore dedicated AMD Ryzen hardware for game servers, databases and other demanding workloads. Size CPU cores, memory and storage for what you run.',
    details: ['Physical CPU cores', 'Memory capacity', 'Drive layout'],
    image: 'hardware',
    action: 'Explore bare metal',
    to: '/bare-metal',
  },
]

export default function TechnologyShowcase() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {cards.map(({ category, title, description, details, image, action, to }) => {
        const wide = image === 'hardware'
        return (
          <article key={image} className={`${surface} group grid min-w-0 overflow-hidden border-white/12 transition duration-300 hover:border-highlight/45 ${wide ? 'sm:col-span-2 md:grid-cols-[1.05fr_1fr]' : 'grid-rows-[auto_1fr]'}`}>
            <div className={`relative isolate overflow-hidden bg-[#100b19] ${wide ? 'min-h-[205px] border-b border-line md:min-h-[270px] md:border-r md:border-b-0' : 'aspect-[2.35] border-b border-line'}`}>
              <img src={`/media/technology/${image}.webp`} alt="" loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover transition duration-300 motion-safe:group-hover:scale-[1.025]" />
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#0a070f]/35 to-transparent" />
            </div>
            <div className="flex min-w-0 flex-col items-start p-5 sm:p-6">
              <p className="text-xs font-extrabold tracking-[.12em] text-highlight uppercase">{category}</p>
              <h3 className="mt-2 text-[23px] leading-tight font-extrabold tracking-[-.02em] text-white">{title}</h3>
              <p className="mt-2 max-w-[490px] text-sm leading-relaxed text-muted">{description}</p>
              <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={category + ' highlights'}>{details.map((detail) => <li key={detail} className="rounded-full border border-white/12 bg-white/5 px-2.5 py-1 text-xs font-semibold text-ink">{detail}</li>)}</ul>
              <div className="mt-auto pt-5"><Link to={to} className={secondary}>{action}</Link></div>
            </div>
          </article>
        )
      })}
    </div>
  )
}
