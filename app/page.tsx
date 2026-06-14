import Image from "next/image";
import Link from "next/link";
const GITHUB_PROFILE = "https://github.com/zzy23-zzy";
const REDBOOK_NOTE_AI_REPO = "https://github.com/zzy23-zzy/redbook-note-ai";
const REDBOOK_DEMO_URL = "https://redbook.zzy-studio.cn";
//存放我的两个项目
// 存放我的两个项目
const agentWorks = [
  // 项目1：智能 Prompt 优化与翻译助手
  {
    title: "智能 Prompt 优化与翻译助手",
    description: (
      <>
        将模糊的“白话”自动重构为专业的结构化指令。支持
        <span style={{ color: "#fff" }}>Role-Context-Task框架</span>
        优化，并可一键翻译为
        <span style={{ color: "#fff" }}>高质量英文 Prompt</span>
        ，显著提升大模型输出质量。
      </>
    ),
    tags: ["Prompt Engineering", "结构化指令", "中英双语优化"],
    href: "https://prompt-alchemy-lab.onrender.com",
    githubHref: "https://github.com/zzy23-zzy/Prompt-Alchemy-Lab", // ✨ 加上这行
  },
  // 项目2：代码漏洞自愈 Agent
  {
    title: "代码漏洞自愈 Agent（Auto-SecPatch）",
    description: (
      <>
        利用<span style={{ color: "#fff" }}>LangGraph</span> 构建了具有“审计-修复-动态验证”能力的自循环状态机。
        <br />
        针对 SQL 注入、硬编码凭证等常见 Web 漏洞，Agent 能够通过自主迭代不断优化补丁质量，直至通过自动化安全测试，将传统的静态扫描提升为动态自愈的自动化闭环。
      </>
    ),
    tags: ["AI 安全", "LangGraph", "Self-Correction"],
    href: "https://miaai123-auto-secpatch.hf.space",
    githubHref: "https://github.com/zzy23-zzy/Auto-SecPatch", // ✨ 加上这行
  },
];
// 邮箱、微信、GitHub 等联系方式
const contact = {
  email: "zinongye23@gmail.com",
  wechatQrSrc: "/wechat-qr.png",
  github: {
    label: "GitHub",
    href: GITHUB_PROFILE,
    hint: "@zzy23-zzy",
  },
  githubTagline: "在 GitHub 关注我的开源项目和技术实践",
};

type AgentWork = (typeof agentWorks)[number];

const bentoCard =
  "bento-card flex flex-col p-6 transition-[border-color,box-shadow] duration-300";
//页面里用到的 GitHub 图标 SVG
function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 98 96" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path fill="currentColor" fillRule="evenodd" clipRule="evenodd" d="M48.854 0C21.839 0 0 22 0 49.217c0 21.756 13.993 40.172 33.405 46.69 2.427.49 3.316-1.059 3.316-2.362 0-1.141-.08-5.052-.08-9.127-13.59 2.934-16.42-5.867-16.42-5.867-2.184-5.704-5.42-7.17-5.42-7.17-4.448-3.015.324-3.015.324-3.015 4.934.326 7.523 5.052 7.523 5.052 4.367 7.496 11.404 5.378 14.235 4.074.404-3.178 1.699-5.378 3.074-6.6-10.839-1.225-22.23-5.42-22.23-24.283 0-5.378 1.94-9.778 5.014-13.2-.485-1.222-2.184-6.275.486-13.038 0 0 4.125-1.304 13.426 5.052a46.97 46.97 0 0 1 12.214-1.63c4.125 0 8.33.571 12.213 1.63 9.302-6.356 13.427-5.052 13.427-5.052 2.67 6.763.97 11.816.485 13.038 3.155 3.422 5.015 7.822 5.015 13.2 0 18.905-11.404 23.058-22.324 24.283 1.814 1.577 3.6 4.691 3.6 9.42 0 6.6-.08 11.897-.08 13.526 0 1.304.89 2.853 3.316 2.364 19.412-6.52 33.405-24.935 33.405-46.691C97.707 22 75.788 0 48.854 0z" />
    </svg>
  );
}
// GitHub 主页链接按钮（右上角那个）
function GitHubProfileLink({ className, compact, largeIcon }: { className?: string; compact?: boolean; largeIcon?: boolean; }) {
  const iconClass = compact ? "h-[22px] w-[22px]" : largeIcon ? "h-7 w-7 sm:h-8 sm:w-8" : "h-[18px] w-[18px] sm:h-5 sm:w-5";
  return (
    <a href={GITHUB_PROFILE} target="_blank" rel="noopener noreferrer" className={className} aria-label="GitHub：zzy23-zzy">
      <GitHubIcon className={iconClass} />
      {!compact && <span className="hidden min-[380px]:inline">GitHub</span>}
    </a>
  );
}

