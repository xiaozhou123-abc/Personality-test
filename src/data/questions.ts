export type Trait = 'decisiveness' | 'insight' | 'empathy' | 'expression' | 'resilience' | 'openness'

export interface IQuestionOption {
  id: string
  text: string
  weights: Record<string, number>
  traits: Partial<Record<Trait, number>>
}

export interface IQuestion {
  id: string
  index: number
  dimension: string
  text: string
  options: IQuestionOption[]
}

type Profile = keyof typeof TRAIT_PROFILES
const TRAIT_PROFILES = {
  command: { decisiveness: 3, resilience: 1 },
  analysis: { insight: 3, resilience: 1 },
  care: { empathy: 3, expression: 1 },
  create: { expression: 3, openness: 2 },
  discipline: { resilience: 3, decisiveness: 1 },
  explore: { openness: 3, decisiveness: 1 },
  reflect: { insight: 2, empathy: 2 },
  connect: { empathy: 2, expression: 2 },
} as const

const option = (id: string, text: string, weights: Record<string, number>, profile: Profile): IQuestionOption => ({ id, text, weights, traits: TRAIT_PROFILES[profile] })
const question = (id: number, dimension: string, text: string, options: IQuestionOption[]): IQuestion => ({ id: `q${id}`, index: id, dimension, text, options })

