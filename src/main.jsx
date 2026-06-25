import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowUpRight,
  BrainCircuit,
  Expand,
  Fingerprint,
  ImagePlus,
  Layers3,
  Mail,
  MonitorUp,
  Palette,
  ScanSearch,
  Sparkles,
  Video,
  WandSparkles,
  Workflow,
} from 'lucide-react';
import './styles.css';

const works = [
  {
    title: 'HyperX 游戏本视觉战役',
    tag: 'AI Visual / Product Campaign',
    image: '/optimized/works/ComfyUI_00890_.webp',
    span: 'wide',
  },
  {
    title: 'Legion Y7000P 主视觉',
    tag: 'E-commerce Visual / Detail Page',
    image: '/optimized/works/Snipaste_2026-05-25_17-41-05.webp',
  },
  {
    title: '科技产品卖点系统',
    tag: 'Information Design / Tech Product',
    image: '/optimized/works/be0de8e5-da19-40a1-9424-d496fb7a69d1.webp',
  },
  {
    title: "L'Oreal Men Expert 品牌内容",
    tag: 'Brand Visual / Social Commerce',
    image: '/optimized/works/4bc323c4-c398-4fdc-949a-3c5c0959da0c.webp',
  },
];

const compareCases = [
  {
    title: '模特素材再设计',
    label: '服装 / 配饰 / 人物成片',
    before: '/optimized/compare/model-before.webp',
    after: '/optimized/compare/model-after.webp',
    beforeLabel: '原始人物素材',
    afterLabel: '替换服装并加入包袋',
    text: '从基础人物图出发，完成服装替换、包袋植入和商业海报化处理，让单张素材具备品牌视觉使用价值。',
  },
  {
    title: '商品场景生成',
    label: '白底产品 -> 场景大片',
    before: '/optimized/compare/bag-before.webp',
    after: '/optimized/compare/bag-after.webp',
    beforeLabel: '产品原图',
    afterLabel: '花卉场景视觉',
    text: '把白底商品图放入完整场景，重建光影、花卉环境和广告构图，用于电商主图、KV 或详情页首屏。',
  },
  {
    title: '人物替换与姿态保持',
    label: '人物素材 -> 人物替换',
    before: '/optimized/compare/dryer-before-female.webp',
    after: '/optimized/compare/dryer-after-male.webp',
    beforeLabel: '女生吹风机原图',
    afterLabel: '替换为男性人物',
    text: '保留吹风机、持握姿态、构图和暖色背景，将画面主体从女性替换为男性，并统一服装、发型和商业人像质感。',
  },
  {
    title: '亚马逊 A+ 视觉落地',
    label: '产品素材 -> 商详横幅',
    before: '/optimized/compare/bottle-before.webp',
    after: '/optimized/compare/bottle-after.webp',
    beforeLabel: '水杯产品素材',
    afterLabel: 'A+ 页面模块',
    text: '从单个产品图出发，完成使用场景、信息层级、卖点图标和亚马逊横幅版式设计。',
  },
  {
    title: '品牌分镜与影像化',
    label: '产品素材 -> 影视分镜',
    before: '/optimized/compare/lipstick-before.webp',
    after: '/optimized/compare/lipstick-after.webp',
    beforeLabel: '口红产品素材',
    afterLabel: '品牌分镜成片',
    text: '把静态产品图延展为品牌氛围分镜，建立镜头语言、材质质感和可用于视频生成的视觉脚本。',
  },
];

const gallery = [
  '/optimized/works/235e4a7f-a3f6-4b84-8751-d15e04dd4dd9.webp',
  '/optimized/works/257a62bb-35bc-466d-85a2-1c6009a2f410.webp',
  '/optimized/works/5c9eca4a-a4a9-4222-bc53-21a8c09dd596.webp',
  '/optimized/works/6020bbf5-1fc6-4f21-be2b-588f09498e10.webp',
  '/optimized/works/7b39a618-cbe2-4583-a2df-32c853e270fc.webp',
  '/optimized/works/bbe52faf-7b6c-40af-a4a8-d5af994d3e0a.webp',
];

