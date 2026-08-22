// EXPORTS: ICharacter, MOCK_CHARACTERS
export interface ICharacter {
  id: string
  name: string
  dynasty: string
  tags: string[]
  quote: string
  bio: string
  personality: string
  achievements: string[]
  imageUrl: string
}

const portraitImage = `${import.meta.env.BASE_URL}images/portrait.svg`

export const MOCK_CHARACTERS: ICharacter[] = [
  {
    id: 'libai',
    name: '李白',
    dynasty: '唐',
    tags: ['豪放不羁', '浪漫洒脱', '才华横溢'],
    quote: '天生我材必有用，千金散尽还复来。',
    bio: '李白，字太白，号青莲居士，唐代伟大的浪漫主义诗人，被后人誉为"诗仙"。其诗风雄奇飘逸，想象丰富，语言流转自然，音律和谐多变。一生游历四方，嗜酒如命，以诗酒为伴，留下无数千古名篇。',
    personality: '你性格豪放洒脱，向往自由不羁的生活。富有浪漫情怀和想象力，才华横溢且自信满满。面对生活中的不如意，你总能以豁达的心态一笑而过，追求精神上的独立与自在。',
    achievements: [
      '创作诗歌近千首，为唐代诗歌巅峰代表人物',
      '开创浪漫主义诗风，影响后世千年文学发展',
      '与杜甫并称"李杜"，为中国文学史上的双子星座'
    ],
    imageUrl: portraitImage
  },
  {
    id: 'sushi',
    name: '苏轼',
    dynasty: '宋',
    tags: ['豁达乐观', '才华横溢', '随遇而安'],
    quote: '竹杖芒鞋轻胜马，谁怕？一蓑烟雨任平生。',
    bio: '苏轼，字子瞻，号东坡居士，北宋著名文学家、书法家、画家。其诗词散文书画皆精，为"唐宋八大家"之一。一生仕途坎坷，多次被贬，却始终保持乐观豁达的人生态度，在困境中创作了大量传世佳作。',
    personality: '你是一个天性乐观、心胸开阔的人。无论顺境逆境，都能保持平和的心态，善于从生活中发现美好。才华出众却不张扬，为人真诚率直，有很强的人格魅力和感染力。',
    achievements: [
      '诗词文书画全才，宋代文学最高成就代表',
      '开创豪放词派，与辛弃疾并称"苏辛"',
      '为官一任造福一方，苏堤至今仍存'
    ],
    imageUrl: portraitImage
  },
  {
    id: 'caocao',
    name: '曹操',
    dynasty: '三国·魏',
    tags: ['雄才大略', '多疑果断', '抱负宏大'],
    quote: '老骥伏枥，志在千里；烈士暮年，壮心不已。',
    bio: '曹操，字孟德，东汉末年杰出的政治家、军事家、文学家、书法家。三国中曹魏政权的奠基人。其一生征战四方，统一北方，实行屯田制，恢复农业生产。同时也是建安文学的代表人物，诗风苍凉雄健。',
    personality: '你有远大的抱负和出色的领导才能，做事果断决绝，善于把握机会。思维缜密，观察力敏锐，有时显得谨慎多疑。你目标明确，意志坚定，为了理想可以付出不懈努力。',
    achievements: [
      '统一北方，结束中原地区长期战乱局面',
      '实行屯田制，恢复农业生产与社会秩序',
      '建安文学开创者，留下《短歌行》等千古名篇'
    ],
    imageUrl: portraitImage
  },
  {
    id: 'zhugeliang',
    name: '诸葛亮',
    dynasty: '三国·蜀',
    tags: ['智慧忠诚', '谨慎细致', '鞠躬尽瘁'],
    quote: '非淡泊无以明志，非宁静无以致远。',
    bio: '诸葛亮，字孔明，号卧龙，三国时期蜀汉丞相，杰出的政治家、军事家、文学家、发明家。一生"鞠躬尽瘁，死而后已"，成为后世忠臣与智者的代表人物。其智慧和品德为历代所推崇。',
    personality: '你是一个思维缜密、做事认真负责的人。极具智慧和谋略，善于分析和规划。为人忠诚可靠，有强烈的责任感和使命感，一旦认定目标就会全力以赴，是值得信赖和托付的人。',
    achievements: [
      '辅佐刘备建立蜀汉政权，三分天下有其一',
      '六出祁山北伐中原，鞠躬尽瘁死而后已',
      '发明木牛流马、诸葛连弩等，智慧化身'
    ],
    imageUrl: portraitImage
  },
  {
    id: 'wuzetian',
    name: '武则天',
    dynasty: '唐',
    tags: ['果敢坚毅', '雄心壮志', '知人善任'],
    quote: '夫礼缘人情而立制，因时事而为范。',
    bio: '武则天，名曌，中国历史上唯一的正统女皇帝。她智略过人，兼涉文史，从才人一步步成为皇后，最终建立武周王朝。在位期间，打击门阀势力，发展科举制度，重用贤能，为"开元盛世"奠定了基础。',
    personality: '你有着非凡的胆识和魄力，目标远大，意志坚定。面对困难和挑战从不退缩，善于在逆境中寻找机会。你有识人之明，善于发现和使用人才，是天生的领导者。',
    achievements: [
      '中国历史上唯一正统女皇帝，传奇一生',
      '开创殿试和武举，完善科举制度',
      '重用贤能，为开元盛世奠定重要基础'
    ],
    imageUrl: portraitImage
  },
  {
    id: 'yuefei',
    name: '岳飞',
    dynasty: '南宋',
    tags: ['忠勇正直', '刚正不阿', '精忠报国'],
    quote: '莫等闲、白了少年头，空悲切。',
    bio: '岳飞，字鹏举，南宋抗金名将，中国历史上著名的军事家、战略家、民族英雄。其率领的"岳家军"军纪严明，能征善战，令金军闻风丧胆。一生致力于收复中原，却被奸臣秦桧所害，留下千古奇冤。',
    personality: '你是一个正直勇敢、有强烈正义感的人。原则性强，是非分明，对自己认定的事业无比忠诚。你有钢铁般的意志和大无畏的勇气，为了理想和信念可以不惜一切代价。',
    achievements: [
      '率领岳家军抗击金兵，收复大片失地',
      '缔造"撼山易，撼岳家军难"的军事传奇',
      '精忠报国精神成为中华民族精神象征'
    ],
    imageUrl: portraitImage
  },
  {
    id: 'taoyuanming',
    name: '陶渊明',
    dynasty: '东晋',
    tags: ['淡泊名利', '悠然自得', '崇尚自然'],
    quote: '采菊东篱下，悠然见南山。',
    bio: '陶渊明，名潜，字元亮，号五柳先生，东晋末至南朝宋初期伟大的诗人、辞赋家。曾任彭泽县令，八十多天便弃职而去，从此归隐田园。他是中国第一位田园诗人，被称为"古今隐逸诗人之宗"。',
    personality: '你是一个淡泊名利、内心平和的人。不喜欢世俗的纷争与喧嚣，向往简单宁静的生活。你热爱自然，追求精神上的富足与自由，有着自己独特的生活情趣和审美追求。',
    achievements: [
      '开创田园诗派，影响后世千年诗歌发展',
      '《桃花源记》塑造中国人的精神理想国',
      '不为五斗米折腰，成为隐逸文化的象征'
    ],
    imageUrl: portraitImage
  },
  {
    id: 'liqingzhao',
    name: '李清照',
    dynasty: '宋',
    tags: ['婉约细腻', '才情出众', '坚韧独立'],
    quote: '莫道不销魂，帘卷西风，人比黄花瘦。',
    bio: '李清照，号易安居士，宋代女词人，婉约词派代表，有"千古第一才女"之称。其词前期多写悠闲生活，后期多悲叹身世，情调感伤。她在词的创作上取得了非凡的成就，词风独树一帜。',
    personality: '你情感细腻丰富，有着出众的才华和敏锐的感知力。外表看似柔弱，内心却坚韧独立，有自己的主见和追求。你对美有着独特的鉴赏力，生活中充满了精致的情趣。',
    achievements: [
      '婉约词派代表人物，被誉为"千古第一才女"',
      '词作独树一帜，创"易安体"影响深远',
      '《金石录》与丈夫赵明诚共著，金石学名著'
    ],
    imageUrl: portraitImage
  }
]

