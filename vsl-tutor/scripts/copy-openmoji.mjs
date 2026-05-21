/**
 * Copies OpenMoji SVGs into public/images/<category>/<word-id>.svg
 * Run: node scripts/copy-openmoji.mjs
 */
import { copyFileSync, mkdirSync, existsSync } from 'fs'
import { resolve, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = resolve(__dirname, '..')
const OPENMOJI_SVG = resolve(ROOT, 'node_modules/openmoji/color/svg')
const PUBLIC_IMAGES = resolve(ROOT, 'public/images')

// word-id -> [category, hexcode]
const WORD_MAP = {
  // Animals
  'con-cho':  ['animals', '1F415'],
  'con-meo':  ['animals', '1F431'],
  'con-ca':   ['animals', '1F41F'],
  'con-chim': ['animals', '1F426'],
  'con-ga':   ['animals', '1F413'],
  'con-vit':  ['animals', '1F986'],
  'con-bo':   ['animals', '1F404'],
  'con-heo':  ['animals', '1F416'],
  'con-voi':  ['animals', '1F418'],
  'con-khi':  ['animals', '1F412'],
  'con-ngua': ['animals', '1F40E'],
  'con-tho':  ['animals', '1F430'],

  // Food
  'com':      ['food', '1F35A'],
  'pho':      ['food', '1F35C'],
  'banh-mi':  ['food', '1F956'],
  'nuoc':     ['food', '1F4A7'],
  'sua':      ['food', '1F95B'],
  'trung':    ['food', '1F95A'],
  'trai-cay': ['food', '1F34E'],
  'chuoi':    ['food', '1F34C'],
  'tao':      ['food', '1F34F'],
  'keo':      ['food', '1F36C'],

  // Colors
  'do':          ['colors', '2764'],
  'xanh-duong':  ['colors', '1F499'],
  'xanh-la':     ['colors', '1F49A'],
  'vang':        ['colors', '1F49B'],
  'den':         ['colors', '1F5A4'],
  'trang':       ['colors', '1F90D'],
  'hong':        ['colors', '1FA77'],
  'tim':         ['colors', '1F49C'],

  // Body
  'dau':   ['body', '1F9E0'],
  'mat':   ['body', '1F441'],
  'mui':   ['body', '1F443'],
  'mieng': ['body', '1F444'],
  'tai':   ['body', '1F442'],
  'toc':   ['body', '1F9B1'],
  'tay':   ['body', '1F91A'],
  'chan':  ['body', '1F9B5'],
  'bung':  ['body', '1F6B6'],
  'rang':  ['body', '1F9B7'],

  // Actions
  'an':    ['actions', '1F37D'],
  'uong':  ['actions', '1F964'],
  'ngu':   ['actions', '1F634'],
  'di':    ['actions', '1F6B6'],
  'chay':  ['actions', '1F3C3'],
  'ngoi':  ['actions', '1F9D8'],
  'dung':  ['actions', '1F9CD'],
  'noi':   ['actions', '1F5E3'],
  'nghe':  ['actions', '1F442'],
  'yeu':   ['actions', '2764'],

  // Greetings
  'xin-chao':    ['greetings', '1F44B'],
  'tam-biet':    ['greetings', '1FAF7'],
  'cam-on':      ['greetings', '1F64F'],
  'xin-loi':     ['greetings', '1F647'],
  'da':          ['greetings', '1F44D'],
  'khong':       ['greetings', '1F44E'],
  'lam-on':      ['greetings', '1F91D'],
  'khong-co-gi': ['greetings', '1F44C'],

  // Family
  'gia-dinh':  ['family', '1F46A'],
  'ba':        ['family', '1F468'],
  'ma':        ['family', '1F469'],
  'anh':       ['family', '1F466'],
  'chi':       ['family', '1F467'],
  'em':        ['family', '1F476'],
  'ong-noi':   ['family', '1F474'],
  'ba-noi':    ['family', '1F475'],
  'ong-ngoai': ['family', '1F474'],
  'ba-ngoai':  ['family', '1F475'],
  'co':        ['family', '1F469-200D-1F3EB'],
  'chu':       ['family', '1F468-200D-1F527'],
  'di':        ['family', '1F469'],
  'cau':       ['family', '1F468'],

  // Numbers
  'khong-0': ['numbers', '0030-FE0F-20E3'],
  'mot':     ['numbers', '0031-FE0F-20E3'],
  'hai':     ['numbers', '0032-FE0F-20E3'],
  'ba-3':    ['numbers', '0033-FE0F-20E3'],
  'bon':     ['numbers', '0034-FE0F-20E3'],
  'nam':     ['numbers', '0035-FE0F-20E3'],
  'sau':     ['numbers', '0036-FE0F-20E3'],
  'bay':     ['numbers', '0037-FE0F-20E3'],
  'tam':     ['numbers', '0038-FE0F-20E3'],
  'chin':    ['numbers', '0039-FE0F-20E3'],
  'muoi':    ['numbers', '1F51F'],
}

let copied = 0
let missing = 0

for (const [wordId, [category, hexcode]] of Object.entries(WORD_MAP)) {
  const destDir = resolve(PUBLIC_IMAGES, category)
  mkdirSync(destDir, { recursive: true })

  const destPath = resolve(destDir, `${wordId}.svg`)
  if (existsSync(destPath)) { copied++; continue }

  const srcPath = resolve(OPENMOJI_SVG, `${hexcode}.svg`)
  if (existsSync(srcPath)) {
    copyFileSync(srcPath, destPath)
    console.log(`✓  ${wordId}  (${hexcode})`)
    copied++
  } else {
    console.warn(`✗  ${wordId}  MISSING: ${hexcode}.svg`)
    missing++
  }
}

console.log(`\nDone: ${copied} copied, ${missing} missing`)