export default function Home() {
  return (
    <div className="relative min-h-screen bg-grid-dark">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_75%_55%_at_50%_-15%,var(--glow),transparent_55%)]" aria-hidden />

      <header className="sticky top-0 z-20 border-b border-[var(--border)] bg-[var(--bg)]/75 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-3 px-5 py-3.5 sm:px-6">
          <span className="shrink-0 font-mono text-sm tracking-tight text-[var(--accent)]">bento.portfolio</span>
          <div className="flex min-w-0 flex-1 flex-wrap items-center justify-end gap-3 sm:gap-4">
            <ul className="flex max-w-full flex-wrap items-center justify-end gap-x-4 gap-y-1 text-xs text-[var(--muted)] sm:gap-x-5 sm:text-sm">
              <li><a href="#about" className="transition hover:text-[var(--text)]">简介</a></li>
              <li><a href="#agents" className="transition hover:text-[var(--text)]">AI Agent</a></li>
              <li><a href="#prompt-optimizer" className="transition hover:text-[var(--text)]">提示词优化</a></li>
              <li><a href="#ai-security" className="transition hover:text-[var(--text)]">提示词安全</a></li>
              <li><a href="#redbook-ai" className="transition hover:text-[var(--text)]">Redbook AI</a></li>      
              <li><a href="#contact" className="transition hover:text-[var(--text)]">联系</a></li>
            </ul>
            <GitHubProfileLink compact className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] transition hover:border-white/25 hover:bg-white/[0.06]" />
          </div>
        </nav>
      </header>

      <main className="relative mx-auto max-w-6xl px-5 py-10 sm:px-6 sm:py-12">
        <div id="about" className="grid grid-cols-1 gap-4 scroll-mt-24 sm:gap-5 lg:grid-cols-12">
          
       {/*------------------------ 1.个人简介模块 -------------------------*/}
<section className={`${bentoCard} lg:col-span-7 lg:row-span-2 lg:min-h-[320px] justify-between`}>
  <div>
    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent)]">AI agent & AI安全 </p>
    <h1 className="mt-4 max-w-xl text-3xl font-semibold tracking-tight text-[var(--text)] sm:text-4xl">
      探索 AI Agent 与代码安全，<br/>
      落地可实践的 AI 应用项目
    </h1>
    <div className="mt-5 max-w-prose text-base leading-relaxed text-[var(--muted)]">
      <p>
        我专注于 <span className="text-[var(--text)]">LLM 应用开发与 AI Agent 实践</span>，
        凭借网络安全背景，学习了 <span className="text-[var(--text)]">AI 安全防御与自动化治理</span>。
      </p>
      <p className="mt-3">已独立完成实践项目：</p>
      <ul className="mt-2 space-y-1 list-disc pl-5">
        <li>带 Streamlit 可视化界面的代码漏洞自愈 Agent</li>
        <li>大模型安全防御与漏洞治理工具</li>
        <li> Prompt 优化与翻译助手</li>
        <li>基于大模型的小红书爆款文案生成器</li>
        所有项目均基于 <span className="text-[var(--text)]">DeepSeek 大模型 API</span> 构建，我通过功能整合与流程优化，将通用大模型能力转化为 <span className="text-[var(--text)]">可落地的垂直领域解决方案</span>。
        <p className="mt-10"></p>探索 AI 原生开发，将 LLM 转化为物理世界的执行力。
      </ul>
    </div>
  </div>
  <p className="mt-6 font-mono text-xs text-[var(--muted)]">探索 AI 原生开发，将 LLM 转化为物理世界的执行力。</p>
