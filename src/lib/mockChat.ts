import { restaurants } from '@/data/restaurants'
import type { UserProfile } from '@/data/types'

interface MockReply {
  content: string
  recs?: { restaurantId: string; reason: string; matchScore: number }[]
}

interface Rule {
  keywords: string[]
  match: 'any' | 'all'
  filter: (r: typeof restaurants[0], profile: UserProfile) => boolean
  pick: number
  reply: (names: string[], profile: UserProfile) => string
  reasonFn: (r: typeof restaurants[0], profile: UserProfile) => string
}

const school = (p: UserProfile) => p.school || 'sysu'

const rules: Rule[] = [
  {
    keywords: ['换', '不想吃', '其他', '别的', '重新推'],
    match: 'any',
    filter: () => true,
    pick: 3,
    reply: (names, p) =>
      p.name
        ? `好嘞 ${p.name}，那换一批！看看这几家怎么样~\n\n${names.map((n, i) => `${i + 1}. ${n}`).join('\n')}\n\n有没有对胃口的？没有的话你直接说想吃什么类型的，我再帮你找~`
        : `那换一波试试~\n\n${names.map((n, i) => `${i + 1}. ${n}`).join('\n')}\n\n告诉我更具体的偏好，我帮你精准匹配！`,
    reasonFn: (r) => `${r.cuisine}，口味 ${r.ratings.taste} 分，均价 ¥${r.avgPrice}`,
  },
  {
    keywords: ['搜索附近', '附近有什么', '附近美食'],
    match: 'any',
    filter: (r, p) => {
      const d = r.distance[school(p)]
      if (!d) return false
      const m = d.includes('km') ? parseFloat(d) * 1000 : parseFloat(d)
      return m <= 500
    },
    pick: 3,
    reply: (names, p) =>
      `你附近 500m 内有这些店~\n\n${names.map((n, i) => `${i + 1}. ${n}`).join('\n')}\n\n想吃哪种类型的？我帮你细选！`,
    reasonFn: (r, p) => `距离${r.distance[school(p)] || '近'}，${r.cuisine}，口味 ${r.ratings.taste} 分`,
  },
  {
    keywords: ['随便', '帮我决定', '都行', '你说了算', '不知道'],
    match: 'any',
    filter: (r, p) => r.avgPrice <= (p.avgBudget || 20) + 10,
    pick: 1,
    reply: (names, p) =>
      p.name
        ? `${p.name}，想不出来就别想了！直接去 ${names[0]} 吧 😎\n\n${p.visitHistory.some(v => restaurants.find(x => x.name === names[0])?.id === v.restaurantId) ? '你之前去过还给了好评，闭眼冲就完事儿。' : '这家综合评分很高，性价比也不错，今天就它了！'}`
        : `选择困难症是吧 哈哈 那我帮你定了——去 ${names[0]}！\n\n综合评分和性价比都在线，走起~`,
    reasonFn: (r, p) => {
      const v = p.visitHistory.find(x => x.restaurantId === r.id)
      return v ? `你之前打卡说"${v.comment}"，老地方了` : `${r.ratings.taste} 分好评，距离${r.distance[school(p)] || '很近'}`
    },
  },
  {
    keywords: ['辣', '湘菜', '川菜', '重口', '麻辣'],
    match: 'any',
    filter: r => ['湘菜', '川菜', '川渝面食', '麻辣烫'].some(c => r.cuisine.includes(c)) || r.tags.some(t => t.includes('辣')),
    pick: 2,
    reply: (names, p) =>
      p.name
        ? `${p.name}说想吃辣的，那必须安排上！\n\n给你挑了 ${names.join(' 和 ')}，都是辣味扛把子 🌶️\n${p.spiceLevel === '微辣' ? '你之前说微辣就够了，记得点微辣版哦~' : '放心冲，辣度都在你的射程范围内。'}`
        : `好嘞！辣味选手报到 🌶️\n\n推荐 ${names.join(' 和 ')}，保证过瘾！`,
    reasonFn: (r) => `${r.cuisine}人气店，口味 ${r.ratings.taste} 分，${r.tags[0]}`,
  },
  {
    keywords: ['便宜', '省钱', '穷', '15', '10块', '预算'],
    match: 'any',
    filter: r => r.avgPrice <= 15,
    pick: 2,
    reply: (names, p) =>
      p.name
        ? `${p.name}，穷学生模式 ON 💰\n\n${names.join(' 和 ')} 都是 15 块以内搞定的选择，便宜又好吃，钱包和胃都满意~`
        : `省钱模式启动 💰\n\n${names.join(' 和 ')}，15 块以内管饱，学生党友好！`,
    reasonFn: (r) => `均价 ¥${r.avgPrice}，性价比 ${r.ratings.value} 分，${r.tags.find(t => t.includes('便宜') || t.includes('实惠')) || '学生价'}`,
  },
  {
    keywords: ['快', '赶时间', '马上', '急', '不想等'],
    match: 'any',
    filter: r => r.ratings.speed >= 4.3,
    pick: 2,
    reply: (names, p) =>
      p.name
        ? `赶时间是吧 ${p.name}！这两家出餐超快 ⚡\n\n${names.join(' 和 ')}，坐下来 10 分钟内就能开吃，不耽误你下午的事~`
        : `时间紧张的话选这两家 ⚡\n\n${names.join(' 和 ')}，出餐速度一流，坐下就能吃！`,
    reasonFn: (r) => `出餐速度 ${r.ratings.speed} 分，距离${r.distance.sysu || '近'}`,
  },
  {
    keywords: ['聚餐', '朋友', '舍友', '一起', '多人', '请客'],
    match: 'any',
    filter: r => r.scene.some(s => ['聚餐', '约饭', '氛围'].includes(s)),
    pick: 2,
    reply: (names, p) =>
      p.name
        ? `和朋友吃饭呀，氛围很重要！\n\n推荐 ${names.join(' 和 ')} 🧑‍🤝‍🧑\n都是适合 2-4 个人一起吃的，点几个菜分着吃，热闹又划算~`
        : `朋友聚餐的话看这两家 🧑‍🤝‍🧑\n\n${names.join(' 和 ')}，适合大家一起点菜分享，氛围也不错！`,
    reasonFn: (r) => `适合${r.scene.join('/')}，环境 ${r.ratings.environment} 分`,
  },
  {
    keywords: ['夜宵', '深夜', '宵夜', '半夜', '晚上吃'],
    match: 'any',
    filter: r => r.scene.includes('夜宵') || r.hours.includes('01:') || r.hours.includes('02:') || r.hours.includes('00:') || r.hours.includes('23:'),
    pick: 2,
    reply: (names, p) =>
      p.name
        ? `${p.name} 深夜放毒时间到 🌙\n\n${names.join(' 和 ')} 这个点都还开着，夜宵走起！\n记得别吃太饱，明天还要早起~`
        : `深夜食堂安排上 🌙\n\n${names.join(' 和 ')}，都是夜宵好去处，晚了也能吃到！`,
    reasonFn: (r) => `营业到 ${r.hours.split('-')[1]}，${r.tags.find(t => t.includes('夜宵') || t.includes('深夜')) || '深夜开放'}`,
  },
  {
    keywords: ['清淡', '健康', '减脂', '不油', '蔬菜', '沙拉', '轻食'],
    match: 'any',
    filter: r => r.scene.some(s => ['清淡', '减脂', '养胃', '健身'].includes(s)) || r.cuisine.includes('轻食') || r.cuisine.includes('素食'),
    pick: 2,
    reply: (names, p) =>
      p.name
        ? `想吃清淡的呀 ${p.name} 🥗\n\n${names.join(' 和 ')} 都比较健康，不会太油腻~\n${p.personalityTraits.some(t => t.includes('重口')) ? '（虽然你之前实际都选了重口味 哈哈，这次真的吃清淡吗？）' : ''}`
        : `健康路线不错 🥗\n\n${names.join(' 和 ')}，清爽不油腻，吃完没负担！`,
    reasonFn: (r) => `${r.cuisine}，环境 ${r.ratings.environment} 分，适合${r.scene.join('/')}`,
  },
  {
    keywords: ['面', '粉', '螺蛳粉', '拉面', '小面'],
    match: 'any',
    filter: r => r.cuisine.includes('面') || r.cuisine.includes('粉') || r.tags.some(t => t.includes('面') || t.includes('粉')),
    pick: 2,
    reply: (names, p) =>
      p.name
        ? `想嗦粉/面？好选择 🍜\n\n${names.join(' 和 ')} 都是大学城的面食扛把子，碳水快乐拉满！`
        : `面食爱好者看过来 🍜\n\n${names.join(' 和 ')}，面条劲道、汤头浓郁，碳水满足！`,
    reasonFn: (r) => `${r.cuisine}，口味 ${r.ratings.taste} 分，均价 ¥${r.avgPrice}`,
  },
  {
    keywords: ['奶茶', '喝', '下午茶', '咖啡', '甜'],
    match: 'any',
    filter: r => ['奶茶', '饮品', '咖啡', '烘焙', '甜品'].some(c => r.cuisine.includes(c)),
    pick: 2,
    reply: (names, p) =>
      p.name
        ? `下午需要续命是吧 ${p.name} ☕\n\n${names.join(' 和 ')} 都不错，点一杯坐下来歇歇~`
        : `下午茶时间 ☕\n\n${names.join(' 和 ')}，奶茶/咖啡/甜品都有，选一个犒劳自己吧！`,
    reasonFn: (r) => `${r.cuisine}，均价 ¥${r.avgPrice}，${r.tags[0]}`,
  },
]

