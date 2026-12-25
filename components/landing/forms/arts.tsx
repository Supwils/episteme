import type { CSSProperties } from "react";
import Link from "next/link";
import { loadImageManifest } from "@/lib/image-rights";
import type { LandingForm } from "./types";

type Work = {
  image: string;
  /** Height and width of the object in centimetres, as its museum records them. */
  height: number;
  width: number;
  maker: string;
  title: string;
  date: string;
  medium: string;
  collection: string;
  href: string;
  alt: string;
  /** Set when the museum's photograph shows more than the object itself. */
  crop?: CSSProperties;
};

/** `cm` on the wall: the stylesheet sets how long one centimetre is. */
const cm = (length: number) => `calc(${length} * var(--cm))`;

const WORKS: Work[] = [
  {
    image: "arts-lantingxu-scroll",
    height: 24.5,
    width: 69.9,
    maker: "王羲之原作，传冯承素摹",
    title: "《兰亭集序》神龙本",
    date: "唐代摹本",
    medium: "纸本墨书",
    collection: "北京故宫博物院",
    href: "/arts/traditions/calligraphy",
    alt: "行书长卷，二十八行墨字自右向左排开，四周盖满朱红藏印。",
  },
  {
    image: "arts-great-wave-kanagawa",
    height: 25.7,
    width: 37.9,
    maker: "葛饰北斋",
    title: "《神奈川冲浪里》",
    date: "约 1830—1832 年",
    medium: "套色木版画",
    collection: "尺寸据大都会藏本 JP1847",
    href: "/arts/methods/great-wave-kanagawa-close-reading",
    alt: "深蓝巨浪卷起白色浪爪，浪谷里有三艘细舟，远处是小小的富士山。",
  },
  {
    image: "arts-libyan-sibyl-study",
    height: 28.9,
    width: 21.4,
    maker: "米开朗基罗",
    title: "《利比亚女先知习作》",
    date: "约 1510—1511 年",
    medium: "红粉笔，纸本",
    collection: "纽约大都会艺术博物馆",
    href: "/arts/media/drawing-and-sketching",
    alt: "红粉笔画的扭转背部，周围是面部、手和脚趾的局部练习。",
  },
  {
    image: "arts-arnolfini-portrait",
    height: 82.2,
    width: 60,
    maker: "扬·凡·艾克",
    title: "《阿尔诺芬尼夫妇像》",
    date: "1434 年",
    medium: "橡木板油画",
    collection: "伦敦国家美术馆",
    href: "/arts/media/painting-media",
    alt: "室内一对男女牵手站立，男子戴黑色大帽，女子穿绿色长裙，中间后墙挂着圆镜。",
  },
  {
    image: "arts-blue-quran-folio",
    height: 30.4,
    width: 40.2,
    maker: "佚名缮写者",
    title: "蓝色《古兰经》散叶",
    date: "9—10 世纪",
    medium: "金字，染蓝羊皮纸",
    collection: "纽约大都会艺术博物馆",
    href: "/arts/traditions/islamic-visual-culture",
    alt: "靛蓝色羊皮纸上写着十五行金色库法体经文。",
  },
  {
    image: "arts-benin-oba-plaque",
    height: 50.2,
    width: 34.9,
    maker: "贝宁宫廷铸铜行会",
    title: "《奥巴（或首领）像》",
    date: "约 1540—1570 年",
    medium: "黄铜饰板",
    collection: "纽约大都会艺术博物馆",
    href: "/arts/traditions/african-art-modernity",
    alt: "长方形铜饰板，正中站着一位戴珠冠、颈上叠满项圈的人，四角各有一朵圆花。",
    // Cut along the plaque's edge, so what hangs is the size of the plaque.
    crop: {
      position: "absolute",
      top: "-23.7%",
      left: "-18.3%",
      width: "135.9%",
      maxWidth: "none",
      height: "143.9%",
      boxShadow: "none",
      clipPath:
        "polygon(16.6% 17.5%, 50% 16.4%, 87% 17.9%, 85.8% 50%, 83.9% 86%, 78% 85.4%, 47% 84.6%, 13.4% 84%, 15% 50%)",
    },
  },
];

