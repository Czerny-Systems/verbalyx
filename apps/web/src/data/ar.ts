// Verbalyx Arabic (ar) content pack. Compact tuple rows are mapped to typed objects below.
import type { LanguagePack, Vocab, Phrase } from './types';

// [id, word, roman, meaning, pos, level, example, exampleEn, category]
type VocabRow = [string, string, string, string, string, string, string, string, string];
const vocabRows: VocabRow[] = [
  ["ar-vocab-greetings-01", "مرحبًا", "marḥaban", "hello", "interjection", "A1", "أقول «مرحبًا».", "I say \"hello\".", "greetings"],
  ["ar-vocab-greetings-02", "إلى اللقاء", "ilā al-liqāʾ", "goodbye", "interjection", "A1", "أقول «إلى اللقاء».", "I say \"goodbye\".", "greetings"],
  ["ar-vocab-greetings-03", "من فضلك", "min faḍlik", "please", "interjection", "A1", "أقول «من فضلك».", "I say \"please\".", "greetings"],
  ["ar-vocab-greetings-04", "شكرًا", "shukran", "thank you", "interjection", "A1", "أقول «شكرًا».", "I say \"thank you\".", "greetings"],
  ["ar-vocab-greetings-05", "نعم", "naʿam", "yes", "interjection", "A2", "أقول «نعم».", "I say \"yes\".", "greetings"],
  ["ar-vocab-greetings-06", "لا", "lā", "no", "interjection", "A2", "أقول «لا».", "I say \"no\".", "greetings"],
  ["ar-vocab-greetings-07", "آسف", "āsif", "sorry", "interjection", "A2", "أقول «آسف».", "I say \"sorry\".", "greetings"],
  ["ar-vocab-greetings-08", "عفوًا", "ʿafwan", "excuse me", "interjection", "B1", "أقول «عفوًا».", "I say \"excuse me\".", "greetings"],
  ["ar-vocab-greetings-09", "صباح الخير", "ṣabāḥ al-khayr", "good morning", "interjection", "B1", "أقول «صباح الخير».", "I say \"good morning\".", "greetings"],
  ["ar-vocab-greetings-10", "تصبح على خير", "tuṣbiḥ ʿalā khayr", "good night", "interjection", "B2", "أقول «تصبح على خير».", "I say \"good night\".", "greetings"],
  ["ar-vocab-greetings-11", "أهلًا وسهلًا", "ahlan wa-sahlan", "welcome", "interjection", "B2", "أقول «أهلًا وسهلًا».", "I say \"welcome\".", "greetings"],
  ["ar-vocab-greetings-12", "أراك لاحقًا", "arāka lāḥiqan", "see you later", "interjection", "C1", "أقول «أراك لاحقًا».", "I say \"see you later\".", "greetings"],
  ["ar-vocab-food-01", "الماء", "al-māʾ", "water", "noun", "A1", "أريد الماء.", "I want the water.", "food"],
  ["ar-vocab-food-02", "الخبز", "al-khubz", "bread", "noun", "A1", "أريد الخبز.", "I want the bread.", "food"],
  ["ar-vocab-food-03", "الأرز", "al-aruzz", "rice", "noun", "A1", "أريد الأرز.", "I want the rice.", "food"],
  ["ar-vocab-food-04", "القهوة", "al-qahwa", "coffee", "noun", "A1", "أريد القهوة.", "I want the coffee.", "food"],
  ["ar-vocab-food-05", "الشاي", "al-shāy", "tea", "noun", "A1", "أريد الشاي.", "I want the tea.", "food"],
  ["ar-vocab-food-06", "الحليب", "al-ḥalīb", "milk", "noun", "A1", "أريد الحليب.", "I want the milk.", "food"],
  ["ar-vocab-food-07", "الجبن", "al-jubn", "cheese", "noun", "A1", "أريد الجبن.", "I want the cheese.", "food"],
  ["ar-vocab-food-08", "البيض", "al-bayḍ", "egg", "noun", "A1", "أريد البيض.", "I want the egg.", "food"],
  ["ar-vocab-food-09", "التفاح", "al-tuffāḥ", "apple", "noun", "A1", "أريد التفاح.", "I want the apple.", "food"],
  ["ar-vocab-food-10", "الموز", "al-mawz", "banana", "noun", "A1", "أريد الموز.", "I want the banana.", "food"],
  ["ar-vocab-food-11", "البرتقال", "al-burtuqāl", "orange", "noun", "A2", "أريد البرتقال.", "I want the orange.", "food"],
  ["ar-vocab-food-12", "الدجاج", "al-dajāj", "chicken", "noun", "A2", "أريد الدجاج.", "I want the chicken.", "food"],
  ["ar-vocab-food-13", "السمك", "al-samak", "fish", "noun", "A2", "أريد السمك.", "I want the fish.", "food"],
  ["ar-vocab-food-14", "اللحم", "al-laḥm", "meat", "noun", "A2", "أريد اللحم.", "I want the meat.", "food"],
  ["ar-vocab-food-15", "الحساء", "al-ḥasāʾ", "soup", "noun", "A2", "أريد الحساء.", "I want the soup.", "food"],
  ["ar-vocab-food-16", "السلطة", "al-salaṭa", "salad", "noun", "A2", "أريد السلطة.", "I want the salad.", "food"],
  ["ar-vocab-food-17", "الكعكة", "al-kaʿka", "cake", "noun", "A2", "أريد الكعكة.", "I want the cake.", "food"],
  ["ar-vocab-food-18", "السكر", "al-sukkar", "sugar", "noun", "B1", "أريد السكر.", "I want the sugar.", "food"],
  ["ar-vocab-food-19", "الملح", "al-milḥ", "salt", "noun", "B1", "أريد الملح.", "I want the salt.", "food"],
  ["ar-vocab-food-20", "الخضار", "al-khuḍār", "vegetable", "noun", "B1", "أريد الخضار.", "I want the vegetable.", "food"],
  ["ar-vocab-food-21", "الفاكهة", "al-fākiha", "fruit", "noun", "B1", "أريد الفاكهة.", "I want the fruit.", "food"],
  ["ar-vocab-food-22", "الفطور", "al-faṭūr", "breakfast", "noun", "B1", "أريد الفطور.", "I want the breakfast.", "food"],
  ["ar-vocab-food-23", "الغداء", "al-ghadāʾ", "lunch", "noun", "B2", "أريد الغداء.", "I want the lunch.", "food"],
  ["ar-vocab-food-24", "العشاء", "al-ʿashāʾ", "dinner", "noun", "B2", "أريد العشاء.", "I want the dinner.", "food"],
  ["ar-vocab-food-25", "المطعم", "al-maṭʿam", "restaurant", "noun", "B2", "أريد المطعم.", "I want the restaurant.", "food"],
  ["ar-vocab-food-26", "القائمة", "al-qāʾima", "menu", "noun", "B2", "أريد القائمة.", "I want the menu.", "food"],
  ["ar-vocab-food-27", "الحساب", "al-ḥisāb", "bill", "noun", "C1", "أريد الحساب.", "I want the bill.", "food"],
  ["ar-vocab-food-28", "لذيذ", "ladhīdh", "delicious", "adjective", "C1", "هذا لذيذ جدًا.", "This is very delicious.", "food"],
  ["ar-vocab-travel-01", "المطار", "al-maṭār", "airport", "noun", "A1", "أبحث عن المطار.", "I am looking for the airport.", "travel"],
  ["ar-vocab-travel-02", "القطار", "al-qiṭār", "train", "noun", "A1", "أبحث عن القطار.", "I am looking for the train.", "travel"],
  ["ar-vocab-travel-03", "الحافلة", "al-ḥāfila", "bus", "noun", "A1", "أبحث عن الحافلة.", "I am looking for the bus.", "travel"],
  ["ar-vocab-travel-04", "السيارة", "al-sayyāra", "car", "noun", "A1", "أبحث عن السيارة.", "I am looking for the car.", "travel"],
  ["ar-vocab-travel-05", "التذكرة", "al-tadhkira", "ticket", "noun", "A1", "أبحث عن التذكرة.", "I am looking for the ticket.", "travel"],
  ["ar-vocab-travel-06", "الفندق", "al-funduq", "hotel", "noun", "A1", "أبحث عن الفندق.", "I am looking for the hotel.", "travel"],
  ["ar-vocab-travel-07", "الشارع", "al-shāriʿ", "street", "noun", "A1", "أبحث عن الشارع.", "I am looking for the street.", "travel"],
  ["ar-vocab-travel-08", "المدينة", "al-madīna", "city", "noun", "A1", "أبحث عن المدينة.", "I am looking for the city.", "travel"],
  ["ar-vocab-travel-09", "الخريطة", "al-kharīṭa", "map", "noun", "A1", "أبحث عن الخريطة.", "I am looking for the map.", "travel"],
  ["ar-vocab-travel-10", "جواز السفر", "jawāz al-safar", "passport", "noun", "A2", "أبحث عن جواز السفر.", "I am looking for the passport.", "travel"],
  ["ar-vocab-travel-11", "الأمتعة", "al-amtiʿa", "luggage", "noun", "A2", "أبحث عن الأمتعة.", "I am looking for the luggage.", "travel"],
  ["ar-vocab-travel-12", "المحطة", "al-maḥaṭṭa", "station", "noun", "A2", "أبحث عن المحطة.", "I am looking for the station.", "travel"],
  ["ar-vocab-travel-13", "الشاطئ", "al-shāṭiʾ", "beach", "noun", "A2", "أبحث عن الشاطئ.", "I am looking for the beach.", "travel"],
  ["ar-vocab-travel-14", "الجسر", "al-jisr", "bridge", "noun", "A2", "أبحث عن الجسر.", "I am looking for the bridge.", "travel"],
  ["ar-vocab-travel-15", "السوق", "al-sūq", "market", "noun", "B1", "أبحث عن السوق.", "I am looking for the market.", "travel"],
  ["ar-vocab-travel-16", "المتحف", "al-matḥaf", "museum", "noun", "B1", "أبحث عن المتحف.", "I am looking for the museum.", "travel"],
  ["ar-vocab-travel-17", "الحديقة", "al-ḥadīqa", "park", "noun", "B1", "أبحث عن الحديقة.", "I am looking for the park.", "travel"],
  ["ar-vocab-travel-18", "سيارة الأجرة", "sayyārat al-ujra", "taxi", "noun", "B1", "أبحث عن سيارة الأجرة.", "I am looking for the taxi.", "travel"],
  ["ar-vocab-travel-19", "الدراجة", "al-darrāja", "bicycle", "noun", "B1", "أبحث عن الدراجة.", "I am looking for the bicycle.", "travel"],
  ["ar-vocab-travel-20", "القارب", "al-qārib", "boat", "noun", "B2", "أبحث عن القارب.", "I am looking for the boat.", "travel"],
  ["ar-vocab-travel-21", "الرحلة", "al-riḥla", "journey", "noun", "B2", "أبحث عن الرحلة.", "I am looking for the journey.", "travel"],
  ["ar-vocab-travel-22", "الجزيرة", "al-jazīra", "island", "noun", "B2", "أبحث عن الجزيرة.", "I am looking for the island.", "travel"],
  ["ar-vocab-travel-23", "القرية", "al-qarya", "village", "noun", "C1", "أبحث عن القرية.", "I am looking for the village.", "travel"],
  ["ar-vocab-travel-24", "الحدود", "al-ḥudūd", "border", "noun", "C1", "أبحث عن الحدود.", "I am looking for the border.", "travel"],
  ["ar-vocab-family-01", "الأم", "al-umm", "mother", "noun", "A1", "أبحث عن الأم.", "I am looking for the mother.", "family"],
  ["ar-vocab-family-02", "الأب", "al-ab", "father", "noun", "A1", "أبحث عن الأب.", "I am looking for the father.", "family"],
  ["ar-vocab-family-03", "الأخت", "al-ukht", "sister", "noun", "A1", "أبحث عن الأخت.", "I am looking for the sister.", "family"],
  ["ar-vocab-family-04", "الأخ", "al-akh", "brother", "noun", "A1", "أبحث عن الأخ.", "I am looking for the brother.", "family"],
  ["ar-vocab-family-05", "الطفل", "al-ṭifl", "child", "noun", "A1", "أبحث عن الطفل.", "I am looking for the child.", "family"],
  ["ar-vocab-family-06", "الابنة", "al-ibna", "daughter", "noun", "A1", "أبحث عن الابنة.", "I am looking for the daughter.", "family"],
  ["ar-vocab-family-07", "الابن", "al-ibn", "son", "noun", "A2", "أبحث عن الابن.", "I am looking for the son.", "family"],
  ["ar-vocab-family-08", "الجدة", "al-jadda", "grandmother", "noun", "A2", "أبحث عن الجدة.", "I am looking for the grandmother.", "family"],
  ["ar-vocab-family-09", "الجد", "al-jadd", "grandfather", "noun", "A2", "أبحث عن الجد.", "I am looking for the grandfather.", "family"],
  ["ar-vocab-family-10", "الزوج", "al-zawj", "husband", "noun", "A2", "أبحث عن الزوج.", "I am looking for the husband.", "family"],
  ["ar-vocab-family-11", "الزوجة", "al-zawja", "wife", "noun", "A2", "أبحث عن الزوجة.", "I am looking for the wife.", "family"],
  ["ar-vocab-family-12", "الصديق", "al-ṣadīq", "friend", "noun", "B1", "أبحث عن الصديق.", "I am looking for the friend.", "family"],
  ["ar-vocab-family-13", "العائلة", "al-ʿāʾila", "family", "noun", "B1", "أبحث عن العائلة.", "I am looking for the family.", "family"],
  ["ar-vocab-family-14", "الرضيع", "al-raḍīʿ", "baby", "noun", "B1", "أبحث عن الرضيع.", "I am looking for the baby.", "family"],
  ["ar-vocab-family-15", "العم", "al-ʿamm", "uncle", "noun", "B2", "أبحث عن العم.", "I am looking for the uncle.", "family"],
  ["ar-vocab-family-16", "العمة", "al-ʿamma", "aunt", "noun", "B2", "أبحث عن العمة.", "I am looking for the aunt.", "family"],
  ["ar-vocab-family-17", "ابن العم", "ibn al-ʿamm", "cousin", "noun", "C1", "أبحث عن ابن العم.", "I am looking for the cousin.", "family"],
  ["ar-vocab-family-18", "الجار", "al-jār", "neighbor", "noun", "C1", "أبحث عن الجار.", "I am looking for the neighbor.", "family"],
  ["ar-vocab-work-01", "العمل", "al-ʿamal", "job", "noun", "A1", "أبحث عن العمل.", "I am looking for the job.", "work"],
  ["ar-vocab-work-02", "المكتب", "al-maktab", "office", "noun", "A1", "أبحث عن المكتب.", "I am looking for the office.", "work"],
  ["ar-vocab-work-03", "المعلم", "al-muʿallim", "teacher", "noun", "A1", "أبحث عن المعلم.", "I am looking for the teacher.", "work"],
  ["ar-vocab-work-04", "الطبيب", "al-ṭabīb", "doctor", "noun", "A1", "أبحث عن الطبيب.", "I am looking for the doctor.", "work"],
  ["ar-vocab-work-05", "الطالب", "al-ṭālib", "student", "noun", "A1", "أبحث عن الطالب.", "I am looking for the student.", "work"],
  ["ar-vocab-work-06", "المهندس", "al-muhandis", "engineer", "noun", "A1", "أبحث عن المهندس.", "I am looking for the engineer.", "work"],
  ["ar-vocab-work-07", "الاجتماع", "al-ijtimāʿ", "meeting", "noun", "A1", "أبحث عن الاجتماع.", "I am looking for the meeting.", "work"],
  ["ar-vocab-work-08", "الحاسوب", "al-ḥāsūb", "computer", "noun", "A2", "أبحث عن الحاسوب.", "I am looking for the computer.", "work"],
  ["ar-vocab-work-09", "الهاتف", "al-hātif", "phone", "noun", "A2", "أبحث عن الهاتف.", "I am looking for the phone.", "work"],
  ["ar-vocab-work-10", "البريد الإلكتروني", "al-barīd al-iliktrūnī", "email", "noun", "A2", "أبحث عن البريد الإلكتروني.", "I am looking for the email.", "work"],
  ["ar-vocab-work-11", "المال", "al-māl", "money", "noun", "A2", "أبحث عن المال.", "I am looking for the money.", "work"],
  ["ar-vocab-work-12", "السعر", "al-siʿr", "price", "noun", "A2", "أبحث عن السعر.", "I am looking for the price.", "work"],
  ["ar-vocab-work-13", "المتجر", "al-matjar", "shop", "noun", "B1", "أبحث عن المتجر.", "I am looking for the shop.", "work"],
  ["ar-vocab-work-14", "البنك", "al-bank", "bank", "noun", "B1", "أبحث عن البنك.", "I am looking for the bank.", "work"],
  ["ar-vocab-work-15", "المدرسة", "al-madrasa", "school", "noun", "B1", "أبحث عن المدرسة.", "I am looking for the school.", "work"],
  ["ar-vocab-work-16", "الجامعة", "al-jāmiʿa", "university", "noun", "B1", "أبحث عن الجامعة.", "I am looking for the university.", "work"],
  ["ar-vocab-work-17", "الكتاب", "al-kitāb", "book", "noun", "B2", "أبحث عن الكتاب.", "I am looking for the book.", "work"],
  ["ar-vocab-work-18", "السؤال", "al-suʾāl", "question", "noun", "B2", "أبحث عن السؤال.", "I am looking for the question.", "work"],
  ["ar-vocab-work-19", "الجواب", "al-jawāb", "answer", "noun", "C1", "أبحث عن الجواب.", "I am looking for the answer.", "work"],
  ["ar-vocab-work-20", "المشروع", "al-mashrūʿ", "project", "noun", "C1", "أبحث عن المشروع.", "I am looking for the project.", "work"],
  ["ar-vocab-time-01", "اليوم", "al-yawm", "today", "noun", "A1", "هذا اليوم.", "This is today.", "time"],
  ["ar-vocab-time-02", "غدًا", "ghadan", "tomorrow", "noun", "A1", "هذا غدًا.", "This is tomorrow.", "time"],
  ["ar-vocab-time-03", "أمس", "ams", "yesterday", "noun", "A1", "هذا أمس.", "This is yesterday.", "time"],
  ["ar-vocab-time-04", "النهار", "al-nahār", "day", "noun", "A1", "هذا النهار.", "This is the day.", "time"],
  ["ar-vocab-time-05", "الأسبوع", "al-usbūʿ", "week", "noun", "A1", "هذا الأسبوع.", "This is the week.", "time"],
  ["ar-vocab-time-06", "الشهر", "al-shahr", "month", "noun", "A1", "هذا الشهر.", "This is the month.", "time"],
  ["ar-vocab-time-07", "السنة", "al-sana", "year", "noun", "A2", "هذا السنة.", "This is the year.", "time"],
  ["ar-vocab-time-08", "الصباح", "al-ṣabāḥ", "morning", "noun", "A2", "هذا الصباح.", "This is the morning.", "time"],
  ["ar-vocab-time-09", "المساء", "al-masāʾ", "evening", "noun", "A2", "هذا المساء.", "This is the evening.", "time"],
  ["ar-vocab-time-10", "الليل", "al-layl", "night", "noun", "A2", "هذا الليل.", "This is the night.", "time"],
  ["ar-vocab-time-11", "الساعة", "al-sāʿa", "hour", "noun", "A2", "هذا الساعة.", "This is the hour.", "time"],
  ["ar-vocab-time-12", "الدقيقة", "al-daqīqa", "minute", "noun", "B1", "هذا الدقيقة.", "This is the minute.", "time"],
  ["ar-vocab-time-13", "عطلة نهاية الأسبوع", "ʿuṭlat nihāyat al-usbūʿ", "weekend", "noun", "B1", "هذا عطلة نهاية الأسبوع.", "This is the weekend.", "time"],
  ["ar-vocab-time-14", "الموسم", "al-mawsim", "season", "noun", "B1", "هذا الموسم.", "This is the season.", "time"],
  ["ar-vocab-time-15", "عيد الميلاد", "ʿīd al-mīlād", "birthday", "noun", "B2", "هذا عيد الميلاد.", "This is the birthday.", "time"],
  ["ar-vocab-time-16", "العطلة", "al-ʿuṭla", "holiday", "noun", "B2", "هذا العطلة.", "This is the holiday.", "time"],
  ["ar-vocab-time-17", "التقويم", "al-taqwīm", "calendar", "noun", "C1", "هذا التقويم.", "This is the calendar.", "time"],
  ["ar-vocab-time-18", "المستقبل", "al-mustaqbal", "future", "noun", "C1", "هذا المستقبل.", "This is the future.", "time"],
  ["ar-vocab-nature-01", "الشمس", "al-shams", "sun", "noun", "A1", "أبحث عن الشمس.", "I am looking for the sun.", "nature"],
  ["ar-vocab-nature-02", "القمر", "al-qamar", "moon", "noun", "A1", "أبحث عن القمر.", "I am looking for the moon.", "nature"],
  ["ar-vocab-nature-03", "النجم", "al-najm", "star", "noun", "A1", "أبحث عن النجم.", "I am looking for the star.", "nature"],
  ["ar-vocab-nature-04", "البحر", "al-baḥr", "sea", "noun", "A1", "أبحث عن البحر.", "I am looking for the sea.", "nature"],
  ["ar-vocab-nature-05", "النهر", "al-nahr", "river", "noun", "A1", "أبحث عن النهر.", "I am looking for the river.", "nature"],
  ["ar-vocab-nature-06", "الشجرة", "al-shajara", "tree", "noun", "A1", "أبحث عن الشجرة.", "I am looking for the tree.", "nature"],
  ["ar-vocab-nature-07", "الزهرة", "al-zahra", "flower", "noun", "A1", "أبحث عن الزهرة.", "I am looking for the flower.", "nature"],
  ["ar-vocab-nature-08", "المطر", "al-maṭar", "rain", "noun", "A2", "أبحث عن المطر.", "I am looking for the rain.", "nature"],
  ["ar-vocab-nature-09", "الثلج", "al-thalj", "snow", "noun", "A2", "أبحث عن الثلج.", "I am looking for the snow.", "nature"],
  ["ar-vocab-nature-10", "الريح", "al-rīḥ", "wind", "noun", "A2", "أبحث عن الريح.", "I am looking for the wind.", "nature"],
  ["ar-vocab-nature-11", "النار", "al-nār", "fire", "noun", "A2", "أبحث عن النار.", "I am looking for the fire.", "nature"],
  ["ar-vocab-nature-12", "الأرض", "al-arḍ", "earth", "noun", "A2", "أبحث عن الأرض.", "I am looking for the earth.", "nature"],
  ["ar-vocab-nature-13", "السماء", "al-samāʾ", "sky", "noun", "B1", "أبحث عن السماء.", "I am looking for the sky.", "nature"],
  ["ar-vocab-nature-14", "الحيوان", "al-ḥayawān", "animal", "noun", "B1", "أبحث عن الحيوان.", "I am looking for the animal.", "nature"],
  ["ar-vocab-nature-15", "الكلب", "al-kalb", "dog", "noun", "B1", "أبحث عن الكلب.", "I am looking for the dog.", "nature"],
  ["ar-vocab-nature-16", "القط", "al-qiṭṭ", "cat", "noun", "B1", "أبحث عن القط.", "I am looking for the cat.", "nature"],
  ["ar-vocab-nature-17", "الطائر", "al-ṭāʾir", "bird", "noun", "B2", "أبحث عن الطائر.", "I am looking for the bird.", "nature"],
  ["ar-vocab-nature-18", "الغابة", "al-ghāba", "forest", "noun", "B2", "أبحث عن الغابة.", "I am looking for the forest.", "nature"],
  ["ar-vocab-nature-19", "الحديقة", "al-ḥadīqa", "garden", "noun", "C1", "أبحث عن الحديقة.", "I am looking for the garden.", "nature"],
  ["ar-vocab-nature-20", "الطقس", "al-ṭaqs", "weather", "noun", "C1", "أبحث عن الطقس.", "I am looking for the weather.", "nature"],
  ["ar-vocab-body-01", "الرأس", "al-raʾs", "head", "noun", "A1", "أبحث عن الرأس.", "I am looking for the head.", "body"],
  ["ar-vocab-body-02", "العين", "al-ʿayn", "eye", "noun", "A1", "أبحث عن العين.", "I am looking for the eye.", "body"],
  ["ar-vocab-body-03", "الأذن", "al-udhun", "ear", "noun", "A1", "أبحث عن الأذن.", "I am looking for the ear.", "body"],
  ["ar-vocab-body-04", "الأنف", "al-anf", "nose", "noun", "A1", "أبحث عن الأنف.", "I am looking for the nose.", "body"],
  ["ar-vocab-body-05", "الفم", "al-fam", "mouth", "noun", "A1", "أبحث عن الفم.", "I am looking for the mouth.", "body"],
  ["ar-vocab-body-06", "اليد", "al-yad", "hand", "noun", "A1", "أبحث عن اليد.", "I am looking for the hand.", "body"],
  ["ar-vocab-body-07", "الساق", "al-sāq", "leg", "noun", "A2", "أبحث عن الساق.", "I am looking for the leg.", "body"],
  ["ar-vocab-body-08", "القلب", "al-qalb", "heart", "noun", "A2", "أبحث عن القلب.", "I am looking for the heart.", "body"],
  ["ar-vocab-body-09", "الشعر", "al-shaʿr", "hair", "noun", "A2", "أبحث عن الشعر.", "I am looking for the hair.", "body"],
  ["ar-vocab-body-10", "الوجه", "al-wajh", "face", "noun", "A2", "أبحث عن الوجه.", "I am looking for the face.", "body"],
  ["ar-vocab-body-11", "الذراع", "al-dhirāʿ", "arm", "noun", "A2", "أبحث عن الذراع.", "I am looking for the arm.", "body"],
  ["ar-vocab-body-12", "الظهر", "al-ẓahr", "back", "noun", "B1", "أبحث عن الظهر.", "I am looking for the back.", "body"],
  ["ar-vocab-body-13", "السن", "al-sinn", "tooth", "noun", "B1", "أبحث عن السن.", "I am looking for the tooth.", "body"],
  ["ar-vocab-body-14", "الرقبة", "al-raqaba", "neck", "noun", "B1", "أبحث عن الرقبة.", "I am looking for the neck.", "body"],
  ["ar-vocab-body-15", "الإصبع", "al-iṣbaʿ", "finger", "noun", "B2", "أبحث عن الإصبع.", "I am looking for the finger.", "body"],
  ["ar-vocab-body-16", "الجلد", "al-jild", "skin", "noun", "B2", "أبحث عن الجلد.", "I am looking for the skin.", "body"],
  ["ar-vocab-body-17", "العظم", "al-ʿaẓm", "bone", "noun", "C1", "أبحث عن العظم.", "I am looking for the bone.", "body"],
  ["ar-vocab-body-18", "الصحة", "al-ṣiḥḥa", "health", "noun", "C1", "أبحث عن الصحة.", "I am looking for the health.", "body"],
  ["ar-vocab-emotions-01", "السعادة", "al-saʿāda", "happiness", "noun", "A1", "أشعر بالسعادة.", "I feel happiness.", "emotions"],
  ["ar-vocab-emotions-02", "الحزن", "al-ḥuzn", "sadness", "noun", "A1", "أشعر بالحزن.", "I feel sadness.", "emotions"],
  ["ar-vocab-emotions-03", "الغضب", "al-ghaḍab", "anger", "noun", "A1", "أشعر بالغضب.", "I feel anger.", "emotions"],
  ["ar-vocab-emotions-04", "التعب", "al-taʿab", "tiredness", "noun", "A1", "أشعر بالتعب.", "I feel tiredness.", "emotions"],
  ["ar-vocab-emotions-05", "الجوع", "al-jūʿ", "hunger", "noun", "A1", "أشعر بالجوع.", "I feel hunger.", "emotions"],
  ["ar-vocab-emotions-06", "العطش", "al-ʿaṭash", "thirst", "noun", "A2", "أشعر بالعطش.", "I feel thirst.", "emotions"],
  ["ar-vocab-emotions-07", "الخوف", "al-khawf", "fear", "noun", "A2", "أشعر بالخوف.", "I feel fear.", "emotions"],
  ["ar-vocab-emotions-08", "الحب", "al-ḥubb", "love", "noun", "A2", "أشعر بالحب.", "I feel love.", "emotions"],
  ["ar-vocab-emotions-09", "الأمل", "al-amal", "hope", "noun", "B1", "أشعر بالأمل.", "I feel hope.", "emotions"],
  ["ar-vocab-emotions-10", "الفرح", "al-faraḥ", "joy", "noun", "B1", "أشعر بالفرح.", "I feel joy.", "emotions"],
  ["ar-vocab-emotions-11", "الشجاعة", "al-shajāʿa", "courage", "noun", "B1", "أشعر بالشجاعة.", "I feel courage.", "emotions"],
  ["ar-vocab-emotions-12", "الهدوء", "al-hudūʾ", "calm", "noun", "B2", "أشعر بالهدوء.", "I feel calm.", "emotions"],
  ["ar-vocab-emotions-13", "الفخر", "al-fakhr", "pride", "noun", "B2", "أشعر بالفخر.", "I feel pride.", "emotions"],
  ["ar-vocab-emotions-14", "الوحدة", "al-waḥda", "loneliness", "noun", "C1", "أشعر بالوحدة.", "I feel loneliness.", "emotions"],
  ["ar-vocab-home-01", "البيت", "al-bayt", "house", "noun", "A1", "أبحث عن البيت.", "I am looking for the house.", "home"],
  ["ar-vocab-home-02", "الغرفة", "al-ghurfa", "room", "noun", "A1", "أبحث عن الغرفة.", "I am looking for the room.", "home"],
  ["ar-vocab-home-03", "المطبخ", "al-maṭbakh", "kitchen", "noun", "A1", "أبحث عن المطبخ.", "I am looking for the kitchen.", "home"],
  ["ar-vocab-home-04", "الحمام", "al-ḥammām", "bathroom", "noun", "A1", "أبحث عن الحمام.", "I am looking for the bathroom.", "home"],
  ["ar-vocab-home-05", "السرير", "al-sarīr", "bed", "noun", "A1", "أبحث عن السرير.", "I am looking for the bed.", "home"],
  ["ar-vocab-home-06", "الطاولة", "al-ṭāwila", "table", "noun", "A1", "أبحث عن الطاولة.", "I am looking for the table.", "home"],
  ["ar-vocab-home-07", "الكرسي", "al-kursī", "chair", "noun", "A1", "أبحث عن الكرسي.", "I am looking for the chair.", "home"],
  ["ar-vocab-home-08", "الباب", "al-bāb", "door", "noun", "A1", "أبحث عن الباب.", "I am looking for the door.", "home"],
  ["ar-vocab-home-09", "النافذة", "al-nāfidha", "window", "noun", "A1", "أبحث عن النافذة.", "I am looking for the window.", "home"],
  ["ar-vocab-home-10", "المفتاح", "al-miftāḥ", "key", "noun", "A2", "أبحث عن المفتاح.", "I am looking for the key.", "home"],
  ["ar-vocab-home-11", "الجدار", "al-jidār", "wall", "noun", "A2", "أبحث عن الجدار.", "I am looking for the wall.", "home"],
  ["ar-vocab-home-12", "الأرضية", "al-arḍiyya", "floor", "noun", "A2", "أبحث عن الأرضية.", "I am looking for the floor.", "home"],
  ["ar-vocab-home-13", "السطح", "al-saṭḥ", "roof", "noun", "A2", "أبحث عن السطح.", "I am looking for the roof.", "home"],
  ["ar-vocab-home-14", "النور", "al-nūr", "light", "noun", "A2", "أبحث عن النور.", "I am looking for the light.", "home"],
  ["ar-vocab-home-15", "الساعة", "al-sāʿa", "clock", "noun", "B1", "أبحث عن الساعة.", "I am looking for the clock.", "home"],
  ["ar-vocab-home-16", "غرفة النوم", "ghurfat al-nawm", "bedroom", "noun", "B1", "أبحث عن غرفة النوم.", "I am looking for the bedroom.", "home"],
  ["ar-vocab-home-17", "الملابس", "al-malābis", "clothes", "noun", "B1", "أبحث عن الملابس.", "I am looking for the clothes.", "home"],
  ["ar-vocab-home-18", "القميص", "al-qamīṣ", "shirt", "noun", "B1", "أبحث عن القميص.", "I am looking for the shirt.", "home"],
  ["ar-vocab-home-19", "الحذاء", "al-ḥidhāʾ", "shoes", "noun", "B1", "أبحث عن الحذاء.", "I am looking for the shoes.", "home"],
  ["ar-vocab-home-20", "القبعة", "al-qubbaʿa", "hat", "noun", "B2", "أبحث عن القبعة.", "I am looking for the hat.", "home"],
  ["ar-vocab-home-21", "الحقيبة", "al-ḥaqība", "bag", "noun", "B2", "أبحث عن الحقيبة.", "I am looking for the bag.", "home"],
  ["ar-vocab-home-22", "النظارة", "al-naẓẓāra", "glasses", "noun", "B2", "أبحث عن النظارة.", "I am looking for the glasses.", "home"],
  ["ar-vocab-home-23", "المرآة", "al-mirʾā", "mirror", "noun", "C1", "أبحث عن المرآة.", "I am looking for the mirror.", "home"],
  ["ar-vocab-home-24", "الصابون", "al-ṣābūn", "soap", "noun", "C1", "أبحث عن الصابون.", "I am looking for the soap.", "home"],
  ["ar-vocab-verbs-01", "كان", "kāna", "be", "verb", "A1", "أنا طالب اليوم.", "I am a student today.", "verbs"],
  ["ar-vocab-verbs-02", "امتلك", "imtalaka", "have", "verb", "A1", "أنا أمتلك كل يوم.", "I have every day.", "verbs"],
  ["ar-vocab-verbs-03", "ذهب", "dhahaba", "go", "verb", "A1", "أنا أذهب كل يوم.", "I go every day.", "verbs"],
  ["ar-vocab-verbs-04", "جاء", "jāʾa", "come", "verb", "A1", "أنا آتي كل يوم.", "I come every day.", "verbs"],
  ["ar-vocab-verbs-05", "أكل", "akala", "eat", "verb", "A1", "أنا آكل كل يوم.", "I eat every day.", "verbs"],
  ["ar-vocab-verbs-06", "شرب", "shariba", "drink", "verb", "A1", "أنا أشرب كل يوم.", "I drink every day.", "verbs"],
  ["ar-vocab-verbs-07", "تحدث", "taḥaddatha", "speak", "verb", "A1", "أنا أتحدث كل يوم.", "I speak every day.", "verbs"],
  ["ar-vocab-verbs-08", "استمع", "istamaʿa", "listen", "verb", "A1", "أنا أستمع كل يوم.", "I listen every day.", "verbs"],
  ["ar-vocab-verbs-09", "قرأ", "qaraʾa", "read", "verb", "A1", "أنا أقرأ كل يوم.", "I read every day.", "verbs"],
  ["ar-vocab-verbs-10", "كتب", "kataba", "write", "verb", "A1", "أنا أكتب كل يوم.", "I write every day.", "verbs"],
  ["ar-vocab-verbs-11", "تعلم", "taʿallama", "learn", "verb", "A1", "أنا أتعلم كل يوم.", "I learn every day.", "verbs"],
  ["ar-vocab-verbs-12", "علم", "ʿallama", "teach", "verb", "A1", "أنا أعلم كل يوم.", "I teach every day.", "verbs"],
  ["ar-vocab-verbs-13", "عمل", "ʿamila", "work", "verb", "A1", "أنا أعمل كل يوم.", "I work every day.", "verbs"],
  ["ar-vocab-verbs-14", "عاش", "ʿāsha", "live", "verb", "A2", "أنا أعيش كل يوم.", "I live every day.", "verbs"],
  ["ar-vocab-verbs-15", "أراد", "arāda", "want", "verb", "A2", "أنا أريد كل يوم.", "I want every day.", "verbs"],
  ["ar-vocab-verbs-16", "احتاج", "iḥtāja", "need", "verb", "A2", "أنا أحتاج كل يوم.", "I need every day.", "verbs"],
  ["ar-vocab-verbs-17", "اشترى", "ishtarā", "buy", "verb", "A2", "أنا أشتري كل يوم.", "I buy every day.", "verbs"],
  ["ar-vocab-verbs-18", "باع", "bāʿa", "sell", "verb", "A2", "أنا أبيع كل يوم.", "I sell every day.", "verbs"],
  ["ar-vocab-verbs-19", "فتح", "fataḥa", "open", "verb", "A2", "أنا أفتح كل يوم.", "I open every day.", "verbs"],
  ["ar-vocab-verbs-20", "أغلق", "aghlāqa", "close", "verb", "A2", "أنا أغلق كل يوم.", "I close every day.", "verbs"],
  ["ar-vocab-verbs-21", "مشى", "mashā", "walk", "verb", "A2", "أنا أمشي كل يوم.", "I walk every day.", "verbs"],
  ["ar-vocab-verbs-22", "جرى", "jarā", "run", "verb", "B1", "أنا أجري كل يوم.", "I run every day.", "verbs"],
  ["ar-vocab-verbs-23", "نام", "nāma", "sleep", "verb", "B1", "أنا أنام كل يوم.", "I sleep every day.", "verbs"],
  ["ar-vocab-verbs-24", "استيقظ", "istayqaẓa", "wake up", "verb", "B1", "أنا أستيقظ كل يوم.", "I wake up every day.", "verbs"],
  ["ar-vocab-verbs-25", "رأى", "raʾā", "see", "verb", "B1", "أنا أرى كل يوم.", "I see every day.", "verbs"],
  ["ar-vocab-verbs-26", "سمع", "samiʿa", "hear", "verb", "B1", "أنا أسمع كل يوم.", "I hear every day.", "verbs"],
  ["ar-vocab-verbs-27", "عرف", "ʿarafa", "know", "verb", "B1", "أنا أعرف كل يوم.", "I know every day.", "verbs"],
  ["ar-vocab-verbs-28", "فكر", "fakkara", "think", "verb", "B1", "أنا أفكر كل يوم.", "I think every day.", "verbs"],
  ["ar-vocab-verbs-29", "ساعد", "sāʿada", "help", "verb", "B2", "أنا أساعد كل يوم.", "I help every day.", "verbs"],
  ["ar-vocab-verbs-30", "سأل", "saʾala", "ask", "verb", "B2", "أنا أسأل كل يوم.", "I ask every day.", "verbs"],
  ["ar-vocab-verbs-31", "أعطى", "aʿṭā", "give", "verb", "B2", "أنا أعطي كل يوم.", "I give every day.", "verbs"],
  ["ar-vocab-verbs-32", "أخذ", "akhadha", "take", "verb", "B2", "أنا آخذ كل يوم.", "I take every day.", "verbs"],
  ["ar-vocab-verbs-33", "صنع", "ṣanaʿa", "make", "verb", "B2", "أنا أصنع كل يوم.", "I make every day.", "verbs"],
  ["ar-vocab-verbs-34", "لعب", "laʿiba", "play", "verb", "C1", "أنا ألعب كل يوم.", "I play every day.", "verbs"],
  ["ar-vocab-verbs-35", "سافر", "sāfara", "travel", "verb", "C1", "أنا أسافر كل يوم.", "I travel every day.", "verbs"],
  ["ar-vocab-verbs-36", "تذكر", "tadhakkara", "remember", "verb", "C1", "أنا أتذكر كل يوم.", "I remember every day.", "verbs"],
  ["ar-vocab-adjectives-01", "كبير", "kabīr", "big", "adjective", "A1", "هذا كبير جدًا.", "This is very big.", "adjectives"],
  ["ar-vocab-adjectives-02", "صغير", "ṣaghīr", "small", "adjective", "A1", "هذا صغير جدًا.", "This is very small.", "adjectives"],
  ["ar-vocab-adjectives-03", "جديد", "jadīd", "new", "adjective", "A1", "هذا جديد جدًا.", "This is very new.", "adjectives"],
  ["ar-vocab-adjectives-04", "قديم", "qadīm", "old", "adjective", "A1", "هذا قديم جدًا.", "This is very old.", "adjectives"],
  ["ar-vocab-adjectives-05", "جيد", "jayyid", "good", "adjective", "A1", "هذا جيد جدًا.", "This is very good.", "adjectives"],
  ["ar-vocab-adjectives-06", "سيئ", "sayyiʾ", "bad", "adjective", "A1", "هذا سيئ جدًا.", "This is very bad.", "adjectives"],
  ["ar-vocab-adjectives-07", "جميل", "jamīl", "beautiful", "adjective", "A1", "هذا جميل جدًا.", "This is very beautiful.", "adjectives"],
  ["ar-vocab-adjectives-08", "سريع", "sarīʿ", "fast", "adjective", "A1", "هذا سريع جدًا.", "This is very fast.", "adjectives"],
  ["ar-vocab-adjectives-09", "بطيء", "baṭīʾ", "slow", "adjective", "A1", "هذا بطيء جدًا.", "This is very slow.", "adjectives"],
  ["ar-vocab-adjectives-10", "سهل", "sahl", "easy", "adjective", "A2", "هذا سهل جدًا.", "This is very easy.", "adjectives"],
  ["ar-vocab-adjectives-11", "صعب", "ṣaʿb", "difficult", "adjective", "A2", "هذا صعب جدًا.", "This is very difficult.", "adjectives"],
  ["ar-vocab-adjectives-12", "مهم", "muhimm", "important", "adjective", "A2", "هذا مهم جدًا.", "This is very important.", "adjectives"],
  ["ar-vocab-adjectives-13", "حار", "ḥārr", "hot", "adjective", "A2", "هذا حار جدًا.", "This is very hot.", "adjectives"],
  ["ar-vocab-adjectives-14", "بارد", "bārid", "cold", "adjective", "A2", "هذا بارد جدًا.", "This is very cold.", "adjectives"],
  ["ar-vocab-adjectives-15", "دافئ", "dāfiʾ", "warm", "adjective", "B1", "هذا دافئ جدًا.", "This is very warm.", "adjectives"],
  ["ar-vocab-adjectives-16", "شاب", "shābb", "young", "adjective", "B1", "هذا شاب جدًا.", "This is very young.", "adjectives"],
  ["ar-vocab-adjectives-17", "قوي", "qawī", "strong", "adjective", "B1", "هذا قوي جدًا.", "This is very strong.", "adjectives"],
  ["ar-vocab-adjectives-18", "ضعيف", "ḍaʿīf", "weak", "adjective", "B1", "هذا ضعيف جدًا.", "This is very weak.", "adjectives"],
  ["ar-vocab-adjectives-19", "غني", "ghanī", "rich", "adjective", "B1", "هذا غني جدًا.", "This is very rich.", "adjectives"],
  ["ar-vocab-adjectives-20", "فقير", "faqīr", "poor", "adjective", "B2", "هذا فقير جدًا.", "This is very poor.", "adjectives"],
  ["ar-vocab-adjectives-21", "نظيف", "naẓīf", "clean", "adjective", "B2", "هذا نظيف جدًا.", "This is very clean.", "adjectives"],
  ["ar-vocab-adjectives-22", "متسخ", "muttasikh", "dirty", "adjective", "B2", "هذا متسخ جدًا.", "This is very dirty.", "adjectives"],
  ["ar-vocab-adjectives-23", "قريب", "qarīb", "near", "adjective", "C1", "هذا قريب جدًا.", "This is very near.", "adjectives"],
  ["ar-vocab-adjectives-24", "بعيد", "baʿīd", "far", "adjective", "C1", "هذا بعيد جدًا.", "This is very far.", "adjectives"],
  ["ar-vocab-work-21", "المساءلة", "al-musāʾala", "accountability", "noun", "C2", "تعزز المساءلة ثقة الجمهور.", "Accountability strengthens public trust.", "work"],
  ["ar-vocab-work-22", "التوافق", "al-tawāfuq", "consensus", "noun", "C2", "توصلوا إلى توافق بعد أشهر من التفاوض.", "They reached a consensus after months of negotiation.", "work"],
  ["ar-vocab-work-23", "السرية", "al-sirriyya", "confidentiality; discretion", "noun", "C2", "تعاملت مع الأمر بسرية تامة.", "She handled the matter with complete confidentiality.", "work"],
  ["ar-vocab-work-24", "الموعد النهائي الصارم", "al-mawʿid al-nihāʾī al-ṣārim", "strict final deadline", "noun", "C2", "ينتهي الموعد النهائي الصارم يوم الجمعة.", "The strict final deadline ends on Friday.", "work"],
  ["ar-vocab-verbs-37", "اعتبره أمرًا مسلمًا به", "iʿtabarahu amran musallaman bihi", "to take for granted", "verb", "C2", "لا تعتبر دعمه أمرًا مسلمًا به.", "Do not take his support for granted.", "verbs"],
  ["ar-vocab-verbs-38", "تحفّظ في كلامه", "taḥaffaẓa fī kalāmihi", "to hedge one's words", "verb", "C2", "تحفّظ في كلامه عندما سُئل عن القرار.", "He hedged his words when asked about the decision.", "verbs"],
  ["ar-vocab-verbs-39", "استغنى عن", "istaghnā ʿan", "to do without", "verb", "C2", "يمكننا الاستغناء عن هذا الإجراء.", "We can do without that procedure.", "verbs"],
  ["ar-vocab-verbs-40", "التزم بـ", "iltazama bi", "to abide by; to adhere to", "verb", "C2", "يجب أن يلتزم بما تم الاتفاق عليه.", "He must abide by what was agreed.", "verbs"],
  ["ar-vocab-adjectives-25", "لا مفر منه", "lā mafarra minhu", "unavoidable; inescapable", "adjective", "C2", "إنها مسؤولية لا مفر منها.", "It is an unavoidable responsibility.", "adjectives"],
  ["ar-vocab-adjectives-26", "مفصّل", "mufaṣṣal", "detailed", "adjective", "C2", "قدّمت تقريرًا مفصّلًا.", "She presented a detailed report.", "adjectives"],
  ["ar-vocab-adjectives-27", "مفرط", "mufriṭ", "excessive", "adjective", "C2", "تبيّن أن التكلفة مفرطة.", "The cost turned out to be excessive.", "adjectives"],
  ["ar-vocab-adjectives-28", "مؤثر", "muʾaththir", "touching; moving", "adjective", "C2", "يحتفظ بذكرى مؤثرة من طفولته.", "He keeps a touching memory of his childhood.", "adjectives"],
  ["ar-vocab-emotions-15", "الحنين", "al-ḥanīn", "longing; nostalgia", "noun", "C2", "تشعر بالحنين إلى وطنها.", "She feels a longing for her homeland.", "emotions"],
  ["ar-vocab-emotions-16", "السكينة", "al-sakīna", "serenity; peace of mind", "noun", "C2", "بحث عن السكينة بعيدًا عن الضجيج.", "He sought serenity away from the noise.", "emotions"],
  ["ar-vocab-emotions-17", "الانزعاج", "al-inziʿāj", "unease; discomfort", "noun", "C2", "سبب لها الخبر انزعاجًا عميقًا.", "The news caused her deep unease.", "emotions"],
  ["ar-vocab-emotions-18", "الابتهاج", "al-ibtihāj", "jubilation; rejoicing", "noun", "C2", "استُقبل الخبر بابتهاج.", "The news was received with jubilation.", "emotions"],
];
const vocab: Vocab[] = vocabRows.map(([id, word, roman, meaning, pos, level, example, exampleEn, category]) => ({
  id, word, ...(roman ? { roman } : {}), meaning, pos, level, example, exampleEn, category,
}));

