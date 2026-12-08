import { HashRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import NotFound from './pages/NotFound'
import Nav from './components/Nav'
import Footer from './components/Footer'
import Home from './pages/Home'
import Research from './pages/Research'
import ResearchOverview from './pages/ResearchOverview'
import ResearchDetail from './pages/ResearchDetail'
import ResearchAreaDetail from './pages/ResearchAreaDetail'
import Team from './pages/Team'
import Publications from './pages/Publications'
import News from './pages/News'
import NewsDetail from './pages/NewsDetail'
import Contact from './pages/Contact'
import Join from './pages/Join'

const TITLES: [RegExp, string][] = [
  [/^\/research\/areas/, 'Research Areas'],
  [/^\/research/, 'Research Overview'],
  [/^\/team/, 'Our Team'],
  [/^\/publications/, 'Publications'],
  [/^\/news/, 'Gallery'],
  [/^\/contact/, 'Contact'],
  [/^\/join/, 'Join Us'],
]

function PageTitle() {
  const { pathname } = useLocation()
  useEffect(() => {
    const hit = TITLES.find(([re]) => re.test(pathname))
    document.title = hit ? `${hit[1]} | DEEP Laboratory, KIST` : 'DEEP Laboratory | KIST'
  }, [pathname])
  return null
}

export default function App() {
  return (
    <HashRouter>
      <PageTitle />
      <div className="min-h-screen bg-white flex flex-col">
        <Nav />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/research" element={<ResearchOverview />} />
            <Route path="/research/areas" element={<Research />} />
            <Route path="/research/areas/:id" element={<ResearchAreaDetail />} />
            <Route path="/research/:slug" element={<ResearchDetail />} />
            <Route path="/team" element={<Team />} />
            <Route path="/publications" element={<Publications />} />
            <Route path="/news" element={<News />} />
            <Route path="/news/:slug" element={<NewsDetail />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/join" element={<Join />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </HashRouter>
  )
}
