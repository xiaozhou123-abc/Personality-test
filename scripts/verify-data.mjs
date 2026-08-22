import fs from 'node:fs'

const characters = fs.readFileSync('src/data/characters.ts', 'utf8')
const questions = fs.readFileSync('src/data/questions.ts', 'utf8')
const characterIds = [...characters.matchAll(/id: '([^']+)'/g)].map((match) => match[1])
const optionIds = [...questions.matchAll(/id: '(\d+[a-d])'/g)].map((match) => match[1])
const extraWeights = questions.slice(questions.indexOf('const EXTRA_OPTION_WEIGHTS'))
const unweightedCharacters = characterIds.filter((id) => !new RegExp(`\\b${id}\\s*:`).test(questions))
const unmappedOptions = optionIds.filter((id) => !new RegExp(`'${id}'\\s*:`).test(extraWeights))

if (characterIds.length !== 20 || optionIds.length !== 40 || unweightedCharacters.length || unmappedOptions.length) {
  throw new Error(JSON.stringify({ characterCount: characterIds.length, optionCount: optionIds.length, unweightedCharacters, unmappedOptions }))
}

console.log(`Data coverage passed: ${characterIds.length} characters, ${optionIds.length} options.`)
