// Verbalyx Korean (ko) content pack. Compact tuple rows are mapped to typed objects below.
import type { LanguagePack, Vocab, Phrase } from './types';

// [id, word, roman, meaning, pos, level, example, exampleEn, category]
type VocabRow = [string, string, string, string, string, string, string, string, string];
const vocabRows: VocabRow[] = [
  ["ko-vocab-greetings-01", "안녕하세요", "annyeonghaseyo", "hello", "interjection", "A1", "\"안녕하세요\"라고 말합니다.", "I say \"hello\".", "greetings"],
  ["ko-vocab-greetings-02", "안녕히 가세요", "annyeonghi gaseyo", "goodbye", "interjection", "A1", "\"안녕히 가세요\"라고 말합니다.", "I say \"goodbye\".", "greetings"],
  ["ko-vocab-greetings-03", "부탁합니다", "butakhamnida", "please", "interjection", "A1", "\"부탁합니다\"라고 말합니다.", "I say \"please\".", "greetings"],
  ["ko-vocab-greetings-04", "감사합니다", "gamsahamnida", "thank you", "interjection", "A1", "\"감사합니다\"라고 말합니다.", "I say \"thank you\".", "greetings"],
  ["ko-vocab-greetings-05", "네", "ne", "yes", "interjection", "A2", "\"네\"라고 말합니다.", "I say \"yes\".", "greetings"],
  ["ko-vocab-greetings-06", "아니요", "aniyo", "no", "interjection", "A2", "\"아니요\"라고 말합니다.", "I say \"no\".", "greetings"],
  ["ko-vocab-greetings-07", "죄송합니다", "joesonghamnida", "sorry", "interjection", "A2", "\"죄송합니다\"라고 말합니다.", "I say \"sorry\".", "greetings"],
  ["ko-vocab-greetings-08", "실례합니다", "sillyehamnida", "excuse me", "interjection", "B1", "\"실례합니다\"라고 말합니다.", "I say \"excuse me\".", "greetings"],
  ["ko-vocab-greetings-09", "좋은 아침", "joeun achim", "good morning", "interjection", "B1", "\"좋은 아침\"라고 말합니다.", "I say \"good morning\".", "greetings"],
  ["ko-vocab-greetings-10", "안녕히 주무세요", "annyeonghi jumuseyo", "good night", "interjection", "B2", "\"안녕히 주무세요\"라고 말합니다.", "I say \"good night\".", "greetings"],
  ["ko-vocab-greetings-11", "환영합니다", "hwan-yeonghamnida", "welcome", "interjection", "B2", "\"환영합니다\"라고 말합니다.", "I say \"welcome\".", "greetings"],
  ["ko-vocab-greetings-12", "나중에 봐요", "najung-e bwayo", "see you later", "interjection", "C1", "\"나중에 봐요\"라고 말합니다.", "I say \"see you later\".", "greetings"],
  ["ko-vocab-food-01", "물", "mul", "water", "noun", "A1", "나는 물을 갖고 싶습니다.", "I want to have the water.", "food"],
  ["ko-vocab-food-02", "빵", "ppang", "bread", "noun", "A1", "나는 빵을 갖고 싶습니다.", "I want to have the bread.", "food"],
  ["ko-vocab-food-03", "밥", "bap", "rice", "noun", "A1", "나는 밥을 갖고 싶습니다.", "I want to have the rice.", "food"],
  ["ko-vocab-food-04", "커피", "keopi", "coffee", "noun", "A1", "나는 커피를 갖고 싶습니다.", "I want to have the coffee.", "food"],
  ["ko-vocab-food-05", "차", "cha", "tea", "noun", "A1", "나는 차를 갖고 싶습니다.", "I want to have the tea.", "food"],
  ["ko-vocab-food-06", "우유", "uyu", "milk", "noun", "A1", "나는 우유를 갖고 싶습니다.", "I want to have the milk.", "food"],
  ["ko-vocab-food-07", "치즈", "chijeu", "cheese", "noun", "A1", "나는 치즈를 갖고 싶습니다.", "I want to have the cheese.", "food"],
  ["ko-vocab-food-08", "달걀", "dalgyal", "egg", "noun", "A1", "나는 달걀을 갖고 싶습니다.", "I want to have the egg.", "food"],
  ["ko-vocab-food-09", "사과", "sagwa", "apple", "noun", "A1", "나는 사과를 갖고 싶습니다.", "I want to have the apple.", "food"],
  ["ko-vocab-food-10", "바나나", "banana", "banana", "noun", "A1", "나는 바나나를 갖고 싶습니다.", "I want to have the banana.", "food"],
  ["ko-vocab-food-11", "오렌지", "orenji", "orange", "noun", "A2", "나는 오렌지를 갖고 싶습니다.", "I want to have the orange.", "food"],
  ["ko-vocab-food-12", "닭고기", "dakgogi", "chicken", "noun", "A2", "나는 닭고기를 갖고 싶습니다.", "I want to have the chicken.", "food"],
  ["ko-vocab-food-13", "생선", "saengseon", "fish", "noun", "A2", "나는 생선을 갖고 싶습니다.", "I want to have the fish.", "food"],
  ["ko-vocab-food-14", "고기", "gogi", "meat", "noun", "A2", "나는 고기를 갖고 싶습니다.", "I want to have the meat.", "food"],
  ["ko-vocab-food-15", "수프", "supeu", "soup", "noun", "A2", "나는 수프를 갖고 싶습니다.", "I want to have the soup.", "food"],
  ["ko-vocab-food-16", "샐러드", "saelleodeu", "salad", "noun", "A2", "나는 샐러드를 갖고 싶습니다.", "I want to have the salad.", "food"],
  ["ko-vocab-food-17", "케이크", "keikeu", "cake", "noun", "A2", "나는 케이크를 갖고 싶습니다.", "I want to have the cake.", "food"],
  ["ko-vocab-food-18", "설탕", "seoltang", "sugar", "noun", "B1", "나는 설탕을 갖고 싶습니다.", "I want to have the sugar.", "food"],
  ["ko-vocab-food-19", "소금", "sogeum", "salt", "noun", "B1", "나는 소금을 갖고 싶습니다.", "I want to have the salt.", "food"],
  ["ko-vocab-food-20", "채소", "chaeso", "vegetable", "noun", "B1", "나는 채소를 갖고 싶습니다.", "I want to have the vegetable.", "food"],
  ["ko-vocab-food-21", "과일", "gwail", "fruit", "noun", "B1", "나는 과일을 갖고 싶습니다.", "I want to have the fruit.", "food"],
  ["ko-vocab-food-22", "아침 식사", "achim siksa", "breakfast", "noun", "B1", "나는 아침 식사를 갖고 싶습니다.", "I want to have the breakfast.", "food"],
  ["ko-vocab-food-23", "점심 식사", "jeomsim siksa", "lunch", "noun", "B2", "나는 점심 식사를 갖고 싶습니다.", "I want to have the lunch.", "food"],
  ["ko-vocab-food-24", "저녁 식사", "jeonyeok siksa", "dinner", "noun", "B2", "나는 저녁 식사를 갖고 싶습니다.", "I want to have the dinner.", "food"],
  ["ko-vocab-food-25", "식당", "sikdang", "restaurant", "noun", "B2", "나는 식당을 갖고 싶습니다.", "I want to have the restaurant.", "food"],
  ["ko-vocab-food-26", "메뉴", "menyu", "menu", "noun", "B2", "나는 메뉴를 갖고 싶습니다.", "I want to have the menu.", "food"],
  ["ko-vocab-food-27", "계산서", "gyesanseo", "bill", "noun", "C1", "나는 계산서를 갖고 싶습니다.", "I want to have the bill.", "food"],
  ["ko-vocab-food-28", "맛있다", "masitda", "delicious", "adjective", "C1", "이것은 매우 맛있다.", "This is very delicious.", "food"],
  ["ko-vocab-travel-01", "공항", "gonghang", "airport", "noun", "A1", "나는 공항을 찾고 있습니다.", "I am looking for the airport.", "travel"],
  ["ko-vocab-travel-02", "기차", "gicha", "train", "noun", "A1", "나는 기차를 찾고 있습니다.", "I am looking for the train.", "travel"],
  ["ko-vocab-travel-03", "버스", "beoseu", "bus", "noun", "A1", "나는 버스를 찾고 있습니다.", "I am looking for the bus.", "travel"],
  ["ko-vocab-travel-04", "자동차", "jadongcha", "car", "noun", "A1", "나는 자동차를 찾고 있습니다.", "I am looking for the car.", "travel"],
  ["ko-vocab-travel-05", "표", "pyo", "ticket", "noun", "A1", "나는 표를 찾고 있습니다.", "I am looking for the ticket.", "travel"],
  ["ko-vocab-travel-06", "호텔", "hotel", "hotel", "noun", "A1", "나는 호텔을 찾고 있습니다.", "I am looking for the hotel.", "travel"],
  ["ko-vocab-travel-07", "거리", "geori", "street", "noun", "A1", "나는 거리를 찾고 있습니다.", "I am looking for the street.", "travel"],
  ["ko-vocab-travel-08", "도시", "dosi", "city", "noun", "A1", "나는 도시를 찾고 있습니다.", "I am looking for the city.", "travel"],
  ["ko-vocab-travel-09", "지도", "jido", "map", "noun", "A1", "나는 지도를 찾고 있습니다.", "I am looking for the map.", "travel"],
  ["ko-vocab-travel-10", "여권", "yeogwon", "passport", "noun", "A2", "나는 여권을 찾고 있습니다.", "I am looking for the passport.", "travel"],
  ["ko-vocab-travel-11", "짐", "jim", "luggage", "noun", "A2", "나는 짐을 찾고 있습니다.", "I am looking for the luggage.", "travel"],
  ["ko-vocab-travel-12", "역", "yeok", "station", "noun", "A2", "나는 역을 찾고 있습니다.", "I am looking for the station.", "travel"],
  ["ko-vocab-travel-13", "해변", "haebyeon", "beach", "noun", "A2", "나는 해변을 찾고 있습니다.", "I am looking for the beach.", "travel"],
  ["ko-vocab-travel-14", "다리", "dari", "bridge", "noun", "A2", "나는 다리를 찾고 있습니다.", "I am looking for the bridge.", "travel"],
  ["ko-vocab-travel-15", "시장", "sijang", "market", "noun", "B1", "나는 시장을 찾고 있습니다.", "I am looking for the market.", "travel"],
  ["ko-vocab-travel-16", "박물관", "bangmulgwan", "museum", "noun", "B1", "나는 박물관을 찾고 있습니다.", "I am looking for the museum.", "travel"],
  ["ko-vocab-travel-17", "공원", "gong-won", "park", "noun", "B1", "나는 공원을 찾고 있습니다.", "I am looking for the park.", "travel"],
  ["ko-vocab-travel-18", "택시", "taeksi", "taxi", "noun", "B1", "나는 택시를 찾고 있습니다.", "I am looking for the taxi.", "travel"],
  ["ko-vocab-travel-19", "자전거", "jajeongeo", "bicycle", "noun", "B1", "나는 자전거를 찾고 있습니다.", "I am looking for the bicycle.", "travel"],
  ["ko-vocab-travel-20", "배", "bae", "boat", "noun", "B2", "나는 배를 찾고 있습니다.", "I am looking for the boat.", "travel"],
  ["ko-vocab-travel-21", "여행", "yeohaeng", "journey", "noun", "B2", "나는 여행을 찾고 있습니다.", "I am looking for the journey.", "travel"],
  ["ko-vocab-travel-22", "섬", "seom", "island", "noun", "B2", "나는 섬을 찾고 있습니다.", "I am looking for the island.", "travel"],
  ["ko-vocab-travel-23", "마을", "maeul", "village", "noun", "C1", "나는 마을을 찾고 있습니다.", "I am looking for the village.", "travel"],
  ["ko-vocab-travel-24", "국경", "gukgyeong", "border", "noun", "C1", "나는 국경을 찾고 있습니다.", "I am looking for the border.", "travel"],
  ["ko-vocab-family-01", "어머니", "eomeoni", "mother", "noun", "A1", "나는 어머니를 찾고 있습니다.", "I am looking for the mother.", "family"],
  ["ko-vocab-family-02", "아버지", "abeoji", "father", "noun", "A1", "나는 아버지를 찾고 있습니다.", "I am looking for the father.", "family"],
  ["ko-vocab-family-03", "자매", "jamae", "sister", "noun", "A1", "나는 자매를 찾고 있습니다.", "I am looking for the sister.", "family"],
  ["ko-vocab-family-04", "형제", "hyeongje", "brother", "noun", "A1", "나는 형제를 찾고 있습니다.", "I am looking for the brother.", "family"],
  ["ko-vocab-family-05", "아이", "ai", "child", "noun", "A1", "나는 아이를 찾고 있습니다.", "I am looking for the child.", "family"],
  ["ko-vocab-family-06", "딸", "ttal", "daughter", "noun", "A1", "나는 딸을 찾고 있습니다.", "I am looking for the daughter.", "family"],
  ["ko-vocab-family-07", "아들", "adeul", "son", "noun", "A2", "나는 아들을 찾고 있습니다.", "I am looking for the son.", "family"],
  ["ko-vocab-family-08", "할머니", "halmeoni", "grandmother", "noun", "A2", "나는 할머니를 찾고 있습니다.", "I am looking for the grandmother.", "family"],
  ["ko-vocab-family-09", "할아버지", "harabeoji", "grandfather", "noun", "A2", "나는 할아버지를 찾고 있습니다.", "I am looking for the grandfather.", "family"],
  ["ko-vocab-family-10", "남편", "nampyeon", "husband", "noun", "A2", "나는 남편을 찾고 있습니다.", "I am looking for the husband.", "family"],
  ["ko-vocab-family-11", "아내", "anae", "wife", "noun", "A2", "나는 아내를 찾고 있습니다.", "I am looking for the wife.", "family"],
  ["ko-vocab-family-12", "친구", "chingu", "friend", "noun", "B1", "나는 친구를 찾고 있습니다.", "I am looking for the friend.", "family"],
  ["ko-vocab-family-13", "가족", "gajok", "family", "noun", "B1", "나는 가족을 찾고 있습니다.", "I am looking for the family.", "family"],
  ["ko-vocab-family-14", "아기", "agi", "baby", "noun", "B1", "나는 아기를 찾고 있습니다.", "I am looking for the baby.", "family"],
  ["ko-vocab-family-15", "삼촌", "samchon", "uncle", "noun", "B2", "나는 삼촌을 찾고 있습니다.", "I am looking for the uncle.", "family"],
  ["ko-vocab-family-16", "이모", "imo", "aunt", "noun", "B2", "나는 이모를 찾고 있습니다.", "I am looking for the aunt.", "family"],
  ["ko-vocab-family-17", "사촌", "sachon", "cousin", "noun", "C1", "나는 사촌을 찾고 있습니다.", "I am looking for the cousin.", "family"],
  ["ko-vocab-family-18", "이웃", "iut", "neighbor", "noun", "C1", "나는 이웃을 찾고 있습니다.", "I am looking for the neighbor.", "family"],
  ["ko-vocab-work-01", "일", "il", "job", "noun", "A1", "나는 일을 찾고 있습니다.", "I am looking for the job.", "work"],
  ["ko-vocab-work-02", "사무실", "samasil", "office", "noun", "A1", "나는 사무실을 찾고 있습니다.", "I am looking for the office.", "work"],
  ["ko-vocab-work-03", "선생님", "seonsaengnim", "teacher", "noun", "A1", "나는 선생님을 찾고 있습니다.", "I am looking for the teacher.", "work"],
  ["ko-vocab-work-04", "의사", "uisa", "doctor", "noun", "A1", "나는 의사를 찾고 있습니다.", "I am looking for the doctor.", "work"],
  ["ko-vocab-work-05", "학생", "haksaeng", "student", "noun", "A1", "나는 학생을 찾고 있습니다.", "I am looking for the student.", "work"],
  ["ko-vocab-work-06", "기술자", "gisulja", "engineer", "noun", "A1", "나는 기술자를 찾고 있습니다.", "I am looking for the engineer.", "work"],
  ["ko-vocab-work-07", "회의", "hoeui", "meeting", "noun", "A1", "나는 회의를 찾고 있습니다.", "I am looking for the meeting.", "work"],
  ["ko-vocab-work-08", "컴퓨터", "keompyuteo", "computer", "noun", "A2", "나는 컴퓨터를 찾고 있습니다.", "I am looking for the computer.", "work"],
  ["ko-vocab-work-09", "전화", "jeonhwa", "phone", "noun", "A2", "나는 전화를 찾고 있습니다.", "I am looking for the phone.", "work"],
  ["ko-vocab-work-10", "이메일", "imeil", "email", "noun", "A2", "나는 이메일을 찾고 있습니다.", "I am looking for the email.", "work"],
  ["ko-vocab-work-11", "돈", "don", "money", "noun", "A2", "나는 돈을 찾고 있습니다.", "I am looking for the money.", "work"],
  ["ko-vocab-work-12", "가격", "gagyeok", "price", "noun", "A2", "나는 가격을 찾고 있습니다.", "I am looking for the price.", "work"],
  ["ko-vocab-work-13", "가게", "gage", "shop", "noun", "B1", "나는 가게를 찾고 있습니다.", "I am looking for the shop.", "work"],
  ["ko-vocab-work-14", "은행", "eunhaeng", "bank", "noun", "B1", "나는 은행을 찾고 있습니다.", "I am looking for the bank.", "work"],
  ["ko-vocab-work-15", "학교", "hakgyo", "school", "noun", "B1", "나는 학교를 찾고 있습니다.", "I am looking for the school.", "work"],
  ["ko-vocab-work-16", "대학교", "daehakgyo", "university", "noun", "B1", "나는 대학교를 찾고 있습니다.", "I am looking for the university.", "work"],
  ["ko-vocab-work-17", "책", "chaek", "book", "noun", "B2", "나는 책을 찾고 있습니다.", "I am looking for the book.", "work"],
  ["ko-vocab-work-18", "질문", "jilmun", "question", "noun", "B2", "나는 질문을 찾고 있습니다.", "I am looking for the question.", "work"],
  ["ko-vocab-work-19", "답", "dap", "answer", "noun", "C1", "나는 답을 찾고 있습니다.", "I am looking for the answer.", "work"],
  ["ko-vocab-work-20", "프로젝트", "peurojekteu", "project", "noun", "C1", "나는 프로젝트를 찾고 있습니다.", "I am looking for the project.", "work"],
  ["ko-vocab-time-01", "오늘", "oneul", "today", "noun", "A1", "이것은 오늘이다.", "This is today.", "time"],
  ["ko-vocab-time-02", "내일", "naeil", "tomorrow", "noun", "A1", "이것은 내일이다.", "This is tomorrow.", "time"],
  ["ko-vocab-time-03", "어제", "eoje", "yesterday", "noun", "A1", "이것은 어제이다.", "This is yesterday.", "time"],
  ["ko-vocab-time-04", "날", "nal", "day", "noun", "A1", "이것은 날이다.", "This is the day.", "time"],
  ["ko-vocab-time-05", "주", "ju", "week", "noun", "A1", "이것은 주이다.", "This is the week.", "time"],
  ["ko-vocab-time-06", "달", "dal", "month", "noun", "A1", "이것은 달이다.", "This is the month.", "time"],
  ["ko-vocab-time-07", "해", "hae", "year", "noun", "A2", "이것은 해이다.", "This is the year.", "time"],
  ["ko-vocab-time-08", "아침", "achim", "morning", "noun", "A2", "이것은 아침이다.", "This is the morning.", "time"],
  ["ko-vocab-time-09", "저녁", "jeonyeok", "evening", "noun", "A2", "이것은 저녁이다.", "This is the evening.", "time"],
  ["ko-vocab-time-10", "밤", "bam", "night", "noun", "A2", "이것은 밤이다.", "This is the night.", "time"],
  ["ko-vocab-time-11", "시간", "sigan", "hour", "noun", "A2", "이것은 시간이다.", "This is the hour.", "time"],
  ["ko-vocab-time-12", "분", "bun", "minute", "noun", "B1", "이것은 분이다.", "This is the minute.", "time"],
  ["ko-vocab-time-13", "주말", "jumal", "weekend", "noun", "B1", "이것은 주말이다.", "This is the weekend.", "time"],
  ["ko-vocab-time-14", "계절", "gyejeol", "season", "noun", "B1", "이것은 계절이다.", "This is the season.", "time"],
  ["ko-vocab-time-15", "생일", "saeng-il", "birthday", "noun", "B2", "이것은 생일이다.", "This is the birthday.", "time"],
  ["ko-vocab-time-16", "휴일", "hyuil", "holiday", "noun", "B2", "이것은 휴일이다.", "This is the holiday.", "time"],
  ["ko-vocab-time-17", "달력", "dallyeok", "calendar", "noun", "C1", "이것은 달력이다.", "This is the calendar.", "time"],
  ["ko-vocab-time-18", "미래", "mirae", "future", "noun", "C1", "이것은 미래이다.", "This is the future.", "time"],
  ["ko-vocab-nature-01", "태양", "taeyang", "sun", "noun", "A1", "나는 태양을 찾고 있습니다.", "I am looking for the sun.", "nature"],
  ["ko-vocab-nature-02", "달", "dal", "moon", "noun", "A1", "나는 달을 찾고 있습니다.", "I am looking for the moon.", "nature"],
  ["ko-vocab-nature-03", "별", "byeol", "star", "noun", "A1", "나는 별을 찾고 있습니다.", "I am looking for the star.", "nature"],
  ["ko-vocab-nature-04", "바다", "bada", "sea", "noun", "A1", "나는 바다를 찾고 있습니다.", "I am looking for the sea.", "nature"],
  ["ko-vocab-nature-05", "강", "gang", "river", "noun", "A1", "나는 강을 찾고 있습니다.", "I am looking for the river.", "nature"],
  ["ko-vocab-nature-06", "나무", "namu", "tree", "noun", "A1", "나는 나무를 찾고 있습니다.", "I am looking for the tree.", "nature"],
  ["ko-vocab-nature-07", "꽃", "kkot", "flower", "noun", "A1", "나는 꽃을 찾고 있습니다.", "I am looking for the flower.", "nature"],
  ["ko-vocab-nature-08", "비", "bi", "rain", "noun", "A2", "나는 비를 찾고 있습니다.", "I am looking for the rain.", "nature"],
  ["ko-vocab-nature-09", "눈", "nun", "snow", "noun", "A2", "나는 눈을 찾고 있습니다.", "I am looking for the snow.", "nature"],
  ["ko-vocab-nature-10", "바람", "baram", "wind", "noun", "A2", "나는 바람을 찾고 있습니다.", "I am looking for the wind.", "nature"],
  ["ko-vocab-nature-11", "불", "bul", "fire", "noun", "A2", "나는 불을 찾고 있습니다.", "I am looking for the fire.", "nature"],
  ["ko-vocab-nature-12", "지구", "jigu", "earth", "noun", "A2", "나는 지구를 찾고 있습니다.", "I am looking for the earth.", "nature"],
  ["ko-vocab-nature-13", "하늘", "haneul", "sky", "noun", "B1", "나는 하늘을 찾고 있습니다.", "I am looking for the sky.", "nature"],
  ["ko-vocab-nature-14", "동물", "dongmul", "animal", "noun", "B1", "나는 동물을 찾고 있습니다.", "I am looking for the animal.", "nature"],
  ["ko-vocab-nature-15", "개", "gae", "dog", "noun", "B1", "나는 개를 찾고 있습니다.", "I am looking for the dog.", "nature"],
  ["ko-vocab-nature-16", "고양이", "goyang-i", "cat", "noun", "B1", "나는 고양이를 찾고 있습니다.", "I am looking for the cat.", "nature"],
  ["ko-vocab-nature-17", "새", "sae", "bird", "noun", "B2", "나는 새를 찾고 있습니다.", "I am looking for the bird.", "nature"],
  ["ko-vocab-nature-18", "숲", "sup", "forest", "noun", "B2", "나는 숲을 찾고 있습니다.", "I am looking for the forest.", "nature"],
  ["ko-vocab-nature-19", "정원", "jeong-won", "garden", "noun", "C1", "나는 정원을 찾고 있습니다.", "I am looking for the garden.", "nature"],
  ["ko-vocab-nature-20", "날씨", "nalssi", "weather", "noun", "C1", "나는 날씨를 찾고 있습니다.", "I am looking for the weather.", "nature"],
  ["ko-vocab-body-01", "머리", "meori", "head", "noun", "A1", "나는 머리를 찾고 있습니다.", "I am looking for the head.", "body"],
  ["ko-vocab-body-02", "눈", "nun", "eye", "noun", "A1", "나는 눈을 찾고 있습니다.", "I am looking for the eye.", "body"],
  ["ko-vocab-body-03", "귀", "gwi", "ear", "noun", "A1", "나는 귀를 찾고 있습니다.", "I am looking for the ear.", "body"],
  ["ko-vocab-body-04", "코", "ko", "nose", "noun", "A1", "나는 코를 찾고 있습니다.", "I am looking for the nose.", "body"],
  ["ko-vocab-body-05", "입", "ip", "mouth", "noun", "A1", "나는 입을 찾고 있습니다.", "I am looking for the mouth.", "body"],
  ["ko-vocab-body-06", "손", "son", "hand", "noun", "A1", "나는 손을 찾고 있습니다.", "I am looking for the hand.", "body"],
  ["ko-vocab-body-07", "다리", "dari", "leg", "noun", "A2", "나는 다리를 찾고 있습니다.", "I am looking for the leg.", "body"],
  ["ko-vocab-body-08", "심장", "simjang", "heart", "noun", "A2", "나는 심장을 찾고 있습니다.", "I am looking for the heart.", "body"],
  ["ko-vocab-body-09", "머리카락", "meorikarak", "hair", "noun", "A2", "나는 머리카락을 찾고 있습니다.", "I am looking for the hair.", "body"],
  ["ko-vocab-body-10", "얼굴", "eolgul", "face", "noun", "A2", "나는 얼굴을 찾고 있습니다.", "I am looking for the face.", "body"],
  ["ko-vocab-body-11", "팔", "pal", "arm", "noun", "A2", "나는 팔을 찾고 있습니다.", "I am looking for the arm.", "body"],
  ["ko-vocab-body-12", "등", "deung", "back", "noun", "B1", "나는 등을 찾고 있습니다.", "I am looking for the back.", "body"],
  ["ko-vocab-body-13", "이", "i", "tooth", "noun", "B1", "나는 이를 찾고 있습니다.", "I am looking for the tooth.", "body"],
  ["ko-vocab-body-14", "목", "mok", "neck", "noun", "B1", "나는 목을 찾고 있습니다.", "I am looking for the neck.", "body"],
  ["ko-vocab-body-15", "손가락", "songarak", "finger", "noun", "B2", "나는 손가락을 찾고 있습니다.", "I am looking for the finger.", "body"],
  ["ko-vocab-body-16", "피부", "pibu", "skin", "noun", "B2", "나는 피부를 찾고 있습니다.", "I am looking for the skin.", "body"],
  ["ko-vocab-body-17", "뼈", "ppyeo", "bone", "noun", "C1", "나는 뼈를 찾고 있습니다.", "I am looking for the bone.", "body"],
  ["ko-vocab-body-18", "건강", "geon-gang", "health", "noun", "C1", "나는 건강을 찾고 있습니다.", "I am looking for the health.", "body"],
  ["ko-vocab-emotions-01", "행복", "haengbok", "happiness", "noun", "A1", "내 감정은 행복이다.", "My emotion is happiness.", "emotions"],
  ["ko-vocab-emotions-02", "슬픔", "seulpeum", "sadness", "noun", "A1", "내 감정은 슬픔이다.", "My emotion is sadness.", "emotions"],
  ["ko-vocab-emotions-03", "분노", "bunno", "anger", "noun", "A1", "내 감정은 분노이다.", "My emotion is anger.", "emotions"],
  ["ko-vocab-emotions-04", "피곤", "pigon", "tiredness", "noun", "A1", "내 감정은 피곤이다.", "My emotion is tiredness.", "emotions"],
  ["ko-vocab-emotions-05", "배고픔", "baegopeum", "hunger", "noun", "A1", "내 감정은 배고픔이다.", "My emotion is hunger.", "emotions"],
  ["ko-vocab-emotions-06", "갈증", "galjeung", "thirst", "noun", "A2", "내 감정은 갈증이다.", "My emotion is thirst.", "emotions"],
  ["ko-vocab-emotions-07", "두려움", "duryeoum", "fear", "noun", "A2", "내 감정은 두려움이다.", "My emotion is fear.", "emotions"],
  ["ko-vocab-emotions-08", "사랑", "sarang", "love", "noun", "A2", "내 감정은 사랑이다.", "My emotion is love.", "emotions"],
  ["ko-vocab-emotions-09", "희망", "huimang", "hope", "noun", "B1", "내 감정은 희망이다.", "My emotion is hope.", "emotions"],
  ["ko-vocab-emotions-10", "기쁨", "gippeum", "joy", "noun", "B1", "내 감정은 기쁨이다.", "My emotion is joy.", "emotions"],
  ["ko-vocab-emotions-11", "용기", "yong-gi", "courage", "noun", "B1", "내 감정은 용기이다.", "My emotion is courage.", "emotions"],
  ["ko-vocab-emotions-12", "평온", "pyeong-on", "calm", "noun", "B2", "내 감정은 평온이다.", "My emotion is calm.", "emotions"],
  ["ko-vocab-emotions-13", "자부심", "jabusim", "pride", "noun", "B2", "내 감정은 자부심이다.", "My emotion is pride.", "emotions"],
  ["ko-vocab-emotions-14", "외로움", "oeroum", "loneliness", "noun", "C1", "내 감정은 외로움이다.", "My emotion is loneliness.", "emotions"],
  ["ko-vocab-home-01", "집", "jip", "house", "noun", "A1", "나는 집을 찾고 있습니다.", "I am looking for the house.", "home"],
  ["ko-vocab-home-02", "방", "bang", "room", "noun", "A1", "나는 방을 찾고 있습니다.", "I am looking for the room.", "home"],
  ["ko-vocab-home-03", "부엌", "bueok", "kitchen", "noun", "A1", "나는 부엌을 찾고 있습니다.", "I am looking for the kitchen.", "home"],
  ["ko-vocab-home-04", "화장실", "hwajangsil", "bathroom", "noun", "A1", "나는 화장실을 찾고 있습니다.", "I am looking for the bathroom.", "home"],
  ["ko-vocab-home-05", "침대", "chimdae", "bed", "noun", "A1", "나는 침대를 찾고 있습니다.", "I am looking for the bed.", "home"],
  ["ko-vocab-home-06", "식탁", "siktak", "table", "noun", "A1", "나는 식탁을 찾고 있습니다.", "I am looking for the table.", "home"],
  ["ko-vocab-home-07", "의자", "uija", "chair", "noun", "A1", "나는 의자를 찾고 있습니다.", "I am looking for the chair.", "home"],
  ["ko-vocab-home-08", "문", "mun", "door", "noun", "A1", "나는 문을 찾고 있습니다.", "I am looking for the door.", "home"],
  ["ko-vocab-home-09", "창문", "changmun", "window", "noun", "A1", "나는 창문을 찾고 있습니다.", "I am looking for the window.", "home"],
  ["ko-vocab-home-10", "열쇠", "yeolsoe", "key", "noun", "A2", "나는 열쇠를 찾고 있습니다.", "I am looking for the key.", "home"],
  ["ko-vocab-home-11", "벽", "byeok", "wall", "noun", "A2", "나는 벽을 찾고 있습니다.", "I am looking for the wall.", "home"],
  ["ko-vocab-home-12", "바닥", "badak", "floor", "noun", "A2", "나는 바닥을 찾고 있습니다.", "I am looking for the floor.", "home"],
  ["ko-vocab-home-13", "지붕", "jibung", "roof", "noun", "A2", "나는 지붕을 찾고 있습니다.", "I am looking for the roof.", "home"],
  ["ko-vocab-home-14", "빛", "bit", "light", "noun", "A2", "나는 빛을 찾고 있습니다.", "I am looking for the light.", "home"],
  ["ko-vocab-home-15", "시계", "sigye", "clock", "noun", "B1", "나는 시계를 찾고 있습니다.", "I am looking for the clock.", "home"],
  ["ko-vocab-home-16", "침실", "chimsil", "bedroom", "noun", "B1", "나는 침실을 찾고 있습니다.", "I am looking for the bedroom.", "home"],
  ["ko-vocab-home-17", "옷", "ot", "clothes", "noun", "B1", "나는 옷을 찾고 있습니다.", "I am looking for the clothes.", "home"],
  ["ko-vocab-home-18", "셔츠", "syeocheu", "shirt", "noun", "B1", "나는 셔츠를 찾고 있습니다.", "I am looking for the shirt.", "home"],
  ["ko-vocab-home-19", "신발", "sinbal", "shoes", "noun", "B1", "나는 신발을 찾고 있습니다.", "I am looking for the shoes.", "home"],
  ["ko-vocab-home-20", "모자", "moja", "hat", "noun", "B2", "나는 모자를 찾고 있습니다.", "I am looking for the hat.", "home"],
  ["ko-vocab-home-21", "가방", "gabang", "bag", "noun", "B2", "나는 가방을 찾고 있습니다.", "I am looking for the bag.", "home"],
  ["ko-vocab-home-22", "안경", "an-gyeong", "glasses", "noun", "B2", "나는 안경을 찾고 있습니다.", "I am looking for the glasses.", "home"],
  ["ko-vocab-home-23", "거울", "geoul", "mirror", "noun", "C1", "나는 거울을 찾고 있습니다.", "I am looking for the mirror.", "home"],
  ["ko-vocab-home-24", "비누", "binu", "soap", "noun", "C1", "나는 비누를 찾고 있습니다.", "I am looking for the soap.", "home"],
  ["ko-vocab-verbs-01", "이다", "ida", "be", "verb", "A1", "나는 학생이다.", "I am a student.", "verbs"],
  ["ko-vocab-verbs-02", "가지다", "gajida", "have", "verb", "A1", "나는 가진다.", "I have.", "verbs"],
  ["ko-vocab-verbs-03", "가다", "gada", "go", "verb", "A1", "나는 간다.", "I go.", "verbs"],
  ["ko-vocab-verbs-04", "오다", "oda", "come", "verb", "A1", "나는 온다.", "I come.", "verbs"],
  ["ko-vocab-verbs-05", "먹다", "meokda", "eat", "verb", "A1", "나는 먹는다.", "I eat.", "verbs"],
  ["ko-vocab-verbs-06", "마시다", "masida", "drink", "verb", "A1", "나는 마신다.", "I drink.", "verbs"],
  ["ko-vocab-verbs-07", "말하다", "malhada", "speak", "verb", "A1", "나는 말한다.", "I speak.", "verbs"],
  ["ko-vocab-verbs-08", "듣다", "deutda", "listen", "verb", "A1", "나는 듣는다.", "I listen.", "verbs"],
  ["ko-vocab-verbs-09", "읽다", "ikda", "read", "verb", "A1", "나는 읽는다.", "I read.", "verbs"],
  ["ko-vocab-verbs-10", "쓰다", "sseuda", "write", "verb", "A1", "나는 쓴다.", "I write.", "verbs"],
  ["ko-vocab-verbs-11", "배우다", "baeuda", "learn", "verb", "A1", "나는 배운다.", "I learn.", "verbs"],
  ["ko-vocab-verbs-12", "가르치다", "gareuchida", "teach", "verb", "A1", "나는 가르친다.", "I teach.", "verbs"],
  ["ko-vocab-verbs-13", "일하다", "ilhada", "work", "verb", "A1", "나는 일한다.", "I work.", "verbs"],
  ["ko-vocab-verbs-14", "살다", "salda", "live", "verb", "A2", "나는 산다.", "I live.", "verbs"],
  ["ko-vocab-verbs-15", "원하다", "wonhada", "want", "verb", "A2", "나는 원한다.", "I want.", "verbs"],
  ["ko-vocab-verbs-16", "필요하다", "piryohada", "need", "verb", "A2", "나는 필요하다.", "I need.", "verbs"],
  ["ko-vocab-verbs-17", "사다", "sada", "buy", "verb", "A2", "나는 산다.", "I buy.", "verbs"],
  ["ko-vocab-verbs-18", "팔다", "palda", "sell", "verb", "A2", "나는 판다.", "I sell.", "verbs"],
  ["ko-vocab-verbs-19", "열다", "yeolda", "open", "verb", "A2", "나는 연다.", "I open.", "verbs"],
  ["ko-vocab-verbs-20", "닫다", "datda", "close", "verb", "A2", "나는 닫는다.", "I close.", "verbs"],
  ["ko-vocab-verbs-21", "걷다", "geotda", "walk", "verb", "A2", "나는 걷는다.", "I walk.", "verbs"],
  ["ko-vocab-verbs-22", "뛰다", "ttwida", "run", "verb", "B1", "나는 뛴다.", "I run.", "verbs"],
  ["ko-vocab-verbs-23", "자다", "jada", "sleep", "verb", "B1", "나는 잔다.", "I sleep.", "verbs"],
  ["ko-vocab-verbs-24", "일어나다", "ireonada", "wake up", "verb", "B1", "나는 일어난다.", "I wake up.", "verbs"],
  ["ko-vocab-verbs-25", "보다", "boda", "see", "verb", "B1", "나는 본다.", "I see.", "verbs"],
  ["ko-vocab-verbs-26", "듣다", "deutda", "hear", "verb", "B1", "나는 듣는다.", "I hear.", "verbs"],
  ["ko-vocab-verbs-27", "알다", "alda", "know", "verb", "B1", "나는 안다.", "I know.", "verbs"],
  ["ko-vocab-verbs-28", "생각하다", "saenggakhada", "think", "verb", "B1", "나는 생각한다.", "I think.", "verbs"],
  ["ko-vocab-verbs-29", "돕다", "dopda", "help", "verb", "B2", "나는 돕는다.", "I help.", "verbs"],
  ["ko-vocab-verbs-30", "묻다", "mutda", "ask", "verb", "B2", "나는 묻는다.", "I ask.", "verbs"],
  ["ko-vocab-verbs-31", "주다", "juda", "give", "verb", "B2", "나는 준다.", "I give.", "verbs"],
  ["ko-vocab-verbs-32", "잡다", "japda", "take", "verb", "B2", "나는 잡는다.", "I take.", "verbs"],
  ["ko-vocab-verbs-33", "만들다", "mandeulda", "make", "verb", "B2", "나는 만든다.", "I make.", "verbs"],
  ["ko-vocab-verbs-34", "놀다", "nolda", "play", "verb", "C1", "나는 논다.", "I play.", "verbs"],
  ["ko-vocab-verbs-35", "여행하다", "yeohaenghada", "travel", "verb", "C1", "나는 여행한다.", "I travel.", "verbs"],
  ["ko-vocab-verbs-36", "기억하다", "gieokhada", "remember", "verb", "C1", "나는 기억한다.", "I remember.", "verbs"],
  ["ko-vocab-adjectives-01", "크다", "keuda", "big", "adjective", "A1", "이것은 매우 크다.", "This is very big.", "adjectives"],
  ["ko-vocab-adjectives-02", "작다", "jakda", "small", "adjective", "A1", "이것은 매우 작다.", "This is very small.", "adjectives"],
  ["ko-vocab-adjectives-03", "새롭다", "saeropda", "new", "adjective", "A1", "이것은 매우 새롭다.", "This is very new.", "adjectives"],
  ["ko-vocab-adjectives-04", "오래되다", "oraedoeda", "old", "adjective", "A1", "이것은 매우 오래되다.", "This is very old.", "adjectives"],
  ["ko-vocab-adjectives-05", "좋다", "jota", "good", "adjective", "A1", "이것은 매우 좋다.", "This is very good.", "adjectives"],
  ["ko-vocab-adjectives-06", "나쁘다", "nappeuda", "bad", "adjective", "A1", "이것은 매우 나쁘다.", "This is very bad.", "adjectives"],
  ["ko-vocab-adjectives-07", "아름답다", "areumdapda", "beautiful", "adjective", "A1", "이것은 매우 아름답다.", "This is very beautiful.", "adjectives"],
  ["ko-vocab-adjectives-08", "빠르다", "ppareuda", "fast", "adjective", "A1", "이것은 매우 빠르다.", "This is very fast.", "adjectives"],
  ["ko-vocab-adjectives-09", "느리다", "neurida", "slow", "adjective", "A1", "이것은 매우 느리다.", "This is very slow.", "adjectives"],
  ["ko-vocab-adjectives-10", "쉽다", "swipda", "easy", "adjective", "A2", "이것은 매우 쉽다.", "This is very easy.", "adjectives"],
  ["ko-vocab-adjectives-11", "어렵다", "eoryeopda", "difficult", "adjective", "A2", "이것은 매우 어렵다.", "This is very difficult.", "adjectives"],
  ["ko-vocab-adjectives-12", "중요하다", "jung-yohada", "important", "adjective", "A2", "이것은 매우 중요하다.", "This is very important.", "adjectives"],
  ["ko-vocab-adjectives-13", "뜨겁다", "tteugeopda", "hot", "adjective", "A2", "이것은 매우 뜨겁다.", "This is very hot.", "adjectives"],
  ["ko-vocab-adjectives-14", "차갑다", "chagapda", "cold", "adjective", "A2", "이것은 매우 차갑다.", "This is very cold.", "adjectives"],
  ["ko-vocab-adjectives-15", "따뜻하다", "ttatteuthada", "warm", "adjective", "B1", "이것은 매우 따뜻하다.", "This is very warm.", "adjectives"],
  ["ko-vocab-adjectives-16", "젊다", "jeomda", "young", "adjective", "B1", "이것은 매우 젊다.", "This is very young.", "adjectives"],
  ["ko-vocab-adjectives-17", "강하다", "ganghada", "strong", "adjective", "B1", "이것은 매우 강하다.", "This is very strong.", "adjectives"],
  ["ko-vocab-adjectives-18", "약하다", "yakhada", "weak", "adjective", "B1", "이것은 매우 약하다.", "This is very weak.", "adjectives"],
  ["ko-vocab-adjectives-19", "부유하다", "buyuhada", "rich", "adjective", "B1", "이것은 매우 부유하다.", "This is very rich.", "adjectives"],
  ["ko-vocab-adjectives-20", "가난하다", "gananhada", "poor", "adjective", "B2", "이것은 매우 가난하다.", "This is very poor.", "adjectives"],
  ["ko-vocab-adjectives-21", "깨끗하다", "kkaekkeuthada", "clean", "adjective", "B2", "이것은 매우 깨끗하다.", "This is very clean.", "adjectives"],
  ["ko-vocab-adjectives-22", "더럽다", "deoreopda", "dirty", "adjective", "B2", "이것은 매우 더럽다.", "This is very dirty.", "adjectives"],
  ["ko-vocab-adjectives-23", "가깝다", "gakkapda", "near", "adjective", "C1", "이것은 매우 가깝다.", "This is very near.", "adjectives"],
  ["ko-vocab-adjectives-24", "멀다", "meolda", "far", "adjective", "C1", "이것은 매우 멀다.", "This is very far.", "adjectives"],
  ["ko-vocab-work-21", "설명 책임", "seolmyeong chaegim", "accountability", "noun", "C2", "설명 책임은 사회의 신뢰를 강화합니다.", "Accountability strengthens public trust.", "work"],
  ["ko-vocab-work-22", "합의 도출", "habui dochul", "reaching a consensus", "noun", "C2", "수개월의 협상 끝에 합의 도출에 이르렀습니다.", "After months of negotiation, they reached a consensus.", "work"],
  ["ko-vocab-work-23", "비밀 유지 의무", "bimil yuji uimu", "duty of confidentiality", "noun", "C2", "그녀는 비밀 유지 의무를 엄격히 지켰습니다.", "She strictly observed her duty of confidentiality.", "work"],
  ["ko-vocab-work-24", "엄수 기한", "eomsu gihan", "strict deadline", "noun", "C2", "엄수 기한은 금요일입니다.", "The strict deadline is Friday.", "work"],
  ["ko-vocab-verbs-37", "당연하게 여기다", "dangyeonhage yeogida", "to take for granted", "verb", "C2", "그의 지원을 당연하게 여겨서는 안 됩니다.", "Do not take his support for granted.", "verbs"],
  ["ko-vocab-verbs-38", "말을 흐리다", "mareul heurida", "to hedge one's words; to be evasive", "verb", "C2", "그는 대답이 궁해 말을 흐렸습니다.", "Stuck for an answer, he hedged his words.", "verbs"],
  ["ko-vocab-verbs-39", "없이 해내다", "eopsi haenaeda", "to manage without", "verb", "C2", "그 절차 없이도 해낼 수 있습니다.", "We can manage without that procedure.", "verbs"],
  ["ko-vocab-verbs-40", "준수하다", "junsuhada", "to comply with; to abide by", "verb", "C2", "합의 사항을 준수해야 합니다.", "We must abide by what was agreed.", "verbs"],
  ["ko-vocab-adjectives-25", "피할 수 없는", "pihal su eomneun", "unavoidable; inescapable", "adjective", "C2", "그것은 피할 수 없는 책임입니다.", "That is an unavoidable responsibility.", "adjectives"],
  ["ko-vocab-adjectives-26", "상세한", "sangsehan", "detailed", "adjective", "C2", "그녀는 상세한 보고서를 제출했습니다.", "She submitted a detailed report.", "adjectives"],
  ["ko-vocab-adjectives-27", "터무니없는", "teomunieomneun", "absurd; excessive", "adjective", "C2", "그 비용은 터무니없는 수준이었습니다.", "The cost was excessive.", "adjectives"],
  ["ko-vocab-adjectives-28", "가슴 따뜻한", "gaseum ttatteuthan", "heartwarming", "adjective", "C2", "그는 가슴 따뜻한 어린 시절의 추억을 간직하고 있습니다.", "He treasures a heartwarming memory of his childhood.", "adjectives"],
  ["ko-vocab-emotions-15", "향수", "hyangsu", "nostalgia; longing for home", "noun", "C2", "그녀는 고향에 대한 향수를 느낍니다.", "She feels a longing for her homeland.", "emotions"],
  ["ko-vocab-emotions-16", "고요함", "goyoham", "stillness; peace of mind", "noun", "C2", "그는 소음에서 벗어나 고요함을 찾았습니다.", "He sought tranquility away from the noise.", "emotions"],
  ["ko-vocab-emotions-17", "위화감", "wihwagam", "sense of unease; incongruity", "noun", "C2", "그 소식에 강한 위화감을 느꼈습니다.", "The news gave her a strong sense of unease.", "emotions"],
  ["ko-vocab-emotions-18", "환희", "hwanhui", "jubilation; elation", "noun", "C2", "그 소식은 환희 속에 맞이해졌습니다.", "The news was received with jubilation.", "emotions"],
];
const vocab: Vocab[] = vocabRows.map(([id, word, roman, meaning, pos, level, example, exampleEn, category]) => ({
  id, word, ...(roman ? { roman } : {}), meaning, pos, level, example, exampleEn, category,
}));

