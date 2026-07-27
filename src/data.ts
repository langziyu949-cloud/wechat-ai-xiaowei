import {
  BellRing,
  BookOpen,
  BrainCircuit,
  CalendarClock,
  CircleUserRound,
  FileSearch,
  Images,
  MapPinned,
  MessageCircleMore,
  Music2,
  PanelsTopLeft,
  PhoneCall,
  Search,
  Send,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  SquareMousePointer,
  WandSparkles,
  Workflow,
} from 'lucide-react'
import type { DemoResponse, FaqItem, FeatureCard } from './types'

export const navItems = [
  { label: '认识小微', href: '#about' },
  { label: '核心能力', href: '#abilities' },
  { label: '如何工作', href: '#workflow' },
  { label: '安全边界', href: '#boundaries' },
  { label: '内测进展', href: '#status' },
  { label: '常见问题', href: '#faq' },
]

export const features: FeatureCard[] = [
  {
    title: '自然对话',
    description: '用文字或语音说出需求，不必先找到对应菜单或记住操作路径。',
    example: '“周五下午提醒我交材料”',
    icon: MessageCircleMore,
    status: 'confirmed',
  },
  {
    title: '微信原生操作',
    description: '内测可协助调整部分设置、准备消息、发起通话等，关键动作通常需要确认。',
    example: '“给小王发消息说我晚到十分钟”',
    icon: SquareMousePointer,
    status: 'confirmed',
  },
  {
    title: '内容理解',
    description: '可分析图片、文件和用户主动提供的内容，也能总结公众号或视频号信息。',
    example: '“把这份文件整理成三条结论”',
    icon: FileSearch,
    status: 'testing',
  },
  {
    title: '搜索与推荐',
    description: '围绕微信生态和公开网络搜索资料、内容与服务，并在部分结果中提供信源。',
    example: '“找三篇讲城市更新的好文章”',
    icon: Search,
    status: 'testing',
  },
  {
    title: '调用小程序',
    description: '理解用户意图后，调起接入微信 AI 生态的小程序继续完成服务流程。',
    example: '“帮我找附近可以预约的体检”',
    icon: PanelsTopLeft,
    status: 'confirmed',
  },
  {
    title: '轻量创作',
    description: '支持生成图片等内容；测试中还出现了用一句话生成个人小工具的能力。',
    example: '“做一个旅行物品清单小工具”',
    icon: WandSparkles,
    status: 'testing',
  },
]

export const scenarios = [
  {
    category: '沟通',
    prompt: '给小林发消息，说会议改到三点',
    result: '整理消息并展示确认卡片',
    icon: Send,
  },
  {
    category: '阅读',
    prompt: '帮我看懂这份 20 页的材料',
    result: '提取重点、结论与待办',
    icon: BookOpen,
  },
  {
    category: '出行',
    prompt: '规划周末杭州一日游',
    result: '多轮确认偏好并调用服务',
    icon: MapPinned,
  },
  {
    category: '生活',
    prompt: '明早十点提醒我预约挂号',
    result: '设置提醒或继续调起小程序',
    icon: CalendarClock,
  },
  {
    category: '内容',
    prompt: '推荐一份适合通勤的歌单',
    result: '生成建议并连接听一听等内容',
    icon: Music2,
  },
]

export const workflowSteps = [
  {
    number: '01',
    title: '你说出需求',
    description: '文字、语音，或从消息、文章等具体内容发起“问小微”。',
    icon: MessageCircleMore,
  },
  {
    number: '02',
    title: '小微理解意图',
    description: '识别你真正想做的事，并在信息不足时继续追问。',
    icon: BrainCircuit,
  },
  {
    number: '03',
    title: '选择微信能力',
    description: '使用原生功能、搜索内容，或匹配已经接入的小程序。',
    icon: Workflow,
  },
  {
    number: '04',
    title: '呈现下一步',
    description: '生成答案、操作卡片或服务页面，让你确认后继续。',
    icon: SquareMousePointer,
  },
  {
    number: '05',
    title: '由你最终确认',
    description: '发送、通话、下单与支付等敏感环节保留人工控制。',
    icon: ShieldCheck,
  },
]

