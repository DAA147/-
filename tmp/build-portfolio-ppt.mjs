import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const toolPath = 'C:/Users/32636/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/@oai/artifact-tool/dist/artifact_tool.mjs';
const { Presentation, PresentationFile } = await import(pathToFileURL(toolPath).href);

const root = process.cwd();
const assetDir = path.join(root, 'tmp', 'ppt-assets');
const outDir = path.join(root, 'outputs');
await fs.mkdir(outDir, { recursive: true });

const W = 1280;
const H = 720;
const C = {
  bg: '#030508',
  panel: '#070B10',
  panel2: '#0B1017',
  text: '#F4F7FB',
  muted: '#AEB7C5',
  dim: '#6F7A86',
  cyan: '#82EAFF',
  line: '#22303B',
};

async function imageBytes(name) {
  const bytes = await fs.readFile(path.join(assetDir, `${name}.jpg`));
  return bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength);
}

function text(slide, value, left, top, width, height, opts = {}) {
  const box = slide.shapes.add({
    geometry: 'textbox',
    position: { left, top, width, height },
    fill: 'none',
    line: { style: 'solid', fill: 'none', width: 0 },
  });
  box.text = value;
  box.text.style = {
    fontFace: 'Microsoft YaHei',
    fontSize: opts.size || 20,
    bold: Boolean(opts.bold),
    color: opts.color || C.text,
    alignment: opts.align || 'left',
  };
  return box;
}

function panel(slide, left, top, width, height, fill = C.panel, line = C.line) {
  return slide.shapes.add({
    geometry: 'rect',
    position: { left, top, width, height },
    fill,
    line: { style: 'solid', fill: line, width: 1 },
  });
}

async function img(slide, name, left, top, width, height, fit = 'cover') {
  return slide.images.add({
    blob: await imageBytes(name),
    contentType: 'image/jpeg',
    alt: name,
    fit,
    position: { left, top, width, height },
  });
}

function base(presentation) {
  const slide = presentation.slides.add();
  slide.background.fill = C.bg;
  panel(slide, 0, 0, W, H, C.bg, C.bg);
  panel(slide, 0, H - 92, W, 92, '#020305', '#020305');
  text(slide, 'FAN HAONAN PORTFOLIO', 64, 660, 330, 20, { size: 12, bold: true, color: C.dim });
  text(slide, 'VISUAL / AI / BRAND DESIGNER', 900, 660, 310, 20, { size: 12, color: C.dim, align: 'right' });
  return slide;
}

function kicker(slide, value, left = 64, top = 58) {
  text(slide, value.toUpperCase(), left, top, 480, 26, { size: 13, bold: true, color: C.cyan });
}

function title(slide, value, left = 64, top = 94, width = 760, height = 100, size = 46) {
  text(slide, value, left, top, width, height, { size, bold: true });
}

function body(slide, value, left, top, width, height, size = 18) {
  text(slide, value, left, top, width, height, { size, color: C.muted });
}

async function four(slide, names, top = 188) {
  const left = 64;
  const gap = 18;
  const width = 1152;
  const height = 420;
  const itemW = (width - gap * 3) / 4;
  for (let i = 0; i < names.length; i++) {
    const x = left + i * (itemW + gap);
    panel(slide, x, top, itemW, height, '#05080D');
    await img(slide, names[i], x, top, itemW, height);
  }
}

async function compare(slide, before, after, left, top, width, height, name, desc) {
  const gap = 14;
  const iw = (width - gap) / 2;
  panel(slide, left, top, iw, height, '#05080D');
  panel(slide, left + iw + gap, top, iw, height, '#05080D');
  await img(slide, before, left, top, iw, height - 46);
  await img(slide, after, left + iw + gap, top, iw, height - 46);
  text(slide, 'Before', left + 16, top + height - 34, 100, 22, { size: 14, color: C.muted });
  text(slide, 'After', left + iw + gap + 16, top + height - 34, 100, 22, { size: 14, color: C.muted });
  text(slide, name, left, top + height + 22, width, 30, { size: 23, bold: true });
  body(slide, desc, left, top + height + 58, width, 52, 15);
}

const deck = Presentation.create({ slideSize: { width: W, height: H } });

