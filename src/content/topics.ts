import {
  BarChart2,
  BookOpen,
  Briefcase,
  Dna,
  Globe,
  GraduationCap,
  HardHat,
  HeartCrack,
  HeartHandshake,
  History,
  Home,
  Lightbulb,
  Megaphone,
  MessageSquare,
  Scale,
  ShieldAlert,
  TrendingDown,
  TrendingUp,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import type { TopicSlug } from "./topicIndex";

export type Tone = "purple" | "blue" | "amber" | "rose" | "green" | "orange" | "teal";

export interface CardItem {
  icon?: LucideIcon;
  tone?: Tone;
  title: string;
  body?: string;
  list?: string[];
}

export type Block =
  /** Kart ızgarası. `accent`: renkli kenarlık ve başlık; `inline`: ikon solda, tek sütun. */
  | { type: "cards"; columns: 1 | 2 | 3; variant?: "default" | "accent" | "inline"; items: CardItem[] }
  /** Numaralı maddeler */
  | { type: "steps"; items: { title: string; body: string }[] }
  /** Büyük etiketli dönüm noktaları (ör. "1950'ler") */
  | { type: "milestones"; items: { label: string; body: string; tone: Tone }[] }
  /** Yıl balonlu dikey zaman çizelgesi */
  | { type: "timeline"; items: { year: string; title: string; body: string; tone: Tone }[] }
  | { type: "quote"; text: string; attribution?: string; note?: string }
  | { type: "callout"; variant: "plain" | "muted" | "highlight"; title?: string; body: string }
  /** Kaynaklı sayısal göstergeler */
  | { type: "figures"; items: { value: string; label: string; source: string }[] };

export interface Section {
  heading?: string;
  intro?: string;
  blocks: Block[];
}

export interface Topic {
  slug: TopicSlug;
  /** Sayfa başlığı (h1) ve <title> */
  title: string;
  badge: string;
  lead: string;
  /** Arama motorları ve paylaşım kartları için açıklama */
  description: string;
  /** Ana sayfadaki konu kartı */
  card: { icon: LucideIcon; tone: Tone; description: string };
  sections: Section[];
  sources: { label: string; url: string }[];
  /** Konuyla ilgili alıştırmalar: quiz seti id'si, flashcard kategorisi, senaryolar */
  practice: { quizSetId?: string; flashcardCategory?: string; scenarios?: boolean };
}

export const topics: Topic[] = [
  {
    slug: "toplumsal-cinsiyet",
    title: "Toplumsal Cinsiyet Nedir?",
    badge: "Temel Kavram",
    lead: "Toplumsal cinsiyet kavramı, cinsiyetin sadece biyolojik bir gerçeklikten ibaret olmadığını, aynı zamanda toplumun inşa ettiği bir sosyal yapı olduğunu vurgular. Bu yapı, bireylerin davranışlarını, beklentilerini ve fırsatlarını derinden etkiler.",
    description:
      "Biyolojik cinsiyet ile toplumsal cinsiyet arasındaki fark, kavramın neden ve ne zaman ortaya çıktığı.",
    card: {
      icon: BookOpen,
      tone: "purple",
      description: "Kavramın tanımı, tarihi ve neden ortaya çıktığı.",
    },
    sections: [
      {
        heading: "Biyolojik Cinsiyet mi, Toplumsal Cinsiyet mi?",
        blocks: [
          {
            type: "cards",
            columns: 2,
            variant: "accent",
            items: [
              {
                icon: Dna,
                tone: "blue",
                title: "Biyolojik Cinsiyet",
                body: "Doğumla gelen, biyolojik özelliklerle tanımlanan ve genetik yapıyla belirlenen fiziksel farklılıklardır.",
                list: [
                  "Anatomik ve fizyolojik özellikler",
                  "Genetik yapı ve kromozomlar",
                  "Hormonsal farklılıklar",
                ],
              },
              {
                icon: Users,
                tone: "purple",
                title: "Toplumsal Cinsiyet",
                body: "Toplumun bireylere atadığı roller, davranışlar, faaliyetler ve niteliklerdir. Öğrenilir ve değişebilir.",
                list: [
                  "Kültürel beklentiler ve roller",
                  "Tarihsel ve sosyal bağlamla şekillenir",
                  "Toplumdan topluma farklılık gösterir",
                ],
              },
            ],
          },
        ],
      },
      {
        heading: "Bu Kavram Neden Ortaya Çıktı?",
        intro:
          "Tarihsel süreçte toplumsal cinsiyet eşitsizliği, çeşitli alanlarda sistematik bir şekilde kendini göstermiştir. Bu eşitsizliğin kökleri, toplumun yapısına ve kurumlarına derinlemesine işlemiştir.",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "Eğitimde Eşitsizlik",
                body: "Tarihsel olarak kadınların ve diğer cinsiyetlerin eğitime erişimi kısıtlanmıştır. Bu durum, uzun vadede fırsat eşitsizliklerinin temelini oluşturmuştur.",
              },
              {
                title: "İş Hayatında Eşitsizlik",
                body: "İstihdam piyasasında cinsiyet temelli ayrımcılık ve ücret farkları yaygın olarak görülmüştür. Kariyer fırsatları ve yükselme yollarında sistematik engeller bulunmaktadır.",
              },
              {
                title: "Karar Alma Mekanizmalarında Temsil Sorunu",
                body: "Politika yapma, yönetim ve liderlik pozisyonlarında cinsiyet temelli dengesizlikler bulunmaktadır. Bu durum, politikaların farklı perspektifleri yansıtmamasına neden olur.",
              },
            ],
          },
        ],
      },
      {
        heading: "Ne Zaman Ortaya Çıktı?",
        blocks: [
          {
            type: "milestones",
            items: [
              {
                label: "1950'ler",
                tone: "purple",
                body: "Biyolojik cinsiyet ile toplumsal rollerin birbirinden farklı olduğunu ortaya koyan tıbbi ve psikolojik çalışmalar kavramın doğmasına zemin hazırladı.",
              },
              {
                label: "1990'lar",
                tone: "amber",
                body: "Sosyolojik çalışmalar kavramı “haklarda eşitlik” temeline oturttu ve uluslararası arenada yaygınlık kazandırdı.",
              },
              {
                label: "1995",
                tone: "rose",
                body: "BM Pekin Deklarasyonu ile toplumsal cinsiyet eşitliği kavramı küresel çapta hukuki ve siyasi bir terim olarak kabul gördü. Bugün BM'nin 5. Sürdürülebilir Kalkınma Hedefi'dir.",
              },
            ],
          },
          {
            type: "callout",
            variant: "highlight",
            body: "Toplumsal cinsiyet eşitliği hiçbir bireyin cinsiyetinden dolayı imkânlarından, haklarından ve özgürlüklerinden mahrum bırakılmaması demektir. Bu hem kadınlar, hem erkekler hem de diğer cinsiyet kimliklerine sahip bireyler için geçerlidir.",
          },
        ],
      },
    ],
    sources: [
      {
        label: "Dünya Sağlık Örgütü — Gender and health",
        url: "https://www.who.int/health-topics/gender",
      },
      {
        label: "UN Women — Beijing Declaration and Platform for Action",
        url: "https://www.unwomen.org/en/digital-library/publications/2015/01/beijing-declaration",
      },
      {
        label: "Birleşmiş Milletler — Sürdürülebilir Kalkınma Hedefi 5",
        url: "https://sdgs.un.org/goals/goal5",
      },
    ],
    practice: { quizSetId: "temel-kavramlar", flashcardCategory: "Temel kavramlar" },
  },
  {
    slug: "tarih",
    title: "Türkiye'de Toplumsal Cinsiyet Eşitliğinin Tarihi",
    badge: "Tarihsel Bağlam",
    lead: "Mustafa Kemal Atatürk, toplumsal cinsiyet eşitliğini modern Türkiye'nin sarsılmaz bir sütunu olarak inşa etmiş; bir milletin ancak kadın ve erkeğin omuz omuza vermesiyle yükselebileceğine inanmıştır.",
    description:
      "1924'ten 1935'e: Tevhid-i Tedrisat, Medeni Kanun, seçme ve seçilme hakkı ve ilk kadın milletvekilleri.",
    card: {
      icon: History,
      tone: "amber",
      description: "Atatürk devrimleri ve kadın haklarının tarihsel gelişimi.",
    },
    sections: [
      {
        blocks: [
          {
            type: "quote",
            text: "İnsan topluluğu kadın ve erkek denilen iki cins insandan oluşur; bir parçasını ilerletip diğerini ihmal edersek toplumun tamamı ilerleyebilir mi?",
            attribution: "Mustafa Kemal Atatürk (günümüz Türkçesiyle)",
          },
        ],
      },
      {
        heading: "Cumhuriyet'in İlk Yıllarında Atılan Adımlar",
        intro:
          "Atatürk'ün ileri görüşlü devrimleri, cinsiyet kalıplarını yıkarak her iki cinsiyetin de bilim, sanat ve çalışma hayatında “eşit yurttaşlar” olarak var olmasını sağlayan modern bir toplumsal adaletin temelini atmıştır.",
        blocks: [
          {
            type: "timeline",
            items: [
              {
                year: "1924",
                tone: "purple",
                title: "Tevhid-i Tedrisat",
                body: "Eğitim tek çatı altında birleştirildi; kız ve erkek çocuklarının aynı müfredatla eğitim almasının yolu açıldı.",
              },
              {
                year: "1926",
                tone: "blue",
                title: "Medeni Kanun",
                body: "Resmî nikâh ve tek eşlilik esas alındı; kadınlara boşanma, velayet ve mirasta eşit haklar tanındı, evlilik için asgari yaş belirlendi.",
              },
              {
                year: "1928",
                tone: "orange",
                title: "Harf Devrimi",
                body: "Yeni Türk alfabesine geçildi; ardından açılan Millet Mektepleri kadın ve erkek yetişkinlere okuma yazma öğretmeyi hedefledi.",
              },
              {
                year: "1930",
                tone: "amber",
                title: "Belediye Seçimlerinde Oy Hakkı",
                body: "Kadınlar belediye seçimlerinde seçme ve seçilme hakkını kazanarak yerel yönetimlerde söz sahibi oldu.",
              },
              {
                year: "1933",
                tone: "teal",
                title: "Köy Yönetimine Katılım",
                body: "Köy Kanunu'nda yapılan değişiklikle kadınlar muhtar seçme ve ihtiyar heyetine seçilme hakkını elde etti.",
              },
              {
                year: "1934",
                tone: "green",
                title: "Genel Seçimlerde Seçme ve Seçilme Hakkı",
                body: "5 Aralık 1934'te yapılan anayasa değişikliğiyle kadınlar milletvekili seçme ve seçilme hakkını kazandı; bu, Avrupa'daki birçok ülkeden daha erken bir tarihtir.",
              },
              {
                year: "1935",
                tone: "rose",
                title: "İlk Kadın Milletvekilleri",
                body: "Şubat 1935 seçimleriyle 17 kadın milletvekili Türkiye Büyük Millet Meclisi'ne girdi; 1936'daki ara seçimle bu sayı 18'e yükseldi.",
              },
            ],
          },
        ],
      },
      {
        heading: "Tarihin Önemi",
        blocks: [
          {
            type: "cards",
            columns: 2,
            items: [
              {
                title: "Avrupa ile Kıyaslama",
                body: "Türk kadınları 1934'te genel seçimlerde oy hakkı kazandı. Fransa'da bu hak ancak 1944'te, İtalya'da 1945'te, İsviçre'de ise 1971'de tanındı.",
              },
              {
                title: "Süregelen Hedef",
                body: "Tarihsel reformlar güçlü bir temel oluştursa da toplumsal cinsiyet eşitliği bugün hâlâ üzerinde çalışılması gereken canlı bir hedeftir.",
              },
            ],
          },
        ],
      },
    ],
    sources: [
      {
        label: "Atatürk Ansiklopedisi — Kadın Temsiliyeti ve 1935 Seçimleri",
        url: "https://ataturkansiklopedisi.gov.tr/bilgi/kadin-temsiliyeti-ve-1935-secimleri/",
      },
      { label: "Türkiye Büyük Millet Meclisi", url: "https://www.tbmm.gov.tr" },
      {
        label: "Aile ve Sosyal Hizmetler Bakanlığı — Kadının Statüsü Genel Müdürlüğü",
        url: "https://www.aile.gov.tr/ksgm/",
      },
    ],
    practice: { quizSetId: "turkiye-tarihi", flashcardCategory: "Türkiye tarihi" },
  },
  {
    slug: "is-hayati",
    title: "İş Hayatında Cinsiyet Eşitsizlikleri",
    badge: "İş Hayatı",
    lead: "İş dünyası, her iki cinsiyet için de görünmez ancak ağır baskılar oluşturmaktadır. Bu sayfada hem kadınların hem erkeklerin iş hayatında karşılaştığı cinsiyet temelli eşitsizlikler ele alınmaktadır.",
    description:
      "Ücret farkı, cam tavan, mesleki riskler ve sağlayıcı rolü: kadınların ve erkeklerin iş hayatında karşılaştığı eşitsizlikler, rakamlarla.",
    card: {
      icon: Briefcase,
      tone: "blue",
      description: "Kadın ve erkeklerin iş hayatında yaşadığı eşitsizlikler.",
    },
    sections: [
      {
        heading: "Rakamlarla",
        blocks: [
          {
            type: "figures",
            items: [
              {
                value: "≈ %20",
                label: "Dünya genelinde ücretli çalışan kadınlar, erkeklerden ortalama bu kadar daha az kazanıyor.",
                source: "ILO, 2026",
              },
              {
                value: "%36,8 – %72",
                label: "Türkiye'de 15 yaş üstü kadınların ve erkeklerin işgücüne katılma oranı.",
                source: "TÜİK, 2024 verisi",
              },
              {
                value: "%69,2",
                label: "Küresel cinsiyet uçurumunun kapanan kısmı; bu hızla tam eşitliğe yaklaşık 120 yıl var.",
                source: "WEF, 2026",
              },
            ],
          },
        ],
      },
      {
        heading: "Kadınların İş Hayatında Karşılaştığı Eşitsizlikler",
        intro:
          "İş hayatında karşılaşılan bu zorluklar, kadınların profesyonel gelişimini sistematik olarak sınırlamaktadır.",
        blocks: [
          {
            type: "cards",
            columns: 3,
            items: [
              {
                icon: TrendingDown,
                tone: "rose",
                title: "Ücret Farkı",
                body: "Kadınlar ortalamada erkeklerden daha düşük ücret alır. Fark; aynı işe farklı ücret ödenmesinden, kadınların düşük ücretli sektörlerde yoğunlaşmasından ve bakım yükü nedeniyle kariyere ara verilmesinden kaynaklanır.",
              },
              {
                icon: BarChart2,
                tone: "amber",
                title: "Yönetim ve Cam Tavan",
                body: "Liderlik pozisyonlarında ve yönetim kurullarında kadınların temsil oranı oldukça düşüktür. Kariyer basamaklarında yükselmeyi engelleyen görünmez cam tavanlar mevcuttur.",
              },
              {
                icon: ShieldAlert,
                tone: "blue",
                title: "Ayrımcılık ve Taciz",
                body: "İş yeri ortamlarında cinsel taciz, ayrımcılık ve özellikle hamilelik ile annelik süreçlerinde karşılaşılan kariyer kısıtlamaları ciddi engellerdir.",
              },
            ],
          },
          {
            type: "callout",
            variant: "plain",
            title: "Ücret adaletsizliği ve annelik ayrımcılığı",
            body: "Ücret adaletsizliği, annelik ve hamilelik süreçlerindeki ayrımcılıklar, profesyonel yaşamda kadınları geride bırakan temel faktörler arasındadır. Bu engeller yalnızca bireysel değil, toplumsal ve ekonomik açıdan da kayıplar yaratmaktadır.",
          },
        ],
      },
      {
        heading: "Erkeklerin İş Hayatında Karşılaştığı Eşitsizlikler",
        intro:
          "İş dünyası, erkekler üzerinde de görünmez ancak ağır bir baskı oluşturmaktadır. Sağlayıcı olma zorunluluğu, tehlikeli iş kollarında yoğunlaşma ve duygusal destek sistemlerinden mahrum bırakılma temel zorluklardandır.",
        blocks: [
          {
            type: "cards",
            columns: 3,
            items: [
              {
                icon: HardHat,
                tone: "orange",
                title: "Mesleki Riskler",
                body: "İnşaat, madencilik ve taşımacılık gibi riskli sektörlerde çalışanların çoğu erkektir; bu nedenle ölümlü iş kazalarında hayatını kaybedenlerin büyük çoğunluğunu erkekler oluşturur.",
              },
              {
                icon: HeartCrack,
                tone: "rose",
                title: "Duygusal Yük",
                body: "Kalıplaşmış “güçlü erkek” imajı, erkek çalışanların stres ve ruh sağlığı sorunlarını dile getirmesini ve destek aramasını zorlaştırabilir.",
              },
              {
                icon: Wallet,
                tone: "blue",
                title: "Sağlayıcı Rolü",
                body: "Ailenin geçimini tek başına sağlama beklentisi, erkeklerin kariyer tercihlerini, çalışma saatlerini ve bakım sorumluluklarına ayırabildiği zamanı kısıtlayabilir.",
              },
            ],
          },
          {
            type: "callout",
            variant: "plain",
            title: "Ebeveyn izni sorunu",
            body: "Ebeveynlik izni kullanımı konusundaki toplumsal önyargılar, iş-özel hayat dengesini erkekler için de zorlaştırmaktadır. Babaların ebeveyn izni kullanması, hem aile hem de toplumsal cinsiyet eşitliği açısından desteklenmesi gereken önemli bir adımdır.",
          },
        ],
      },
      {
        heading: "İş Dışında: Toplumsal Yansımalar",
        blocks: [
          {
            type: "cards",
            columns: 2,
            items: [
              {
                title: "Eğitim",
                body: "Kız çocuklarının eğitime erişimi yoksulluk ve geleneksel roller nedeniyle kesintiye uğrayabilir; bu durum kariyer fırsatlarını doğrudan etkiler.",
              },
              {
                title: "Siyaset",
                body: "Karar alma mekanizmalarında cinsiyet temelli dengesizlikler devam etmekte; bu durum politikaların tek yönlü olmasına yol açmaktadır.",
              },
            ],
          },
        ],
      },
    ],
    sources: [
      {
        label: "ILO — Towards Pay Equity (2026): küresel cinsiyet ücret farkı",
        url: "https://www.ilo.org/resource/news/towards-pay-equity-laws-wages-care-policies-and-social-dialogue-are-key",
      },
      {
        label: "TÜİK — İstatistiklerle Kadın, 2025 (2024 Hanehalkı İşgücü Araştırması verileri)",
        url: "https://data.tuik.gov.tr",
      },
      {
        label: "Dünya Ekonomik Forumu — Global Gender Gap Report 2026",
        url: "https://www.weforum.org/publications/global-gender-gap-report-2026/",
      },
      {
        label: "Eurostat — Accidents at work statistics",
        url: "https://ec.europa.eu/eurostat/statistics-explained/index.php/Accidents_at_work_statistics",
      },
    ],
    practice: { quizSetId: "is-hayati", flashcardCategory: "İş hayatı", scenarios: true },
  },
  {
    slug: "gunluk-yasam",
    title: "Günlük Yaşam ve Toplumsal Kalıplar",
    badge: "Günlük Yaşam",
    lead: "Toplum, cinsiyetlere dayalı önyargılar ve kalıplar oluşturarak bireylerin davranışlarını ve beklentilerini şekillendirir. Bu kalıplar, bireyleri sınırlar ve potansiyellerinin tam olarak gelişmesini engeller.",
    description:
      "Kadınlara ve erkeklere yönelik kalıp yargılar ve bunların günlük hayattaki yansımaları.",
    card: {
      icon: Home,
      tone: "green",
      description: "Toplumsal beklentiler, kalıp yargılar ve günlük örnekler.",
    },
    sections: [
      {
        heading: "Toplumsal Beklentiler ve Kalıplar",
        intro:
          "Kimi zaman bireyler bu kalıplara uymadığında toplumsal baskı ve ayrımcılık yaşarlar. Esneklik ve çeşitlilik yerine tek tip davranış beklentisi, hem bireyler hem toplum için kayıptır.",
        blocks: [
          {
            type: "cards",
            columns: 2,
            variant: "accent",
            items: [
              {
                tone: "rose",
                title: "Kadınlar için Kalıplar",
                list: [
                  "Duygusal ve hassas olmak",
                  "Ev ve çocuk bakımıyla ilgilenmek",
                  "Destekleyici roller üstlenmek",
                  "Uzlaşmacı ve barışçı davranmak",
                  "Mesleki alanlarda sınırlı olmak",
                ],
              },
              {
                tone: "blue",
                title: "Erkekler için Kalıplar",
                list: [
                  "Güçlü ve baskın olmak",
                  "Sağlayıcı rolünü üstlenmek",
                  "Duygularını gizlemek",
                  "Rekabetçi davranmak",
                  "Liderlik yapmak",
                ],
              },
            ],
          },
          {
            type: "callout",
            variant: "muted",
            body: "Bu kalıplar, bireylerin ilgi alanlarını, kariyer seçimlerini ve yaşam tarzlarını etkiler.",
          },
        ],
      },
      {
        heading: "Günlük Hayattan Örnekler",
        intro:
          "Toplumsal cinsiyet eşitsizliği ve kalıpları, günlük yaşamımızın her alanında kendini gösterir.",
        blocks: [
          {
            type: "cards",
            columns: 1,
            variant: "inline",
            items: [
              {
                icon: GraduationCap,
                tone: "purple",
                title: "Kız Çocuklarının Meslek Seçimlerinde Yönlendirilmesi",
                body: "Kız çocuklarına “bu meslek senin için uygun değil” denilmesi, öğretmenlik ve sağlık gibi alanlara yönlendirilmesi. Mühendislik, teknoloji ve bilim alanlarının “erkeklere özgü” gibi algılanması.",
              },
              {
                icon: HeartHandshake,
                tone: "rose",
                title: "Erkeklerin Duygularını İfade Etmesinin Zayıflık Sayılması",
                body: "“Erkek ağlamaz”, “erkek güçlü olur” gibi ifadelerle duygusal ifadenin bastırılması. Bu durum, erkeklerin duygusal sağlık sorunları yaşamasına ve yardım almamasına neden olur.",
              },
              {
                icon: Home,
                tone: "amber",
                title: "Ev İçi İşlerde Rollerin Cinsiyete Dayalı Dağıtımı",
                body: "Ev işleri ve çocuk bakımı gibi sorumlulukların doğal olarak kadınlara atfedilmesi. Erkeklerin bu alanlardaki katılımının istisnai görülmesi ve takdir edilmesi.",
              },
              {
                icon: MessageSquare,
                tone: "blue",
                title: "Toplumsal Hayatta Farklı Davranış Beklentileri",
                body: "Kadınların “nazik, sade, uyumlu” olmaları beklenirken, erkeklerin “kararlı, lider, baskın” olmaları beklenir. Bu beklentiler, bireylerin kendilerini doğal şekilde ifade etmelerini zorlaştırır.",
              },
            ],
          },
        ],
      },
    ],
    sources: [
      {
        label: "BM İnsan Hakları Ofisi (OHCHR) — Gender stereotyping",
        url: "https://www.ohchr.org/en/women/gender-stereotyping",
      },
      {
        label: "Dünya Sağlık Örgütü — Gender and health",
        url: "https://www.who.int/health-topics/gender",
      },
    ],
    practice: { quizSetId: "gunluk-hayat", flashcardCategory: "Günlük yaşam", scenarios: true },
  },
  {
    slug: "cozumler",
    title: "Çözüm Önerileri",
    badge: "Çözümler",
    lead: "Toplumsal cinsiyet eşitliğine ulaşmak için bireysel, kurumsal ve toplumsal düzeyde sistemik değişiklikler gereklidir. Gerçek değişim, bireylerin günlük yaşamda farkındalık göstermeleri, kurumların politikalarını gözden geçirmeleri ve toplumun genel tutumlarının dönüşmesiyle mümkündür.",
    description:
      "Eğitim, farkındalık, çalışma koşulları ve politikalar: daha eşit bir toplum için bireysel ve kurumsal adımlar.",
    card: {
      icon: Lightbulb,
      tone: "rose",
      description: "Bireysel, kurumsal ve toplumsal düzeyde neler yapılabilir?",
    },
    sections: [
      {
        heading: "Dört Temel Çözüm Alanı",
        blocks: [
          {
            type: "cards",
            columns: 2,
            items: [
              {
                icon: GraduationCap,
                tone: "purple",
                title: "Eğitimde Eşit Fırsatlar",
                list: [
                  "Erkek ve kadın öğrencilerin her alanda eşit şekilde desteklenmesi",
                  "STEM alanlarında cinsiyet temelli engellerin kaldırılması",
                  "Eğitimin içinde cinsiyet eşitliği konusunun işlenmesi",
                  "Rol modellerinin ve rehberliğin kapsayıcı sunulması",
                ],
              },
              {
                icon: Megaphone,
                tone: "amber",
                title: "Toplumsal Farkındalık",
                list: [
                  "Kampanyalar, eğitim programları ve medya aracılığıyla farkındalık artırılması",
                  "Kalıpların ve önyargıların açıkça tartışılması",
                  "Pozitif rol modellerinin gösterilmesi",
                  "Cinsiyetçi dil ve şakaya karşı durmak",
                ],
              },
              {
                icon: Briefcase,
                tone: "blue",
                title: "Eşit Çalışma Koşulları",
                list: [
                  "Ücret eşitliği politikaları",
                  "Esnek çalışma saatleri ve uzaktan çalışma imkânları",
                  "Her iki ebeveyne de eşit doğum sonrası izin sistemleri",
                  "İşyeri tacizine sıfır tolerans uygulamaları",
                ],
              },
              {
                icon: Scale,
                tone: "rose",
                title: "Ayrımcılığa Karşı Politikalar",
                list: [
                  "Yasal düzenlemeler ve kurumsal politikalar",
                  "Cinsiyet temelli ayrımcılıkla mücadele programları",
                  "Etkili şikâyet mekanizmaları ve koruma sistemleri",
                  "Şeffaf işe alım ve terfi kriterleri",
                ],
              },
            ],
          },
        ],
      },
      {
        heading: "Daha Eşit Bir Toplum için Sorumluluğumuz",
        intro:
          "Toplumsal cinsiyet eşitliği, sadece bir grubun sorunu değil, tüm toplumun refahı ve gelişimi için kritik bir meseledir. Eşitlik, ekonomik büyümenin, sosyal adaletin ve demokratik katılımın temelidir.",
        blocks: [
          {
            type: "cards",
            columns: 3,
            items: [
              {
                icon: Users,
                tone: "green",
                title: "Herkes Kazanır",
                body: "Eşitlik, kadınların, erkeklerin ve diğer cinsiyet kimliklerine sahip bireylerin tam potansiyellerini kullanabilmelerini sağlar; bu da toplumun genel refahını artırır.",
              },
              {
                icon: TrendingUp,
                tone: "blue",
                title: "Sistematik Değişim",
                body: "Bireysel tutumların değişmesi önemli, ancak kurumsal ve yasal değişiklikler de şarttır. Hem alttan üste hem de üstten alta bir dönüşüm süreci gereklidir.",
              },
              {
                icon: Globe,
                tone: "rose",
                title: "Küresel Bir Hedef",
                body: "Toplumsal cinsiyet eşitliği, Birleşmiş Milletler'in 5. Sürdürülebilir Kalkınma Hedefi'dir. Bu, evrensel bir sorumluluk ve hedeftir.",
              },
            ],
          },
          {
            type: "quote",
            text: "Daha eşit bir toplum için bireyler olarak biz ne yapabiliriz?",
            note: "Bu sorunun cevabını, günlük hayatımızdaki küçük seçimler ve büyük kararlarla şekillendiriyoruz. Farkındalık göstermek, ayrımcılığa karşı durmak, eşitlik için ses çıkarmak — hepsi bireysel sorumluluklarımızdır.",
          },
        ],
      },
    ],
    sources: [
      {
        label: "Birleşmiş Milletler — Sürdürülebilir Kalkınma Hedefi 5",
        url: "https://sdgs.un.org/goals/goal5",
      },
      {
        label: "ILO — Towards Pay Equity (2026)",
        url: "https://www.ilo.org/resource/news/towards-pay-equity-laws-wages-care-policies-and-social-dialogue-are-key",
      },
      { label: "UN Women", url: "https://www.unwomen.org" },
    ],
    practice: { quizSetId: "hukuk-politika", scenarios: true },
  },
];

export function getTopic(slug: string): Topic | undefined {
  return topics.find((t) => t.slug === slug);
}
