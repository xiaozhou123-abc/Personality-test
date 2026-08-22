// EXPORTS: IQuestionOption, IQuestion, MOCK_QUESTIONS
export interface IQuestionOption {
  id: string
  text: string
  weights: Record<string, number>
}

export interface IQuestion {
  id: string
  index: number
  text: string
  options: IQuestionOption[]
}

export const MOCK_QUESTIONS: IQuestion[] = [
  {
    id: '1',
    index: 1,
    text: '面对一个重大决策时，你通常会？',
    options: [
      { id: '1a', text: '凭直觉和灵感，想到就做', weights: { libai: 3, taoyuanming: 2 } },
      { id: '1b', text: '深思熟虑，分析各种可能', weights: { zhugeliang: 3, liqingzhao: 2 } },
      { id: '1c', text: '果断拍板，绝不拖泥带水', weights: { caocao: 3, wuzetian: 2, yuefei: 2 } },
      { id: '1d', text: '看看情况，随遇而安', weights: { sushi: 3, taoyuanming: 2 } },
    ],
  },
  {
    id: '2',
    index: 2,
    text: '朋友聚会时，你通常是？',
    options: [
      { id: '2a', text: '全场焦点，谈笑风生', weights: { libai: 3, sushi: 2 } },
      { id: '2b', text: '默默观察，偶尔发言', weights: { zhugeliang: 2, liqingzhao: 3 } },
      { id: '2c', text: '主导话题，掌控节奏', weights: { caocao: 3, wuzetian: 3 } },
      { id: '2d', text: '安静陪伴，享受氛围', weights: { taoyuanming: 3, yuefei: 1 } },
    ],
  },
  {
    id: '3',
    index: 3,
    text: '你最向往的人生是？',
    options: [
      { id: '3a', text: '建功立业，名垂青史', weights: { caocao: 3, wuzetian: 3, yuefei: 2 } },
      { id: '3b', text: '自由自在，游历天下', weights: { libai: 3, taoyuanming: 2 } },
      { id: '3c', text: '淡泊明志，归隐田园', weights: { taoyuanming: 3, liqingzhao: 1 } },
      { id: '3d', text: '才华施展，不负此生', weights: { sushi: 2, zhugeliang: 3, liqingzhao: 2 } },
    ],
  },
  {
    id: '4',
    index: 4,
    text: '遇到挫折困境时，你的态度是？',
    options: [
      { id: '4a', text: '越挫越勇，绝不认输', weights: { yuefei: 3, wuzetian: 2 } },
      { id: '4b', text: '豁达乐观，一笑而过', weights: { sushi: 3, libai: 2 } },
      { id: '4c', text: '冷静分析，寻找对策', weights: { zhugeliang: 3, caocao: 2 } },
      { id: '4d', text: '退一步海阔天空', weights: { taoyuanming: 3, liqingzhao: 2 } },
    ],
  },
  {
    id: '5',
    index: 5,
    text: '你更喜欢哪种美学风格？',
    options: [
      { id: '5a', text: '雄浑大气，气势磅礴', weights: { caocao: 3, yuefei: 2 } },
      { id: '5b', text: '浪漫飘逸，天马行空', weights: { libai: 3, sushi: 2 } },
      { id: '5c', text: '清雅恬淡，自然天成', weights: { taoyuanming: 3, zhugeliang: 1 } },
      { id: '5d', text: '婉约细腻，意境深远', weights: { liqingzhao: 3, wuzetian: 1 } },
    ],
  },
  {
    id: '6',
    index: 6,
    text: '在团队合作中，你倾向于扮演？',
    options: [
      { id: '6a', text: '运筹帷幄的军师', weights: { zhugeliang: 3, caocao: 1 } },
      { id: '6b', text: '冲锋陷阵的先锋', weights: { yuefei: 3, libai: 1 } },
      { id: '6c', text: '掌控全局的领袖', weights: { wuzetian: 3, caocao: 3 } },
      { id: '6d', text: '创意灵感的来源', weights: { libai: 2, sushi: 3, liqingzhao: 2 } },
    ],
  },
  {
    id: '7',
    index: 7,
    text: '对于财富和名利，你的看法是？',
    options: [
      { id: '7a', text: '追求卓越，要做就做最好', weights: { wuzetian: 3, caocao: 2 } },
      { id: '7b', text: '天生我材必有用，千金散尽还复来', weights: { libai: 3, sushi: 2 } },
      { id: '7c', text: '身外之物，够用就好', weights: { taoyuanming: 3, zhugeliang: 1 } },
      { id: '7d', text: '取之有道，用之有度', weights: { zhugeliang: 2, yuefei: 2, liqingzhao: 2 } },
    ],
  },
  {
    id: '8',
    index: 8,
    text: '你最欣赏的品质是？',
    options: [
      { id: '8a', text: '忠诚正直，坚守原则', weights: { yuefei: 3, zhugeliang: 2 } },
      { id: '8b', text: '智慧谋略，深谋远虑', weights: { zhugeliang: 3, caocao: 2 } },
      { id: '8c', text: '勇敢果断，敢作敢当', weights: { wuzetian: 2, caocao: 2, yuefei: 1 } },
      { id: '8d', text: '洒脱自在，率性而为', weights: { libai: 3, taoyuanming: 2, sushi: 2 } },
    ],
  },
  {
    id: '9',
    index: 9,
    text: '周末有空，你更愿意？',
    options: [
      { id: '9a', text: '游山玩水，亲近自然', weights: { libai: 2, taoyuanming: 3 } },
      { id: '9b', text: '读书写作，沉浸文艺', weights: { liqingzhao: 3, sushi: 2, zhugeliang: 1 } },
      { id: '9c', text: '社交聚会，结识朋友', weights: { caocao: 2, wuzetian: 2, sushi: 2 } },
      { id: '9d', text: '锻炼身体，充实自己', weights: { yuefei: 3, wuzetian: 1 } },
    ],
  },
  {
    id: '10',
    index: 10,
    text: '如果可以穿越，你最想去哪个朝代？',
    options: [
      { id: '10a', text: '盛唐 — 气象万千，诗歌鼎盛', weights: { libai: 3, wuzetian: 2 } },
      { id: '10b', text: '三国 — 群雄逐鹿，英雄辈出', weights: { caocao: 3, zhugeliang: 3 } },
      { id: '10c', text: '宋朝 — 文风鼎盛，雅士如云', weights: { sushi: 3, liqingzhao: 3 } },
      { id: '10d', text: '东晋 — 山水田园，隐逸之风', weights: { taoyuanming: 3, yuefei: 1 } },
    ],
  },
]

