import {
  ArrowDown,
  ArrowRight,
  BadgeCheck,
  Check,
  ChevronRight,
  CircleAlert,
  Clock3,
  ExternalLink,
  Eye,
  FileText,
  LockKeyhole,
  MessageCircleMore,
  Mic,
  PanelsTopLeft,
  Search,
  ShieldCheck,
  Sparkles,
  SquareMousePointer,
  WandSparkles,
  Workflow,
} from 'lucide-react'
import { useEffect, type CSSProperties } from 'react'
import { Faq } from './components/Faq'
import { Header } from './components/Header'
import { SectionTitle } from './components/SectionTitle'
import { XiaoweiDemo } from './components/XiaoweiDemo'
import {
  boundaryRows,
  features,
  scenarios,
  sources,
  statusColumns,
  timeline,
  workflowSteps,
} from './data'

function App() {
  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>('[data-reveal]')
    if (!('IntersectionObserver' in window)) {
      nodes.forEach((node) => node.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.16 },
    )

    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <Header />
      <main id="top">
        <section className="hero">
          <div className="hero-grid-pattern" />
          <div className="hero-glow hero-glow--one" />
          <div className="hero-glow hero-glow--two" />
          <div className="container hero-layout">
            <div className="hero-copy" data-reveal>
              <div className="hero-status">
                <span>
                  <i /> 小范围灰度内测
                </span>
                <small>全量上线时间尚未公布</small>
              </div>
              <h1>
                微信里的 AI，
                <span>不只回答，也能帮你办事</span>
              </h1>
              <p className="hero-lead">
                <strong>“小微”</strong>
                是微信团队正在测试的原生 AI 助手。它尝试把对话变成一种新的操作方式：理解你的需求，连接微信功能与小程序，把复杂步骤变成一句话。
              </p>
              <div className="hero-actions">
                <a className="button button--primary" href="#about">
                  认识小微 <ArrowDown size={18} />
                </a>
                <a className="button button--secondary" href="#demo">
                  体验概念演示 <ArrowRight size={18} />
                </a>
              </div>
              <div className="hero-trust">
                <span>
                  <BadgeCheck size={15} /> 基于公开内测信息
                </span>
                <span>
                  <Clock3 size={15} /> 更新于 2026.07.23
                </span>
                <span>
                  <CircleAlert size={15} /> 非微信官方页面
                </span>
              </div>
            </div>

            <div className="hero-visual" data-reveal aria-label="微信 AI 小微概念对话与任务流程图">
              <div className="ai-stage">
                <div className="stage-orbit stage-orbit--outer" />
                <div className="stage-orbit stage-orbit--inner" />
                <div className="conversation-card">
                  <div className="conversation-head">
                    <div className="xiaowei-avatar" aria-hidden="true">
                      <i />
                      <i />
                    </div>
                    <div>
                      <strong>小微</strong>
                      <span>微信原生 AI 助手</span>
                    </div>
                    <em>测试版</em>
                  </div>

                  <div className="conversation-body">
                    <div className="hero-user-message">
                      帮我安排周六去杭州的一日行程
                    </div>
                    <div className="hero-ai-message">
                      <span>
                        <Sparkles size={13} /> 正在理解你的需求
                      </span>
                      <h3>先确认 3 个出行偏好</h3>
                      <div className="preference-row">
                        <i>从哪里出发？</i>
                        <i>几个人同行？</i>
                        <i>偏爱自然还是人文？</i>
                      </div>
                    </div>
                    <div className="task-progress">
                      <div className="task-progress__head">
                        <span>任务进度</span>
                        <strong>2 / 4</strong>
                      </div>
                      <div className="progress-line">
                        <i />
                      </div>
                      <div className="progress-labels">
                        <span className="is-done">
                          <Check size={11} /> 理解意图
                        </span>
                        <span className="is-current">规划行程</span>
                        <span>调用服务</span>
                        <span>由你确认</span>
                      </div>
                    </div>
                  </div>

                  <div className="conversation-input">
                    <span>继续告诉小微…</span>
                    <button type="button" aria-label="语音输入概念展示">
                      <Mic size={18} />
                    </button>
                  </div>
                </div>

                <div className="float-chip float-chip--context">
                  <span>
                    <MessageCircleMore size={16} />
                  </span>
                  <div>
                    <strong>理解内容</strong>
                    <small>消息 · 文件 · 图片</small>
                  </div>
                </div>
                <div className="float-chip float-chip--miniapp">
                  <span>
                    <PanelsTopLeft size={16} />
                  </span>
                  <div>
                    <strong>调用小程序</strong>
                    <small>从理解到行动</small>
                  </div>
                </div>
                <div className="float-chip float-chip--safe">
                  <span>
                    <ShieldCheck size={16} />
                  </span>
                  <div>
                    <strong>关键动作确认</strong>
                    <small>控制权仍在你手中</small>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="container hero-bottom" data-reveal>
            <div>
              <span>01</span>
              <strong>原生</strong>
              <p>不是另一个 App，而是长在微信里的 AI 能力。</p>
            </div>
            <div>
              <span>02</span>
              <strong>懂场景</strong>
              <p>从消息、内容到小程序，在具体场景里被调用。</p>
            </div>
            <div>
              <span>03</span>
              <strong>能行动</strong>
              <p>不止生成答案，还尝试把服务流程向前推进。</p>
            </div>
          </div>
        </section>

        <section className="section about-section" id="about">
          <div className="container about-layout">
            <div className="about-copy" data-reveal>
              <SectionTitle
                eyebrow="认识小微"
                title="它更像微信的一层“智能操作界面”"
                description="传统 AI 多在对话框里给出答案；小微更进一步，尝试理解你正在看的内容、你想做的事情，再选择微信功能或小程序继续完成任务。"
              />
              <a
                className="inline-source"
                href="https://www.thepaper.cn/newsDetail_forward_33422983"
                target="_blank"
                rel="noreferrer"
              >
                腾讯客服公开答复：微信团队正在小范围内测
                <ExternalLink size={14} />
              </a>
            </div>

            <div className="about-model" data-reveal>
              <div className="model-center">
                <div className="xiaowei-avatar xiaowei-avatar--large" aria-hidden="true">
                  <i />
                  <i />
                </div>
                <span>自然语言</span>
                <strong>小微</strong>
                <small>理解 · 连接 · 执行</small>
              </div>
              <div className="model-node model-node--chat">
                <MessageCircleMore size={20} />
                <span>聊天与沟通</span>
              </div>
              <div className="model-node model-node--content">
                <FileText size={20} />
                <span>内容与文件</span>
              </div>
              <div className="model-node model-node--search">
                <Search size={20} />
                <span>搜索与推荐</span>
              </div>
              <div className="model-node model-node--service">
                <PanelsTopLeft size={20} />
                <span>小程序服务</span>
              </div>
              <i className="model-line model-line--one" />
              <i className="model-line model-line--two" />
              <i className="model-line model-line--three" />
              <i className="model-line model-line--four" />
            </div>
          </div>
        </section>

        <section className="section section--soft" id="abilities">
          <div className="container">
            <SectionTitle
              eyebrow="核心能力"
              title="从一句话开始，连接微信里的内容与服务"
              description="以下能力来自腾讯客服公开答复、微信开发者信息与首批媒体实测。灰度测试期间，不同账号、系统和版本可能存在差异。"
              align="center"
            />
            <div className="feature-grid">
              {features.map(({ title, description, example, icon: Icon, status }, index) => (
                <article
                  key={title}
                  className="feature-card"
                  data-reveal
                  style={{ '--delay': `${index * 65}ms` } as CSSProperties}
                >
                  <div className="feature-card__top">
                    <span className="feature-icon">
                      <Icon size={23} />
                    </span>
                    <span className={`feature-status feature-status--${status}`}>
                      {status === 'confirmed' ? '已确认' : '内测可见'}
                    </span>
                  </div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <div className="feature-example">
                    <Sparkles size={13} />
                    <span>{example}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section scenario-section">
          <div className="container">
            <div className="scenario-heading">
              <SectionTitle
                eyebrow="使用场景"
                title="少找一步菜单，多说一句需求"
                description="小微的潜在价值，不是把所有事情都自动化，而是把你原本需要寻找、比较、跳转的路径先整理出来。"
              />
              <span className="scenario-note">
                <CircleAlert size={16} />
                示例不代表所有内测账号均已开放
              </span>
            </div>
            <div className="scenario-list">
              {scenarios.map(({ category, prompt, result, icon: Icon }, index) => (
                <article
                  key={category}
                  data-reveal
                  style={{ '--delay': `${index * 70}ms` } as CSSProperties}
                >
                  <div className="scenario-index">0{index + 1}</div>
                  <span className="scenario-icon">
                    <Icon size={21} />
                  </span>
                  <div className="scenario-content">
                    <small>{category}</small>
                    <strong>“{prompt}”</strong>
                    <p>{result}</p>
                  </div>
                  <ChevronRight size={18} />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section workflow-section" id="workflow">
          <div className="workflow-orb workflow-orb--one" />
          <div className="workflow-orb workflow-orb--two" />
          <div className="container">
            <div className="workflow-heading">
              <span className="eyebrow eyebrow--light">如何工作</span>
              <h2>从“我想做什么”，到“下一步已经准备好”</h2>
              <p>
                小微把自然语言放在前面，把功能和服务放在后面。真正涉及发送、下单或支付时，再把决定权交还给你。
              </p>
            </div>
            <div className="workflow-track">
              {workflowSteps.map(({ number, title, description, icon: Icon }, index) => (
                <article
                  key={title}
                  data-reveal
                  style={{ '--delay': `${index * 110}ms` } as CSSProperties}
                >
                  <div className="workflow-dot">
                    <Icon size={22} />
                  </div>
                  <span>{number}</span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  {index < workflowSteps.length - 1 ? (
                    <ArrowRight className="workflow-arrow" size={18} />
                  ) : null}
                </article>
              ))}
            </div>
            <div className="workflow-summary" data-reveal>
              <div>
                <span>一句话</span>
                <strong>表达需求</strong>
              </div>
              <ArrowRight size={20} />
              <div>
                <span>AI 编排</span>
                <strong>调用能力</strong>
              </div>
              <ArrowRight size={20} />
              <div>
                <span>人来决定</span>
                <strong>确认执行</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="section demo-section" id="demo">
          <div className="container">
            <SectionTitle
              eyebrow="交互概念演示"
              title="点一个需求，看看小微可能怎样回应"
              description="这不是微信真实接口，而是依据公开能力制作的本地交互原型，用来理解“对话 → 规划 → 调用 → 确认”的产品逻辑。"
              align="center"
            />
            <XiaoweiDemo />
          </div>
        </section>

        <section className="section section--soft status-board-section">
          <div className="container">
            <SectionTitle
              eyebrow="信息可信度"
              title="把已经发生的，与大家期待的分开"
              description="小微仍在内测，页面不会把媒体猜测或产品愿景写成正式功能。"
              align="center"
            />
            <div className="status-columns">
              {statusColumns.map((column, index) => (
                <article
                  key={column.label}
                  className={`status-column status-column--${column.tone}`}
                  data-reveal
                  style={{ '--delay': `${index * 90}ms` } as CSSProperties}
                >
                  <span className="status-column__label">{column.label}</span>
                  <h3>{column.title}</h3>
                  <ul>
                    {column.items.map((item) => (
                      <li key={item}>
                        <Check size={14} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section boundary-section" id="boundaries">
          <div className="container boundary-layout">
            <div className="boundary-copy" data-reveal>
              <SectionTitle
                eyebrow="安全与边界"
                title="会帮忙，不越过你"
                description="真正可信的智能体，不是把所有权限交给 AI，而是在该确认的时候停下来。当前测试也表现出对社交关系、隐私与资金安全的谨慎。"
              />
              <div className="boundary-quote">
                <LockKeyhole size={20} />
                <p>
                  发送、通话、下单、支付等动作可能影响他人或产生真实后果，应始终让用户知道
                  <strong>“下一步会发生什么”</strong>。
                </p>
              </div>
            </div>

            <div className="boundary-list">
              {boundaryRows.map(({ title, description, tag, tone, icon: Icon }, index) => (
                <article
                  key={title}
                  data-reveal
                  style={{ '--delay': `${index * 70}ms` } as CSSProperties}
                >
                  <span className={`boundary-icon boundary-icon--${tone}`}>
                    <Icon size={21} />
                  </span>
                  <div>
                    <div>
                      <h3>{title}</h3>
                      <span className={`boundary-tag boundary-tag--${tone}`}>{tag}</span>
                    </div>
                    <p>{description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section ecosystem-section">
          <div className="container ecosystem-layout">
            <div className="ecosystem-visual" data-reveal>
              <div className="ecosystem-center">
                <div className="xiaowei-avatar xiaowei-avatar--large" aria-hidden="true">
                  <i />
                  <i />
                </div>
                <strong>微信 AI</strong>
                <span>理解需求</span>
              </div>
              <div className="ecosystem-ring ecosystem-ring--one" />
              <div className="ecosystem-ring ecosystem-ring--two" />
              {[
                ['出行', 'top'],
                ['餐饮', 'right'],
                ['医疗', 'bottom'],
                ['购物', 'left'],
              ].map(([label, position]) => (
                <div key={label} className={`ecosystem-app ecosystem-app--${position}`}>
                  <PanelsTopLeft size={18} />
                  <span>{label}小程序</span>
                </div>
              ))}
            </div>

            <div className="ecosystem-copy" data-reveal>
              <span className="eyebrow">小程序生态</span>
              <h2>小微不是替代小程序，而是成为新的入口</h2>
              <p>
                微信开发者公开了两种接入方式：自动模式让平台分析小程序页面并支持 AI
                操作；开发模式允许开发者按业务特点设计专属能力。是否接入，由开发者自主决定。
              </p>
              <div className="mode-grid">
                <article>
                  <span>01</span>
                  <strong>自动模式</strong>
                  <p>减少额外开发，让微信 AI 理解并操作页面。</p>
                </article>
                <article>
                  <span>02</span>
                  <strong>开发模式</strong>
                  <p>针对复杂业务设计专属技能，通过评测后调用。</p>
                </article>
              </div>
              <a
                className="inline-source"
                href="https://www.ithome.com/0/961/480.htm"
                target="_blank"
                rel="noreferrer"
              >
                查看开发者接入信息 <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </section>

        <section className="section section--soft timeline-section" id="status">
          <div className="container">
            <SectionTitle
              eyebrow="内测进展"
              title="小微正在发生，而不是已经定型"
              description="从开发者接入到用户侧灰度，微信 AI 的能力正在快速拼接成形。正式版本仍需等待微信后续公告。"
              align="center"
            />
            <div className="timeline">
              {timeline.map((item, index) => (
                <article
                  key={item.date}
                  data-reveal
                  style={{ '--delay': `${index * 100}ms` } as CSSProperties}
                >
                  <div className="timeline-dot">
                    <span>{index + 1}</span>
                  </div>
                  <small>{item.date}</small>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
            <div className="status-callout" data-reveal>
              <Eye size={21} />
              <div>
                <strong>如何知道自己有没有内测资格？</strong>
                <p>
                  以微信实际页面为准。获得资格的账号可能在主界面左上角看到“小微”标志；目前没有面向所有用户的公开申请入口。
                </p>
              </div>
              <span>等待后续版本</span>
            </div>
          </div>
        </section>

        <section className="section faq-section" id="faq">
          <div className="container faq-layout">
            <div className="faq-aside">
              <SectionTitle
                eyebrow="常见问题"
                title="关于小微，你可能最想知道的事"
                description="内测信息随版本变化。涉及个人账号、隐私授权和具体能力时，请以微信实际页面与正式说明为准。"
              />
              <a className="button button--secondary" href="#sources">
                查看资料来源 <ArrowRight size={17} />
              </a>
            </div>
            <Faq />
          </div>
        </section>

        <section className="section sources-section" id="sources">
          <div className="container">
            <SectionTitle
              eyebrow="公开资料来源"
              title="只引用能说明现状的公开信息"
              description="核对日期：2026 年 7 月 23 日。优先采用腾讯客服公开答复、微信开发者官宣转述与首批产品实测。"
            />
            <div className="source-grid">
              {sources.map((source, index) => (
                <a
                  href={source.href}
                  key={source.href}
                  target="_blank"
                  rel="noreferrer"
                  data-reveal
                  style={{ '--delay': `${index * 60}ms` } as CSSProperties}
                >
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <strong>{source.title}</strong>
                    <small>{source.meta}</small>
                  </div>
                  <ExternalLink size={17} />
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="closing-section">
          <div className="container closing-card" data-reveal>
            <div>
              <span>从点击功能，到说出需求</span>
              <h2>小微正在重新想象我们使用微信的方式</h2>
              <p>它还在内测，但产品方向已经清晰：让 AI 成为微信生态的自然语言入口。</p>
            </div>
            <a className="button button--light" href="#demo">
              再看一次概念演示 <ArrowRight size={18} />
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div className="footer-brand">
            <div className="brand brand--footer">
              <span className="xiaowei-avatar xiaowei-avatar--brand" aria-hidden="true">
                <i />
                <i />
              </span>
              <span>
                <strong>微信 AI · 小微</strong>
                <small>非官方产品观察页</small>
              </span>
            </div>
            <p>
              本页面用于梳理公开内测信息，不提供内测资格、下载入口或任何微信账号服务。
            </p>
          </div>
          <div className="footer-links">
            <a href="#about">认识小微</a>
            <a href="#abilities">核心能力</a>
            <a href="#boundaries">安全边界</a>
            <a href="#sources">资料来源</a>
          </div>
          <div className="footer-disclaimer">
            <strong>重要声明</strong>
            <p>
              本站不代表微信或腾讯官方。小微仍处于小范围内测，产品名称、入口、能力、权限、隐私规则和开放时间均可能调整，请以微信官方最新版本与正式说明为准。
            </p>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>信息核对日期：2026.07.23</span>
          <span>页面界面与流程图均为原创概念设计，并非微信真实截图</span>
        </div>
      </footer>
    </>
  )
}

export default App
