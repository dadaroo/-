import { Animal, Question, AnimalResult } from './types';

export const QUESTIONS: Question[] = [
  {
    text: '사라질 위기에 처한 동물들을 돕고 싶어! 가장 먼저 무엇을 할까?',
    answers: [
      { text: '동물에 대한 책이나 영상을 찾아보며 혼자 조용히 공부한다.', types: [Animal.KOALA, Animal.GREEN_SEA_TURTLE, Animal.DESERT_LIZARD] },
      { text: '친구들과 함께 모여서 어떻게 도울 수 있을지 신나게 이야기한다.', types: [Animal.BENGAL_TIGER, Animal.STOAT] },
      { text: '동물을 돕는 어른들에게 연락해서 지금 당장 할 수 있는 일이 있는지 물어본다.', types: [Animal.ASIATIC_BLACK_BEAR, Animal.EMPEROR_PENGUIN] },
    ],
  },
  {
    text: '동물을 돕기 위해 용돈을 모아서 기부하려고 해. 어떻게 기부할까?',
    answers: [
      { text: '믿을 수 있는 곳을 정해서 매달 조금씩 꾸준히 보낸다.', types: [Animal.EMPEROR_PENGUIN, Animal.GREEN_SEA_TURTLE] },
      { text: '내가 좋아하는 동물을 돕는 곳에 직접 돈을 보낸다.', types: [Animal.BENGAL_TIGER] },
      { text: '귀여운 동물 스티커나 노트를 사서 기부하거나, 친구들과 함께 돈을 모아서 보낸다.', types: [Animal.STOAT, Animal.ASIATIC_BLACK_BEAR] },
      { text: '아무도 모르게 조용히, 꼭 필요한 곳에 써달라고 편지와 함께 보낸다.', types: [Animal.KOALA, Animal.DESERT_LIZARD] },
    ],
  },
  {
    text: '신나는 방학! 어디로 놀러 가고 싶어?',
    answers: [
      { text: '아무도 없는 조용한 숲이나 바다에 가서 쉬고 싶다.', types: [Animal.GREEN_SEA_TURTLE, Animal.ASIATIC_BLACK_BEAR] },
      { text: '동물원에 가서 여러 동물을 만나거나, 동물들을 직접 만져볼 수 있는 곳에 간다.', types: [Animal.STOAT, Animal.EMPEROR_PENGUIN] },
      { text: '우리 집처럼 편하고 안전한 곳에서 뒹굴뒹굴하며 놀고 싶다.', types: [Animal.KOALA] },
      { text: '아무도 가보지 않은 정글이나 뜨거운 사막으로 모험을 떠난다!', types: [Animal.BENGAL_TIGER, Animal.DESERT_LIZARD] },
    ],
  },
  {
    text: '우리 동네 길에 쓰레기가 너무 많아! 어떻게 할까?',
    answers: [
      { text: '내가 대장이 되어 친구들과 함께 쓰레기를 줍고, 쓰레기 버리지 말자고 외친다.', types: [Animal.BENGAL_TIGER, Animal.EMPEROR_PENGUIN] },
      { text: '아무도 보지 않아도 혼자서 매일 꾸준히 쓰레기를 줍는다.', types: [Animal.GREEN_SEA_TURTLE, Animal.KOALA] },
      { text: '인터넷에 우리 동네 사진을 올려서 사람들에게 알리고, 재미있는 아이디어를 모은다.', types: [Animal.STOAT] },
      { text: '누가 쓰레기를 버리는지 며칠 동안 몰래 지켜본 다음, 계획을 세운다.', types: [Animal.DESERT_LIZARD, Animal.ASIATIC_BLACK_BEAR] },
    ],
  },
  {
    text: '지구를 위해 딱 한 가지만 할 수 있다면, 무엇을 할래?',
    answers: [
      { text: '일회용 컵 대신 내 컵을 쓰고, 비닐봉지 대신 장바구니를 쓴다.', types: [Animal.GREEN_SEA_TURTLE, Animal.EMPEROR_PENGUIN] },
      { text: '고기 대신 맛있는 채소와 과일을 많이 먹는다.', types: [Animal.ASIATIC_BLACK_BEAR, Animal.BENGAL_TIGER] },
      { text: '새로 나온 신기한 친환경 물건을 가장 먼저 써보고 친구들에게 자랑한다.', types: [Animal.STOAT] },
      { text: '필요 없는 물건은 사지 않고, 꼭 필요한 물건만 가지고 있는다.', types: [Animal.KOALA, Animal.DESERT_LIZARD] },
    ],
  },
  {
    text: '학교에서 ‘멸종위기동물 보호 프로젝트’를 한다면 나는?',
    answers: [
      { text: '친구들 눈에 띄지 않게, 조용히 자료를 찾고 정리하는 역할을 맡는다.', types: [Animal.KOALA, Animal.DESERT_LIZARD] },
      { text: '모두의 앞에서 멋지게 발표하거나, 친구들을 이끌어 프로젝트를 성공시킨다.', types: [Animal.BENGAL_TIGER, Animal.EMPEROR_PENGUIN] },
      { text: '재미있는 아이디어를 내고, 친구들이 신나게 참여할 수 있도록 분위기를 만든다.', types: [Animal.STOAT] },
      { text: '실제로 동물들에게 도움이 될 만한 활동을 찾아보고, 묵묵히 실천한다.', types: [Animal.GREEN_SEA_TURTLE, Animal.ASIATIC_BLACK_BEAR] },
    ],
  },
  {
    text: '친구가 환경보호를 귀찮아한다면, 나는 어떻게 설득할까?',
    answers: [
      { text: '환경이 왜 파괴되는지, 동물들이 얼마나 힘들어하는지 차분하게 설명해준다.', types: [Animal.GREEN_SEA_TURTLE, Animal.ASIATIC_BLACK_BEAR] },
      { text: '분리수거 게임이나 퀴즈처럼 재미있는 활동으로 함께 참여하게 만든다.', types: [Animal.STOAT] },
      { text: '말로 설득하기보다, 내가 먼저 열심히 환경보호를 하는 모습을 보여준다.', types: [Animal.KOALA, Animal.EMPEROR_PENGUIN] },
      { text: '환경보호는 꼭 해야 하는 중요한 일이라고 강력하게 이야기한다.', types: [Animal.BENGAL_TIGER, Animal.DESERT_LIZARD] },
    ],
  },
  {
    text: '플라스틱을 줄이기 위한 활동에 참여할 때, 나는 어떤 유형일까?',
    answers: [
      { text: '누가 보든 말든, 나부터 꾸준히 플라스틱 사용을 줄여나간다.', types: [Animal.GREEN_SEA_TURTLE, Animal.KOALA] },
      { text: '우리 반 친구들 모두가 참여할 수 있는 규칙이나 캠페인을 만들자고 앞장선다.', types: [Animal.BENGAL_TIGER, Animal.EMPEROR_PENGUIN] },
      { text: '플라스틱을 재활용해서 멋진 작품을 만드는 등, 새롭고 재미있는 방법을 찾아본다.', types: [Animal.STOAT, Animal.ASIATIC_BLACK_BEAR] },
      { text: '왜 플라스틱을 많이 쓰게 되는지 원인을 먼저 찾아보고, 가장 효과적인 방법을 생각한다.', types: [Animal.DESERT_LIZARD] },
    ],
  },
];