const EXTRA_CHARACTERS: ICharacter[] = [
  { id: 'dufu', name: '杜甫', dynasty: '唐', tags: ['沉郁坚韧', '心怀天下', '务实担当'], quote: '会当凌绝顶，一览众山小。', bio: '杜甫是唐代现实主义诗人，以深切的人文关怀和坚韧品格著称。', personality: '你重视责任与真实，面对困难能长期投入，也愿意为身边的人承担。', achievements: ['现实主义诗歌代表人物', '留下诗史般的时代记录'], imageUrl: portraitImage },
  { id: 'xinqiji', name: '辛弃疾', dynasty: '宋', tags: ['豪情报国', '锐意进取', '文武兼备'], quote: '醉里挑灯看剑，梦回吹角连营。', bio: '辛弃疾是南宋豪放词代表人物，兼具理想、行动力与不屈意志。', personality: '你有很强的目标感，愿意把热爱变成行动，在压力下仍保持锋芒。', achievements: ['开拓豪放词的重要作家', '留下大量爱国题材名篇'], imageUrl: portraitImage },
  { id: 'wangyangming', name: '王阳明', dynasty: '明', tags: ['知行合一', '笃定自省', '从容通达'], quote: '此心光明，亦复何言。', bio: '王阳明是明代思想家、军事家，提出知行合一与致良知。', personality: '你习惯向内寻找答案，重视把想法落到行动，也能在复杂处保持清醒。', achievements: ['创立阳明心学', '提出知行合一的实践思想'], imageUrl: portraitImage },
  { id: 'yangguifei', name: '杨贵妃', dynasty: '唐', tags: ['明艳多情', '感受敏锐', '审美出众'], quote: '回眸一笑百媚生。', bio: '杨贵妃是盛唐文化记忆中极具代表性的人物，擅音律舞蹈。', personality: '你对情感与美有敏锐感受，懂得营造氛围，也珍视真诚连接。', achievements: ['盛唐审美文化的重要符号', '擅长音乐与舞蹈艺术'], imageUrl: portraitImage },
  { id: 'zhuyuanzhang', name: '朱元璋', dynasty: '明', tags: ['坚忍果决', '逆境成长', '执行有力'], quote: '驱除胡虏，恢复中华。', bio: '朱元璋出身寒微，经历乱世后建立明朝，展现出极强的生存与组织能力。', personality: '你在逆境中韧性很强，做事讲结果，愿意从零开始建立秩序。', achievements: ['建立明朝并完成统一', '重建战后社会秩序'], imageUrl: portraitImage },
  { id: 'simaqian', name: '司马迁', dynasty: '汉', tags: ['求真坚守', '隐忍不屈', '目光长远'], quote: '人固有一死，或重于泰山。', bio: '司马迁是西汉史学家，以坚韧意志完成中国首部纪传体通史。', personality: '你看重长期价值，即使过程艰难也愿意守住原则并完成使命。', achievements: ['撰写《史记》', '奠定纪传体史学范式'], imageUrl: portraitImage },
  { id: 'quyuan', name: '屈原', dynasty: '战国', tags: ['忠贞浪漫', '理想炽热', '不随流俗'], quote: '路漫漫其修远兮，吾将上下而求索。', bio: '屈原是战国时期诗人与政治家，以忠诚、理想和独立精神流传后世。', personality: '你对信念投入很深，不愿随波逐流，常以理想推动自己前行。', achievements: ['开创楚辞文学传统', '成为爱国与求索精神象征'], imageUrl: portraitImage },
  { id: 'baijuyi', name: '白居易', dynasty: '唐', tags: ['平易真诚', '体察人情', '温和通达'], quote: '同是天涯沦落人，相逢何必曾相识。', bio: '白居易是唐代诗人，作品平易近人，关注普通人的处境与感受。', personality: '你擅长共情，愿意照顾关系中的每个人，也能把复杂事说得明白。', achievements: ['倡导平易晓畅的诗风', '留下广泛流传的叙事诗篇'], imageUrl: portraitImage },
  { id: 'wangxizhi', name: '王羲之', dynasty: '东晋', tags: ['潇洒从容', '专注自得', '雅致自律'], quote: '仰观宇宙之大，俯察品类之盛。', bio: '王羲之是东晋书法家，其书法成就与生活审美影响深远。', personality: '你追求有节奏的生活，能在专注中沉淀，也珍惜自然与兴趣。', achievements: ['被尊为书圣', '《兰亭集序》成为书法经典'], imageUrl: portraitImage },
  { id: 'banchao', name: '班超', dynasty: '汉', tags: ['勇毅进取', '善于开拓', '临机应变'], quote: '不入虎穴，不得虎子。', bio: '班超是东汉名将与外交家，长期经营西域，行动果断而善谋略。', personality: '你愿意走进未知领域，遇到机会敢于下注，也能快速适应变化。', achievements: ['经营西域三十余年', '维护丝路地区的交流秩序'], imageUrl: portraitImage },
  { id: 'mulan', name: '花木兰', dynasty: '南北朝', tags: ['勇敢独立', '担当守护', '坚韧果断'], quote: '万里赴戎机，关山度若飞。', bio: '花木兰是中国文学传统中的巾帼英雄形象，象征勇气与担当。', personality: '你在关键时刻敢于站出来，对重要的人和事有强烈守护欲。', achievements: ['中国文化中的经典女性英雄', '成为勇敢担当的长期象征'], imageUrl: portraitImage },
  { id: 'qijiguang', name: '戚继光', dynasty: '明', tags: ['严谨担当', '练兵有方', '务实坚决'], quote: '封侯非我意，但愿海波平。', bio: '戚继光是明代名将，重视训练、纪律与长期建设。', personality: '你做事注重方法与标准，愿意通过持续训练把团队带到更高水平。', achievements: ['抗倭并保卫东南海疆', '著有《纪效新书》'], imageUrl: portraitImage },
]

MOCK_CHARACTERS.push(...EXTRA_CHARACTERS)