// Every result character receives several high-signal answer paths. These
// weights extend the original eight-character question set without changing it.
const EXTRA_OPTION_WEIGHTS: Record<string, Record<string, number>> = {
  '1a': { quyuan: 2, yangguifei: 1 }, '1b': { wangyangming: 3, simaqian: 2, wangxizhi: 2 }, '1c': { zhuyuanzhang: 3, banchao: 3, qijiguang: 2, mulan: 2 }, '1d': { baijuyi: 2, dufu: 1 },
  '2a': { baijuyi: 3, yangguifei: 2 }, '2b': { dufu: 3, simaqian: 3, wangxizhi: 2 }, '2c': { zhuyuanzhang: 2, qijiguang: 3, banchao: 2 }, '2d': { wangyangming: 2, quyuan: 2, mulan: 2 },
  '3a': { zhuyuanzhang: 3, banchao: 2, qijiguang: 2 }, '3b': { wangxizhi: 2, quyuan: 2 }, '3c': { wangyangming: 3, dufu: 1, baijuyi: 1 }, '3d': { xinqiji: 2, simaqian: 2, yangguifei: 2 },
  '4a': { mulan: 3, xinqiji: 2 }, '4b': { baijuyi: 2, yangguifei: 2 }, '4c': { wangyangming: 3, qijiguang: 2, simaqian: 2 }, '4d': { wangxizhi: 3, dufu: 2, quyuan: 2 },
  '5a': { qijiguang: 3, banchao: 2, zhuyuanzhang: 2 }, '5b': { xinqiji: 3, quyuan: 2, yangguifei: 2 }, '5c': { wangxizhi: 3, wangyangming: 2, baijuyi: 2 }, '5d': { yangguifei: 2, dufu: 2, simaqian: 2 },
  '6a': { qijiguang: 3, wangyangming: 2, simaqian: 2 }, '6b': { mulan: 3, banchao: 3, xinqiji: 2 }, '6c': { zhuyuanzhang: 3, qijiguang: 2 }, '6d': { yangguifei: 3, baijuyi: 2, quyuan: 2, wangxizhi: 2 },
  '7a': { zhuyuanzhang: 3, banchao: 2, qijiguang: 2 }, '7b': { xinqiji: 2, quyuan: 2, yangguifei: 2 }, '7c': { wangyangming: 3, baijuyi: 2, wangxizhi: 2 }, '7d': { simaqian: 3, dufu: 2, mulan: 2 },
  '8a': { mulan: 3, simaqian: 2, qijiguang: 2 }, '8b': { wangyangming: 3, banchao: 2, zhuyuanzhang: 2 }, '8c': { xinqiji: 2, zhuyuanzhang: 2, mulan: 2 }, '8d': { wangxizhi: 3, quyuan: 2, yangguifei: 2, baijuyi: 2 },
  '9a': { wangxizhi: 3, quyuan: 2 }, '9b': { dufu: 3, simaqian: 2, baijuyi: 2 }, '9c': { yangguifei: 2, banchao: 2, zhuyuanzhang: 2 }, '9d': { xinqiji: 2, mulan: 3, qijiguang: 3 },
  '10a': { yangguifei: 2, dufu: 2, baijuyi: 2 }, '10b': { banchao: 3, qijiguang: 2, zhuyuanzhang: 2 }, '10c': { xinqiji: 3, wangyangming: 2, simaqian: 2 }, '10d': { wangxizhi: 3, quyuan: 2, mulan: 2 },
}

MOCK_QUESTIONS.forEach((question) => question.options.forEach((option) => Object.assign(option.weights, EXTRA_OPTION_WEIGHTS[option.id])))