export const statusColumns = [
  {
    label: '已经确认',
    tone: 'green',
    title: '原生 AI 助手正在内测',
    items: [
      '微信主界面出现“小微”入口',
      '支持文字与语音对话',
      '能操作部分原生功能',
      '能调起小程序完成服务',
    ],
  },
  {
    label: '内测可见',
    tone: 'blue',
    title: '能力仍在快速变化',
    items: [
      '文件、图片与内容分析',
      '提醒、推荐与图片生成',
      '一句话生成个人小工具',
      '不同账号能力可能不一致',
    ],
  },
  {
    label: '尚待官宣',
    tone: 'gray',
    title: '这些还不能下结论',
    items: [
      '全量开放的具体日期',
      '最终支持的设备与版本',
      '稳定的能力与权限清单',
      '商业化方式与长期定价',
    ],
  },
]

export const boundaryRows = [
  {
    title: '可以协助，但不替你做决定',
    description: '在发送消息、拨打电话等操作前，当前测试通常会展示确认卡片。',
    tag: '需要确认',
    tone: 'green',
    icon: PhoneCall,
  },
  {
    title: '可以调用服务，但支付仍由你完成',
    description: '内测体验显示，小微可推进到订单页面，付款与密码输入仍需人工操作。',
    tag: '不自动付款',
    tone: 'amber',
    icon: ShoppingBag,
  },
  {
    title: '可以理解上下文，但不等于读取全部聊天',
    description: '当前实测对聊天内容读取有明显范围限制，不能理解为任意访问历史消息。',
    tag: '有限上下文',
    tone: 'blue',
    icon: CircleUserRound,
  },
  {
    title: '可以生成内容，但结果仍需核验',
    description: 'AI 可能误解需求或产生错误信息，涉及医疗、金融等事项应回到权威来源。',
    tag: 'AI 可能出错',
    tone: 'gray',
    icon: Images,
  },
]

export const timeline = [
  {
    date: '2026.06.08',
    title: '微信 AI 生态面向小程序开发者启动内测',
    description: '微信开发者公开自动模式与开发模式，让微信 AI 可以调用、访问和操作接入的小程序。',
  },
  {
    date: '2026.06.20–21',
    title: '原生 AI 助手“小微”扩大灰度',
    description: '腾讯客服确认小微正在小范围内测，支持文字、语音、原生操作和小程序服务。',
  },
  {
    date: '2026.06 下旬',
    title: '首批媒体实测揭示能力与边界',
    description: '文件理解、复杂行程与内容推荐表现亮眼，同时发送、支付和上下文读取仍保持克制。',
  },
  {
    date: '现在',
    title: '等待后续版本更新',
    description: '测试资格以实际页面为准，尚无面向全部用户的正式开放日期。',
  },
]

export const faqs: FaqItem[] = [
  {
    question: '微信“小微”到底是什么？',
    answer:
      '腾讯客服的公开答复将它称为“微信团队正在小范围内测的原生 AI 助手”。它不是一个独立 App，而是运行在微信里的对话式智能助手，重点是理解需求、操作部分微信功能并调用小程序服务。',
  },
  {
    question: '现在可以在哪里打开小微？',
    answer:
      '获得测试资格的账号可能在微信主界面左上角看到“小微”标志；部分测试还在对话框菜单、长按消息或内容页面提供入口。灰度资格无法从普通公开页面主动申请，具体以你的微信界面为准。',
  },
  {
    question: '什么时候会向所有用户开放？',
    answer:
      '截至 2026 年 7 月 23 日，微信尚未公布全量开放日期。任何具体季度或版本号都只能视为外部预测，不能写成官方承诺。',
  },
  {
    question: '小微能读取我的全部聊天记录吗？',
    answer:
      '不能根据现有公开信息这样理解。媒体实测显示，当前版本对聊天内容的获取方式和范围都有明显限制。小微设置中提供“记忆与隐私”等管理入口，但最终数据范围应以正式隐私说明和实际授权页面为准。',
  },
  {
    question: '它能自动发消息、发朋友圈或付款吗？',
    answer:
      '当前测试中的发送消息、拨打电话等动作通常需要用户确认；媒体实测显示朋友圈发布和付款不能由小微直接完成。不同灰度版本可能存在差异，涉及资金与对外发布时应始终由用户最后确认。',
  },
  {
    question: '“一句话生成小程序”已经能用了吗？',
    answer:
      '部分内测账号已展示这项能力，可通过多轮对话修改轻量小工具。但测试报告显示，当前生成结果主要供创建者个人使用，暂不代表能够公开发布或分享。',
  },
  {
    question: '小微和腾讯元宝有什么不同？',
    answer:
      '从产品形态看，小微是微信内部的原生 AI 层，优势在于微信功能、内容和小程序生态；元宝则是独立的通用 AI 助手。这个区别属于基于当前公开形态的概括，后续产品边界仍可能调整。',
  },
  {
    question: '开发者必须让小程序接入微信 AI 吗？',
    answer:
      '不是。微信开发者公开信息强调是否接入由开发者自主决定，自动模式与开发模式也可以按业务需要选择，未接入不会影响原有小程序服务。',
  },
]

