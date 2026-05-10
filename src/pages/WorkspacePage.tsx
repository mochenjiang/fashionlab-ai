import { useState } from 'react'
import { useAppStore } from '../store/useStore'
import {
  Save, Download, Sparkles, Upload, Image, Wand2, Shirt, Camera,
  User, Eye, Grid3X3, Layers, Scissors, Palette, Settings, RefreshCw,
  ChevronLeft, ChevronRight, Copy, FileText, Clock, Plus, X,
  Loader2, Check, ArrowRight, Zap, Info
} from 'lucide-react'
import type {
  Scenario, GarmentCategory, Silhouette, StyleDirection,
  Material, GarmentDetail, OutputMode, ImageRatio, Quality, Background
} from '../types'
import {
  CATEGORY_LABELS, SILHOUETTE_LABELS, STYLE_LABELS,
  MATERIAL_LABELS, DETAIL_LABELS, OUTPUT_MODE_LABELS
} from '../types'

const COLOR_KEY_LABELS: Record<string, string> = {
  main: '主色',
  secondary: '辅色',
  accent: '强调色',
  zipper: '拉链色',
  logo: 'Logo色',
  hardware: '五金色',
}

const QUALITY_LABELS: Record<Quality, string> = {
  draft: '草稿',
  standard: '标准',
  high: '高清',
}

const BACKGROUND_LABELS: Record<Background, string> = {
  white: '白色',
  studio: '影棚',
  showroom: '展厅',
  outdoor: '户外',
  transparent: '透明',
}

