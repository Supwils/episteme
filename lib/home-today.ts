import { dailyShelf } from "./astrolabe";
import { getDailySelected } from "./daily-selector";
import { dailyEdition } from "./daily-display";
import { coincidenceFollowHref, curiosityTeaser } from "./curiosities";
import { pigmentVar } from "./design/palette";
import { isSealDomain } from "./design/seals";
import { domainCluster } from "./knowledge-geometry";

export function getHomeToday(now = new Date()) {
  const daily = getDailySelected(now);
  const { lead } = dailyEdition(daily);
  const coincidence = daily.curiosity;
  return {
    date: daily.date,
    fact: daily.fact,
    lead,
    shelf: dailyShelf(now).map((pick) => {
      const cluster = domainCluster(pick.domain);
      return {
        ...pick,
        seal: isSealDomain(pick.domain) && cluster ? pick.domain : null,
        pigment: cluster ? pigmentVar(cluster) : null,
      };
    }),
    coincidence: {
      title: coincidence.title,
      href: coincidenceFollowHref(coincidence.url),
      teaser: curiosityTeaser(coincidence.detail),
    },
  };
}

export type HomeToday = ReturnType<typeof getHomeToday>;