export const sources = [
  {
    title: '澎湃新闻｜腾讯客服介绍微信小微',
    meta: '小范围内测、文字语音、原生操作与小程序服务',
    href: 'https://www.thepaper.cn/newsDetail_forward_33422983',
  },
  {
    title: 'IT之家｜腾讯客服公开答复',
    meta: '测试资格、入口、记忆与隐私设置',
    href: 'https://www.ithome.com/0/966/534.htm',
  },
  {
    title: 'IT之家｜开发者接入微信 AI 生态',
    meta: '自动模式、开发模式与小程序调用',
    href: 'https://www.ithome.com/0/961/480.htm',
  },
  {
    title: '36氪｜首批内测产品观察',
    meta: '真实能力、确认流程与当前限制',
    href: 'https://www.36kr.com/p/3865425714795525',
  },
]

const demoResponses: Record<string, DemoResponse> = {
  trip: {
    label: '规划与服务',
    title: '我可以先帮你整理杭州一日行程',
    summary: '为了更符合你的节奏，我还需要确认出发城市、同行人数和偏好的活动类型。',
    steps: ['收集出行偏好', '生成时间安排', '匹配交通与景点小程序'],
    action: '确认偏好后继续',
    tone: 'green',
  },
  file: {
    label: '内容理解',
    title: '把文件发给我，我会先提取重点',
    summary: '可以整理为摘要、关键结论与待办清单。重要数据和专业意见仍建议回到原文核验。',
    steps: ['读取用户提供的文件', '识别主题与结构', '输出结论和待办'],
    action: '选择文件',
    tone: 'blue',
  },
  message: {
    label: '沟通协助',
    title: '消息已为你整理好',
    summary: '“小林，今天的会议改到下午三点，地点不变。收到请回复一下，谢谢。”',
    steps: ['识别联系人', '生成清晰措辞', '发送前由你确认'],
    action: '检查并确认',
    tone: 'green',
  },
  reminder: {
    label: '提醒事项',
    title: '可以为你建立一个提醒',
    summary: '周五 15:00：提交项目材料。你可以继续补充地点、附件或重复规则。',
    steps: ['识别时间', '整理提醒内容', '保存前由你确认'],
    action: '确认提醒',
    tone: 'amber',
  },
  tool: {
    label: '轻量创作 · 内测能力',
    title: '我可以先生成一个个人旅行清单',
    summary: '当前测试中的小工具通常仅供创建者本人使用，能否分享或发布以正式版本为准。',
    steps: ['描述用途', '生成工具雏形', '通过对话继续修改'],
    action: '生成示例',
    tone: 'blue',
  },
}

export const demoPrompts = [
  { id: 'trip', text: '规划杭州一日游', icon: MapPinned },
  { id: 'file', text: '总结一份文件', icon: FileSearch },
  { id: 'message', text: '给小林发会议变更', icon: Send },
  { id: 'reminder', text: '周五提醒我交材料', icon: BellRing },
  { id: 'tool', text: '生成旅行清单工具', icon: Sparkles },
]

export function getDemoResponse(id: string): DemoResponse {
  return demoResponses[id] ?? demoResponses.trip
}
