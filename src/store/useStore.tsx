import React from 'react'
import type { User, Project, Generation, GarmentParameters, ReferenceAnalysis, OutputMode } from '../types'
import { mockUser, mockProjects, defaultParameters, mockTemplates, mockGenerations } from '../data/mock'

interface AppState {
  user: User | null
  isAuthenticated: boolean
  projects: Project[]
  currentProject: Project | null
  parameters: GarmentParameters
  generations: Generation[]
  currentGenerationIndex: number
  isGenerating: boolean
  generationProgress: string
  uploadedRef: { url: string; type: string } | null
  refAnalysis: ReferenceAnalysis | null
  designBrief: string
  aiPrompt: string
  chineseDesc: string
  techNotes: string
  toastMessage: string
  toastVisible: boolean
  login: () => void; logout: () => void; setCurrentProject: (id: string) => void
  updateParameters: (p: Partial<GarmentParameters>) => void; setOutputMode: (m: OutputMode) => void
  setCategory: (c: any) => void; setSilhouette: (s: any) => void; setStyleDirection: (s: any) => void
  setMaterial: (m: any) => void; toggleDetail: (d: any) => void; setColor: (k: string, v: string) => void
  setGenSetting: (k: string, v: any) => void; setScenario: (s: any) => void
  uploadReference: (url: string, type: string) => void; runRefAnalysis: () => void
  generate: () => void; quickEdit: (action: string) => void; regenerate: () => void
  saveProject: () => void; createFromTemplate: (id: string) => void
  showToast: (msg: string) => void; dismissToast: () => void
}