{
  const s = base(deck);
  await img(s, 'cover_lipstick', 600, 0, 680, 720);
  panel(s, 0, 0, W, H, { color: C.bg, transparency: 26000 }, 'none');
  kicker(s, '范昊南 / VISUAL DESIGNER / AI DESIGNER / BRAND DESIGNER', 64, 248);
  title(s, '用 AI 编辑模型重构视觉，用品牌设计完成商业表达。', 64, 292, 840, 150, 52);
  body(s, 'AI Image Editing   |   Brand Campaign   |   Video Visual', 64, 474, 640, 32, 20);
}

{
  const s = base(deck);
  await img(s, 'profile', 64, 92, 306, 496);
  kicker(s, 'Profile', 430, 96);
  title(s, '视觉设计师，也在用 AI 编辑模型拓展商业视觉的生产边界。', 430, 132, 560, 150, 42);
  body(s, '作品包含科技产品、电商详情页、品牌活动视觉、人物与场景编辑、AI 背景生成和影视动态增强。关注的不只是生成一张图，而是把扩图、替换、重绘、修复和品牌风格控制接入真实设计流程。', 430, 320, 575, 130, 20);
  const stats = [['30+', '视觉与 AI 编辑作品'], ['5', 'AI 编辑模型能力'], ['AIGC', '创意生产流程'], ['Video', '影视动态素材']];
  stats.forEach(([v, l], i) => {
    const x = 1032;
    const y = 96 + i * 116;
    panel(s, x, y, 184, 88, '#0B080C');
    text(s, v, x + 20, y + 14, 140, 34, { size: 28, bold: true });
    text(s, l, x + 20, y + 54, 140, 22, { size: 13, color: C.muted });
  });
}

{
  const s = base(deck);
  kicker(s, 'Selected Projects');
  title(s, '精选项目', 64, 92, 360, 64, 48);
  body(s, '从品牌主视觉到详情页信息设计，展示对商业画面、产品卖点和高密度视觉层级的控制。', 500, 106, 600, 50, 18);
  await img(s, 'work_hyperx', 64, 196, 560, 352);
  await img(s, 'work_loreal', 656, 196, 560, 352);
  text(s, 'HyperX 游戏本视觉战役', 88, 500, 360, 40, { size: 28, bold: true });
  text(s, "L'Oreal Men Expert 品牌内容", 680, 500, 410, 40, { size: 28, bold: true });
}

{
  const s = base(deck);
  kicker(s, 'Poster');
  title(s, '海报作品', 64, 92, 360, 64, 48);
  body(s, '电商活动、节日营销和品牌视觉海报，强调第一眼吸引力、主题氛围和商业转化信息。', 500, 106, 620, 50, 18);
  await four(s, ['poster_snack', 'poster_gift', 'poster_toast', 'poster_home']);
}

{
  const s = base(deck);
  kicker(s, 'Lifestyle');
  title(s, '商品种草海报', 64, 92, 420, 64, 48);
  body(s, '面向抖音电商和生活方式消费场景，突出产品质感、柔性氛围、卖点图标和一眼可读的种草文案。', 500, 106, 650, 50, 18);
  await four(s, ['life_shoes', 'life_dress', 'life_necklace', 'life_bag']);
}

{
  const s = base(deck);
  kicker(s, 'Portrait');
  title(s, '真人影像', 64, 92, 360, 64, 48);
  body(s, '以真实人物质感为核心，控制光影、妆造、材质与情绪，让 AI 人像更接近商业摄影表达。', 500, 106, 650, 50, 18);
  await four(s, ['portrait_light', 'portrait_neon', 'portrait_color', 'portrait_fashion']);
}

{
  const s = base(deck);
  kicker(s, 'Anime');
  title(s, '动漫插画', 64, 92, 360, 64, 48);
  body(s, '偏向高饱和视觉、镜面反射和角色特写，适合潮流内容、音乐视觉和年轻化活动氛围。', 500, 106, 620, 50, 18);
  await four(s, ['anime_1', 'anime_2', 'anime_3', 'anime_4']);
}

