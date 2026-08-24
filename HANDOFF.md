# FixCraft — 交接文档

## 项目概览
- **品牌名**: FixCraft LLC
- **品类**: Home Repair Accessories（家庭维修辅助工具）
- **域名**: https://fixcraft.com（未绑定）
- **技术栈**: Next.js 16.3 (App Router) + TypeScript + Tailwind CSS v4 + Framer Motion + Zustand + lucide-react
- **项目路径**: E:\web\web37
- **当前状态**: 100个静态页面，build通过，49项审计全部PASS

## 设计系统
- **配色**: Deep Teal #0D3B3B / Amber Gold #FFB627 / Flame Orange #E85D04 / Fog White #F4F1EC / Charcoal #0A2A2A
- **字体**: Familjen Grotesk (display) + Manrope (body)
- **动画**: Framer Motion — fade-in, stagger, parallax hero, hover lift

## 分类（6个）
| slug | name | icon | 产品数 |
|---|---|---|---|
| measuring-tools | Measuring & Marking | Ruler | 13 |
| drilling-aids | Drilling & Positioning | Drill | 13 |
| screw-organizers | Tool Storage | Boxes | 13 |
| tool-belts | Tool Belts & Pouches | Briefcase | 11 |
| magnetic-trays | Magnetic Parts Trays | Magnet | 13 |
| repair-kits | Home Repair Kits | Wrench | 13 |

## 产品数据
- **总数**: 76个真实产品
- **来源**: kctool.com, wihatools.com, crawfordtool.com（Shopify stores）
- **图片**: 303张全部本地化到 `public/images/products/`
- **Hero图片**: 3张本地化到 `public/images/hero/`
- **无外部CDN依赖**: next.config.ts remotePatterns已清空
- **$3.99-$6.99商品**: Vim Tools MRRL1 Rail Lifter $5.91 (magnetic-trays分类)
- **每产品**: 2+张图片, 3个变体(部分unavailable), 完整描述, 3-4个features

## 文件结构
```
src/
├── app/
│   ├── layout.tsx          # 根布局，字体，Header/Footer/CartDrawer/CookieBanner/Toast
│   ├── page.tsx            # 首页（8个区段）
│   ├── globals.css         # CSS变量 + keyframes + 工具类
│   ├── icon.svg            # Favicon
│   ├── not-found.tsx       # 404页
│   ├── sitemap.ts          # 自动生成sitemap
│   ├── shop/page.tsx       # Shop页（分类筛选+排序）
│   ├── product/[slug]/page.tsx  # 产品详情（generateStaticParams）
│   ├── cart/page.tsx       # 购物车页
│   ├── checkout/
│   │   ├── page.tsx        # 3步结账表单
│   │   └── confirmation/page.tsx  # 订单确认页
│   ├── auth/
│   │   ├── login/page.tsx
│   │   └── register/page.tsx
│   ├── policies/           # 9个政策页
│   │   ├── shipping/
│   │   ├── returns/        # 7天退货
│   │   ├── refund/
│   │   ├── privacy/        # CCPA合规
│   │   ├── terms/          # JAMS仲裁+特拉华法律
│   │   ├── warranty/       # 电子1年/非电子90天
│   │   ├── cookie/
│   │   ├── prop65/         # 加州Prop 65
│   │   └── accessibility/  # WCAG 2.1 AA
│   ├── about/page.tsx
│   ├── contact/page.tsx
│   └── faq/page.tsx
├── components/
│   ├── layout/             # Header, Footer, CartDrawer, CookieBanner, ToastContainer
│   ├── home/               # Hero, TrustBar, CategoryTiles, FeaturedProducts, ContentGuide, BrandProof, BrandStory, Newsletter
│   ├── product/            # ProductCard, ProductDetail, ShopContent
│   ├── cart/               # CartPageContent
│   ├── checkout/           # CheckoutContent
│   ├── auth/               # LoginContent, RegisterContent
│   ├── policies/           # PolicyPage (共享组件)
│   ├── about/              # AboutContent
│   ├── contact/            # ContactContent
│   ├── faq/                # FAQContent
│   ├── payment/            # PaymentIcons (7个SVG)
│   ├── animations/         # FadeIn, StaggerContainer, StaggerItem
│   └── ui/                 # SectionTitle
├── config/
│   └── site.ts             # 站点配置 + 分类定义 + navLinks + policyLinks
└── lib/
    ├── types.ts            # Product, ProductVariant, CartItem, Category
    ├── utils.ts            # cn(), formatPrice(), slugify(), cleanDescription()
    ├── store.ts            # Zustand cart store + toast store
    └── data/
        └── products.ts     # 76个产品 + helper functions
```

## 公司信息（占位符，部署后替换）
- **公司名**: FixCraft LLC
- **地址**: 1201 Orange Street, Suite 600, Wilmington, DE 19801
- **邮箱**: support@fixcraft.com
- **电话**: +1 (302) 555-0147

## 合规要点
- 退货窗口: **7天**（不是30天）
- 保修: 电子1年，非电子90天
- Terms: JAMS仲裁，集体诉讼豁免，特拉华法律
- Privacy: CCPA合规，Do Not Sell My Info链接
- Prop 65: 加州化学品警告
- Footer: Do Not Sell / Prop 65 / Cookie Policy / Accessibility
- 无社交媒体按钮
- 支付图标: 7个SVG（Visa/MC/AmEx/PayPal/ApplePay/GooglePay/Discover）
- 无demo/development文字

## API接口预留（无后端实现）
- `POST /api/auth/login` — 登录
- `POST /api/auth/register` — 注册
- `POST /api/checkout` — 结账
- `POST /api/newsletter` — 订阅

## 待部署后替换
- [ ] 公司注册名和地址
- [ ] 支付网关API密钥
- [ ] 邮件服务配置（SMTP）
- [ ] Google Analytics ID
- [ ] Facebook Pixel ID
- [ ] 域名DNS指向
- [ ] SSL证书
- [ ] 客服电话和邮箱
- [ ] metadataBase in layout.tsx

## 审计脚本
```bash
node scripts/final-audit.mjs    # 49项合规审计
node scripts/full-audit.mjs     # 产品分类明细
```

## 常用命令
```bash
npm run dev      # 开发服务器
npm run build    # 生产构建
npm run lint     # ESLint
```

## 已知限制
1. 产品数据来自3个Shopify工具店（kctool/wihatools/crawfordtool），品类偏专业工具
2. tool-belts分类只有11个产品（其他分类13个）
3. 部分产品图片是从Shopify CDN下载的，版权归属原始店铺
4. 无真实后端 — 登录/注册/结账表单POST到不存在的API端点
5. 无真实支付处理 — 结账是前端模拟
6. metadataBase未设置（build时有warning）

## 站点规则（每个新网站都要遵循）
1. 上一个$3.99-$6.99商品
2. 删除社媒按钮
3. 退货7天（不是30天）
4. 产品数最少70个
5. 分类分配均匀
6. 产品图片和产品信息高度相关
7. 图片本地化
