import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import { CUISINE_ROOT, CUISINE_TITLE } from "@/lib/world-cuisine";
import styles from "./atlas.module.css";

export function AtlasBreadcrumb({ items }: { items: { href?: string; label: string }[] }) {
  return <Breadcrumb items={[{ href: CUISINE_ROOT, label: CUISINE_TITLE }, ...items]} />;
}

export function AtlasSearch() {
  return (
    <form className={styles.search} action="/search">
      <input type="hidden" name="domain" value="world-cuisine" />
      <label htmlFor="cuisine-search">搜索世界饮食</label>
      <div>
        <input
          id="cuisine-search"
          name="q"
          type="search"
          placeholder="例如麻婆豆腐、Dosa、波尔多"
          required
          maxLength={120}
        />
        <button type="submit">搜索</button>
      </div>
    </form>
  );
}

export function AtlasLinks({ links }: { links: readonly { href: string; title: string }[] }) {
  return (
    <ul className={styles.atlasLinks}>
      {links.map((link) => (
        <li key={link.href}>
          <Link href={link.href}>{link.title}</Link>
        </li>
      ))}
    </ul>
  );
}
