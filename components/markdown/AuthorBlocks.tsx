import type { ReactNode } from "react";
import type { AuthorBlock } from "@/lib/markdown-author-blocks";
import type { BlockContext } from "./blocks";
import { FigureDrawing } from "./Figure";
import { renderInline } from "./inline";
import "./author-kit.css";

/**
 * 作者组件（T-DESIGN-06e）：正文不是 MDX 管线，所以组件写成带语言名的围栏块，
 * 每行用 ` | ` 分列。语法与示例见 docs/作者组件指南.md。
 */
type RowBlock = Exclude<AuthorBlock, { kind: "aside" | "figure" }>;
type RowProps = { rows: RowBlock["rows"]; ctx: BlockContext };

/** 层级阶梯：作者自下而上书写，屏幕上最高一级在顶端；读屏仍按书写顺序。 */
function renderLevels({ rows, ctx }: RowProps) {
  const inline = (text: string) => renderInline(text, ctx.footnotes, ctx.domain);
  return (
    <ol className="kit-levels" style={{ ["--kit-accent" as string]: ctx.accentColor }}>
      {rows.map(([mark = "", title = "", body], index) => (
        <li key={index} className="kit-levels__step">
          <span className="kit-levels__mark">{inline(mark)}</span>
          <span className="kit-levels__title">{inline(title)}</span>
          {body ? <span className="kit-levels__body">{inline(body)}</span> : null}
        </li>
      ))}
    </ol>
  );
}

/** 对照：首行是两栏的名字，其后每行一组对照。 */
function renderCompare({ rows, ctx }: RowProps) {
  const [head = [], ...body] = rows;
  const inline = (text: string) => renderInline(text, ctx.footnotes, ctx.domain);
  return (
    <div className="kit-compare md-table" role="region" aria-label="对照" tabIndex={0}>
      <table>
        <thead>
          <tr>
            {head.map((cell, index) => (
              <th key={index} scope="col">
                {inline(cell)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {body.map((row, ri) => (
            <tr key={ri}>
              {row.map((cell, ci) => (
                <td key={ci}>{inline(cell)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function renderSteps({ rows, ctx }: RowProps) {
  const inline = (text: string) => renderInline(text, ctx.footnotes, ctx.domain);
  return (
    <ol className="kit-steps">
      {rows.map(([title = "", body], index) => (
        <li key={index} className="kit-steps__step">
          <span className="kit-steps__title">{inline(title)}</span>
          {body ? <span className="kit-steps__body">{inline(body)}</span> : null}
        </li>
      ))}
    </ol>
  );
}

function renderTimeline({ rows, ctx }: RowProps) {
  const inline = (text: string) => renderInline(text, ctx.footnotes, ctx.domain);
  return (
    <ol className="kit-timeline">
      {rows.map(([when = "", what = ""], index) => (
        <li key={index} className="kit-timeline__event">
          <span className="kit-timeline__when">{inline(when)}</span>
          <span className="kit-timeline__what">{inline(what)}</span>
        </li>
      ))}
    </ol>
  );
}

/** 旁注：正文之外的补充，一段或几段，用空行分段。 */
function renderAside(paragraphs: string[], ctx: BlockContext) {
  return (
    <aside className="kit-aside" aria-label="旁注">
      <span className="kit-aside__label" aria-hidden>
        旁注
      </span>
      {paragraphs.map((text, index) => (
        <p key={index}>{renderInline(text, ctx.footnotes, ctx.domain)}</p>
      ))}
    </aside>
  );
}

/** 示意图：图随主题换色，宽度收在一栏以内，手机上文字仍可辨认。 */
function renderFigure(id: string, caption: string, ctx: BlockContext) {
  return (
    <figure className="mx-auto my-10 max-w-[36rem]">
      <FigureDrawing id={id} accent={ctx.accentColor} className="block h-auto w-full" />
      {caption ? (
        <figcaption className="text-fg-muted mt-3 text-sm leading-relaxed">
          {renderInline(caption, ctx.footnotes, ctx.domain)}
        </figcaption>
      ) : null}
    </figure>
  );
}

const ROW_RENDERERS: Record<RowBlock["kind"], (props: RowProps) => ReactNode> = {
  levels: renderLevels,
  compare: renderCompare,
  steps: renderSteps,
  timeline: renderTimeline,
};

export function renderAuthorBlock(block: AuthorBlock, ctx: BlockContext) {
  if (block.kind === "aside") return renderAside(block.paragraphs, ctx);
  if (block.kind === "figure") return renderFigure(block.id, block.caption, ctx);
  return ROW_RENDERERS[block.kind]({ rows: block.rows, ctx });
}
