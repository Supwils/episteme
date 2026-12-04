"use client";

import {
  ScenarioReader,
  type HistoryScenarioDetail,
  type ScenarioRouteProps,
} from "./ScenarioReader";

const scenario: HistoryScenarioDetail = {
  id: "no-columbus",
  question:
    "先改变 1492 年的资助决定。分别考察另一次航行、另一个资助者，以及较长时间内都没有定期航线的情况。",
  evidence: [
    {
      time: "1492 年以前",
      fact: "美洲已有众多原住民社会。北欧航海者后来也抵达了北大西洋西岸，纽芬兰遗址的木材把至少一次活动定年到 1021 年。",
      source: {
        label: "Kuitems 等 · 纽芬兰遗址木材定年",
        url: "https://www.nature.com/articles/s41586-021-03972-8",
      },
    },
    {
      time: "1492 年",
      fact: "哥伦布获得西班牙王室支持，横渡大西洋抵达加勒比地区。当地居民早已在这些岛屿生活。",
      source: {
        label: "美国国会图书馆 · 哥伦布与航程",
        url: "https://www.loc.gov/exhibits/1492/columbus.html",
      },
    },
    {
      time: "1492–1600 年",
      fact: "持续的殖民接触连接了美洲、欧洲与非洲。贸易与物种交换扩大，殖民征服、强迫劳动和跨大西洋奴役也重塑了当地社会。",
      source: {
        label: "美国国会图书馆 · 1492 之后的接触",
        url: "https://www.loc.gov/exhibits/1492/",
      },
    },
  ],
  branches: [
    {
      id: "delay",
      title: "同一计划推迟",
      premise: "西班牙王室先拒绝，随后在权衡成本后同意资助类似的西行计划。",
      steps: [
        {
          title: "出发时间改变",
          reasoning: "船队需重新筹集资金、招募船员并等待合适的航季，常态联系可能比史实晚。",
        },
        {
          title: "接触条件改变",
          reasoning:
            "先前的沿岸航海经验、商人的判断和加勒比社会的变化，会共同影响首次接触的地点和参与方。",
        },
        {
          title: "长期后果仍需解释",
          reasoning:
            "若航线后来稳定，贸易、疾病和暴力仍可能随接触扩散，各地进程由往来频率与地方选择决定。",
        },
      ],
      limit:
        "相似的航程并不保证相似的殖民进程。比较接触地点、往来次数和后续移民规模，比给出一个新年份更有解释力。",
    },
    {
      id: "portuguese",
      title: "葡萄牙先建立往返航线",
      premise: "先把持续航行的资助中心从西班牙移到葡萄牙，保留其他航海者和美洲社会的选择。",
      steps: [
        {
          title: "早期航线转向",
          reasoning:
            "若早期船只从葡萄牙的航运网络出发，最先持续往来的港口和海岸可能与加勒比路线不同。",
        },
        {
          title: "资源用途仍有竞争",
          reasoning:
            "延续西向航线还要与非洲沿岸及通往亚洲的航运分配资金。接触未必很快变为大规模定居。",
        },
        {
          title: "地方关系塑造后续",
          reasoning:
            "当地贸易伙伴、盟友和反抗力量将影响定居范围。谁先建立航线无法单独决定往后整个大陆的制度与语言。",
        },
      ],
      limit:
        "把另一家王室设为先行者，仅能改变已有网络和初始资源。殖民规模还依赖移民、融资、商品需求与地方合作。",
    },
    {
      id: "later-contact",
      title: "定期接触明显延后",
      premise: "各方投入其他航线，一段时间内没有任何欧洲船队维持跨大西洋定期往返。",
      steps: [
        {
          title: "美洲社会继续自身变化",
          reasoning: "贸易、土地利用、区域联盟和权力更替仍会发生，可从同期地方史考察这些变化。",
        },
        {
          title: "特定的跨洋冲击后移",
          reasoning: "部分人口流动、生物交换和强迫劳动网络会随稳定接触推迟。偶发接触仍然可能发生。",
        },
        {
          title: "再接触时的双方已经不同",
          reasoning:
            "如果后来形成稳定航线，当时的沿岸社会、航运技术和政治环境会塑造另一种接触关系。",
        },
      ],
      limit:
        "推迟航线无法给出原住民人口或政权的精确结果。欲讨论某一地区，需限定接触渠道并核对其人口和政治证据。",
    },
  ],
};

export default function WhatIfNoColumbus(props: ScenarioRouteProps) {
  return <ScenarioReader scenario={scenario} {...props} />;
}
