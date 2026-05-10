import { Link, useLocation } from 'react-router-dom'
import { Scissors, LayoutDashboard, PlusCircle, FolderOpen, Grid3X3, Image, CreditCard, Settings, ChevronLeft } from 'lucide-react'
import { useAppStore } from '../../store/useStore'
import { useState } from 'react'

const navItems = [
  { label: '工作台', icon: LayoutDashboard, to: '/dashboard' },
  { label: '新建创作', icon: PlusCircle, to: '/workspace' },
  { label: '项目', icon: FolderOpen, to: '/projects' },
  { label: '模板库', icon: Grid3X3, to: '/templates' },
  { label: '素材', icon: Image, to: '/assets' },
  { label: '账单', icon: CreditCard, to: '/pricing' },
  { label: '设置', icon: Settings, to: '/settings' },
]

export default function Sidebar() {
  const location = useLocation()
  const { user } = useAppStore()
  const [collapsed, setCollapsed] = useState(false)

  const isActive = (to: string) => location.pathname === to || location.pathname.startsWith(to + '/')

  return (
    <aside className={`fixed left-0 top-0 bottom-0 z-40 bg-white border-r border-brand-100 flex flex-col transition-all duration-200 ${collapsed ? 'w-16' : 'w-56'}`}>
      <div className="h-16 flex items-center px-4 border-b border-brand-100 gap-2.5">
        <Link to="/" className="flex items-center gap-2.5 min-w-0">
          <div className="w-7 h-7 rounded-lg bg-brand-900 flex items-center justify-center shrink-0">
            <Scissors className="w-3.5 h-3.5 text-white" />
          </div>
          {!collapsed && <span className="text-sm font-semibold text-brand-900 truncate">FashionLab AI</span>}
        </Link>
        <button onClick={() => setCollapsed(!collapsed)} className="ml-auto p-1 hover:bg-brand-50 rounded">
          <ChevronLeft className={`w-4 h-4 text-brand-400 transition-transform ${collapsed ? 'rotate-180' : ''}`} />
        </button>
      </div>

      <nav className="flex-1 py-4 px-2 space-y-0.5 overflow-y-auto">
        {navItems.map(item => (
          <Link
            key={item.label}
            to={item.to}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
              isActive(item.to)
                ? 'bg-brand-100 text-brand-900 font-medium'
                : 'text-brand-500 hover:bg-brand-50 hover:text-brand-800'
            }`}
            title={collapsed ? item.label : undefined}
          >
            <item.icon className="w-4 h-4 shrink-0" />
            {!collapsed && <span>{item.label}</span>}
          </Link>
        ))}
      </nav>

      {!collapsed && user && (
        <div className="border-t border-brand-100 p-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-brand-200 flex items-center justify-center text-xs font-medium text-brand-700">
              {user.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium text-brand-900 truncate">{user.name}</p>
              <p className="text-xs text-brand-400">{user.plan.toUpperCase()} 套餐</p>
            </div>
          </div>
          <div className="mt-3 flex items-center gap-1.5 text-xs text-brand-500">
            <CreditCard className="w-3 h-3" />
            <span>{user.credits.toLocaleString()} 积分</span>
          </div>
        </div>
      )}
    </aside>
  )
}
