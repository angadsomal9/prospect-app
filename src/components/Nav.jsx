import { Link, useLocation } from 'react-router-dom'

const tabs = [
  { name: 'Prospect Grader', path: '/' },
  { name: 'Compare', path: '/compare' },
  { name: 'Profile Card', path: '/profile' },
  { name: 'Coach Outreach', path: '/outreach' },
]

export default function Nav() {
  const location = useLocation()

  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <span className="text-xl font-bold text-gray-900">ProspectIQ</span>
          <div className="flex gap-1">
            {tabs.map(tab => (
              <Link
                key={tab.path}
                to={tab.path}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  location.pathname === tab.path
                    ? 'bg-gray-900 text-white'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {tab.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  )
}