export default function WorkspacePage() {
  const store = useAppStore()
  const {
    parameters, isGenerating, generationProgress,
    generations, currentGenerationIndex,
    uploadedRef, refAnalysis, designBrief, aiPrompt, chineseDesc,
    updateParameters, setOutputMode, setCategory, setSilhouette,
    setStyleDirection, setMaterial, toggleDetail, setColor,
    setGenSetting, setScenario, uploadReference, runRefAnalysis,
    generate, quickEdit, regenerate, saveProject, showToast
  } = store

  const [activeTab, setActiveTab] = useState<'params' | 'colors'>('params')
  const [promptEditable, setPromptEditable] = useState(false)
  const [editedPrompt, setEditedPrompt] = useState('')
  const [dragOver, setDragOver] = useState(false)
  const [generationIdx, setGenerationIdx] = useState(0)

  const p = parameters

  const scenarioOptions: { value: Scenario; label: string }[] = [
    { value: 'from-scratch', label: '从零开始' },
    { value: 'reference-based', label: '基于参考改款' },
    { value: 'flat-lay-gen', label: '平铺图生成' },
    { value: 'hanger-shot-gen', label: '挂杆图生成' },
    { value: 'model-look-gen', label: '模特图生成' },
    { value: 'detail-view-gen', label: '细节图生成' },
    { value: 'front-back-gen', label: '正反面图生成' },
    { value: 'collection-gen', label: '系列生成' },
  ]

  const outputModes: { value: OutputMode; icon: any }[] = [
    { value: 'flat-lay', icon: Shirt },
    { value: 'hanger-shot', icon: Camera },
    { value: 'model-look', icon: User },
    { value: 'front-back', icon: Eye },
    { value: 'detail-view', icon: Layers },
    { value: 'collection-board', icon: Grid3X3 },
    { value: 'ecommerce-white', icon: Image },
  ]

  const categories = Object.entries(CATEGORY_LABELS) as [GarmentCategory, string][]
  const silhouettes = Object.entries(SILHOUETTE_LABELS) as [Silhouette, string][]
  const styles = Object.entries(STYLE_LABELS) as [StyleDirection, string][]
  const materials = Object.entries(MATERIAL_LABELS) as [Material, string][]
  const details = Object.entries(DETAIL_LABELS) as [GarmentDetail, string][]

  const colorPresets = [
    { name: '中性工作室', colors: ['#2a231d', '#c7bdb0', '#736251'] },
    { name: '户外大地', colors: ['#5c4a3a', '#8b7355', '#6b8e5a'] },
    { name: '运动撞色', colors: ['#1a1a2e', '#e8e8e8', '#ff4444'] },
    { name: '奢华单色', colors: ['#0a0a0a', '#4a4a4a', '#9a9a9a'] },
    { name: '柔和粉彩', colors: ['#d4c5b9', '#e8d5c4', '#b8c5d6'] },
    { name: '科技黑', colors: ['#111111', '#333333', '#666666'] },
  ]

  const hasGeneration = generations.length > 0

  return (
    <div className="h-[calc(100vh-0px)] flex flex-col">
      {/* Top Status Bar */}
      <div className="h-12 bg-white border-b border-brand-100 flex items-center px-6 gap-6 shrink-0">
        <div className="flex items-center gap-2">
          <span className="text-xs text-brand-400">项目：</span>
          <span className="text-xs font-medium text-brand-900">AW26 Urban Shell Jacket</span>
        </div>
        <div className="h-4 w-px bg-brand-100" />
        <div className="flex items-center gap-1.5">
          <span className="text-xs text-brand-400">场景：</span>
          <span className="text-xs text-brand-700 bg-brand-50 px-2 py-0.5 rounded">{scenarioOptions.find(s => s.value === p.scenario)?.label}</span>
        </div>
        <div className="h-4 w-px bg-brand-100" />
        <div className="flex items-center gap-1.5">
          <span className="text-xs text-brand-400">模式：</span>
          <span className="text-xs text-brand-700 bg-brand-50 px-2 py-0.5 rounded">{OUTPUT_MODE_LABELS[p.outputMode]}</span>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <span className="text-xs text-brand-400 flex items-center gap-1"><Sparkles className="w-3 h-3" />1,280 积分</span>
          <button onClick={saveProject} className="flex items-center gap-1 px-3 py-1.5 text-xs text-brand-600 hover:bg-brand-50 rounded-lg transition-colors">
            <Save className="w-3.5 h-3.5" /> 保存
          </button>
          <button
            onClick={generate}
            disabled={isGenerating}
            className="flex items-center gap-1.5 px-4 py-1.5 bg-brand-900 text-white rounded-lg text-xs font-medium hover:bg-brand-800 transition-colors disabled:opacity-60"
          >
            {isGenerating ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Wand2 className="w-3.5 h-3.5" />}
            生成
          </button>
        </div>
      </div>

      {/* Main 3-Column Layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* LEFT: Design Control Panel */}
        <div className="w-80 bg-white border-r border-brand-100 overflow-y-auto shrink-0">
          {/* Scenario */}
          <div className="p-4 border-b border-brand-50">
            <label className="text-[10px] font-semibold text-brand-400 uppercase tracking-wider mb-2 block">场景</label>
            <select
              value={p.scenario}
              onChange={e => setScenario(e.target.value as Scenario)}
              className="w-full text-xs rounded-lg border border-brand-200 px-3 py-2 bg-white text-brand-900 focus:outline-none focus:ring-2 focus:ring-brand-400"
            >
              {scenarioOptions.map(s => (
                <option key={s.value} value={s.value}>{s.label}</option>
              ))}
            </select>
          </div>

          {/* Upload Reference */}
          <div className="p-4 border-b border-brand-50">
            <label className="text-[10px] font-semibold text-brand-400 uppercase tracking-wider mb-2 block">上传参考图</label>
            <div
              className={`border-2 border-dashed rounded-xl p-6 text-center transition-colors ${dragOver ? 'border-brand-400 bg-brand-50' : 'border-brand-200 hover:border-brand-300'}`}
              onDragOver={e => { e.preventDefault(); setDragOver(true) }}
              onDragLeave={() => setDragOver(false)}
              onDrop={e => { e.preventDefault(); setDragOver(false) }}
              onClick={() => { uploadReference('demo-ref.jpg', 'flat-lay'); runRefAnalysis() }}
            >
              <Upload className="w-5 h-5 text-brand-300 mx-auto mb-2" />
              <p className="text-xs text-brand-400">拖拽或点击上传参考图片</p>
              <p className="text-[10px] text-brand-300 mt-1">平铺图、挂杆图、模特图、草图、面料、Logo</p>
            </div>
            {uploadedRef && (
              <div className="mt-2 bg-brand-50 rounded-lg p-3">
                <div className="flex items-center gap-2 mb-2">
                  <Image className="w-3.5 h-3.5 text-brand-500" />
                  <span className="text-xs font-medium text-brand-700">reference.jpg</span>
                  <button onClick={() => {}} className="ml-auto"><X className="w-3 h-3 text-brand-400" /></button>
                </div>
                {refAnalysis ? (
                  <div className="space-y-1 text-xs">
                    <div className="flex justify-between"><span className="text-brand-400">品类：</span><span className="text-brand-700 font-medium">{refAnalysis.category}</span></div>
                    <div className="flex justify-between"><span className="text-brand-400">廓形：</span><span className="text-brand-700">{refAnalysis.silhouette}</span></div>
                    <div className="flex justify-between"><span className="text-brand-400">面料：</span><span className="text-brand-700">{refAnalysis.fabric}</span></div>
                    <div className="flex justify-between"><span className="text-brand-400">颜色：</span><span className="text-brand-700">{refAnalysis.mainColor}</span></div>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {refAnalysis.styleKeywords.map(kw => (
                        <span key={kw} className="px-1.5 py-0.5 bg-brand-100 rounded text-[10px] text-brand-600">{kw}</span>
                      ))}
                    </div>
                  </div>
                ) : (
                  <button onClick={runRefAnalysis} className="w-full text-xs text-brand-600 hover:text-brand-900 py-1.5 bg-white rounded border border-brand-200 mt-1">
                    分析参考图
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Garment Category */}
          <div className="p-4 border-b border-brand-50">
            <label className="text-[10px] font-semibold text-brand-400 uppercase tracking-wider mb-2 block">服装品类</label>
            <div className="grid grid-cols-3 gap-1">
              {categories.map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => setCategory(key)}
                  className={`text-[10px] px-2 py-1.5 rounded-lg text-center transition-colors ${
                    p.category === key ? 'bg-brand-900 text-white' : 'bg-brand-50 text-brand-600 hover:bg-brand-100'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Output Mode */}
          <div className="p-4 border-b border-brand-50">
            <label className="text-[10px] font-semibold text-brand-400 uppercase tracking-wider mb-2 block">出图模式</label>
            <div className="flex gap-1 flex-wrap">
              {outputModes.map(({ value, icon: Icon }) => (
                <button
                  key={value}
                  onClick={() => setOutputMode(value)}
                  className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[10px] transition-colors ${
                    p.outputMode === value ? 'bg-brand-900 text-white' : 'bg-brand-50 text-brand-600 hover:bg-brand-100'
                  }`}
                >
                  <Icon className="w-3 h-3" />
                  {OUTPUT_MODE_LABELS[value]}
                </button>
              ))}
            </div>
          </div>

          {/* Silhouette */}
          <div className="p-4 border-b border-brand-50">
            <label className="text-[10px] font-semibold text-brand-400 uppercase tracking-wider mb-2 block">廓形</label>
            <div className="grid grid-cols-3 gap-1">
              {silhouettes.map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => setSilhouette(key)}
                  className={`text-[10px] px-2 py-1.5 rounded-lg text-center transition-colors ${
                    p.silhouette === key ? 'bg-brand-900 text-white' : 'bg-brand-50 text-brand-600 hover:bg-brand-100'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Style Direction */}
          <div className="p-4 border-b border-brand-50">
            <label className="text-[10px] font-semibold text-brand-400 uppercase tracking-wider mb-2 block">风格方向</label>
            <div className="grid grid-cols-2 gap-1">
              {styles.map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => setStyleDirection(key)}
                  className={`text-[10px] px-2 py-1.5 rounded-lg text-center transition-colors ${
                    p.styleDirection === key ? 'bg-brand-900 text-white' : 'bg-brand-50 text-brand-600 hover:bg-brand-100'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Fabric */}
          <div className="p-4 border-b border-brand-50">
            <label className="text-[10px] font-semibold text-brand-400 uppercase tracking-wider mb-2 block">面料与材质</label>
            <div className="grid grid-cols-2 gap-1">
              {materials.map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => setMaterial(key)}
                  className={`text-[10px] px-2 py-1.5 rounded-lg text-center transition-colors ${
                    p.material === key ? 'bg-brand-900 text-white' : 'bg-brand-50 text-brand-600 hover:bg-brand-100'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Details */}
          <div className="p-4 border-b border-brand-50">
            <label className="text-[10px] font-semibold text-brand-400 uppercase tracking-wider mb-2 block">工艺细节</label>
            <div className="grid grid-cols-2 gap-1">
              {details.map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => toggleDetail(key)}
                  className={`text-[10px] px-2 py-1.5 rounded-lg text-center transition-colors flex items-center justify-center gap-1 ${
                    p.details.includes(key) ? 'bg-brand-900 text-white' : 'bg-brand-50 text-brand-600 hover:bg-brand-100'
                  }`}
                >
                  {p.details.includes(key) && <Check className="w-2.5 h-2.5" />}
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Colors */}
          <div className="p-4 border-b border-brand-50">
            <label className="text-[10px] font-semibold text-brand-400 uppercase tracking-wider mb-2 block">色彩体系</label>
            <div className="grid grid-cols-3 gap-2 mb-3">
              {Object.keys(COLOR_KEY_LABELS).map((ck) => (
                <div key={ck}>
                  <label className="text-[9px] text-brand-400 mb-1 block">{COLOR_KEY_LABELS[ck]}</label>
                  <div className="flex items-center gap-1.5">
                    <input
                      type="color"
                      value={p.colors[ck as keyof typeof p.colors]}
                      onChange={e => setColor(ck, e.target.value)}
                      className="w-5 h-5 rounded cursor-pointer border-0"
                    />
                    <span className="text-[9px] text-brand-500 font-mono">{p.colors[ck as keyof typeof p.colors]}</span>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-[9px] text-brand-400 mb-2">预设色板</p>
            <div className="grid grid-cols-3 gap-1.5">
              {colorPresets.map(preset => (
                <button
                  key={preset.name}
                  onClick={() => {
                    setColor('main', preset.colors[0])
                    setColor('secondary', preset.colors[1])
                    setColor('accent', preset.colors[2])
                  }}
                  className="rounded-lg border border-brand-100 p-1.5 hover:bg-brand-50"
                >
                  <div className="flex gap-0.5 mb-1">
                    {preset.colors.map(c => (
                      <div key={c} className="w-3 h-3 rounded-full border border-white/20 shrink-0" style={{ backgroundColor: c }} />
                    ))}
                  </div>
                  <span className="text-[8px] text-brand-500">{preset.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Generation Settings */}
          <div className="p-4">
            <label className="text-[10px] font-semibold text-brand-400 uppercase tracking-wider mb-2 block">生成设置</label>
            <div className="space-y-3">
              <div>
                <label className="text-[9px] text-brand-400 block mb-1">图片比例</label>
                <div className="grid grid-cols-4 gap-1">
                  {(['1:1', '3:4', '4:5', '16:9'] as ImageRatio[]).map(r => (
                    <button
                      key={r}
                      onClick={() => setGenSetting('ratio', r)}
                      className={`text-[10px] px-2 py-1 rounded-lg ${p.generationSettings.ratio === r ? 'bg-brand-900 text-white' : 'bg-brand-50 text-brand-600'}`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-[9px] text-brand-400 block mb-1">变化数量</label>
                <div className="grid grid-cols-3 gap-1">
                  {([1, 2, 4] as const).map(v => (
                    <button
                      key={v}
                      onClick={() => setGenSetting('variations', v)}
                      className={`text-[10px] px-2 py-1 rounded-lg ${p.generationSettings.variations === v ? 'bg-brand-900 text-white' : 'bg-brand-50 text-brand-600'}`}
                    >
                      {v} 张
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-[9px] text-brand-400 block mb-1">质量</label>
                <div className="grid grid-cols-3 gap-1">
                  {(Object.keys(QUALITY_LABELS) as Quality[]).map(q => (
                    <button
                      key={q}
                      onClick={() => setGenSetting('quality', q)}
                      className={`text-[10px] px-2 py-1 rounded-lg ${p.generationSettings.quality === q ? 'bg-brand-900 text-white' : 'bg-brand-50 text-brand-600'}`}
                    >
                      {QUALITY_LABELS[q]}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-[9px] text-brand-400 block mb-1">背景</label>
                <div className="grid grid-cols-3 gap-1">
                  {(Object.keys(BACKGROUND_LABELS) as Background[]).map(bg => (
                    <button
                      key={bg}
                      onClick={() => setGenSetting('background', bg)}
                      className={`text-[10px] px-2 py-1 rounded-lg ${p.generationSettings.background === bg ? 'bg-brand-900 text-white' : 'bg-brand-50 text-brand-600'}`}
                    >
                      {BACKGROUND_LABELS[bg]}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* MIDDLE: Main Canvas */}
        <div className="flex-1 bg-brand-50 flex flex-col overflow-hidden">
          {isGenerating ? (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center max-w-sm">
                <Loader2 className="w-8 h-8 text-brand-500 animate-spin mx-auto mb-6" />
                <h3 className="font-editorial text-lg font-semibold text-brand-900 mb-2">正在生成服装概念...</h3>
                <p className="text-sm text-brand-400 mb-6">{generationProgress || 'Processing your design parameters...'}</p>
                <div className="w-full bg-brand-200 rounded-full h-1 overflow-hidden">
                  <div className="h-full bg-brand-600 rounded-full animate-pulse" style={{ width: '60%' }} />
                </div>
                <div className="mt-4 space-y-1.5">
                  {['分析廓形、面料、色彩和细节...', '准备服装设计输出...'].map((step, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-brand-400">
                      <div className="w-1 h-1 rounded-full bg-brand-300" />
                      {step}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : !hasGeneration ? (
            /* Empty State */
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center max-w-sm">
                <div className="w-20 h-20 rounded-2xl bg-white border border-brand-100 flex items-center justify-center mx-auto mb-6 shadow-sm">
                  <Scissors className="w-8 h-8 text-brand-300" />
                </div>
                <h3 className="font-editorial text-xl font-semibold text-brand-900 mb-2">
                  上传参考图或定义服装概念开始
                </h3>
                <p className="text-sm text-brand-400 mb-8">
                  生成的服装图像将在此处显示。
                </p>
                <div className="flex items-center justify-center gap-3">
                  <button
                    onClick={() => { uploadReference('', 'flat-lay'); runRefAnalysis() }}
                    className="px-4 py-2.5 bg-white border border-brand-200 rounded-xl text-sm font-medium text-brand-700 hover:bg-brand-50 transition-colors flex items-center gap-2"
                  >
                    <Upload className="w-4 h-4" /> 上传参考图
                  </button>
                  <button
                    onClick={generate}
                    className="px-4 py-2.5 bg-brand-900 text-white rounded-xl text-sm font-medium hover:bg-brand-800 transition-colors flex items-center gap-2"
                  >
                    <Wand2 className="w-4 h-4" /> 从零开始设计
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* Generated Content */
            <div className="flex-1 flex flex-col">
              <div className="flex-1 flex items-center justify-center p-8">
                <div className="relative w-full max-w-2xl">
                  <div className="absolute top-4 right-4 z-10">
                    <span className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-lg text-xs font-medium text-brand-700 border border-brand-100">
                      {OUTPUT_MODE_LABELS[p.outputMode]} 模式
                    </span>
                  </div>
                  {/* Placeholder generated image */}
                  <div className="aspect-[4/5] bg-white rounded-2xl border border-brand-200 shadow-lg flex items-center justify-center relative overflow-hidden">
                    <div className="text-center">
                      <Shirt className="w-20 h-20 text-brand-200 mx-auto mb-4" />
                      <p className="text-sm text-brand-400 font-medium">{generations[generationIdx]?.versionName || '已生成设计'}</p>
                      <p className="text-xs text-brand-300 mt-1">{p.outputMode.replace('-', ' ')} · {p.styleDirection || 'contemporary'}</p>
                    </div>
                  </div>
                  {/* Navigation Arrows */}
                  {generations.length > 0 && (
                    <div className="absolute inset-y-0 -left-12 flex items-center">
                      <button
                        onClick={() => setGenerationIdx(Math.min(generations.length - 1, generationIdx + 1))}
                        className="w-8 h-8 rounded-full bg-white border border-brand-200 shadow-sm flex items-center justify-center hover:bg-brand-50"
                      >
                        <ChevronLeft className="w-4 h-4 text-brand-600" />
                      </button>
                    </div>
                  )}
                  {generations.length > 0 && generationIdx > 0 && (
                    <div className="absolute inset-y-0 -right-12 flex items-center">
                      <button
                        onClick={() => setGenerationIdx(Math.max(0, generationIdx - 1))}
                        className="w-8 h-8 rounded-full bg-white border border-brand-200 shadow-sm flex items-center justify-center hover:bg-brand-50"
                      >
                        <ChevronRight className="w-4 h-4 text-brand-600" />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Image Actions Bar */}
              <div className="flex items-center gap-2 px-8 py-3 bg-white border-t border-brand-100 overflow-x-auto">
                {[
                  { label: '重新生成', icon: RefreshCw, action: regenerate },
                  { label: '创建变体', icon: Layers, action: () => quickEdit('create-variation') },
                  { label: '生成背面图', icon: Eye, action: () => setOutputMode('front-back') },
                  { label: '挂杆图', icon: Camera, action: () => setOutputMode('hanger-shot') },
                  { label: '细节图', icon: Layers, action: () => setOutputMode('detail-view') },
                  { label: '保存至项目', icon: Save, action: saveProject },
                  { label: '下载', icon: Download, action: () => showToast('下载已开始') },
                ].map((btn, i) => (
                  <button
                    key={i}
                    onClick={btn.action}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-brand-600 hover:bg-brand-50 rounded-lg transition-colors shrink-0"
                  >
                    <btn.icon className="w-3.5 h-3.5" /> {btn.label}
                  </button>
                ))}
              </div>

              {/* Version History */}
              <div className="bg-white border-t border-brand-100 px-8 py-3 flex items-center gap-2 overflow-x-auto">
                <span className="text-[10px] font-semibold text-brand-400 uppercase tracking-wider mr-2">版本</span>
                {generations.map((gen, i) => (
                  <button
                    key={gen.id}
                    onClick={() => setGenerationIdx(i)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs shrink-0 transition-colors ${
                      generationIdx === i ? 'bg-brand-900 text-white' : 'bg-brand-50 text-brand-600 hover:bg-brand-100'
                    }`}
                  >
                    <Clock className="w-3 h-3" />
                    {gen.versionName}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* RIGHT: Design Brief & Actions */}
        <div className="w-96 bg-white border-l border-brand-100 overflow-y-auto shrink-0">
          {/* Design Brief */}
          <div className="p-4 border-b border-brand-50">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-[10px] font-semibold text-brand-400 uppercase tracking-wider">设计简报</h3>
              <button onClick={() => setPromptEditable(!promptEditable)} className="text-[10px] text-brand-500 hover:text-brand-700">编辑</button>
            </div>
            {designBrief ? (
              <div className="text-xs text-brand-700 leading-relaxed whitespace-pre-line bg-brand-50 rounded-lg p-3">
                {designBrief}
              </div>
            ) : (
              <p className="text-xs text-brand-300 italic">Define parameters and click Generate to create a Design Brief.</p>
            )}
          </div>

          {/* AI Prompt */}
          <div className="p-4 border-b border-brand-50">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-[10px] font-semibold text-brand-400 uppercase tracking-wider">AI提示词</h3>
              <div className="flex items-center gap-1">
                <button onClick={() => { navigator.clipboard.writeText(aiPrompt); showToast('提示词已复制') }} className="text-[10px] text-brand-500 hover:text-brand-700 flex items-center gap-0.5"><Copy className="w-2.5 h-2.5" /> 复制</button>
              </div>
            </div>
            {promptEditable ? (
              <textarea
                value={editedPrompt || aiPrompt}
                onChange={e => setEditedPrompt(e.target.value)}
                className="w-full text-xs bg-brand-50 rounded-lg p-3 border border-brand-200 focus:outline-none focus:ring-2 focus:ring-brand-400 min-h-[80px] resize-none text-brand-700"
              />
            ) : aiPrompt ? (
              <div className="text-xs text-brand-600 bg-brand-50 rounded-lg p-3 leading-relaxed max-h-32 overflow-y-auto">
                {aiPrompt}
              </div>
            ) : (
              <p className="text-xs text-brand-300 italic">Prompt will be generated with your design.</p>
            )}
            {aiPrompt && (
              <button onClick={() => setPromptEditable(!promptEditable)} className="mt-2 text-[10px] text-brand-500 hover:text-brand-700 flex items-center gap-1">
                <Wand2 className="w-2.5 h-2.5" /> 优化提示词
              </button>
            )}
          </div>

          {/* Chinese Description */}
          {chineseDesc && (
            <div className="p-4 border-b border-brand-50">
              <h3 className="text-[10px] font-semibold text-brand-400 uppercase tracking-wider mb-3">中文设计说明</h3>
              <div className="text-xs text-brand-700 leading-relaxed whitespace-pre-line bg-brand-50 rounded-lg p-3">
                {chineseDesc}
              </div>
            </div>
          )}

          {/* Technical Notes */}
          {designBrief && (
            <div className="p-4 border-b border-brand-50">
              <h3 className="text-[10px] font-semibold text-brand-400 uppercase tracking-wider mb-3">工艺参考说明</h3>
              <div className="text-xs text-brand-600 space-y-1.5 bg-brand-50 rounded-lg p-3">
                <p><strong>Fabric:</strong> Recommend 3-layer laminated fabric with DWR finish.</p>
                <p><strong>Construction:</strong> Flat-felled seams for durability. YKK AquaGuard zipper.</p>
                <p><strong>Details:</strong> Adjustable hood with single-pull closure. Interior security pocket.</p>
                <p><strong>Production:</strong> MOQ 300 units. Lead time 6-8 weeks.</p>
              </div>
            </div>
          )}

          {/* Quick Edit Actions */}
          <div className="p-4 border-b border-brand-50">
            <h3 className="text-[10px] font-semibold text-brand-400 uppercase tracking-wider mb-3">快捷编辑</h3>
            <div className="space-y-1">
              {[
                { label: '保持廓形，更换颜色', id: 'change-color' },
                { label: '保持形状，更换面料', id: 'change-fabric' },
                { label: '添加Logo', id: 'add-logo' },
                { label: '更换拉链颜色', id: 'change-zipper' },
                { label: '添加口袋', id: 'add-pocket' },
                { label: '移除帽子', id: 'remove-hood' },
                { label: '生成三色延展', id: '3-colorways' },
                { label: '生成同风格系列', id: 'collection' },
                { label: '转为挂杆图', id: 'to-hanger' },
                { label: '转为平铺图', id: 'to-flat-lay' },
                { label: '转为模特图', id: 'to-model' },
              ].map(action => (
                <button
                  key={action.id}
                  onClick={() => {
                    quickEdit(action.id)
                    if (!hasGeneration) generate()
                  }}
                  className="w-full text-left text-xs text-brand-600 hover:text-brand-900 hover:bg-brand-50 px-3 py-2 rounded-lg transition-colors flex items-center gap-2"
                >
                  <Zap className="w-3 h-3 text-brand-400 shrink-0" />
                  {action.label}
                </button>
              ))}
            </div>
          </div>

          {/* Export */}
          <div className="p-4">
            <h3 className="text-[10px] font-semibold text-brand-400 uppercase tracking-wider mb-3">导出</h3>
            <div className="space-y-1.5">
              <button onClick={() => showToast('Downloading PNG...')} className="w-full text-left text-xs text-brand-700 hover:bg-brand-50 px-3 py-2 rounded-lg transition-colors flex items-center gap-2">
                <Download className="w-3.5 h-3.5 text-brand-500" /> 下载PNG
              </button>
              <button onClick={() => showToast('Exporting JPG...')} className="w-full text-left text-xs text-brand-700 hover:bg-brand-50 px-3 py-2 rounded-lg transition-colors flex items-center gap-2">
                <Download className="w-3.5 h-3.5 text-brand-500" /> 下载JPG
              </button>
              <button onClick={() => showToast('Exporting PDF...')} className="w-full text-left text-xs text-brand-700 hover:bg-brand-50 px-3 py-2 rounded-lg transition-colors flex items-center gap-2">
                <FileText className="w-3.5 h-3.5 text-brand-500" /> 导出PDF
              </button>
              <button onClick={saveProject} className="w-full text-left text-xs text-brand-700 hover:bg-brand-50 px-3 py-2 rounded-lg transition-colors flex items-center gap-2">
                <Save className="w-3.5 h-3.5 text-brand-500" /> 保存至项目
              </button>
              <hr className="my-2 border-brand-100" />
              <button className="w-full text-left text-xs text-brand-300 px-3 py-2 rounded-lg flex items-center gap-2 cursor-not-allowed">
                <FileText className="w-3.5 h-3.5" /> 导出PSD
                <span className="ml-auto text-[9px] bg-brand-50 px-1.5 py-0.5 rounded">即将上线</span>
              </button>
              <button className="w-full text-left text-xs text-brand-300 px-3 py-2 rounded-lg flex items-center gap-2 cursor-not-allowed">
                <FileText className="w-3.5 h-3.5" /> 导出Figma文件
                <span className="ml-auto text-[9px] bg-brand-50 px-1.5 py-0.5 rounded">即将上线</span>
              </button>
              <button className="w-full text-left text-xs text-brand-300 px-3 py-2 rounded-lg flex items-center gap-2 cursor-not-allowed">
                <FileText className="w-3.5 h-3.5" /> 工艺包导出
                <span className="ml-auto text-[9px] bg-brand-50 px-1.5 py-0.5 rounded">即将上线</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Toast */}
      {store.toastVisible && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 bg-brand-900 text-white rounded-xl text-sm shadow-lg animate-fade-in">
          {store.toastMessage}
        </div>
      )}
    </div>
  )
}