// Each question introduces a distinct real-life tradeoff. This prevents one
// personality style from winning merely because the same preference is asked repeatedly.
export const MOCK_QUESTIONS: IQuestion[] = [
  question(1, '决策方式', '项目只剩一天，关键信息还不完整。你会先怎么做？', [
    option('q1a', '先列出已知条件和风险，再决定要不要推进。', { zhugeliang: 4, qijiguang: 3, simaqian: 1 }, 'analysis'),
    option('q1b', '先拍板保住最重要的目标，细节边做边补。', { caocao: 4, wuzetian: 3, zhuyuanzhang: 2 }, 'command'),
    option('q1c', '另找一条绕开问题的路径，宁可重做方案。', { libai: 3, xinqiji: 2, banchao: 2 }, 'explore'),
    option('q1d', '先和受影响的人沟通，确保没有人被突然丢下。', { dufu: 3, baijuyi: 3, mulan: 2 }, 'care'),
  ]),
  question(2, '表达风格', '在陌生人的聚会里，你通常会怎样进入状态？', [
    option('q2a', '主动抛出有趣的话题，让场子先热起来。', { libai: 3, sushi: 3, yangguifei: 2 }, 'create'),
    option('q2b', '先听别人怎么说，找到值得继续聊的人。', { liqingzhao: 3, wangxizhi: 2, simaqian: 2 }, 'reflect'),
    option('q2c', '观察每个人的位置，慢慢把对话组织起来。', { caocao: 3, wuzetian: 3, banchao: 2 }, 'command'),
    option('q2d', '照顾落单的人，让每个人都自在一点。', { baijuyi: 3, dufu: 2, mulan: 2 }, 'connect'),
  ]),
  question(3, '价值取向', '得到一笔意外资源时，你更愿意把它用在？', [
    option('q3a', '投入一个更大的目标，换取未来的主动权。', { zhuyuanzhang: 3, caocao: 3, wuzetian: 2 }, 'command'),
    option('q3b', '学习或创作，让自己拥有新的表达能力。', { sushi: 3, wangxizhi: 3, liqingzhao: 2 }, 'create'),
    option('q3c', '留出安全垫，减少未来不确定带来的牵制。', { qijiguang: 3, simaqian: 2, yuefei: 2 }, 'discipline'),
    option('q3d', '和在意的人分享，让关系变得更稳固。', { baijuyi: 3, yangguifei: 2, dufu: 2 }, 'care'),
  ]),
  question(4, '陌生任务', '接到一个你从未做过、也没人教的任务时？', [
    option('q4a', '拆成小块研究，先搭起可靠的方法。', { zhugeliang: 3, wangyangming: 3, qijiguang: 2 }, 'analysis'),
    option('q4b', '先上手试，边碰壁边找出规则。', { banchao: 3, xinqiji: 3, mulan: 2 }, 'explore'),
    option('q4c', '找最擅长的人请教，尽快把资源连起来。', { caocao: 3, wuzetian: 2, baijuyi: 2 }, 'connect'),
    option('q4d', '把它变成有趣的实验，先找到自己的玩法。', { libai: 3, sushi: 2, wangxizhi: 2 }, 'create'),
  ]),
  question(5, '事实判断', '你发现大家都相信的结论可能错了，你会？', [
    option('q5a', '重新核对证据，哪怕因此显得不合群。', { simaqian: 4, wangyangming: 3, zhugeliang: 2 }, 'analysis'),
    option('q5b', '先判断什么时候指出最有效，再选择时机。', { caocao: 3, banchao: 3, wuzetian: 2 }, 'command'),
    option('q5c', '直接说出不同意见，不能让错误继续扩散。', { quyuan: 3, yuefei: 3, dufu: 2 }, 'discipline'),
    option('q5d', '换一种更容易被接受的说法，让大家自己看见。', { baijuyi: 3, sushi: 2, liqingzhao: 2 }, 'create'),
  ]),
  question(6, '计划受阻', '认真准备的计划临时被打断，你最自然的反应是？', [
    option('q6a', '迅速重排优先级，保证核心目标不失速。', { qijiguang: 4, zhugeliang: 3, zhuyuanzhang: 2 }, 'discipline'),
    option('q6b', '寻找新机会，原计划失效也许正好能转向。', { xinqiji: 3, libai: 2, banchao: 3 }, 'explore'),
    option('q6c', '先稳定情绪和关系，不让混乱继续传染。', { mulan: 3, dufu: 2, baijuyi: 2 }, 'care'),
    option('q6d', '退一步重新审视，先弄清到底哪里判断错了。', { wangyangming: 3, simaqian: 2, taoyuanming: 2 }, 'reflect'),
  ]),
  question(7, '学习习惯', '学一个复杂技能时，你最依赖哪种方式？', [
    option('q7a', '反复练基本功，直到动作变成习惯。', { qijiguang: 4, yuefei: 3, wangxizhi: 2 }, 'discipline'),
    option('q7b', '理解背后的原理，知道它为什么这样运作。', { wangyangming: 3, zhugeliang: 3, simaqian: 2 }, 'analysis'),
    option('q7c', '找一个鲜活作品模仿，再慢慢长出自己的风格。', { sushi: 3, liqingzhao: 3, libai: 2 }, 'create'),
    option('q7d', '直接放进真实场景里，用反馈逼自己成长。', { banchao: 3, zhuyuanzhang: 2, mulan: 2 }, 'explore'),
  ]),
  question(8, '观点分歧', '朋友向你倾诉一个明显做错的选择，你会？', [
    option('q8a', '先陪他把感受说完，再一起看下一步。', { baijuyi: 3, dufu: 3, yangguifei: 2 }, 'care'),
    option('q8b', '把利弊摊开，帮他恢复清晰的判断。', { zhugeliang: 3, wangyangming: 3, qijiguang: 1 }, 'analysis'),
    option('q8c', '直说问题所在，关系也不能替代原则。', { yuefei: 3, quyuan: 3, simaqian: 2 }, 'discipline'),
    option('q8d', '用一个故事或例子提醒他，给他自己选择的空间。', { sushi: 3, libai: 2, liqingzhao: 2 }, 'create'),
  ]),
  question(9, '团队位置', '团队长期低效但没人愿意站出来时，你会？', [
    option('q9a', '直接承担组织者，把目标、分工和期限定下来。', { wuzetian: 4, caocao: 3, zhuyuanzhang: 2 }, 'command'),
    option('q9b', '先找到卡点，做一个能被执行的流程。', { qijiguang: 3, zhugeliang: 3, wangyangming: 2 }, 'analysis'),
    option('q9c', '私下逐个沟通，把大家重新拉回同一件事。', { mulan: 3, baijuyi: 2, dufu: 2 }, 'connect'),
    option('q9d', '做出一个小成果，让大家愿意主动跟上。', { xinqiji: 3, banchao: 2, sushi: 2 }, 'explore'),
  ]),
  question(10, '责任边界', '你发现队友出了错，而他可能因此被严厉责备。你会？', [
    option('q10a', '先补救，事后一起复盘，不让他独自承担。', { mulan: 3, qijiguang: 3, dufu: 2 }, 'care'),
    option('q10b', '如实说明事实，责任必须被清楚地划分。', { simaqian: 3, yuefei: 3, quyuan: 2 }, 'discipline'),
    option('q10c', '替他争取机会，但同时给出可信的改进方案。', { wuzetian: 3, caocao: 2, banchao: 2 }, 'command'),
    option('q10d', '把失误变成团队的经验，避免同样的事再发生。', { wangyangming: 3, zhugeliang: 3, qijiguang: 2 }, 'analysis'),
  ]),
  question(11, '创意受阻', '你的想法第一次被否定时，你更可能？', [
    option('q11a', '换一个更有说服力的呈现方式，再争取一次。', { liqingzhao: 3, baijuyi: 2, sushi: 3 }, 'create'),
    option('q11b', '继续打磨核心，等它足够好再让人无法忽视。', { wangxizhi: 3, simaqian: 2, qijiguang: 2 }, 'discipline'),
    option('q11c', '去找不同路径，原来的形式不重要。', { libai: 3, xinqiji: 3, yangguifei: 1 }, 'explore'),
    option('q11d', '先问清否定的原因，找出真正的分歧。', { wangyangming: 3, zhugeliang: 2, dufu: 1 }, 'analysis'),
  ]),
  question(12, '冲突现场', '两位重要的人在你面前争执不下时？', [
    option('q12a', '先让双方被听见，再找能共同接受的部分。', { baijuyi: 3, dufu: 3, sushi: 2 }, 'connect'),
    option('q12b', '抓住关键事实，避免讨论继续偏离。', { simaqian: 3, zhugeliang: 3, wangyangming: 2 }, 'analysis'),
    option('q12c', '明确站在我认为正确的一边，不做模糊调和。', { quyuan: 3, yuefei: 3, mulan: 1 }, 'discipline'),
    option('q12d', '重设规则和目标，让争执回到可以解决的层面。', { wuzetian: 3, caocao: 3, qijiguang: 2 }, 'command'),
  ]),
  question(13, '成就标准', '什么样的成果最让你觉得“这件事值得”？', [
    option('q13a', '把一个长期目标真的做成，并能留下秩序。', { zhuyuanzhang: 3, qijiguang: 3, wuzetian: 2 }, 'command'),
    option('q13b', '说出了以前没人说清楚的感受或想法。', { libai: 3, liqingzhao: 3, quyuan: 2 }, 'create'),
    option('q13c', '在关键时刻守住该守的东西。', { yuefei: 3, mulan: 3, dufu: 2 }, 'discipline'),
    option('q13d', '让周围的人因为我而更轻松、更有力量。', { baijuyi: 3, sushi: 2, yangguifei: 2 }, 'care'),
  ]),
  question(14, '风险偏好', '一个机会回报很高，但失败代价也大。你会？', [
    option('q14a', '先算清最坏结果，能承受才下注。', { caocao: 3, banchao: 3, zhugeliang: 2 }, 'analysis'),
    option('q14b', '机会难得，准备到位就果断出手。', { xinqiji: 3, zhuyuanzhang: 3, wuzetian: 2 }, 'command'),
    option('q14c', '不急着选，先看看它是不是自己真正想要的。', { taoyuanming: 3, wangyangming: 2, wangxizhi: 2 }, 'reflect'),
    option('q14d', '若能保护好身边的人，我愿意承担风险。', { mulan: 3, yuefei: 2, dufu: 2 }, 'care'),
  ]),
  question(15, '不被理解', '当你的选择长期不被身边人理解时？', [
    option('q15a', '把路走出来，用结果回应质疑。', { simaqian: 3, qijiguang: 3, zhuyuanzhang: 2 }, 'discipline'),
    option('q15b', '仍然保留自己的表达，不愿为了合群而失真。', { quyuan: 3, libai: 3, liqingzhao: 2 }, 'create'),
    option('q15c', '反复检视自己，确认这是不是执念。', { wangyangming: 3, wangxizhi: 2, dufu: 2 }, 'reflect'),
    option('q15d', '找能理解的人结成同行者，慢慢扩大共识。', { baijuyi: 3, sushi: 2, banchao: 2 }, 'connect'),
  ]),
  question(16, '日常能量', '忙碌一周后，什么最能让你恢复？', [
    option('q16a', '独处、散步或与自然待在一起。', { taoyuanming: 4, wangxizhi: 3, quyuan: 1 }, 'reflect'),
    option('q16b', '读书、写作或做一件安静的创作。', { liqingzhao: 3, dufu: 3, simaqian: 2 }, 'create'),
    option('q16c', '和朋友聚在一起，交换见闻与情绪。', { sushi: 3, baijuyi: 3, yangguifei: 2 }, 'connect'),
    option('q16d', '运动、训练或完成一件具体的小事。', { yuefei: 3, mulan: 3, qijiguang: 2 }, 'discipline'),
  ]),
  question(17, '美感判断', '哪种场景最容易让你停下来多看一会儿？', [
    option('q17a', '辽阔山河与强烈的时代气象。', { libai: 3, caocao: 2, xinqiji: 2 }, 'explore'),
    option('q17b', '细微的人情、旧物和一句说不尽的话。', { liqingzhao: 3, dufu: 3, baijuyi: 2 }, 'create'),
    option('q17c', '节制、留白和经得起久看的结构。', { wangxizhi: 3, wangyangming: 2, qijiguang: 2 }, 'reflect'),
    option('q17d', '秩序感明确、每个人各司其职的画面。', { wuzetian: 3, zhuyuanzhang: 3, zhugeliang: 2 }, 'command'),
  ]),
  question(18, '承诺兑现', '答应别人的事变得比预计困难得多时？', [
    option('q18a', '继续扛到底，承诺不该轻易撤回。', { yuefei: 3, qijiguang: 3, mulan: 3 }, 'discipline'),
    option('q18b', '坦诚说明变化，重新协商一个能做到的版本。', { baijuyi: 3, dufu: 2, sushi: 2 }, 'care'),
    option('q18c', '换方法和资源，只要目标还能完成就不算失信。', { zhugeliang: 3, banchao: 2, caocao: 2 }, 'analysis'),
    option('q18d', '先确认这份承诺是否仍然值得投入全部代价。', { taoyuanming: 2, wangyangming: 3, simaqian: 2 }, 'reflect'),
  ]),
  question(19, '历史选择', '如果可以进入一个时代，你最想靠近哪种位置？', [
    option('q19a', '站在变革中心，参与塑造新的格局。', { wuzetian: 3, caocao: 3, zhuyuanzhang: 2 }, 'command'),
    option('q19b', '在边地和未知处行动，见更大的世界。', { banchao: 3, xinqiji: 3, mulan: 2 }, 'explore'),
    option('q19c', '记录真实发生过的一切，给后来人留下证据。', { simaqian: 4, dufu: 2, baijuyi: 2 }, 'analysis'),
    option('q19d', '用作品保存一个时代的情绪和美。', { liqingzhao: 3, libai: 3, wangxizhi: 2 }, 'create'),
  ]),
  question(20, '原则考验', '规则和人情发生冲突时，你通常更在意？', [
    option('q20a', '先守住底线，例外会让规则失去意义。', { yuefei: 3, qijiguang: 3, quyuan: 2 }, 'discipline'),
    option('q20b', '先看这个人是否真的需要被理解和帮助。', { dufu: 3, baijuyi: 3, yangguifei: 1 }, 'care'),
    option('q20c', '规则是为结果服务的，必要时应该调整。', { caocao: 3, wuzetian: 3, zhuyuanzhang: 2 }, 'command'),
    option('q20d', '要先把具体事实理清，不能只凭立场判断。', { wangyangming: 3, zhugeliang: 3, simaqian: 2 }, 'analysis'),
  ]),
  question(21, '自我要求', '你最容易对自己在哪件事上不满意？', [
    option('q21a', '还不够专业，离真正的熟练差得远。', { wangxizhi: 3, qijiguang: 3, liqingzhao: 2 }, 'discipline'),
    option('q21b', '没有把真正想表达的东西说出来。', { quyuan: 3, libai: 3, sushi: 2 }, 'create'),
    option('q21c', '没有做出足够有分量的选择和成果。', { wuzetian: 3, caocao: 3, xinqiji: 2 }, 'command'),
    option('q21d', '没有照顾好重要的人或答应过的事。', { mulan: 3, dufu: 3, yuefei: 2 }, 'care'),
  ]),
  question(22, '改变发生', '生活被迫进入一个全新阶段，你会如何安放自己？', [
    option('q22a', '先建立规律和基本盘，稳定下来再谈别的。', { qijiguang: 3, zhuyuanzhang: 3, taoyuanming: 2 }, 'discipline'),
    option('q22b', '把它当作重新发明自己的机会。', { libai: 3, xinqiji: 3, yangguifei: 2 }, 'explore'),
    option('q22c', '多看多问，先理解新环境里的隐性规则。', { banchao: 3, zhugeliang: 2, simaqian: 2 }, 'analysis'),
    option('q22d', '找到可靠的人和关系，慢慢构建新的归属。', { baijuyi: 3, sushi: 2, mulan: 2 }, 'connect'),
  ]),
  question(23, '留下什么', '十年后回看，你希望别人最记得你的哪一点？', [
    option('q23a', '在重要处敢担责，也把事情真正做成了。', { qijiguang: 3, mulan: 3, zhuyuanzhang: 2 }, 'discipline'),
    option('q23b', '有独特眼光，让人看见新的可能。', { wangyangming: 3, libai: 2, simaqian: 2 }, 'analysis'),
    option('q23c', '温柔而真诚，让人愿意靠近。', { baijuyi: 3, dufu: 3, yangguifei: 2 }, 'care'),
    option('q23d', '有力量和格局，能带人走出困境。', { caocao: 3, wuzetian: 3, banchao: 2 }, 'command'),
  ]),
  question(24, '内心方向', '哪句话最接近你想成为的人？', [
    option('q24a', '清醒地理解世界，也不放弃内心的尺度。', { wangyangming: 3, simaqian: 3, quyuan: 2 }, 'analysis'),
    option('q24b', '在热爱里活得自由，始终保有创造力。', { libai: 3, sushi: 3, wangxizhi: 2 }, 'create'),
    option('q24c', '在风浪里保持行动，让身边的人有所依靠。', { mulan: 3, yuefei: 3, qijiguang: 2 }, 'discipline'),
    option('q24d', '不争一时喧闹，仍能把自己的日子过深。', { taoyuanming: 3, liqingzhao: 2, dufu: 2 }, 'reflect'),
  ]),
]
