// Verbalyx Japanese (ja) content pack. Compact tuple rows are mapped to typed objects below.
import type { LanguagePack, Vocab, Phrase } from './types';

// [id, word, roman, meaning, pos, level, example, exampleEn, category]
type VocabRow = [string, string, string, string, string, string, string, string, string];
const vocabRows: VocabRow[] = [
  ["ja-vocab-greetings-01", "こんにちは", "konnichiwa", "hello", "interjection", "A1", "「こんにちは」と言います。", "I say \"hello\".", "greetings"],
  ["ja-vocab-greetings-02", "さようなら", "sayōnara", "goodbye", "interjection", "A1", "「さようなら」と言います。", "I say \"goodbye\".", "greetings"],
  ["ja-vocab-greetings-03", "お願いします", "onegai shimasu", "please", "interjection", "A1", "「お願いします」と言います。", "I say \"please\".", "greetings"],
  ["ja-vocab-greetings-04", "ありがとう", "arigatō", "thank you", "interjection", "A1", "「ありがとう」と言います。", "I say \"thank you\".", "greetings"],
  ["ja-vocab-greetings-05", "はい", "hai", "yes", "interjection", "A2", "「はい」と言います。", "I say \"yes\".", "greetings"],
  ["ja-vocab-greetings-06", "いいえ", "iie", "no", "interjection", "A2", "「いいえ」と言います。", "I say \"no\".", "greetings"],
  ["ja-vocab-greetings-07", "すみません", "sumimasen", "sorry", "interjection", "A2", "「すみません」と言います。", "I say \"sorry\".", "greetings"],
  ["ja-vocab-greetings-08", "すみません", "sumimasen", "excuse me", "interjection", "B1", "「すみません」と言います。", "I say \"excuse me\".", "greetings"],
  ["ja-vocab-greetings-09", "おはようございます", "ohayō gozaimasu", "good morning", "interjection", "B1", "「おはようございます」と言います。", "I say \"good morning\".", "greetings"],
  ["ja-vocab-greetings-10", "おやすみなさい", "oyasumi nasai", "good night", "interjection", "B2", "「おやすみなさい」と言います。", "I say \"good night\".", "greetings"],
  ["ja-vocab-greetings-11", "ようこそ", "yōkoso", "welcome", "interjection", "B2", "「ようこそ」と言います。", "I say \"welcome\".", "greetings"],
  ["ja-vocab-greetings-12", "また後で", "mata ato de", "see you later", "interjection", "C1", "「また後で」と言います。", "I say \"see you later\".", "greetings"],
  ["ja-vocab-food-01", "水", "mizu", "water", "noun", "A1", "私は水が欲しいです。", "I want the water.", "food"],
  ["ja-vocab-food-02", "パン", "pan", "bread", "noun", "A1", "私はパンが欲しいです。", "I want the bread.", "food"],
  ["ja-vocab-food-03", "ご飯", "gohan", "rice", "noun", "A1", "私はご飯が欲しいです。", "I want the rice.", "food"],
  ["ja-vocab-food-04", "コーヒー", "kōhī", "coffee", "noun", "A1", "私はコーヒーが欲しいです。", "I want the coffee.", "food"],
  ["ja-vocab-food-05", "お茶", "ocha", "tea", "noun", "A1", "私はお茶が欲しいです。", "I want the tea.", "food"],
  ["ja-vocab-food-06", "牛乳", "gyūnyū", "milk", "noun", "A1", "私は牛乳が欲しいです。", "I want the milk.", "food"],
  ["ja-vocab-food-07", "チーズ", "chīzu", "cheese", "noun", "A1", "私はチーズが欲しいです。", "I want the cheese.", "food"],
  ["ja-vocab-food-08", "卵", "tamago", "egg", "noun", "A1", "私は卵が欲しいです。", "I want the egg.", "food"],
  ["ja-vocab-food-09", "りんご", "ringo", "apple", "noun", "A1", "私はりんごが欲しいです。", "I want the apple.", "food"],
  ["ja-vocab-food-10", "バナナ", "banana", "banana", "noun", "A1", "私はバナナが欲しいです。", "I want the banana.", "food"],
  ["ja-vocab-food-11", "オレンジ", "orenji", "orange", "noun", "A2", "私はオレンジが欲しいです。", "I want the orange.", "food"],
  ["ja-vocab-food-12", "鶏肉", "toriniku", "chicken", "noun", "A2", "私は鶏肉が欲しいです。", "I want the chicken.", "food"],
  ["ja-vocab-food-13", "魚", "sakana", "fish", "noun", "A2", "私は魚が欲しいです。", "I want the fish.", "food"],
  ["ja-vocab-food-14", "肉", "niku", "meat", "noun", "A2", "私は肉が欲しいです。", "I want the meat.", "food"],
  ["ja-vocab-food-15", "スープ", "sūpu", "soup", "noun", "A2", "私はスープが欲しいです。", "I want the soup.", "food"],
  ["ja-vocab-food-16", "サラダ", "sarada", "salad", "noun", "A2", "私はサラダが欲しいです。", "I want the salad.", "food"],
  ["ja-vocab-food-17", "ケーキ", "kēki", "cake", "noun", "A2", "私はケーキが欲しいです。", "I want the cake.", "food"],
  ["ja-vocab-food-18", "砂糖", "satō", "sugar", "noun", "B1", "私は砂糖が欲しいです。", "I want the sugar.", "food"],
  ["ja-vocab-food-19", "塩", "shio", "salt", "noun", "B1", "私は塩が欲しいです。", "I want the salt.", "food"],
  ["ja-vocab-food-20", "野菜", "yasai", "vegetable", "noun", "B1", "私は野菜が欲しいです。", "I want the vegetable.", "food"],
  ["ja-vocab-food-21", "果物", "kudamono", "fruit", "noun", "B1", "私は果物が欲しいです。", "I want the fruit.", "food"],
  ["ja-vocab-food-22", "朝ご飯", "asagohan", "breakfast", "noun", "B1", "私は朝ご飯が欲しいです。", "I want the breakfast.", "food"],
  ["ja-vocab-food-23", "昼ご飯", "hirugohan", "lunch", "noun", "B2", "私は昼ご飯が欲しいです。", "I want the lunch.", "food"],
  ["ja-vocab-food-24", "晩ご飯", "bangohan", "dinner", "noun", "B2", "私は晩ご飯が欲しいです。", "I want the dinner.", "food"],
  ["ja-vocab-food-25", "レストラン", "resutoran", "restaurant", "noun", "B2", "私はレストランが欲しいです。", "I want the restaurant.", "food"],
  ["ja-vocab-food-26", "メニュー", "menyū", "menu", "noun", "B2", "私はメニューが欲しいです。", "I want the menu.", "food"],
  ["ja-vocab-food-27", "会計", "kaikei", "bill", "noun", "C1", "私は会計が欲しいです。", "I want the bill.", "food"],
  ["ja-vocab-food-28", "おいしい", "oishii", "delicious", "adjective", "C1", "これはとてもおいしいです。", "This is very delicious.", "food"],
  ["ja-vocab-travel-01", "空港", "kūkō", "airport", "noun", "A1", "私は空港を探しています。", "I am looking for the airport.", "travel"],
  ["ja-vocab-travel-02", "電車", "densha", "train", "noun", "A1", "私は電車を探しています。", "I am looking for the train.", "travel"],
  ["ja-vocab-travel-03", "バス", "basu", "bus", "noun", "A1", "私はバスを探しています。", "I am looking for the bus.", "travel"],
  ["ja-vocab-travel-04", "車", "kuruma", "car", "noun", "A1", "私は車を探しています。", "I am looking for the car.", "travel"],
  ["ja-vocab-travel-05", "切符", "kippu", "ticket", "noun", "A1", "私は切符を探しています。", "I am looking for the ticket.", "travel"],
  ["ja-vocab-travel-06", "ホテル", "hoteru", "hotel", "noun", "A1", "私はホテルを探しています。", "I am looking for the hotel.", "travel"],
  ["ja-vocab-travel-07", "通り", "tōri", "street", "noun", "A1", "私は通りを探しています。", "I am looking for the street.", "travel"],
  ["ja-vocab-travel-08", "町", "machi", "city", "noun", "A1", "私は町を探しています。", "I am looking for the city.", "travel"],
  ["ja-vocab-travel-09", "地図", "chizu", "map", "noun", "A1", "私は地図を探しています。", "I am looking for the map.", "travel"],
  ["ja-vocab-travel-10", "パスポート", "pasupōto", "passport", "noun", "A2", "私はパスポートを探しています。", "I am looking for the passport.", "travel"],
  ["ja-vocab-travel-11", "荷物", "nimotsu", "luggage", "noun", "A2", "私は荷物を探しています。", "I am looking for the luggage.", "travel"],
  ["ja-vocab-travel-12", "駅", "eki", "station", "noun", "A2", "私は駅を探しています。", "I am looking for the station.", "travel"],
  ["ja-vocab-travel-13", "浜辺", "hamabe", "beach", "noun", "A2", "私は浜辺を探しています。", "I am looking for the beach.", "travel"],
  ["ja-vocab-travel-14", "橋", "hashi", "bridge", "noun", "A2", "私は橋を探しています。", "I am looking for the bridge.", "travel"],
  ["ja-vocab-travel-15", "市場", "ichiba", "market", "noun", "B1", "私は市場を探しています。", "I am looking for the market.", "travel"],
  ["ja-vocab-travel-16", "博物館", "hakubutsukan", "museum", "noun", "B1", "私は博物館を探しています。", "I am looking for the museum.", "travel"],
  ["ja-vocab-travel-17", "公園", "kōen", "park", "noun", "B1", "私は公園を探しています。", "I am looking for the park.", "travel"],
  ["ja-vocab-travel-18", "タクシー", "takushī", "taxi", "noun", "B1", "私はタクシーを探しています。", "I am looking for the taxi.", "travel"],
  ["ja-vocab-travel-19", "自転車", "jitensha", "bicycle", "noun", "B1", "私は自転車を探しています。", "I am looking for the bicycle.", "travel"],
  ["ja-vocab-travel-20", "船", "fune", "boat", "noun", "B2", "私は船を探しています。", "I am looking for the boat.", "travel"],
  ["ja-vocab-travel-21", "旅行", "ryokō", "journey", "noun", "B2", "私は旅行を探しています。", "I am looking for the journey.", "travel"],
  ["ja-vocab-travel-22", "島", "shima", "island", "noun", "B2", "私は島を探しています。", "I am looking for the island.", "travel"],
  ["ja-vocab-travel-23", "村", "mura", "village", "noun", "C1", "私は村を探しています。", "I am looking for the village.", "travel"],
  ["ja-vocab-travel-24", "国境", "kokkyō", "border", "noun", "C1", "私は国境を探しています。", "I am looking for the border.", "travel"],
  ["ja-vocab-family-01", "母", "haha", "mother", "noun", "A1", "私は母を探しています。", "I am looking for the mother.", "family"],
  ["ja-vocab-family-02", "父", "chichi", "father", "noun", "A1", "私は父を探しています。", "I am looking for the father.", "family"],
  ["ja-vocab-family-03", "姉妹", "shimai", "sister", "noun", "A1", "私は姉妹を探しています。", "I am looking for the sister.", "family"],
  ["ja-vocab-family-04", "兄弟", "kyōdai", "brother", "noun", "A1", "私は兄弟を探しています。", "I am looking for the brother.", "family"],
  ["ja-vocab-family-05", "子供", "kodomo", "child", "noun", "A1", "私は子供を探しています。", "I am looking for the child.", "family"],
  ["ja-vocab-family-06", "娘", "musume", "daughter", "noun", "A1", "私は娘を探しています。", "I am looking for the daughter.", "family"],
  ["ja-vocab-family-07", "息子", "musuko", "son", "noun", "A2", "私は息子を探しています。", "I am looking for the son.", "family"],
  ["ja-vocab-family-08", "祖母", "sobo", "grandmother", "noun", "A2", "私は祖母を探しています。", "I am looking for the grandmother.", "family"],
  ["ja-vocab-family-09", "祖父", "sofu", "grandfather", "noun", "A2", "私は祖父を探しています。", "I am looking for the grandfather.", "family"],
  ["ja-vocab-family-10", "夫", "otto", "husband", "noun", "A2", "私は夫を探しています。", "I am looking for the husband.", "family"],
  ["ja-vocab-family-11", "妻", "tsuma", "wife", "noun", "A2", "私は妻を探しています。", "I am looking for the wife.", "family"],
  ["ja-vocab-family-12", "友達", "tomodachi", "friend", "noun", "B1", "私は友達を探しています。", "I am looking for the friend.", "family"],
  ["ja-vocab-family-13", "家族", "kazoku", "family", "noun", "B1", "私は家族を探しています。", "I am looking for the family.", "family"],
  ["ja-vocab-family-14", "赤ちゃん", "akachan", "baby", "noun", "B1", "私は赤ちゃんを探しています。", "I am looking for the baby.", "family"],
  ["ja-vocab-family-15", "おじ", "oji", "uncle", "noun", "B2", "私はおじを探しています。", "I am looking for the uncle.", "family"],
  ["ja-vocab-family-16", "おば", "oba", "aunt", "noun", "B2", "私はおばを探しています。", "I am looking for the aunt.", "family"],
  ["ja-vocab-family-17", "いとこ", "itoko", "cousin", "noun", "C1", "私はいとこを探しています。", "I am looking for the cousin.", "family"],
  ["ja-vocab-family-18", "近所の人", "kinjo no hito", "neighbor", "noun", "C1", "私は近所の人を探しています。", "I am looking for the neighbor.", "family"],
  ["ja-vocab-work-01", "仕事", "shigoto", "job", "noun", "A1", "私は仕事を探しています。", "I am looking for the job.", "work"],
  ["ja-vocab-work-02", "事務所", "jimusho", "office", "noun", "A1", "私は事務所を探しています。", "I am looking for the office.", "work"],
  ["ja-vocab-work-03", "先生", "sensei", "teacher", "noun", "A1", "私は先生を探しています。", "I am looking for the teacher.", "work"],
  ["ja-vocab-work-04", "医者", "isha", "doctor", "noun", "A1", "私は医者を探しています。", "I am looking for the doctor.", "work"],
  ["ja-vocab-work-05", "学生", "gakusei", "student", "noun", "A1", "私は学生を探しています。", "I am looking for the student.", "work"],
  ["ja-vocab-work-06", "技師", "gishi", "engineer", "noun", "A1", "私は技師を探しています。", "I am looking for the engineer.", "work"],
  ["ja-vocab-work-07", "会議", "kaigi", "meeting", "noun", "A1", "私は会議を探しています。", "I am looking for the meeting.", "work"],
  ["ja-vocab-work-08", "パソコン", "pasokon", "computer", "noun", "A2", "私はパソコンを探しています。", "I am looking for the computer.", "work"],
  ["ja-vocab-work-09", "電話", "denwa", "phone", "noun", "A2", "私は電話を探しています。", "I am looking for the phone.", "work"],
  ["ja-vocab-work-10", "メール", "mēru", "email", "noun", "A2", "私はメールを探しています。", "I am looking for the email.", "work"],
  ["ja-vocab-work-11", "お金", "okane", "money", "noun", "A2", "私はお金を探しています。", "I am looking for the money.", "work"],
  ["ja-vocab-work-12", "値段", "nedan", "price", "noun", "A2", "私は値段を探しています。", "I am looking for the price.", "work"],
  ["ja-vocab-work-13", "店", "mise", "shop", "noun", "B1", "私は店を探しています。", "I am looking for the shop.", "work"],
  ["ja-vocab-work-14", "銀行", "ginkō", "bank", "noun", "B1", "私は銀行を探しています。", "I am looking for the bank.", "work"],
  ["ja-vocab-work-15", "学校", "gakkō", "school", "noun", "B1", "私は学校を探しています。", "I am looking for the school.", "work"],
  ["ja-vocab-work-16", "大学", "daigaku", "university", "noun", "B1", "私は大学を探しています。", "I am looking for the university.", "work"],
  ["ja-vocab-work-17", "本", "hon", "book", "noun", "B2", "私は本を探しています。", "I am looking for the book.", "work"],
  ["ja-vocab-work-18", "質問", "shitsumon", "question", "noun", "B2", "私は質問を探しています。", "I am looking for the question.", "work"],
  ["ja-vocab-work-19", "答え", "kotae", "answer", "noun", "C1", "私は答えを探しています。", "I am looking for the answer.", "work"],
  ["ja-vocab-work-20", "計画", "keikaku", "project", "noun", "C1", "私は計画を探しています。", "I am looking for the project.", "work"],
  ["ja-vocab-time-01", "今日", "kyō", "today", "noun", "A1", "これは今日です。", "This is today.", "time"],
  ["ja-vocab-time-02", "明日", "ashita", "tomorrow", "noun", "A1", "これは明日です。", "This is tomorrow.", "time"],
  ["ja-vocab-time-03", "昨日", "kinō", "yesterday", "noun", "A1", "これは昨日です。", "This is yesterday.", "time"],
  ["ja-vocab-time-04", "日", "hi", "day", "noun", "A1", "これは日です。", "This is the day.", "time"],
  ["ja-vocab-time-05", "週", "shū", "week", "noun", "A1", "これは週です。", "This is the week.", "time"],
  ["ja-vocab-time-06", "月", "tsuki", "month", "noun", "A1", "これは月です。", "This is the month.", "time"],
  ["ja-vocab-time-07", "年", "toshi", "year", "noun", "A2", "これは年です。", "This is the year.", "time"],
  ["ja-vocab-time-08", "朝", "asa", "morning", "noun", "A2", "これは朝です。", "This is the morning.", "time"],
  ["ja-vocab-time-09", "夕方", "yūgata", "evening", "noun", "A2", "これは夕方です。", "This is the evening.", "time"],
  ["ja-vocab-time-10", "夜", "yoru", "night", "noun", "A2", "これは夜です。", "This is the night.", "time"],
  ["ja-vocab-time-11", "時間", "jikan", "hour", "noun", "A2", "これは時間です。", "This is the hour.", "time"],
  ["ja-vocab-time-12", "分", "fun", "minute", "noun", "B1", "これは分です。", "This is the minute.", "time"],
  ["ja-vocab-time-13", "週末", "shūmatsu", "weekend", "noun", "B1", "これは週末です。", "This is the weekend.", "time"],
  ["ja-vocab-time-14", "季節", "kisetsu", "season", "noun", "B1", "これは季節です。", "This is the season.", "time"],
  ["ja-vocab-time-15", "誕生日", "tanjōbi", "birthday", "noun", "B2", "これは誕生日です。", "This is the birthday.", "time"],
  ["ja-vocab-time-16", "休日", "kyūjitsu", "holiday", "noun", "B2", "これは休日です。", "This is the holiday.", "time"],
  ["ja-vocab-time-17", "カレンダー", "karendā", "calendar", "noun", "C1", "これはカレンダーです。", "This is the calendar.", "time"],
  ["ja-vocab-time-18", "未来", "mirai", "future", "noun", "C1", "これは未来です。", "This is the future.", "time"],
  ["ja-vocab-nature-01", "太陽", "taiyō", "sun", "noun", "A1", "私は太陽を探しています。", "I am looking for the sun.", "nature"],
  ["ja-vocab-nature-02", "月", "tsuki", "moon", "noun", "A1", "私は月を探しています。", "I am looking for the moon.", "nature"],
  ["ja-vocab-nature-03", "星", "hoshi", "star", "noun", "A1", "私は星を探しています。", "I am looking for the star.", "nature"],
  ["ja-vocab-nature-04", "海", "umi", "sea", "noun", "A1", "私は海を探しています。", "I am looking for the sea.", "nature"],
  ["ja-vocab-nature-05", "川", "kawa", "river", "noun", "A1", "私は川を探しています。", "I am looking for the river.", "nature"],
  ["ja-vocab-nature-06", "木", "ki", "tree", "noun", "A1", "私は木を探しています。", "I am looking for the tree.", "nature"],
  ["ja-vocab-nature-07", "花", "hana", "flower", "noun", "A1", "私は花を探しています。", "I am looking for the flower.", "nature"],
  ["ja-vocab-nature-08", "雨", "ame", "rain", "noun", "A2", "私は雨を探しています。", "I am looking for the rain.", "nature"],
  ["ja-vocab-nature-09", "雪", "yuki", "snow", "noun", "A2", "私は雪を探しています。", "I am looking for the snow.", "nature"],
  ["ja-vocab-nature-10", "風", "kaze", "wind", "noun", "A2", "私は風を探しています。", "I am looking for the wind.", "nature"],
  ["ja-vocab-nature-11", "火", "hi", "fire", "noun", "A2", "私は火を探しています。", "I am looking for the fire.", "nature"],
  ["ja-vocab-nature-12", "地球", "chikyū", "earth", "noun", "A2", "私は地球を探しています。", "I am looking for the earth.", "nature"],
  ["ja-vocab-nature-13", "空", "sora", "sky", "noun", "B1", "私は空を探しています。", "I am looking for the sky.", "nature"],
  ["ja-vocab-nature-14", "動物", "dōbutsu", "animal", "noun", "B1", "私は動物を探しています。", "I am looking for the animal.", "nature"],
  ["ja-vocab-nature-15", "犬", "inu", "dog", "noun", "B1", "私は犬を探しています。", "I am looking for the dog.", "nature"],
  ["ja-vocab-nature-16", "猫", "neko", "cat", "noun", "B1", "私は猫を探しています。", "I am looking for the cat.", "nature"],
  ["ja-vocab-nature-17", "鳥", "tori", "bird", "noun", "B2", "私は鳥を探しています。", "I am looking for the bird.", "nature"],
  ["ja-vocab-nature-18", "森", "mori", "forest", "noun", "B2", "私は森を探しています。", "I am looking for the forest.", "nature"],
  ["ja-vocab-nature-19", "庭", "niwa", "garden", "noun", "C1", "私は庭を探しています。", "I am looking for the garden.", "nature"],
  ["ja-vocab-nature-20", "天気", "tenki", "weather", "noun", "C1", "私は天気を探しています。", "I am looking for the weather.", "nature"],
  ["ja-vocab-body-01", "頭", "atama", "head", "noun", "A1", "私は頭を探しています。", "I am looking for the head.", "body"],
  ["ja-vocab-body-02", "目", "me", "eye", "noun", "A1", "私は目を探しています。", "I am looking for the eye.", "body"],
  ["ja-vocab-body-03", "耳", "mimi", "ear", "noun", "A1", "私は耳を探しています。", "I am looking for the ear.", "body"],
  ["ja-vocab-body-04", "鼻", "hana", "nose", "noun", "A1", "私は鼻を探しています。", "I am looking for the nose.", "body"],
  ["ja-vocab-body-05", "口", "kuchi", "mouth", "noun", "A1", "私は口を探しています。", "I am looking for the mouth.", "body"],
  ["ja-vocab-body-06", "手", "te", "hand", "noun", "A1", "私は手を探しています。", "I am looking for the hand.", "body"],
  ["ja-vocab-body-07", "脚", "ashi", "leg", "noun", "A2", "私は脚を探しています。", "I am looking for the leg.", "body"],
  ["ja-vocab-body-08", "心臓", "shinzō", "heart", "noun", "A2", "私は心臓を探しています。", "I am looking for the heart.", "body"],
  ["ja-vocab-body-09", "髪", "kami", "hair", "noun", "A2", "私は髪を探しています。", "I am looking for the hair.", "body"],
  ["ja-vocab-body-10", "顔", "kao", "face", "noun", "A2", "私は顔を探しています。", "I am looking for the face.", "body"],
  ["ja-vocab-body-11", "腕", "ude", "arm", "noun", "A2", "私は腕を探しています。", "I am looking for the arm.", "body"],
  ["ja-vocab-body-12", "背中", "senaka", "back", "noun", "B1", "私は背中を探しています。", "I am looking for the back.", "body"],
  ["ja-vocab-body-13", "歯", "ha", "tooth", "noun", "B1", "私は歯を探しています。", "I am looking for the tooth.", "body"],
  ["ja-vocab-body-14", "首", "kubi", "neck", "noun", "B1", "私は首を探しています。", "I am looking for the neck.", "body"],
  ["ja-vocab-body-15", "指", "yubi", "finger", "noun", "B2", "私は指を探しています。", "I am looking for the finger.", "body"],
  ["ja-vocab-body-16", "肌", "hada", "skin", "noun", "B2", "私は肌を探しています。", "I am looking for the skin.", "body"],
  ["ja-vocab-body-17", "骨", "hone", "bone", "noun", "C1", "私は骨を探しています。", "I am looking for the bone.", "body"],
  ["ja-vocab-body-18", "健康", "kenkō", "health", "noun", "C1", "私は健康を探しています。", "I am looking for the health.", "body"],
  ["ja-vocab-emotions-01", "幸せ", "shiawase", "happiness", "noun", "A1", "私は幸せを感じます。", "I feel happiness.", "emotions"],
  ["ja-vocab-emotions-02", "悲しみ", "kanashimi", "sadness", "noun", "A1", "私は悲しみを感じます。", "I feel sadness.", "emotions"],
  ["ja-vocab-emotions-03", "怒り", "ikari", "anger", "noun", "A1", "私は怒りを感じます。", "I feel anger.", "emotions"],
  ["ja-vocab-emotions-04", "疲れ", "tsukare", "tiredness", "noun", "A1", "私は疲れを感じます。", "I feel tiredness.", "emotions"],
  ["ja-vocab-emotions-05", "空腹", "kūfuku", "hunger", "noun", "A1", "私は空腹を感じます。", "I feel hunger.", "emotions"],
  ["ja-vocab-emotions-06", "喉の渇き", "nodo no kawaki", "thirst", "noun", "A2", "私は喉の渇きを感じます。", "I feel thirst.", "emotions"],
  ["ja-vocab-emotions-07", "恐れ", "osore", "fear", "noun", "A2", "私は恐れを感じます。", "I feel fear.", "emotions"],
  ["ja-vocab-emotions-08", "愛", "ai", "love", "noun", "A2", "私は愛を感じます。", "I feel love.", "emotions"],
  ["ja-vocab-emotions-09", "希望", "kibō", "hope", "noun", "B1", "私は希望を感じます。", "I feel hope.", "emotions"],
  ["ja-vocab-emotions-10", "喜び", "yorokobi", "joy", "noun", "B1", "私は喜びを感じます。", "I feel joy.", "emotions"],
  ["ja-vocab-emotions-11", "勇気", "yūki", "courage", "noun", "B1", "私は勇気を感じます。", "I feel courage.", "emotions"],
  ["ja-vocab-emotions-12", "平静", "heisei", "calm", "noun", "B2", "私は平静を感じます。", "I feel calm.", "emotions"],
  ["ja-vocab-emotions-13", "誇り", "hokori", "pride", "noun", "B2", "私は誇りを感じます。", "I feel pride.", "emotions"],
  ["ja-vocab-emotions-14", "孤独", "kodoku", "loneliness", "noun", "C1", "私は孤独を感じます。", "I feel loneliness.", "emotions"],
  ["ja-vocab-home-01", "家", "ie", "house", "noun", "A1", "私は家を探しています。", "I am looking for the house.", "home"],
  ["ja-vocab-home-02", "部屋", "heya", "room", "noun", "A1", "私は部屋を探しています。", "I am looking for the room.", "home"],
  ["ja-vocab-home-03", "台所", "daidokoro", "kitchen", "noun", "A1", "私は台所を探しています。", "I am looking for the kitchen.", "home"],
  ["ja-vocab-home-04", "風呂場", "furoba", "bathroom", "noun", "A1", "私は風呂場を探しています。", "I am looking for the bathroom.", "home"],
  ["ja-vocab-home-05", "ベッド", "beddo", "bed", "noun", "A1", "私はベッドを探しています。", "I am looking for the bed.", "home"],
  ["ja-vocab-home-06", "机", "tsukue", "table", "noun", "A1", "私は机を探しています。", "I am looking for the table.", "home"],
  ["ja-vocab-home-07", "椅子", "isu", "chair", "noun", "A1", "私は椅子を探しています。", "I am looking for the chair.", "home"],
  ["ja-vocab-home-08", "ドア", "doa", "door", "noun", "A1", "私はドアを探しています。", "I am looking for the door.", "home"],
  ["ja-vocab-home-09", "窓", "mado", "window", "noun", "A1", "私は窓を探しています。", "I am looking for the window.", "home"],
  ["ja-vocab-home-10", "鍵", "kagi", "key", "noun", "A2", "私は鍵を探しています。", "I am looking for the key.", "home"],
  ["ja-vocab-home-11", "壁", "kabe", "wall", "noun", "A2", "私は壁を探しています。", "I am looking for the wall.", "home"],
  ["ja-vocab-home-12", "床", "yuka", "floor", "noun", "A2", "私は床を探しています。", "I am looking for the floor.", "home"],
  ["ja-vocab-home-13", "屋根", "yane", "roof", "noun", "A2", "私は屋根を探しています。", "I am looking for the roof.", "home"],
  ["ja-vocab-home-14", "光", "hikari", "light", "noun", "A2", "私は光を探しています。", "I am looking for the light.", "home"],
  ["ja-vocab-home-15", "時計", "tokei", "clock", "noun", "B1", "私は時計を探しています。", "I am looking for the clock.", "home"],
  ["ja-vocab-home-16", "寝室", "shinshitsu", "bedroom", "noun", "B1", "私は寝室を探しています。", "I am looking for the bedroom.", "home"],
  ["ja-vocab-home-17", "服", "fuku", "clothes", "noun", "B1", "私は服を探しています。", "I am looking for the clothes.", "home"],
  ["ja-vocab-home-18", "シャツ", "shatsu", "shirt", "noun", "B1", "私はシャツを探しています。", "I am looking for the shirt.", "home"],
  ["ja-vocab-home-19", "靴", "kutsu", "shoes", "noun", "B1", "私は靴を探しています。", "I am looking for the shoes.", "home"],
  ["ja-vocab-home-20", "帽子", "bōshi", "hat", "noun", "B2", "私は帽子を探しています。", "I am looking for the hat.", "home"],
  ["ja-vocab-home-21", "鞄", "kaban", "bag", "noun", "B2", "私は鞄を探しています。", "I am looking for the bag.", "home"],
  ["ja-vocab-home-22", "眼鏡", "megane", "glasses", "noun", "B2", "私は眼鏡を探しています。", "I am looking for the glasses.", "home"],
  ["ja-vocab-home-23", "鏡", "kagami", "mirror", "noun", "C1", "私は鏡を探しています。", "I am looking for the mirror.", "home"],
  ["ja-vocab-home-24", "石鹸", "sekken", "soap", "noun", "C1", "私は石鹸を探しています。", "I am looking for the soap.", "home"],
  ["ja-vocab-verbs-01", "いる", "iru", "be", "verb", "A1", "私は明日います。", "I will be there tomorrow.", "verbs"],
  ["ja-vocab-verbs-02", "持つ", "motsu", "have", "verb", "A1", "私は明日持ちます。", "I will have tomorrow.", "verbs"],
  ["ja-vocab-verbs-03", "行く", "iku", "go", "verb", "A1", "私は明日行きます。", "I will go tomorrow.", "verbs"],
  ["ja-vocab-verbs-04", "来る", "kuru", "come", "verb", "A1", "私は明日来ます。", "I will come tomorrow.", "verbs"],
  ["ja-vocab-verbs-05", "食べる", "taberu", "eat", "verb", "A1", "私は明日食べます。", "I will eat tomorrow.", "verbs"],
  ["ja-vocab-verbs-06", "飲む", "nomu", "drink", "verb", "A1", "私は明日飲みます。", "I will drink tomorrow.", "verbs"],
  ["ja-vocab-verbs-07", "話す", "hanasu", "speak", "verb", "A1", "私は明日話します。", "I will speak tomorrow.", "verbs"],
  ["ja-vocab-verbs-08", "聞く", "kiku", "listen", "verb", "A1", "私は明日聞きます。", "I will listen tomorrow.", "verbs"],
  ["ja-vocab-verbs-09", "読む", "yomu", "read", "verb", "A1", "私は明日読みます。", "I will read tomorrow.", "verbs"],
  ["ja-vocab-verbs-10", "書く", "kaku", "write", "verb", "A1", "私は明日書きます。", "I will write tomorrow.", "verbs"],
  ["ja-vocab-verbs-11", "学ぶ", "manabu", "learn", "verb", "A1", "私は明日学びます。", "I will learn tomorrow.", "verbs"],
  ["ja-vocab-verbs-12", "教える", "oshieru", "teach", "verb", "A1", "私は明日教えます。", "I will teach tomorrow.", "verbs"],
  ["ja-vocab-verbs-13", "働く", "hataraku", "work", "verb", "A1", "私は明日働きます。", "I will work tomorrow.", "verbs"],
  ["ja-vocab-verbs-14", "住む", "sumu", "live", "verb", "A2", "私は明日住みます。", "I will live tomorrow.", "verbs"],
  ["ja-vocab-verbs-15", "望む", "nozomu", "want", "verb", "A2", "私は明日望みます。", "I will want tomorrow.", "verbs"],
  ["ja-vocab-verbs-16", "求める", "motomeru", "need", "verb", "A2", "私は明日求めます。", "I will need tomorrow.", "verbs"],
  ["ja-vocab-verbs-17", "買う", "kau", "buy", "verb", "A2", "私は明日買います。", "I will buy tomorrow.", "verbs"],
  ["ja-vocab-verbs-18", "売る", "uru", "sell", "verb", "A2", "私は明日売ります。", "I will sell tomorrow.", "verbs"],
  ["ja-vocab-verbs-19", "開ける", "akeru", "open", "verb", "A2", "私は明日開けます。", "I will open tomorrow.", "verbs"],
  ["ja-vocab-verbs-20", "閉める", "shimeru", "close", "verb", "A2", "私は明日閉めます。", "I will close tomorrow.", "verbs"],
  ["ja-vocab-verbs-21", "歩く", "aruku", "walk", "verb", "A2", "私は明日歩きます。", "I will walk tomorrow.", "verbs"],
  ["ja-vocab-verbs-22", "走る", "hashiru", "run", "verb", "B1", "私は明日走ります。", "I will run tomorrow.", "verbs"],
  ["ja-vocab-verbs-23", "寝る", "neru", "sleep", "verb", "B1", "私は明日寝ます。", "I will sleep tomorrow.", "verbs"],
  ["ja-vocab-verbs-24", "起きる", "okiru", "wake up", "verb", "B1", "私は明日起きます。", "I will wake up tomorrow.", "verbs"],
  ["ja-vocab-verbs-25", "見る", "miru", "see", "verb", "B1", "私は明日見ます。", "I will see tomorrow.", "verbs"],
  ["ja-vocab-verbs-26", "聞く", "kiku", "hear", "verb", "B1", "私は明日聞きます。", "I will hear tomorrow.", "verbs"],
  ["ja-vocab-verbs-27", "知る", "shiru", "know", "verb", "B1", "私は明日知ります。", "I will know tomorrow.", "verbs"],
  ["ja-vocab-verbs-28", "思う", "omou", "think", "verb", "B1", "私は明日思います。", "I will think tomorrow.", "verbs"],
  ["ja-vocab-verbs-29", "助ける", "tasukeru", "help", "verb", "B2", "私は明日助けます。", "I will help tomorrow.", "verbs"],
  ["ja-vocab-verbs-30", "聞く", "kiku", "ask", "verb", "B2", "私は明日聞きます。", "I will ask tomorrow.", "verbs"],
  ["ja-vocab-verbs-31", "あげる", "ageru", "give", "verb", "B2", "私は明日あげます。", "I will give tomorrow.", "verbs"],
  ["ja-vocab-verbs-32", "取る", "toru", "take", "verb", "B2", "私は明日取ります。", "I will take tomorrow.", "verbs"],
  ["ja-vocab-verbs-33", "作る", "tsukuru", "make", "verb", "B2", "私は明日作ります。", "I will make tomorrow.", "verbs"],
  ["ja-vocab-verbs-34", "遊ぶ", "asobu", "play", "verb", "C1", "私は明日遊びます。", "I will play tomorrow.", "verbs"],
  ["ja-vocab-verbs-35", "旅行する", "ryokō suru", "travel", "verb", "C1", "私は明日旅行します。", "I will travel tomorrow.", "verbs"],
  ["ja-vocab-verbs-36", "覚える", "oboeru", "remember", "verb", "C1", "私は明日覚えます。", "I will remember tomorrow.", "verbs"],
  ["ja-vocab-adjectives-01", "大きい", "ōkii", "big", "adjective", "A1", "これはとても大きいです。", "This is very big.", "adjectives"],
  ["ja-vocab-adjectives-02", "小さい", "chiisai", "small", "adjective", "A1", "これはとても小さいです。", "This is very small.", "adjectives"],
  ["ja-vocab-adjectives-03", "新しい", "atarashii", "new", "adjective", "A1", "これはとても新しいです。", "This is very new.", "adjectives"],
  ["ja-vocab-adjectives-04", "古い", "furui", "old", "adjective", "A1", "これはとても古いです。", "This is very old.", "adjectives"],
  ["ja-vocab-adjectives-05", "良い", "yoi", "good", "adjective", "A1", "これはとても良いです。", "This is very good.", "adjectives"],
  ["ja-vocab-adjectives-06", "悪い", "warui", "bad", "adjective", "A1", "これはとても悪いです。", "This is very bad.", "adjectives"],
  ["ja-vocab-adjectives-07", "美しい", "utsukushii", "beautiful", "adjective", "A1", "これはとても美しいです。", "This is very beautiful.", "adjectives"],
  ["ja-vocab-adjectives-08", "速い", "hayai", "fast", "adjective", "A1", "これはとても速いです。", "This is very fast.", "adjectives"],
  ["ja-vocab-adjectives-09", "遅い", "osoi", "slow", "adjective", "A1", "これはとても遅いです。", "This is very slow.", "adjectives"],
  ["ja-vocab-adjectives-10", "簡単", "kantan", "easy", "adjective", "A2", "これはとても簡単です。", "This is very easy.", "adjectives"],
  ["ja-vocab-adjectives-11", "難しい", "muzukashii", "difficult", "adjective", "A2", "これはとても難しいです。", "This is very difficult.", "adjectives"],
  ["ja-vocab-adjectives-12", "大切", "taisetsu", "important", "adjective", "A2", "これはとても大切です。", "This is very important.", "adjectives"],
  ["ja-vocab-adjectives-13", "熱い", "atsui", "hot", "adjective", "A2", "これはとても熱いです。", "This is very hot.", "adjectives"],
  ["ja-vocab-adjectives-14", "寒い", "samui", "cold", "adjective", "A2", "これはとても寒いです。", "This is very cold.", "adjectives"],
  ["ja-vocab-adjectives-15", "暖かい", "atatakai", "warm", "adjective", "B1", "これはとても暖かいです。", "This is very warm.", "adjectives"],
  ["ja-vocab-adjectives-16", "若い", "wakai", "young", "adjective", "B1", "これはとても若いです。", "This is very young.", "adjectives"],
  ["ja-vocab-adjectives-17", "強い", "tsuyoi", "strong", "adjective", "B1", "これはとても強いです。", "This is very strong.", "adjectives"],
  ["ja-vocab-adjectives-18", "弱い", "yowai", "weak", "adjective", "B1", "これはとても弱いです。", "This is very weak.", "adjectives"],
  ["ja-vocab-adjectives-19", "裕福", "yūfuku", "rich", "adjective", "B1", "これはとても裕福です。", "This is very rich.", "adjectives"],
  ["ja-vocab-adjectives-20", "貧しい", "mazushii", "poor", "adjective", "B2", "これはとても貧しいです。", "This is very poor.", "adjectives"],
  ["ja-vocab-adjectives-21", "きれい", "kirei", "clean", "adjective", "B2", "これはとてもきれいです。", "This is very clean.", "adjectives"],
  ["ja-vocab-adjectives-22", "汚い", "kitanai", "dirty", "adjective", "B2", "これはとても汚いです。", "This is very dirty.", "adjectives"],
  ["ja-vocab-adjectives-23", "近い", "chikai", "near", "adjective", "C1", "これはとても近いです。", "This is very near.", "adjectives"],
  ["ja-vocab-adjectives-24", "遠い", "tōi", "far", "adjective", "C1", "これはとても遠いです。", "This is very far.", "adjectives"],
  ["ja-vocab-work-21", "説明責任", "setsumei sekinin", "accountability", "noun", "C2", "説明責任は社会の信頼を強めます。", "Accountability strengthens public trust.", "work"],
  ["ja-vocab-work-22", "合意形成", "gōi keisei", "consensus building", "noun", "C2", "数か月の交渉を経て合意形成に至りました。", "After months of negotiation, they reached a consensus.", "work"],
  ["ja-vocab-work-23", "守秘義務", "shuhi gimu", "duty of confidentiality", "noun", "C2", "彼女は守秘義務を厳格に守りました。", "She strictly observed her duty of confidentiality.", "work"],
  ["ja-vocab-work-24", "最終期限", "saishū kigen", "final, strict deadline", "noun", "C2", "最終期限は金曜日です。", "The final deadline is Friday.", "work"],
  ["ja-vocab-verbs-37", "当たり前だと思う", "atarimae da to omou", "to take for granted", "verb", "C2", "彼の支援を当たり前だと思ってはいけません。", "Do not take his support for granted.", "verbs"],
  ["ja-vocab-verbs-38", "言葉を濁す", "kotoba o nigosu", "to hedge one's words; to be evasive", "verb", "C2", "彼は答えに窮して言葉を濁しました。", "Stuck for an answer, he hedged his words.", "verbs"],
  ["ja-vocab-verbs-39", "なしで済ませる", "nashi de sumaseru", "to do without", "verb", "C2", "その手続きはなしで済ませられます。", "We can do without that procedure.", "verbs"],
  ["ja-vocab-verbs-40", "遵守する", "junshu suru", "to comply with; to abide by", "verb", "C2", "合意事項を遵守しなければなりません。", "We must abide by what was agreed.", "verbs"],
  ["ja-vocab-adjectives-25", "避けられない", "sakerarenai", "unavoidable; inescapable", "adjective", "C2", "それは避けられない責任です。", "That is an unavoidable responsibility.", "adjectives"],
  ["ja-vocab-adjectives-26", "詳細な", "shōsai na", "detailed", "adjective", "C2", "彼女は詳細な報告書を提出しました。", "She submitted a detailed report.", "adjectives"],
  ["ja-vocab-adjectives-27", "法外な", "hōgai na", "exorbitant; excessive", "adjective", "C2", "その費用は法外なものでした。", "The cost was exorbitant.", "adjectives"],
  ["ja-vocab-adjectives-28", "心温まる", "kokoro atatamaru", "heartwarming", "adjective", "C2", "彼は心温まる幼少期の思い出を大切にしています。", "He treasures a heartwarming memory of his childhood.", "adjectives"],
  ["ja-vocab-emotions-15", "郷愁", "kyōshū", "nostalgia; longing for home", "noun", "C2", "彼女は故郷への郷愁を感じています。", "She feels a longing for her homeland.", "emotions"],
  ["ja-vocab-emotions-16", "平穏", "heion", "tranquility; peace of mind", "noun", "C2", "彼は騒音から離れて平穏を求めました。", "He sought tranquility away from the noise.", "emotions"],
  ["ja-vocab-emotions-17", "違和感", "iwakan", "sense of unease; incongruity", "noun", "C2", "その知らせに強い違和感を覚えました。", "The news gave her a strong sense of unease.", "emotions"],
  ["ja-vocab-emotions-18", "歓喜", "kanki", "jubilation; elation", "noun", "C2", "その知らせは歓喜をもって迎えられました。", "The news was received with jubilation.", "emotions"],
];
const vocab: Vocab[] = vocabRows.map(([id, word, roman, meaning, pos, level, example, exampleEn, category]) => ({
  id, word, ...(roman ? { roman } : {}), meaning, pos, level, example, exampleEn, category,
}));

