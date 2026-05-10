import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAppStore } from '../store/useStore'
import {
  PlusCircle, Upload, Search, Clock, Scissors,
  Shirt, Camera, Grid3X3, Palette, ArrowRight,
  Sparkles, Image, Layers, ChevronRight
} from 'lucide-react'
import { OUTPUT_MODE_LABELS, CATEGORY_LABELS } from '../types'

export default function DashboardPage() {
  const { user, projects } = useAppStore()
  const navigate = useNavigate()
  const [search, setSearch] = useState('')

  const filtered = projects.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  )

  const quickActions = [
    { label: '新建款式设计', icon: Shirt, to: '/workspace', color: 'bg-brand-900' },
    { label: '上传参考图片', icon: Upload, to: '/workspace', color: 'bg-brand-700' },
    { label: '生成挂杆图', icon: Camera, to: '/workspace', color: 'bg-brand-600' },
    { label: '生成系列', icon: Grid3X3, to: '/workspace', color: 'bg-brand-500' },
    { label: '创建细节图', icon: Layers, to: '/workspace', color: 'bg-brand-400' },
  ]

  const recentOutputs = ['flat-lay', 'hanger-shot', 'model-look', 'detail-view', 'collection-board'] as const

  return (
    <div className="p-8 max-w-7xl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-semibold text-brand-900 font-editorial">欢迎回到你的设计工作室</h1>
          <p className="text-brand-500 mt-1 text-sm">继续项目、创建新概念或生成新系列</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-400" />
            <input
              type="text"
              placeholder="搜索项目..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-56 pl-10 pr-4 py-2 rounded-lg border border-brand-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-400"
            />
          </div>
          <div className="flex items-center gap-1.5 px-3 py-2 bg-brand-100 rounded-lg text-sm text-brand-700 font-medium">
            <Sparkles className="w-3.5 h-3.5" />
            {user?.credits.toLocaleString()} 积分
          </div>
          <Link to="/workspace" className="px-4 py-2 bg-brand-900 text-white rounded-lg text-sm font-medium hover:bg-brand-800 transition-colors flex items-center gap-1.5">
            <PlusCircle className="w-4 h-4" />
            新建项目
          </Link>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-5 gap-3 mb-10">
        {quickActions.map(action => (
          <Link
            key={action.label}
            to={action.to}
            className={`${action.color} text-white rounded-xl p-4 hover:opacity-90 transition-all hover:scale-[1.02]`}
          >
            <action.icon className="w-5 h-5 mb-3" />
            <p className="text-sm font-medium leading-tight">{action.label}</p>
          </Link>
        ))}
      </div>

      {/* Recent Projects */}
      <section className="mb-10">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-brand-900 font-editorial">最近项目</h2>
          <Link to="/projects" className="text-sm text-brand-600 hover:text-brand-900 flex items-center gap-1">查看全部 <ChevronRight className="w-3.5 h-3.5" /></Link>
        </div>
        <div className="grid grid-cols-4 gap-4">
          {filtered.slice(0, 4).map(project => (
            <div
              key={project.id}
              className="bg-white rounded-xl border border-brand-100 overflow-hidden hover:shadow-md hover:border-brand-200 transition-all cursor-pointer group"
              onClick={() => navigate(`/project/${project.id}`)}
            >
              <div className="aspect-[4/3] bg-brand-100 flex items-center justify-center">
                <Shirt className="w-10 h-10 text-brand-300" />
              </div>
              <div className="p-4">
                <p className="font-medium text-brand-900 text-sm truncate">{project.name}</p>
                <div className="flex items-center gap-2 mt-1.5">
                  <span className="text-xs text-brand-400 bg-brand-50 px-2 py-0.5 rounded">{project.category}</span>
                </div>
                <div className="flex items-center justify-between mt-3">
                  <span className="text-xs text-brand-400 flex items-center gap-1"><Clock className="w-3 h-3" />{project.updatedAt}</span>
                  <span className={`text-xs px-2 py-0.5 rounded font-medium ${project.status === 'completed' ? 'bg-green-50 text-green-700' : project.status === 'in-progress' ? 'bg-blue-50 text-blue-700' : 'bg-brand-50 text-brand-600'}`}>
                    {project.status === 'completed' ? '已完成' : project.status === 'in-progress' ? '进行中' : '草稿'}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Recent Generations */}
      <section>
          <h2 className="text-lg font-semibold text-brand-900 font-editorial mb-4">最近生成</h2>
        <div className="flex gap-4 overflow-x-auto pb-2">
          {recentOutputs.map(mode => (
            <div key={mode} className="shrink-0 w-40">
              <div className="aspect-[3/4] bg-brand-100 rounded-xl flex items-center justify-center mb-2">
                <Image className="w-6 h-6 text-brand-300" />
              </div>
              <p className="text-xs text-brand-500 text-center">{OUTPUT_MODE_LABELS[mode]}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
