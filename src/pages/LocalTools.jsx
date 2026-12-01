import { useState } from 'react'

const field = 'w-full rounded-[12px] border border-white/15 bg-canvas px-4 py-3 text-ink'
const panel = 'grid gap-4 rounded-[18px] border border-white/10 bg-panel p-[18px]'
const output = 'min-h-14 overflow-auto whitespace-pre-wrap break-words rounded-[12px] border border-line bg-canvas p-4 text-sm text-highlight'
const calculators = {
  '/tools/ticks': { fields: ['Seconds'], calculate: (seconds) => `${seconds * 20} ticks at 20 ticks per second.` },
  '/tools/coordinates': {
    fields: ['Overworld X', 'Overworld Z'],
    calculate: (x, z) => `Nether coordinates: X ${Math.floor(x / 8)}, Z ${Math.floor(z / 8)}.`,
  },
}

export default function LocalTools({ path }) {
  const [result, setResult] = useState('')
  const [error, setError] = useState('')
  const calculator = calculators[path]
  if (calculator) {
    return (
      <form className={panel} onSubmit={(event) => {
        event.preventDefault()
        const data = new FormData(event.currentTarget)
        setResult(calculator.calculate(...calculator.fields.map((name) => Number(data.get(name)))))
      }}>
        {calculator.fields.map((name) => (
          <label key={name} className="grid gap-2">{name}<input className={field} name={name} type="number" step="any" min={name === 'Seconds' ? 0 : undefined} required /></label>
        ))}
        <button className="justify-self-start rounded-full bg-[#8b5cf6] px-5 py-2 font-bold text-[#111]">Calculate</button>
        {result && <output className={output} aria-live="polite">{result}</output>}
      </form>
    )
  }
  if (path === '/tools/motd' || path === '/tools/properties') {
    const isMotd = path === '/tools/motd'
    return (
      <div className={panel}>
        <label className="grid gap-2">
          {isMotd ? 'Message of the day' : 'Server properties'}
          <textarea className={field} rows={5} value={result} onChange={(event) => setResult(event.target.value)} />
        </label>
        <div><h3 className="mb-2 text-sm font-bold">Preview</h3><pre className={output} aria-live="polite">{isMotd ? `motd=${result.replaceAll('\\', '\\\\').replaceAll('\n', '\\n')}` : result}</pre></div>
      </div>
    )
  }
  if (path === '/tools/whitelist') {
    return (
      <form className={panel} onSubmit={(event) => {
        event.preventDefault()
        const rows = String(new FormData(event.currentTarget).get('players')).trim().split(/\r?\n/).filter((line) => line.trim())
        const players = rows.map((line) => line.trim().split(/\s+/))
        if (!players.length || players.some(([name, uuid, extra]) => extra || !/^[A-Za-z0-9_]{1,16}$/.test(name) || !/^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/i.test(uuid ?? ''))) {
          setError('Enter one player name and one hyphenated UUID per line.')
          setResult('')
          return
        }
        setError('')
        setResult(JSON.stringify(players.map(([name, uuid]) => ({ uuid: uuid.toLowerCase(), name })), null, 2))
      }}>
        <label className="grid gap-2">Players and UUIDs<textarea name="players" rows={5} required className={field} placeholder="PlayerName 00000000-0000-0000-0000-000000000000" /></label>
        <button type="submit" className="justify-self-start rounded-full bg-accent px-5 py-2 font-bold text-raised">Generate whitelist JSON</button>
        {error && <p className="text-sm text-highlight" role="alert">{error}</p>}
        {result && <pre className={output} aria-live="polite">{result}</pre>}
      </form>
    )
  }
  if (path === '/tools/skin') {
    return (
      <div className={panel}>
        <label className="grid gap-2">Minecraft skin PNG<input type="file" accept="image/png" className={field} onChange={async (event) => {
          const file = event.target.files[0]
          setResult('')
          setError('')
          if (!file) return
          if (file.type !== 'image/png' || file.size > 1024 * 1024) {
            setError('Select a PNG under 1 MB.')
            return
          }
          try {
            const bitmap = await createImageBitmap(file)
            const valid = bitmap.width === 64 && [32, 64].includes(bitmap.height)
            bitmap.close()
            if (!valid) {
              setError('Use a 64 × 64 or 64 × 32 Minecraft skin.')
              return
            }
            const reader = new FileReader()
            reader.onload = () => setResult(String(reader.result))
            reader.onerror = () => setError('The selected file could not be read.')
            reader.readAsDataURL(file)
          } catch {
            setError('The selected file could not be decoded.')
          }
        }} /></label>
        {error && <p className="text-sm text-highlight" role="alert">{error}</p>}
        {result && <img src={result} alt="Minecraft skin texture preview" className="w-48 max-w-full rounded-[12px] border border-line bg-canvas [image-rendering:pixelated]" />}
      </div>
    )
  }
  return null
}
