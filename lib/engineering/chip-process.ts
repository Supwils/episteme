export type ChipStage = {
  id: string;
  order: number;
  name: string;
  what: string;
  why: string;
};

export const CHIP_STAGES: readonly ChipStage[] = [
  {
    id: "oxidation",
    order: 1,
    name: "氧化",
    what: "在硅片表面生长一层二氧化硅，作为后续图形的掩蔽或栅介质的起点。",
    why: "氧化层把“要刻的”和“要保住的”分开，也是 MOS 结构里绝缘的物理基础。",
  },
  {
    id: "lithography",
    order: 2,
    name: "光刻",
    what: "涂胶、曝光、显影，把掩模上的图形转到光刻胶。",
    why: "这是平面工艺把二维设计变成晶圆上可刻蚀边界的步骤；分辨率限制整条制程能做多细。",
  },
  {
    id: "etch",
    order: 3,
    name: "刻蚀",
    what: "用湿法或等离子体去掉未被胶保护的薄膜，把图形转移到硬膜或硅里。",
    why: "刻蚀决定侧壁形状；各向异性刻蚀才能做出高深宽比的槽和孔。",
  },
  {
    id: "deposition",
    order: 4,
    name: "薄膜淀积",
    what: "用 CVD、PVD 或外延长出多晶硅、介质或金属层。",
    why: "器件是一层层叠出来的；淀积均匀性决定整片良率。",
  },
  {
    id: "implant",
    order: 5,
    name: "离子注入",
    what: "把掺杂原子打进硅中，再退火激活，形成源漏或阱。",
    why: "阈值电压和导电类型由掺杂分布决定，而不是由“画出来的线”单独决定。",
  },
  {
    id: "cmp",
    order: 6,
    name: "化学机械抛光",
    what: "把起伏的薄膜磨平，给下一层光刻一个平坦表面。",
    why: "多层金属互连若高低不平，光刻焦深会不够，断线与短路都会上升。",
  },
  {
    id: "metal",
    order: 7,
    name: "金属互连",
    what: "刻孔、填铜或铝、做阻挡层，把晶体管连成电路。",
    why: "延迟越来越来自连线而不是晶体管；互连层数是性能与成本的权衡。",
  },
  {
    id: "package",
    order: 8,
    name: "封装测试",
    what: "划片、键合或凸点、塑封，再做电测与老化。",
    why: "芯片要散热、要接到电路板、还要在运输和寿命里活着——封装是系统边界。",
  },
];
