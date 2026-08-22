const cloudbase = require('@cloudbase/node-sdk')
const crypto = require('crypto')

const app = cloudbase.init({ env: cloudbase.SYMBOL_CURRENT_ENV })
const db = app.database()
const rooms = db.collection('mutual_rooms')
const normalize = (value = '') => value.toLowerCase().replace(/[\s\p{P}\p{S}]/gu, '')
const roomId = () => crypto.randomBytes(5).toString('hex').toUpperCase()
const unlockCode = () => String(crypto.randomInt(100000, 1000000))
const hash = (value) => crypto.createHash('sha256').update(value).digest('hex')
const maxAnswerLength = 160
const isQuestionId = (id) => /^mq(?:00[1-9]|0[1-8]\d|09[0-6])$/.test(id)
const validAnswerSet = (answers, questionIds) => {
  if (!answers || typeof answers !== 'object' || !Array.isArray(questionIds)) return false
  const answerIds = Object.keys(answers)
  return answerIds.length === questionIds.length
    && questionIds.every((id) => typeof answers[id] === 'string' && answers[id].trim() && answers[id].trim().length <= maxAnswerLength)
    && answerIds.every((id) => questionIds.includes(id))
    && questionIds.every(isQuestionId)
}
const assertAdmin = (password) => {
  if (!process.env.MUTUAL_ADMIN_PASSWORD || password !== process.env.MUTUAL_ADMIN_PASSWORD) throw new Error('管理员验证失败')
}
const scoreAnswers = (ownerAnswers, guestAnswers) => Object.keys(ownerAnswers).reduce((result, id) => {
  const owner = normalize(ownerAnswers[id]); const guest = normalize(guestAnswers[id])
  const points = owner && guest && owner === guest ? 1 : owner && guest && (owner.includes(guest) || guest.includes(owner)) ? 0.5 : 0
  result.total += points; result.details.push({ id, points }); return result
}, { total: 0, details: [] })

exports.main = async (event) => {
  const { action } = event || {}
  if (action === 'create') {
    const ownerAnswers = event.ownerAnswers || {}
    const questionIds = Object.keys(ownerAnswers)
    if (questionIds.length < 5 || questionIds.length > 20 || !validAnswerSet(ownerAnswers, questionIds)) throw new Error('题目数量或答案不合法')
    const id = roomId()
    await rooms.add({ id, questionIds, ownerAnswers, status: 'open', createdAt: Date.now(), expiresAt: Date.now() + 7 * 24 * 60 * 60 * 1000 })
    return { roomId: id }
  }
  if (action === 'publicRoom') {
    const result = await rooms.where({ id: event.roomId }).limit(1).get(); const room = result.data[0]
    if (!room || room.expiresAt < Date.now()) throw new Error('房间不存在或已过期')
    const ratio = room.score === undefined ? 0 : room.score / room.questionIds.length
    const label = ratio >= 0.75 ? '灵魂搭档' : ratio >= 0.55 ? '很懂彼此' : ratio >= 0.35 ? '仍在靠近' : '重新认识'
    return { roomId: room.id, questionIds: room.questionIds, status: room.status, score: room.score, total: room.questionIds.length, label }
  }
  if (action === 'submit') {
    const result = await rooms.where({ id: event.roomId }).limit(1).get(); const room = result.data[0]
    if (!room || room.expiresAt < Date.now() || room.status !== 'open') throw new Error('该房间不可作答')
    const guestAnswers = event.guestAnswers || {}
    if (!validAnswerSet(guestAnswers, room.questionIds)) throw new Error('请完成全部题目，每题不超过 160 字')
    const scored = scoreAnswers(room.ownerAnswers, guestAnswers)
    await rooms.doc(room._id).update({ guestAnswers, status: 'completed', score: scored.total, scoreDetails: scored.details, completedAt: Date.now() })
    return { score: scored.total, total: room.questionIds.length, label: scored.total / room.questionIds.length >= .75 ? '灵魂搭档' : scored.total / room.questionIds.length >= .55 ? '很懂彼此' : scored.total / room.questionIds.length >= .35 ? '仍在靠近' : '重新认识' }
  }
  if (action === 'adminLookup') {
    assertAdmin(event.password); const result = await rooms.where({ id: event.roomId }).limit(1).get(); const room = result.data[0]
    if (!room) throw new Error('房间不存在')
    return { roomId: room.id, status: room.status, questionCount: room.questionIds.length, score: room.score, completedAt: room.completedAt, unlockIssued: Boolean(room.unlockHash) }
  }
  if (action === 'issueUnlock') {
    assertAdmin(event.password); const result = await rooms.where({ id: event.roomId }).limit(1).get(); const room = result.data[0]
    if (!room || room.status !== 'completed') throw new Error('房间尚未完成')
    const code = unlockCode(); const expiresAt = Date.now() + 24 * 60 * 60 * 1000
    await rooms.doc(room._id).update({ unlockHash: hash(code), unlockExpiresAt: expiresAt, unlockUsedAt: null })
    return { code, expiresAt }
  }
  if (action === 'unlock') {
    const result = await rooms.where({ id: event.roomId }).limit(1).get(); const room = result.data[0]
    if (!room || !room.unlockHash || room.unlockExpiresAt < Date.now() || hash(event.code || '') !== room.unlockHash) throw new Error('解锁码无效或已过期')
    await rooms.doc(room._id).update({ unlockHash: null, unlockUsedAt: Date.now() })
    return { ownerAnswers: room.ownerAnswers, guestAnswers: room.guestAnswers, scoreDetails: room.scoreDetails }
  }
  throw new Error('未知操作')
}