const portfolioSections = [
  {
    id: 'posters',
    kicker: 'Poster',
    title: '电商营销海报',
    intro: '面向活动、节日营销和品牌传播的竖版海报，强调第一眼吸引力、主题氛围与商业转化信息。',
    images: [
      '/optimized/portfolio/poster/poster-snack.webp',
      '/optimized/portfolio/poster/poster-gift.webp',
      '/optimized/portfolio/poster/poster-toast.webp',
      '/optimized/portfolio/poster/poster-home-plan.webp',
    ],
  },
  {
    id: 'lifestyle-posters',
    kicker: 'Lifestyle',
    title: '商品种草海报',
    intro: '偏向生活方式与产品质感的画面，突出材质、柔性氛围、卖点图标和一眼可读的种草文案。',
    images: [
      '/optimized/portfolio/lifestyle/lifestyle-shoes.webp',
      '/optimized/portfolio/lifestyle/lifestyle-dress.webp',
      '/optimized/portfolio/lifestyle/lifestyle-necklace.webp',
      '/optimized/portfolio/lifestyle/lifestyle-bag.webp',
    ],
  },
  {
    id: 'portraits',
    kicker: 'Portrait',
    title: '真人影像',
    intro: '以真实人物质感为核心，控制光影、妆造、材质与情绪，让 AI 人像更接近商业摄影表达。',
    images: [
      '/optimized/portfolio/portrait/portrait-light.webp',
      '/optimized/portfolio/portrait/portrait-neon.webp',
      '/optimized/portfolio/portrait/portrait-color.webp',
      '/optimized/portfolio/portrait/portrait-fashion.webp',
    ],
  },
  {
    id: 'anime',
    kicker: 'Anime',
    title: '动漫插画',
    intro: '偏向高饱和视觉、镜面反射和角色特写，适合潮流内容、音乐视觉和年轻化活动氛围。',
    images: [
      '/optimized/portfolio/anime/anime-sunflower-glasses.webp',
      '/optimized/portfolio/anime/anime-rainbow-eyes.webp',
      '/optimized/portfolio/anime/anime-blue-glasses.webp',
      '/optimized/portfolio/anime/anime-music-note.webp',
    ],
  },
];

const stats = [
  ['2026.06', '数字媒体艺术本科毕业'],
  ['数字媒体艺术', '福州外语外贸学院 / 本科'],
  ['三等奖', '校级优秀毕业设计'],
  ['AIGC / AR', '视觉创意与交互影像'],
];

const strengths = [
  {
    icon: Palette,
    title: '视觉系统与审美把控',
    text: '能从品牌调性、商品卖点和传播场景出发，建立统一的画面语言，让项目在第一眼就有清晰记忆点。',
  },
  {
    icon: BrainCircuit,
    title: 'AI 辅助创意生产',
    text: '熟悉用 AIGC 参与概念探索、画面生成与效率提升，把 AI 当作设计流程的一部分，而不是单纯效果叠加。',
  },
  {
    icon: ImagePlus,
    title: '扩图 / 重绘 / 替换',
    text: '能使用编辑模型完成扩图、局部重绘、人物替换、背景生成等复杂图片编辑任务。',
  },
  {
    icon: Layers3,
    title: '电商详情与信息设计',
    text: '擅长把复杂配置、功能卖点和消费理由转译成高密度但可阅读的商业页面。',
  },
  {
    icon: Video,
    title: '影像与动态视觉',
    text: '能把静态视觉延展到视频背景、品牌氛围片和动态内容，增强作品集的第一屏记忆点。',
  },
  {
    icon: Workflow,
    title: '从概念到落地',
    text: '能独立推进从创意方向、素材制作、排版细化到最终交付的完整链路。',
  },
];

const aiTags = [
  { icon: ScanSearch, text: '原始素材分析' },
  { icon: Fingerprint, text: '主体识别与保留' },
  { icon: WandSparkles, text: '人物 / 产品入景' },
  { icon: Expand, text: '场景与构图重建' },
  { icon: MonitorUp, text: '商详与分镜落地' },
];

const aiWorkflowSteps = [
  '产品精修',
  '主体抠图 / 洗图',
  '文生背景',
  '产品替换与融合',
  '高清放大',
  '成片输出',
];