// [id, text, roman, meaning, situation, level]
type PhraseRow = [string, string, string, string, string, string];
const phraseRows: PhraseRow[] = [
  ["ar-phrase-01", "مرحبًا! كيف حالك؟", "Marḥaban! Kayfa ḥāluk?", "Hello, how are you?", "greeting", "A1"],
  ["ar-phrase-02", "أنا بخير، شكرًا.", "Anā bi-khayr, shukran.", "I am fine, thank you.", "greeting", "A1"],
  ["ar-phrase-03", "ما اسمك؟", "Mā ismuk?", "What is your name?", "introductions", "A1"],
  ["ar-phrase-04", "اسمي آنا.", "Ismī Ānā.", "My name is Ana.", "introductions", "A1"],
  ["ar-phrase-05", "من أين أنت؟", "Min ayna ant?", "Where are you from?", "introductions", "A1"],
  ["ar-phrase-06", "أنا من كندا.", "Anā min Kanadā.", "I am from Canada.", "introductions", "A1"],
  ["ar-phrase-07", "هل تتحدث الإنجليزية؟", "Hal tataḥaddath al-inglīziyya?", "Do you speak English?", "language", "A1"],
  ["ar-phrase-08", "أتحدث قليلًا.", "Ataḥaddath qalīlan.", "I speak a little.", "language", "A1"],
  ["ar-phrase-09", "لا أفهم.", "Lā afham.", "I do not understand.", "language", "A1"],
  ["ar-phrase-10", "هل يمكنك التكرار من فضلك؟", "Hal yumkinuka al-tikrār min faḍlik?", "Can you repeat that, please?", "language", "A2"],
  ["ar-phrase-11", "كم يكلف هذا؟", "Kam yukallif hādhā?", "How much does this cost?", "shopping", "A1"],
  ["ar-phrase-12", "هذا غالٍ جدًا.", "Hādhā ghālin jiddan.", "That is too expensive.", "shopping", "A2"],
  ["ar-phrase-13", "أريد قهوة من فضلك.", "Urīdu qahwa min faḍlik.", "I would like a coffee, please.", "cafe", "A1"],
  ["ar-phrase-14", "الحساب من فضلك.", "Al-ḥisāb min faḍlik.", "The bill, please.", "restaurant", "A1"],
  ["ar-phrase-15", "أين الحمام؟", "Ayna al-ḥammām?", "Where is the bathroom?", "directions", "A1"],
  ["ar-phrase-16", "أين محطة القطار؟", "Ayna maḥaṭṭat al-qiṭār?", "Where is the train station?", "directions", "A1"],
  ["ar-phrase-17", "انعطف يسارًا عند الزاوية.", "Inʿaṭif yasāran ʿinda al-zāwiya.", "Turn left at the corner.", "directions", "A2"],
  ["ar-phrase-18", "سر إلى الأمام مباشرة.", "Sir ilā al-amām mubāsharatan.", "Go straight ahead.", "directions", "A2"],
  ["ar-phrase-19", "أحتاج إلى مساعدة.", "Aḥtāju ilā musāʿada.", "I need help.", "emergency", "A1"],
  ["ar-phrase-20", "اتصل بطبيب من فضلك.", "Ittaṣil bi-ṭabīb min faḍlik.", "Call a doctor, please.", "emergency", "A2"],
  ["ar-phrase-21", "لدي حجز.", "Ladayya ḥajz.", "I have a reservation.", "hotel", "A2"],
  ["ar-phrase-22", "متى الفطور؟", "Matā al-faṭūr?", "What time is breakfast?", "hotel", "A2"],
  ["ar-phrase-23", "تذكرة إلى وسط المدينة من فضلك.", "Tadhkira ilā wasaṭ al-madīna min faḍlik.", "A ticket to the city center, please.", "transport", "A2"],
  ["ar-phrase-24", "متى تغادر الحافلة؟", "Matā tughādir al-ḥāfila?", "When does the bus leave?", "transport", "A2"],
  ["ar-phrase-25", "أنا تائه.", "Anā tāʾih.", "I am lost.", "travel", "A2"],
  ["ar-phrase-26", "هل يمكنك أن تريني على الخريطة؟", "Hal yumkinuka an turiyanī ʿalā al-kharīṭa?", "Can you show me on the map?", "travel", "A2"],
  ["ar-phrase-27", "كم الساعة؟", "Kam al-sāʿa?", "What time is it?", "time", "A1"],
  ["ar-phrase-28", "أراك غدًا.", "Arāka ghadan.", "See you tomorrow.", "farewell", "A1"],
  ["ar-phrase-29", "عيد ميلاد سعيد!", "ʿĪd mīlād saʿīd!", "Happy birthday!", "celebration", "A1"],
  ["ar-phrase-30", "مبارك!", "Mubārak!", "Congratulations!", "celebration", "A2"],
  ["ar-phrase-31", "آسف على التأخير.", "Āsif ʿalā al-taʾkhīr.", "I am sorry I am late.", "apology", "A2"],
  ["ar-phrase-32", "لا مشكلة.", "Lā mushkila.", "No problem at all.", "apology", "A1"],
  ["ar-phrase-33", "أتفق معك.", "Attafiq maʿak.", "I agree with you.", "opinion", "B1"],
  ["ar-phrase-34", "في رأيي، يعتمد الأمر.", "Fī raʾyī, yaʿtamid al-amr.", "In my opinion, it depends.", "opinion", "B1"],
  ["ar-phrase-35", "هل يمكننا اللقاء الأسبوع المقبل؟", "Hal yumkinunā al-liqāʾ al-usbūʿ al-muqbil?", "Could we meet next week?", "work", "B1"],
  ["ar-phrase-36", "سأرسل لك بريدًا إلكترونيًا.", "Sa-ursil laka barīdan iliktrūniyyan.", "I will send you an email.", "work", "B1"],
  ["ar-phrase-37", "أتعلم منذ سنتين.", "Ataʿallam mundhu sanatayn.", "I have been learning for two years.", "language", "B1"],
  ["ar-phrase-38", "الممارسة تصنع التقدم.", "Al-mumārasa taṣnaʿ al-taqaddum.", "Practice makes progress.", "motivation", "B1"],
  ["ar-phrase-39", "المطر غزير جدًا.", "Al-maṭar ghazīr jiddan.", "It is raining cats and dogs.", "weather", "B2"],
  ["ar-phrase-40", "أن تأتي متأخرًا خير من ألا تأتي.", "An taʾtiya mutaʾakhkhiran khayr min allā taʾtiya.", "Better late than never.", "wisdom", "B2"],
  ["ar-phrase-41", "الأفعال تتكلم أكثر من الكلمات.", "Al-afʿāl tatakallam akthar min al-kalimāt.", "Actions speak louder than words.", "wisdom", "C1"],
  ["ar-phrase-42", "المعرفة قوة.", "Al-maʿrifa quwwa.", "Knowledge is power.", "wisdom", "C1"],
  ["ar-phrase-43", "في نهاية المطاف، تتحدث الحقائق عن نفسها.", "Fī nihāyat al-maṭāf, tataḥaddath al-ḥaqāʾiq ʿan nafsihā.", "At the end of the day, the facts speak for themselves.", "wisdom", "C2"],
  ["ar-phrase-44", "لا داعي للمبالغة؛ ينبغي الحفاظ على التوازن في الحكم.", "Lā dāʿī lil-mubālagha; yanbaghī al-ḥifāẓ ʿalā al-tawāzun fī al-ḥukm.", "There is no need to exaggerate; judgment should stay balanced.", "opinion", "C2"],
];
const phrases: Phrase[] = phraseRows.map(([id, text, roman, meaning, situation, level]) => ({
  id, text, ...(roman ? { roman } : {}), meaning, situation, level,
}));