const StoreContext = React.createContext<AppState | null>(null)

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = React.useState({
    user: null as User | null, isAuthenticated: false, projects: mockProjects, currentProject: null as Project | null,
    parameters: defaultParameters, generations: [] as Generation[], currentGenerationIndex: 0,
    isGenerating: false, generationProgress: '', uploadedRef: null as { url: string; type: string } | null,
    refAnalysis: null as ReferenceAnalysis | null, designBrief: '', aiPrompt: '', chineseDesc: '',
    techNotes: '', toastMessage: '', toastVisible: false,
  })

  const set = (updates: Partial<typeof state>) => setState(prev => ({ ...prev, ...updates }))
  const showToast = (msg: string) => { set({ toastMessage: msg, toastVisible: true }); setTimeout(() => set({ toastVisible: false, toastMessage: '' }), 2500) }

  const actions: AppState = {
    ...state,
    login: () => set({ user: mockUser, isAuthenticated: true }),
    logout: () => set({ user: null, isAuthenticated: false }),
    setCurrentProject: (id) => {
      const p = state.projects.find(x => x.id === id) || null
      set({ currentProject: p })
      if (p) set({ generations: mockGenerations.filter(g => g.projectId === id), currentGenerationIndex: 0 })
    },
    updateParameters: (p) => set({ parameters: { ...state.parameters, ...p } }),
    setOutputMode: (m) => set({ parameters: { ...state.parameters, outputMode: m } }),
    setCategory: (c) => set({ parameters: { ...state.parameters, category: c } }),
    setSilhouette: (s) => set({ parameters: { ...state.parameters, silhouette: s } }),
    setStyleDirection: (s) => set({ parameters: { ...state.parameters, styleDirection: s } }),
    setMaterial: (m) => set({ parameters: { ...state.parameters, material: m } }),
    toggleDetail: (d) => {
      const details = state.parameters.details.includes(d) ? state.parameters.details.filter(x => x !== d) : [...state.parameters.details, d]
      set({ parameters: { ...state.parameters, details } })
    },
    setColor: (k, v) => set({ parameters: { ...state.parameters, colors: { ...state.parameters.colors, [k]: v } } }),
    setGenSetting: (k, v) => set({ parameters: { ...state.parameters, generationSettings: { ...state.parameters.generationSettings, [k]: v } } }),
    setScenario: (s) => set({ parameters: { ...state.parameters, scenario: s } }),
    uploadReference: (url, type) => set({ uploadedRef: { url, type }, refAnalysis: null }),
    runRefAnalysis: () => set({ refAnalysis: { category: '夹克', silhouette: '宽松', fabric: '尼龙混纺', mainColor: '炭灰色', details: ['防水拉链', '侧袋', '可调节帽'], styleKeywords: ['机能', '户外', '极简', '城市'] } }),
    generate: () => {
      set({ isGenerating: true, generationProgress: '正在分析服装参数...' })
      setTimeout(() => set({ generationProgress: '处理廓形和面料参考...' }), 1500)
      setTimeout(() => set({ generationProgress: '生成设计摘要和AI提示词...' }), 3000)
      setTimeout(() => set({ generationProgress: '生成服装设计出图...' }), 4500)
      setTimeout(() => {
        const p = state.parameters
        const modeLabel: Record<string,string> = {'flat-lay':'平铺图','hanger-shot':'挂杆图','model-look':'模特图','front-back':'正反面图','detail-view':'细节工艺图','collection-board':'系列看板'}
        set({
          isGenerating: false, generationProgress: '',
          designBrief: genBriefCN(p), aiPrompt: genAIPrompt(p), chineseDesc: genChineseDesc(p),
          techNotes: genTechNotes(p),
          generations: [{ id: `gen-${Date.now()}`, projectId: state.currentProject?.id || 'new', outputMode: p.outputMode, prompt: genAIPrompt(p), imageUrl: '', parameters: p, createdAt: new Date().toISOString().slice(0, 10), versionName: `V${state.generations.length + 1} ${modeLabel[p.outputMode] || ''}` }, ...state.generations],
          currentGenerationIndex: 0,
        })
      }, 6000)
    },
    quickEdit: (action) => {
      set({ isGenerating: true, generationProgress: `正在执行: ${action}...` })
      setTimeout(() => {
        const p = { ...state.parameters }
        const modeLabel: Record<string,string> = {'flat-lay':'平铺图','hanger-shot':'挂杆图','model-look':'模特图','front-back':'正反面图','detail-view':'细节工艺图','collection-board':'系列看板'}
        set({
          isGenerating: false, generationProgress: '', parameters: p,
          designBrief: genBriefCN(p), techNotes: genTechNotes(p),
          generations: [{ id: `gen-${Date.now()}`, projectId: state.currentProject?.id || 'new', outputMode: p.outputMode, prompt: genAIPrompt(p), imageUrl: '', parameters: p, createdAt: new Date().toISOString().slice(0, 10), versionName: `${action} V${state.generations.length + 1}` }, ...state.generations],
          currentGenerationIndex: 0,
        })
      }, 3000)
    },
    regenerate: () => {
      set({ isGenerating: true, generationProgress: '重新生成中...' })
      setTimeout(() => {
        const p = state.parameters
        const modeLabel: Record<string,string> = {'flat-lay':'平铺图','hanger-shot':'挂杆图','model-look':'模特图','front-back':'正反面图','detail-view':'细节工艺图','collection-board':'系列看板'}
        set({
          isGenerating: false, generationProgress: '', designBrief: genBriefCN(p), techNotes: genTechNotes(p),
          generations: [{ id: `gen-${Date.now()}`, projectId: state.currentProject?.id || 'new', outputMode: p.outputMode, prompt: genAIPrompt(p), imageUrl: '', parameters: p, createdAt: new Date().toISOString().slice(0, 10), versionName: `V${state.generations.length + 1} 重新生成` }, ...state.generations],
          currentGenerationIndex: 0,
        })
      }, 3000)
    },
    saveProject: () => showToast('项目已保存'),
    createFromTemplate: (id) => {
      const tpl = mockTemplates.find(t => t.id === id)
      if (tpl) set({ parameters: { ...state.parameters, ...tpl.parameters } })
      showToast(`模板 "${tpl?.name}" 已加载`)
    },
    showToast,
    dismissToast: () => set({ toastVisible: false, toastMessage: '' }),
  }

  return React.createElement(StoreContext.Provider, { value: actions }, children)
}

export function useAppStore(): AppState {
  const ctx = React.useContext(StoreContext)
  if (!ctx) throw new Error('useAppStore必须在StoreProvider内部使用')
  return ctx
}