/** The first three share one bay of the wall: the scroll above, two sheets below. */
const BAY = 3;

function Hung({ work, number }: { work: Work; number: number }) {
  const entry = loadImageManifest()[work.image];
  // The label below still names the work when its picture is missing.
  if (!entry) return null;
  return (
    <span className="arts-work" style={{ width: cm(work.width), height: cm(work.height) }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/images/${entry.variants[0]?.file}`}
        width={entry.width}
        height={entry.height}
        alt={work.alt}
        style={work.crop}
        decoding="async"
      />
      <small>{number}</small>
    </span>
  );
}

function Wall() {
  return (
    <>
      <figure className="arts-wall">
        <div className="arts-wall__hang">
          <span className="arts-bay">
            {WORKS.slice(0, BAY).map((work, index) => (
              <Hung key={work.image} work={work} number={index + 1} />
            ))}
          </span>
          {WORKS.slice(BAY).map((work, index) => (
            <Hung key={work.image} work={work} number={BAY + index + 1} />
          ))}
        </div>
        <figcaption className="arts-wall__scale">
          六件作品按同一比例挂出，这把标尺长 50 厘米。
        </figcaption>
      </figure>
      <ol className="arts-labels">
        {WORKS.map((work) => (
          <li key={work.image}>
            <span>{work.maker}</span>
            <Link href={work.href} prefetch={false}>
              {work.title}
            </Link>
            <span>{work.date}</span>
            <span>{work.medium}</span>
            <span>
              {work.height} × {work.width} 厘米
            </span>
            <span>{work.collection}</span>
            {work.image === "arts-blue-quran-folio" ? (
              <small>图：The Metropolitan Museum of Art，CC BY 2.5</small>
            ) : null}
          </li>
        ))}
      </ol>
    </>
  );
}

/** Crops of one print, in fractions of its width and height. */
const LOOKS = [
  { caption: "看整幅", file: "640", zoom: 1, x: 0, y: 0 },
  { caption: "看线条怎样牵着眼睛走", file: "640", zoom: 1, x: 0, y: 0, lines: true },
  { caption: "看浪头这一处的形状", file: "1280", zoom: 3.6, x: 0.36, y: 0.17 },
  { caption: "看题签和署名", file: "1280", zoom: 3.4, x: 0, y: 0.06 },
  { caption: "作者一栏该写谁", file: "", zoom: 1, x: 0, y: 0 },
];

function FiveLooks() {
  return (
    <figure className="arts-looks">
      <figcaption>前四步看同一幅《神奈川冲浪里》，第五步的画框还空着。</figcaption>
      <div>
        {LOOKS.map((look) => (
          <span key={look.caption} className="arts-look">
            <span className="arts-look__frame" data-lines={look.lines}>
              {look.file ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={`/images/arts-great-wave-kanagawa-${look.file}.webp`}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  style={{
                    width: `${look.zoom * 100}%`,
                    left: `${-look.x * look.zoom * 100}%`,
                    top: `${-look.y * look.zoom * 100}%`,
                  }}
                />
              ) : null}
              {look.lines ? (
                <svg viewBox="0 0 1280 883" aria-hidden="true">
                  <path d="M0 372C150 330 210 100 470 95C600 95 720 190 755 300" />
                  <path d="M500 400C520 560 640 690 860 690S1180 520 1280 372" />
                  <path d="M670 648L820 573L915 640Z" />
                  <path d="M745 385L815 545" strokeDasharray="22 16" />
                </svg>
              ) : null}
            </span>
            <small>{look.caption}</small>
          </span>
        ))}
      </div>
    </figure>
  );
}

export const artsForm: LandingForm = { hero: <Wall />, spine: <FiveLooks /> };
