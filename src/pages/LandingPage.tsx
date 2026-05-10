import { Link } from 'react-router-dom'
import { Scissors, Upload, SlidersHorizontal, Sparkles, Wand2, Download, Check, ArrowRight, Shirt, Camera, User, Layers, Grid3X3, Eye, ChevronRight } from 'lucide-react'

export default function LandingPage() {
  const outputModes = [
    { icon: Shirt, label: '平铺图', desc: '干净的产品风格平铺服装图像' },
    { icon: Camera, label: '挂杆图', desc: '专业的挂杆展示拍摄' },
    { icon: User, label: '模特图', desc: 'AI生成的模特穿着效果' },
    { icon: Eye, label: '正反面图', desc: '完整的服装覆盖面' },
    { icon: Layers, label: '细节工艺图', desc: '近距离结构和工艺展示' },
    { icon: Grid3X3, label: '系列看板', desc: '完整的系列展示' },
  ]

  const workflowSteps = [
    { step: '01', icon: Upload, title: '上传参考', desc: '上传服装照片、平铺图、草图或面料样品作为设计参考。' },
    { step: '02', icon: SlidersHorizontal, title: '设定款式参数', desc: '设定品类、廓形、风格、面料、细节和色彩体系以精确控制。' },
    { step: '03', icon: Sparkles, title: '生成设计摘要', desc: '自动生成结构化设计摘要、AI提示词和中文设计说明。' },
    { step: '04', icon: Wand2, title: '生成AI服装图像', desc: '生成平铺图、挂杆图、模特图、细节工艺图和系列看板。' },
    { step: '05', icon: Download, title: '改款、保存与导出', desc: '通过快捷编辑迭代、保存项目、导出PNG/JPG/PDF。' },
  ]

  const templates = [
    'Outdoor Jacket', 'Hoodie Collection', 'Knitwear Colorway',
    'Yoga Set', 'Ski Suit', 'Dress Lookbook',
    'T-shirt Graphic', 'Technical Detail Sheet'
  ]

  const refAbilities = [
    '保持廓形，更换颜色',
    '保持形状，更换面料',
    '添加Logo或拉链细节',
    '生成挂杆图',
    '生成模特图',
    '生成多色延展'
  ]

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-brand-100 rounded-full text-xs font-medium text-brand-700 mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              AI 服装设计工作台
            </div>
            <h1 className="font-editorial text-4xl lg:text-5xl font-semibold text-brand-900 leading-tight mb-4">
              AI 服装设计工作台<br />
              <span className="text-brand-500">为专业设计师打造</span>
            </h1>
            <p className="text-brand-500 text-base leading-relaxed mb-4 max-w-lg">
              从参考图、参数设定、AI出图、改款迭代到平铺图、挂杆图、模特图、细节图、系列看板——一站式专业服装设计工作台。
            </p>
            <p className="text-brand-400 text-sm mb-8">
              为服装设计师打造的 AI 款式设计工作台，从参考图、参数设定、改款迭代到成套出图。
            </p>
            <div className="flex items-center gap-4">
              <Link to="/workspace" className="px-6 py-3 bg-brand-900 text-white rounded-xl text-sm font-medium hover:bg-brand-800 transition-colors flex items-center gap-2">
                开始创作 <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/templates" className="px-6 py-3 border border-brand-200 text-brand-700 rounded-xl text-sm font-medium hover:bg-brand-50 transition-colors">
                浏览模板
              </Link>
            </div>
          </div>

          {/* Workspace preview */}
          <div className="relative">
            <div className="bg-white rounded-2xl border border-brand-200 shadow-xl overflow-hidden">
              <div className="h-9 bg-brand-50 border-b border-brand-100 flex items-center px-4 gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                <span className="ml-3 text-[10px] text-brand-400 font-medium">FashionLab AI — Creative Workstation</span>
              </div>
              <div className="p-4 grid grid-cols-3 gap-3">
                <div className="space-y-2">
                  <div className="h-2 bg-brand-100 rounded w-3/4" />
                  <div className="h-1.5 bg-brand-50 rounded w-1/2" />
                  <div className="h-1.5 bg-brand-50 rounded w-2/3" />
                  <div className="h-16 bg-brand-50 rounded mt-2" />
                  <div className="h-1.5 bg-brand-50 rounded w-1/2" />
                  <div className="h-8 bg-brand-50 rounded" />
                </div>
                <div className="col-span-1">
                  <div className="aspect-[3/4] bg-brand-50 rounded-lg flex items-center justify-center">
                    <Shirt className="w-8 h-8 text-brand-200" />
                  </div>
                  <div className="flex gap-1.5 mt-2">
                    <div className="w-8 h-10 bg-brand-50 rounded" />
                    <div className="w-8 h-10 bg-brand-50 rounded" />
                    <div className="w-8 h-10 bg-brand-50 rounded" />
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="h-1.5 bg-brand-50 rounded w-1/2" />
                  <div className="h-2 bg-brand-100 rounded w-3/4" />
                  <div className="h-1.5 bg-brand-50 rounded w-full" />
                  <div className="h-1 bg-brand-50 rounded w-5/6" />
                  <div className="h-1 bg-brand-50 rounded w-4/5" />
                  <div className="h-1.5 bg-brand-50 rounded w-2/3" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Workflow */}
      <section id="workflow" className="py-20 px-6 bg-white border-t border-brand-100">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-semibold text-brand-400 uppercase tracking-widest mb-3">核心工作流程</p>
          <h2 className="font-editorial text-3xl font-semibold text-brand-900 mb-12">
            从参考图到系列的结构化设计流程
          </h2>
          <div className="grid md:grid-cols-5 gap-6">
            {workflowSteps.map((step, i) => (
              <div key={i} className="relative">
                <div className="text-4xl font-editorial font-bold text-brand-100 mb-3">{step.step}</div>
                <div className="w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center mb-3">
                  <step.icon className="w-5 h-5 text-brand-600" />
                </div>
                <h3 className="font-semibold text-brand-900 text-sm mb-2">{step.title}</h3>
                <p className="text-xs text-brand-400 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Output Modes */}
      <section className="py-20 px-6 bg-brand-50">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-semibold text-brand-400 uppercase tracking-widest mb-3">出图模式</p>
          <h2 className="font-editorial text-3xl font-semibold text-brand-900 mb-12">
            6种专业的服装设计出图模式
          </h2>
          <div className="grid md:grid-cols-3 gap-4">
            {outputModes.map(mode => (
              <div key={mode.label} className="bg-white rounded-xl p-6 border border-brand-100 hover:shadow-md transition-all hover:border-brand-200 group cursor-pointer">
                <div className="w-12 h-12 rounded-xl bg-brand-50 flex items-center justify-center mb-4 group-hover:bg-brand-100 transition-colors">
                  <mode.icon className="w-6 h-6 text-brand-600" />
                </div>
                <h3 className="font-semibold text-brand-900 mb-1">{mode.label}</h3>
                <p className="text-sm text-brand-400">{mode.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reference-to-Design */}
      <section className="py-20 px-6 bg-white border-t border-brand-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-xs font-semibold text-brand-400 uppercase tracking-widest mb-3">基于参考图设计</p>
              <h2 className="font-editorial text-3xl font-semibold text-brand-900 mb-6">
                上传任何服装照片并进行改造
              </h2>
              <p className="text-brand-500 mb-8 leading-relaxed">
                上传平铺图、挂杆图、模特图或草图。AI会分析廓形、面料、颜色和细节，然后让您在保持核心设计不变的情况下生成新的变化。
              </p>
              <div className="space-y-3">
                {refAbilities.map((ability, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-brand-50 flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 text-brand-600" />
                    </div>
                    <span className="text-sm text-brand-700">{ability}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-brand-50 rounded-2xl p-8">
              <div className="grid grid-cols-2 gap-3">
                <div className="aspect-square bg-white rounded-xl border border-brand-100 flex items-center justify-center">
                  <Upload className="w-8 h-8 text-brand-300" />
                </div>
                <div className="aspect-square bg-white rounded-xl border border-brand-100 flex items-center justify-center">
                  <Wand2 className="w-8 h-8 text-brand-300" />
                </div>
                <div className="aspect-square bg-white rounded-xl border border-brand-100 flex items-center justify-center">
                  <Shirt className="w-8 h-8 text-brand-300" />
                </div>
                <div className="aspect-square bg-white rounded-xl border border-brand-100 flex items-center justify-center">
                  <Grid3X3 className="w-8 h-8 text-brand-300" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Templates */}
      <section className="py-20 px-6 bg-brand-50">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-semibold text-brand-400 uppercase tracking-widest mb-3">设计模板</p>
          <h2 className="font-editorial text-3xl font-semibold text-brand-900 mb-4">
            从专业服装设计模板开始
          </h2>
          <div className="grid grid-cols-4 gap-3 mt-8">
            {templates.map(tpl => (
              <div key={tpl} className="bg-white rounded-xl p-4 border border-brand-100 hover:shadow-md hover:border-brand-200 transition-all cursor-pointer">
                <div className="aspect-[4/5] bg-brand-50 rounded-lg flex items-center justify-center mb-3">
                  <Shirt className="w-6 h-6 text-brand-200" />
                </div>
                <p className="font-medium text-brand-900 text-sm">{tpl}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link to="/templates" className="inline-flex items-center gap-1.5 text-sm text-brand-600 hover:text-brand-900 font-medium">
              查看全部模板 <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-brand-900 text-center">
        <h2 className="font-editorial text-3xl lg:text-4xl font-semibold text-white mb-4">
          用 FashionLab AI 开始构建你的下一个系列。
        </h2>
        <p className="text-brand-300 mb-8 max-w-xl mx-auto">
          面向设计师、品牌和工作室的专业AI服装设计工作台。
        </p>
        <Link to="/workspace" className="inline-flex items-center gap-2 px-8 py-3.5 bg-white text-brand-900 rounded-xl text-sm font-semibold hover:bg-brand-50 transition-colors">
          进入工作台 <ArrowRight className="w-4 h-4" />
        </Link>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 bg-brand-950 text-brand-400">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Scissors className="w-4 h-4 text-brand-500" />
            <span className="text-sm font-medium text-brand-300">FashionLab AI</span>
          </div>
          <p className="text-xs">2026 FashionLab AI. 保留所有权利。</p>
        </div>
      </footer>
    </div>
  )
}