function genBriefCN(p: GarmentParameters): string {
  const catMap: Record<string,string> = {'t-shirt':'T恤','shirt':'衬衫','hoodie':'卫衣','jacket':'夹克','coat':'大衣','down-jacket':'羽绒服','shell-jacket':'冲锋衣','ski-suit':'滑雪服','knitwear':'针织衫','pants':'裤装','dress':'连衣裙','yoga-wear':'瑜伽服','sportswear':'运动服','uniform':'制服','kidswear':'童装'}
  const styleMap: Record<string,string> = {'minimal':'极简','outdoor-technical':'户外机能','sportswear':'运动风格','high-street':'高街','luxury-casual':'轻奢休闲','gorpcore':'Gorpcore','workwear':'工装','quiet-luxury':'静奢风'}
  const matMap: Record<string,string> = {'cotton':'棉','nylon':'尼龙','polyester':'涤纶','wool':'羊毛','knit':'针织','denim':'牛仔','leather':'皮革','waterproof':'防水面料','mesh':'网眼','fleece':'摇粒绒','down':'羽绒','stretch':'弹力面料','reflective':'反光'}
  const silMap: Record<string,string> = {'slim':'修身','regular':'常规','relaxed':'宽松','oversized':'超大廓形','cropped':'短款','longline':'长款','boxy':'箱型','a-line':'A字型','tailored':'合体'}
  const cat = catMap[p.category || ''] || '服装款式'
  const sil = silMap[p.silhouette || ''] || '标准'
  const style = styleMap[p.styleDirection || ''] || '现代'
  const mat = matMap[p.material || ''] || '精选面料'
  const detailLabels: Record<string,string> = {'zipper':'拉链','buttons':'纽扣','hood':'帽子','pockets':'口袋','drawstring':'抽绳','seam-lines':'分割线','color-blocking':'拼色','embroidery':'刺绣','print':'印花','logo-placement':'Logo位','ribbed-cuff':'罗纹袖口','taped-seams':'压胶缝','velcro':'魔术贴','metal-hardware':'金属五金','panel-construction':'多片拼接'}
  const dl = p.details.map(d => detailLabels[d] || d)
  return `**${cat}** | ${sil}廓形 | ${style}风格\n**面料：**${mat}\n**工艺细节：**${dl.length ? dl.join('、') : '简约无多余装饰'}\n**配色：**${p.colors.main} / ${p.colors.secondary} / ${p.colors.accent}`
}

function genAIPrompt(p: GarmentParameters): string {
  const cat = p.category || 'garment'
  const mode = p.outputMode.replace('-', ' ')
  const style = p.styleDirection || 'contemporary'
  const mat = p.material || 'premium fabric'
  return `Professional fashion ${mode}, ${cat}, ${style} style, ${mat}, ${p.silhouette || 'regular'} fit, ${p.colors.main} with ${p.colors.secondary} accents. Studio lighting, high-end editorial photography, 8K.`
}

function genChineseDesc(p: GarmentParameters): string {
  const catMap: Record<string,string> = {'jacket':'夹克','coat':'大衣','hoodie':'卫衣','knitwear':'针织衫','dress':'连衣裙','pants':'裤装','shirt':'衬衫','t-shirt':'T恤','skirt':'半裙','ski-suit':'滑雪服','yoga-wear':'瑜伽服','shell-jacket':'冲锋衣'}
  const matMap: Record<string,string> = {'cotton':'棉','nylon':'尼龙','wool':'羊毛','denim':'牛仔','leather':'皮革','waterproof':'防水面料','down':'羽绒','stretch':'弹力面料','fleece':'摇粒绒','reflective':'反光'}
  const silMap: Record<string,string> = {'slim':'修身','regular':'常规','relaxed':'宽松','oversized':'超大廓形','cropped':'短款','longline':'长款','boxy':'箱型','a-line':'A字型','tailored':'合体'}
  const styleMap: Record<string,string> = {'minimal':'极简','outdoor-technical':'户外机能','sportswear':'运动风格','high-street':'高街','luxury-casual':'轻奢休闲','gorpcore':'Gorpcore','workwear':'工装','quiet-luxury':'静奢风','academic':'学院风','urban-commuter':'城市通勤'}
  const detailLabels: Record<string,string> = {'zipper':'拉链','buttons':'纽扣','hood':'帽子','pockets':'口袋','drawstring':'抽绳','seam-lines':'分割线','color-blocking':'拼色','embroidery':'刺绣','print':'印花'}
  const cat = catMap[p.category || ''] || '服装'
  const dl = p.details.map(d => detailLabels[d] || d)
  return `**${cat}设计方案**\n\n廓形：${silMap[p.silhouette || ''] || '标准'}\n风格：${styleMap[p.styleDirection || ''] || '现代'}\n面料：${matMap[p.material || ''] || '精选面料'}\n主色：${p.colors.main}\n辅色：${p.colors.secondary}\n\n设计说明：本款式采用现代剪裁工艺，注重版型与穿着体验的平衡。${dl.length ? `细节包含${dl.join('、')}。` : ''}适合品牌成衣线开发。`
}

function genTechNotes(p: GarmentParameters): string {
  const matMap: Record<string,string> = {'nylon':'尼龙','polyester':'涤纶','wool':'羊毛','cotton':'棉','waterproof':'防水面料','down':'羽绒','stretch':'弹力面料','fleece':'摇粒绒','leather':'皮革','denim':'牛仔'}
  const mat = matMap[p.material || ''] || '面料'
  return `**工艺参考说明**\n\n面料建议：推荐使用高品质${mat}，手感舒适且具有良好挺括度。\n结构细节：建议采用包边缝工艺确保耐用性，YKK品牌拉链。\n辅料说明：五金件选用哑光金属材质，与整体色调协调。\n生产备注：建议最小起订量300件，生产周期6-8周。`
}
