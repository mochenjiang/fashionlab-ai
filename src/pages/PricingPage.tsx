import { Link } from 'react-router-dom'
import { Check, Sparkles } from 'lucide-react'

const plans = [
  {
    name: 'Free',
    price: '$0',
    period: '永久',
    credits: '20 积分',
    features: [
      '基础图片生成',
      '水印预览',
      '有限项目历史',
      '标准分辨率',
      '社区模板',
    ],
    cta: '开始使用',
    featured: false,
  },
  {
    name: 'Studio',
    price: '$19',
    period: '/月',
    credits: '500 积分',
    features: [
      '高清质量生成',
      '上传参考图片',
      '无限保存项目',
      '导出PNG/JPG/PDF',
      '全部专业模板',
      '设计摘要生成',
      '中文说明支持',
    ],
    cta: '开通Studio',
    featured: true,
  },
  {
    name: 'Pro',
    price: '$49',
    period: '/月',
    credits: '1,500 积分',
    features: [
      'Everything in Studio',
      '批量生成',
      '系列生成',
      '高级提示词编辑',
      '品牌风格库',
      '优先队列',
      '4K高清导出',
      '三色延展生成',
    ],
    cta: '开通Pro',
    featured: false,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    credits: '无限',
    features: [
      'Everything in Pro',
      '团队工作台',
      '私有品牌库',
      '定制工作流',
      'API接入',
      '专属支持',
      '定制模型训练',
      'SLA保障',
    ],
    cta: '联系销售',
    featured: false,
  },
]

export default function PricingPage() {
  return (
    <div className="py-20 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h1 className="font-editorial text-3xl font-semibold text-brand-900 mb-4">简洁透明的定价</h1>
        <p className="text-brand-500 max-w-lg mx-auto">
          选择适合你设计工作流的套餐。随着需求增长可随时升级。
        </p>
      </div>

      <div className="grid grid-cols-4 gap-6">
        {plans.map((plan, i) => (
          <div
            key={i}
            className={`rounded-2xl p-6 border transition-all ${
              plan.featured
                ? 'bg-brand-900 text-white border-brand-800 ring-2 ring-brand-500 ring-offset-2'
                : 'bg-white border-brand-100 hover:shadow-lg'
            }`}
          >
            {plan.featured && (
              <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium mb-4 bg-brand-700 text-brand-100`}>
                <Sparkles className="w-3 h-3" /> 最受欢迎
              </div>
            )}
            <h3 className={`text-lg font-semibold mb-1 ${plan.featured ? 'text-white' : 'text-brand-900'}`}>{plan.name}</h3>
            <div className="flex items-baseline gap-1 mb-1">
              <span className={`text-3xl font-bold font-editorial ${plan.featured ? 'text-white' : 'text-brand-900'}`}>{plan.price}</span>
              <span className={`text-sm ${plan.featured ? 'text-brand-300' : 'text-brand-400'}`}>{plan.period}</span>
            </div>
            <p className={`text-xs mb-6 ${plan.featured ? 'text-brand-300' : 'text-brand-400'}`}>{plan.credits}</p>

            <ul className="space-y-3 mb-8">
              {plan.features.map((feat, j) => (
                <li key={j} className="flex items-center gap-2.5">
                  <div className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${plan.featured ? 'bg-brand-700' : 'bg-brand-50'}`}>
                    <Check className={`w-2.5 h-2.5 ${plan.featured ? 'text-brand-300' : 'text-brand-500'}`} />
                  </div>
                  <span className={`text-sm ${plan.featured ? 'text-brand-100' : 'text-brand-600'}`}>{feat}</span>
                </li>
              ))}
            </ul>

            <Link
              to={plan.name === 'Free' ? '/workspace' : '/workspace'}
              className={`block w-full text-center py-2.5 rounded-xl text-sm font-medium transition-colors ${
                plan.featured
                  ? 'bg-white text-brand-900 hover:bg-brand-50'
                  : 'border border-brand-200 text-brand-700 hover:bg-brand-50'
              }`}
            >
              {plan.cta}
            </Link>
          </div>
        ))}
      </div>

      <div className="mt-16 text-center">
        <p className="text-xs text-brand-400">
          所有套餐均包含创意工作台使用权。需要定制套餐？ <a href="#" className="text-brand-600 hover:text-brand-900 underline">联系我们的团队</a>。
        </p>
      </div>
    </div>
  )
}
