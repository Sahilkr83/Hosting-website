import { Link } from 'react-router-dom'
import { Brand, container } from './Experience.jsx'

const columns = [
  ['Company', [['About', '/about'], ['Team', '/team'], ['Services', '/services'], ['Locations', '/locations'], ['Contact', '/contact']]],
  ['Web', [['Web hosting', '/web'], ['WordPress', '/wordpress'], ['WooCommerce', '/woocommerce'], ['Email', '/email'], ['Domains', '/domains']]],
  ['Cloud', [['VPS', '/vps'], ['Cloud hosting', '/cloud'], ['Bare metal', '/bare-metal'], ['VDS', '/vds'], ['Object storage', '/s3']]],
  ['Gaming', [['Game servers', '/game-server-hosting'], ['Minecraft', '/minecraft-hosting'], ['FiveM', '/fivem-hosting'], ['Palworld', '/palworld-hosting'], ['Cloud gaming', '/cloud-gaming']]],
  ['Labs', [['Network', '/network'], ['Transit', '/nt'], ['Shield', '/shield'], ['Edge', '/edge'], ['AI compute', '/ai-compute']]],
  ['Resources', [['Site directory', '/sitemap'], ['Tools', '/tools'], ['FAQ', '/faq'], ['Migration guide', '/migrate'], ['Trust center', '/trust']]],
]

export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden border-t border-line bg-[#050505]">
      <div aria-hidden="true" className="footer-wordmark pointer-events-none absolute inset-x-0 bottom-4 -z-10 text-center text-[clamp(4rem,15vw,15rem)] leading-none font-extrabold tracking-[-.08em] whitespace-nowrap text-white/4">Serververse</div>
      <div className={`${container} py-10`}>
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-5"><Brand /><Link className="rounded-full bg-accent px-4 py-2 text-sm font-extrabold text-raised hover:bg-highlight" to="/contact">Contact</Link></div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 md:grid-cols-6">
          {columns.map(([title, links]) => <div key={title}><h2 className="mb-3 text-sm font-extrabold text-ink">{title}</h2><ul className="grid gap-2 text-sm text-muted">{links.map(([label, href]) => <li key={href}><Link className="hover:text-highlight" to={href}>{label}</Link></li>)}</ul></div>)}
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5 text-sm text-faint"><span>Serververse</span><div className="flex flex-wrap gap-x-4 gap-y-2"><Link className="hover:text-highlight" to="/privacy-policy">Privacy</Link><Link className="hover:text-highlight" to="/terms">Terms</Link><Link className="hover:text-highlight" to="/sitemap">Site directory</Link></div></div>
      </div>
    </footer>
  )
}
