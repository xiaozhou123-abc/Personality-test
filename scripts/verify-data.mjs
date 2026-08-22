import fs from 'node:fs'

const characters = fs.readFileSync('src/data/characters.ts', 'utf8')
const questions = fs.readFileSync('src/data/questions.ts', 'utf8')
const characterIds = [...characters.matchAll(/id: '([^']+)'/g)].map((match) => match[1])
const questionIds = [...questions.matchAll(/question\((\d+),/g)].map((match) => Number(match[1]))
const optionEntries = [...questions.matchAll(/option\('([^']+)',\s*'[^']+',\s*\{([^}]*)\},\s*'([^']+)'\)/g)]
const validTraits = new Set(['command', 'analysis', 'care', 'create', 'discipline', 'explore', 'reflect', 'connect'])
const coverage = Object.fromEntries(characterIds.map((id) => [id, 0]))
const unknownWeights = []

for (const entry of optionEntries) {
  const [, optionId, rawWeights, profile] = entry
  if (!/^q\d+[a-d]$/.test(optionId)) unknownWeights.push(`invalid option id: ${optionId}`)
  if (!validTraits.has(profile)) unknownWeights.push(`invalid profile: ${profile}`)
  for (const weight of rawWeights.matchAll(/([a-z]+):\s*(\d+)/g)) {
    const [, id, value] = weight
    if (!coverage.hasOwnProperty(id)) unknownWeights.push(`unknown character in ${optionId}: ${id}`)
    else coverage[id] += Number(value)
  }
}

const missingCharacterCoverage = Object.entries(coverage).filter(([, score]) => score < 12).map(([id]) => id)
const expectedQuestions = Array.from({ length: 24 }, (_, index) => index + 1)
const correctQuestionSequence = questionIds.length === 24 && questionIds.every((id, index) => id === expectedQuestions[index])

if (characterIds.length !== 20 || !correctQuestionSequence || optionEntries.length !== 96 || missingCharacterCoverage.length || unknownWeights.length) {
  throw new Error(JSON.stringify({ characterCount: characterIds.length, questionCount: questionIds.length, optionCount: optionEntries.length, missingCharacterCoverage, unknownWeights }))
}

console.log(`Data coverage passed: ${characterIds.length} characters, ${questionIds.length} questions, ${optionEntries.length} options.`)
