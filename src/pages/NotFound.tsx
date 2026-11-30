import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section
      className="relative overflow-hidden min-h-[60vh] flex items-center"
      style={{ background: 'linear-gradient(135deg, #001f5a 0%, #003087 100%)' }}
    >
      <div className="relative z-10 max-w-screen-xl mx-auto px-6 lg:px-10 py-20 text-center w-full">
        <p className="text-[11px] font-bold tracking-[0.3em] uppercase text-blue-300 mb-4">404 · Page not found</p>
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">This page doesn’t exist</h1>
        <p className="text-blue-200 mb-8">The link may be outdated, or the page has moved.</p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link to="/" className="px-6 py-3 rounded bg-white text-[#003087] text-sm font-bold hover:bg-blue-50">
            Go to Home
          </Link>
          <Link to="/research/areas" className="px-6 py-3 rounded border border-white/40 text-white text-sm font-semibold hover:bg-white/10">
            Research Areas
          </Link>
        </div>
      </div>
    </section>
  )
}