const aiReferenceCards = [
  {
    title: '人物服装替换与搭配',
    tag: 'AI Image Retouching',
    image: '/optimized/pdf-ai/ai-page-06.webp',
    text: '以人物素材、服装素材和裤装素材为输入，完成服装替换、搭配重组与人物成片输出。',
  },
  {
    title: '人物动作与姿态再生成',
    tag: 'Pose Rebuild',
    image: '/optimized/pdf-ai/ai-page-07.webp',
    text: '在保持人物识别和服装风格的基础上，重建动作姿态，让静态人物素材形成更有动势的画面。',
  },
  {
    title: '人物替换与姿态保持',
    tag: 'Subject Replacement',
    image: '/optimized/pdf-ai/ai-page-08.webp',
    text: '保留吹风机、姿态和构图逻辑，将人物主体进行替换，形成不同性别人物的商业展示版本。',
  },
  {
    title: '产品 AI 场景适配合成',
    tag: 'Product Scene Adaptation',
    image: '/optimized/pdf-ai/ai-page-11.webp',
    text: '从白底包袋产品出发，生成户外花园环境，再将产品主体融合进光影、景深和场景关系中。',
  },
  {
    title: '商品背景生成与扩图',
    tag: 'Background / Outpainting',
    image: '/optimized/pdf-ai/ai-page-12.webp',
    text: '对原始产品图进行背景生成、边缘融合和画面扩展，使产品从素材图转化为完整商业画面。',
  },
  {
    title: '产品图生成流程与高清输出',
    tag: 'Workflow / Upscale',
    image: '/optimized/pdf-ai/ai-page-15.webp',
    text: '把产品替换、人物融合、工作流节点和高清放大串成可复用流程，用于快速生成产品广告图。',
  },
  {
    title: '文生背景与氛围控制',
    tag: 'Text To Background',
    image: '/optimized/pdf-ai/ai-page-17.webp',
    text: '通过提示词控制场景、材质、光影和产品位置，让单一产品进入符合品牌调性的广告氛围。',
  },
  {
    title: '最终成片与商业落地',
    tag: 'Final Output',
    image: '/optimized/pdf-ai/ai-page-18.webp',
    text: '对生成画面继续处理细节、构图和画质，形成可直接用于作品集展示的最终商业成片。',
  },
];

const webAsset = (src) => src.replace('/optimized/', '/optimized-web/');
const preloadImageUrls = [webAsset('/optimized/portfolio/profile-feature.webp')];

function BorderGlowCard({ children }) {
  const cardRef = useRef(null);

  const handlePointerMove = useCallback((event) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const dx = x - centerX;
    const dy = y - centerY;
    const edgeX = dx === 0 ? Infinity : centerX / Math.abs(dx);
    const edgeY = dy === 0 ? Infinity : centerY / Math.abs(dy);
    const edge = Math.min(Math.max(1 / Math.min(edgeX, edgeY), 0), 1);
    let angle = Math.atan2(dy, dx) * (180 / Math.PI) + 90;
    if (angle < 0) angle += 360;

    card.style.setProperty('--edge-proximity', `${(edge * 100).toFixed(2)}`);
    card.style.setProperty('--cursor-angle', `${angle.toFixed(2)}deg`);
  }, []);

  const handlePointerLeave = useCallback(() => {
    cardRef.current?.style.setProperty('--edge-proximity', '0');
  }, []);

  return (
    <div className="borderGlowCard statCard" ref={cardRef} onPointerMove={handlePointerMove} onPointerLeave={handlePointerLeave}>
      <span className="edgeLight" />
      <div className="borderGlowInner">{children}</div>
    </div>
  );
}