export const ar: LanguagePack = {
  code: "ar",
  name: "Arabic",
  nativeName: "العربية",
  flagLabel: "Saudi Arabia",
  family: "Semitic (Afroasiatic)",
  speakers: "About 380 million speakers worldwide",
  script: "Arabic alphabet (right to left)",
  greeting: "مرحبًا! كيف حالك؟",
  vocab,
  phrases,
  grammar: [
 {
  "id": "ar-grammar-01",
  "title": "Nominal sentences",
  "level": "A1",
  "rule": "Present-tense sentences need no 'be': anā ṭālib, I am a student.",
  "why": "Arabic states identity by juxtaposition.",
  "examples": [
   {
    "text": "أنا طالب.",
    "meaning": "I am a student."
   },
   {
    "text": "البيت كبير.",
    "meaning": "The house is big."
   },
   {
    "text": "هي معلمة.",
    "meaning": "She is a teacher."
   }
  ],
  "mistakes": [
   "Inserting a present 'be' verb.",
   "Wrong gender agreement."
  ],
  "culture": "Greetings like as-salāmu ʿalaykum carry peace wishes.",
  "practice": [
   {
    "prompt": "أنا ___ .",
    "answer": "طالب",
    "choices": [
     "طالب",
     "يكون طالبا",
     "كان طالبا"
    ]
   },
   {
    "prompt": "البيت ___ .",
    "answer": "كبير",
    "choices": [
     "كبير",
     "يكون كبيرا",
     "كان كبيرا"
    ]
   },
   {
    "prompt": "هي ___ .",
    "answer": "معلمة",
    "choices": [
     "معلمة",
     "يكون معلمة",
     "كان معلمة"
    ]
   }
  ]
 },
 {
  "id": "ar-grammar-02",
  "title": "Definite article al-",
  "level": "A1",
  "rule": "Al- makes nouns definite; sun letters assimilate the l: ash-shams.",
  "why": "Definiteness drives adjective agreement.",
  "examples": [
   {
    "text": "الكتاب جديد.",
    "meaning": "The book is new."
   },
   {
    "text": "الشمس حارة.",
    "meaning": "The sun is hot."
   },
   {
    "text": "القمر جميل.",
    "meaning": "The moon is beautiful."
   }
  ],
  "mistakes": [
   "Pronouncing l before sun letters.",
   "Adding al- to proper names."
  ],
  "culture": "Many English words carry al-: algebra, algorithm.",
  "practice": [
   {
    "prompt": "___ كتاب جديد.",
    "answer": "ال",
    "choices": [
     "ال",
     "كتابا",
     "كتاب"
    ]
   },
   {
    "prompt": "___ شمس حارة.",
    "answer": "الشمس",
    "choices": [
     "الشمس",
     "ال شمس",
     "شمس"
    ]
   },
   {
    "prompt": "___ قمر جميل.",
    "answer": "القمر",
    "choices": [
     "القمر",
     "ال قمر",
     "قمر"
    ]
   }
  ]
 },
 {
  "id": "ar-grammar-03",
  "title": "Gender and agreement",
  "level": "A1",
  "rule": "Feminine often ends in -a (tāʾ marbūṭa); adjectives agree.",
  "why": "Agreement threads through sentences.",
  "examples": [
   {
    "text": "السيارة جديدة.",
    "meaning": "The car is new."
   },
   {
    "text": "الولد صغير.",
    "meaning": "The boy is small."
   },
   {
    "text": "المدينة كبيرة.",
    "meaning": "The city is big."
   }
  ],
  "mistakes": [
   "Masculine adjective with feminine noun.",
   "Forgetting exceptions like ash-shams."
  ],
  "culture": "Names often carry meanings like Layla, night.",
  "practice": [
   {
    "prompt": "السيارة ___ .",
    "answer": "جديدة",
    "choices": [
     "جديدة",
     "جديد",
     "جديدا"
    ]
   },
   {
    "prompt": "المدينة ___ .",
    "answer": "كبيرة",
    "choices": [
     "كبيرة",
     "كبير",
     "كبيرا"
    ]
   },
   {
    "prompt": "الولد ___ .",
    "answer": "صغير",
    "choices": [
     "صغير",
     "صغيرة",
     "صغيرا"
    ]
   }
  ]
 },
 {
  "id": "ar-grammar-04",
  "title": "Present tense verbs",
  "level": "A1",
  "rule": "Prefixes mark person: aktub, taktub, yaktub (I/you/he write).",
  "why": "Root-and-pattern morphology builds verb families.",
  "examples": [
   {
    "text": "أكتب كل يوم.",
    "meaning": "I write every day."
   },
   {
    "text": "هي تقرأ كتابًا.",
    "meaning": "She reads a book."
   },
   {
    "text": "نحن نتعلم العربية.",
    "meaning": "We learn Arabic."
   }
  ],
  "mistakes": [
   "Using past form for habits.",
   "Wrong prefix for she (ta-)."
  ],
  "culture": "Calligraphy turns verb roots into art.",
  "practice": [
   {
    "prompt": "أنا ___ كل يوم.",
    "answer": "أكتب",
    "choices": [
     "أكتب",
     "يكتب",
     "تكتب"
    ]
   },
   {
    "prompt": "هي ___ كتابًا.",
    "answer": "تقرأ",
    "choices": [
     "تقرأ",
     "يقرأ",
     "أقرأ"
    ]
   },
   {
    "prompt": "نحن ___ العربية.",
    "answer": "نتعلم",
    "choices": [
     "نتعلم",
     "يتعلم",
     "أتعلم"
    ]
   }
  ]
 },
 {
  "id": "ar-grammar-05",
  "title": "Past tense",
  "level": "A2",
  "rule": "Suffixes mark person: katabtu, katabta, kataba.",
  "why": "Past narration anchors stories and news.",
  "examples": [
   {
    "text": "كتبت رسالة أمس.",
    "meaning": "I wrote a letter yesterday."
   },
   {
    "text": "ذهب إلى السوق.",
    "meaning": "He went to the market."
   },
   {
    "text": "قرأنا القصة.",
    "meaning": "We read the story."
   }
  ],
  "mistakes": [
   "Using present with yesterday.",
   "Confusing katabtu and katabta vowels."
  ],
  "culture": "Oral storytelling preserves past-tense artistry.",
  "practice": [
   {
    "prompt": "أنا ___ أمس.",
    "answer": "كتبت",
    "choices": [
     "كتبت",
     "أكتب",
     "يكتب"
    ]
   },
   {
    "prompt": "هو ___ إلى السوق.",
    "answer": "ذهب",
    "choices": [
     "ذهب",
     "يذهب",
     "أذهب"
    ]
   },
   {
    "prompt": "نحن ___ القصة.",
    "answer": "قرأنا",
    "choices": [
     "قرأنا",
     "نقرأ",
     "يقرأ"
    ]
   }
  ]
 },
 {
  "id": "ar-grammar-06",
  "title": "Idafa possessive construction",
  "level": "A2",
  "rule": "Noun + noun shows possession: kitāb aṭ-ṭālib, the student's book.",
  "why": "Idafa links nouns without a possessive word.",
  "examples": [
   {
    "text": "كتاب الطالب جديد.",
    "meaning": "The student's book is new."
   },
   {
    "text": "باب البيت مفتوح.",
    "meaning": "The house door is open."
   },
   {
    "text": "مدينة القاهرة كبيرة.",
    "meaning": "The city of Cairo is big."
   }
  ],
  "mistakes": [
   "Adding al- to first noun.",
   "Using li- where idafa fits."
  ],
  "culture": "Place names often are idafa phrases.",
  "practice": [
   {
    "prompt": "___ الطالب جديد.",
    "answer": "كتاب",
    "choices": [
     "كتاب",
     "الكتاب",
     "كتابا"
    ]
   },
   {
    "prompt": "باب ___ مفتوح.",
    "answer": "البيت",
    "choices": [
     "البيت",
     "بيت",
     "بيتا"
    ]
   },
   {
    "prompt": "___ المعلم هنا.",
    "answer": "كتاب",
    "choices": [
     "كتاب",
     "الكتاب",
     "كتابا"
    ]
   }
  ]
 },
 {
  "id": "ar-grammar-07",
  "title": "Prepositions",
  "level": "A2",
  "rule": "Fī in, ʿalā on, ilā to, min from, maʿa with.",
  "why": "Prepositions govern genitive case endings in formal Arabic.",
  "examples": [
   {
    "text": "الكتاب على الطاولة.",
    "meaning": "The book is on the table."
   },
   {
    "text": "أذهب إلى المدرسة.",
    "meaning": "I go to school."
   },
   {
    "text": "أنا من مصر.",
    "meaning": "I am from Egypt."
   }
  ],
  "mistakes": [
   "Confusing ilā and fī.",
   "Dropping prepositions with go."
  ],
  "culture": "Hospitality phrases invite guests 'to' the house warmly.",
  "practice": [
   {
    "prompt": "الكتاب ___ الطاولة.",
    "answer": "على",
    "choices": [
     "على",
     "إلى",
     "من"
    ]
   },
   {
    "prompt": "أذهب ___ المدرسة.",
    "answer": "إلى",
    "choices": [
     "إلى",
     "على",
     "من"
    ]
   },
   {
    "prompt": "أنا ___ المغرب.",
    "answer": "من",
    "choices": [
     "من",
     "إلى",
     "على"
    ]
   }
  ]
 },
 {
  "id": "ar-grammar-08",
  "title": "Dual and plurals",
  "level": "B1",
  "rule": "Arabic has dual -ān/-ayn and broken plurals: kitāb → kutub.",
  "why": "Number is richer than singular/plural.",
  "examples": [
   {
    "text": "طالبان في الصف.",
    "meaning": "Two students are in class."
   },
   {
    "text": "الكتب على الرف.",
    "meaning": "The books are on the shelf."
   },
   {
    "text": "المدن كبيرة.",
    "meaning": "The cities are big."
   }
  ],
  "mistakes": [
   "Using plural for exactly two in formal style.",
   "Guessing broken plurals."
  ],
  "culture": "Poetry exploits dual imagery of two moons, two eyes.",
  "practice": [
   {
    "prompt": "___ في الصف.",
    "answer": "طالبان",
    "choices": [
     "طالبان",
     "طلاب",
     "طالب"
    ]
   },
   {
    "prompt": "___ على الرف.",
    "answer": "الكتب",
    "choices": [
     "الكتب",
     "الكتابان",
     "الكتاب"
    ]
   },
   {
    "prompt": "___ كبيرة.",
    "answer": "المدن",
    "choices": [
     "المدن",
     "المدينتان",
     "المدينة"
    ]
   }
  ]
 },
 {
  "id": "ar-grammar-09",
  "title": "Subjunctive after an/lan",
  "level": "B1",
  "rule": "An, lan, kay trigger subjunctive endings: urīdu an adhhab.",
  "why": "Purpose and future negation change verb endings.",
  "examples": [
   {
    "text": "أريد أن أذهب.",
    "meaning": "I want to go."
   },
   {
    "text": "لن أتأخر غدًا.",
    "meaning": "I will not be late tomorrow."
   },
   {
    "text": "أدرس لكي أنجح.",
    "meaning": "I study in order to succeed."
   }
  ],
  "mistakes": [
   "Indicative after an.",
   "Using lā for future negation."
  ],
  "culture": "Formal speeches mark these endings carefully.",
  "practice": [
   {
    "prompt": "أريد أن ___ .",
    "answer": "أذهب",
    "choices": [
     "أذهب",
     "أذهبُ",
     "ذهبت"
    ]
   },
   {
    "prompt": "لن ___ غدًا.",
    "answer": "أتأخر",
    "choices": [
     "أتأخر",
     "أتأخرُ",
     "تأخرت"
    ]
   },
   {
    "prompt": "أدرس لكي ___ .",
    "answer": "أنجح",
    "choices": [
     "أنجح",
     "أنجحُ",
     "نجحت"
    ]
   }
  ]
 },
 {
  "id": "ar-grammar-10",
  "title": "Root system",
  "level": "B1",
  "rule": "Three-letter roots generate families: k-t-b write, book, library, office.",
  "why": "Roots unlock vocabulary networks.",
  "examples": [
   {
    "text": "كتب الكاتب كتابًا.",
    "meaning": "The writer wrote a book."
   },
   {
    "text": "المكتبة قريبة.",
    "meaning": "The library is near."
   },
   {
    "text": "المكتب في المدينة.",
    "meaning": "The office is in the city."
   }
  ],
  "mistakes": [
   "Memorizing words without roots.",
   "Confusing similar roots."
  ],
  "culture": "Dictionaries organize by root.",
  "practice": [
   {
    "prompt": "جذر كتاب هو ___ .",
    "answer": "كتب",
    "choices": [
     "كتب",
     "قرأ",
     "ذهب"
    ]
   },
   {
    "prompt": "المكتبة من جذر ___ .",
    "answer": "كتب",
    "choices": [
     "كتب",
     "علم",
     "سفر"
    ]
   },
   {
    "prompt": "كاتب من جذر ___ .",
    "answer": "كتب",
    "choices": [
     "كتب",
     "حفظ",
     "درس"
    ]
   }
  ]
 },
 {
  "id": "ar-grammar-11",
  "title": "Conditional law and idha",
  "level": "B2",
  "rule": "Law for unreal, idhā for possible conditions.",
  "why": "Hypotheses split by reality.",
  "examples": [
   {
    "text": "لو كان عندي وقت، لسافرت.",
    "meaning": "If I had time, I would travel."
   },
   {
    "text": "إذا درست، نجحت.",
    "meaning": "If you study, you succeed."
   },
   {
    "text": "لو عرفت، لقلت لك.",
    "meaning": "If I had known, I would have told you."
   }
  ],
  "mistakes": [
   "Using law for likely events.",
   "Forgetting la- in unreal result."
  ],
  "culture": "Proverbs use law to warn against regret.",
  "practice": [
   {
    "prompt": "لو كان عندي مال، ___ .",
    "answer": "لسافرت",
    "choices": [
     "لسافرت",
     "أسافر غدا",
     "سافرت أمس"
    ]
   },
   {
    "prompt": "إذا اجتهدت، ___ .",
    "answer": "نجحت",
    "choices": [
     "نجحت",
     "لنجحت لو",
     "تنجح لو"
    ]
   },
   {
    "prompt": "لو رأيته، ___ له.",
    "answer": "لقلت",
    "choices": [
     "لقلت",
     "أقول غدا",
     "قلت أمس"
    ]
   }
  ]
 },
 {
  "id": "ar-grammar-12",
  "title": "Passive voice",
  "level": "C1",
  "rule": "Passive vowels: kutiba, the book was written; agent often omitted.",
  "why": "Formal news and science favor passive.",
  "examples": [
   {
    "text": "كُتب الكتاب قبل قرن.",
    "meaning": "The book was written a century ago."
   },
   {
    "text": "يُقال إن الصبر مفتاح الفرج.",
    "meaning": "It is said patience is the key to relief."
   },
   {
    "text": "فُتح الباب فجأة.",
    "meaning": "The door was opened suddenly."
   }
  ],
  "mistakes": [
   "Using active where agent unknown.",
   "Wrong passive vowel pattern."
  ],
  "culture": "Classical texts rely on passive elegance.",
  "practice": [
   {
    "prompt": "___ الكتاب قبل قرن.",
    "answer": "كُتب",
    "choices": [
     "كُتب",
     "كتبَ",
     "يكتب"
    ]
   },
   {
    "prompt": "___ إن العلم نور.",
    "answer": "يُقال",
    "choices": [
     "يُقال",
     "يقول",
     "قال"
    ]
   },
   {
    "prompt": "___ الباب فجأة.",
    "answer": "فُتح",
    "choices": [
     "فُتح",
     "فتحَ",
     "يفتح"
    ]
   }
  ]
 }
],
  dialogues: [
 {
  "id": "ar-dialogue-01",
  "title": "At the Cafe",
  "scenario": "Ordering drinks",
  "level": "A1",
  "lines": [
   {
    "speaker": "ليلى",
    "text": "مرحبًا! ماذا تريد؟",
    "meaning": "Hello! What would you like?"
   },
   {
    "speaker": "عمر",
    "text": "قهوة بالحليب من فضلك.",
    "meaning": "A coffee with milk, please."
   },
   {
    "speaker": "ليلى",
    "text": "شيء آخر؟",
    "meaning": "Anything else?"
   },
   {
    "speaker": "عمر",
    "text": "قطعة كعكة أيضًا من فضلك.",
    "meaning": "A piece of cake too, please."
   },
   {
    "speaker": "ليلى",
    "text": "تفضل. بالهناء!",
    "meaning": "Here you are. Enjoy!"
   },
   {
    "speaker": "عمر",
    "text": "شكرًا جزيلًا.",
    "meaning": "Thank you very much."
   }
  ]
 },
 {
  "id": "ar-dialogue-02",
  "title": "Asking Directions",
  "scenario": "Finding the station",
  "level": "A1",
  "lines": [
   {
    "speaker": "ليلى",
    "text": "عفوًا، أين المحطة؟",
    "meaning": "Excuse me, where is the station?"
   },
   {
    "speaker": "عمر",
    "text": "سر إلى الأمام ثم انعطف يسارًا.",
    "meaning": "Go straight, then turn left."
   },
   {
    "speaker": "ليلى",
    "text": "هل هي بعيدة من هنا؟",
    "meaning": "Is it far from here?"
   },
   {
    "speaker": "عمر",
    "text": "لا، خمس دقائق مشيًا تقريبًا.",
    "meaning": "No, about five minutes on foot."
   },
   {
    "speaker": "ليلى",
    "text": "شكرًا لمساعدتك.",
    "meaning": "Thank you for your help."
   },
   {
    "speaker": "عمر",
    "text": "على الرحب. رحلة سعيدة!",
    "meaning": "You are welcome. Good trip!"
   }
  ]
 },
 {
  "id": "ar-dialogue-03",
  "title": "At the Hotel",
  "scenario": "Checking in",
  "level": "A2",
  "lines": [
   {
    "speaker": "ليلى",
    "text": "مساء الخير، لدي حجز.",
    "meaning": "Good evening, I have a reservation."
   },
   {
    "speaker": "عمر",
    "text": "اسمك من فضلك؟",
    "meaning": "Your name, please?"
   },
   {
    "speaker": "ليلى",
    "text": "آنا غارسيا، لليلتين.",
    "meaning": "Ana Garcia, for two nights."
   },
   {
    "speaker": "عمر",
    "text": "هذا مفتاحك، غرفة اثني عشر.",
    "meaning": "Here is your key, room twelve."
   },
   {
    "speaker": "ليلى",
    "text": "متى الفطور؟",
    "meaning": "What time is breakfast?"
   },
   {
    "speaker": "عمر",
    "text": "من السابعة إلى العاشرة. تصبح على خير!",
    "meaning": "From seven to ten. Sleep well!"
   }
  ]
 },
 {
  "id": "ar-dialogue-04",
  "title": "At the Market",
  "scenario": "Buying fruit",
  "level": "A2",
  "lines": [
   {
    "speaker": "ليلى",
    "text": "كم سعر التفاح؟",
    "meaning": "How much are the apples?"
   },
   {
    "speaker": "عمر",
    "text": "يوروان للكيلو.",
    "meaning": "Two euros per kilo."
   },
   {
    "speaker": "ليلى",
    "text": "أريد كيلو من فضلك.",
    "meaning": "I will take one kilo, please."
   },
   {
    "speaker": "عمر",
    "text": "شيء آخر اليوم؟",
    "meaning": "Anything else today?"
   },
   {
    "speaker": "ليلى",
    "text": "هذا كل شيء، شكرًا.",
    "meaning": "That is all, thank you."
   },
   {
    "speaker": "عمر",
    "text": "هذا الباقي.",
    "meaning": "Here is your change."
   }
  ]
 },
 {
  "id": "ar-dialogue-05",
  "title": "Making Plans",
  "scenario": "Weekend plans",
  "level": "A2",
  "lines": [
   {
    "speaker": "ليلى",
    "text": "ماذا تفعل في عطلة نهاية الأسبوع؟",
    "meaning": "What are you doing this weekend?"
   },
   {
    "speaker": "عمر",
    "text": "أزور أختي.",
    "meaning": "I am visiting my sister."
   },
   {
    "speaker": "ليلى",
    "text": "هل تريد العشاء يوم الأحد؟",
    "meaning": "Would you like to have dinner on Sunday?"
   },
   {
    "speaker": "عمر",
    "text": "نعم، يبدو رائعًا.",
    "meaning": "Yes, that sounds wonderful."
   },
   {
    "speaker": "ليلى",
    "text": "هل نلتقي في السابعة؟",
    "meaning": "Shall we meet at seven?"
   },
   {
    "speaker": "عمر",
    "text": "ممتاز، أراك عندها.",
    "meaning": "Perfect, see you then."
   }
  ]
 },
 {
  "id": "ar-dialogue-06",
  "title": "At the Doctor",
  "scenario": "Feeling ill",
  "level": "B1",
  "lines": [
   {
    "speaker": "ليلى",
    "text": "ما المشكلة؟",
    "meaning": "What seems to be the problem?"
   },
   {
    "speaker": "عمر",
    "text": "عندي صداع منذ أمس.",
    "meaning": "I have had a headache since yesterday."
   },
   {
    "speaker": "ليلى",
    "text": "هل عندك حمى؟",
    "meaning": "Do you have a fever?"
   },
   {
    "speaker": "عمر",
    "text": "قليلًا، وأشعر بالتعب.",
    "meaning": "A little, and I feel tired."
   },
   {
    "speaker": "ليلى",
    "text": "استرح واشرب ماء كثيرًا.",
    "meaning": "Rest and drink plenty of water."
   },
   {
    "speaker": "عمر",
    "text": "شكرًا يا دكتور.",
    "meaning": "Thank you, doctor."
   }
  ]
 },
 {
  "id": "ar-dialogue-07",
  "title": "Job Interview",
  "scenario": "Talking about experience",
  "level": "B1",
  "lines": [
   {
    "speaker": "ليلى",
    "text": "حدثني عن خبرتك.",
    "meaning": "Tell me about your experience."
   },
   {
    "speaker": "عمر",
    "text": "أعمل في المبيعات منذ ثلاث سنوات.",
    "meaning": "I have worked in sales for three years."
   },
   {
    "speaker": "ليلى",
    "text": "لماذا تريد هذا العمل؟",
    "meaning": "Why do you want this job?"
   },
   {
    "speaker": "عمر",
    "text": "أحب مساعدة العملاء في حل المشكلات.",
    "meaning": "I enjoy helping customers solve problems."
   },
   {
    "speaker": "ليلى",
    "text": "متى يمكنك البدء؟",
    "meaning": "When could you start?"
   },
   {
    "speaker": "عمر",
    "text": "يمكنني البدء الاثنين المقبل.",
    "meaning": "I could start next Monday."
   }
  ]
 },
 {
  "id": "ar-dialogue-08",
  "title": "Renting an Apartment",
  "scenario": "Viewing a flat",
  "level": "B2",
  "lines": [
   {
    "speaker": "ليلى",
    "text": "الشقة فيها غرفتا نوم.",
    "meaning": "The apartment has two bedrooms."
   },
   {
    "speaker": "عمر",
    "text": "هل المطبخ مشمول؟",
    "meaning": "Is the kitchen included?"
   },
   {
    "speaker": "ليلى",
    "text": "نعم، وهناك شرفة صغيرة.",
    "meaning": "Yes, and there is a small balcony."
   },
   {
    "speaker": "عمر",
    "text": "كم الإيجار الشهري؟",
    "meaning": "How much is the monthly rent?"
   },
   {
    "speaker": "ليلى",
    "text": "ثمانمائة، شامل المرافق.",
    "meaning": "Eight hundred, utilities included."
   },
   {
    "speaker": "عمر",
    "text": "متى يمكنني الانتقال؟",
    "meaning": "When can I move in?"
   }
  ]
 }
],
  stories: [
 {
  "id": "ar-story-01",
  "title": "The Lost Key",
  "level": "A1",
  "paragraphs": [
   {
    "text": "تمشي ماريا إلى البيت بعد المدرسة.",
    "meaning": "Maria walks home after school."
   },
   {
    "text": "تبحث في حقيبتها، لكن مفتاحها ليس هناك.",
    "meaning": "She looks in her bag, but her key is not there."
   },
   {
    "text": "تفتح جارتها الباب بابتسامة.",
    "meaning": "Her neighbor opens the door with a smile."
   },
   {
    "text": "تشكر ماريا وتشرب شايًا ساخنًا.",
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
  "id": "ar-story-02",
  "title": "A Trip to the Sea",
  "level": "A2",
  "paragraphs": [
   {
    "text": "في الصيف الماضي سافر توماس إلى البحر مع عائلته.",
    "meaning": "Last summer, Tomas traveled to the sea with his family."
   },
   {
    "text": "سبحوا كل صباح وأكلوا سمكًا طازجًا.",
    "meaning": "They swam every morning and ate fresh fish."
   },
   {
    "text": "في إحدى الأمسيات جاءت عاصفة فجأة.",
    "meaning": "One evening, a storm arrived suddenly."
   },
   {
    "text": "شاهدوا المطر من مقهى صغير وضحكوا.",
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
  "id": "ar-story-03",
  "title": "The Old Library",
  "level": "B1",
  "paragraphs": [
   {
    "text": "في وسط المدينة كانت مكتبة قديمة.",
    "meaning": "In the center of the city stood an old library."
   },
   {
    "text": "كل سبت قرأت إيلينا قصصًا للأطفال هناك.",
    "meaning": "Every Saturday, Elena read stories to children there."
   },
   {
    "text": "في يوم وجدت رسالة داخل كتاب منسي.",
    "meaning": "One day she found a letter inside a forgotten book."
   },
   {
    "text": "شكرت الرسالة القراء الذين يبقون القصص حية.",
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
  "id": "ar-story-04",
  "title": "The Mountain Guide",
  "level": "B2",
  "paragraphs": [
   {
    "text": "لعشرين سنة، قاد يوسف المسافرين عبر الجبال.",
    "meaning": "For twenty years, Yusuf guided travelers across the mountains."
   },
   {
    "text": "عرف كل طريق ونهر وملجأ عن ظهر قلب.",
    "meaning": "He knew every path, river, and shelter by heart."
   },
   {
    "text": "عندما غطى الضباب الطريق، وثق بذاكرته.",
    "meaning": "When fog covered the trail, he trusted his memory."
   },
   {
    "text": "قاد صوته الهادئ الجميع إلى البيت بأمان.",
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
  "verb": "كتب",
  "meaning": "to write",
  "tense": "present",
  "forms": [
   {
    "person": "أنا",
    "form": "أكتب"
   },
   {
    "person": "أنتَ",
    "form": "تكتب"
   },
   {
    "person": "هو/هي",
    "form": "يكتب"
   },
   {
    "person": "نحن",
    "form": "نكتب"
   },
   {
    "person": "أنتم",
    "form": "تكتبون"
   },
   {
    "person": "هم",
    "form": "يكتبون"
   }
  ]
 },
 {
  "verb": "قرأ",
  "meaning": "to read",
  "tense": "present",
  "forms": [
   {
    "person": "أنا",
    "form": "أقرأ"
   },
   {
    "person": "أنتَ",
    "form": "تقرأ"
   },
   {
    "person": "هو/هي",
    "form": "يقرأ"
   },
   {
    "person": "نحن",
    "form": "نقرأ"
   },
   {
    "person": "أنتم",
    "form": "تقرأون"
   },
   {
    "person": "هم",
    "form": "يقرأون"
   }
  ]
 },
 {
  "verb": "كان",
  "meaning": "to be",
  "tense": "past",
  "forms": [
   {
    "person": "أنا",
    "form": "كنت"
   },
   {
    "person": "أنتَ",
    "form": "كنت"
   },
   {
    "person": "هو/هي",
    "form": "كان"
   },
   {
    "person": "نحن",
    "form": "كنا"
   },
   {
    "person": "أنتم",
    "form": "كنتم"
   },
   {
    "person": "هم",
    "form": "كانوا"
   }
  ]
 },
 {
  "verb": "ذهب",
  "meaning": "to go",
  "tense": "present",
  "forms": [
   {
    "person": "أنا",
    "form": "أذهب"
   },
   {
    "person": "أنتَ",
    "form": "تذهب"
   },
   {
    "person": "هو/هي",
    "form": "يذهب"
   },
   {
    "person": "نحن",
    "form": "نذهب"
   },
   {
    "person": "أنتم",
    "form": "تذهبون"
   },
   {
    "person": "هم",
    "form": "يذهبون"
   }
  ]
 },
 {
  "verb": "أكل",
  "meaning": "to eat",
  "tense": "present",
  "forms": [
   {
    "person": "أنا",
    "form": "آكل"
   },
   {
    "person": "أنتَ",
    "form": "تأكل"
   },
   {
    "person": "هو/هي",
    "form": "يأكل"
   },
   {
    "person": "نحن",
    "form": "نأكل"
   },
   {
    "person": "أنتم",
    "form": "تأكلون"
   },
   {
    "person": "هم",
    "form": "يأكلون"
   }
  ]
 },
 {
  "verb": "عمل",
  "meaning": "to work",
  "tense": "present",
  "forms": [
   {
    "person": "أنا",
    "form": "أعمل"
   },
   {
    "person": "أنتَ",
    "form": "تعمل"
   },
   {
    "person": "هو/هي",
    "form": "يعمل"
   },
   {
    "person": "نحن",
    "form": "نعمل"
   },
   {
    "person": "أنتم",
    "form": "تعملون"
   },
   {
    "person": "هم",
    "form": "يعملون"
   }
  ]
 },
 {
  "verb": "استطاع",
  "meaning": "to be able",
  "tense": "present",
  "forms": [
   {
    "person": "أنا",
    "form": "أستطيع"
   },
   {
    "person": "أنتَ",
    "form": "تستطيع"
   },
   {
    "person": "هو/هي",
    "form": "يستطيع"
   },
   {
    "person": "نحن",
    "form": "نستطيع"
   },
   {
    "person": "أنتم",
    "form": "تستطيعون"
   },
   {
    "person": "هم",
    "form": "يستطيعون"
   }
  ]
 },
 {
  "verb": "كتب",
  "meaning": "to write",
  "tense": "past",
  "forms": [
   {
    "person": "أنا",
    "form": "كتبت"
   },
   {
    "person": "أنتَ",
    "form": "كتبت"
   },
   {
    "person": "هو/هي",
    "form": "كتب"
   },
   {
    "person": "نحن",
    "form": "كتبنا"
   },
   {
    "person": "أنتم",
    "form": "كتبتم"
   },
   {
    "person": "هم",
    "form": "كتبوا"
   }
  ]
 },
 {
  "verb": "أراد",
  "meaning": "to want",
  "tense": "present",
  "forms": [
   {
    "person": "أنا",
    "form": "أريد"
   },
   {
    "person": "أنتَ",
    "form": "تريد"
   },
   {
    "person": "هو/هي",
    "form": "يريد"
   },
   {
    "person": "نحن",
    "form": "نريد"
   },
   {
    "person": "أنتم",
    "form": "تريدون"
   },
   {
    "person": "هم",
    "form": "يريدون"
   }
  ]
 }
],
  scriptItems: [
 {
  "char": "ا",
  "roman": "ā",
  "sound": "long a as in father",
  "example": "باب (door)"
 },
 {
  "char": "ب",
  "roman": "b",
  "sound": "b as in boy",
  "example": "بيت (house)"
 },
 {
  "char": "ت",
  "roman": "t",
  "sound": "t as in top",
  "example": "تفاح (apple)"
 },
 {
  "char": "ث",
  "roman": "th",
  "sound": "th as in think",
  "example": "ثعلب (fox)"
 },
 {
  "char": "ج",
  "roman": "j",
  "sound": "j as in jam",
  "example": "جمل (camel)"
 },
 {
  "char": "ح",
  "roman": "ḥ",
  "sound": "voiceless pharyngeal h",
  "example": "حب (love)"
 },
 {
  "char": "خ",
  "roman": "kh",
  "sound": "kh like ch in Scottish loch",
  "example": "خبز (bread)"
 },
 {
  "char": "د",
  "roman": "d",
  "sound": "d as in do",
  "example": "دار (house)"
 },
 {
  "char": "ذ",
  "roman": "dh",
  "sound": "th as in this",
  "example": "ذهب (gold)"
 },
 {
  "char": "ر",
  "roman": "r",
  "sound": "rolled r",
  "example": "رجل (man)"
 },
 {
  "char": "ز",
  "roman": "z",
  "sound": "z as in zoo",
  "example": "زهرة (flower)"
 },
 {
  "char": "س",
  "roman": "s",
  "sound": "s as in sun",
  "example": "سلام (peace)"
 },
 {
  "char": "ش",
  "roman": "sh",
  "sound": "sh as in ship",
  "example": "شمس (sun)"
 },
 {
  "char": "ص",
  "roman": "ṣ",
  "sound": "emphatic s",
  "example": "صباح (morning)"
 },
 {
  "char": "ض",
  "roman": "ḍ",
  "sound": "emphatic d",
  "example": "ضوء (light)"
 },
 {
  "char": "ط",
  "roman": "ṭ",
  "sound": "emphatic t",
  "example": "طائر (bird)"
 },
 {
  "char": "ظ",
  "roman": "ẓ",
  "sound": "emphatic th/dh",
  "example": "ظهر (back)"
 },
 {
  "char": "ع",
  "roman": "ʿ",
  "sound": "voiced pharyngeal",
  "example": "عين (eye)"
 },
 {
  "char": "غ",
  "roman": "gh",
  "sound": "gh like French r",
  "example": "غابة (forest)"
 },
 {
  "char": "ف",
  "roman": "f",
  "sound": "f as in fish",
  "example": "فاكهة (fruit)"
 },
 {
  "char": "ق",
  "roman": "q",
  "sound": "deep k from back of throat",
  "example": "قمر (moon)"
 },
 {
  "char": "ك",
  "roman": "k",
  "sound": "k as in kite",
  "example": "كتاب (book)"
 },
 {
  "char": "ل",
  "roman": "l",
  "sound": "l as in light",
  "example": "ليل (night)"
 },
 {
  "char": "م",
  "roman": "m",
  "sound": "m as in mother",
  "example": "ماء (water)"
 },
 {
  "char": "ن",
  "roman": "n",
  "sound": "n as in no",
  "example": "نجم (star)"
 },
 {
  "char": "ه",
  "roman": "h",
  "sound": "h as in hat",
  "example": "هواء (air)"
 },
 {
  "char": "و",
  "roman": "w/ū",
  "sound": "w or long u",
  "example": "وردة (rose)"
 },
 {
  "char": "ي",
  "roman": "y/ī",
  "sound": "y or long i",
  "example": "يد (hand)"
 }
],
  culture: [
 {
  "title": "Hospitality",
  "body": "Guests are honored with coffee, dates and generous food; refusing outright can offend."
 },
 {
  "title": "Diglossia",
  "body": "Formal Modern Standard Arabic coexists with regional dialects for daily life."
 },
 {
  "title": "Calligraphy",
  "body": "Arabic script is an art form adorning mosques, manuscripts and modern design."
 },
 {
  "title": "Ramadan and Eid",
  "body": "Fasting month and its festivals shape calendars, meals and charity."
 },
 {
  "title": "Coffee ritual",
  "body": "Arabic coffee, qahwa, is poured in small cups as a welcome sign."
 },
 {
  "title": "Poetry heritage",
  "body": "Poetry has been prized for centuries, from pre-Islamic odes to modern verse."
 }
],
};
export default ar;