// [id, text, roman, meaning, situation, level]
type PhraseRow = [string, string, string, string, string, string];
const phraseRows: PhraseRow[] = [
  ["ko-phrase-01", "안녕하세요! 어떻게 지내세요?", "Annyeonghaseyo! Eotteoke jinaeseyo?", "Hello, how are you?", "greeting", "A1"],
  ["ko-phrase-02", "잘 지내요, 감사합니다.", "Jal jinaeyo, gamsahamnida.", "I am fine, thank you.", "greeting", "A1"],
  ["ko-phrase-03", "이름이 뭐예요?", "Ireumi mwoyeyo?", "What is your name?", "introductions", "A1"],
  ["ko-phrase-04", "제 이름은 아나예요.", "Je ireumeun Anayeyo.", "My name is Ana.", "introductions", "A1"],
  ["ko-phrase-05", "어디에서 오셨어요?", "Eodieseo osyeosseoyo?", "Where are you from?", "introductions", "A1"],
  ["ko-phrase-06", "캐나다에서 왔어요.", "Kaenadaeseo wasseoyo.", "I am from Canada.", "introductions", "A1"],
  ["ko-phrase-07", "영어를 하세요?", "Yeong-eoreul haseyo?", "Do you speak English?", "language", "A1"],
  ["ko-phrase-08", "조금 해요.", "Jogeum haeyo.", "I speak a little.", "language", "A1"],
  ["ko-phrase-09", "이해하지 못해요.", "Ihaehaji mothaeyo.", "I do not understand.", "language", "A1"],
  ["ko-phrase-10", "다시 말씀해 주세요.", "Dasi malsseumhae juseyo.", "Can you repeat that, please?", "language", "A2"],
  ["ko-phrase-11", "이것은 얼마예요?", "Igeoseun eolmayeyo?", "How much does this cost?", "shopping", "A1"],
  ["ko-phrase-12", "너무 비싸요.", "Neomu bissayo.", "That is too expensive.", "shopping", "A2"],
  ["ko-phrase-13", "커피 한 잔 주세요.", "Keopi han jan juseyo.", "I would like a coffee, please.", "cafe", "A1"],
  ["ko-phrase-14", "계산서 주세요.", "Gyesanseo juseyo.", "The bill, please.", "restaurant", "A1"],
  ["ko-phrase-15", "화장실이 어디예요?", "Hwajangsiri eodiyeyo?", "Where is the bathroom?", "directions", "A1"],
  ["ko-phrase-16", "기차역이 어디예요?", "Gichayeogi eodiyeyo?", "Where is the train station?", "directions", "A1"],
  ["ko-phrase-17", "모퉁이에서 왼쪽으로 도세요.", "Motung-ieseo oenjjogeuro doseyo.", "Turn left at the corner.", "directions", "A2"],
  ["ko-phrase-18", "똑바로 가세요.", "Ttokbaro gaseyo.", "Go straight ahead.", "directions", "A2"],
  ["ko-phrase-19", "도움이 필요해요.", "Doumi piryohaeyo.", "I need help.", "emergency", "A1"],
  ["ko-phrase-20", "의사를 불러 주세요.", "Uisareul bulleo juseyo.", "Call a doctor, please.", "emergency", "A2"],
  ["ko-phrase-21", "예약이 있어요.", "Yeyagi isseoyo.", "I have a reservation.", "hotel", "A2"],
  ["ko-phrase-22", "아침 식사는 몇 시예요?", "Achim siksaneun myeot siyeyo?", "What time is breakfast?", "hotel", "A2"],
  ["ko-phrase-23", "시내 중심까지 표 한 장 주세요.", "Sinae jungsimkkaji pyo han jang juseyo.", "A ticket to the city center, please.", "transport", "A2"],
  ["ko-phrase-24", "버스는 언제 출발해요?", "Beoseuneun eonje chulbalhaeyo?", "When does the bus leave?", "transport", "A2"],
  ["ko-phrase-25", "길을 잃었어요.", "Gireul ireosseoyo.", "I am lost.", "travel", "A2"],
  ["ko-phrase-26", "지도에서 보여 주세요.", "Jidoeseo boyeo juseyo.", "Can you show me on the map?", "travel", "A2"],
  ["ko-phrase-27", "지금 몇 시예요?", "Jigeum myeot siyeyo?", "What time is it?", "time", "A1"],
  ["ko-phrase-28", "내일 봐요.", "Naeil bwayo.", "See you tomorrow.", "farewell", "A1"],
  ["ko-phrase-29", "생일 축하해요!", "Saeng-il chukahaeyo!", "Happy birthday!", "celebration", "A1"],
  ["ko-phrase-30", "축하합니다!", "Chukahamnida!", "Congratulations!", "celebration", "A2"],
  ["ko-phrase-31", "늦어서 죄송합니다.", "Neujeoseo joesonghamnida.", "I am sorry I am late.", "apology", "A2"],
  ["ko-phrase-32", "문제없어요.", "Munjeeopseoyo.", "No problem at all.", "apology", "A1"],
  ["ko-phrase-33", "동의해요.", "Dong-uihaeyo.", "I agree with you.", "opinion", "B1"],
  ["ko-phrase-34", "제 생각에는 경우에 따라 달라요.", "Je saenggageneun gyeong-ue ttara dallayo.", "In my opinion, it depends.", "opinion", "B1"],
  ["ko-phrase-35", "다음 주에 만날 수 있을까요?", "Daeum jue mannal su isseulkkayo?", "Could we meet next week?", "work", "B1"],
  ["ko-phrase-36", "이메일을 보낼게요.", "Imeireul bonaelgeyo.", "I will send you an email.", "work", "B1"],
  ["ko-phrase-37", "2년 동안 공부하고 있어요.", "Inyeon dong-an gongbuhago isseoyo.", "I have been learning for two years.", "language", "B1"],
  ["ko-phrase-38", "연습이 실력을 만듭니다.", "Yeonseubi sillyeogeul mandeumnida.", "Practice makes progress.", "motivation", "B1"],
  ["ko-phrase-39", "비가 억수같이 와요.", "Biga eoksugachi wayo.", "It is raining cats and dogs.", "weather", "B2"],
  ["ko-phrase-40", "늦더라도 안 하는 것보다 나아요.", "Neutdeorado an haneun geotboda naayo.", "Better late than never.", "wisdom", "B2"],
  ["ko-phrase-41", "행동이 말보다 큽니다.", "Haengdong-i malboda keumnida.", "Actions speak louder than words.", "wisdom", "C1"],
  ["ko-phrase-42", "아는 것이 힘입니다.", "Aneun geosi himimnida.", "Knowledge is power.", "wisdom", "C1"],
  ["ko-phrase-43", "결국 사실이 모든 것을 말해 줍니다.", "Gyeolguk sasiri modeun geoseul malhae jumnida.", "At the end of the day, the facts speak for themselves.", "wisdom", "C2"],
  ["ko-phrase-44", "과장하지 말고 전체적인 균형을 잃지 맙시다.", "Gwajanghaji malgo jeonchejeogin gyunhyeongeul ilchi mapsida.", "Let us not exaggerate and lose our overall sense of balance.", "opinion", "C2"],
];
const phrases: Phrase[] = phraseRows.map(([id, text, roman, meaning, situation, level]) => ({
  id, text, ...(roman ? { roman } : {}), meaning, situation, level,
}));

