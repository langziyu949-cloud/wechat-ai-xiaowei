import { ArrowRight, Check, Mic, Sparkles } from 'lucide-react'
import { useMemo, useState } from 'react'
import { demoPrompts, getDemoResponse } from '../data'

export function XiaoweiDemo() {
  const [activeId, setActiveId] = useState('trip')
  const response = useMemo(() => getDemoResponse(activeId), [activeId])

  return (
    <div className="demo-shell">
      <div className="demo-prompts">
        <span className="demo-label">试着说一句</span>
        <h3>你会想让小微帮你做什么？</h3>
        <p>这里是基于公开能力制作的网页演示，不会连接微信或发送任何数据。</p>
        <div className="prompt-list" role="list">
          {demoPrompts.map(({ id, text, icon: Icon }) => (
            <button
              key={id}
              type="button"
              className={activeId === id ? 'is-active' : ''}
              aria-pressed={activeId === id}
              onClick={() => setActiveId(id)}
            >
              <span>
                <Icon size={18} />
              </span>
              {text}
              <ArrowRight size={16} />
            </button>
          ))}
        </div>
      </div>

      <div className="demo-conversation" aria-live="polite">
        <div className="demo-topbar">
          <div className="xiaowei-avatar xiaowei-avatar--small" aria-hidden="true">
            <i />
            <i />
          </div>
          <div>
            <strong>小微</strong>
            <span>网页概念演示</span>
          </div>
          <span className="demo-state">
            <i /> 测试版
          </span>
        </div>

        <div className="demo-chat">
          <div className="user-bubble">
            {demoPrompts.find((item) => item.id === activeId)?.text}
          </div>

          <div className={`assistant-response assistant-response--${response.tone}`}>
            <span className="response-label">
              <Sparkles size={13} /> {response.label}
            </span>
            <h4>{response.title}</h4>
            <p>{response.summary}</p>
            <div className="response-steps">
              {response.steps.map((step) => (
                <span key={step}>
                  <Check size={13} />
                  {step}
                </span>
              ))}
            </div>
            <button type="button">
              {response.action}
              <ArrowRight size={15} />
            </button>
          </div>
        </div>

        <div className="demo-input">
          <span>继续告诉小微你的需求</span>
          <button type="button" aria-label="语音输入演示">
            <Mic size={18} />
          </button>
        </div>
      </div>
    </div>
  )
}