function scoreAndSort(pool: typeof restaurants, profile: UserProfile) {
  const s = school(profile)
  return pool.map(r => {
    let score = r.ratings.taste * 3
    const dist = r.distance[s]
    if (dist) {
      const m = dist.includes('km') ? parseFloat(dist) * 1000 : parseFloat(dist)
      score += Math.max(0, 20 - m / 100)
    }
    if (profile.visitHistory.some(v => v.restaurantId === r.id)) score += 8
    if (profile.preferredCuisines.some(c => r.cuisine.includes(c.split('·')[0]))) score += 6
    score += Math.random() * 4
    return { r, score }
  }).sort((a, b) => b.score - a.score)
}

function newUserConversation(text: string, msgCount: number): MockReply | null {
  if (msgCount <= 2) {
    if (text.includes('辣') || text.includes('重口')) {
      return { content: '嗜辣同学！那平时吃中辣还是变态辣 🌶️ 另外你在哪个学校呀，我帮你找附近的~' }
    }
    if (text.includes('不') && (text.includes('辣') || text.includes('咸'))) {
      return { content: '了解了解，清淡派！那你一般午饭预算多少呀？10块还是20块这个范围？' }
    }
    return { content: '好嘞！你平时口味偏什么呀？辣的、清淡的、还是什么都吃？\n\n多聊几句我就能记住你的偏好，以后推荐更准~' }
  }
  return null
}

