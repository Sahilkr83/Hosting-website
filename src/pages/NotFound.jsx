import { Link } from 'react-router-dom'
import { PageHero, primary, secondary } from '../components/Experience.jsx'

export default function NotFound() {
  return <PageHero title="Page not found" category="404" description="This address does not match a page. Visit the directory to find a service, tool or support resource."><Link to="/" className={primary}>Go to homepage</Link><Link to="/sitemap" className={secondary}>Browse directory</Link></PageHero>
}