// [id, text, roman, meaning, situation, level]
type PhraseRow = [string, string, string, string, string, string];
const phraseRows: PhraseRow[] = [
  ["ja-phrase-01", "こんにちは！お元気ですか？", "Konnichiwa! Ogenki desu ka?", "Hello, how are you?", "greeting", "A1"],
  ["ja-phrase-02", "元気です、ありがとう。", "Genki desu, arigatō.", "I am fine, thank you.", "greeting", "A1"],
  ["ja-phrase-03", "お名前は何ですか？", "Onamae wa nan desu ka?", "What is your name?", "introductions", "A1"],
  ["ja-phrase-04", "私の名前はアナです。", "Watashi no namae wa Ana desu.", "My name is Ana.", "introductions", "A1"],
  ["ja-phrase-05", "どちらの出身ですか？", "Dochira no shusshin desu ka?", "Where are you from?", "introductions", "A1"],
  ["ja-phrase-06", "カナダ出身です。", "Kanada shusshin desu.", "I am from Canada.", "introductions", "A1"],
  ["ja-phrase-07", "英語を話しますか？", "Eigo o hanashimasu ka?", "Do you speak English?", "language", "A1"],
  ["ja-phrase-08", "少し話します。", "Sukoshi hanashimasu.", "I speak a little.", "language", "A1"],
  ["ja-phrase-09", "わかりません。", "Wakarimasen.", "I do not understand.", "language", "A1"],
  ["ja-phrase-10", "もう一度言ってください。", "Mō ichido itte kudasai.", "Can you repeat that, please?", "language", "A2"],
  ["ja-phrase-11", "これはいくらですか？", "Kore wa ikura desu ka?", "How much does this cost?", "shopping", "A1"],
  ["ja-phrase-12", "高すぎます。", "Takasugimasu.", "That is too expensive.", "shopping", "A2"],
  ["ja-phrase-13", "コーヒーをください。", "Kōhī o kudasai.", "I would like a coffee, please.", "cafe", "A1"],
  ["ja-phrase-14", "お会計をお願いします。", "Okaikei o onegai shimasu.", "The bill, please.", "restaurant", "A1"],
  ["ja-phrase-15", "トイレはどこですか？", "Toire wa doko desu ka?", "Where is the bathroom?", "directions", "A1"],
  ["ja-phrase-16", "駅はどこですか？", "Eki wa doko desu ka?", "Where is the train station?", "directions", "A1"],
  ["ja-phrase-17", "角を左に曲がってください。", "Kado o hidari ni magatte kudasai.", "Turn left at the corner.", "directions", "A2"],
  ["ja-phrase-18", "まっすぐ行ってください。", "Massugu itte kudasai.", "Go straight ahead.", "directions", "A2"],
  ["ja-phrase-19", "助けが必要です。", "Tasuke ga hitsuyō desu.", "I need help.", "emergency", "A1"],
  ["ja-phrase-20", "医者を呼んでください。", "Isha o yonde kudasai.", "Call a doctor, please.", "emergency", "A2"],
  ["ja-phrase-21", "予約があります。", "Yoyaku ga arimasu.", "I have a reservation.", "hotel", "A2"],
  ["ja-phrase-22", "朝ご飯は何時ですか？", "Asagohan wa nanji desu ka?", "What time is breakfast?", "hotel", "A2"],
  ["ja-phrase-23", "市内中心部までの切符をください。", "Shinai chūshinbu made no kippu o kudasai.", "A ticket to the city center, please.", "transport", "A2"],
  ["ja-phrase-24", "バスは何時に出ますか？", "Basu wa nanji ni demasu ka?", "When does the bus leave?", "transport", "A2"],
  ["ja-phrase-25", "道に迷いました。", "Michi ni mayoimashita.", "I am lost.", "travel", "A2"],
  ["ja-phrase-26", "地図で見せてください。", "Chizu de misete kudasai.", "Can you show me on the map?", "travel", "A2"],
  ["ja-phrase-27", "今何時ですか？", "Ima nanji desu ka?", "What time is it?", "time", "A1"],
  ["ja-phrase-28", "また明日。", "Mata ashita.", "See you tomorrow.", "farewell", "A1"],
  ["ja-phrase-29", "お誕生日おめでとう！", "Otanjōbi omedetō!", "Happy birthday!", "celebration", "A1"],
  ["ja-phrase-30", "おめでとうございます！", "Omedetō gozaimasu!", "Congratulations!", "celebration", "A2"],
  ["ja-phrase-31", "遅れてすみません。", "Okurete sumimasen.", "I am sorry I am late.", "apology", "A2"],
  ["ja-phrase-32", "問題ありません。", "Mondai arimasen.", "No problem at all.", "apology", "A1"],
  ["ja-phrase-33", "同感です。", "Dōkan desu.", "I agree with you.", "opinion", "B1"],
  ["ja-phrase-34", "私の意見では、場合によります。", "Watashi no iken de wa, baai ni yorimasu.", "In my opinion, it depends.", "opinion", "B1"],
  ["ja-phrase-35", "来週会えますか？", "Raishū aemasu ka?", "Could we meet next week?", "work", "B1"],
  ["ja-phrase-36", "メールを送ります。", "Mēru o okurimasu.", "I will send you an email.", "work", "B1"],
  ["ja-phrase-37", "二年間勉強しています。", "Ninenkan benkyō shite imasu.", "I have been learning for two years.", "language", "B1"],
  ["ja-phrase-38", "練習が上達の道です。", "Renshū ga jōtatsu no michi desu.", "Practice makes progress.", "motivation", "B1"],
  ["ja-phrase-39", "土砂降りです。", "Doshaburi desu.", "It is raining cats and dogs.", "weather", "B2"],
  ["ja-phrase-40", "遅くてもしないよりましです。", "Osokute mo shinai yori mashi desu.", "Better late than never.", "wisdom", "B2"],
  ["ja-phrase-41", "行動は言葉より雄弁です。", "Kōdō wa kotoba yori yūben desu.", "Actions speak louder than words.", "wisdom", "C1"],
  ["ja-phrase-42", "知識は力です。", "Chishiki wa chikara desu.", "Knowledge is power.", "wisdom", "C1"],
  ["ja-phrase-43", "結局のところ、事実がすべてを物語っています。", "Kekkyoku no tokoro, jijitsu ga subete o monogatte imasu.", "At the end of the day, the facts speak for themselves.", "wisdom", "C2"],
  ["ja-phrase-44", "大げさに考えず、全体像を見失わないようにしましょう。", "Ōgesa ni kangaezu, zentaizō o miushinawanai yō ni shimashō.", "Let us not exaggerate and lose sight of the bigger picture.", "opinion", "C2"],
];
const phrases: Phrase[] = phraseRows.map(([id, text, roman, meaning, situation, level]) => ({
  id, text, ...(roman ? { roman } : {}), meaning, situation, level,
}));

