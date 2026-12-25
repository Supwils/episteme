"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  currentNavLocation,
  EXPLORE_GROUP,
  HEADER_MENUS,
  type HeaderMenuId,
  type NavItem,
} from "../nav-data";
import { AtlasGrid } from "./AtlasGrid";
import { TILE_ART } from "./tile-art";
import "./header-panels.css";

/** The header already has a search field and a link to today's page. */
const IN_THE_BAR = new Set(["/search", "/daily"]);

const TILES: Record<Exclude<HeaderMenuId, "subjects">, NavItem[]> = {
  read: tiles("read"),
  explore: tiles("explore"),
};

function tiles(menu: HeaderMenuId): NavItem[] {
  const section = EXPLORE_GROUP.sections.find((item) => item.label === HEADER_MENUS[menu]);
  return section?.items.filter((item) => !IN_THE_BAR.has(item.href)) ?? [];
}

/** What the header sheet shows for each entry; loaded the first time a reader reaches for one. */
export function HeaderPanels({ menu, onNavigate }: { menu: HeaderMenuId; onNavigate: () => void }) {
  const pathname = usePathname();
  return (
    <div className="header-panel" data-menu={menu} key={menu}>
      {menu === "subjects" ? (
        <AtlasGrid variant="panel" onNavigate={onNavigate} />
      ) : (
        <ul className="header-tiles">
          {TILES[menu].map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                prefetch={false}
                className="header-tile"
                aria-current={currentNavLocation(pathname, item.href)}
                onClick={onNavigate}
              >
                <svg viewBox="0 0 160 104" className="header-tile__art" aria-hidden="true">
                  {TILE_ART[item.href]}
                </svg>
                <span className="header-tile__label">{item.label}</span>
                <span className="header-tile__note">{item.note}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
