import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { CircleHelp, Download, Globe2 } from 'lucide-react'
import { AnimatedSection, FeatureCard, PageHero, SectionHeading, container, primary, surface } from '../components/Experience.jsx'

const field = 'w-full rounded-[12px] border border-white/15 bg-canvas px-4 py-3 text-ink placeholder:text-faint'

export default function Contact() {
  const [params] = useSearchParams()
  const [saved, setSaved] = useState(false)
  function saveDraft(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const content = ['Hosting inquiry', ...[...data.entries()].map(([key, value]) => key + ': ' + value)].join('\n\n')
    const url = URL.createObjectURL(new Blob([content], { type: 'text/plain' }))
    const download = document.createElement('a')
    download.href = url
    download.download = 'hosting-inquiry.txt'
    download.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
    setSaved(true)
  }
  return (
    <>
      <PageHero title="Contact" description="Prepare an inquiry about your project, your preferred region or the pricing for a configuration." category="Support" />
      <AnimatedSection className={`${container} grid gap-6 py-12 md:grid-cols-[1.55fr_1fr]`}>
        <div>
          <SectionHeading title="Hosting inquiry" description="Save a copy of your inquiry. This form does not send a message." />
          <form className={`${surface} grid gap-4 p-[18px]`} onSubmit={saveDraft} onChange={() => setSaved(false)}>
            <div className="grid gap-4 sm:grid-cols-2"><label className="grid gap-2 text-sm font-bold">Name<input className={field} name="Name" autoComplete="name" placeholder="Your name" required /></label><label className="grid gap-2 text-sm font-bold">Email<input className={field} name="Email" type="email" autoComplete="email" placeholder="you@example.com" required /></label></div>
            <label className="grid gap-2 text-sm font-bold">Service<input className={field} name="Service" defaultValue={params.get('service') ?? ''} placeholder="VPS, web hosting or another service" maxLength={160} /></label>
            <label className="grid gap-2 text-sm font-bold">Message<textarea className={field} name="Message" rows={5} placeholder="Include your workload, region and estimated capacity" required /></label>
            <button type="submit" className={`${primary} w-fit`}><Download size={15} aria-hidden="true" /> Download inquiry</button>
            {saved && <p className="text-sm text-highlight" role="status">Your inquiry draft was prepared for download.</p>}
          </form>
        </div>
        <div className="grid content-start gap-2">
          <FeatureCard icon={CircleHelp} title="Hosting FAQ" description="Find answers on products, backups, regions and DDoS protection." to="/faq" />
          <FeatureCard icon={Globe2} title="Data center locations" description="Choose a region close to your users before requesting a quote." to="/locations" />
        </div>
      </AnimatedSection>
    </>
  )
}
