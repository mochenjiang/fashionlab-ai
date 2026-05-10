export type OutputMode = 'flat-lay' | 'hanger-shot' | 'model-look' | 'front-back' | 'detail-view' | 'collection-board' | 'ecommerce-white'
export type Scenario = 'from-scratch' | 'reference-based' | 'flat-lay-gen' | 'hanger-shot-gen' | 'model-look-gen' | 'detail-view-gen' | 'front-back-gen' | 'collection-gen'
export type GarmentCategory = 't-shirt' | 'shirt' | 'hoodie' | 'jacket' | 'coat' | 'down-jacket' | 'shell-jacket' | 'sunscreen-jacket' | 'ski-suit' | 'knitwear' | 'pants' | 'shorts' | 'skirt' | 'dress' | 'yoga-wear' | 'sportswear' | 'uniform' | 'kidswear'
export type Silhouette = 'slim' | 'regular' | 'relaxed' | 'oversized' | 'cropped' | 'longline' | 'boxy' | 'a-line' | 'tailored'
export type StyleDirection = 'minimal' | 'outdoor-technical' | 'sportswear' | 'high-street' | 'luxury-casual' | 'gorpcore' | 'workwear' | 'y2k' | 'futuristic' | 'quiet-luxury' | 'academic' | 'urban-commuter'
export type Material = 'cotton' | 'nylon' | 'polyester' | 'wool' | 'knit' | 'denim' | 'leather' | 'waterproof' | 'mesh' | 'fleece' | 'down' | 'stretch' | 'reflective'
export type GarmentDetail = 'zipper' | 'buttons' | 'hood' | 'pockets' | 'drawstring' | 'seam-lines' | 'color-blocking' | 'embroidery' | 'print' | 'logo-placement' | 'ribbed-cuff' | 'taped-seams' | 'velcro' | 'metal-hardware' | 'panel-construction'
export type ImageRatio = '1:1' | '3:4' | '4:5' | '16:9'
export type Quality = 'draft' | 'standard' | 'high'
export type Background = 'white' | 'studio' | 'showroom' | 'outdoor' | 'transparent'

export interface User { id: string; name: string; email: string; avatar: string; credits: number; plan: 'free' | 'studio' | 'pro' | 'enterprise' }
export interface Project { id: string; name: string; category: string; style: string; coverImage: string; createdAt: string; updatedAt: string; outputs: Generation[]; references: ReferenceImage[]; designNotes: string; status: 'draft' | 'in-progress' | 'completed' }
export interface Generation { id: string; projectId: string; outputMode: OutputMode; prompt: string; imageUrl: string; parameters: GarmentParameters; createdAt: string; versionName: string }
export interface ReferenceImage { id: string; url: string; type: 'flat-lay' | 'hanger' | 'model' | 'sketch' | 'fabric' | 'logo'; analysis: ReferenceAnalysis | null }
export interface ReferenceAnalysis { category: string; silhouette: string; fabric: string; mainColor: string; details: string[]; styleKeywords: string[] }
export interface GarmentParameters { scenario: Scenario; category: GarmentCategory | null; outputMode: OutputMode; silhouette: Silhouette | null; styleDirection: StyleDirection | null; material: Material | null; details: GarmentDetail[]; colors: { main: string; secondary: string; accent: string; zipper: string; logo: string; hardware: string }; generationSettings: { ratio: ImageRatio; variations: 1 | 2 | 4; quality: Quality; background: Background } }
export interface TemplateItem { id: string; name: string; imageType: string; category: string; coverImage: string; parameters: Partial<GarmentParameters> }

export const OUTPUT_MODE_LABELS: Record<OutputMode, string> = {
  'flat-lay': '平铺图', 'hanger-shot': '挂杆图', 'model-look': '模特图', 'front-back': '正反面图', 'detail-view': '细节工艺图', 'collection-board': '系列看板', 'ecommerce-white': '电商白底图',
}
export const CATEGORY_LABELS: Record<GarmentCategory, string> = {
  't-shirt': 'T恤', 'shirt': '衬衫', 'hoodie': '卫衣', 'jacket': '夹克', 'coat': '大衣', 'down-jacket': '羽绒服', 'shell-jacket': '冲锋衣', 'sunscreen-jacket': '防晒衣', 'ski-suit': '滑雪服', 'knitwear': '针织衫', 'pants': '裤装', 'shorts': '短裤', 'skirt': '半裙', 'dress': '连衣裙', 'yoga-wear': '瑜伽服', 'sportswear': '运动服', 'uniform': '制服', 'kidswear': '童装',
}
export const SILHOUETTE_LABELS: Record<Silhouette, string> = { 'slim': '修身', 'regular': '常规', 'relaxed': '宽松', 'oversized': '超大廓形', 'cropped': '短款', 'longline': '长款', 'boxy': '箱型', 'a-line': 'A字型', 'tailored': '合体剪裁' }
export const STYLE_LABELS: Record<StyleDirection, string> = { 'minimal': '极简', 'outdoor-technical': '户外机能', 'sportswear': '运动风格', 'high-street': '高街', 'luxury-casual': '轻奢休闲', 'gorpcore': 'Gorpcore户外', 'workwear': '工装', 'y2k': 'Y2K千禧', 'futuristic': '未来感', 'quiet-luxury': '静奢风', 'academic': '学院风', 'urban-commuter': '城市通勤' }
export const MATERIAL_LABELS: Record<Material, string> = { 'cotton': '棉', 'nylon': '尼龙', 'polyester': '涤纶', 'wool': '羊毛', 'knit': '针织', 'denim': '牛仔', 'leather': '皮革', 'waterproof': '防水面料', 'mesh': '网眼', 'fleece': '摇粒绒', 'down': '羽绒', 'stretch': '弹力面料', 'reflective': '反光材料' }
export const DETAIL_LABELS: Record<GarmentDetail, string> = { 'zipper': '拉链', 'buttons': '纽扣', 'hood': '帽子', 'pockets': '口袋', 'drawstring': '抽绳', 'seam-lines': '分割线', 'color-blocking': '拼色', 'embroidery': '刺绣', 'print': '印花', 'logo-placement': 'Logo位', 'ribbed-cuff': '罗纹袖口', 'taped-seams': '压胶缝', 'velcro': '魔术贴', 'metal-hardware': '金属五金', 'panel-construction': '多片拼接' }