export const RESULTS: Record<Animal, AnimalResult> = {
  [Animal.BENGAL_TIGER]: {
    name: '벵골호랑이',
    emoji: '🐯',
    motto: '환경을 위해 먼저 나서고, 친구들과 함께 실천하는 멋진 리더예요!',
    details: [
      '용감하고 리더십이 있어요.',
      '친구들을 잘 이끌며 행동으로 옮기는 힘이 강해요.',
      '정의감이 있어서 불공평한 걸 보면 그냥 지나치지 않아요.',
      '내 사람을 지키려는 마음이 강하고 든든해요.',
    ],
    imageUrl: 'https://www.10wallpaper.com/wallpaper/1366x768/1807/Bengal_tiger_resting_wild_animal_photography_1366x768.jpg',
  },
  [Animal.GREEN_SEA_TURTLE]: {
    name: '푸른바다거북',
    emoji: '🐢',
    motto: '서두르지 않고 꾸준히, 평화를 사랑하는 지혜로운 실천가예요!',
    details: [
      '평화롭고 느긋한 성격으로 주변을 편안하게 만들어요.',
      '생각이 깊고 침착해서 어떤 문제든 지혜롭게 해결해요.',
      '한번 목표를 정하면 꾸준히 노력해서 결국 이뤄내요.',
      '자연을 사랑하고 조용히 환경을 위해 실천하는 타입이에요.',
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/Hawaii_turtle_2.JPG/1280px-Hawaii_turtle_2.JPG',
  },
  [Animal.DESERT_LIZARD]: {
    name: '사막도마뱀(큰갑옷도마뱀)',
    emoji: '🦎',
    motto: '어떤 상황에서도 잘 적응하며, 신중하게 최선의 방법을 찾는 전략가예요!',
    details: [
      '조용히 주변을 살피고 상황을 정확하게 파악하는 능력이 뛰어나요.',
      '신중하고 계획적이어서 실수를 거의 하지 않아요.',
      '겉으로는 조용해 보이지만, 속으로는 많은 생각을 해요.',
      '혼자만의 시간을 즐기며 에너지를 충전하는 타입이에요.',
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Cordylus_giganteus_1.JPG/1024px-Cordylus_giganteus_1.JPG',
  },
  [Animal.ASIATIC_BLACK_BEAR]: {
    name: '반달가슴곰',
    emoji: '🐻',
    motto: '호기심이 많고 온화하지만, 내 것을 지킬 땐 누구보다 용감해져요!',
    details: [
      '새로운 것을 배우고 경험하는 것을 좋아하는 탐험가예요.',
      '평소에는 온화하고 부드러운 성격의 소유자예요.',
      '하지만 내 친구나 가족이 위험에 처하면 용감하게 맞서 싸워요.',
      '자신만의 영역을 소중하게 생각하고 지키려고 해요.',
    ],
    imageUrl: 'https://imgnews.pstatic.net/image/023/2020/12/23/2020122300425_6_20201223180245508.jpg?type=w860',
  },
  [Animal.STOAT]: {
    name: '흰족제비',
    emoji: '🐾',
    motto: '재치와 활기가 넘쳐서 주변을 즐겁게 만드는 아이디어 뱅크예요!',
    details: [
      '에너지가 넘치고 호기심이 많아 지루한 걸 못 참아요.',
      '재미있는 아이디어가 많아 친구들 사이에서 인기가 많아요.',
      '어려운 문제도 기발한 생각으로 쉽게 해결해요.',
      '새롭고 신기한 것에 도전하는 것을 두려워하지 않아요.',
    ],
    imageUrl: 'https://postfiles.pstatic.net/20150317_299/zzugsjpgik_1426569791873W6txE_JPEG/IMG_2104.JPG?type=w1',
  },
  [Animal.EMPEROR_PENGUIN]: {
    name: '황제펭귄',
    emoji: '🐧',
    motto: '강한 책임감과 인내심으로 공동체를 이끄는 듬직한 리더예요!',
    details: [
      '책임감이 강해서 맡은 일은 끝까지 해내요.',
      '어려움이 있어도 꾹 참고 이겨내는 인내심이 있어요.',
      '혼자보다는 \'우리\'를 중요하게 생각하고 함께하는 것을 좋아해요.',
      '친구들에게 믿음을 주는 듬직한 타입이에요.',
    ],
    imageUrl: 'https://imgnews.pstatic.net/image/421/2019/12/09/0004348906_001_20191209204903472.jpg?type=w860',
  },
  [Animal.KOALA]: {
    name: '코알라',
    emoji: '🐨',
    motto: '다정하고 평화로운 것을 사랑하며, 나만의 시간을 소중히 여겨요!',
    details: [
      '경쟁이나 다툼을 싫어하는 평화주의자예요.',
      '조용하고 편안한 자신만의 공간에서 휴식하는 것을 좋아해요.',
      '다정하고 부드러운 성격으로 주변 사람들을 편안하게 해줘요.',
      '꼭 필요한 것만 곁에 두는 미니멀리스트적인 성향이 있어요.',
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/4/49/Koala_climbing_tree.jpg',
  },
};