import { useNavigate } from 'react-router-dom'
import { useAppStore } from '../store/useStore'
import { Shirt, Camera, User, ChevronRight, Grid3X3, Filter } from 'lucide-react'
import { mockTemplates } from '../data/mock'
import { OUTPUT_MODE_LABELS } from '../types'

export default function TemplateGalleryPage() {
  const { createFromTemplate, showToast } = useAppStore()
  const navigate = useNavigate()

  const useTemplate = (id: string) => {
    createFromTemplate(id)
    setTimeout(() => navigate('/workspace'), 100)
  }

  return (
    <div className="p-8 max-w-7xl">
      <div className="mb-8">
        <h1 className="font-editorial text-2xl font-semibold text-brand-900 mb-2">模板库</h1>
        <p className="text-brand-500 text-sm">从专业服装设计模板开始</p>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-2 mb-6">
        <Filter className="w-4 h-4 text-brand-400" />
        <select className="text-xs rounded-lg border border-brand-200 px-3 py-1.5 bg-white text-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-400">
          <option>全部分类</option>
          <option>夹克</option>
          <option>卫衣</option>
          <option>针织衫</option>
          <option>连衣裙</option>
          <option>运动服</option>
        </select>
        <select className="text-xs rounded-lg border border-brand-200 px-3 py-1.5 bg-white text-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-400">
          <option>全部出图模式</option>
          <option>平铺图</option>
          <option>挂杆图</option>
          <option>模特图</option>
          <option>系列看板</option>
        </select>
        <select className="text-xs rounded-lg border border-brand-200 px-3 py-1.5 bg-white text-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-400">
          <option>全部风格</option>
          <option>户外</option>
          <option>奢华</option>
          <option>极简</option>
          <option>运动服</option>
        </select>
      </div>

      {/* Template Cards */}
      <div className="grid grid-cols-5 gap-4">
        {mockTemplates.map(tpl => (
          <div key={tpl.id} className="bg-white rounded-xl border border-brand-100 overflow-hidden hover:shadow-md hover:border-brand-200 transition-all group">
            <div className="aspect-[4/5] bg-brand-50 flex items-center justify-center relative">
              <Shirt className="w-8 h-8 text-brand-200 group-hover:text-brand-300 transition-colors" />
              <div className="absolute top-2 right-2">
                <span className="px-2 py-0.5 bg-white/90 backdrop-blur-sm rounded text-[9px] font-medium text-brand-600 shadow-sm">
                  {tpl.imageType}
                </span>
              </div>
            </div>
            <div className="p-4">
              <p className="text-sm font-medium text-brand-900">{tpl.name}</p>
              <p className="text-[10px] text-brand-400 mt-0.5">{tpl.category}</p>
              <button
                onClick={() => useTemplate(tpl.id)}
                className="mt-3 w-full py-2 bg-brand-900 text-white rounded-lg text-xs font-medium hover:bg-brand-800 transition-colors"
              >
                使用此模板
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 text-center">
        <p className="text-sm text-brand-400 mb-4">更多模板即将上线</p>
        <button className="px-6 py-2.5 border border-brand-200 text-brand-600 rounded-xl text-sm font-medium hover:bg-brand-50 transition-colors">
          申请模板
        </button>
      </div>
    </div>
  )
}
