import { Link, useNavigate } from 'react-router-dom'
import { useAppStore } from '../../store/useStore'
import { Scissors, Menu, X } from 'lucide-react'
import { useState } from 'react'

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAppStore()
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()

  const navLinks = [
    { label: '产品功能', to: '/#workflow' },
    { label: '工作流程', to: '/#workflow' },
    { label: '模板', to: '/templates' },
    { label: '定价', to: '/pricing' },
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-brand-100">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-brand-900 flex items-center justify-center">
            <Scissors className="w-4 h-4 text-white" />
          </div>
          <span className="text-lg font-semibold tracking-tight text-brand-900">FashionLab AI</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(link => (
            <a key={link.label} href={link.to} className="text-sm text-brand-600 hover:text-brand-900 transition-colors font-medium">
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          {isAuthenticated ? (
            <>
              <Link to="/dashboard" className="text-sm text-brand-600 hover:text-brand-900 font-medium">工作台</Link>
              <button onClick={logout} className="text-sm text-brand-400 hover:text-brand-600 font-medium">退出</button>
              <Link to="/workspace" className="px-4 py-2 bg-brand-900 text-white rounded-lg text-sm font-medium hover:bg-brand-800 transition-colors">
                开始设计
              </Link>
            </>
          ) : (
            <>
              <Link to="/login" className="text-sm text-brand-600 hover:text-brand-900 font-medium">登录</Link>
              <Link to="/workspace" className="px-4 py-2 bg-brand-900 text-white rounded-lg text-sm font-medium hover:bg-brand-800 transition-colors">
                开始设计
              </Link>
            </>
          )}
        </div>

        <button className="md:hidden p-2" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X className="w-5 h-5 text-brand-900" /> : <Menu className="w-5 h-5 text-brand-900" />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white border-t border-brand-100 px-6 py-4 space-y-3">
          {navLinks.map(link => (
            <a key={link.label} href={link.to} className="block text-sm text-brand-600 py-2 font-medium">{link.label}</a>
          ))}
          {isAuthenticated ? (
            <>
              <Link to="/dashboard" className="block text-sm text-brand-600 py-2 font-medium">工作台</Link>
              <Link to="/workspace" className="block w-full text-center px-4 py-2.5 bg-brand-900 text-white rounded-lg text-sm font-medium">开始设计</Link>
            </>
          ) : (
            <Link to="/workspace" className="block w-full text-center px-4 py-2.5 bg-brand-900 text-white rounded-lg text-sm font-medium">开始设计</Link>
          )}
        </div>
      )}
    </nav>
  )
}
