import type { World } from '@/types'

export const CURRICULUM: World[] = [
  {
    id: 'greetings',
    order: 1,
    titleVi: 'Chào Hỏi',
    titleEn: 'Greetings',
    iconEmoji: '👋',
    color: 'bg-yellow-400',
    lessons: [
      {
        id: 'greetings-1',
        worldId: 'greetings',
        order: 1,
        title: 'Xin Chào',
        words: [
          { id: 'xin-chao',    vietnamese: 'xin chào',      english: 'hello',        imageUrl: 'greetings/xin-chao.svg',   audioSouthern: 'xin-chao_s.mp3',   audioNorthern: 'xin-chao_n.mp3',   toneContour: 'flat' },
          { id: 'tam-biet',    vietnamese: 'tạm biệt',      english: 'goodbye',      imageUrl: 'greetings/tam-biet.svg',   audioSouthern: 'tam-biet_s.mp3',   audioNorthern: 'tam-biet_n.mp3',   toneContour: 'falling' },
          { id: 'cam-on',      vietnamese: 'cảm ơn',        english: 'thank you',    imageUrl: 'greetings/cam-on.svg',     audioSouthern: 'cam-on_s.mp3',     audioNorthern: 'cam-on_n.mp3',     toneContour: 'dipping' },
          { id: 'xin-loi',     vietnamese: 'xin lỗi',       english: 'sorry',        imageUrl: 'greetings/xin-loi.svg',   audioSouthern: 'xin-loi_s.mp3',    audioNorthern: 'xin-loi_n.mp3',   toneContour: 'falling' },
        ]
      },
      {
        id: 'greetings-2',
        worldId: 'greetings',
        order: 2,
        title: 'Dạ / Không',
        words: [
          { id: 'da',          vietnamese: 'dạ',             english: 'yes (polite)', imageUrl: 'greetings/da.svg',         audioSouthern: 'da_s.mp3',         audioNorthern: 'da_n.mp3',         toneContour: 'falling' },
          { id: 'khong',       vietnamese: 'không',          english: 'no',           imageUrl: 'greetings/khong.svg',      audioSouthern: 'khong_s.mp3',      audioNorthern: 'khong_n.mp3',      toneContour: 'flat' },
          { id: 'lam-on',      vietnamese: 'làm ơn',        english: 'please',       imageUrl: 'greetings/lam-on.svg',    audioSouthern: 'lam-on_s.mp3',     audioNorthern: 'lam-on_n.mp3',    toneContour: 'falling' },
          { id: 'khong-co-gi', vietnamese: 'không có gì',   english: "you're welcome", imageUrl: 'greetings/khong-co-gi.svg', audioSouthern: 'khong-co-gi_s.mp3', audioNorthern: 'khong-co-gi_n.mp3', toneContour: 'flat' },
        ]
      }
    ]
  },
  {
    id: 'family',
    order: 2,
    titleVi: 'Gia Đình',
    titleEn: 'Family',
    iconEmoji: '🏠',
    color: 'bg-rose-400',
    lessons: [
      {
        id: 'family-1',
        worldId: 'family',
        order: 1,
        title: 'Ba & Má',
        words: [
          { id: 'gia-dinh', vietnamese: 'gia đình',  english: 'family',       imageUrl: 'family/gia-dinh.svg',  audioSouthern: 'gia-dinh_s.mp3',  audioNorthern: 'gia-dinh_n.mp3',  toneContour: 'flat' },
          { id: 'ba',       vietnamese: 'ba',         english: 'dad',          imageUrl: 'family/ba.svg',        audioSouthern: 'ba_s.mp3',        audioNorthern: 'ba_n.mp3',        toneContour: 'flat' },
          { id: 'ma',       vietnamese: 'má',         english: 'mom',          imageUrl: 'family/ma.svg',        audioSouthern: 'ma_s.mp3',        audioNorthern: 'ma_n.mp3',        toneContour: 'rising' },
          { id: 'anh',      vietnamese: 'anh',        english: 'older brother', imageUrl: 'family/anh.svg',     audioSouthern: 'anh_s.mp3',       audioNorthern: 'anh_n.mp3',       toneContour: 'flat' },
          { id: 'chi',      vietnamese: 'chị',        english: 'older sister', imageUrl: 'family/chi.svg',      audioSouthern: 'chi_s.mp3',       audioNorthern: 'chi_n.mp3',       toneContour: 'falling' },
          { id: 'em',       vietnamese: 'em',         english: 'younger sibling', imageUrl: 'family/em.svg',    audioSouthern: 'em_s.mp3',        audioNorthern: 'em_n.mp3',        toneContour: 'flat' },
        ]
      },
      {
        id: 'family-2',
        worldId: 'family',
        order: 2,
        title: 'Ông & Bà',
        words: [
          { id: 'ong-noi',   vietnamese: 'ông nội',   english: "grandfather (dad's side)", imageUrl: 'family/ong-noi.svg',   audioSouthern: 'ong-noi_s.mp3',   audioNorthern: 'ong-noi_n.mp3',   toneContour: 'flat' },
          { id: 'ba-noi',    vietnamese: 'bà nội',    english: "grandmother (dad's side)", imageUrl: 'family/ba-noi.svg',    audioSouthern: 'ba-noi_s.mp3',    audioNorthern: 'ba-noi_n.mp3',    toneContour: 'falling' },
          { id: 'ong-ngoai', vietnamese: 'ông ngoại', english: "grandfather (mom's side)", imageUrl: 'family/ong-ngoai.svg', audioSouthern: 'ong-ngoai_s.mp3', audioNorthern: 'ong-ngoai_n.mp3', toneContour: 'flat' },
          { id: 'ba-ngoai',  vietnamese: 'bà ngoại',  english: "grandmother (mom's side)", imageUrl: 'family/ba-ngoai.svg',  audioSouthern: 'ba-ngoai_s.mp3',  audioNorthern: 'ba-ngoai_n.mp3',  toneContour: 'falling' },
        ]
      },
      {
        id: 'family-3',
        worldId: 'family',
        order: 3,
        title: 'Cô, Chú, Dì, Cậu',
        words: [
          { id: 'co',  vietnamese: 'cô',  english: "aunt (dad's sister)",   imageUrl: 'family/co.svg',  audioSouthern: 'co_s.mp3',  audioNorthern: 'co_n.mp3',  toneContour: 'flat' },
          { id: 'chu', vietnamese: 'chú', english: "uncle (dad's brother)", imageUrl: 'family/chu.svg', audioSouthern: 'chu_s.mp3', audioNorthern: 'chu_n.mp3', toneContour: 'rising' },
          { id: 'di',  vietnamese: 'dì',  english: "aunt (mom's sister)",   imageUrl: 'family/di.svg',  audioSouthern: 'di_s.mp3',  audioNorthern: 'di_n.mp3',  toneContour: 'falling' },
          { id: 'cau', vietnamese: 'cậu', english: "uncle (mom's brother)", imageUrl: 'family/cau.svg', audioSouthern: 'cau_s.mp3', audioNorthern: 'cau_n.mp3', toneContour: 'falling' },
        ]
      }
    ]
  },
  {
    id: 'numbers',
    order: 3,
    titleVi: 'Số Đếm',
    titleEn: 'Numbers',
    iconEmoji: '🔢',
    color: 'bg-blue-400',
    lessons: [
      {
        id: 'numbers-1',
        worldId: 'numbers',
        order: 1,
        title: 'Không – Năm',
        words: [
          { id: 'khong-0', vietnamese: 'không', english: 'zero',  imageUrl: 'numbers/khong-0.svg', audioSouthern: 'khong-0_s.mp3', audioNorthern: 'khong-0_n.mp3', toneContour: 'flat' },
          { id: 'mot',     vietnamese: 'một',   english: 'one',   imageUrl: 'numbers/mot.svg',    audioSouthern: 'mot_s.mp3',     audioNorthern: 'mot_n.mp3',     toneContour: 'stopped' },
          { id: 'hai',     vietnamese: 'hai',   english: 'two',   imageUrl: 'numbers/hai.svg',    audioSouthern: 'hai_s.mp3',     audioNorthern: 'hai_n.mp3',     toneContour: 'flat' },
          { id: 'ba-3',    vietnamese: 'ba',    english: 'three', imageUrl: 'numbers/ba-3.svg',   audioSouthern: 'ba-3_s.mp3',    audioNorthern: 'ba-3_n.mp3',    toneContour: 'flat' },
          { id: 'bon',     vietnamese: 'bốn',   english: 'four',  imageUrl: 'numbers/bon.svg',    audioSouthern: 'bon_s.mp3',     audioNorthern: 'bon_n.mp3',     toneContour: 'rising' },
          { id: 'nam',     vietnamese: 'năm',   english: 'five',  imageUrl: 'numbers/nam.svg',    audioSouthern: 'nam_s.mp3',     audioNorthern: 'nam_n.mp3',     toneContour: 'flat' },
        ]
      },
      {
        id: 'numbers-2',
        worldId: 'numbers',
        order: 2,
        title: 'Sáu – Mười',
        words: [
          { id: 'sau',   vietnamese: 'sáu',   english: 'six',   imageUrl: 'numbers/sau.svg',  audioSouthern: 'sau_s.mp3',   audioNorthern: 'sau_n.mp3',   toneContour: 'rising' },
          { id: 'bay',   vietnamese: 'bảy',   english: 'seven', imageUrl: 'numbers/bay.svg',  audioSouthern: 'bay_s.mp3',   audioNorthern: 'bay_n.mp3',   toneContour: 'dipping' },
          { id: 'tam',   vietnamese: 'tám',   english: 'eight', imageUrl: 'numbers/tam.svg',  audioSouthern: 'tam_s.mp3',   audioNorthern: 'tam_n.mp3',   toneContour: 'rising' },
          { id: 'chin',  vietnamese: 'chín',  english: 'nine',  imageUrl: 'numbers/chin.svg', audioSouthern: 'chin_s.mp3',  audioNorthern: 'chin_n.mp3',  toneContour: 'rising' },
          { id: 'muoi',  vietnamese: 'mười',  english: 'ten',   imageUrl: 'numbers/muoi.svg', audioSouthern: 'muoi_s.mp3',  audioNorthern: 'muoi_n.mp3',  toneContour: 'falling' },
        ]
      }
    ]
  },
  {
    id: 'colors',
    order: 4,
    titleVi: 'Màu Sắc',
    titleEn: 'Colors',
    iconEmoji: '🌈',
    color: 'bg-purple-400',
    lessons: [
      {
        id: 'colors-1',
        worldId: 'colors',
        order: 1,
        title: 'Màu Sắc',
        words: [
          { id: 'do',          vietnamese: 'đỏ',        english: 'red',    imageUrl: 'colors/do.svg',          audioSouthern: 'do_s.mp3',         audioNorthern: 'do_n.mp3',         toneContour: 'falling' },
          { id: 'xanh-duong',  vietnamese: 'xanh dương', english: 'blue',  imageUrl: 'colors/xanh-duong.svg',  audioSouthern: 'xanh-duong_s.mp3', audioNorthern: 'xanh-duong_n.mp3', toneContour: 'flat' },
          { id: 'xanh-la',     vietnamese: 'xanh lá',   english: 'green',  imageUrl: 'colors/xanh-la.svg',     audioSouthern: 'xanh-la_s.mp3',    audioNorthern: 'xanh-la_n.mp3',    toneContour: 'flat' },
          { id: 'vang',        vietnamese: 'vàng',      english: 'yellow', imageUrl: 'colors/vang.svg',        audioSouthern: 'vang_s.mp3',       audioNorthern: 'vang_n.mp3',       toneContour: 'falling' },
          { id: 'den',         vietnamese: 'đen',       english: 'black',  imageUrl: 'colors/den.svg',         audioSouthern: 'den_s.mp3',        audioNorthern: 'den_n.mp3',        toneContour: 'flat' },
          { id: 'trang',       vietnamese: 'trắng',     english: 'white',  imageUrl: 'colors/trang.svg',       audioSouthern: 'trang_s.mp3',      audioNorthern: 'trang_n.mp3',      toneContour: 'dipping' },
          { id: 'hong',        vietnamese: 'hồng',      english: 'pink',   imageUrl: 'colors/hong.svg',        audioSouthern: 'hong_s.mp3',       audioNorthern: 'hong_n.mp3',       toneContour: 'falling' },
          { id: 'tim',         vietnamese: 'tím',       english: 'purple', imageUrl: 'colors/tim.svg',         audioSouthern: 'tim_s.mp3',        audioNorthern: 'tim_n.mp3',        toneContour: 'rising' },
        ]
      }
    ]
  },
  {
    id: 'animals',
    order: 5,
    titleVi: 'Con Vật',
    titleEn: 'Animals',
    iconEmoji: '🐾',
    color: 'bg-green-400',
    lessons: [
      {
        id: 'animals-1',
        worldId: 'animals',
        order: 1,
        title: 'Thú Cưng',
        words: [
          { id: 'con-cho',  vietnamese: 'con chó',  english: 'dog',   imageUrl: 'animals/cho.svg',  audioSouthern: 'con-cho_s.mp3',  audioNorthern: 'con-cho_n.mp3',  toneContour: 'falling',  classifier: 'con' },
          { id: 'con-meo',  vietnamese: 'con mèo',  english: 'cat',   imageUrl: 'animals/meo.svg',  audioSouthern: 'con-meo_s.mp3',  audioNorthern: 'con-meo_n.mp3',  toneContour: 'falling',  classifier: 'con' },
          { id: 'con-ca',   vietnamese: 'con cá',   english: 'fish',  imageUrl: 'animals/ca.svg',   audioSouthern: 'con-ca_s.mp3',   audioNorthern: 'con-ca_n.mp3',   toneContour: 'rising',   classifier: 'con' },
          { id: 'con-chim', vietnamese: 'con chim', english: 'bird',  imageUrl: 'animals/chim.svg', audioSouthern: 'con-chim_s.mp3', audioNorthern: 'con-chim_n.mp3', toneContour: 'flat',     classifier: 'con' },
          { id: 'con-tho',  vietnamese: 'con thỏ',  english: 'rabbit', imageUrl: 'animals/tho.svg', audioSouthern: 'con-tho_s.mp3',  audioNorthern: 'con-tho_n.mp3',  toneContour: 'falling',  classifier: 'con' },
        ]
      },
      {
        id: 'animals-2',
        worldId: 'animals',
        order: 2,
        title: 'Vườn Thú',
        words: [
          { id: 'con-ga',   vietnamese: 'con gà',   english: 'chicken',  imageUrl: 'animals/ga.svg',   audioSouthern: 'con-ga_s.mp3',   audioNorthern: 'con-ga_n.mp3',   toneContour: 'falling', classifier: 'con' },
          { id: 'con-vit',  vietnamese: 'con vịt',  english: 'duck',     imageUrl: 'animals/vit.svg',  audioSouthern: 'con-vit_s.mp3',  audioNorthern: 'con-vit_n.mp3',  toneContour: 'stopped', classifier: 'con' },
          { id: 'con-bo',   vietnamese: 'con bò',   english: 'cow',      imageUrl: 'animals/bo.svg',   audioSouthern: 'con-bo_s.mp3',   audioNorthern: 'con-bo_n.mp3',   toneContour: 'falling', classifier: 'con' },
          { id: 'con-heo',  vietnamese: 'con heo',  english: 'pig',      imageUrl: 'animals/heo.svg',  audioSouthern: 'con-heo_s.mp3',  audioNorthern: 'con-heo_n.mp3',  toneContour: 'flat',    classifier: 'con' },
          { id: 'con-voi',  vietnamese: 'con voi',  english: 'elephant', imageUrl: 'animals/voi.svg',  audioSouthern: 'con-voi_s.mp3',  audioNorthern: 'con-voi_n.mp3',  toneContour: 'flat',    classifier: 'con' },
          { id: 'con-khi',  vietnamese: 'con khỉ',  english: 'monkey',   imageUrl: 'animals/khi.svg',  audioSouthern: 'con-khi_s.mp3',  audioNorthern: 'con-khi_n.mp3',  toneContour: 'dipping', classifier: 'con' },
          { id: 'con-ngua', vietnamese: 'con ngựa', english: 'horse',    imageUrl: 'animals/ngua.svg', audioSouthern: 'con-ngua_s.mp3', audioNorthern: 'con-ngua_n.mp3', toneContour: 'falling', classifier: 'con' },
        ]
      }
    ]
  },
  {
    id: 'body',
    order: 6,
    titleVi: 'Cơ Thể',
    titleEn: 'Body Parts',
    iconEmoji: '🙋',
    color: 'bg-orange-400',
    lessons: [
      {
        id: 'body-1',
        worldId: 'body',
        order: 1,
        title: 'Đầu & Mặt',
        words: [
          { id: 'dau',  vietnamese: 'đầu',  english: 'head', imageUrl: 'body/dau.svg',  audioSouthern: 'dau_s.mp3',  audioNorthern: 'dau_n.mp3',  toneContour: 'falling' },
          { id: 'mat',  vietnamese: 'mắt',  english: 'eye',  imageUrl: 'body/mat.svg',  audioSouthern: 'mat_s.mp3',  audioNorthern: 'mat_n.mp3',  toneContour: 'dipping' },
          { id: 'mui',  vietnamese: 'mũi',  english: 'nose', imageUrl: 'body/mui.svg',  audioSouthern: 'mui_s.mp3',  audioNorthern: 'mui_n.mp3',  toneContour: 'dipping' },
          { id: 'mieng', vietnamese: 'miệng', english: 'mouth', imageUrl: 'body/mieng.svg', audioSouthern: 'mieng_s.mp3', audioNorthern: 'mieng_n.mp3', toneContour: 'falling' },
          { id: 'tai',  vietnamese: 'tai',  english: 'ear',  imageUrl: 'body/tai.svg',  audioSouthern: 'tai_s.mp3',  audioNorthern: 'tai_n.mp3',  toneContour: 'flat' },
          { id: 'toc',  vietnamese: 'tóc',  english: 'hair', imageUrl: 'body/toc.svg',  audioSouthern: 'toc_s.mp3',  audioNorthern: 'toc_n.mp3',  toneContour: 'rising' },
        ]
      },
      {
        id: 'body-2',
        worldId: 'body',
        order: 2,
        title: 'Tay & Chân',
        words: [
          { id: 'tay',   vietnamese: 'tay',   english: 'hand/arm', imageUrl: 'body/tay.svg',   audioSouthern: 'tay_s.mp3',   audioNorthern: 'tay_n.mp3',   toneContour: 'flat' },
          { id: 'chan',  vietnamese: 'chân',  english: 'foot/leg', imageUrl: 'body/chan.svg',  audioSouthern: 'chan_s.mp3',  audioNorthern: 'chan_n.mp3',  toneContour: 'flat' },
          { id: 'bung',  vietnamese: 'bụng',  english: 'belly',    imageUrl: 'body/bung.svg',  audioSouthern: 'bung_s.mp3',  audioNorthern: 'bung_n.mp3',  toneContour: 'falling' },
          { id: 'rang',  vietnamese: 'răng',  english: 'teeth',    imageUrl: 'body/rang.svg',  audioSouthern: 'rang_s.mp3',  audioNorthern: 'rang_n.mp3',  toneContour: 'flat' },
        ]
      }
    ]
  },
  {
    id: 'food',
    order: 7,
    titleVi: 'Món Ăn',
    titleEn: 'Food & Drink',
    iconEmoji: '🍜',
    color: 'bg-amber-400',
    lessons: [
      {
        id: 'food-1',
        worldId: 'food',
        order: 1,
        title: 'Bữa Ăn',
        words: [
          { id: 'com',      vietnamese: 'cơm',     english: 'rice',       imageUrl: 'food/com.svg',      audioSouthern: 'com_s.mp3',      audioNorthern: 'com_n.mp3',      toneContour: 'flat' },
          { id: 'pho',      vietnamese: 'phở',     english: 'pho noodles', imageUrl: 'food/pho.svg',     audioSouthern: 'pho_s.mp3',      audioNorthern: 'pho_n.mp3',      toneContour: 'dipping' },
          { id: 'banh-mi',  vietnamese: 'bánh mì', english: 'bread/banh mi', imageUrl: 'food/banh-mi.svg', audioSouthern: 'banh-mi_s.mp3', audioNorthern: 'banh-mi_n.mp3', toneContour: 'rising' },
          { id: 'nuoc',     vietnamese: 'nước',    english: 'water',      imageUrl: 'food/nuoc.svg',     audioSouthern: 'nuoc_s.mp3',     audioNorthern: 'nuoc_n.mp3',     toneContour: 'dipping' },
          { id: 'sua',      vietnamese: 'sữa',     english: 'milk',       imageUrl: 'food/sua.svg',      audioSouthern: 'sua_s.mp3',      audioNorthern: 'sua_n.mp3',      toneContour: 'dipping' },
          { id: 'trung',    vietnamese: 'trứng',   english: 'egg',        imageUrl: 'food/trung.svg',    audioSouthern: 'trung_s.mp3',    audioNorthern: 'trung_n.mp3',    toneContour: 'dipping' },
        ]
      },
      {
        id: 'food-2',
        worldId: 'food',
        order: 2,
        title: 'Trái Cây',
        words: [
          { id: 'trai-cay', vietnamese: 'trái cây', english: 'fruit',    imageUrl: 'food/trai-cay.svg', audioSouthern: 'trai-cay_s.mp3', audioNorthern: 'trai-cay_n.mp3', toneContour: 'rising', classifier: 'trái' },
          { id: 'chuoi',    vietnamese: 'chuối',   english: 'banana',   imageUrl: 'food/chuoi.svg',    audioSouthern: 'chuoi_s.mp3',    audioNorthern: 'chuoi_n.mp3',    toneContour: 'dipping', classifier: 'trái' },
          { id: 'tao',      vietnamese: 'táo',     english: 'apple',    imageUrl: 'food/tao.svg',      audioSouthern: 'tao_s.mp3',      audioNorthern: 'tao_n.mp3',      toneContour: 'rising',  classifier: 'trái' },
          { id: 'keo',      vietnamese: 'kẹo',     english: 'candy',    imageUrl: 'food/keo.svg',      audioSouthern: 'keo_s.mp3',      audioNorthern: 'keo_n.mp3',      toneContour: 'falling' },
        ]
      }
    ]
  },
  {
    id: 'actions',
    order: 8,
    titleVi: 'Hành Động',
    titleEn: 'Actions',
    iconEmoji: '🏃',
    color: 'bg-teal-400',
    lessons: [
      {
        id: 'actions-1',
        worldId: 'actions',
        order: 1,
        title: 'Làm Gì?',
        words: [
          { id: 'an',    vietnamese: 'ăn',    english: 'eat',   imageUrl: 'actions/an.svg',   audioSouthern: 'an_s.mp3',   audioNorthern: 'an_n.mp3',   toneContour: 'flat' },
          { id: 'uong',  vietnamese: 'uống',  english: 'drink', imageUrl: 'actions/uong.svg', audioSouthern: 'uong_s.mp3', audioNorthern: 'uong_n.mp3', toneContour: 'dipping' },
          { id: 'ngu',   vietnamese: 'ngủ',   english: 'sleep', imageUrl: 'actions/ngu.svg',  audioSouthern: 'ngu_s.mp3',  audioNorthern: 'ngu_n.mp3',  toneContour: 'dipping' },
          { id: 'di',    vietnamese: 'đi',    english: 'go/walk', imageUrl: 'actions/di.svg', audioSouthern: 'di_s.mp3',   audioNorthern: 'di_n.mp3',   toneContour: 'flat' },
          { id: 'chay',  vietnamese: 'chạy',  english: 'run',   imageUrl: 'actions/chay.svg', audioSouthern: 'chay_s.mp3', audioNorthern: 'chay_n.mp3', toneContour: 'falling' },
        ]
      },
      {
        id: 'actions-2',
        worldId: 'actions',
        order: 2,
        title: 'Nói & Nghe',
        words: [
          { id: 'ngoi',  vietnamese: 'ngồi',  english: 'sit',     imageUrl: 'actions/ngoi.svg',  audioSouthern: 'ngoi_s.mp3',  audioNorthern: 'ngoi_n.mp3',  toneContour: 'falling' },
          { id: 'dung',  vietnamese: 'đứng',  english: 'stand',   imageUrl: 'actions/dung.svg',  audioSouthern: 'dung_s.mp3',  audioNorthern: 'dung_n.mp3',  toneContour: 'dipping' },
          { id: 'noi',   vietnamese: 'nói',   english: 'speak',   imageUrl: 'actions/noi.svg',   audioSouthern: 'noi_s.mp3',   audioNorthern: 'noi_n.mp3',   toneContour: 'rising' },
          { id: 'nghe',  vietnamese: 'nghe',  english: 'listen',  imageUrl: 'actions/nghe.svg',  audioSouthern: 'nghe_s.mp3',  audioNorthern: 'nghe_n.mp3',  toneContour: 'flat' },
          { id: 'yeu',   vietnamese: 'yêu',   english: 'love',    imageUrl: 'actions/yeu.svg',   audioSouthern: 'yeu_s.mp3',   audioNorthern: 'yeu_n.mp3',   toneContour: 'flat' },
        ]
      }
    ]
  }
]

export const ALL_WORLDS = CURRICULUM
export const ALL_LESSONS = CURRICULUM.flatMap(w => w.lessons)
export const ALL_WORDS = ALL_LESSONS.flatMap(l => l.words)