export function generateMockReply(
  userText: string,
  profile: UserProfile,
  messageCount: number
): MockReply {
  const text = userText.toLowerCase()

  if (!profile.name && messageCount <= 4) {
    const newUserReply = newUserConversation(text, messageCount)
    if (newUserReply) return newUserReply
  }

  for (const rule of rules) {
    const matched = rule.match === 'any'
      ? rule.keywords.some(k => text.includes(k))
      : rule.keywords.every(k => text.includes(k))

    if (!matched) continue

    const pool = restaurants.filter(r => rule.filter(r, profile))
    if (pool.length === 0) continue

    const sorted = scoreAndSort(pool, profile)
    const picks = sorted.slice(0, rule.pick).map(x => x.r)
    const names = picks.map(r => r.name)

    return {
      content: rule.reply(names, profile),
      recs: picks.map(r => ({
        restaurantId: r.id,
        reason: rule.reasonFn(r, profile),
        matchScore: Math.floor(75 + Math.random() * 20),
      })),
    }
  }

  // Fallback: generic recommendation
  const sorted = scoreAndSort(restaurants, profile)
  const picks = sorted.slice(0, 2).map(x => x.r)

  const fallbackContent = profile.name
    ? `${profile.name}，根据你的口味偏好，今天推荐这两家给你~\n\n${picks.map(r => `**${r.name}** — ${r.cuisine}，均价 ¥${r.avgPrice}`).join('\n')}\n\n你可以直接去，也可以告诉我更具体的需求，比如预算、想吃辣的、赶不赶时间之类的~`
    : `根据大家的好评，推荐这两家给你~\n\n${picks.map(r => `**${r.name}** — ${r.cuisine}，均价 ¥${r.avgPrice}`).join('\n')}\n\n你也可以告诉我更多偏好，比如口味、预算、时间，我帮你精准匹配！`

  return {
    content: fallbackContent,
    recs: picks.map(r => ({
      restaurantId: r.id,
      reason: `${r.cuisine}人气店，口味 ${r.ratings.taste} 分，均价 ¥${r.avgPrice}`,
      matchScore: Math.floor(70 + Math.random() * 20),
    })),
  }
}
