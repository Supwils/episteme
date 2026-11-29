import Link from "next/link";

const CATEGORY_LABELS: Record<string, string> = {
  thinkers: "哲学家",
  schools: "流派",
  isms: "主义",
  concepts: "概念",
  experiments: "思想实验",
  questions: "哲学大问题",
  dialogues: "对话",
};

type BreadcrumbItem = {
  label: string;
  href?: string;
};

type BreadcrumbLegacyProps = {
  category: string;
  currentTitle: string;
  /** Domain prefix for the category link; the category form is philosophy-only today. */
  domain?: string;
  items?: never;
};

type BreadcrumbItemsProps = {
  items: BreadcrumbItem[];
  category?: never;
  currentTitle?: never;
};

type BreadcrumbProps = BreadcrumbLegacyProps | BreadcrumbItemsProps;

function Chevron() {
  return (
    <span aria-hidden className="text-fg-disabled shrink-0">
      <svg viewBox="0 0 8 8" className="h-2 w-2 fill-current">
        <path d="M2 0l4 4-4 4z" />
      </svg>
    </span>
  );
}

const LINK_CLASS =
  "hover:text-fg-secondary hover:decoration-accent-gold/30 transition-colors duration-200 hover:underline hover:underline-offset-4";

export default function Breadcrumb(props: BreadcrumbProps) {
  let items = props.items;
  if (!items) {
    const { category, currentTitle, domain = "philosophy" } = props as BreadcrumbLegacyProps;
    items = [];
    if (category) {
      items.push({ label: CATEGORY_LABELS[category] ?? category, href: `/${domain}/${category}` });
    }
    items.push({ label: currentTitle });
  }

  return (
    <nav
      aria-label="当前位置"
      className="text-fg-secondary mb-8 font-mono text-[10px] tracking-[0.18em] uppercase"
    >
      <ol role="list" className="flex flex-wrap items-center gap-x-1.5 gap-y-2">
        <li>
          <Link href="/" className={LINK_CLASS}>
            首页
          </Link>
        </li>
        {items.map((item, index) => (
          <li key={index} className="flex max-w-full min-w-0 items-center gap-1.5">
            <Chevron />
            {item.href ? (
              <Link href={item.href} className={LINK_CLASS}>
                {item.label}
              </Link>
            ) : (
              <span
                aria-current={index === items.length - 1 ? "page" : undefined}
                className="min-w-0 truncate"
              >
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
