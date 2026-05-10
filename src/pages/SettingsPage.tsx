import { useState } from 'react'
import { useAppStore } from '../store/useStore'
import { User, Palette, Settings, CreditCard, Download, Key, Save } from 'lucide-react'

export default function SettingsPage() {
  const { user, showToast } = useAppStore()
  const [activeTab, setActiveTab] = useState<'profile' | 'brand' | 'output' | 'billing' | 'export' | 'api'>('profile')

  const tabs = [
    { id: 'profile', label: '个人信息', icon: User },
    { id: 'brand', label: '品牌偏好', icon: Palette },
    { id: 'output', label: '默认出图设置', icon: Settings },
    { id: 'billing', label: '积分与账单', icon: CreditCard },
    { id: 'export', label: '导出设置', icon: Download },
    { id: 'api', label: 'API密钥', icon: Key },
  ] as const

  return (
    <div className="p-8 max-w-4xl">
      <h1 className="font-editorial text-2xl font-semibold text-brand-900 mb-8">设置</h1>

      <div className="flex gap-8">
        <div className="w-48 shrink-0 space-y-1">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2.5 w-full px-3 py-2 rounded-lg text-sm transition-colors ${
                activeTab === tab.id ? 'bg-brand-100 text-brand-900 font-medium' : 'text-brand-500 hover:bg-brand-50'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex-1">
          {activeTab === 'profile' && (
            <div className="bg-white rounded-xl border border-brand-100 p-6">
              <h2 className="text-sm font-semibold text-brand-900 mb-6">个人信息</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs text-brand-500 mb-1.5">姓名</label>
                  <input type="text" defaultValue={user?.name} className="w-full text-sm rounded-lg border border-brand-200 px-3 py-2 bg-white text-brand-900 focus:outline-none focus:ring-2 focus:ring-brand-400" />
                </div>
                <div>
                  <label className="block text-xs text-brand-500 mb-1.5">邮箱</label>
                  <input type="email" defaultValue={user?.email} className="w-full text-sm rounded-lg border border-brand-200 px-3 py-2 bg-white text-brand-900 focus:outline-none focus:ring-2 focus:ring-brand-400" />
                </div>
                <div>
                  <label className="block text-xs text-brand-500 mb-1.5">工作室/品牌名称</label>
                  <input type="text" defaultValue="CHEN Studio" className="w-full text-sm rounded-lg border border-brand-200 px-3 py-2 bg-white text-brand-900 focus:outline-none focus:ring-2 focus:ring-brand-400" />
                </div>
                <button onClick={() => showToast('个人信息已保存')} className="flex items-center gap-1.5 px-4 py-2 bg-brand-900 text-white rounded-lg text-sm font-medium hover:bg-brand-800 transition-colors">
                  <Save className="w-3.5 h-3.5" /> 保存个人信息
                </button>
              </div>
            </div>
          )}

          {activeTab === 'brand' && (
            <div className="bg-white rounded-xl border border-brand-100 p-6">
              <h2 className="text-sm font-semibold text-brand-900 mb-6">品牌偏好</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs text-brand-500 mb-1.5">默认风格方向</label>
                  <select className="w-full text-sm rounded-lg border border-brand-200 px-3 py-2 bg-white text-brand-900 focus:outline-none focus:ring-2 focus:ring-brand-400">
                    <option>极简</option>
                    <option>户外机能</option>
                    <option>静奢风</option>
                    <option>运动风格</option>
                    <option>高街</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-brand-500 mb-1.5">默认色彩方案</label>
                  <div className="flex items-center gap-2">
                    <input type="color" defaultValue="#2a231d" className="w-8 h-8 rounded cursor-pointer border-0" />
                    <input type="color" defaultValue="#c7bdb0" className="w-8 h-8 rounded cursor-pointer border-0" />
                    <input type="color" defaultValue="#736251" className="w-8 h-8 rounded cursor-pointer border-0" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-brand-500 mb-1.5">默认出图模式</label>
                  <select className="w-full text-sm rounded-lg border border-brand-200 px-3 py-2 bg-white text-brand-900 focus:outline-none focus:ring-2 focus:ring-brand-400">
                    <option>平铺图</option>
                    <option>挂杆图</option>
                    <option>模特图</option>
                    <option>系列看板</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-brand-500 mb-1.5">品牌Logo</label>
                  <div className="border-2 border-dashed border-brand-200 rounded-xl p-6 text-center hover:border-brand-300 cursor-pointer">
                    <Palette className="w-5 h-5 text-brand-300 mx-auto mb-1" />
                    <p className="text-xs text-brand-400">上传品牌Logo</p>
                  </div>
                </div>
                <button onClick={() => showToast('品牌偏好已保存')} className="flex items-center gap-1.5 px-4 py-2 bg-brand-900 text-white rounded-lg text-sm font-medium hover:bg-brand-800 transition-colors">
                  <Save className="w-3.5 h-3.5" /> 保存偏好
                </button>
              </div>
            </div>
          )}

          {activeTab === 'output' && (
            <div className="bg-white rounded-xl border border-brand-100 p-6">
              <h2 className="text-sm font-semibold text-brand-900 mb-6">默认出图设置</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs text-brand-500 mb-1.5">默认图片比例</label>
                  <select className="w-full text-sm rounded-lg border border-brand-200 px-3 py-2 bg-white text-brand-900 focus:outline-none focus:ring-2 focus:ring-brand-400">
                    <option>4:5</option>
                    <option>1:1</option>
                    <option>3:4</option>
                    <option>16:9</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-brand-500 mb-1.5">默认生成质量</label>
                  <select className="w-full text-sm rounded-lg border border-brand-200 px-3 py-2 bg-white text-brand-900 focus:outline-none focus:ring-2 focus:ring-brand-400">
                    <option>标准</option>
                    <option>草稿</option>
                    <option>高清</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-brand-500 mb-1.5">默认背景</label>
                  <select className="w-full text-sm rounded-lg border border-brand-200 px-3 py-2 bg-white text-brand-900 focus:outline-none focus:ring-2 focus:ring-brand-400">
                    <option>影棚</option>
                    <option>白色</option>
                    <option>展厅</option>
                    <option>户外</option>
                  </select>
                </div>
                <button onClick={() => showToast('出图设置已保存')} className="flex items-center gap-1.5 px-4 py-2 bg-brand-900 text-white rounded-lg text-sm font-medium hover:bg-brand-800 transition-colors">
                  <Save className="w-3.5 h-3.5" /> 保存设置
                </button>
              </div>
            </div>
          )}

          {activeTab === 'billing' && (
            <div className="bg-white rounded-xl border border-brand-100 p-6">
              <h2 className="text-sm font-semibold text-brand-900 mb-6">积分与账单</h2>
              <div className="bg-brand-50 rounded-xl p-6 mb-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-brand-400">当前套餐</p>
                    <p className="text-lg font-semibold text-brand-900">{user?.plan.toUpperCase()}</p>
                  </div>
                  <div>
                    <p className="text-xs text-brand-400">剩余积分</p>
                    <p className="text-lg font-semibold text-brand-900">{user?.credits.toLocaleString()}</p>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3 mb-6">
                {[
                  { name: 'Studio', price: '$19/mo', credits: '500 积分' },
                  { name: 'Pro', price: '$49/mo', credits: '1,500 积分' },
                  { name: 'Enterprise', price: 'Custom', credits: '无限' },
                ].map(plan => (
                  <button key={plan.name} className="border border-brand-200 rounded-xl p-4 text-center hover:border-brand-400 hover:bg-brand-50 transition-all">
                    <p className="text-sm font-semibold text-brand-900">{plan.name}</p>
                    <p className="text-xs text-brand-500 mt-1">{plan.price}</p>
                    <p className="text-[10px] text-brand-400">{plan.credits}</p>
                  </button>
                ))}
              </div>
              <button onClick={() => showToast('账单管理即将上线')} className="flex items-center gap-1.5 px-4 py-2 bg-brand-900 text-white rounded-lg text-sm font-medium hover:bg-brand-800 transition-colors">
                <CreditCard className="w-3.5 h-3.5" /> 管理账单
              </button>
            </div>
          )}

          {activeTab === 'export' && (
            <div className="bg-white rounded-xl border border-brand-100 p-6">
              <h2 className="text-sm font-semibold text-brand-900 mb-6">导出设置</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs text-brand-500 mb-1.5">默认导出格式</label>
                  <select className="w-full text-sm rounded-lg border border-brand-200 px-3 py-2 bg-white text-brand-900 focus:outline-none focus:ring-2 focus:ring-brand-400">
                    <option>PNG</option>
                    <option>JPG</option>
                    <option>PDF</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-brand-500 mb-1.5">包含水印（免费套餐）</label>
                  <div className="flex items-center gap-2">
                    <input type="checkbox" defaultChecked className="rounded border-brand-200 text-brand-900 focus:ring-brand-400" />
                    <span className="text-sm text-brand-600">是，添加品牌水印</span>
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-brand-500 mb-1.5">导出时包含设计简报</label>
                  <div className="flex items-center gap-2">
                    <input type="checkbox" defaultChecked className="rounded border-brand-200 text-brand-900 focus:ring-brand-400" />
                    <span className="text-sm text-brand-600">是，包含设计文档</span>
                  </div>
                </div>
                <button onClick={() => showToast('导出设置已保存')} className="flex items-center gap-1.5 px-4 py-2 bg-brand-900 text-white rounded-lg text-sm font-medium hover:bg-brand-800 transition-colors">
                  <Save className="w-3.5 h-3.5" /> 保存设置
                </button>
              </div>
            </div>
          )}

          {activeTab === 'api' && (
            <div className="bg-white rounded-xl border border-brand-100 p-6">
              <h2 className="text-sm font-semibold text-brand-900 mb-2">API接入</h2>
              <p className="text-xs text-brand-400 mb-6">API接入适用于Pro和Enterprise套餐。</p>
              <div>
                <label className="block text-xs text-brand-500 mb-1.5">API密钥</label>
                <div className="flex items-center gap-2">
                  <input type="text" defaultValue="flab_live_••••••••••••••••" disabled className="flex-1 text-sm rounded-lg border border-brand-200 px-3 py-2 bg-brand-50 text-brand-400" />
                  <button disabled className="px-3 py-2 border border-brand-200 rounded-lg text-sm text-brand-400 cursor-not-allowed">复制</button>
                </div>
                <p className="text-[10px] text-brand-300 mt-2">仅限Pro和Enterprise套餐使用。</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
