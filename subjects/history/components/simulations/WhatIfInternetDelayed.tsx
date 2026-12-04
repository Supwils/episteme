"use client";

import {
  ScenarioReader,
  type HistoryScenarioDetail,
  type ScenarioRouteProps,
} from "./ScenarioReader";

const scenario: HistoryScenarioDetail = {
  id: "internet-delayed",
  question:
    "保留已有的互联网通信协议，只改变网页系统的发布条件。观察可读取的内容、可寻址的资源和互操作性会怎样变化。",
  evidence: [
    {
      time: "1981 年",
      fact: "RFC 791 已描述互联网协议和数据报，说明用于跨网络传送数据的基础在 Web 之前就已形成。",
      source: {
        label: "RFC Editor · RFC 791 原文",
        url: "https://www.rfc-editor.org/info/rfc791/",
      },
    },
    {
      time: "1989 年",
      fact: "伯纳斯-李在 CERN 提交信息管理方案，希望分散的计算机和研究资料可以通过超文本相连。",
      source: {
        label: "W3C · 1989 年信息管理提案",
        url: "https://www.w3.org/History/1989/proposal.html",
      },
    },
    {
      time: "1993 年 4 月 30 日",
      fact: "CERN 将 Web 客户端、服务器和共享代码放入公有领域，其他机构能够自由复制、修改和发布。",
      source: {
        label: "CERN · Web 软件开放声明",
        url: "https://home.cern/science/computing/the-birth-of-the-web/licensing-web/",
      },
    },
  ],
  branches: [
    {
      id: "different-comm",
      title: "电子邮件和文件传输承担更多工作",
      premise: "研究者继续使用已有网络服务，通用网页客户端还未被广泛采用。",
      steps: [
        {
          title: "现有服务继续增长",
          reasoning:
            "邮件、邮件列表、远程访问和文件传输仍可传递消息与文档。跨机构合作不会因缺少网页而失去所有渠道。",
        },
        {
          title: "寻找资料更加分散",
          reasoning:
            "读者需要从独立目录或通信中获知文件位置，资料之间的链接难以在不同服务里统一使用。",
        },
        {
          title: "替代服务可能填补缺口",
          reasoning:
            "目录服务或新的超文本平台也会吸引投入。对照它们能否在同一界面浏览不同机构的资源，可以解释采纳速度。",
        },
      ],
      limit:
        "若替代平台也实现统一地址和开放访问，长期差异可能大幅缩小。检验依据是实际互操作性和部署成本。",
    },
    {
      id: "corporate-net",
      title: "商业网络先推广网页式服务",
      premise: "少数商业提供者率先提供文档浏览，发布仍由各家平台控制。",
      steps: [
        {
          title: "内容先聚在各自平台",
          reasoning:
            "用户最初可在一家平台内通过目录找到内容。出版者可能需要为多个平台分别维护版本。",
        },
        {
          title: "跨站链接成为竞争条件",
          reasoning:
            "能否沿链接访问另一家的内容，会影响内容发现和切换成本。商业提供者对互联的激励可能各不相同。",
        },
        {
          title: "开放标准仍可能形成",
          reasoning: "若出版者与读者都要求跨平台访问，协议兼容可能成为提供者扩大市场的方式。",
        },
      ],
      limit: "封闭起点并不能确定长期市场结构。需继续观察付费模式、公共研究投入和跨平台标准的采纳。",
    },
    {
      id: "restricted-net",
      title: "Web 实现晚开放",
      premise: "Web 原型继续存在，复制和修改软件的明确许可比 1993 年更晚出现。",
      steps: [
        {
          title: "复制决策更慢",
          reasoning:
            "新机构需要先了解授权条款，或另行开发兼容客户端。愿意承担成本的早期发布者可能较少。",
        },
        {
          title: "兼容实现可能分化",
          reasoning:
            "不同机构若先以自己的需求为重，文档格式与链接行为就可能出现差异，增加互访成本。",
        },
        {
          title: "开放时点影响恢复速度",
          reasoning:
            "开放后，推广的速度还取决于浏览器、出版工作流和已经累积的内容。已有的开放服务可以降低迁移成本。",
        },
      ],
      limit:
        "延迟开放不等于延迟发明，也无法换算成固定三十年。关键证据是许可障碍持续多久，以及同时有哪些可互通的替代方案。",
    },
  ],
};

export default function WhatIfInternetDelayed(props: ScenarioRouteProps) {
  return <ScenarioReader scenario={scenario} {...props} />;
}
