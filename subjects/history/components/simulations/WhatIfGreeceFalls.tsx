"use client";

import {
  ScenarioReader,
  type HistoryScenarioDetail,
  type ScenarioRouteProps,
} from "./ScenarioReader";

const herodotusBookEight =
  "https://en.wikisource.org/wiki/The_History_of_Herodotus_(Macaulay)/Book_VIII";
const scenario: HistoryScenarioDetail = {
  id: "greece-falls",
  question:
    "只把萨拉米斯的海战结果改为波斯获胜。分别推演短期与长期的政治后果，并检查每一步需要哪些额外条件。",
  evidence: [
    {
      time: "萨拉米斯之战前",
      fact: "希罗多德记载，许多雅典人已撤离，波斯军队在海战前占领雅典。雅典城与继续作战的希腊联军应分别来看。",
      source: { label: "希罗多德《历史》卷八 40–41、51–53 节", url: herodotusBookEight },
    },
    {
      time: "公元前 480 年",
      fact: "萨拉米斯一战中，希腊城邦的联军舰队击败波斯舰队。古代叙事提供事件线索，也反映了作者立场。",
      source: { label: "希罗多德《历史》卷八 83–96 节", url: herodotusBookEight },
    },
    {
      time: "次年",
      fact: "陆上的战争仍在继续。希罗多德在下一卷记载了普拉提亚战事和希腊联军获胜。",
      source: {
        label: "希罗多德《历史》卷九 59–70 节",
        url: "https://en.wikisource.org/wiki/The_History_of_Herodotus_(Macaulay)/Book_IX",
      },
    },
  ],
  branches: [
    {
      id: "persian-dominance",
      title: "波斯扩大对部分城邦的控制",
      premise: "海战失利削弱联军，部分城邦随后承认波斯的政治权威。",
      steps: [
        {
          title: "城邦的谈判位置改变",
          reasoning: "爱琴海的海上联系较难维持时，部分城邦可能优先保存粮食来源和商业通路。",
        },
        {
          title: "政治义务可能改变",
          reasoning:
            "若波斯能够长期维持统治，可要求地方纳贡或承认新的权力安排。地方精英的合作程度将影响自治范围。",
        },
        {
          title: "政治变化与文化存续分开",
          reasoning: "地方语言、著作、教育和工艺仍可能跨城邦流通，传播也可能改走新的商贸网络。",
        },
      ],
      limit:
        "一项海战结果不足以推知征服持续多久。要让这一支成立，还须解释长期供给、地方合作和联军余部的政治选择。",
    },
    {
      id: "regional-settlement",
      title: "部分城邦达成有限和解",
      premise: "海战后双方资源受限，某些地区选择缴纳贡赋或承认边界以换取地方自治。",
      steps: [
        {
          title: "短期停战成为选项",
          reasoning: "城邦可能通过保留本地政府和交换贸易条件来缩减直接战争成本。",
        },
        {
          title: "自治规则因地而异",
          reasoning:
            "港口、岛屿和内陆城邦拥有不同收入与盟友，协议可能各自限制贸易、税赋或外交活动。",
        },
        {
          title: "联盟形态继续变化",
          reasoning:
            "局部和解会改变邻近城邦对共同防卫的判断。新安排必须面对贸易中断和盟友改变立场等风险。",
        },
      ],
      limit:
        "有限和解依赖双方愿意执行协议。没有资金、地方代表或争议解决方式的证据，无法断定谈判成功。",
    },
    {
      id: "alliance-reforms",
      title: "联军在失利后重新组织",
      premise: "海战虽败，仍有城邦保有陆军、后方资源和继续合作的意愿。",
      steps: [
        {
          title: "重心转向仍能维持的地区",
          reasoning: "失败可能削弱雅典的声望，但南部城邦和其他盟友也能影响联军的组织方式。",
        },
        {
          title: "战争与谈判并存",
          reasoning: "各地愿意承担的成本不同，联军可能在重新集结的同时尝试争取附属城邦的支持。",
        },
        {
          title: "战后影响力重新分配",
          reasoning: "即使联军最终免于被长期控制，参与组织和承担支出的城邦也可能获得更多话语权。",
        },
      ],
      limit:
        "联军能否重建取决于战败后保存的资源和跨城邦合作。仅凭一次胜负，无法推断后世哲学或政治制度的存亡。",
    },
  ],
};

export default function WhatIfGreeceFalls(props: ScenarioRouteProps) {
  return <ScenarioReader scenario={scenario} {...props} />;
}
