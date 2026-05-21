import type { Sticker } from '@/types'

export const STICKERS: Omit<Sticker, 'unlockedAt'>[] = [
  { id: 's-non-la',   imageUrl: 'stickers/non-la.webp',   titleVi: 'Nón Lá' },
  { id: 's-pho',      imageUrl: 'stickers/pho.webp',      titleVi: 'Phở' },
  { id: 's-long-den', imageUrl: 'stickers/long-den.webp', titleVi: 'Đèn Lồng' },
  { id: 's-ao-dai',   imageUrl: 'stickers/ao-dai.webp',   titleVi: 'Áo Dài' },
  { id: 's-rong',     imageUrl: 'stickers/rong.webp',     titleVi: 'Rồng' },
  { id: 's-sen',      imageUrl: 'stickers/sen.webp',      titleVi: 'Hoa Sen' },
  { id: 's-banh-mi',  imageUrl: 'stickers/banh-mi.webp',  titleVi: 'Bánh Mì' },
  { id: 's-trau',     imageUrl: 'stickers/trau.webp',     titleVi: 'Con Trâu' },
  { id: 's-dua',      imageUrl: 'stickers/dua.webp',      titleVi: 'Trái Dừa' },
  { id: 's-tet',      imageUrl: 'stickers/tet.webp',      titleVi: 'Tết' },
]
