import { Link } from 'react-router-dom'
import { ChevronRight, Home, Search } from 'lucide-react'
import PageBanner from '../components/PageBanner'
import { usePageTitle } from '../lib/hooks'

export default function NotFound() {
  usePageTitle('Page Not Found')

  return (
    <>
      <PageBanner title="Page Not Found" />
      <section className="section">
        <div className="container">
          <div className="empty-state not-found">
            <p className="script not-found__script">Oops — a wrong turn</p>
            <p className="not-found__code" aria-hidden="true">
              404
            </p>
            <h2>This page seems to have melted away</h2>
            <p>
              The page you’re looking for doesn’t exist or has been moved. Let’s get you back to
              the fudge.
            </p>
            <div className="not-found__actions">
              <Link to="/" className="btn btn-primary">
                <Home size={16} aria-hidden="true" /> Back to Home
              </Link>
              <Link to="/shop" className="btn btn-outline">
                Shop Fudge <ChevronRight size={16} aria-hidden="true" />
              </Link>
              <Link to="/search" className="btn btn-outline">
                <Search size={16} aria-hidden="true" /> Search Products
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
