import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import Hosting from './pages/Hosting.jsx'
import { CatalogPage, Directory } from './pages/Catalog.jsx'
import pages from './data/site-pages.json'
import NotFound from './pages/NotFound.jsx'
import Services from './pages/Services.jsx'
import WebHosting from './pages/WebHosting.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Hosting />} />
        <Route path="about" element={<About />} />
        <Route path="services" element={<Services />} />
        <Route path="contact" element={<Contact />} />
        <Route path="sitemap" element={<Directory />} />
        <Route path="web" element={<WebHosting />} />
        {pages.filter(({ path }) => !['/about', '/services', '/contact', '/sitemap', '/web'].includes(path)).map((page) => (
          <Route key={page.path} path={page.path} element={<CatalogPage page={page} />} />
        ))}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
