import { useParams, Link } from 'react-router-dom'
import { useAppStore } from '../store/useStore'
import { Clock, Download, Shirt, Camera, User, Layers, Grid3X3, ArrowLeft, Palette, FileText, ChevronRight } from 'lucide-react'
import { OUTPUT_MODE_LABELS } from '../types'

export default function ProjectDetailPage() {
  const { id } = useParams()
  const { projects, generations } = useAppStore()
  const project = projects.find(p => p.id === id)

  if (!project) {
    return (
      <div className="p-8">
        <Link to="/dashboard" className="text-sm text-brand-500 hover:text-brand-700 flex items-center gap-1.5 mb-6">
          <ArrowLeft className="w-3.5 h-3.5" /> 返回工作台
        </Link>
        <p className="text-brand-400">未找到项目</p>
      </div>
    )
  }

  const projectGenerations = generations.filter(g => g.projectId === project.id)

  return (
    <div className="p-8 max-w-7xl">
      <Link to="/dashboard" className="text-sm text-brand-500 hover:text-brand-700 flex items-center gap-1.5 mb-6">
        <ArrowLeft className="w-3.5 h-3.5" /> 返回项目列表
      </Link>

      {/* Header */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="font-editorial text-2xl font-semibold text-brand-900">{project.name}</h1>
          <div className="flex items-center gap-3 mt-2">
            <span className="text-xs text-brand-400 bg-brand-50 px-2.5 py-1 rounded-lg">{project.category}</span>
            <span className="text-xs text-brand-400 bg-brand-50 px-2.5 py-1 rounded-lg">{project.style}</span>
            <span className="text-xs text-brand-400 flex items-center gap-1">
              <Clock className="w-3 h-3" /> 创建于 {project.createdAt}
            </span>
            <span className={`text-xs px-2.5 py-1 rounded-lg font-medium ${
              project.status === 'completed' ? 'bg-green-50 text-green-700' :
              project.status === 'in-progress' ? 'bg-blue-50 text-blue-700' :
              'bg-brand-50 text-brand-600'
            }`}>
              {project.status === 'completed' ? '已完成' : project.status === 'in-progress' ? '进行中' : '草稿'}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Link to={`/workspace`} className="px-4 py-2 bg-brand-900 text-white rounded-lg text-sm font-medium hover:bg-brand-800 transition-colors">
            继续编辑
          </Link>
          <button className="px-4 py-2 border border-brand-200 text-brand-700 rounded-lg text-sm font-medium hover:bg-brand-50 transition-colors flex items-center gap-1.5">
            <Download className="w-3.5 h-3.5" /> 导出
          </button>
        </div>
      </div>

      {/* Generation Results Grid */}
      <section className="mb-10">
        <h2 className="text-lg font-semibold text-brand-900 font-editorial mb-4">生成结果</h2>
        {projectGenerations.length > 0 ? (
          <div className="grid grid-cols-4 gap-4">
            {projectGenerations.map(gen => (
              <div key={gen.id} className="bg-white rounded-xl border border-brand-100 overflow-hidden hover:shadow-md transition-all">
                <div className="aspect-[3/4] bg-brand-50 flex items-center justify-center">
                  <Shirt className="w-10 h-10 text-brand-200" />
                </div>
                <div className="p-3">
                  <p className="text-xs font-medium text-brand-900">{gen.versionName}</p>
                  <p className="text-[10px] text-brand-400 mt-1">{gen.createdAt}</p>
                  <span className="inline-block mt-2 text-[10px] bg-brand-50 text-brand-600 px-2 py-0.5 rounded">
                    {OUTPUT_MODE_LABELS[gen.outputMode]}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-brand-50 rounded-xl p-12 text-center">
            <Shirt className="w-12 h-12 text-brand-200 mx-auto mb-4" />
            <p className="text-brand-400 text-sm">暂无生成结果，前往工作台创建。</p>
          </div>
        )}
      </section>

      {/* Version Timeline */}
      {projectGenerations.length > 0 && (
        <section className="mb-10">
          <h2 className="text-lg font-semibold text-brand-900 font-editorial mb-4">版本历史</h2>
          <div className="space-y-3">
            {projectGenerations.map((gen, i) => (
              <div key={gen.id} className="flex items-center gap-4 bg-white rounded-xl border border-brand-100 p-4">
                <div className="w-8 h-8 rounded-full bg-brand-100 flex items-center justify-center text-xs font-medium text-brand-700">
                  {projectGenerations.length - i}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-brand-900">{gen.versionName}</p>
                  <p className="text-xs text-brand-400">{gen.createdAt} · {OUTPUT_MODE_LABELS[gen.outputMode]}</p>
                </div>
                <ChevronRight className="w-4 h-4 text-brand-300" />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Design Notes */}
      <section className="mb-10">
        <h2 className="text-lg font-semibold text-brand-900 font-editorial mb-4">设计说明</h2>
        <div className="bg-white rounded-xl border border-brand-100 p-6">
          <p className="text-sm text-brand-600 leading-relaxed">{project.designNotes}</p>
        </div>
      </section>

      {/* Reference Assets */}
      <section>
        <h2 className="text-lg font-semibold text-brand-900 font-editorial mb-4">素材</h2>
        <div className="grid grid-cols-6 gap-3">
          {project.references.map(ref => (
            <div key={ref.id} className="aspect-square bg-brand-50 rounded-xl flex items-center justify-center border border-brand-100">
              <span className="text-[10px] text-brand-400">{ref.type}</span>
            </div>
          ))}
          {project.references.length === 0 && (
            <p className="text-sm text-brand-400 col-span-full">暂无参考图片</p>
          )}
        </div>
      </section>
    </div>
  )
}