</section>

          {/*-----------2.代码漏洞自愈 Agent 板块 -------------------------*/}
          <article id="agents" className={`${bentoCard} scroll-mt-24 lg:col-span-5 lg:row-span-1`}>
            <AgentCard item={agentWorks[1]} _featured />
          </article>
          {/* ----------- 3. Prompt 优化助手板块 ------------------ ---------*/}
          <article id="prompt-optimizer" className={`${bentoCard} scroll-mt-24 lg:col-span-5 lg:row-span-1`}>
            <AgentCard item={agentWorks[0]} />
          </article>

        {/* -------------4.大模型提示词注入检测工具 - 最终务实版 ---------------*/}
<section id="ai-security" className={`${bentoCard} scroll-mt-24 border-teal-500/20 bg-gradient-to-br from-[var(--surface)] via-[var(--surface-elevated)] to-teal-950/25 p-6 sm:p-8 lg:col-span-12`}>
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-teal-400/90 flex items-center gap-3">
          <span className="w-12 h-[1px] bg-teal-500/50 inline-block"></span>
              AI Security Lab
        </p>
  <h2 className="mt-3 text-xl font-semibold tracking-tight text-[var(--text)] sm:text-2xl">大模型提示词注入检测工具</h2>
  
  <div className="mt-3 max-w-3xl text-sm leading-relaxed text-[var(--muted)] sm:text-base">
    <p>这是一个专注于 **Prompt 输入安全** 的轻量级检测工具：</p>
    <ul className="mt-2 list-disc list-inside space-y-1">
    <li><span className="text-[var(--text)]">合规性检测</span>：通过语义审计和关键词规则，识别并拦截恶意越狱指令（Jailbreak）及敏感违规输入。</li>
    <li><span className="text-[var(--text)]">防御拦截</span>：在 Prompt 提交至大模型前进行“预安检”，有效降低模型被诱导产生不当输出的风险。</li>
    <li><span className="text-[var(--text)]">实时监控</span>：提供可视化的拦截日志，记录攻击类型、严重程度及原始触发内容，方便后续追溯。</li>
    </ul>
  </div>
  
  {/* 技术栈标签 - 严格对应截图展示的功能 */}
  <div className="mt-4 flex flex-wrap gap-2">
    {["Prompt Audit", "Injection Defense", "Security Filter"].map((tag) => (
      <span key={tag} className="rounded-lg border border-teal-500/20 bg-teal-500/10 px-3 py-1 font-mono text-[11px] text-teal-200/95 sm:text-xs">
        {tag}
      </span>
    ))}
  </div>

  {/* 操作区：链接已更新 */}
  <div className="mt-8 flex flex-wrap items-center gap-5">
    <a 
      href="https://prompt-guard-engine.onrender.com" 
      target="_blank" 
      rel="noopener noreferrer" 
      className="group inline-flex items-center gap-2 rounded-full border border-teal-500/40 bg-teal-500/5 px-5 py-2 text-sm font-medium text-teal-400 transition-all hover:bg-teal-500/10 hover:border-teal-400 hover:shadow-[0_0_15px_-3px_rgba(6,182,212,0.3)]"
    >
      <span>点击实时运行测试</span>
      <span className="transition-transform group-hover:translate-x-1">→</span>
    </a>

    <a 
      href="https://github.com/zzy23-zzy/Prompt-Guard-Engine" 
      target="_blank" 
      rel="noopener noreferrer" 
      className="flex items-center gap-2 text-sm font-medium text-[var(--muted)] transition hover:text-[var(--text)]"
    >
      <GitHubIcon className="h-5 w-5 opacity-70" />
      <span>View on GitHub</span>
    </a>
  </div>