function App() {
  const [heroVideoReady, setHeroVideoReady] = useState(false);

  useEffect(() => {
    const preloadTimer = window.setTimeout(() => {
      preloadImageUrls.forEach((src) => {
        const img = new Image();
        img.decoding = 'async';
        img.src = src;
      });
    }, 350);

    const videoTimer = window.setTimeout(() => {
      setHeroVideoReady(true);
    }, 900);

    return () => {
      window.clearTimeout(preloadTimer);
      window.clearTimeout(videoTimer);
    };
  }, []);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.body.classList.add('siteOpening');

    const openingTimer = window.setTimeout(() => {
      document.body.classList.add('openingDone');
    }, reduceMotion ? 80 : 1850);

    const revealItems = Array.from(document.querySelectorAll('.revealSection, .revealCard, .sectionHead, .showcaseHead'));
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16, rootMargin: '0px 0px -8% 0px' }
    );

    revealItems.forEach((item, index) => {
      item.style.setProperty('--stagger-index', String(index % 8));
      revealObserver.observe(item);
    });

    const parallaxItems = Array.from(document.querySelectorAll('.parallaxFrame'));
    const activeParallaxItems = new Set();
    let ticking = false;

    const updateParallax = () => {
      const viewportHeight = window.innerHeight || 1;
      activeParallaxItems.forEach((item) => {
        const rect = item.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        const progress = (center - viewportHeight / 2) / viewportHeight;
        const offset = Math.max(-1, Math.min(1, progress)) * -18;
        item.style.setProperty('--parallax-y', `${offset.toFixed(2)}px`);
      });
      ticking = false;
    };

    const onScroll = () => {
      if (reduceMotion || ticking) return;
      ticking = true;
      window.requestAnimationFrame(updateParallax);
    };

    const parallaxObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            activeParallaxItems.add(entry.target);
          } else {
            activeParallaxItems.delete(entry.target);
          }
        });
        onScroll();
      },
      { rootMargin: '300px 0px 300px 0px', threshold: 0 }
    );
    parallaxItems.forEach((item) => parallaxObserver.observe(item));

    updateParallax();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      window.clearTimeout(openingTimer);
      revealObserver.disconnect();
      parallaxObserver.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <main>
      <section className="hero" id="home">
        <div className="openingCurtain" aria-hidden="true" />
        {heroVideoReady && (
          <video className="heroVideo" src="/hero-loop-web.mp4" autoPlay muted loop playsInline preload="none" />
        )}
        <div className="grainientHero" aria-hidden="true" />
        <div className="heroOverlay" />
        <nav className="nav shell">
          <a href="#home" className="brand">PORTFOLIO</a>
          <div className="navLinks">
            <a href="#profile">Profile</a>
            <a href="#portfolio">Works</a>
            <a href="#ai">AI Editing</a>
            <a href="#projects">Projects</a>
            <a href="#strengths">Strengths</a>
          </div>
          <a href="#contact" className="contactButton">
            <Mail size={18} />
            <span className="shinyText">联系我</span>
          </a>
        </nav>
        <div className="heroInner shell">
          <h1>
            <span className="heroTitleLine">用 AI 编辑模型重构视觉，</span>
            <span className="heroTitleLine">用品牌设计完成商业表达。</span>
          </h1>
          <div className="heroMeta">
            <span>AI Image Editing</span>
            <span>Brand Campaign</span>
            <span>Video Visual</span>
          </div>
        </div>
        <span className="scrollCue">Scroll</span>
      </section>

      <section className="profile section revealSection" id="profile">
        <div className="shell profileGrid">
          <div className="portrait revealCard parallaxFrame">
            <img src={webAsset('/optimized/portfolio/profile-feature.webp')} alt="AI 真人影像作品代表图" loading="eager" decoding="async" fetchPriority="high" />
          </div>
          <div className="profileCopy">
            <p className="sectionKicker">Profile</p>
            <h2>我是范昊南，一名数字媒体艺术方向的视觉设计师。</h2>
            <p>
              本科就读于福州外语外贸学院数字媒体艺术专业，主修三维建模、三维动画、视频剪辑、数字媒体技术、PS、C4D、达芬奇和 AR 互动设计。我的项目经历覆盖校园活动海报、品牌调研与活动策划、AIGC 视觉创作、三维内容制作、分镜设计和后期剪辑，并曾以多媒体交互艺术装置毕业设计获得校级优秀毕业设计三等奖。
            </p>
            <div className="contactList">
              <span>3263651956@qq.com</span>
              <span>13645517732</span>
            </div>
          </div>
          <div className="statGrid">
            {stats.map(([value, label]) => (
              <BorderGlowCard key={value}>
                <strong>{value}</strong>
                <span>{label}</span>
              </BorderGlowCard>
            ))}
          </div>
        </div>
      </section>

      <section className="portfolio section revealSection" id="portfolio">
        <div className="shell">
          <div className="sectionHead">
            <div>
              <p className="sectionKicker">Portfolio Gallery</p>
              <h2>作品分类</h2>
            </div>
            <p className="sectionIntro">
              从作品集中重新挑选更适合展示的成片，按电商海报、商品种草、真人影像、动漫插画四个方向组织，让浏览者更快理解我的视觉覆盖面。
            </p>
          </div>
          <div className="showcaseStack">
            {portfolioSections.map((section) => (
              <section className="showcaseBlock" id={section.id} key={section.id}>
                <div className="showcaseHead">
                  <p>{section.kicker}</p>
                  <h3>{section.title}</h3>
                  <span>{section.intro}</span>
                </div>
                <div className="showcaseGrid">
                  {section.images.map((src, index) => (
                    <figure className="showcaseCard revealCard parallaxFrame" key={src}>
                      <img src={webAsset(src)} alt={`${section.title}作品 ${index + 1}`} loading="lazy" decoding="async" />
                    </figure>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>

      <section className="aiEditing section revealSection" id="ai">
        <div className="shell">
          <div className="sectionHead">
            <div>
              <p className="sectionKicker">AI Editing</p>
              <h2>AI 编辑模型应用</h2>
            </div>
            <p className="sectionIntro">
              通过 before / after 对比展示扩图、替换、入景、文生背景、高清放大与商业页面落地。
            </p>
          </div>
          <div className="tagRail">
            {aiTags.map(({ icon: Icon, text }) => (
              <span key={text}>
                <Icon size={18} />
                {text}
              </span>
            ))}
          </div>
          <div className="workflowPanel revealCard">
            <div className="workflowHeader">
              <div>
                <p>AI Product Workflow</p>
                <h3>AI 产品图生成流程</h3>
              </div>
              <span>把精修、洗图、文生背景、产品替换、融合与高清放大串成可复用流程，用于快速生成商业产品图。</span>
            </div>
            <div className="workflowSteps">
              {aiWorkflowSteps.map((step, index) => (
                <React.Fragment key={step}>
                  <span>{String(index + 1).padStart(2, '0')} / {step}</span>
                  {index < aiWorkflowSteps.length - 1 && <i />}
                </React.Fragment>
              ))}
            </div>
          </div>
          <div className="aiReferenceGrid">
            {aiReferenceCards.map((item) => (
              <article className="aiReferenceCard revealCard parallaxFrame" key={item.title}>
                <img src={webAsset(item.image)} alt={item.title} loading="lazy" decoding="async" />
                <div>
                  <span>{item.tag}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="projects section revealSection" id="projects">
        <div className="shell">
          <div className="sectionHead">
            <div>
              <p className="sectionKicker">Selected Projects</p>
              <h2>精选项目</h2>
            </div>
            <p className="sectionIntro">
              从品牌主视觉到详情页信息设计，展示我对商业画面、产品卖点和高密度视觉层级的控制。
            </p>
          </div>
          <div className="projectGrid">
            {works.map((work) => (
              <article className={`projectCard revealCard parallaxFrame ${work.span || ''}`} key={work.title}>
                <img src={webAsset(work.image)} alt={work.title} loading="lazy" decoding="async" />
                <div className="projectInfo">
                  <p>{work.tag}</p>
                  <h3>{work.title}</h3>
                  <ArrowUpRight size={24} />
                </div>
              </article>
            ))}
          </div>
          <div className="galleryStrip">
            {gallery.map((src) => (
              <img src={webAsset(src)} alt="作品缩略图" key={src} loading="lazy" decoding="async" />
            ))}
          </div>
        </div>
      </section>

      <section className="strengths section revealSection" id="strengths">
        <div className="shell">
          <div className="sectionHead">
            <div>
              <p className="sectionKicker">Strengths</p>
              <h2>个人优势</h2>
            </div>
            <p className="sectionIntro">
              我把视觉设计、AI 生成和商业页面落地放在同一个流程里处理，重视画面完成度，也重视项目能否真正使用。
            </p>
          </div>
          <div className="strengthGrid">
            {strengths.map(({ icon: Icon, title, text }) => (
              <article className="strengthCard revealCard" key={title}>
                <Icon size={28} />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="closing section revealSection" id="contact">
        <div className="closingInner shell">
          <Sparkles size={34} />
          <p className="sectionKicker">Contact</p>
          <h2>期待把下一次视觉表达，做得更准确，也更有力量。</h2>
          <div className="closingContacts">
            <div className="closingContact">
              <span>邮箱</span>
              <strong>3263651956@qq.com</strong>
            </div>
            <div className="closingContact">
              <span>电话</span>
              <strong>13645517732</strong>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
