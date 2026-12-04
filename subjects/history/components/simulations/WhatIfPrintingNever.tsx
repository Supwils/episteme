"use client";

import {
  ScenarioReader,
  type HistoryScenarioDetail,
  type ScenarioRouteProps,
} from "./ScenarioReader";

const scenario: HistoryScenarioDetail = {
  id: "printing-never",
  question:
    "将约束放在 15 世纪欧洲的机械印刷。东亚已有的印刷工艺、欧洲已有的手抄传播和读者需求都保留。",
  evidence: [
    {
      time: "868 年",
      fact: "敦煌出土的汉文《金刚经》卷轴采用木版印刷，卷末保留明确刊印日期。",
      source: {
        label: "英国图书馆 · 《金刚经》藏品记录",
        url: "https://idp.bl.uk/collection/51FDAEAFB4A24E2E9981692A98130BC8/",
      },
    },
    {
      time: "1377 年",
      fact: "高丽清州兴德寺用金属活字印行《直指》。法国国家图书馆保存的下卷记录了刊印年月和地点。",
      source: {
        label: "联合国教科文组织 · 《直指》档案",
        url: "https://www.unesco.org/en/memory-world/baegun-hwasang-chorok-buljo-jikji-simche-yojeol-volii-second-volume-anthology-great-buddhist-priests",
      },
    },
    {
      time: "约 1455 年",
      fact: "古腾堡工场在美因茨印成拉丁文《圣经》。印制的副本有纸本和羊皮纸本，留下了同一排版批量复制的实物。",
      source: {
        label: "美国国会图书馆 · 古腾堡《圣经》",
        url: "https://www.loc.gov/exhibits/bibles/interactives/gutenberg/index.html",
      },
    },
  ],
  branches: [
    {
      id: "manuscript",
      title: "手抄本承担更多传播",
      premise: "欧洲活字工场扩张放慢，书商和学校继续大量订购抄本。",
      steps: [
        {
          title: "复制成本较难随数量下降",
          reasoning:
            "多抄一部就要为这部书再投入人工。需求上升时，培训抄工和组织校勘可能先成为瓶颈。",
        },
        {
          title: "出版选择向稳定订单倾斜",
          reasoning:
            "有固定读者的法律、教会和学校用书更容易筹到复制费用，小众著作需要寻找新的资助途径。",
        },
        {
          title: "传播渠道重新组合",
          reasoning:
            "朗读、讲授、书信、画版和跨城借阅仍可帮助传播。拿同一论点的不同载体比较，比假定思想运动不会发生更有用。",
        },
      ],
      limit:
        "复制慢只解释传播成本的一部分。还需要查阅学校、书商与教会怎么采购，才知道哪些文本真正减少。",
    },
    {
      id: "woodblock",
      title: "雕版与活字并行发展",
      premise: "欧洲机械印刷普及推迟，作坊先增加木版及现有制版工艺的使用。",
      steps: [
        {
          title: "重印与改版的成本分开",
          reasoning:
            "固定版面反复印制可摊薄制版成本。频繁更换内容时，整版重刻会更费工，容易改排的活字更有优势。",
        },
        {
          title: "不同需求采用不同工艺",
          reasoning:
            "插图、固定祈祷文本和短单张可能先扩大复制。频繁修订的长书仍可能依赖抄写或等待活字作坊。",
        },
        {
          title: "比较东亚与欧洲的选择",
          reasoning:
            "东亚曾同时使用木版和金属活字。纸张、字模数量、发行规模和修改频率都能影响工艺取舍。",
        },
      ],
      limit:
        "看到木版工艺的优势并不能证明某项技术会通过一条特定路线传入欧洲。技术传播需要另外的接触与采纳证据。",
    },
    {
      id: "other-workshop",
      title: "欧洲其他工场先完成同类工艺",
      premise: "古腾堡工场未能把设备和工序组合起来，别的欧洲作坊继续试验。",
      steps: [
        {
          title: "组合工艺仍可被尝试",
          reasoning:
            "铸字、油墨、纸张和施压设备需要同时稳定。如果某处能负担试错，类似流程仍然有机会出现。",
        },
        {
          title: "新中心带来另一批书目",
          reasoning:
            "率先稳定复制的作坊可能服务不同的城市、语言和书市。第一批大印量书籍的类型随之变化。",
        },
        {
          title: "扩散取决于经营条件",
          reasoning:
            "只有有足够需求、融资和发行网络，作坊工艺才会扩散。跨城传播的速度要和可取得的订单一起评估。",
        },
      ],
      limit:
        "更换首个成功工场无法推出科技革命的精确延迟年数。寻找近邻城市的经营档案，才能约束这一推演。",
    },
  ],
};

export default function WhatIfPrintingNever(props: ScenarioRouteProps) {
  return <ScenarioReader scenario={scenario} {...props} />;
}
