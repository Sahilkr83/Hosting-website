import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-24 text-center">
      <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm font-semibold text-cyan-300">
        React + Vite starter
      </span>
      <h1 className="mx-auto mt-8 max-w-4xl text-5xl font-black tracking-tight text-white sm:text-7xl">
        Build fast. Route cleanly. Style directly.
      </h1>
      <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-400">
        A ready-to-use starter with separate page components, client-side routing, and Tailwind utility classes inside JSX.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <Link to="/services" className="rounded-xl bg-cyan-400 px-6 py-3 font-bold text-slate-950 transition hover:bg-cyan-300">
          View services
        </Link>
        <Link to="/about" className="rounded-xl border border-white/15 px-6 py-3 font-bold text-white transition hover:bg-white/10">
          Learn more
        </Link>
      </div>
    </section>
  )
}
