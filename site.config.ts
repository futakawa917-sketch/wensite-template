// ┌──────────────────────────────────────────────────────┐
// │ 🔧 SETUP REQUIRED: フォーク後に必ず書き換えてください   │
// │ 「TODO_REPLACE」で検索すると書き換え必須箇所が見つかります │
// └──────────────────────────────────────────────────────┘

export const siteConfig = {
  // === 基本情報 === [TODO_REPLACE: 必須]
  name: "不動産買取相談ナビ",
  description: "古い家・空き家・訳あり物件もそのまま買取。仲介手数料0円、最短3日で現金化。まずは無料査定をご利用ください。",
  url: "https://wensite-chi.vercel.app", // TODO_REPLACE: デプロイ先のURL

  // === 画像 ===
  heroImage: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1920&q=80",
  staffImage: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&q=80",
  worriesImage: "https://images.unsplash.com/photo-1590650516494-0c8e4a4dd67e?w=800&q=80",

  // === お客様の声 ===
  testimonials: [
    {
      name: "T.S様",
      age: "60代",
      area: "埼玉県",
      photo: "https://images.unsplash.com/photo-1589156229687-496a31ad1d1f?w=200&q=80",
      property: "築45年の戸建て",
      text: "相続した実家をどうすればいいか悩んでいました。他社では「古すぎて扱えない」と断られましたが、こちらは親身に対応してくれて、2週間で売却完了。感謝しています。",
    },
    {
      name: "M.K様",
      age: "50代",
      area: "千葉県",
      photo: "https://images.unsplash.com/photo-1619946794135-5bc917a27793?w=200&q=80",
      property: "空き家（残置物あり）",
      text: "家の中に荷物が大量に残っていたのですが、そのままの状態で買い取っていただけました。片付ける手間もなく、本当に助かりました。",
    },
    {
      name: "Y.N様",
      age: "40代",
      area: "東京都",
      photo: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=200&q=80",
      property: "共有名義のマンション",
      text: "離婚に伴う売却で急いでいました。共有名義の複雑な手続きも全てサポートしていただき、最短で現金化できました。対応も丁寧で安心でした。",
    },
  ],

  // === テーマカラー ===
  colors: {
    primary: "#1a1a1a",     // メインカラー（ブラック）
    primaryHover: "#333333",
    accent: "#c8102e",      // アクセントカラー（レッド）
    accentHover: "#a50d24",
    bg: "#F1F1EF",          // 背景（ベージュグレー）
    bgWhite: "#ffffff",
  },

  // === トップページ ===
  hero: {
    title: "その家、\nそのまま買い取ります。",
    subtitle: "古い家・空き家・訳あり物件もOK。リフォーム不要・仲介手数料0円。最短3日で現金化できます。",
    ctaText: "無料で査定する",
  },

  // === 信頼要素 ===
  trustPoints: [
    { icon: "🏚️", title: "ボロ家・空き家OK", description: "築年数・状態を問わず買取します" },
    { icon: "💰", title: "仲介手数料0円", description: "当社が直接買取。余計な費用なし" },
    { icon: "⚡", title: "最短3日で現金化", description: "スピード査定・即日回答も可能" },
    { icon: "🔒", title: "秘密厳守", description: "近隣に知られず売却できます" },
  ],

  // === CTA（問い合わせ導線） === [TODO_REPLACE: 必須]
  cta: {
    phone: "0120-000-0000",        // TODO_REPLACE: 電話番号
    lineUrl: "https://line.me/R/", // TODO_REPLACE: LINE公式アカウントURL
    lineId: "@example",            // TODO_REPLACE: LINE ID
    email: "info@example.com",     // TODO_REPLACE: メールアドレス
  },

  // === お問い合わせフォーム ===
  contactForm: {
    title: "無料買取査定・ご相談",
    fields: [
      { name: "name", label: "お名前", type: "text", required: true },
      { name: "phone", label: "電話番号", type: "tel", required: true },
      { name: "email", label: "メールアドレス", type: "email", required: false },
      { name: "propertyType", label: "物件種別", type: "select", required: true,
        options: ["マンション", "戸建て", "土地", "ビル・商業施設", "その他"] },
      { name: "area", label: "物件所在地", type: "text", required: true },
      { name: "message", label: "ご相談内容", type: "textarea", required: false },
    ],
  },

  // === 記事自動生成 ===
  articles: {
    // キーワード戦略: ロングテール × 検索意図別に設計
    topicsPool: [
      // === 売却フロー系（検索意図: Know） ===
      "マンション売却の流れと注意点【完全ガイド】",
      "戸建て売却の手順｜初めてでも失敗しない7ステップ",
      "土地売却の流れと費用｜知らないと損する注意点",
      "不動産売却の必要書類一覧｜準備チェックリスト付き",
      "不動産売却の媒介契約3種類｜どれを選ぶべき？",
      // === 税金・費用系（検索意図: Know） ===
      "不動産売却にかかる税金まとめ｜計算方法と節税対策",
      "不動産売却の確定申告ガイド｜必要書類と手順",
      "3000万円特別控除とは？適用条件と注意点",
      "不動産売却の仲介手数料｜計算方法と値引き交渉術",
      "不動産売却時の譲渡所得税｜税率と計算シミュレーション",
      // === 状況別（検索意図: Do） ===
      "相続した家を売る方法｜税金・手続き・注意点まとめ",
      "住宅ローンが残っている家は売れる？｜オーバーローン対策",
      "離婚時の不動産売却ガイド｜財産分与と注意点",
      "空き家を売却するメリットとデメリット｜放置リスクも解説",
      "任意売却とは？競売との違いとメリット・デメリット",
      "築30年以上の古い家を売る方法｜売却戦略と注意点",
      "共有名義の不動産を売却する方法｜同意が取れない場合は？",
      // === 比較・選び方系（検索意図: Compare） ===
      "不動産仲介と買取の違い｜メリット・デメリット比較",
      "不動産一括査定のメリットと注意点｜失敗しない使い方",
      "大手vs地元｜不動産会社の選び方ガイド",
      "リフォームしてから売るべき？費用対効果を徹底検証",
      // === エリア系（検索意図: Do/Local） ===
      "東京で不動産を高く売る方法｜エリア別の相場と戦略",
      "地方の不動産が売れない？｜売却を成功させる5つの対策",
      // === トレンド系 ===
      "2026年の不動産市場予測｜売り時はいつ？",
      "不動産売却とインボイス制度｜個人への影響を解説",
      "相続登記の義務化で何が変わる？｜対応すべきポイント",
      // === 初心者向け（検索意図: Know） ===
      "不動産査定の種類と選び方｜AI査定は信頼できる？",
      "不動産売却で後悔しないための10のチェックポイント",
      "はじめての不動産売却｜よくある質問20選",
      "不動産売却にかかる期間｜平均と早く売るコツ",
    ],
    wordsPerArticle: 3000,
    // SEO設定
    seo: {
      targetKeywords: ["不動産売却", "マンション売却", "家を売る", "不動産査定", "土地売却"],
      internalLinkCta: "無料査定はこちら",
      ctaUrl: "/contact",
    },
  },

  // === トピッククラスタ ===
  topicCluster: {
    pillar: { slug: "pillar-fudosan-kaitori-guide", title: "不動産買取完全ガイド" },
    clusters: [
      { topic: "売却の流れ", articles: ["mansion-baikyaku-nagare", "2026-04-13-kodate-baikyaku-tejun"] },
      { topic: "税金・控除", articles: ["fudosan-baikyaku-zeikin-matome", "2026-04-14-3000man-tokubetsu-kojo"] },
    ],
  },

  // === 買取実績 ===
  results: [
    {
      image: "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=600&q=80",
      type: "空き家",
      area: "埼玉県所沢市",
      size: "4DK / 85m²（築42年）",
      price: "680万円",
      period: "5日",
    },
    {
      image: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=600&q=80",
      type: "古家付き土地",
      area: "千葉県柏市",
      size: "3DK / 72m²（築48年）",
      price: "520万円",
      period: "7日",
    },
    {
      image: "https://images.unsplash.com/photo-1592595896616-c37162298647?w=600&q=80",
      type: "戸建て",
      area: "神奈川県相模原市",
      size: "4LDK / 98m²（築35年）",
      price: "1,280万円",
      period: "3日",
    },
    {
      image: "https://images.unsplash.com/photo-1588880331179-bc9b93a8cb5e?w=600&q=80",
      type: "空き家",
      area: "東京都八王子市",
      size: "3DK / 68m²（築50年）",
      price: "430万円",
      period: "4日",
    },
    {
      image: "https://images.unsplash.com/photo-1449844908441-8829872d2607?w=600&q=80",
      type: "戸建て",
      area: "茨城県つくば市",
      size: "5DK / 110m²（築38年）",
      price: "890万円",
      period: "6日",
    },
    {
      image: "https://images.unsplash.com/photo-1598228723793-52759bba239c?w=600&q=80",
      type: "古家付き土地",
      area: "群馬県高崎市",
      size: "3K / 62m²（築55年）",
      price: "350万円",
      period: "3日",
    },
  ],

  // === 選ばれる理由 ===
  reasons: [
    {
      number: "01",
      title: "どんな物件でも買取OK",
      description: "築古・空き家・残置物あり・訳あり物件など、他社で断られた物件でも買取可能です。リフォーム不要でそのままの状態でお引き受けします。",
    },
    {
      number: "02",
      title: "仲介手数料0円",
      description: "当社が直接買取するため、仲介手数料は一切かかりません。売却にかかる余計な費用を最大限カットできます。",
    },
    {
      number: "03",
      title: "最短3日で現金化",
      description: "査定から契約・お振込みまで最短3日。急ぎで現金が必要な方、早く手放したい方にも対応いたします。",
    },
    {
      number: "04",
      title: "全国対応・出張査定無料",
      description: "北海道から沖縄まで全国どこでも対応。現地調査・出張査定はもちろん無料です。",
    },
    {
      number: "05",
      title: "秘密厳守で安心",
      description: "近隣に知られることなく売却が可能です。プライバシーを最大限に配慮した対応をお約束します。",
    },
  ],

  // === 買取対象 ===
  targetProperties: [
    "築30年以上の古い家",
    "長期間放置された空き家",
    "残置物・ゴミが残った物件",
    "再建築不可の物件",
    "事故物件・訳あり物件",
    "共有名義の不動産",
    "相続した遠方の実家",
    "ローン残債がある物件",
  ],

  // === FAQ ===
  faq: [
    {
      question: "本当にどんな物件でも買い取ってもらえますか？",
      answer: "はい、築年数や物件の状態は問いません。築50年以上の古い物件、長期間空き家の物件、残置物がある物件など、他社で断られた物件でも買取実績がございます。まずはお気軽にご相談ください。",
    },
    {
      question: "査定にはどのくらい時間がかかりますか？",
      answer: "AI買取診断であれば、5つの質問に答えるだけで即時に概算価格をお出しします。正式な査定は、物件の情報をいただいてから最短即日〜3営業日以内にご提示いたします。",
    },
    {
      question: "査定だけでも大丈夫ですか？費用はかかりますか？",
      answer: "もちろん査定のみでも大丈夫です。査定・相談は完全無料で、費用は一切かかりません。査定後に売却を見送っていただいても構いません。",
    },
    {
      question: "仲介との違いはなんですか？",
      answer: "仲介は買い手を探す方式のため、売却まで3〜6ヶ月かかり、仲介手数料（売却価格の約3%+6万円）が必要です。当社の買取は、直接買い取るため最短3日で現金化でき、仲介手数料も0円です。",
    },
    {
      question: "住宅ローンが残っていても売れますか？",
      answer: "売却可能です。売却代金でローンを完済できるケースが多く、万が一残債が残る場合も、金融機関との調整をサポートいたします。まずは現在のローン残高と合わせてご相談ください。",
    },
    {
      question: "遠方に住んでいますが対応してもらえますか？",
      answer: "全国対応しております。遠方にお住まいの方でも、お電話・メール・LINEでのやり取りで進めることが可能です。契約時も郵送対応ができるため、現地にお越しいただく必要はありません。",
    },
    {
      question: "近隣に知られずに売却できますか？",
      answer: "はい、秘密厳守で対応いたします。当社が直接買取するため、不動産ポータルサイトへの掲載や看板設置は一切ありません。近隣に知られることなく売却が完了します。",
    },
    {
      question: "残置物や家具がそのままでも大丈夫ですか？",
      answer: "はい、残置物はそのままで構いません。家具・家電・生活用品が残った状態でも買取いたします。撤去費用を別途請求することもございません。",
    },
  ],

  // === 売却の流れ ===
  steps: [
    { number: "01", title: "無料相談", description: "お電話・LINE・フォームからお気軽にご相談ください" },
    { number: "02", title: "現地調査・査定", description: "スタッフが現地を確認し、最短即日で査定額を提示" },
    { number: "03", title: "買取価格の提示", description: "ご納得いただける価格をご提示。仲介手数料は一切なし" },
    { number: "04", title: "契約・現金化", description: "最短3日で現金をお振込み。残置物もそのままでOK" },
  ],

  // === ナビゲーション ===
  nav: [
    { label: "ホーム", href: "/" },
    { label: "AI買取診断", href: "/diagnosis" },
    { label: "コラム", href: "/articles" },
    { label: "無料査定", href: "/contact" },
  ],

  // === フッター === [TODO_REPLACE: 必須]
  footer: {
    companyName: "株式会社サンプル", // TODO_REPLACE
    address: "東京都渋谷区...",      // TODO_REPLACE
  },

  // === 会社情報（E-E-A-T / 特商法 / プラポリ用） === [TODO_REPLACE: 必須]
  company: {
    name: "株式会社サンプル",                // TODO_REPLACE
    representative: "代表取締役 山田 太郎",  // TODO_REPLACE
    established: "2020年4月",               // TODO_REPLACE
    capital: "1,000万円",                   // TODO_REPLACE
    address: "〒150-0001 東京都渋谷区...",  // TODO_REPLACE
    phone: "0120-000-0000",                // TODO_REPLACE
    email: "info@example.com",             // TODO_REPLACE
    license: "宅地建物取引業免許 国土交通大臣(X)第XXXXX号", // TODO_REPLACE
    business: "不動産買取業、不動産売買の仲介業、不動産コンサルティング業", // TODO_REPLACE
    privacyPolicyUpdated: "2026-04-15",
    lawUpdated: "2026-04-15",
  },
} as const;

export type SiteConfig = typeof siteConfig;
