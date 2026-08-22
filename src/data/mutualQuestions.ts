export interface MutualQuestion { id: string; text: string; category: '了解' | '偏好' | '私密'; sensitive: boolean }

export const MUTUAL_QUESTIONS: MutualQuestion[] = [
  {
    "id": "mq001",
    "text": "你喜欢日出还是日落？",
    "category": "偏好",
    "sensitive": false
  },
  {
    "id": "mq002",
    "text": "你觉得我怎么样？",
    "category": "了解",
    "sensitive": false
  },
  {
    "id": "mq003",
    "text": "你最讨厌什么颜色？",
    "category": "偏好",
    "sensitive": false
  },
  {
    "id": "mq004",
    "text": "最喜欢什么颜色？",
    "category": "偏好",
    "sensitive": false
  },
  {
    "id": "mq005",
    "text": "喜欢哪个季节？",
    "category": "偏好",
    "sensitive": false
  },
  {
    "id": "mq006",
    "text": "喜欢奶茶还是果茶？",
    "category": "偏好",
    "sensitive": false
  },
  {
    "id": "mq007",
    "text": "做过最傻的事情是什么？",
    "category": "了解",
    "sensitive": false
  },
  {
    "id": "mq008",
    "text": "最害怕失去什么？",
    "category": "了解",
    "sensitive": false
  },
  {
    "id": "mq009",
    "text": "最想得到什么？",
    "category": "了解",
    "sensitive": false
  },
  {
    "id": "mq010",
    "text": "未来想成为什么样的人？",
    "category": "了解",
    "sensitive": false
  },
  {
    "id": "mq011",
    "text": "我身上有哪一点令你喜欢？",
    "category": "偏好",
    "sensitive": false
  },
  {
    "id": "mq012",
    "text": "一个人的时候会觉得无聊吗？",
    "category": "了解",
    "sensitive": false
  },
  {
    "id": "mq013",
    "text": "喜欢火锅还是烧烤？",
    "category": "偏好",
    "sensitive": false
  },
  {
    "id": "mq014",
    "text": "不喜欢别人怎么称呼你？",
    "category": "偏好",
    "sensitive": false
  },
  {
    "id": "mq015",
    "text": "对什么东西过敏？",
    "category": "了解",
    "sensitive": false
  },
  {
    "id": "mq016",
    "text": "最喜欢什么歌？",
    "category": "偏好",
    "sensitive": false
  },
  {
    "id": "mq017",
    "text": "你觉得自己有耐心吗？",
    "category": "了解",
    "sensitive": false
  },
  {
    "id": "mq018",
    "text": "会觉得无助吗？",
    "category": "了解",
    "sensitive": false
  },
  {
    "id": "mq019",
    "text": "会觉得我烦吗？",
    "category": "了解",
    "sensitive": false
  },
  {
    "id": "mq020",
    "text": "喜欢男孩还是女孩（作为朋友）？",
    "category": "偏好",
    "sensitive": false
  },
  {
    "id": "mq021",
    "text": "你的性取向是？",
    "category": "私密",
    "sensitive": true
  },
  {
    "id": "mq022",
    "text": "被爱的前提一定是漂亮吗？",
    "category": "私密",
    "sensitive": true
  },
  {
    "id": "mq023",
    "text": "最擅长什么？",
    "category": "了解",
    "sensitive": false
  },
  {
    "id": "mq024",
    "text": "喜欢冷饮还是热饮？",
    "category": "偏好",
    "sensitive": false
  },
  {
    "id": "mq025",
    "text": "最想去哪里玩？",
    "category": "了解",
    "sensitive": false
  },
  {
    "id": "mq026",
    "text": "讨厌什么样的人？",
    "category": "偏好",
    "sensitive": false
  },
  {
    "id": "mq027",
    "text": "喜欢甜的还是辣的？",
    "category": "偏好",
    "sensitive": false
  },
  {
    "id": "mq028",
    "text": "喜欢什么水果？",
    "category": "偏好",
    "sensitive": false
  },
  {
    "id": "mq029",
    "text": "喜欢中式还是西式餐饮？",
    "category": "偏好",
    "sensitive": false
  },
  {
    "id": "mq030",
    "text": "喜欢自拍吗？",
    "category": "偏好",
    "sensitive": false
  },
  {
    "id": "mq031",
    "text": "遇到事情你第一个会找谁倾诉？",
    "category": "了解",
    "sensitive": false
  },
  {
    "id": "mq032",
    "text": "喜欢出去还是在家？",
    "category": "偏好",
    "sensitive": false
  },
  {
    "id": "mq033",
    "text": "最近过得怎么样？",
    "category": "了解",
    "sensitive": false
  },
  {
    "id": "mq034",
    "text": "憧憬过未来吗？",
    "category": "了解",
    "sensitive": false
  },
  {
    "id": "mq035",
    "text": "期待开学（或复工）吗？",
    "category": "了解",
    "sensitive": false
  },
  {
    "id": "mq036",
    "text": "有没有过轻生的念头？",
    "category": "私密",
    "sensitive": true
  },
  {
    "id": "mq037",
    "text": "你觉得什么食物最难吃？",
    "category": "偏好",
    "sensitive": false
  },
  {
    "id": "mq038",
    "text": "认识我后悔吗？",
    "category": "了解",
    "sensitive": false
  },
  {
    "id": "mq039",
    "text": "喜欢水煮蛋吗？",
    "category": "偏好",
    "sensitive": false
  },
  {
    "id": "mq040",
    "text": "最晚几点睡？",
    "category": "了解",
    "sensitive": false
  },
  {
    "id": "mq041",
    "text": "爱热闹吗？",
    "category": "了解",
    "sensitive": false
  },
  {
    "id": "mq042",
    "text": "会一直开心吗？",
    "category": "了解",
    "sensitive": false
  },
  {
    "id": "mq043",
    "text": "会和我一起发疯吗？",
    "category": "了解",
    "sensitive": false
  },
  {
    "id": "mq044",
    "text": "会嫌弃我吗？",
    "category": "了解",
    "sensitive": false
  },
  {
    "id": "mq045",
    "text": "会和我不喜欢的人一起玩儿吗？",
    "category": "偏好",
    "sensitive": false
  },
  {
    "id": "mq046",
    "text": "能别抢我的吃的吗？",
    "category": "了解",
    "sensitive": false
  },
  {
    "id": "mq047",
    "text": "喜欢裤子还是裙子？",
    "category": "偏好",
    "sensitive": false
  },
  {
    "id": "mq048",
    "text": "我是你的置顶聊天吗？",
    "category": "了解",
    "sensitive": false
  },
  {
    "id": "mq049",
    "text": "最喜欢的学科？",
    "category": "偏好",
    "sensitive": false
  },
  {
    "id": "mq050",
    "text": "最喜欢的城市？",
    "category": "偏好",
    "sensitive": false
  },
  {
    "id": "mq051",
    "text": "喜欢的国家？",
    "category": "偏好",
    "sensitive": false
  },
  {
    "id": "mq052",
    "text": "我的生日是多少？",
    "category": "了解",
    "sensitive": false
  },
  {
    "id": "mq053",
    "text": "你有外号吗？",
    "category": "了解",
    "sensitive": false
  },
  {
    "id": "mq054",
    "text": "爱和钱你会选什么？",
    "category": "了解",
    "sensitive": false
  },
  {
    "id": "mq055",
    "text": "讨厌的国家？",
    "category": "偏好",
    "sensitive": false
  },
  {
    "id": "mq056",
    "text": "会主动收拾房间吗？",
    "category": "了解",
    "sensitive": false
  },
  {
    "id": "mq057",
    "text": "你认为自己最大的缺点是什么？",
    "category": "了解",
    "sensitive": false
  },
  {
    "id": "mq058",
    "text": "追星吗？",
    "category": "了解",
    "sensitive": false
  },
  {
    "id": "mq059",
    "text": "你向往什么？",
    "category": "了解",
    "sensitive": false
  },
  {
    "id": "mq060",
    "text": "爱兄弟（朋友）还是爱黄金？",
    "category": "了解",
    "sensitive": false
  },
  {
    "id": "mq061",
    "text": "喜欢山还是海？",
    "category": "偏好",
    "sensitive": false
  },
  {
    "id": "mq062",
    "text": "我哪一点吸引了你？",
    "category": "了解",
    "sensitive": false
  },
  {
    "id": "mq063",
    "text": "未来有什么规划？",
    "category": "了解",
    "sensitive": false
  },
  {
    "id": "mq064",
    "text": "你喜欢吃香菜吗？",
    "category": "偏好",
    "sensitive": false
  },
  {
    "id": "mq065",
    "text": "会化妆吗？",
    "category": "偏好",
    "sensitive": false
  },
  {
    "id": "mq066",
    "text": "西红柿炒鸡蛋放糖吗？",
    "category": "了解",
    "sensitive": false
  },
  {
    "id": "mq067",
    "text": "你最大的遗憾是什么？",
    "category": "了解",
    "sensitive": false
  },
  {
    "id": "mq068",
    "text": "跟我有什么难忘的事情吗？",
    "category": "了解",
    "sensitive": false
  },
  {
    "id": "mq069",
    "text": "你有洁癖吗？",
    "category": "了解",
    "sensitive": false
  },
  {
    "id": "mq070",
    "text": "喜欢理科还是文科？",
    "category": "偏好",
    "sensitive": false
  },
  {
    "id": "mq071",
    "text": "收过情书吗？",
    "category": "了解",
    "sensitive": false
  },
  {
    "id": "mq072",
    "text": "你觉得我最大的优点是什么？",
    "category": "了解",
    "sensitive": false
  },
  {
    "id": "mq073",
    "text": "手机内存多少？",
    "category": "了解",
    "sensitive": false
  },
  {
    "id": "mq074",
    "text": "我让你拿得出手吗？",
    "category": "了解",
    "sensitive": false
  },
  {
    "id": "mq075",
    "text": "印象最深的一位同学是谁？",
    "category": "了解",
    "sensitive": false
  },
  {
    "id": "mq076",
    "text": "我让你改变了什么？",
    "category": "了解",
    "sensitive": false
  },
  {
    "id": "mq077",
    "text": "你善于表达吗？",
    "category": "了解",
    "sensitive": false
  },
  {
    "id": "mq078",
    "text": "喜欢什么花的花语？",
    "category": "偏好",
    "sensitive": false
  },
  {
    "id": "mq079",
    "text": "最羡慕别人的哪一点？",
    "category": "了解",
    "sensitive": false
  },
  {
    "id": "mq080",
    "text": "理想职业是什么？",
    "category": "了解",
    "sensitive": false
  },
  {
    "id": "mq081",
    "text": "你认为“爱”是什么？",
    "category": "了解",
    "sensitive": false
  },
  {
    "id": "mq082",
    "text": "最喜欢的一句话？",
    "category": "偏好",
    "sensitive": false
  },
  {
    "id": "mq083",
    "text": "最喜欢的聊天方式（语音/文字/表情）？",
    "category": "偏好",
    "sensitive": false
  },
  {
    "id": "mq084",
    "text": "收到过最喜欢的礼物？",
    "category": "偏好",
    "sensitive": false
  },
  {
    "id": "mq085",
    "text": "你有什么奇怪的癖好？",
    "category": "了解",
    "sensitive": false
  },
  {
    "id": "mq086",
    "text": "最渴望的事物？",
    "category": "了解",
    "sensitive": false
  },
  {
    "id": "mq087",
    "text": "心事多吗？",
    "category": "了解",
    "sensitive": false
  },
  {
    "id": "mq088",
    "text": "一直没理解的事情是什么？",
    "category": "了解",
    "sensitive": false
  },
  {
    "id": "mq089",
    "text": "自由、生命、爱、生活，你会怎么排序？",
    "category": "了解",
    "sensitive": false
  },
  {
    "id": "mq090",
    "text": "目前有没有喜欢的人？",
    "category": "偏好",
    "sensitive": false
  },
  {
    "id": "mq091",
    "text": "觉得最浪漫的一件事？",
    "category": "了解",
    "sensitive": false
  },
  {
    "id": "mq092",
    "text": "业余时间会做什么？",
    "category": "了解",
    "sensitive": false
  },
  {
    "id": "mq093",
    "text": "喜欢别人如何称呼自己？",
    "category": "偏好",
    "sensitive": false
  },
  {
    "id": "mq094",
    "text": "我们会一直做好朋友吗？",
    "category": "了解",
    "sensitive": false
  },
  {
    "id": "mq095",
    "text": "最喜欢听的音乐类型？",
    "category": "偏好",
    "sensitive": false
  },
  {
    "id": "mq096",
    "text": "你觉得自己是社恐还是社牛？",
    "category": "了解",
    "sensitive": false
  }
]