{
  const s = base(deck);
  kicker(s, 'AI Editing Workflow');
  title(s, 'AI 产品图生成流程', 64, 92, 520, 64, 46);
  body(s, '把精修、洗图、文生背景、产品替换、融合与高清放大串成可复用流程，用于快速生成商业产品图。', 64, 164, 670, 56, 19);
  ['产品精修', '主体抠图 / 洗图', '文生背景', '产品替换与融合', '高清放大', '成片输出'].forEach((step, i) => {
    const x = 64 + i * 188;
    panel(s, x, 270, 160, 86, i % 2 ? '#090D14' : '#071018');
    text(s, String(i + 1).padStart(2, '0'), x + 18, 288, 45, 26, { size: 18, bold: true, color: C.cyan });
    text(s, step, x + 18, 326, 120, 24, { size: 16 });
  });
  await four(s, ['flow_scene', 'flow_workflow', 'flow_bg', 'flow_upscale'], 404);
}

{
  const s = base(deck);
  kicker(s, 'Before / After');
  title(s, '编辑模型应用对比', 64, 92, 520, 64, 46);
  await compare(s, 'bag_before', 'bag_after', 64, 185, 520, 250, '商品场景生成', '把白底商品图放入完整花卉场景，重建光影、景深与广告构图。');
  await compare(s, 'dryer_before', 'dryer_after', 664, 185, 520, 250, '人物替换与姿态保持', '保留产品和持握姿态，将主体从女性替换为男性并统一商业人像质感。');
}

{
  const s = base(deck);
  kicker(s, 'Before / After');
  title(s, '商业落地与影像化', 64, 92, 520, 64, 46);
  await compare(s, 'bottle_before', 'bottle_after', 64, 185, 520, 250, '亚马逊 A+ 视觉落地', '从单个产品图出发，完成使用场景、卖点图标和横幅版式设计。');
  await compare(s, 'lip_before', 'lip_after', 664, 185, 520, 250, '品牌分镜与影像化', '把静态产品图延展为品牌氛围分镜，形成可用于视频生成的视觉脚本。');
}

{
  const s = base(deck);
  kicker(s, 'Strengths');
  title(s, '个人优势', 64, 92, 360, 64, 48);
  const cards = [
    ['视觉系统与审美把控', '从品牌调性、商品卖点和传播场景出发，建立统一画面语言。'],
    ['AI 辅助创意生产', '将 AIGC 接入概念探索、画面生成与效率提升。'],
    ['扩图 / 重绘 / 替换', '完成扩图、局部重绘、人物替换和背景生成等复杂编辑任务。'],
    ['电商详情与信息设计', '把复杂配置、卖点和消费理由转译成清晰商业页面。'],
    ['影像与动态视觉', '把静态视觉延展到视频背景、品牌氛围片和动态内容。'],
    ['从概念到落地', '推进创意方向、素材制作、排版细化到最终交付。'],
  ];
  cards.forEach(([head, desc], i) => {
    const x = 64 + (i % 3) * 386;
    const y = 190 + Math.floor(i / 3) * 170;
    panel(s, x, y, 354, 132, C.panel);
    text(s, head, x + 24, y + 24, 290, 32, { size: 22, bold: true });
    text(s, desc, x + 24, y + 68, 292, 48, { size: 15, color: C.muted });
  });
}

{
  const s = base(deck);
  kicker(s, 'Contact', 590, 214);
  text(s, '期待把下一次视觉表达，做得更准确，也更有力量。', 170, 250, 940, 120, { size: 48, bold: true, align: 'center' });
  panel(s, 330, 430, 620, 86, '#061116', C.cyan);
  text(s, '邮箱', 370, 452, 80, 22, { size: 15, bold: true, color: C.cyan });
  text(s, '3263651956@qq.com', 370, 480, 270, 28, { size: 20, bold: true });
  text(s, '电话', 690, 452, 80, 22, { size: 15, bold: true, color: C.cyan });
  text(s, '13645517732', 690, 480, 180, 28, { size: 20, bold: true });
}

for (const [index, slide] of deck.slides.items.entries()) {
  const stem = `slide-${String(index + 1).padStart(2, '0')}`;
  const png = await deck.export({ slide, format: 'png', scale: 1 });
  await fs.writeFile(path.join(outDir, `${stem}.png`), new Uint8Array(await png.arrayBuffer()));
}

const montage = await deck.export({ format: 'webp', montage: true, scale: 1 });
await fs.writeFile(path.join(outDir, 'portfolio-ppt-preview.webp'), new Uint8Array(await montage.arrayBuffer()));

const pptx = await PresentationFile.exportPptx(deck);
await pptx.save(path.join(outDir, 'fanhaonan-ai-portfolio.pptx'));