export const ko: LanguagePack = {
  code: "ko",
  name: "Korean",
  nativeName: "한국어",
  flagLabel: "South Korea",
  family: "Koreanic",
  speakers: "About 82 million speakers worldwide",
  script: "Hangul",
  greeting: "안녕하세요! 어떻게 지내세요?",
  vocab,
  phrases,
  grammar: [
 {
  "id": "ko-grammar-01",
  "title": "Particles eun/neun and i/ga",
  "level": "A1",
  "rule": "Eun/neun mark topic/contrast; i/ga mark subject/new info.",
  "why": "Particle choice depends on final consonant and discourse role.",
  "examples": [
   {
    "text": "저는 학생입니다.",
    "meaning": "I am a student."
   },
   {
    "text": "고양이가 있어요.",
    "meaning": "There is a cat."
   },
   {
    "text": "오늘은 춥습니다.",
    "meaning": "Today is cold."
   }
  ],
  "mistakes": [
   "Using ga after every subject.",
   "Wrong allomorph after batchim."
  ],
  "culture": "Dropping known subjects is natural.",
  "practice": [
   {
    "prompt": "저___ 선생님입니다.",
    "answer": "는",
    "choices": [
     "는",
     "가의",
     "를의"
    ]
   },
   {
    "prompt": "개___ 있어요.",
    "answer": "가",
    "choices": [
     "가",
     "는의",
     "를의"
    ]
   },
   {
    "prompt": "오늘___ 비가 와요.",
    "answer": "은",
    "choices": [
     "은",
     "가의",
     "를의"
    ]
   }
  ]
 },
 {
  "id": "ko-grammar-02",
  "title": "Polite endings -yo and -mnida",
  "level": "A1",
  "rule": "-yo is polite casual; -mnida is formal polite.",
  "why": "Speech levels encode respect and setting.",
  "examples": [
   {
    "text": "한국어를 공부해요.",
    "meaning": "I study Korean."
   },
   {
    "text": "저는 학생입니다.",
    "meaning": "I am a student."
   },
   {
    "text": "내일 가요.",
    "meaning": "I go tomorrow."
   }
  ],
  "mistakes": [
   "Mixing casual banmal with strangers.",
   "Using formal endings with close friends."
  ],
  "culture": "Age and status shape speech level choices.",
  "practice": [
   {
    "prompt": "저는 밥을 먹어___ .",
    "answer": "요",
    "choices": [
     "요",
     "다의",
     "자의"
    ]
   },
   {
    "prompt": "저는 의사입___다.",
    "answer": "니",
    "choices": [
     "니",
     "요의",
     "세의"
    ]
   },
   {
    "prompt": "내일 만나___ .",
    "answer": "요",
    "choices": [
     "요",
     "다의",
     "자의"
    ]
   }
  ]
 },
 {
  "id": "ko-grammar-03",
  "title": "Object particle eul/reul",
  "level": "A1",
  "rule": "Eul after consonants, reul after vowels marks objects.",
  "why": "It clarifies roles despite flexible order.",
  "examples": [
   {
    "text": "책을 읽어요.",
    "meaning": "I read a book."
   },
   {
    "text": "커피를 마셔요.",
    "meaning": "I drink coffee."
   },
   {
    "text": "음악을 들어요.",
    "meaning": "I listen to music."
   }
  ],
  "mistakes": [
   "Wrong allomorph.",
   "Dropping particle in formal writing."
  ],
  "culture": "Casual speech often drops particles.",
  "practice": [
   {
    "prompt": "밥___ 먹어요.",
    "answer": "을",
    "choices": [
     "을",
     "를의",
     "가의"
    ]
   },
   {
    "prompt": "물___ 마셔요.",
    "answer": "을",
    "choices": [
     "을",
     "를의",
     "가의"
    ]
   },
   {
    "prompt": "사과___ 사요.",
    "answer": "를",
    "choices": [
     "를",
     "을의",
     "가의"
    ]
   }
  ]
 },
 {
  "id": "ko-grammar-04",
  "title": "Past tense -eosseoyo",
  "level": "A2",
  "rule": "Past polite ends -eosseoyo/asseoyo by vowel harmony.",
  "why": "Vowel harmony governs many endings.",
  "examples": [
   {
    "text": "어제 영화를 봤어요.",
    "meaning": "I watched a film yesterday."
   },
   {
    "text": "밥을 먹었어요.",
    "meaning": "I ate a meal."
   },
   {
    "text": "학교에 갔어요.",
    "meaning": "I went to school."
   }
  ],
  "mistakes": [
   "Using present with yesterday.",
   "Wrong harmony vowel."
  ],
  "culture": "Weekend stories open Monday small talk.",
  "practice": [
   {
    "prompt": "어제 책을 읽___어요.",
    "answer": "었",
    "choices": [
     "었",
     "았의",
     "겠의"
    ]
   },
   {
    "prompt": "밥을 먹___어요.",
    "answer": "었",
    "choices": [
     "었",
     "았의",
     "겠의"
    ]
   },
   {
    "prompt": "집에 가___어요.",
    "answer": "ㅆ",
    "choices": [
     "ㅆ",
     "았의",
     "었의"
    ]
   }
  ]
 },
 {
  "id": "ko-grammar-05",
  "title": "Connective -go and -aseo",
  "level": "A2",
  "rule": "-go lists sequence; -aseo/eoseo gives reason or sequence.",
  "why": "Connectors chain clauses without conjunctions.",
  "examples": [
   {
    "text": "밥을 먹고 학교에 가요.",
    "meaning": "I eat and go to school."
   },
   {
    "text": "피곤해서 쉬어요.",
    "meaning": "I am tired, so I rest."
   },
   {
    "text": "만나서 반가워요.",
    "meaning": "Nice to meet you."
   }
  ],
  "mistakes": [
   "Using -go for cause.",
   "Wrong harmony in -aseo."
  ],
  "culture": "Greetings embed connective grammar.",
  "practice": [
   {
    "prompt": "먹___ 가요.",
    "answer": "고",
    "choices": [
     "고",
     "서",
     "면의"
    ]
   },
   {
    "prompt": "피곤해___ 쉬어요.",
    "answer": "서",
    "choices": [
     "서",
     "고의",
     "면의"
    ]
   },
   {
    "prompt": "만나___ 반가워요.",
    "answer": "서",
    "choices": [
     "서",
     "고의",
     "면의"
    ]
   }
  ]
 },
 {
  "id": "ko-grammar-06",
  "title": "Honorific -(eu)si-",
  "level": "A2",
  "rule": "Honorific infix elevates subject: gaseyo, jumuseyo.",
  "why": "Respect is built into verbs.",
  "examples": [
   {
    "text": "선생님이 오세요.",
    "meaning": "The teacher comes."
   },
   {
    "text": "할머니가 주무세요.",
    "meaning": "Grandmother sleeps."
   },
   {
    "text": "어디 가세요?",
    "meaning": "Where are you going?"
   }
  ],
  "mistakes": [
   "Using honorifics for oneself.",
   "Forgetting special honorific words like jumusida."
  ],
  "culture": "Bowing accompanies honorific speech.",
  "practice": [
   {
    "prompt": "선생님이 오___요.",
    "answer": "세",
    "choices": [
     "세",
     "가의",
     "자의"
    ]
   },
   {
    "prompt": "할아버지가 주무___요.",
    "answer": "세",
    "choices": [
     "세",
     "가의",
     "자의"
    ]
   },
   {
    "prompt": "어머니가 읽으___요.",
    "answer": "세",
    "choices": [
     "세",
     "가의",
     "자의"
    ]
   }
  ]
 },
 {
  "id": "ko-grammar-07",
  "title": "Potential -(eu)l su itda",
  "level": "B1",
  "rule": "Can do: hal su isseoyo; cannot: hal su eopseoyo.",
  "why": "Ability and possibility share this pattern.",
  "examples": [
   {
    "text": "한국어를 할 수 있어요.",
    "meaning": "I can speak Korean."
   },
   {
    "text": "내일 올 수 있어요?",
    "meaning": "Can you come tomorrow?"
   },
   {
    "text": "수영할 수 없어요.",
    "meaning": "I cannot swim."
   }
  ],
  "mistakes": [
   "Wrong spacing in formal writing.",
   "Confusing with permission -ado doeda."
  ],
  "culture": "Modesty about ability is polite.",
  "practice": [
   {
    "prompt": "저는 운전할 수 ___요.",
    "answer": "있어",
    "choices": [
     "있어",
     "없어의",
     "해의"
    ]
   },
   {
    "prompt": "내일 만날 수 ___요?",
    "answer": "있어",
    "choices": [
     "있어",
     "없어의",
     "해의"
    ]
   },
   {
    "prompt": "여기서 담배를 피울 수 ___요.",
    "answer": "없어",
    "choices": [
     "없어",
     "있어의",
     "해의"
    ]
   }
  ]
 },
 {
  "id": "ko-grammar-08",
  "title": "Conditional -(eu)myeon",
  "level": "B1",
  "rule": "If/when: sigani isseumyeon gayo.",
  "why": "One ending covers if and when by context.",
  "examples": [
   {
    "text": "시간이 있으면 가요.",
    "meaning": "If I have time, I go."
   },
   {
    "text": "비가 오면 집에 있어요.",
    "meaning": "If it rains, I stay home."
   },
   {
    "text": "싸면 사겠어요.",
    "meaning": "If it is cheap, I will buy it."
   }
  ],
  "mistakes": [
   "Using myeon for past facts.",
   "Wrong allomorph after batchim."
  ],
  "culture": "Weather conditionals fill daily plans.",
  "practice": [
   {
    "prompt": "시간이 있으___ 가요.",
    "answer": "면",
    "choices": [
     "면",
     "고의",
     "서의"
    ]
   },
   {
    "prompt": "비가 오___ 집에 있어요.",
    "answer": "면",
    "choices": [
     "면",
     "고의",
     "서의"
    ]
   },
   {
    "prompt": "돈이 많으___ 여행해요.",
    "answer": "면",
    "choices": [
     "면",
     "고의",
     "서의"
    ]
   }
  ]
 },
 {
  "id": "ko-grammar-09",
  "title": "Quoting -go hada",
  "level": "B1",
  "rule": "Indirect quotes: gandago haesseoyo, said he goes.",
  "why": "Reported speech is compact and common.",
  "examples": [
   {
    "text": "그는 간다고 했어요.",
    "meaning": "He said he would go."
   },
   {
    "text": "맛있다고 했어요.",
    "meaning": "She said it was delicious."
   },
   {
    "text": "내일 만나자고 했어요.",
    "meaning": "He suggested meeting tomorrow."
   }
  ],
  "mistakes": [
   "Using direct quote particles in reports.",
   "Wrong ending by sentence type."
  ],
  "culture": "News and gossip rely on quoting forms.",
  "practice": [
   {
    "prompt": "그는 온다___ 했어요.",
    "answer": "고",
    "choices": [
     "고",
     "서의",
     "면의"
    ]
   },
   {
    "prompt": "그녀는 바쁘다___ 했어요.",
    "answer": "고",
    "choices": [
     "고",
     "서의",
     "면의"
    ]
   },
   {
    "prompt": "같이 가자___ 했어요.",
    "answer": "고",
    "choices": [
     "고",
     "서의",
     "면의"
    ]
   }
  ]
 },
 {
  "id": "ko-grammar-10",
  "title": "Passive and causative",
  "level": "B2",
  "rule": "Passive -i/hi/ri/gi and causative suffixes reshape agency.",
  "why": "Social nuance rides on voice.",
  "examples": [
   {
    "text": "문이 열렸어요.",
    "meaning": "The door was opened."
   },
   {
    "text": "엄마가 아이에게 밥을 먹여요.",
    "meaning": "Mother feeds her child."
   },
   {
    "text": "소리가 들려요.",
    "meaning": "A sound is heard."
   }
  ],
  "mistakes": [
   "Confusing passive with potential.",
   "Irregular verb suffix choices."
  ],
  "culture": "Indirect softening often uses passive forms.",
  "practice": [
   {
    "prompt": "문이 열___어요.",
    "answer": "렸",
    "choices": [
     "렸",
     "였의",
     "겠의"
    ]
   },
   {
    "prompt": "음악이 들___요.",
    "answer": "려",
    "choices": [
     "려",
     "여의",
     "게의"
    ]
   },
   {
    "prompt": "책이 읽___요.",
    "answer": "혀",
    "choices": [
     "혀",
     "여의",
     "게의"
    ]
   }
  ]
 },
 {
  "id": "ko-grammar-11",
  "title": "Nominalizer -gi and -(eu)m",
  "level": "B2",
  "rule": "-gi nominalizes activities: ilgi joayo, good to read.",
  "why": "Abstract nouns form productively.",
  "examples": [
   {
    "text": "읽기 좋아요.",
    "meaning": "It is good to read."
   },
   {
    "text": "운동하기 시작했어요.",
    "meaning": "I started exercising."
   },
   {
    "text": "그의 웃음은 따뜻해요.",
    "meaning": "His laughter is warm."
   }
  ],
  "mistakes": [
   "Using -gi where -neun geot fits.",
   "Confusing with future adnominal."
  ],
  "culture": "Slogans love nominalized verbs.",
  "practice": [
   {
    "prompt": "수영하___ 좋아요.",
    "answer": "기",
    "choices": [
     "기",
     "음의",
     "것의"
    ]
   },
   {
    "prompt": "공부하___ 시작했어요.",
    "answer": "기",
    "choices": [
     "기",
     "음의",
     "것의"
    ]
   },
   {
    "prompt": "그녀의 웃___이 예뻐요.",
    "answer": "음",
    "choices": [
     "음",
     "기의",
     "것의"
    ]
   }
  ]
 },
 {
  "id": "ko-grammar-12",
  "title": "Adnominal endings",
  "level": "C1",
  "rule": "-(eu)n past, -neun present, -(eu)l future modify nouns.",
  "why": "Relative clauses precede nouns without pronouns.",
  "examples": [
   {
    "text": "어제 본 영화",
    "meaning": "the film I saw yesterday"
   },
   {
    "text": "지금 읽는 책",
    "meaning": "the book I am reading now"
   },
   {
    "text": "내일 만날 사람",
    "meaning": "the person I will meet tomorrow"
   }
  ],
  "mistakes": [
   "Using present ending for past events.",
   "Wrong ending for adjectives."
  ],
  "culture": "Written Korean stacks adnominal clauses elegantly.",
  "practice": [
   {
    "prompt": "어제 보___ 영화",
    "answer": "ㄴ",
    "choices": [
     "ㄴ",
     "는의",
     "ㄹ의"
    ]
   },
   {
    "prompt": "지금 읽___ 책",
    "answer": "는",
    "choices": [
     "는",
     "ㄴ의",
     "ㄹ의"
    ]
   },
   {
    "prompt": "내일 만나___ 사람",
    "answer": "ㄹ",
    "choices": [
     "ㄹ",
     "는의",
     "ㄴ의"
    ]
   }
  ]
 }
],
  dialogues: [
 {
  "id": "ko-dialogue-01",
  "title": "At the Cafe",
  "scenario": "Ordering drinks",
  "level": "A1",
  "lines": [
   {
    "speaker": "지민",
    "text": "안녕하세요! 무엇을 드릴까요?",
    "meaning": "Hello! What would you like?"
   },
   {
    "speaker": "준호",
    "text": "우유 넣은 커피 주세요.",
    "meaning": "A coffee with milk, please."
   },
   {
    "speaker": "지민",
    "text": "다른 것은요?",
    "meaning": "Anything else?"
   },
   {
    "speaker": "준호",
    "text": "케이크 한 조각도 주세요.",
    "meaning": "A piece of cake too, please."
   },
   {
    "speaker": "지민",
    "text": "여기 있습니다. 맛있게 드세요!",
    "meaning": "Here you are. Enjoy!"
   },
   {
    "speaker": "준호",
    "text": "감사합니다.",
    "meaning": "Thank you very much."
   }
  ]
 },
 {
  "id": "ko-dialogue-02",
  "title": "Asking Directions",
  "scenario": "Finding the station",
  "level": "A1",
  "lines": [
   {
    "speaker": "지민",
    "text": "실례합니다, 역이 어디예요?",
    "meaning": "Excuse me, where is the station?"
   },
   {
    "speaker": "준호",
    "text": "똑바로 가서 왼쪽으로 도세요.",
    "meaning": "Go straight, then turn left."
   },
   {
    "speaker": "지민",
    "text": "여기서 멀어요?",
    "meaning": "Is it far from here?"
   },
   {
    "speaker": "준호",
    "text": "아니요, 걸어서 5분쯤이에요.",
    "meaning": "No, about five minutes on foot."
   },
   {
    "speaker": "지민",
    "text": "도와주셔서 감사합니다.",
    "meaning": "Thank you for your help."
   },
   {
    "speaker": "준호",
    "text": "천만에요. 좋은 여행 되세요!",
    "meaning": "You are welcome. Good trip!"
   }
  ]
 },
 {
  "id": "ko-dialogue-03",
  "title": "At the Hotel",
  "scenario": "Checking in",
  "level": "A2",
  "lines": [
   {
    "speaker": "지민",
    "text": "안녕하세요, 예약이 있어요.",
    "meaning": "Good evening, I have a reservation."
   },
   {
    "speaker": "준호",
    "text": "성함이 어떻게 되세요?",
    "meaning": "Your name, please?"
   },
   {
    "speaker": "지민",
    "text": "아나 가르시아, 2박이에요.",
    "meaning": "Ana Garcia, for two nights."
   },
   {
    "speaker": "준호",
    "text": "열쇠 여기 있습니다, 12호실이에요.",
    "meaning": "Here is your key, room twelve."
   },
   {
    "speaker": "지민",
    "text": "아침 식사는 몇 시예요?",
    "meaning": "What time is breakfast?"
   },
   {
    "speaker": "준호",
    "text": "7시부터 10시까지예요. 안녕히 주무세요!",
    "meaning": "From seven to ten. Sleep well!"
   }
  ]
 },
 {
  "id": "ko-dialogue-04",
  "title": "At the Market",
  "scenario": "Buying fruit",
  "level": "A2",
  "lines": [
   {
    "speaker": "지민",
    "text": "사과가 얼마예요?",
    "meaning": "How much are the apples?"
   },
   {
    "speaker": "준호",
    "text": "1킬로에 2유로예요.",
    "meaning": "Two euros per kilo."
   },
   {
    "speaker": "지민",
    "text": "1킬로 주세요.",
    "meaning": "I will take one kilo, please."
   },
   {
    "speaker": "준호",
    "text": "오늘 다른 것은요?",
    "meaning": "Anything else today?"
   },
   {
    "speaker": "지민",
    "text": "그게 다예요, 감사합니다.",
    "meaning": "That is all, thank you."
   },
   {
    "speaker": "준호",
    "text": "거스름돈 여기 있습니다.",
    "meaning": "Here is your change."
   }
  ]
 },
 {
  "id": "ko-dialogue-05",
  "title": "Making Plans",
  "scenario": "Weekend plans",
  "level": "A2",
  "lines": [
   {
    "speaker": "지민",
    "text": "이번 주말에 뭐 해요?",
    "meaning": "What are you doing this weekend?"
   },
   {
    "speaker": "준호",
    "text": "언니를 방문할 거예요.",
    "meaning": "I am visiting my sister."
   },
   {
    "speaker": "지민",
    "text": "일요일에 저녁 같이 먹을래요?",
    "meaning": "Would you like to have dinner on Sunday?"
   },
   {
    "speaker": "준호",
    "text": "네, 멋져요.",
    "meaning": "Yes, that sounds wonderful."
   },
   {
    "speaker": "지민",
    "text": "7시에 만날까요?",
    "meaning": "Shall we meet at seven?"
   },
   {
    "speaker": "준호",
    "text": "좋아요, 그때 봐요.",
    "meaning": "Perfect, see you then."
   }
  ]
 },
 {
  "id": "ko-dialogue-06",
  "title": "At the Doctor",
  "scenario": "Feeling ill",
  "level": "B1",
  "lines": [
   {
    "speaker": "지민",
    "text": "어디가 아프세요?",
    "meaning": "What seems to be the problem?"
   },
   {
    "speaker": "준호",
    "text": "어제부터 머리가 아파요.",
    "meaning": "I have had a headache since yesterday."
   },
   {
    "speaker": "지민",
    "text": "열이 있어요?",
    "meaning": "Do you have a fever?"
   },
   {
    "speaker": "준호",
    "text": "조금 있고 피곤해요.",
    "meaning": "A little, and I feel tired."
   },
   {
    "speaker": "지민",
    "text": "쉬고 물을 많이 마시세요.",
    "meaning": "Rest and drink plenty of water."
   },
   {
    "speaker": "준호",
    "text": "감사합니다, 선생님.",
    "meaning": "Thank you, doctor."
   }
  ]
 },
 {
  "id": "ko-dialogue-07",
  "title": "Job Interview",
  "scenario": "Talking about experience",
  "level": "B1",
  "lines": [
   {
    "speaker": "지민",
    "text": "경험에 대해 말씀해 주세요.",
    "meaning": "Tell me about your experience."
   },
   {
    "speaker": "준호",
    "text": "3년 동안 판매 일을 하고 있어요.",
    "meaning": "I have worked in sales for three years."
   },
   {
    "speaker": "지민",
    "text": "왜 이 일을 원하세요?",
    "meaning": "Why do you want this job?"
   },
   {
    "speaker": "준호",
    "text": "고객의 문제를 해결하는 것을 도와주는 게 좋아요.",
    "meaning": "I enjoy helping customers solve problems."
   },
   {
    "speaker": "지민",
    "text": "언제 시작할 수 있어요?",
    "meaning": "When could you start?"
   },
   {
    "speaker": "준호",
    "text": "다음 월요일부터 시작할 수 있어요.",
    "meaning": "I could start next Monday."
   }
  ]
 },
 {
  "id": "ko-dialogue-08",
  "title": "Renting an Apartment",
  "scenario": "Viewing a flat",
  "level": "B2",
  "lines": [
   {
    "speaker": "지민",
    "text": "아파트에 침실이 두 개 있어요.",
    "meaning": "The apartment has two bedrooms."
   },
   {
    "speaker": "준호",
    "text": "부엌이 포함되어 있어요?",
    "meaning": "Is the kitchen included?"
   },
   {
    "speaker": "지민",
    "text": "네, 작은 발코니도 있어요.",
    "meaning": "Yes, and there is a small balcony."
   },
   {
    "speaker": "준호",
    "text": "월세가 얼마예요?",
    "meaning": "How much is the monthly rent?"
   },
   {
    "speaker": "지민",
    "text": "800이고 공과금 포함이에요.",
    "meaning": "Eight hundred, utilities included."
   },
   {
    "speaker": "준호",
    "text": "언제 이사할 수 있어요?",
    "meaning": "When can I move in?"
   }
  ]
 }
],
  stories: [
 {
  "id": "ko-story-01",
  "title": "The Lost Key",
  "level": "A1",
  "paragraphs": [
   {
    "text": "마리아는 학교가 끝난 후 집으로 걸어갑니다.",
    "meaning": "Maria walks home after school."
   },
   {
    "text": "가방을 찾지만 열쇠가 없습니다.",
    "meaning": "She looks in her bag, but her key is not there."
   },
   {
    "text": "이웃이 미소를 지으며 문을 엽니다.",
    "meaning": "Her neighbor opens the door with a smile."
   },
   {
    "text": "마리아는 감사하다고 말하고 따뜻한 차를 마십니다.",
    "meaning": "Maria says thank you and drinks hot tea."
   }
  ],
  "questions": [
   {
    "prompt": "Where does Maria walk?",
    "choices": [
     "Home",
     "To the beach",
     "To work"
    ],
    "answer": 0
   },
   {
    "prompt": "What is missing?",
    "choices": [
     "Her book",
     "Her key",
     "Her phone"
    ],
    "answer": 1
   },
   {
    "prompt": "Who helps Maria?",
    "choices": [
     "Her teacher",
     "Her brother",
     "Her neighbor"
    ],
    "answer": 2
   }
  ]
 },
 {
  "id": "ko-story-02",
  "title": "A Trip to the Sea",
  "level": "A2",
  "paragraphs": [
   {
    "text": "지난여름 토마스는 가족과 바다로 여행했습니다.",
    "meaning": "Last summer, Tomas traveled to the sea with his family."
   },
   {
    "text": "매일 아침 수영하고 신선한 생선을 먹었습니다.",
    "meaning": "They swam every morning and ate fresh fish."
   },
   {
    "text": "어느 저녁 갑자기 폭풍이 왔습니다.",
    "meaning": "One evening, a storm arrived suddenly."
   },
   {
    "text": "작은 카페에서 비를 보며 웃었습니다.",
    "meaning": "They watched the rain from a small cafe and laughed."
   }
  ],
  "questions": [
   {
    "prompt": "When did Tomas travel?",
    "choices": [
     "Last winter",
     "Last summer",
     "Last spring"
    ],
    "answer": 1
   },
   {
    "prompt": "What did they eat?",
    "choices": [
     "Fresh fish",
     "Cake",
     "Soup"
    ],
    "answer": 0
   },
   {
    "prompt": "Where did they watch the rain?",
    "choices": [
     "A hotel",
     "A train",
     "A cafe"
    ],
    "answer": 2
   }
  ]
 },
 {
  "id": "ko-story-03",
  "title": "The Old Library",
  "level": "B1",
  "paragraphs": [
   {
    "text": "도시 중심에 오래된 도서관이 있었습니다.",
    "meaning": "In the center of the city stood an old library."
   },
   {
    "text": "매주 토요일 엘레나는 그곳에서 아이들에게 이야기를 읽어 주었습니다.",
    "meaning": "Every Saturday, Elena read stories to children there."
   },
   {
    "text": "어느 날 잊힌 책 속에서 편지를 발견했습니다.",
    "meaning": "One day she found a letter inside a forgotten book."
   },
   {
    "text": "편지는 이야기를 살아 있게 하는 독자들에게 감사했습니다.",
    "meaning": "The letter thanked readers who keep stories alive."
   }
  ],
  "questions": [
   {
    "prompt": "Where was the library?",
    "choices": [
     "Near the sea",
     "In the city center",
     "In a village"
    ],
    "answer": 1
   },
   {
    "prompt": "When did Elena read to children?",
    "choices": [
     "Every Saturday",
     "Every Monday",
     "Every night"
    ],
    "answer": 0
   },
   {
    "prompt": "What did she find?",
    "choices": [
     "A map",
     "A key",
     "A letter"
    ],
    "answer": 2
   }
  ]
 },
 {
  "id": "ko-story-04",
  "title": "The Mountain Guide",
  "level": "B2",
  "paragraphs": [
   {
    "text": "20년 동안 유수프는 산을 통해 여행자들을 안내했습니다.",
    "meaning": "For twenty years, Yusuf guided travelers across the mountains."
   },
   {
    "text": "그는 모든 길과 강과 대피소를 외우고 있었습니다.",
    "meaning": "He knew every path, river, and shelter by heart."
   },
   {
    "text": "안개가 길을 덮었을 때 그는 기억을 믿었습니다.",
    "meaning": "When fog covered the trail, he trusted his memory."
   },
   {
    "text": "그의 차분한 목소리가 모두를 안전하게 집으로 이끌었습니다.",
    "meaning": "His calm voice led everyone safely home."
   }
  ],
  "questions": [
   {
    "prompt": "How long did Yusuf guide travelers?",
    "choices": [
     "Ten years",
     "Twenty years",
     "Five years"
    ],
    "answer": 1
   },
   {
    "prompt": "What covered the trail?",
    "choices": [
     "Snow",
     "Fog",
     "Rain"
    ],
    "answer": 1
   },
   {
    "prompt": "What led everyone home?",
    "choices": [
     "His map",
     "His dog",
     "His calm voice"
    ],
    "answer": 2
   }
  ]
 }
],
  verbs: [
 {
  "verb": "말하다",
  "meaning": "to speak",
  "tense": "present polite",
  "forms": [
   {
    "person": "저",
    "form": "말해요"
   },
   {
    "person": "당신",
    "form": "말해요"
   },
   {
    "person": "그/그녀",
    "form": "말해요"
   },
   {
    "person": "우리",
    "form": "말해요"
   },
   {
    "person": "여러분",
    "form": "말해요"
   },
   {
    "person": "그들",
    "form": "말해요"
   }
  ]
 },
 {
  "verb": "먹다",
  "meaning": "to eat",
  "tense": "present polite",
  "forms": [
   {
    "person": "저",
    "form": "먹어요"
   },
   {
    "person": "당신",
    "form": "먹어요"
   },
   {
    "person": "그/그녀",
    "form": "먹어요"
   },
   {
    "person": "우리",
    "form": "먹어요"
   },
   {
    "person": "여러분",
    "form": "먹어요"
   },
   {
    "person": "그들",
    "form": "먹어요"
   }
  ]
 },
 {
  "verb": "이다",
  "meaning": "to be",
  "tense": "present formal",
  "forms": [
   {
    "person": "저",
    "form": "입니다"
   },
   {
    "person": "당신",
    "form": "입니다"
   },
   {
    "person": "그/그녀",
    "form": "입니다"
   },
   {
    "person": "우리",
    "form": "입니다"
   },
   {
    "person": "여러분",
    "form": "입니다"
   },
   {
    "person": "그들",
    "form": "입니다"
   }
  ]
 },
 {
  "verb": "있다",
  "meaning": "to exist/have",
  "tense": "present polite",
  "forms": [
   {
    "person": "저",
    "form": "있어요"
   },
   {
    "person": "당신",
    "form": "있어요"
   },
   {
    "person": "그/그녀",
    "form": "있어요"
   },
   {
    "person": "우리",
    "form": "있어요"
   },
   {
    "person": "여러분",
    "form": "있어요"
   },
   {
    "person": "그들",
    "form": "있어요"
   }
  ]
 },
 {
  "verb": "가다",
  "meaning": "to go",
  "tense": "present polite",
  "forms": [
   {
    "person": "저",
    "form": "가요"
   },
   {
    "person": "당신",
    "form": "가요"
   },
   {
    "person": "그/그녀",
    "form": "가요"
   },
   {
    "person": "우리",
    "form": "가요"
   },
   {
    "person": "여러분",
    "form": "가요"
   },
   {
    "person": "그들",
    "form": "가요"
   }
  ]
 },
 {
  "verb": "하다",
  "meaning": "to do",
  "tense": "present polite",
  "forms": [
   {
    "person": "저",
    "form": "해요"
   },
   {
    "person": "당신",
    "form": "해요"
   },
   {
    "person": "그/그녀",
    "form": "해요"
   },
   {
    "person": "우리",
    "form": "해요"
   },
   {
    "person": "여러분",
    "form": "해요"
   },
   {
    "person": "그들",
    "form": "해요"
   }
  ]
 },
 {
  "verb": "할 수 있다",
  "meaning": "to be able",
  "tense": "present polite",
  "forms": [
   {
    "person": "저",
    "form": "할 수 있어요"
   },
   {
    "person": "당신",
    "form": "할 수 있어요"
   },
   {
    "person": "그/그녀",
    "form": "할 수 있어요"
   },
   {
    "person": "우리",
    "form": "할 수 있어요"
   },
   {
    "person": "여러분",
    "form": "할 수 있어요"
   },
   {
    "person": "그들",
    "form": "할 수 있어요"
   }
  ]
 },
 {
  "verb": "말하다",
  "meaning": "to speak",
  "tense": "past polite",
  "forms": [
   {
    "person": "저",
    "form": "말했어요"
   },
   {
    "person": "당신",
    "form": "말했어요"
   },
   {
    "person": "그/그녀",
    "form": "말했어요"
   },
   {
    "person": "우리",
    "form": "말했어요"
   },
   {
    "person": "여러분",
    "form": "말했어요"
   },
   {
    "person": "그들",
    "form": "말했어요"
   }
  ]
 },
 {
  "verb": "오다",
  "meaning": "to come",
  "tense": "present polite",
  "forms": [
   {
    "person": "저",
    "form": "와요"
   },
   {
    "person": "당신",
    "form": "와요"
   },
   {
    "person": "그/그녀",
    "form": "와요"
   },
   {
    "person": "우리",
    "form": "와요"
   },
   {
    "person": "여러분",
    "form": "와요"
   },
   {
    "person": "그들",
    "form": "와요"
   }
  ]
 }
],
  scriptItems: [
 {
  "char": "ㄱ",
  "roman": "g/k",
  "sound": "g as in go (initial), k final",
  "example": "고기 (meat)"
 },
 {
  "char": "ㄴ",
  "roman": "n",
  "sound": "n as in no",
  "example": "나무 (tree)"
 },
 {
  "char": "ㄷ",
  "roman": "d/t",
  "sound": "d as in do, t final",
  "example": "다리 (bridge)"
 },
 {
  "char": "ㄹ",
  "roman": "r/l",
  "sound": "r/l flap or l",
  "example": "라면 (ramen)"
 },
 {
  "char": "ㅁ",
  "roman": "m",
  "sound": "m as in mother",
  "example": "물 (water)"
 },
 {
  "char": "ㅂ",
  "roman": "b/p",
  "sound": "b as in boy, p final",
  "example": "밥 (rice)"
 },
 {
  "char": "ㅅ",
  "roman": "s",
  "sound": "s as in sun",
  "example": "사람 (person)"
 },
 {
  "char": "ㅇ",
  "roman": "ng/silent",
  "sound": "silent initial, ng final",
  "example": "강 (river)"
 },
 {
  "char": "ㅈ",
  "roman": "j",
  "sound": "j as in jam",
  "example": "집 (house)"
 },
 {
  "char": "ㅊ",
  "roman": "ch",
  "sound": "ch as in chair, aspirated",
  "example": "차 (tea/car)"
 },
 {
  "char": "ㅋ",
  "roman": "k",
  "sound": "k aspirated, as in kite",
  "example": "코 (nose)"
 },
 {
  "char": "ㅌ",
  "roman": "t",
  "sound": "t aspirated, as in top",
  "example": "태양 (sun)"
 },
 {
  "char": "ㅍ",
  "roman": "p",
  "sound": "p aspirated, as in pen",
  "example": "파도 (wave)"
 },
 {
  "char": "ㅎ",
  "roman": "h",
  "sound": "h as in hat",
  "example": "하늘 (sky)"
 },
 {
  "char": "ㅏ",
  "roman": "a",
  "sound": "a as in father",
  "example": "바다 (sea)"
 },
 {
  "char": "ㅑ",
  "roman": "ya",
  "sound": "ya as in yard",
  "example": "야채 (vegetable)"
 },
 {
  "char": "ㅓ",
  "roman": "eo",
  "sound": "eo like uh in sun",
  "example": "어머니 (mother)"
 },
 {
  "char": "ㅕ",
  "roman": "yeo",
  "sound": "yeo like yuh",
  "example": "여자 (woman)"
 },
 {
  "char": "ㅗ",
  "roman": "o",
  "sound": "o as in go",
  "example": "고기 (meat)"
 },
 {
  "char": "ㅛ",
  "roman": "yo",
  "sound": "yo as in yoga",
  "example": "요리 (cooking)"
 },
 {
  "char": "ㅜ",
  "roman": "u",
  "sound": "u as in flute",
  "example": "우유 (milk)"
 },
 {
  "char": "ㅠ",
  "roman": "yu",
  "sound": "yu as in you",
  "example": "유리 (glass)"
 },
 {
  "char": "ㅡ",
  "roman": "eu",
  "sound": "eu, unrounded back vowel",
  "example": "음식 (food)"
 },
 {
  "char": "ㅣ",
  "roman": "i",
  "sound": "ee as in see",
  "example": "이 (tooth)"
 },
 {
  "char": "ㄲ",
  "roman": "kk",
  "sound": "tense kk",
  "example": "꽃 (flower)"
 },
 {
  "char": "ㄸ",
  "roman": "tt",
  "sound": "tense tt",
  "example": "딸 (daughter)"
 },
 {
  "char": "ㅃ",
  "roman": "pp",
  "sound": "tense pp",
  "example": "빵 (bread)"
 },
 {
  "char": "ㅆ",
  "roman": "ss",
  "sound": "tense ss",
  "example": "쌀 (rice grain)"
 },
 {
  "char": "ㅉ",
  "roman": "jj",
  "sound": "tense jj",
  "example": "짜다 (salty)"
 },
 {
  "char": "ㅐ",
  "roman": "ae",
  "sound": "ae as in care",
  "example": "새 (bird)"
 },
 {
  "char": "ㅒ",
  "roman": "yae",
  "sound": "yae as in yeah",
  "example": "얘기 (story)"
 },
 {
  "char": "ㅔ",
  "roman": "e",
  "sound": "e as in bed",
  "example": "세상 (world)"
 },
 {
  "char": "ㅖ",
  "roman": "ye",
  "sound": "ye as in yes",
  "example": "예 (example)"
 },
 {
  "char": "ㅘ",
  "roman": "wa",
  "sound": "wa as in water",
  "example": "과일 (fruit)"
 },
 {
  "char": "ㅙ",
  "roman": "wae",
  "sound": "wae as in way",
  "example": "왜 (why)"
 },
 {
  "char": "ㅚ",
  "roman": "oe",
  "sound": "oe like weh",
  "example": "외국 (foreign country)"
 },
 {
  "char": "ㅝ",
  "roman": "wo",
  "sound": "wo as in won",
  "example": "원 (won/circle)"
 },
 {
  "char": "ㅞ",
  "roman": "we",
  "sound": "we as in wet",
  "example": "웨딩 (wedding)"
 },
 {
  "char": "ㅟ",
  "roman": "wi",
  "sound": "wi as in we",
  "example": "위 (above)"
 },
 {
  "char": "ㅢ",
  "roman": "ui",
  "sound": "ui, eu+i glide",
  "example": "의사 (doctor)"
 }
],
  culture: [
 {
  "title": "Jeong",
  "body": "Deep affection and attachment binds family, friends and community over time."
 },
 {
  "title": "Nunchi",
  "body": "Reading the room and sensing others' feelings is a prized social skill."
 },
 {
  "title": "Food sharing",
  "body": "Meals center on shared dishes, kimchi at nearly every table, and feeding guests generously."
 },
 {
  "title": "Age and respect",
  "body": "Asking age early helps choose speech levels and forms of address."
 },
 {
  "title": "Hanbok and holidays",
  "body": "Seollal and Chuseok bring ancestral rites, family gatherings and traditional dress."
 },
 {
  "title": "Pali-pali culture",
  "body": "A hurry-hurry spirit drives fast service, delivery and innovation."
 }
],
};
export default ko;
