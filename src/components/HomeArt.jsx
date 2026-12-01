import { Cloud, Cpu, Database, GalleryVerticalEnd, Globe2, Network, ShieldCheck } from 'lucide-react'

const markers = [
  ['United States', '20%', '43%'],
  ['Germany', '46%', '30%'],
  ['Noida', '66%', '40%'],
  ['Mumbai', '60%', '52%'],
  ['Singapore', '76%', '63%'],
]

export function HeroSculpture() {
  return (
    <div aria-hidden="true" className="relative isolate grid aspect-square w-full max-w-[480px] place-items-center overflow-hidden">
      <div className="infrastructure-grid absolute inset-0 -z-10" />
      <div className="absolute size-[78%] rounded-full bg-[radial-gradient(ellipse,#5b21b654,transparent_68%)]" />
      <div className="absolute size-[83%] -rotate-[28deg] rounded-[50%] border border-highlight/20 [transform:rotateX(52deg)_rotateZ(-25deg)]" />
      <div className="absolute size-[82%] rotate-[25deg] rounded-[50%] border border-dashed border-accent/35 [transform:rotateX(48deg)_rotateZ(38deg)]" />
      <div className="rack-float relative flex w-[42%] flex-col gap-2.5 [transform:rotate(-13deg)_skewX(13deg)]">
        {['01', '02', '03', '04'].map((unit, index) => (
          <div key={unit} className="relative flex h-[clamp(34px,5vw,53px)] items-center gap-2 rounded-md border border-highlight/45 bg-[linear-gradient(150deg,#493174,#171024_58%)] px-3 shadow-[5px_7px_0_#180e29,0_12px_35px_#6418cc45]" style={{ marginLeft: index * -7, marginRight: index * 7 }}>
            <span className="size-1.5 shrink-0 rounded-full bg-highlight shadow-[0_0_8px_#a78bfa]" />
            <span className="h-2.5 flex-1 bg-[repeating-linear-gradient(90deg,#a78bfa44_0_1px,transparent_1px_5px)]" />
            <span className="text-[10px] font-bold text-highlight/80">{unit}</span>
          </div>
        ))}
      </div>
      <Cloud className="absolute top-[21%] right-[12%] size-[7%] text-highlight/70" strokeWidth={1.3} />
      <ShieldCheck className="absolute bottom-[19%] left-[11%] size-[7%] text-highlight/80" strokeWidth={1.3} />
      <span className="absolute right-[11%] bottom-[26%] h-px w-[15%] bg-highlight/35" />
      <span className="absolute top-[27%] left-[14%] h-px w-[17%] bg-highlight/35" />
    </div>
  )
}

export function RegionOrb() {
  return (
    <div className="relative isolate mx-auto grid aspect-square w-full max-w-[335px] place-items-center" aria-hidden="true">
      <div className="absolute inset-[10%] rounded-full border border-highlight/45 bg-[radial-gradient(circle_at_34%_27%,#342050,#0e0919_54%,#030106_78%)] shadow-[inset_0_0_24px_#8b5cf64a,0_0_42px_#5b21b640]" />
      <div className="absolute inset-[10%_28%] rounded-[50%] border border-highlight/20" />
      <div className="absolute inset-[32%_10%] -rotate-[18deg] rounded-[50%] border border-highlight/20" />
      <div className="absolute inset-[34%_3%] -rotate-[28deg] rounded-[50%] border border-accent/50" />
      {markers.map(([name, left, top]) => <span key={name} title={name} style={{ left, top }} className="absolute size-2 rounded-full bg-highlight ring-4 ring-accent/25 shadow-[0_0_13px_#8b5cf6]" />)}
    </div>
  )
}

const motifs = { cloud: Cpu, web: Globe2, labs: Network, gaming: GalleryVerticalEnd, storage: Database }

export function CardArt({ variant }) {
  const Icon = motifs[variant]
  return (
    <div aria-hidden="true" className={`home-art home-art-${variant} pointer-events-none absolute inset-0 overflow-hidden`}>
      <div className="infrastructure-grid absolute inset-0" />
      <div className="absolute top-[12%] right-[14%] size-28 rotate-[-18deg] rounded-[23px] border border-highlight/35 bg-[#1e0f34]/75 shadow-[10px_13px_0_#6d28d92b,0_0_50px_#8b5cf64d]" />
      <div className="absolute top-[17%] right-[22%] grid size-23 rotate-[-18deg] place-items-center rounded-[18px] border border-highlight/35 bg-[#2c174a] shadow-[6px_8px_0_#0f081a]">
        <Icon size={43} strokeWidth={1.25} className="text-highlight" />
      </div>
      <div className="absolute top-[20%] right-[8%] h-px w-[58%] bg-linear-to-r from-transparent to-highlight/40" />
    </div>
  )
}
