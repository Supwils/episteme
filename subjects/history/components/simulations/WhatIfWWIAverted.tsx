"use client";

import {
  ScenarioReader,
  type HistoryScenarioDetail,
  type ScenarioRouteProps,
} from "./ScenarioReader";

const scenario: HistoryScenarioDetail = {
  id: "wwi-averted",
  question:
    "保留萨拉热窝事件与当时的同盟关系，改变七月危机中的一项外交决定，观察局部危机如何可能止步。",
  evidence: [
    {
      time: "1914 年 6 月 28 日",
      fact: "奥匈皇储弗朗茨·费迪南及妻子索菲在萨拉热窝遇刺身亡。美国驻奥匈大使当天发回电报。",
      source: {
        label: "美国国务院 · 1914 年 6 月外交电报",
        url: "https://history.state.gov/historicaldocuments/frus1914/ch23",
      },
    },
    {
      time: "7 月 27 日",
      fact: "英国外交大臣爱德华·格雷在下议院说明，他曾提议由列强代表举行会议，斡旋奥匈与俄国之间的危机。",
      source: {
        label: "英国议会 Hansard · 格雷答辩",
        url: "https://api.parliament.uk/historic-hansard/commons/1914/jul/27/austria-and-servia",
      },
    },
    {
      time: "7 月 28 日及随后数日",
      fact: "奥匈向塞尔维亚宣战。随后欧洲国家的动员、宣战与会谈记录表明，危机继续扩大。",
      source: {
        label: "美国国务院 · 战争爆发前后的外交档案",
        url: "https://history.state.gov/historicaldocuments/frus1914Supp/comp2",
      },
    },
  ],
  branches: [
    {
      id: "european-peace",
      title: "列强接受会议调停",
      premise: "在宣战前，相关政府接受会议程序，并同意在会议期间暂缓升级。",
      steps: [
        {
          title: "增加共同核对信息的时间",
          reasoning: "调停让各国代表有机会澄清最后通牒的内容、塞尔维亚的答复和彼此的担忧。",
        },
        {
          title: "谈判形成可执行承诺",
          reasoning:
            "若双方在调查、司法主权和外交保证上找到可接受的安排，奥匈暂缓动武才有政治依据。",
        },
        {
          title: "确认承诺能否持续",
          reasoning: "会议成功可暂时缓和七月危机。今后各国如何处理军备增长和地区争端仍是其他问题。",
        },
      ],
      limit: "愿意谈判与接受同一份协议是两回事。需要查看各国政府的底线和对暂停升级的实际承诺。",
    },
    {
      id: "different-conflict",
      title: "冲突暂时局限于当地",
      premise: "奥匈与塞尔维亚仍发生战争，多数其他列强暂缓参战并尝试促成停火。",
      steps: [
        {
          title: "同盟承诺保留解释空间",
          reasoning: "若各国不立即把局部冲突定义为进攻本国或盟国，政府会有更多外交选择。",
        },
        {
          title: "局部战争并非低代价",
          reasoning:
            "即使冲突没有外溢，交战地区的平民和经济仍承受损失。外部调停的成败要看对当事国的约束能力。",
        },
        {
          title: "延迟升级为谈判创造窗口",
          reasoning:
            "若出现可信停火和监督，冲突可能受限。若政府对盟友意图判断恶化，延迟也可能只是暂缓。",
        },
      ],
      limit: "这一支的关键是外部政府是否确信暂缓有利于自身安全。需要外交电报或内阁记录来论证。",
    },
    {
      id: "conditional-guarantees",
      title: "盟友把支持改为有条件",
      premise: "至少一个关键盟友明确表示，只有继续谈判和限制冲突范围，才可获得援助。",
      steps: [
        {
          title: "降低自动获得援助的预期",
          reasoning: "若信号及时可信，准备采取强硬行动的政府会重新估算后果和成本。",
        },
        {
          title: "条件需要被各方听懂",
          reasoning:
            "放出的信号可能在不同政府间被解释成约束或背弃。透明沟通和可执行安排影响它能否改变行为。",
        },
        {
          title: "结果取决于后续选择",
          reasoning:
            "即便七月危机没有扩大，欧洲列强仍须处理殖民、军备与地区竞争。远期结果无法从单次外交声明推出。",
        },
      ],
      limit:
        "反事实中的关键是援助承诺有没有可信的条件。需要区分政府内部讨论和真正传达给谈判各方的话。",
    },
  ],
};

export default function WhatIfWWIAverted(props: ScenarioRouteProps) {
  return <ScenarioReader scenario={scenario} {...props} />;
}
