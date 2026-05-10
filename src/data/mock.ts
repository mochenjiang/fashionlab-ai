import type { User, Project, Generation, GarmentParameters, TemplateItem, ReferenceImage } from '../types'

export const mockUser: User = {
  id: 'user-001',
  name: '陈敏',
  email: 'min.chen@fashionlab.ai',
  avatar: '',
  credits: 1280,
  plan: 'pro',
}

export const defaultParameters: GarmentParameters = {
  scenario: 'from-scratch',
  category: null,
  outputMode: 'flat-lay',
  silhouette: null,
  styleDirection: null,
  material: null,
  details: [],
  colors: {
    main: '#2a231d',
    secondary: '#c7bdb0',
    accent: '#736251',
    zipper: '#4d4237',
    logo: '#9e8b78',
    hardware: '#5e5043',
  },
  generationSettings: {
    ratio: '4:5',
    variations: 2,
    quality: 'standard',
    background: 'studio',
  },
}

export const mockReferences: ReferenceImage[] = [
  { id: 'ref-1', url: '', type: 'flat-lay', analysis: { category: '夹克', silhouette: '宽松', fabric: '尼龙', mainColor: '炭灰色', details: ['拉链', '口袋', '帽子'], styleKeywords: ['机能', '户外', '极简'] } },
  { id: 'ref-2', url: '', type: 'fabric', analysis: null },
]

export const mockProjects: Project[] = [
  {
    id: 'proj-001', name: 'AW26 城市机能冲锋衣', category: '冲锋衣', style: '户外机能',
    coverImage: '', createdAt: '2026-04-28', updatedAt: '2026-05-09',
    status: 'in-progress', outputs: [], references: mockReferences,
    designNotes: '防水透气三层复合面料冲锋衣，压胶工艺，极简品牌视觉，适合城市通勤与轻户外场景。',
  },
  {
    id: 'proj-002', name: '奢华羊绒针织系列', category: '针织衫', style: '静奢风',
    coverImage: '', createdAt: '2026-04-20', updatedAt: '2026-05-07',
    status: 'draft', outputs: [], references: [],
    designNotes: '重磅羊绒针织系列，柔和中性色调，注重质感与廓形的平衡。',
  },
  {
    id: 'proj-003', name: '专业滑雪服 2026', category: '滑雪服', style: '运动风格',
    coverImage: '', createdAt: '2026-04-15', updatedAt: '2026-05-05',
    status: 'completed', outputs: [], references: [],
    designNotes: '专业级滑雪服，立体剪裁，热力内层，多口袋收纳系统。',
  },
  {
    id: 'proj-004', name: '瑜伽工作室套装', category: '瑜伽服', style: '极简',
    coverImage: '', createdAt: '2026-04-10', updatedAt: '2026-05-08',
    status: 'in-progress', outputs: [], references: [],
    designNotes: '无缝针织瑜伽套装，吸湿排汗弹力面料，柔和莫兰迪色系。',
  },
  {
    id: 'proj-005', name: 'Gorpcore 卫衣系统', category: '卫衣', style: 'Gorpcore户外',
    coverImage: '', createdAt: '2026-04-05', updatedAt: '2026-05-06',
    status: 'draft', outputs: [], references: [],
    designNotes: '模块化叠穿卫衣系统，可拆卸组件，多场景适配。',
  },
]

export const mockTemplates: TemplateItem[] = [
  { id: 'tpl-1', name: '户外冲锋衣', imageType: '平铺图', category: '夹克', coverImage: '', parameters: { category: 'shell-jacket', styleDirection: 'outdoor-technical', outputMode: 'flat-lay' } },
  { id: 'tpl-2', name: '卫衣三色延展', imageType: '系列看板', category: '卫衣', coverImage: '', parameters: { category: 'hoodie', styleDirection: 'high-street', outputMode: 'collection-board' } },
  { id: 'tpl-3', name: '针织挂杆图', imageType: '挂杆图', category: '针织衫', coverImage: '', parameters: { category: 'knitwear', styleDirection: 'quiet-luxury', outputMode: 'hanger-shot' } },
  { id: 'tpl-4', name: '瑜伽套装模特图', imageType: '模特图', category: '瑜伽服', coverImage: '', parameters: { category: 'yoga-wear', styleDirection: 'minimal', outputMode: 'model-look' } },
  { id: 'tpl-5', name: '滑雪服工艺细节', imageType: '细节工艺图', category: '滑雪服', coverImage: '', parameters: { category: 'ski-suit', styleDirection: 'sportswear', outputMode: 'detail-view' } },
  { id: 'tpl-6', name: '连衣裙 Lookbook', imageType: '系列看板', category: '连衣裙', coverImage: '', parameters: { category: 'dress', styleDirection: 'luxury-casual', outputMode: 'collection-board' } },
  { id: 'tpl-7', name: 'T恤图案设计', imageType: '平铺图', category: 'T恤', coverImage: '', parameters: { category: 't-shirt', styleDirection: 'high-street', outputMode: 'flat-lay' } },
  { id: 'tpl-8', name: '工装夹克正反面', imageType: '正反面图', category: '夹克', coverImage: '', parameters: { category: 'jacket', styleDirection: 'workwear', outputMode: 'front-back' } },
  { id: 'tpl-9', name: '童装系列', imageType: '系列看板', category: '童装', coverImage: '', parameters: { category: 'kidswear', styleDirection: 'minimal', outputMode: 'collection-board' } },
  { id: 'tpl-10', name: '奢华大衣 Campaign', imageType: '模特图', category: '大衣', coverImage: '', parameters: { category: 'coat', styleDirection: 'quiet-luxury', outputMode: 'model-look' } },
]

export const mockGenerations: Generation[] = [
  { id: 'gen-001', projectId: 'proj-001', outputMode: 'flat-lay', prompt: 'Technical shell jacket flat lay...', imageUrl: '', parameters: defaultParameters, createdAt: '2026-05-09', versionName: 'V1 初始概念' },
  { id: 'gen-002', projectId: 'proj-001', outputMode: 'flat-lay', prompt: 'Updated color variant...', imageUrl: '', parameters: defaultParameters, createdAt: '2026-05-09', versionName: 'V2 颜色调整' },
  { id: 'gen-003', projectId: 'proj-001', outputMode: 'hanger-shot', prompt: 'Hanger shot, studio lighting...', imageUrl: '', parameters: defaultParameters, createdAt: '2026-05-09', versionName: 'V3 挂杆图' },
  { id: 'gen-004', projectId: 'proj-001', outputMode: 'detail-view', prompt: 'Detail close-up...', imageUrl: '', parameters: defaultParameters, createdAt: '2026-05-09', versionName: 'V4 细节图' },
]