export const ja: LanguagePack = {
  code: "ja",
  name: "Japanese",
  nativeName: "日本語",
  flagLabel: "Japan",
  family: "Japonic",
  speakers: "About 125 million speakers worldwide",
  script: "Kanji, hiragana and katakana",
  greeting: "こんにちは！お元気ですか？",
  vocab,
  phrases,
  grammar: [
 {
  "id": "ja-grammar-01",
  "title": "Particles wa and ga",
  "level": "A1",
  "rule": "Wa marks topic, ga marks subject/new information: watashi wa gakusei desu.",
  "why": "The topic-comment structure organizes Japanese discourse.",
  "examples": [
   {
    "text": "私は学生です。",
    "meaning": "I am a student."
   },
   {
    "text": "猫がいます。",
    "meaning": "There is a cat."
   },
   {
    "text": "今日は暑いです。",
    "meaning": "Today is hot."
   }
  ],
  "mistakes": [
   "Using ga for every subject.",
   "Dropping wa in formal writing."
  ],
  "culture": "Omitting known subjects is natural and polite.",
  "practice": [
   {
    "prompt": "私___先生です。",
    "answer": "は",
    "choices": [
     "は",
     "がの",
     "をの"
    ]
   },
   {
    "prompt": "犬___います。",
    "answer": "が",
    "choices": [
     "が",
     "はの",
     "にの"
    ]
   },
   {
    "prompt": "今日___雨です。",
    "answer": "は",
    "choices": [
     "は",
     "をの",
     "がの"
    ]
   }
  ]
 },
 {
  "id": "ja-grammar-02",
  "title": "Desu and masu politeness",
  "level": "A1",
  "rule": "Desu ends noun/adjective sentences; masu ends polite verbs.",
  "why": "Politeness levels shape every interaction.",
  "examples": [
   {
    "text": "これは本です。",
    "meaning": "This is a book."
   },
   {
    "text": "毎日勉強します。",
    "meaning": "I study every day."
   },
   {
    "text": "明日行きます。",
    "meaning": "I will go tomorrow."
   }
  ],
  "mistakes": [
   "Mixing casual and polite randomly.",
   "Adding desu after verb masu forms."
  ],
  "culture": "Bowing depth mirrors verbal politeness.",
  "practice": [
   {
    "prompt": "これは水___。",
    "answer": "です",
    "choices": [
     "です",
     "ますの",
     "だの"
    ]
   },
   {
    "prompt": "私は毎日読み___。",
    "answer": "ます",
    "choices": [
     "ます",
     "ですの",
     "だの"
    ]
   },
   {
    "prompt": "彼は先生___。",
    "answer": "です",
    "choices": [
     "です",
     "ますの",
     "するの"
    ]
   }
  ]
 },
 {
  "id": "ja-grammar-03",
  "title": "Counters",
  "level": "A1",
  "rule": "Count with counters: hitotsu, futatsu for things; nin for people.",
  "why": "The counter chosen reveals what kind of thing is counted.",
  "examples": [
   {
    "text": "りんごを三つください。",
    "meaning": "Three apples, please."
   },
   {
    "text": "学生が五人います。",
    "meaning": "There are five students."
   },
   {
    "text": "本を二冊買いました。",
    "meaning": "I bought two books."
   }
  ],
  "mistakes": [
   "Using plain numbers for objects.",
   "Wrong counter for flat objects."
  ],
  "culture": "Shops wrap purchases with care, a form of omotenashi.",
  "practice": [
   {
    "prompt": "りんごを三___ください。",
    "answer": "つ",
    "choices": [
     "つ",
     "人の",
     "冊の"
    ]
   },
   {
    "prompt": "先生が二___います。",
    "answer": "人",
    "choices": [
     "人",
     "つの",
     "本の"
    ]
   },
   {
    "prompt": "本を一___読みました。",
    "answer": "冊",
    "choices": [
     "冊",
     "つの",
     "人の"
    ]
   }
  ]
 },
 {
  "id": "ja-grammar-04",
  "title": "Te-form connections",
  "level": "A2",
  "rule": "Te-form links actions and requests: tabete kudasai, please eat.",
  "why": "It is the Swiss army knife of Japanese grammar.",
  "examples": [
   {
    "text": "座ってください。",
    "meaning": "Please sit down."
   },
   {
    "text": "朝ご飯を食べて、学校へ行きます。",
    "meaning": "I eat breakfast and go to school."
   },
   {
    "text": "窓を開けてもいいですか？",
    "meaning": "May I open the window?"
   }
  ],
  "mistakes": [
   "Using dictionary form before kudasai.",
   "Irregular te-forms of iku (itte). "
  ],
  "culture": "Soft requests with te-form plus sumimasen ease refusals.",
  "practice": [
   {
    "prompt": "ここに座っ___ください。",
    "answer": "て",
    "choices": [
     "て",
     "たの",
     "るの"
    ]
   },
   {
    "prompt": "食ベ___から行きます。",
    "answer": "て",
    "choices": [
     "て",
     "るの",
     "たの"
    ]
   },
   {
    "prompt": "開け___もいいですか？",
    "answer": "て",
    "choices": [
     "て",
     "るの",
     "たの"
    ]
   }
  ]
 },
 {
  "id": "ja-grammar-05",
  "title": "Past tense",
  "level": "A2",
  "rule": "Polite past is mashita/desu past deshita; plain past ends in ta.",
  "why": "Tense is simple; aspect carries nuance.",
  "examples": [
   {
    "text": "昨日映画を見ました。",
    "meaning": "I watched a film yesterday."
   },
   {
    "text": "天気は良かったです。",
    "meaning": "The weather was good."
   },
   {
    "text": "彼は学生でした。",
    "meaning": "He was a student."
   }
  ],
  "mistakes": [
   "Using present with yesterday.",
   "Confusing katta adjective past."
  ],
  "culture": "Seasonal greetings in letters mention weather first.",
  "practice": [
   {
    "prompt": "昨日買い物をし___。",
    "answer": "ました",
    "choices": [
     "ました",
     "ますの",
     "するの"
    ]
   },
   {
    "prompt": "昨日は寒___です。",
    "answer": "かった",
    "choices": [
     "かった",
     "いの",
     "くての"
    ]
   },
   {
    "prompt": "彼女は先生___。",
    "answer": "でした",
    "choices": [
     "でした",
     "ですの",
     "ますの"
    ]
   }
  ]
 },
 {
  "id": "ja-grammar-06",
  "title": "I-adjectives and na-adjectives",
  "level": "A2",
  "rule": "I-adjectives conjugate (takai, takakatta); na-adjectives take na before nouns.",
  "why": "Two adjective families behave differently.",
  "examples": [
   {
    "text": "大きい家",
    "meaning": "a big house"
   },
   {
    "text": "静かな町",
    "meaning": "a quiet town"
   },
   {
    "text": "この本は面白かったです。",
    "meaning": "This book was interesting."
   }
  ],
  "mistakes": [
   "Adding na after i-adjectives.",
   "Saying kirei-i for pretty."
  ],
  "culture": "Aesthetic words like shizuka carry cultural weight.",
  "practice": [
   {
    "prompt": "___町",
    "answer": "静かな",
    "choices": [
     "静かな",
     "静かい",
     "静かの"
    ]
   },
   {
    "prompt": "___家",
    "answer": "大きい",
    "choices": [
     "大きい",
     "大きいの",
     "大きなの"
    ]
   },
   {
    "prompt": "昨日は暑___です。",
    "answer": "かった",
    "choices": [
     "かった",
     "いの",
     "くての"
    ]
   }
  ]
 },
 {
  "id": "ja-grammar-07",
  "title": "Potential form",
  "level": "B1",
  "rule": "Potential verbs: hanaseru, taberareru, dekiru express ability.",
  "why": "Ability and permission share forms contextually.",
  "examples": [
   {
    "text": "日本語が話せます。",
    "meaning": "I can speak Japanese."
   },
   {
    "text": "漢字が読めます。",
    "meaning": "I can read kanji."
   },
   {
    "text": "明日来られますか？",
    "meaning": "Can you come tomorrow?"
   }
  ],
  "mistakes": [
   "Using ga/wo confusion with potentials.",
   "Shortened ra-nuki forms in formal speech."
  ],
  "culture": "Modesty about ability is socially valued.",
  "practice": [
   {
    "prompt": "私は泳___ます。",
    "answer": "げ",
    "choices": [
     "げ",
     "ぐの",
     "いだの"
    ]
   },
   {
    "prompt": "漢字が読___ます。",
    "answer": "め",
    "choices": [
     "め",
     "むの",
     "んだの"
    ]
   },
   {
    "prompt": "ピアノが弾___ます。",
    "answer": "け",
    "choices": [
     "け",
     "くの",
     "いたの"
    ]
   }
  ]
 },
 {
  "id": "ja-grammar-08",
  "title": "Giving and receiving",
  "level": "B1",
  "rule": "Ageru, kureru, morau encode direction and social perspective.",
  "why": "Gifts and favors flow through these verbs.",
  "examples": [
   {
    "text": "友達に本をあげました。",
    "meaning": "I gave a book to my friend."
   },
   {
    "text": "先生が教えてくれました。",
    "meaning": "The teacher kindly taught me."
   },
   {
    "text": "母から手紙をもらいました。",
    "meaning": "I received a letter from my mother."
   }
  ],
  "mistakes": [
   "Using ageru for things received by speaker.",
   "Forgetting perspective with kureru."
  ],
  "culture": "Gift-giving seasons ochugen and oseibo structure the year.",
  "practice": [
   {
    "prompt": "私は友達に花を___ました。",
    "answer": "あげ",
    "choices": [
     "あげ",
     "くれの",
     "もらいの"
    ]
   },
   {
    "prompt": "友達が手伝って___ました。",
    "answer": "くれ",
    "choices": [
     "くれ",
     "あげの",
     "もらいの"
    ]
   },
   {
    "prompt": "私は先生から本を___ました。",
    "answer": "もらい",
    "choices": [
     "もらい",
     "あげの",
     "くれの"
    ]
   }
  ]
 },
 {
  "id": "ja-grammar-09",
  "title": "Conditionals tara, ba, to",
  "level": "B1",
  "rule": "Tara is general if/when; ba is hypothetical; to is natural result.",
  "why": "Three conditionals divide certainty and timing.",
  "examples": [
   {
    "text": "雨が降ったら、家にいます。",
    "meaning": "If it rains, I will stay home."
   },
   {
    "text": "安ければ買います。",
    "meaning": "If it is cheap, I will buy it."
   },
   {
    "text": "春になると暖かくなります。",
    "meaning": "When spring comes, it gets warm."
   }
  ],
  "mistakes": [
   "Using to for requests.",
   "Mixing ba with past events."
  ],
  "culture": "Cherry blossom forecasts trigger conditional plans nationwide.",
  "practice": [
   {
    "prompt": "時間があっ___、行きます。",
    "answer": "たら",
    "choices": [
     "たら",
     "ばの",
     "との"
    ]
   },
   {
    "prompt": "安けれ___買います。",
    "answer": "ば",
    "choices": [
     "ば",
     "たらの",
     "との"
    ]
   },
   {
    "prompt": "春になる___暖かいです。",
    "answer": "と",
    "choices": [
     "と",
     "ばの",
     "たらの"
    ]
   }
  ]
 },
 {
  "id": "ja-grammar-10",
  "title": "Keigo honorifics",
  "level": "B2",
  "rule": "Honorific and humble verbs elevate others and lower self: irassharu, mairu.",
  "why": "Business Japanese runs on keigo precision.",
  "examples": [
   {
    "text": "先生がいらっしゃいました。",
    "meaning": "The teacher has arrived (honorific)."
   },
   {
    "text": "私が参ります。",
    "meaning": "I will go (humble)."
   },
   {
    "text": "ご覧ください。",
    "meaning": "Please look (honorific)."
   }
  ],
  "mistakes": [
   "Using humble verbs for superiors.",
   "Double honorifics."
  ],
  "culture": "Customer service language is famously elaborate.",
  "practice": [
   {
    "prompt": "社長が___ました。",
    "answer": "いらっしゃい",
    "choices": [
     "いらっしゃい",
     "参りの",
     "行きの"
    ]
   },
   {
    "prompt": "私が明日___ます。",
    "answer": "参り",
    "choices": [
     "参り",
     "いらっしゃいの",
     "お行きの"
    ]
   },
   {
    "prompt": "こちらを___ください。",
    "answer": "ご覧",
    "choices": [
     "ご覧",
     "見ての",
     "拝見の"
    ]
   }
  ]
 },
 {
  "id": "ja-grammar-11",
  "title": "Passive and causative",
  "level": "B2",
  "rule": "Passive rareru and causative saseru reshape agency.",
  "why": "Both express social pressure and permission nuances.",
  "examples": [
   {
    "text": "先生に褒められました。",
    "meaning": "I was praised by the teacher."
   },
   {
    "text": "母は子供に野菜を食べさせます。",
    "meaning": "Mother makes her child eat vegetables."
   },
   {
    "text": "雨に降られました。",
    "meaning": "I got rained on."
   }
  ],
  "mistakes": [
   "Confusing passive with potential forms.",
   "Wrong particle for agent."
  ],
  "culture": "Indirectness often uses passive-like softening.",
  "practice": [
   {
    "prompt": "私は先生に褒め___ました。",
    "answer": "られ",
    "choices": [
     "られ",
     "させの",
     "るの"
    ]
   },
   {
    "prompt": "子供に本を読ま___ます。",
    "answer": "せ",
    "choices": [
     "せ",
     "れの",
     "るの"
    ]
   },
   {
    "prompt": "彼は友達に笑わ___ました。",
    "answer": "れ",
    "choices": [
     "れ",
     "せの",
     "るの"
    ]
   }
  ]
 },
 {
  "id": "ja-grammar-12",
  "title": "Nominalizers koto and no",
  "level": "C1",
  "rule": "Koto/no turn clauses into nouns: oyogu koto ga suki desu.",
  "why": "Abstract discussion depends on nominalization.",
  "examples": [
   {
    "text": "泳ぐことが好きです。",
    "meaning": "I like swimming."
   },
   {
    "text": "彼が来るのを知っています。",
    "meaning": "I know that he is coming."
   },
   {
    "text": "勉強することは大切です。",
    "meaning": "Studying is important."
   }
  ],
  "mistakes": [
   "Using koto with perception verbs where no fits.",
   "Dropping nominalizer before ga suki."
  ],
  "culture": "Essays prize balanced nominalized style.",
  "practice": [
   {
    "prompt": "歌う___が好きです。",
    "answer": "こと",
    "choices": [
     "こと",
     "ものの",
     "ところの"
    ]
   },
   {
    "prompt": "彼女が笑う___が見えます。",
    "answer": "の",
    "choices": [
     "の",
     "ことの",
     "ものの"
    ]
   },
   {
    "prompt": "読む___は楽しいです。",
    "answer": "こと",
    "choices": [
     "こと",
     "ものの",
     "ところの"
    ]
   }
  ]
 }
],
  dialogues: [
 {
  "id": "ja-dialogue-01",
  "title": "At the Cafe",
  "scenario": "Ordering drinks",
  "level": "A1",
  "lines": [
   {
    "speaker": "さくら",
    "text": "こんにちは！何になさいますか？",
    "meaning": "Hello! What would you like?"
   },
   {
    "speaker": "健",
    "text": "ミルク入りコーヒーをください。",
    "meaning": "A coffee with milk, please."
   },
   {
    "speaker": "さくら",
    "text": "他に何か？",
    "meaning": "Anything else?"
   },
   {
    "speaker": "健",
    "text": "ケーキもください。",
    "meaning": "A piece of cake too, please."
   },
   {
    "speaker": "さくら",
    "text": "どうぞ。召し上がれ！",
    "meaning": "Here you are. Enjoy!"
   },
   {
    "speaker": "健",
    "text": "ありがとうございます。",
    "meaning": "Thank you very much."
   }
  ]
 },
 {
  "id": "ja-dialogue-02",
  "title": "Asking Directions",
  "scenario": "Finding the station",
  "level": "A1",
  "lines": [
   {
    "speaker": "さくら",
    "text": "すみません、駅はどこですか？",
    "meaning": "Excuse me, where is the station?"
   },
   {
    "speaker": "健",
    "text": "まっすぐ行って、左に曲がってください。",
    "meaning": "Go straight, then turn left."
   },
   {
    "speaker": "さくら",
    "text": "ここから遠いですか？",
    "meaning": "Is it far from here?"
   },
   {
    "speaker": "健",
    "text": "いいえ、歩いて五分くらいです。",
    "meaning": "No, about five minutes on foot."
   },
   {
    "speaker": "さくら",
    "text": "助けてくれてありがとう。",
    "meaning": "Thank you for your help."
   },
   {
    "speaker": "健",
    "text": "どういたしまして。良い旅を！",
    "meaning": "You are welcome. Good trip!"
   }
  ]
 },
 {
  "id": "ja-dialogue-03",
  "title": "At the Hotel",
  "scenario": "Checking in",
  "level": "A2",
  "lines": [
   {
    "speaker": "さくら",
    "text": "こんばんは、予約があります。",
    "meaning": "Good evening, I have a reservation."
   },
   {
    "speaker": "健",
    "text": "お名前をお願いします。",
    "meaning": "Your name, please?"
   },
   {
    "speaker": "さくら",
    "text": "アナ・ガルシア、二泊です。",
    "meaning": "Ana Garcia, for two nights."
   },
   {
    "speaker": "健",
    "text": "鍵です、十二号室です。",
    "meaning": "Here is your key, room twelve."
   },
   {
    "speaker": "さくら",
    "text": "朝ご飯は何時ですか？",
    "meaning": "What time is breakfast?"
   },
   {
    "speaker": "健",
    "text": "七時から十時までです。おやすみなさい！",
    "meaning": "From seven to ten. Sleep well!"
   }
  ]
 },
 {
  "id": "ja-dialogue-04",
  "title": "At the Market",
  "scenario": "Buying fruit",
  "level": "A2",
  "lines": [
   {
    "speaker": "さくら",
    "text": "りんごはいくらですか？",
    "meaning": "How much are the apples?"
   },
   {
    "speaker": "健",
    "text": "一キロ二ユーロです。",
    "meaning": "Two euros per kilo."
   },
   {
    "speaker": "さくら",
    "text": "一キロください。",
    "meaning": "I will take one kilo, please."
   },
   {
    "speaker": "健",
    "text": "今日他に何か？",
    "meaning": "Anything else today?"
   },
   {
    "speaker": "さくら",
    "text": "以上です、ありがとう。",
    "meaning": "That is all, thank you."
   },
   {
    "speaker": "健",
    "text": "お釣りです。",
    "meaning": "Here is your change."
   }
  ]
 },
 {
  "id": "ja-dialogue-05",
  "title": "Making Plans",
  "scenario": "Weekend plans",
  "level": "A2",
  "lines": [
   {
    "speaker": "さくら",
    "text": "今週末何をしますか？",
    "meaning": "What are you doing this weekend?"
   },
   {
    "speaker": "健",
    "text": "姉を訪ねます。",
    "meaning": "I am visiting my sister."
   },
   {
    "speaker": "さくら",
    "text": "日曜日に夕食を一緒にどうですか？",
    "meaning": "Would you like to have dinner on Sunday?"
   },
   {
    "speaker": "健",
    "text": "はい、素敵ですね。",
    "meaning": "Yes, that sounds wonderful."
   },
   {
    "speaker": "さくら",
    "text": "七時に会いましょうか？",
    "meaning": "Shall we meet at seven?"
   },
   {
    "speaker": "健",
    "text": "完璧です、また後で。",
    "meaning": "Perfect, see you then."
   }
  ]
 },
 {
  "id": "ja-dialogue-06",
  "title": "At the Doctor",
  "scenario": "Feeling ill",
  "level": "B1",
  "lines": [
   {
    "speaker": "さくら",
    "text": "どうしましたか？",
    "meaning": "What seems to be the problem?"
   },
   {
    "speaker": "健",
    "text": "昨日から頭が痛いです。",
    "meaning": "I have had a headache since yesterday."
   },
   {
    "speaker": "さくら",
    "text": "熱がありますか？",
    "meaning": "Do you have a fever?"
   },
   {
    "speaker": "健",
    "text": "少しあります、疲れています。",
    "meaning": "A little, and I feel tired."
   },
   {
    "speaker": "さくら",
    "text": "休んで、水をたくさん飲んでください。",
    "meaning": "Rest and drink plenty of water."
   },
   {
    "speaker": "健",
    "text": "ありがとうございます、先生。",
    "meaning": "Thank you, doctor."
   }
  ]
 },
 {
  "id": "ja-dialogue-07",
  "title": "Job Interview",
  "scenario": "Talking about experience",
  "level": "B1",
  "lines": [
   {
    "speaker": "さくら",
    "text": "経験について教えてください。",
    "meaning": "Tell me about your experience."
   },
   {
    "speaker": "健",
    "text": "三年間販売の仕事をしています。",
    "meaning": "I have worked in sales for three years."
   },
   {
    "speaker": "さくら",
    "text": "なぜこの仕事が欲しいのですか？",
    "meaning": "Why do you want this job?"
   },
   {
    "speaker": "健",
    "text": "お客様の問題解決を手伝うのが好きです。",
    "meaning": "I enjoy helping customers solve problems."
   },
   {
    "speaker": "さくら",
    "text": "いつから始められますか？",
    "meaning": "When could you start?"
   },
   {
    "speaker": "健",
    "text": "来週の月曜日から始められます。",
    "meaning": "I could start next Monday."
   }
  ]
 },
 {
  "id": "ja-dialogue-08",
  "title": "Renting an Apartment",
  "scenario": "Viewing a flat",
  "level": "B2",
  "lines": [
   {
    "speaker": "さくら",
    "text": "アパートには寝室が二つあります。",
    "meaning": "The apartment has two bedrooms."
   },
   {
    "speaker": "健",
    "text": "台所は含まれていますか？",
    "meaning": "Is the kitchen included?"
   },
   {
    "speaker": "さくら",
    "text": "はい、小さなバルコニーもあります。",
    "meaning": "Yes, and there is a small balcony."
   },
   {
    "speaker": "健",
    "text": "月額家賃はいくらですか？",
    "meaning": "How much is the monthly rent?"
   },
   {
    "speaker": "さくら",
    "text": "八百、光熱費込みです。",
    "meaning": "Eight hundred, utilities included."
   },
   {
    "speaker": "健",
    "text": "いつ引っ越せますか？",
    "meaning": "When can I move in?"
   }
  ]
 }
],
  stories: [
 {
  "id": "ja-story-01",
  "title": "The Lost Key",
  "level": "A1",
  "paragraphs": [
   {
    "text": "マリアは学校の後、家へ歩きます。",
    "meaning": "Maria walks home after school."
   },
   {
    "text": "鞄を探しますが、鍵がありません。",
    "meaning": "She looks in her bag, but her key is not there."
   },
   {
    "text": "近所の人が笑顔でドアを開けます。",
    "meaning": "Her neighbor opens the door with a smile."
   },
   {
    "text": "マリアはありがとうと言って、温かいお茶を飲みます。",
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
  "id": "ja-story-02",
  "title": "A Trip to the Sea",
  "level": "A2",
  "paragraphs": [
   {
    "text": "去年の夏、トマスは家族と海へ旅行しました。",
    "meaning": "Last summer, Tomas traveled to the sea with his family."
   },
   {
    "text": "毎朝泳いで、新鮮な魚を食べました。",
    "meaning": "They swam every morning and ate fresh fish."
   },
   {
    "text": "ある夜、突然嵐が来ました。",
    "meaning": "One evening, a storm arrived suddenly."
   },
   {
    "text": "小さなカフェから雨を見て、笑いました。",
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
  "id": "ja-story-03",
  "title": "The Old Library",
  "level": "B1",
  "paragraphs": [
   {
    "text": "町の中心に古い図書館がありました。",
    "meaning": "In the center of the city stood an old library."
   },
   {
    "text": "毎週土曜日、エレナはそこで子供たちに物語を読みました。",
    "meaning": "Every Saturday, Elena read stories to children there."
   },
   {
    "text": "ある日、忘れられた本の中で手紙を見つけました。",
    "meaning": "One day she found a letter inside a forgotten book."
   },
   {
    "text": "手紙は物語を生かし続ける読者に感謝していました。",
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
  "id": "ja-story-04",
  "title": "The Mountain Guide",
  "level": "B2",
  "paragraphs": [
   {
    "text": "二十年間、ユスフは山々を通って旅行者を案内しました。",
    "meaning": "For twenty years, Yusuf guided travelers across the mountains."
   },
   {
    "text": "彼はすべての道、川、避難所を暗記していました。",
    "meaning": "He knew every path, river, and shelter by heart."
   },
   {
    "text": "霧が道を覆った時、彼は記憶を信じました。",
    "meaning": "When fog covered the trail, he trusted his memory."
   },
   {
    "text": "彼の落ち着いた声が皆を安全に家へ導きました。",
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
  "verb": "話す",
  "meaning": "to speak",
  "tense": "present polite",
  "forms": [
   {
    "person": "私",
    "form": "話します"
   },
   {
    "person": "あなた",
    "form": "話します"
   },
   {
    "person": "彼/彼女",
    "form": "話します"
   },
   {
    "person": "私たち",
    "form": "話します"
   },
   {
    "person": "あなたたち",
    "form": "話します"
   },
   {
    "person": "彼ら",
    "form": "話します"
   }
  ]
 },
 {
  "verb": "食べる",
  "meaning": "to eat",
  "tense": "present polite",
  "forms": [
   {
    "person": "私",
    "form": "食べます"
   },
   {
    "person": "あなた",
    "form": "食べます"
   },
   {
    "person": "彼/彼女",
    "form": "食べます"
   },
   {
    "person": "私たち",
    "form": "食べます"
   },
   {
    "person": "あなたたち",
    "form": "食べます"
   },
   {
    "person": "彼ら",
    "form": "食べます"
   }
  ]
 },
 {
  "verb": "いる",
  "meaning": "to be (animate)",
  "tense": "present polite",
  "forms": [
   {
    "person": "私",
    "form": "います"
   },
   {
    "person": "あなた",
    "form": "います"
   },
   {
    "person": "彼/彼女",
    "form": "います"
   },
   {
    "person": "私たち",
    "form": "います"
   },
   {
    "person": "あなたたち",
    "form": "います"
   },
   {
    "person": "彼ら",
    "form": "います"
   }
  ]
 },
 {
  "verb": "ある",
  "meaning": "to exist (inanimate)",
  "tense": "present polite",
  "forms": [
   {
    "person": "私",
    "form": "あります"
   },
   {
    "person": "あなた",
    "form": "あります"
   },
   {
    "person": "彼/彼女",
    "form": "あります"
   },
   {
    "person": "私たち",
    "form": "あります"
   },
   {
    "person": "あなたたち",
    "form": "あります"
   },
   {
    "person": "彼ら",
    "form": "あります"
   }
  ]
 },
 {
  "verb": "行く",
  "meaning": "to go",
  "tense": "present polite",
  "forms": [
   {
    "person": "私",
    "form": "行きます"
   },
   {
    "person": "あなた",
    "form": "行きます"
   },
   {
    "person": "彼/彼女",
    "form": "行きます"
   },
   {
    "person": "私たち",
    "form": "行きます"
   },
   {
    "person": "あなたたち",
    "form": "行きます"
   },
   {
    "person": "彼ら",
    "form": "行きます"
   }
  ]
 },
 {
  "verb": "する",
  "meaning": "to do",
  "tense": "present polite",
  "forms": [
   {
    "person": "私",
    "form": "します"
   },
   {
    "person": "あなた",
    "form": "します"
   },
   {
    "person": "彼/彼女",
    "form": "します"
   },
   {
    "person": "私たち",
    "form": "します"
   },
   {
    "person": "あなたたち",
    "form": "します"
   },
   {
    "person": "彼ら",
    "form": "します"
   }
  ]
 },
 {
  "verb": "できる",
  "meaning": "to be able",
  "tense": "present polite",
  "forms": [
   {
    "person": "私",
    "form": "できます"
   },
   {
    "person": "あなた",
    "form": "できます"
   },
   {
    "person": "彼/彼女",
    "form": "できます"
   },
   {
    "person": "私たち",
    "form": "できます"
   },
   {
    "person": "あなたたち",
    "form": "できます"
   },
   {
    "person": "彼ら",
    "form": "できます"
   }
  ]
 },
 {
  "verb": "話す",
  "meaning": "to speak",
  "tense": "past polite",
  "forms": [
   {
    "person": "私",
    "form": "話しました"
   },
   {
    "person": "あなた",
    "form": "話しました"
   },
   {
    "person": "彼/彼女",
    "form": "話しました"
   },
   {
    "person": "私たち",
    "form": "話しました"
   },
   {
    "person": "あなたたち",
    "form": "話しました"
   },
   {
    "person": "彼ら",
    "form": "話しました"
   }
  ]
 },
 {
  "verb": "来る",
  "meaning": "to come",
  "tense": "present polite",
  "forms": [
   {
    "person": "私",
    "form": "来ます"
   },
   {
    "person": "あなた",
    "form": "来ます"
   },
   {
    "person": "彼/彼女",
    "form": "来ます"
   },
   {
    "person": "私たち",
    "form": "来ます"
   },
   {
    "person": "あなたたち",
    "form": "来ます"
   },
   {
    "person": "彼ら",
    "form": "来ます"
   }
  ]
 }
],
  scriptItems: [
 {
  "char": "あ",
  "roman": "a",
  "sound": "hiragana for the sound 'a'",
  "example": "あい"
 },
 {
  "char": "い",
  "roman": "i",
  "sound": "hiragana for the sound 'i'",
  "example": "(love)"
 },
 {
  "char": "う",
  "roman": "u",
  "sound": "hiragana for the sound 'u'",
  "example": "いぬ"
 },
 {
  "char": "え",
  "roman": "e",
  "sound": "hiragana for the sound 'e'",
  "example": "(dog)"
 },
 {
  "char": "お",
  "roman": "o",
  "sound": "hiragana for the sound 'o'",
  "example": "うみ"
 },
 {
  "char": "か",
  "roman": "ka",
  "sound": "hiragana for the sound 'ka'",
  "example": "(sea)"
 },
 {
  "char": "き",
  "roman": "ki",
  "sound": "hiragana for the sound 'ki'",
  "example": "え"
 },
 {
  "char": "く",
  "roman": "ku",
  "sound": "hiragana for the sound 'ku'",
  "example": "(picture)"
 },
 {
  "char": "け",
  "roman": "ke",
  "sound": "hiragana for the sound 'ke'",
  "example": "おか"
 },
 {
  "char": "こ",
  "roman": "ko",
  "sound": "hiragana for the sound 'ko'",
  "example": "(hill)"
 },
 {
  "char": "さ",
  "roman": "sa",
  "sound": "hiragana for the sound 'sa'",
  "example": "かさ"
 },
 {
  "char": "し",
  "roman": "shi",
  "sound": "hiragana for the sound 'shi'",
  "example": "(umbrella)"
 },
 {
  "char": "す",
  "roman": "su",
  "sound": "hiragana for the sound 'su'",
  "example": "き"
 },
 {
  "char": "せ",
  "roman": "se",
  "sound": "hiragana for the sound 'se'",
  "example": "(tree)"
 },
 {
  "char": "そ",
  "roman": "so",
  "sound": "hiragana for the sound 'so'",
  "example": "くも"
 },
 {
  "char": "た",
  "roman": "ta",
  "sound": "hiragana for the sound 'ta'",
  "example": "(cloud)"
 },
 {
  "char": "ち",
  "roman": "chi",
  "sound": "hiragana for the sound 'chi'",
  "example": "けーき"
 },
 {
  "char": "つ",
  "roman": "tsu",
  "sound": "hiragana for the sound 'tsu'",
  "example": "(cake)"
 },
 {
  "char": "て",
  "roman": "te",
  "sound": "hiragana for the sound 'te'",
  "example": "こども"
 },
 {
  "char": "と",
  "roman": "to",
  "sound": "hiragana for the sound 'to'",
  "example": "(child)"
 },
 {
  "char": "な",
  "roman": "na",
  "sound": "hiragana for the sound 'na'",
  "example": "さくら"
 },
 {
  "char": "に",
  "roman": "ni",
  "sound": "hiragana for the sound 'ni'",
  "example": "(cherry"
 },
 {
  "char": "ぬ",
  "roman": "nu",
  "sound": "hiragana for the sound 'nu'",
  "example": "blossom)"
 },
 {
  "char": "ね",
  "roman": "ne",
  "sound": "hiragana for the sound 'ne'",
  "example": "しか"
 },
 {
  "char": "の",
  "roman": "no",
  "sound": "hiragana for the sound 'no'",
  "example": "(deer)"
 },
 {
  "char": "は",
  "roman": "ha",
  "sound": "hiragana for the sound 'ha'",
  "example": "すし"
 },
 {
  "char": "ひ",
  "roman": "hi",
  "sound": "hiragana for the sound 'hi'",
  "example": "(sushi)"
 },
 {
  "char": "ふ",
  "roman": "fu",
  "sound": "hiragana for the sound 'fu'",
  "example": "せんせい"
 },
 {
  "char": "へ",
  "roman": "he",
  "sound": "hiragana for the sound 'he'",
  "example": "(teacher)"
 },
 {
  "char": "ほ",
  "roman": "ho",
  "sound": "hiragana for the sound 'ho'",
  "example": "そら"
 },
 {
  "char": "ま",
  "roman": "ma",
  "sound": "hiragana for the sound 'ma'",
  "example": "(sky)"
 },
 {
  "char": "み",
  "roman": "mi",
  "sound": "hiragana for the sound 'mi'",
  "example": "たべもの"
 },
 {
  "char": "む",
  "roman": "mu",
  "sound": "hiragana for the sound 'mu'",
  "example": "(food)"
 },
 {
  "char": "め",
  "roman": "me",
  "sound": "hiragana for the sound 'me'",
  "example": "ちず"
 },
 {
  "char": "も",
  "roman": "mo",
  "sound": "hiragana for the sound 'mo'",
  "example": "(map)"
 },
 {
  "char": "や",
  "roman": "ya",
  "sound": "hiragana for the sound 'ya'",
  "example": "つき"
 },
 {
  "char": "ゆ",
  "roman": "yu",
  "sound": "hiragana for the sound 'yu'",
  "example": "(moon)"
 },
 {
  "char": "よ",
  "roman": "yo",
  "sound": "hiragana for the sound 'yo'",
  "example": "て"
 },
 {
  "char": "ら",
  "roman": "ra",
  "sound": "hiragana for the sound 'ra'",
  "example": "(hand)"
 },
 {
  "char": "り",
  "roman": "ri",
  "sound": "hiragana for the sound 'ri'",
  "example": "とり"
 },
 {
  "char": "る",
  "roman": "ru",
  "sound": "hiragana for the sound 'ru'",
  "example": "(bird)"
 },
 {
  "char": "れ",
  "roman": "re",
  "sound": "hiragana for the sound 're'",
  "example": "なつ"
 },
 {
  "char": "ろ",
  "roman": "ro",
  "sound": "hiragana for the sound 'ro'",
  "example": "(summer)"
 },
 {
  "char": "わ",
  "roman": "wa",
  "sound": "hiragana for the sound 'wa'",
  "example": "にほん"
 },
 {
  "char": "を",
  "roman": "wo",
  "sound": "hiragana for the sound 'wo'",
  "example": "(Japan)"
 },
 {
  "char": "ん",
  "roman": "n",
  "sound": "hiragana for the sound 'n'",
  "example": "ぬの"
 },
 {
  "char": "ア",
  "roman": "a",
  "sound": "katakana for the sound 'a'",
  "example": "アイス (ice cream)"
 },
 {
  "char": "イ",
  "roman": "i",
  "sound": "katakana for the sound 'i'",
  "example": "(love)"
 },
 {
  "char": "ウ",
  "roman": "u",
  "sound": "katakana for the sound 'u'",
  "example": "いぬ"
 },
 {
  "char": "エ",
  "roman": "e",
  "sound": "katakana for the sound 'e'",
  "example": "(dog)"
 },
 {
  "char": "オ",
  "roman": "o",
  "sound": "katakana for the sound 'o'",
  "example": "うみ"
 },
 {
  "char": "カ",
  "roman": "ka",
  "sound": "katakana for the sound 'ka'",
  "example": "(sea)"
 },
 {
  "char": "キ",
  "roman": "ki",
  "sound": "katakana for the sound 'ki'",
  "example": "え"
 },
 {
  "char": "ク",
  "roman": "ku",
  "sound": "katakana for the sound 'ku'",
  "example": "(picture)"
 },
 {
  "char": "ケ",
  "roman": "ke",
  "sound": "katakana for the sound 'ke'",
  "example": "おか"
 },
 {
  "char": "コ",
  "roman": "ko",
  "sound": "katakana for the sound 'ko'",
  "example": "(hill)"
 },
 {
  "char": "サ",
  "roman": "sa",
  "sound": "katakana for the sound 'sa'",
  "example": "かさ"
 },
 {
  "char": "シ",
  "roman": "shi",
  "sound": "katakana for the sound 'shi'",
  "example": "(umbrella)"
 },
 {
  "char": "ス",
  "roman": "su",
  "sound": "katakana for the sound 'su'",
  "example": "き"
 },
 {
  "char": "セ",
  "roman": "se",
  "sound": "katakana for the sound 'se'",
  "example": "(tree)"
 },
 {
  "char": "ソ",
  "roman": "so",
  "sound": "katakana for the sound 'so'",
  "example": "くも"
 },
 {
  "char": "タ",
  "roman": "ta",
  "sound": "katakana for the sound 'ta'",
  "example": "(cloud)"
 },
 {
  "char": "チ",
  "roman": "chi",
  "sound": "katakana for the sound 'chi'",
  "example": "けーき"
 },
 {
  "char": "ツ",
  "roman": "tsu",
  "sound": "katakana for the sound 'tsu'",
  "example": "(cake)"
 },
 {
  "char": "テ",
  "roman": "te",
  "sound": "katakana for the sound 'te'",
  "example": "こども"
 },
 {
  "char": "ト",
  "roman": "to",
  "sound": "katakana for the sound 'to'",
  "example": "(child)"
 },
 {
  "char": "ナ",
  "roman": "na",
  "sound": "katakana for the sound 'na'",
  "example": "さくら"
 },
 {
  "char": "ニ",
  "roman": "ni",
  "sound": "katakana for the sound 'ni'",
  "example": "(cherry"
 },
 {
  "char": "ヌ",
  "roman": "nu",
  "sound": "katakana for the sound 'nu'",
  "example": "blossom)"
 },
 {
  "char": "ネ",
  "roman": "ne",
  "sound": "katakana for the sound 'ne'",
  "example": "しか"
 },
 {
  "char": "ノ",
  "roman": "no",
  "sound": "katakana for the sound 'no'",
  "example": "(deer)"
 },
 {
  "char": "ハ",
  "roman": "ha",
  "sound": "katakana for the sound 'ha'",
  "example": "すし"
 },
 {
  "char": "ヒ",
  "roman": "hi",
  "sound": "katakana for the sound 'hi'",
  "example": "(sushi)"
 },
 {
  "char": "フ",
  "roman": "fu",
  "sound": "katakana for the sound 'fu'",
  "example": "せんせい"
 },
 {
  "char": "ヘ",
  "roman": "he",
  "sound": "katakana for the sound 'he'",
  "example": "(teacher)"
 },
 {
  "char": "ホ",
  "roman": "ho",
  "sound": "katakana for the sound 'ho'",
  "example": "そら"
 },
 {
  "char": "マ",
  "roman": "ma",
  "sound": "katakana for the sound 'ma'",
  "example": "(sky)"
 },
 {
  "char": "ミ",
  "roman": "mi",
  "sound": "katakana for the sound 'mi'",
  "example": "たべもの"
 },
 {
  "char": "ム",
  "roman": "mu",
  "sound": "katakana for the sound 'mu'",
  "example": "(food)"
 },
 {
  "char": "メ",
  "roman": "me",
  "sound": "katakana for the sound 'me'",
  "example": "ちず"
 },
 {
  "char": "モ",
  "roman": "mo",
  "sound": "katakana for the sound 'mo'",
  "example": "(map)"
 },
 {
  "char": "ヤ",
  "roman": "ya",
  "sound": "katakana for the sound 'ya'",
  "example": "つき"
 },
 {
  "char": "ユ",
  "roman": "yu",
  "sound": "katakana for the sound 'yu'",
  "example": "(moon)"
 },
 {
  "char": "ヨ",
  "roman": "yo",
  "sound": "katakana for the sound 'yo'",
  "example": "て"
 },
 {
  "char": "ラ",
  "roman": "ra",
  "sound": "katakana for the sound 'ra'",
  "example": "(hand)"
 },
 {
  "char": "リ",
  "roman": "ri",
  "sound": "katakana for the sound 'ri'",
  "example": "とり"
 },
 {
  "char": "ル",
  "roman": "ru",
  "sound": "katakana for the sound 'ru'",
  "example": "(bird)"
 },
 {
  "char": "レ",
  "roman": "re",
  "sound": "katakana for the sound 're'",
  "example": "なつ"
 },
 {
  "char": "ロ",
  "roman": "ro",
  "sound": "katakana for the sound 'ro'",
  "example": "(summer)"
 },
 {
  "char": "ワ",
  "roman": "wa",
  "sound": "katakana for the sound 'wa'",
  "example": "にほん"
 },
 {
  "char": "ヲ",
  "roman": "wo",
  "sound": "katakana for the sound 'wo'",
  "example": "(Japan)"
 },
 {
  "char": "ン",
  "roman": "n",
  "sound": "katakana for the sound 'n'",
  "example": "ぬの"
 }
],
  culture: [
 {
  "title": "Omotenashi",
  "body": "Wholehearted hospitality anticipates needs before they are voiced, from shops to inns."
 },
 {
  "title": "Seasonal awareness",
  "body": "Cherry blossoms, autumn leaves and seasonal foods mark the year with shared rituals."
 },
 {
  "title": "Gift etiquette",
  "body": "Gifts are wrapped beautifully and often not opened in front of the giver."
 },
 {
  "title": "Public quiet",
  "body": "Trains are quiet spaces; phone calls are avoided and voices kept low."
 },
 {
  "title": "Bath culture",
  "body": "Sento and onsen bathing follows washing-first etiquette and deep relaxation."
 },
 {
  "title": "Mottainai",
  "body": "A spirit of avoiding waste shapes repair, reuse and respect for objects."
 }
],
};
export default ja;
