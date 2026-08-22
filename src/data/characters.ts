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
    imageUrl: '/spark/app/app_17cm1zb6jz8/runtime/api/v1/storage/object/bucket_aadkreqcylmkq_static/static%2Faadkrejnonggs_ve_miaoda'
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
    imageUrl: '/spark/app/app_17cm1zb6jz8/runtime/api/v1/storage/object/bucket_aadkreqcylmkq_static/static%2Faadkreiso2uew_ve_miaoda'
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
    imageUrl: '/spark/app/app_17cm1zb6jz8/runtime/api/v1/storage/object/bucket_aadkreqcylmkq_static/static%2Faadkrehojgogs_ve_miaoda'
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
    imageUrl: '/spark/app/app_17cm1zb6jz8/runtime/api/v1/storage/object/bucket_aadkreqcylmkq_static/static%2Faadkrekbeq6ds_ve_miaoda'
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
    imageUrl: '/spark/app/app_17cm1zb6jz8/runtime/api/v1/storage/object/bucket_aadkreqcylmkq_static/static%2Faadkrejyprsns_ve_miaoda'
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
    imageUrl: '/spark/app/app_17cm1zb6jz8/runtime/api/v1/storage/object/bucket_aadkreqcylmkq_static/static%2Faadkrefmnwwiw_ve_miaoda'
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
    imageUrl: '/spark/app/app_17cm1zb6jz8/runtime/api/v1/storage/object/bucket_aadkreqcylmkq_static/static%2Faadkreiawyehs_ve_miaoda'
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
    imageUrl: '/spark/app/app_17cm1zb6jz8/runtime/api/v1/storage/object/bucket_aadkreqcylmkq_static/static%2Faadkrekavcirs_ve_miaoda'
  }
]

// 扩展人物库：用于分类入口与排行榜展示（题目权重会自然偏向基础八位）
const EXTRA_CHARACTERS: ICharacter[] = [
  ['杜甫','唐','沉郁坚韧','会当凌绝顶，一览众山小。'], ['辛弃疾','宋','豪情报国','醉里挑灯看剑，梦回吹角连营。'], ['王阳明','明','知行合一','此心光明，亦复何言。'], ['杨贵妃','唐','明艳多情','回眸一笑百媚生。'], ['朱元璋','明','坚忍果决','驱除胡虏，恢复中华。'], ['司马迁','汉','求真坚守','人固有一死，或重于泰山。'], ['屈原','战国','忠贞浪漫','路漫漫其修远兮，吾将上下而求索。'], ['白居易','唐','平易真诚','同是天涯沦落人，相逢何必曾相识。'], ['王羲之','东晋','潇洒从容','仰观宇宙之大，俯察品类之盛。'], ['班超','汉','勇毅进取','不入虎穴，不得虎子。'], ['花木兰','南北朝','勇敢独立','谁说女子不如男。'], ['戚继光','明','严谨担当','封侯非我意，但愿海波平。']
].map(([name, dynasty, tag, quote], i) => ({ id: `extra-${i}`, name, dynasty, tags: [tag], quote, bio: `${name}是中国历史上极具代表性的人物。`, personality: `你身上有${tag}的气质，愿意把热爱变成长期行动。`, achievements: [`留下影响深远的历史篇章`, `成为后世反复讨论的文化符号`], imageUrl: MOCK_CHARACTERS[i % MOCK_CHARACTERS.length].imageUrl }));

MOCK_CHARACTERS.push(...EXTRA_CHARACTERS);