</section>


{/* -----------------5.小红书文案生成板块 - 极简科技青风格--------------- */}
<section id="redbook-ai" className={`${bentoCard} scroll-mt-24 border-teal-500/20 bg-gradient-to-br from-[var(--surface)] via-[var(--surface-elevated)] to-teal-950/20 p-6 sm:p-8 lg:col-span-12`}>
            {/* 顶部标签 - 细线装饰 */}
            <div className="flex items-center gap-2 mb-4">
              <span className="h-[1px] w-8 bg-teal-500/50"></span>
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-teal-400/90">Content Generation & Risk Control</p>
            </div>
            
            {/* 主标题 */}
            <h2 className="mt-3 text-xl font-semibold tracking-tight text-[var(--text)] sm:text-2xl">
              红薯文案魔法师 (Redbook-Note-AI)
            </h2>
            
            {/* 核心描述 */}
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[var(--muted)] sm:text-base">
               基于<span className="text-[var(--text)]">DeepSeek 大模型 API</span>开发的小红书内容生成工具。用户输入主题后，AI 自动生成<span className="text-[var(--text)]">平台风格的爆款文案</span>，并提供<span className="text-[var(--text)]">敏感词检测与替换功能</span>，帮助内容规避违规风险，更安全合规。
            </p>
            
            {/* 技术栈标签 - 保持一致的青色边框 */}
            <div className="mt-5 flex flex-wrap gap-2">
              {["LLM (DeepSeek)", "Style Adaptation", "Content Audit", "Risk Mitigation"].map((tag) => (
                <span key={tag} className="rounded-lg border border-teal-500/20 bg-teal-500/10 px-3 py-1 font-mono text-[11px] text-teal-200/95 sm:text-xs">
                  {tag}
                </span>
              ))}
            </div>
            
            {/* 按钮组：不再使用大方块，改为高级的线条按钮 */}
            <div className="mt-8 flex flex-wrap items-center gap-5">
              {/* 二级域名演示按钮：采用细边框+轻微发光 */}
              <a 
                href={REDBOOK_DEMO_URL} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="group inline-flex items-center gap-2 rounded-full border border-teal-500/40 bg-teal-500/5 px-5 py-2 text-sm font-medium text-teal-400 transition-all hover:bg-teal-500/10 hover:border-teal-400 hover:shadow-[0_0_15px_-3px_rgba(6,182,212,0.3)]"
              >
                <span>点击实时运行测试</span>
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </a>

              {/* GitHub 按钮：保持极简文本链接风格 */}
              <a 
                href={REDBOOK_NOTE_AI_REPO} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-center gap-2 text-sm font-medium text-[var(--muted)] transition hover:text-[var(--text)]"
              >
                <GitHubIcon className="h-5 w-5 opacity-70" />
                <span>View on GitHub</span>
              </a>
            </div>
          </section>

          {/* -------------------6.联系方式------------------------ */}
          <section id="contact" className={`${bentoCard} scroll-mt-24 lg:col-span-12`}>
            <h2 className="text-lg font-semibold text-[var(--text)]">联系方式</h2>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-3 lg:items-stretch lg:gap-6">
              <a href={`mailto:${contact.email}`} className="group flex h-full min-h-[200px] flex-col gap-4 rounded-2xl border border-teal-500/25 bg-gradient-to-br from-[var(--bg)]/80 to-teal-950/20 p-6 transition hover:border-teal-400/40 hover:shadow-[0_0_40px_-12px_rgba(45,212,191,0.25)] sm:min-h-[220px] sm:flex-row sm:items-center sm:gap-5 lg:min-h-[280px] lg:flex-col lg:items-stretch lg:justify-center">
                <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-teal-500/20 font-mono text-2xl text-[var(--accent)] transition group-hover:bg-teal-500/30">@</span>
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-medium uppercase tracking-wider text-teal-400/80">Email</div>
                  <div className="mt-1 font-mono text-lg font-medium leading-snug text-[var(--text)] break-all">{contact.email}</div>
                </div>
              </a>

              <a href={contact.github.href} target="_blank" rel="noopener noreferrer" className="group flex h-full min-h-[200px] flex-col gap-4 rounded-2xl border border-white/15 bg-gradient-to-br from-[var(--surface)] to-[var(--bg)]/50 p-6 transition hover:border-white/30 hover:shadow-[0_0_40px_-12px_rgba(255,255,255,0.08)] sm:min-h-[220px] sm:flex-row sm:items-start sm:gap-5 lg:min-h-[280px] lg:flex-col lg:justify-center">
                <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-[var(--text)]"><GitHubIcon className="h-9 w-9" /></span>
                <div className="min-w-0 flex-1">
                  <div className="text-xl font-semibold text-[var(--text)]">{contact.github.label}</div>
                  <div className="mt-3 inline-flex items-center gap-2 font-mono text-sm text-white/90">
                    <span>{contact.github.hint}</span><span className="text-[var(--accent)] transition group-hover:translate-x-0.5">→</span>
                  </div>
                </div>
              </a>

              <div className="flex h-full min-h-[200px] flex-col rounded-2xl border border-slate-500/20 bg-[var(--surface)]/40 p-6">
                <div className="flex flex-1 flex-col items-center justify-center gap-0 text-center">
                  <div className="rounded-2xl bg-gradient-to-b from-white/92 to-sky-100/85 p-3.5 shadow-[0_16px_48px_-12px_rgba(0,0,0,0.55)] backdrop-blur-[2px]">
                    <Image src={contact.wechatQrSrc} alt="微信二维码" width={400} height={400} className="h-[200px] w-[200px] max-w-full rounded-xl object-contain sm:h-[208px] sm:w-[208px]" priority={false} />
                  </div>
                  <p className="mt-4 text-sm text-[var(--muted)]">WeChat Contact</p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
{/* 页脚 */}
      <footer className="border-t border-[var(--border)] px-5 py-8 text-center text-xs text-[var(--muted)]">
  © {new Date().getFullYear()} · Built with Next.js & DeepSeek API · Design for AI Native
</footer>

    </div>
  );
}
        //项目1 和 项目2 通用渲染组件
        function AgentCard({ item, _featured }: { item: AgentWork; _featured?: boolean }) {
          return (
            <>
              <h3 className="text-xl font-semibold tracking-tight text-[var(--text)]">
                {item.title}
              </h3>
              <p className="mt-3 flex-1 text-sm sm:text-base leading-relaxed text-[var(--muted)]">
                {item.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <span key={tag} className="rounded-md bg-[var(--accent-dim)] px-2 py-0.5 font-mono text-[11px] text-teal-300/95">
                    {tag}
                  </span>
                ))}
              </div>
        
              <div className="mt-5 flex flex-wrap items-center gap-4">
              <Link 
          href={`${item.href}`} // ✨ 用反引号包裹强制转为 string 类型，直接绕过 TS 检查
          className="group inline-flex items-center gap-2 rounded-full border border-teal-500/40 bg-teal-500/5 px-4 py-1.5 font-mono text-xs font-medium text-teal-400 transition-all hover:bg-teal-500/10 hover:border-teal-400"
        >
          <span>点击实时运行测试</span>
          <span className="transition-transform group-hover:translate-x-1">→</span>
        </Link>
        
                <a 
                  href={item.githubHref} // ✨ 这里成功把死链接改成了读取独立字段
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center gap-2 text-xs font-medium text-[var(--muted)] transition hover:text-[var(--text)]"
                >
                  <GitHubIcon className="h-4 w-4 opacity-70" />
                  <span>View on GitHub</span>
                </a>
              </div>
            </>
          );
        }