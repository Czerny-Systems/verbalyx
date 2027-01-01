// Verbalyx German (de) content pack. Compact tuple rows are mapped to typed objects below.
import type { LanguagePack, Vocab, Phrase } from './types';

// [id, word, roman, meaning, pos, level, example, exampleEn, category]
type VocabRow = [string, string, string, string, string, string, string, string, string];
const vocabRows: VocabRow[] = [
  ["de-vocab-greetings-01", "hallo", "", "hello", "interjection", "A1", "Ich sage „hallo“.", "I say \"hello\".", "greetings"],
  ["de-vocab-greetings-02", "auf Wiedersehen", "", "goodbye", "interjection", "A1", "Ich sage „auf Wiedersehen“.", "I say \"goodbye\".", "greetings"],
  ["de-vocab-greetings-03", "bitte", "", "please", "interjection", "A1", "Ich sage „bitte“.", "I say \"please\".", "greetings"],
  ["de-vocab-greetings-04", "danke", "", "thank you", "interjection", "A1", "Ich sage „danke“.", "I say \"thank you\".", "greetings"],
  ["de-vocab-greetings-05", "ja", "", "yes", "interjection", "A2", "Ich sage „ja“.", "I say \"yes\".", "greetings"],
  ["de-vocab-greetings-06", "nein", "", "no", "interjection", "A2", "Ich sage „nein“.", "I say \"no\".", "greetings"],
  ["de-vocab-greetings-07", "es tut mir leid", "", "sorry", "interjection", "A2", "Ich sage „es tut mir leid“.", "I say \"sorry\".", "greetings"],
  ["de-vocab-greetings-08", "Entschuldigung", "", "excuse me", "interjection", "B1", "Ich sage „Entschuldigung“.", "I say \"excuse me\".", "greetings"],
  ["de-vocab-greetings-09", "guten Morgen", "", "good morning", "interjection", "B1", "Ich sage „guten Morgen“.", "I say \"good morning\".", "greetings"],
  ["de-vocab-greetings-10", "gute Nacht", "", "good night", "interjection", "B2", "Ich sage „gute Nacht“.", "I say \"good night\".", "greetings"],
  ["de-vocab-greetings-11", "willkommen", "", "welcome", "interjection", "B2", "Ich sage „willkommen“.", "I say \"welcome\".", "greetings"],
  ["de-vocab-greetings-12", "bis später", "", "see you later", "interjection", "C1", "Ich sage „bis später“.", "I say \"see you later\".", "greetings"],
  ["de-vocab-food-01", "das Wasser", "", "water", "noun", "A1", "Das ist das Wasser.", "This is the water.", "food"],
  ["de-vocab-food-02", "das Brot", "", "bread", "noun", "A1", "Das ist das Brot.", "This is the bread.", "food"],
  ["de-vocab-food-03", "der Reis", "", "rice", "noun", "A1", "Das ist der Reis.", "This is the rice.", "food"],
  ["de-vocab-food-04", "der Kaffee", "", "coffee", "noun", "A1", "Das ist der Kaffee.", "This is the coffee.", "food"],
  ["de-vocab-food-05", "der Tee", "", "tea", "noun", "A1", "Das ist der Tee.", "This is the tea.", "food"],
  ["de-vocab-food-06", "die Milch", "", "milk", "noun", "A1", "Das ist die Milch.", "This is the milk.", "food"],
  ["de-vocab-food-07", "der Käse", "", "cheese", "noun", "A1", "Das ist der Käse.", "This is the cheese.", "food"],
  ["de-vocab-food-08", "das Ei", "", "egg", "noun", "A1", "Das ist das Ei.", "This is the egg.", "food"],
  ["de-vocab-food-09", "der Apfel", "", "apple", "noun", "A1", "Das ist der Apfel.", "This is the apple.", "food"],
  ["de-vocab-food-10", "die Banane", "", "banana", "noun", "A1", "Das ist die Banane.", "This is the banana.", "food"],
  ["de-vocab-food-11", "die Orange", "", "orange", "noun", "A2", "Das ist die Orange.", "This is the orange.", "food"],
  ["de-vocab-food-12", "das Hähnchen", "", "chicken", "noun", "A2", "Das ist das Hähnchen.", "This is the chicken.", "food"],
  ["de-vocab-food-13", "der Fisch", "", "fish", "noun", "A2", "Das ist der Fisch.", "This is the fish.", "food"],
  ["de-vocab-food-14", "das Fleisch", "", "meat", "noun", "A2", "Das ist das Fleisch.", "This is the meat.", "food"],
  ["de-vocab-food-15", "die Suppe", "", "soup", "noun", "A2", "Das ist die Suppe.", "This is the soup.", "food"],
  ["de-vocab-food-16", "der Salat", "", "salad", "noun", "A2", "Das ist der Salat.", "This is the salad.", "food"],
  ["de-vocab-food-17", "der Kuchen", "", "cake", "noun", "A2", "Das ist der Kuchen.", "This is the cake.", "food"],
  ["de-vocab-food-18", "der Zucker", "", "sugar", "noun", "B1", "Das ist der Zucker.", "This is the sugar.", "food"],
  ["de-vocab-food-19", "das Salz", "", "salt", "noun", "B1", "Das ist das Salz.", "This is the salt.", "food"],
  ["de-vocab-food-20", "das Gemüse", "", "vegetable", "noun", "B1", "Das ist das Gemüse.", "This is the vegetable.", "food"],
  ["de-vocab-food-21", "das Obst", "", "fruit", "noun", "B1", "Das ist das Obst.", "This is the fruit.", "food"],
  ["de-vocab-food-22", "das Frühstück", "", "breakfast", "noun", "B1", "Das ist das Frühstück.", "This is the breakfast.", "food"],
  ["de-vocab-food-23", "das Mittagessen", "", "lunch", "noun", "B2", "Das ist das Mittagessen.", "This is the lunch.", "food"],
  ["de-vocab-food-24", "das Abendessen", "", "dinner", "noun", "B2", "Das ist das Abendessen.", "This is the dinner.", "food"],
  ["de-vocab-food-25", "das Restaurant", "", "restaurant", "noun", "B2", "Das ist das Restaurant.", "This is the restaurant.", "food"],
  ["de-vocab-food-26", "die Speisekarte", "", "menu", "noun", "B2", "Das ist die Speisekarte.", "This is the menu.", "food"],
  ["de-vocab-food-27", "die Rechnung", "", "bill", "noun", "C1", "Das ist die Rechnung.", "This is the bill.", "food"],
  ["de-vocab-food-28", "lecker", "", "delicious", "adjective", "C1", "Es ist sehr lecker.", "It is very delicious.", "food"],
  ["de-vocab-travel-01", "der Flughafen", "", "airport", "noun", "A1", "Das ist der Flughafen.", "This is the airport.", "travel"],
  ["de-vocab-travel-02", "der Zug", "", "train", "noun", "A1", "Das ist der Zug.", "This is the train.", "travel"],
  ["de-vocab-travel-03", "der Bus", "", "bus", "noun", "A1", "Das ist der Bus.", "This is the bus.", "travel"],
  ["de-vocab-travel-04", "das Auto", "", "car", "noun", "A1", "Das ist das Auto.", "This is the car.", "travel"],
  ["de-vocab-travel-05", "die Fahrkarte", "", "ticket", "noun", "A1", "Das ist die Fahrkarte.", "This is the ticket.", "travel"],
  ["de-vocab-travel-06", "das Hotel", "", "hotel", "noun", "A1", "Das ist das Hotel.", "This is the hotel.", "travel"],
  ["de-vocab-travel-07", "die Straße", "", "street", "noun", "A1", "Das ist die Straße.", "This is the street.", "travel"],
  ["de-vocab-travel-08", "die Stadt", "", "city", "noun", "A1", "Das ist die Stadt.", "This is the city.", "travel"],
  ["de-vocab-travel-09", "die Karte", "", "map", "noun", "A1", "Das ist die Karte.", "This is the map.", "travel"],
  ["de-vocab-travel-10", "der Reisepass", "", "passport", "noun", "A2", "Das ist der Reisepass.", "This is the passport.", "travel"],
  ["de-vocab-travel-11", "das Gepäck", "", "luggage", "noun", "A2", "Das ist das Gepäck.", "This is the luggage.", "travel"],
  ["de-vocab-travel-12", "der Bahnhof", "", "station", "noun", "A2", "Das ist der Bahnhof.", "This is the station.", "travel"],
  ["de-vocab-travel-13", "der Strand", "", "beach", "noun", "A2", "Das ist der Strand.", "This is the beach.", "travel"],
  ["de-vocab-travel-14", "die Brücke", "", "bridge", "noun", "A2", "Das ist die Brücke.", "This is the bridge.", "travel"],
  ["de-vocab-travel-15", "der Markt", "", "market", "noun", "B1", "Das ist der Markt.", "This is the market.", "travel"],
  ["de-vocab-travel-16", "das Museum", "", "museum", "noun", "B1", "Das ist das Museum.", "This is the museum.", "travel"],
  ["de-vocab-travel-17", "der Park", "", "park", "noun", "B1", "Das ist der Park.", "This is the park.", "travel"],
  ["de-vocab-travel-18", "das Taxi", "", "taxi", "noun", "B1", "Das ist das Taxi.", "This is the taxi.", "travel"],
  ["de-vocab-travel-19", "das Fahrrad", "", "bicycle", "noun", "B1", "Das ist das Fahrrad.", "This is the bicycle.", "travel"],
  ["de-vocab-travel-20", "das Boot", "", "boat", "noun", "B2", "Das ist das Boot.", "This is the boat.", "travel"],
  ["de-vocab-travel-21", "die Reise", "", "journey", "noun", "B2", "Das ist die Reise.", "This is the journey.", "travel"],
  ["de-vocab-travel-22", "die Insel", "", "island", "noun", "B2", "Das ist die Insel.", "This is the island.", "travel"],
  ["de-vocab-travel-23", "das Dorf", "", "village", "noun", "C1", "Das ist das Dorf.", "This is the village.", "travel"],
  ["de-vocab-travel-24", "die Grenze", "", "border", "noun", "C1", "Das ist die Grenze.", "This is the border.", "travel"],
  ["de-vocab-family-01", "die Mutter", "", "mother", "noun", "A1", "Das ist die Mutter.", "This is the mother.", "family"],
  ["de-vocab-family-02", "der Vater", "", "father", "noun", "A1", "Das ist der Vater.", "This is the father.", "family"],
  ["de-vocab-family-03", "die Schwester", "", "sister", "noun", "A1", "Das ist die Schwester.", "This is the sister.", "family"],
  ["de-vocab-family-04", "der Bruder", "", "brother", "noun", "A1", "Das ist der Bruder.", "This is the brother.", "family"],
  ["de-vocab-family-05", "das Kind", "", "child", "noun", "A1", "Das ist das Kind.", "This is the child.", "family"],
  ["de-vocab-family-06", "die Tochter", "", "daughter", "noun", "A1", "Das ist die Tochter.", "This is the daughter.", "family"],
  ["de-vocab-family-07", "der Sohn", "", "son", "noun", "A2", "Das ist der Sohn.", "This is the son.", "family"],
  ["de-vocab-family-08", "die Großmutter", "", "grandmother", "noun", "A2", "Das ist die Großmutter.", "This is the grandmother.", "family"],
  ["de-vocab-family-09", "der Großvater", "", "grandfather", "noun", "A2", "Das ist der Großvater.", "This is the grandfather.", "family"],
  ["de-vocab-family-10", "der Ehemann", "", "husband", "noun", "A2", "Das ist der Ehemann.", "This is the husband.", "family"],
  ["de-vocab-family-11", "die Ehefrau", "", "wife", "noun", "A2", "Das ist die Ehefrau.", "This is the wife.", "family"],
  ["de-vocab-family-12", "der Freund", "", "friend", "noun", "B1", "Das ist der Freund.", "This is the friend.", "family"],
  ["de-vocab-family-13", "die Familie", "", "family", "noun", "B1", "Das ist die Familie.", "This is the family.", "family"],
  ["de-vocab-family-14", "das Baby", "", "baby", "noun", "B1", "Das ist das Baby.", "This is the baby.", "family"],
  ["de-vocab-family-15", "der Onkel", "", "uncle", "noun", "B2", "Das ist der Onkel.", "This is the uncle.", "family"],
  ["de-vocab-family-16", "die Tante", "", "aunt", "noun", "B2", "Das ist die Tante.", "This is the aunt.", "family"],
  ["de-vocab-family-17", "der Cousin", "", "cousin", "noun", "C1", "Das ist der Cousin.", "This is the cousin.", "family"],
  ["de-vocab-family-18", "der Nachbar", "", "neighbor", "noun", "C1", "Das ist der Nachbar.", "This is the neighbor.", "family"],
  ["de-vocab-work-01", "die Arbeit", "", "job", "noun", "A1", "Das ist die Arbeit.", "This is the job.", "work"],
  ["de-vocab-work-02", "das Büro", "", "office", "noun", "A1", "Das ist das Büro.", "This is the office.", "work"],
  ["de-vocab-work-03", "der Lehrer", "", "teacher", "noun", "A1", "Das ist der Lehrer.", "This is the teacher.", "work"],
  ["de-vocab-work-04", "der Arzt", "", "doctor", "noun", "A1", "Das ist der Arzt.", "This is the doctor.", "work"],
  ["de-vocab-work-05", "der Student", "", "student", "noun", "A1", "Das ist der Student.", "This is the student.", "work"],
  ["de-vocab-work-06", "der Ingenieur", "", "engineer", "noun", "A1", "Das ist der Ingenieur.", "This is the engineer.", "work"],
  ["de-vocab-work-07", "die Besprechung", "", "meeting", "noun", "A1", "Das ist die Besprechung.", "This is the meeting.", "work"],
  ["de-vocab-work-08", "der Computer", "", "computer", "noun", "A2", "Das ist der Computer.", "This is the computer.", "work"],
  ["de-vocab-work-09", "das Telefon", "", "phone", "noun", "A2", "Das ist das Telefon.", "This is the phone.", "work"],
  ["de-vocab-work-10", "die E-Mail", "", "email", "noun", "A2", "Das ist die E-Mail.", "This is the email.", "work"],
  ["de-vocab-work-11", "das Geld", "", "money", "noun", "A2", "Das ist das Geld.", "This is the money.", "work"],
  ["de-vocab-work-12", "der Preis", "", "price", "noun", "A2", "Das ist der Preis.", "This is the price.", "work"],
  ["de-vocab-work-13", "das Geschäft", "", "shop", "noun", "B1", "Das ist das Geschäft.", "This is the shop.", "work"],
  ["de-vocab-work-14", "die Bank", "", "bank", "noun", "B1", "Das ist die Bank.", "This is the bank.", "work"],
  ["de-vocab-work-15", "die Schule", "", "school", "noun", "B1", "Das ist die Schule.", "This is the school.", "work"],
  ["de-vocab-work-16", "die Universität", "", "university", "noun", "B1", "Das ist die Universität.", "This is the university.", "work"],
  ["de-vocab-work-17", "das Buch", "", "book", "noun", "B2", "Das ist das Buch.", "This is the book.", "work"],
  ["de-vocab-work-18", "die Frage", "", "question", "noun", "B2", "Das ist die Frage.", "This is the question.", "work"],
  ["de-vocab-work-19", "die Antwort", "", "answer", "noun", "C1", "Das ist die Antwort.", "This is the answer.", "work"],
  ["de-vocab-work-20", "das Projekt", "", "project", "noun", "C1", "Das ist das Projekt.", "This is the project.", "work"],
  ["de-vocab-time-01", "heute", "", "today", "noun", "A1", "Das ist heute.", "This is today.", "time"],
  ["de-vocab-time-02", "morgen", "", "tomorrow", "noun", "A1", "Das ist morgen.", "This is tomorrow.", "time"],
  ["de-vocab-time-03", "gestern", "", "yesterday", "noun", "A1", "Das ist gestern.", "This is yesterday.", "time"],
  ["de-vocab-time-04", "der Tag", "", "day", "noun", "A1", "Das ist der Tag.", "This is the day.", "time"],
  ["de-vocab-time-05", "die Woche", "", "week", "noun", "A1", "Das ist die Woche.", "This is the week.", "time"],
  ["de-vocab-time-06", "der Monat", "", "month", "noun", "A1", "Das ist der Monat.", "This is the month.", "time"],
  ["de-vocab-time-07", "das Jahr", "", "year", "noun", "A2", "Das ist das Jahr.", "This is the year.", "time"],
  ["de-vocab-time-08", "der Morgen", "", "morning", "noun", "A2", "Das ist der Morgen.", "This is the morning.", "time"],
  ["de-vocab-time-09", "der Abend", "", "evening", "noun", "A2", "Das ist der Abend.", "This is the evening.", "time"],
  ["de-vocab-time-10", "die Nacht", "", "night", "noun", "A2", "Das ist die Nacht.", "This is the night.", "time"],
  ["de-vocab-time-11", "die Stunde", "", "hour", "noun", "A2", "Das ist die Stunde.", "This is the hour.", "time"],
  ["de-vocab-time-12", "die Minute", "", "minute", "noun", "B1", "Das ist die Minute.", "This is the minute.", "time"],
  ["de-vocab-time-13", "das Wochenende", "", "weekend", "noun", "B1", "Das ist das Wochenende.", "This is the weekend.", "time"],
  ["de-vocab-time-14", "die Jahreszeit", "", "season", "noun", "B1", "Das ist die Jahreszeit.", "This is the season.", "time"],
  ["de-vocab-time-15", "der Geburtstag", "", "birthday", "noun", "B2", "Das ist der Geburtstag.", "This is the birthday.", "time"],
  ["de-vocab-time-16", "der Urlaub", "", "holiday", "noun", "B2", "Das ist der Urlaub.", "This is the holiday.", "time"],
  ["de-vocab-time-17", "der Kalender", "", "calendar", "noun", "C1", "Das ist der Kalender.", "This is the calendar.", "time"],
  ["de-vocab-time-18", "die Zukunft", "", "future", "noun", "C1", "Das ist die Zukunft.", "This is the future.", "time"],
  ["de-vocab-nature-01", "die Sonne", "", "sun", "noun", "A1", "Das ist die Sonne.", "This is the sun.", "nature"],
  ["de-vocab-nature-02", "der Mond", "", "moon", "noun", "A1", "Das ist der Mond.", "This is the moon.", "nature"],
  ["de-vocab-nature-03", "der Stern", "", "star", "noun", "A1", "Das ist der Stern.", "This is the star.", "nature"],
  ["de-vocab-nature-04", "das Meer", "", "sea", "noun", "A1", "Das ist das Meer.", "This is the sea.", "nature"],
  ["de-vocab-nature-05", "der Fluss", "", "river", "noun", "A1", "Das ist der Fluss.", "This is the river.", "nature"],
  ["de-vocab-nature-06", "der Baum", "", "tree", "noun", "A1", "Das ist der Baum.", "This is the tree.", "nature"],
  ["de-vocab-nature-07", "die Blume", "", "flower", "noun", "A1", "Das ist die Blume.", "This is the flower.", "nature"],
  ["de-vocab-nature-08", "der Regen", "", "rain", "noun", "A2", "Das ist der Regen.", "This is the rain.", "nature"],
  ["de-vocab-nature-09", "der Schnee", "", "snow", "noun", "A2", "Das ist der Schnee.", "This is the snow.", "nature"],
  ["de-vocab-nature-10", "der Wind", "", "wind", "noun", "A2", "Das ist der Wind.", "This is the wind.", "nature"],
  ["de-vocab-nature-11", "das Feuer", "", "fire", "noun", "A2", "Das ist das Feuer.", "This is the fire.", "nature"],
  ["de-vocab-nature-12", "die Erde", "", "earth", "noun", "A2", "Das ist die Erde.", "This is the earth.", "nature"],
  ["de-vocab-nature-13", "der Himmel", "", "sky", "noun", "B1", "Das ist der Himmel.", "This is the sky.", "nature"],
  ["de-vocab-nature-14", "das Tier", "", "animal", "noun", "B1", "Das ist das Tier.", "This is the animal.", "nature"],
  ["de-vocab-nature-15", "der Hund", "", "dog", "noun", "B1", "Das ist der Hund.", "This is the dog.", "nature"],
  ["de-vocab-nature-16", "die Katze", "", "cat", "noun", "B1", "Das ist die Katze.", "This is the cat.", "nature"],
  ["de-vocab-nature-17", "der Vogel", "", "bird", "noun", "B2", "Das ist der Vogel.", "This is the bird.", "nature"],
  ["de-vocab-nature-18", "der Wald", "", "forest", "noun", "B2", "Das ist der Wald.", "This is the forest.", "nature"],
  ["de-vocab-nature-19", "der Garten", "", "garden", "noun", "C1", "Das ist der Garten.", "This is the garden.", "nature"],
  ["de-vocab-nature-20", "das Wetter", "", "weather", "noun", "C1", "Das ist das Wetter.", "This is the weather.", "nature"],
  ["de-vocab-body-01", "der Kopf", "", "head", "noun", "A1", "Das ist der Kopf.", "This is the head.", "body"],
  ["de-vocab-body-02", "das Auge", "", "eye", "noun", "A1", "Das ist das Auge.", "This is the eye.", "body"],
  ["de-vocab-body-03", "das Ohr", "", "ear", "noun", "A1", "Das ist das Ohr.", "This is the ear.", "body"],
  ["de-vocab-body-04", "die Nase", "", "nose", "noun", "A1", "Das ist die Nase.", "This is the nose.", "body"],
  ["de-vocab-body-05", "der Mund", "", "mouth", "noun", "A1", "Das ist der Mund.", "This is the mouth.", "body"],
  ["de-vocab-body-06", "die Hand", "", "hand", "noun", "A1", "Das ist die Hand.", "This is the hand.", "body"],
  ["de-vocab-body-07", "das Bein", "", "leg", "noun", "A2", "Das ist das Bein.", "This is the leg.", "body"],
  ["de-vocab-body-08", "das Herz", "", "heart", "noun", "A2", "Das ist das Herz.", "This is the heart.", "body"],
  ["de-vocab-body-09", "das Haar", "", "hair", "noun", "A2", "Das ist das Haar.", "This is the hair.", "body"],
  ["de-vocab-body-10", "das Gesicht", "", "face", "noun", "A2", "Das ist das Gesicht.", "This is the face.", "body"],
  ["de-vocab-body-11", "der Arm", "", "arm", "noun", "A2", "Das ist der Arm.", "This is the arm.", "body"],
  ["de-vocab-body-12", "der Rücken", "", "back", "noun", "B1", "Das ist der Rücken.", "This is the back.", "body"],
  ["de-vocab-body-13", "der Zahn", "", "tooth", "noun", "B1", "Das ist der Zahn.", "This is the tooth.", "body"],
  ["de-vocab-body-14", "der Hals", "", "neck", "noun", "B1", "Das ist der Hals.", "This is the neck.", "body"],
  ["de-vocab-body-15", "der Finger", "", "finger", "noun", "B2", "Das ist der Finger.", "This is the finger.", "body"],
  ["de-vocab-body-16", "die Haut", "", "skin", "noun", "B2", "Das ist die Haut.", "This is the skin.", "body"],
  ["de-vocab-body-17", "der Knochen", "", "bone", "noun", "C1", "Das ist der Knochen.", "This is the bone.", "body"],
  ["de-vocab-body-18", "die Gesundheit", "", "health", "noun", "C1", "Das ist die Gesundheit.", "This is the health.", "body"],
  ["de-vocab-emotions-01", "das Glück", "", "happiness", "noun", "A1", "Das ist das Glück.", "This is happiness.", "emotions"],
  ["de-vocab-emotions-02", "die Traurigkeit", "", "sadness", "noun", "A1", "Das ist die Traurigkeit.", "This is sadness.", "emotions"],
  ["de-vocab-emotions-03", "der Ärger", "", "anger", "noun", "A1", "Das ist der Ärger.", "This is anger.", "emotions"],
  ["de-vocab-emotions-04", "die Müdigkeit", "", "tiredness", "noun", "A1", "Das ist die Müdigkeit.", "This is tiredness.", "emotions"],
  ["de-vocab-emotions-05", "der Hunger", "", "hunger", "noun", "A1", "Das ist der Hunger.", "This is hunger.", "emotions"],
  ["de-vocab-emotions-06", "der Durst", "", "thirst", "noun", "A2", "Das ist der Durst.", "This is thirst.", "emotions"],
  ["de-vocab-emotions-07", "die Angst", "", "fear", "noun", "A2", "Das ist die Angst.", "This is fear.", "emotions"],
  ["de-vocab-emotions-08", "die Liebe", "", "love", "noun", "A2", "Das ist die Liebe.", "This is love.", "emotions"],
  ["de-vocab-emotions-09", "die Hoffnung", "", "hope", "noun", "B1", "Das ist die Hoffnung.", "This is hope.", "emotions"],
  ["de-vocab-emotions-10", "die Freude", "", "joy", "noun", "B1", "Das ist die Freude.", "This is joy.", "emotions"],
  ["de-vocab-emotions-11", "der Mut", "", "courage", "noun", "B1", "Das ist der Mut.", "This is courage.", "emotions"],
  ["de-vocab-emotions-12", "die Ruhe", "", "calm", "noun", "B2", "Das ist die Ruhe.", "This is calm.", "emotions"],
  ["de-vocab-emotions-13", "der Stolz", "", "pride", "noun", "B2", "Das ist der Stolz.", "This is pride.", "emotions"],
  ["de-vocab-emotions-14", "die Einsamkeit", "", "loneliness", "noun", "C1", "Das ist die Einsamkeit.", "This is loneliness.", "emotions"],
  ["de-vocab-home-01", "das Haus", "", "house", "noun", "A1", "Das ist das Haus.", "This is the house.", "home"],
  ["de-vocab-home-02", "das Zimmer", "", "room", "noun", "A1", "Das ist das Zimmer.", "This is the room.", "home"],
  ["de-vocab-home-03", "die Küche", "", "kitchen", "noun", "A1", "Das ist die Küche.", "This is the kitchen.", "home"],
  ["de-vocab-home-04", "das Badezimmer", "", "bathroom", "noun", "A1", "Das ist das Badezimmer.", "This is the bathroom.", "home"],
  ["de-vocab-home-05", "das Bett", "", "bed", "noun", "A1", "Das ist das Bett.", "This is the bed.", "home"],
  ["de-vocab-home-06", "der Tisch", "", "table", "noun", "A1", "Das ist der Tisch.", "This is the table.", "home"],
  ["de-vocab-home-07", "der Stuhl", "", "chair", "noun", "A1", "Das ist der Stuhl.", "This is the chair.", "home"],
  ["de-vocab-home-08", "die Tür", "", "door", "noun", "A1", "Das ist die Tür.", "This is the door.", "home"],
  ["de-vocab-home-09", "das Fenster", "", "window", "noun", "A1", "Das ist das Fenster.", "This is the window.", "home"],
  ["de-vocab-home-10", "der Schlüssel", "", "key", "noun", "A2", "Das ist der Schlüssel.", "This is the key.", "home"],
  ["de-vocab-home-11", "die Wand", "", "wall", "noun", "A2", "Das ist die Wand.", "This is the wall.", "home"],
  ["de-vocab-home-12", "der Boden", "", "floor", "noun", "A2", "Das ist der Boden.", "This is the floor.", "home"],
  ["de-vocab-home-13", "das Dach", "", "roof", "noun", "A2", "Das ist das Dach.", "This is the roof.", "home"],
  ["de-vocab-home-14", "das Licht", "", "light", "noun", "A2", "Das ist das Licht.", "This is the light.", "home"],
  ["de-vocab-home-15", "die Uhr", "", "clock", "noun", "B1", "Das ist die Uhr.", "This is the clock.", "home"],
  ["de-vocab-home-16", "das Schlafzimmer", "", "bedroom", "noun", "B1", "Das ist das Schlafzimmer.", "This is the bedroom.", "home"],
  ["de-vocab-home-17", "die Kleidung", "", "clothes", "noun", "B1", "Das ist die Kleidung.", "This is the clothes.", "home"],
  ["de-vocab-home-18", "das Hemd", "", "shirt", "noun", "B1", "Das ist das Hemd.", "This is the shirt.", "home"],
  ["de-vocab-home-19", "die Schuhe", "", "shoes", "noun", "B1", "Das ist die Schuhe.", "This is the shoes.", "home"],
  ["de-vocab-home-20", "der Hut", "", "hat", "noun", "B2", "Das ist der Hut.", "This is the hat.", "home"],
  ["de-vocab-home-21", "die Tasche", "", "bag", "noun", "B2", "Das ist die Tasche.", "This is the bag.", "home"],
  ["de-vocab-home-22", "die Brille", "", "glasses", "noun", "B2", "Das ist die Brille.", "This is the glasses.", "home"],
  ["de-vocab-home-23", "der Spiegel", "", "mirror", "noun", "C1", "Das ist der Spiegel.", "This is the mirror.", "home"],
  ["de-vocab-home-24", "die Seife", "", "soap", "noun", "C1", "Das ist die Seife.", "This is the soap.", "home"],
  ["de-vocab-verbs-01", "sein", "", "be", "verb", "A1", "Ich möchte heute sein.", "I would like to be today.", "verbs"],
  ["de-vocab-verbs-02", "haben", "", "have", "verb", "A1", "Ich möchte heute haben.", "I would like to have today.", "verbs"],
  ["de-vocab-verbs-03", "gehen", "", "go", "verb", "A1", "Ich möchte heute gehen.", "I would like to go today.", "verbs"],
  ["de-vocab-verbs-04", "kommen", "", "come", "verb", "A1", "Ich möchte heute kommen.", "I would like to come today.", "verbs"],
  ["de-vocab-verbs-05", "essen", "", "eat", "verb", "A1", "Ich möchte heute essen.", "I would like to eat today.", "verbs"],
  ["de-vocab-verbs-06", "trinken", "", "drink", "verb", "A1", "Ich möchte heute trinken.", "I would like to drink today.", "verbs"],
  ["de-vocab-verbs-07", "sprechen", "", "speak", "verb", "A1", "Ich möchte heute sprechen.", "I would like to speak today.", "verbs"],
  ["de-vocab-verbs-08", "zuhören", "", "listen", "verb", "A1", "Ich möchte heute zuhören.", "I would like to listen today.", "verbs"],
  ["de-vocab-verbs-09", "lesen", "", "read", "verb", "A1", "Ich möchte heute lesen.", "I would like to read today.", "verbs"],
  ["de-vocab-verbs-10", "schreiben", "", "write", "verb", "A1", "Ich möchte heute schreiben.", "I would like to write today.", "verbs"],
  ["de-vocab-verbs-11", "lernen", "", "learn", "verb", "A1", "Ich möchte heute lernen.", "I would like to learn today.", "verbs"],
  ["de-vocab-verbs-12", "lehren", "", "teach", "verb", "A1", "Ich möchte heute lehren.", "I would like to teach today.", "verbs"],
  ["de-vocab-verbs-13", "arbeiten", "", "work", "verb", "A1", "Ich möchte heute arbeiten.", "I would like to work today.", "verbs"],
  ["de-vocab-verbs-14", "leben", "", "live", "verb", "A2", "Ich möchte heute leben.", "I would like to live today.", "verbs"],
  ["de-vocab-verbs-15", "wollen", "", "want", "verb", "A2", "Ich möchte heute wollen.", "I would like to want today.", "verbs"],
  ["de-vocab-verbs-16", "brauchen", "", "need", "verb", "A2", "Ich möchte heute brauchen.", "I would like to need today.", "verbs"],
  ["de-vocab-verbs-17", "kaufen", "", "buy", "verb", "A2", "Ich möchte heute kaufen.", "I would like to buy today.", "verbs"],
  ["de-vocab-verbs-18", "verkaufen", "", "sell", "verb", "A2", "Ich möchte heute verkaufen.", "I would like to sell today.", "verbs"],
  ["de-vocab-verbs-19", "öffnen", "", "open", "verb", "A2", "Ich möchte heute öffnen.", "I would like to open today.", "verbs"],
  ["de-vocab-verbs-20", "schließen", "", "close", "verb", "A2", "Ich möchte heute schließen.", "I would like to close today.", "verbs"],
  ["de-vocab-verbs-21", "spazieren gehen", "", "walk", "verb", "A2", "Ich möchte heute spazieren gehen.", "I would like to walk today.", "verbs"],
  ["de-vocab-verbs-22", "rennen", "", "run", "verb", "B1", "Ich möchte heute rennen.", "I would like to run today.", "verbs"],
  ["de-vocab-verbs-23", "schlafen", "", "sleep", "verb", "B1", "Ich möchte heute schlafen.", "I would like to sleep today.", "verbs"],
  ["de-vocab-verbs-24", "aufwachen", "", "wake up", "verb", "B1", "Ich möchte heute aufwachen.", "I would like to wake up today.", "verbs"],
  ["de-vocab-verbs-25", "sehen", "", "see", "verb", "B1", "Ich möchte heute sehen.", "I would like to see today.", "verbs"],
  ["de-vocab-verbs-26", "hören", "", "hear", "verb", "B1", "Ich möchte heute hören.", "I would like to hear today.", "verbs"],
  ["de-vocab-verbs-27", "wissen", "", "know", "verb", "B1", "Ich möchte heute wissen.", "I would like to know today.", "verbs"],
  ["de-vocab-verbs-28", "denken", "", "think", "verb", "B1", "Ich möchte heute denken.", "I would like to think today.", "verbs"],
  ["de-vocab-verbs-29", "helfen", "", "help", "verb", "B2", "Ich möchte heute helfen.", "I would like to help today.", "verbs"],
  ["de-vocab-verbs-30", "fragen", "", "ask", "verb", "B2", "Ich möchte heute fragen.", "I would like to ask today.", "verbs"],
  ["de-vocab-verbs-31", "geben", "", "give", "verb", "B2", "Ich möchte heute geben.", "I would like to give today.", "verbs"],
  ["de-vocab-verbs-32", "nehmen", "", "take", "verb", "B2", "Ich möchte heute nehmen.", "I would like to take today.", "verbs"],
  ["de-vocab-verbs-33", "machen", "", "make", "verb", "B2", "Ich möchte heute machen.", "I would like to make today.", "verbs"],
  ["de-vocab-verbs-34", "spielen", "", "play", "verb", "C1", "Ich möchte heute spielen.", "I would like to play today.", "verbs"],
  ["de-vocab-verbs-35", "reisen", "", "travel", "verb", "C1", "Ich möchte heute reisen.", "I would like to travel today.", "verbs"],
  ["de-vocab-verbs-36", "sich erinnern", "", "remember", "verb", "C1", "Ich möchte heute sich erinnern.", "I would like to remember today.", "verbs"],
  ["de-vocab-adjectives-01", "groß", "", "big", "adjective", "A1", "Es ist sehr groß.", "It is very big.", "adjectives"],
  ["de-vocab-adjectives-02", "klein", "", "small", "adjective", "A1", "Es ist sehr klein.", "It is very small.", "adjectives"],
  ["de-vocab-adjectives-03", "neu", "", "new", "adjective", "A1", "Es ist sehr neu.", "It is very new.", "adjectives"],
  ["de-vocab-adjectives-04", "alt", "", "old", "adjective", "A1", "Es ist sehr alt.", "It is very old.", "adjectives"],
  ["de-vocab-adjectives-05", "gut", "", "good", "adjective", "A1", "Es ist sehr gut.", "It is very good.", "adjectives"],
  ["de-vocab-adjectives-06", "schlecht", "", "bad", "adjective", "A1", "Es ist sehr schlecht.", "It is very bad.", "adjectives"],
  ["de-vocab-adjectives-07", "schön", "", "beautiful", "adjective", "A1", "Es ist sehr schön.", "It is very beautiful.", "adjectives"],
  ["de-vocab-adjectives-08", "schnell", "", "fast", "adjective", "A1", "Es ist sehr schnell.", "It is very fast.", "adjectives"],
  ["de-vocab-adjectives-09", "langsam", "", "slow", "adjective", "A1", "Es ist sehr langsam.", "It is very slow.", "adjectives"],
  ["de-vocab-adjectives-10", "leicht", "", "easy", "adjective", "A2", "Es ist sehr leicht.", "It is very easy.", "adjectives"],
  ["de-vocab-adjectives-11", "schwer", "", "difficult", "adjective", "A2", "Es ist sehr schwer.", "It is very difficult.", "adjectives"],
  ["de-vocab-adjectives-12", "wichtig", "", "important", "adjective", "A2", "Es ist sehr wichtig.", "It is very important.", "adjectives"],
  ["de-vocab-adjectives-13", "heiß", "", "hot", "adjective", "A2", "Es ist sehr heiß.", "It is very hot.", "adjectives"],
  ["de-vocab-adjectives-14", "kalt", "", "cold", "adjective", "A2", "Es ist sehr kalt.", "It is very cold.", "adjectives"],
  ["de-vocab-adjectives-15", "warm", "", "warm", "adjective", "B1", "Es ist sehr warm.", "It is very warm.", "adjectives"],
  ["de-vocab-adjectives-16", "jung", "", "young", "adjective", "B1", "Es ist sehr jung.", "It is very young.", "adjectives"],
  ["de-vocab-adjectives-17", "stark", "", "strong", "adjective", "B1", "Es ist sehr stark.", "It is very strong.", "adjectives"],
  ["de-vocab-adjectives-18", "schwach", "", "weak", "adjective", "B1", "Es ist sehr schwach.", "It is very weak.", "adjectives"],
  ["de-vocab-adjectives-19", "reich", "", "rich", "adjective", "B1", "Es ist sehr reich.", "It is very rich.", "adjectives"],
  ["de-vocab-adjectives-20", "arm", "", "poor", "adjective", "B2", "Es ist sehr arm.", "It is very poor.", "adjectives"],
  ["de-vocab-adjectives-21", "sauber", "", "clean", "adjective", "B2", "Es ist sehr sauber.", "It is very clean.", "adjectives"],
  ["de-vocab-adjectives-22", "schmutzig", "", "dirty", "adjective", "B2", "Es ist sehr schmutzig.", "It is very dirty.", "adjectives"],
  ["de-vocab-adjectives-23", "nah", "", "near", "adjective", "C1", "Es ist sehr nah.", "It is very near.", "adjectives"],
  ["de-vocab-adjectives-24", "weit", "", "far", "adjective", "C1", "Es ist sehr weit.", "It is very far.", "adjectives"],
  ["de-vocab-work-21", "die Rechenschaftspflicht", "", "duty of accountability", "noun", "C2", "Die Rechenschaftspflicht stärkt das öffentliche Vertrauen.", "Accountability strengthens public trust.", "work"],
  ["de-vocab-work-22", "der Konsens", "", "consensus", "noun", "C2", "Nach monatelangen Verhandlungen erzielten sie einen Konsens.", "After months of negotiation, they reached a consensus.", "work"],
  ["de-vocab-work-23", "die Verschwiegenheit", "", "confidentiality; discretion", "noun", "C2", "Sie behandelte die Angelegenheit mit absoluter Verschwiegenheit.", "She handled the matter with complete confidentiality.", "work"],
  ["de-vocab-work-24", "die Ausschlussfrist", "", "strict preclusive deadline", "noun", "C2", "Die Ausschlussfrist endet am Freitag.", "The strict deadline ends on Friday.", "work"],
  ["de-vocab-verbs-37", "für selbstverständlich halten", "", "to take for granted", "verb", "C2", "Halte seine Unterstützung nicht für selbstverständlich.", "Do not take his support for granted.", "verbs"],
  ["de-vocab-verbs-38", "relativieren", "", "to qualify; to put into perspective", "verb", "C2", "Diese Behauptung sollte man relativieren.", "That claim should be qualified.", "verbs"],
  ["de-vocab-verbs-39", "verzichten auf", "", "to do without; to forgo", "verb", "C2", "Auf diese Formalität können wir verzichten.", "We can do without that formality.", "verbs"],
  ["de-vocab-verbs-40", "sich an etwas halten", "", "to abide by something", "verb", "C2", "Er muss sich an die Vereinbarung halten.", "He must abide by the agreement.", "verbs"],
  ["de-vocab-adjectives-25", "unausweichlich", "", "unavoidable; inescapable", "adjective", "C2", "Das ist eine unausweichliche Verantwortung.", "That is an unavoidable responsibility.", "adjectives"],
  ["de-vocab-adjectives-26", "eingehend", "", "in-depth; detailed", "adjective", "C2", "Sie legte einen eingehenden Bericht vor.", "She presented an in-depth report.", "adjectives"],
  ["de-vocab-adjectives-27", "überzogen", "", "excessive; exorbitant", "adjective", "C2", "Die Kosten erwiesen sich als überzogen.", "The costs turned out to be excessive.", "adjectives"],
  ["de-vocab-adjectives-28", "herzerwärmend", "", "heartwarming; endearing", "adjective", "C2", "Er bewahrt eine herzerwärmende Erinnerung an seine Kindheit.", "He keeps a heartwarming memory of his childhood.", "adjectives"],
  ["de-vocab-emotions-15", "die Sehnsucht", "", "longing; yearning", "noun", "C2", "Sie verspürt Sehnsucht nach ihrer Heimat.", "She feels a longing for her homeland.", "emotions"],
  ["de-vocab-emotions-16", "die Gelassenheit", "", "composure; serenity", "noun", "C2", "Er suchte Gelassenheit fernab vom Lärm.", "He sought composure away from the noise.", "emotions"],
  ["de-vocab-emotions-17", "das Unbehagen", "", "unease; discomfort", "noun", "C2", "Die Nachricht löste tiefes Unbehagen aus.", "The news caused deep unease.", "emotions"],
  ["de-vocab-emotions-18", "die Ausgelassenheit", "", "exuberance; high spirits", "noun", "C2", "Die Nachricht wurde mit Ausgelassenheit aufgenommen.", "The news was received with exuberance.", "emotions"],
];
const vocab: Vocab[] = vocabRows.map(([id, word, roman, meaning, pos, level, example, exampleEn, category]) => ({
  id, word, ...(roman ? { roman } : {}), meaning, pos, level, example, exampleEn, category,
}));

// [id, text, roman, meaning, situation, level]
type PhraseRow = [string, string, string, string, string, string];
const phraseRows: PhraseRow[] = [
  ["de-phrase-01", "Hallo! Wie geht es dir?", "", "Hello, how are you?", "greeting", "A1"],
  ["de-phrase-02", "Mir geht es gut, danke.", "", "I am fine, thank you.", "greeting", "A1"],
  ["de-phrase-03", "Wie heißt du?", "", "What is your name?", "introductions", "A1"],
  ["de-phrase-04", "Ich heiße Ana.", "", "My name is Ana.", "introductions", "A1"],
  ["de-phrase-05", "Woher kommst du?", "", "Where are you from?", "introductions", "A1"],
  ["de-phrase-06", "Ich komme aus Kanada.", "", "I am from Canada.", "introductions", "A1"],
  ["de-phrase-07", "Sprichst du Englisch?", "", "Do you speak English?", "language", "A1"],
  ["de-phrase-08", "Ich spreche ein bisschen.", "", "I speak a little.", "language", "A1"],
  ["de-phrase-09", "Ich verstehe nicht.", "", "I do not understand.", "language", "A1"],
  ["de-phrase-10", "Kannst du das bitte wiederholen?", "", "Can you repeat that, please?", "language", "A2"],
  ["de-phrase-11", "Wie viel kostet das?", "", "How much does this cost?", "shopping", "A1"],
  ["de-phrase-12", "Das ist zu teuer.", "", "That is too expensive.", "shopping", "A2"],
  ["de-phrase-13", "Ich möchte einen Kaffee, bitte.", "", "I would like a coffee, please.", "cafe", "A1"],
  ["de-phrase-14", "Die Rechnung, bitte.", "", "The bill, please.", "restaurant", "A1"],
  ["de-phrase-15", "Wo ist die Toilette?", "", "Where is the bathroom?", "directions", "A1"],
  ["de-phrase-16", "Wo ist der Bahnhof?", "", "Where is the train station?", "directions", "A1"],
  ["de-phrase-17", "Biege an der Ecke links ab.", "", "Turn left at the corner.", "directions", "A2"],
  ["de-phrase-18", "Geh geradeaus.", "", "Go straight ahead.", "directions", "A2"],
  ["de-phrase-19", "Ich brauche Hilfe.", "", "I need help.", "emergency", "A1"],
  ["de-phrase-20", "Rufen Sie bitte einen Arzt.", "", "Call a doctor, please.", "emergency", "A2"],
  ["de-phrase-21", "Ich habe eine Reservierung.", "", "I have a reservation.", "hotel", "A2"],
  ["de-phrase-22", "Wann gibt es Frühstück?", "", "What time is breakfast?", "hotel", "A2"],
  ["de-phrase-23", "Eine Fahrkarte ins Stadtzentrum, bitte.", "", "A ticket to the city center, please.", "transport", "A2"],
  ["de-phrase-24", "Wann fährt der Bus ab?", "", "When does the bus leave?", "transport", "A2"],
  ["de-phrase-25", "Ich habe mich verlaufen.", "", "I am lost.", "travel", "A2"],
  ["de-phrase-26", "Kannst du es mir auf der Karte zeigen?", "", "Can you show me on the map?", "travel", "A2"],
  ["de-phrase-27", "Wie spät ist es?", "", "What time is it?", "time", "A1"],
  ["de-phrase-28", "Bis morgen.", "", "See you tomorrow.", "farewell", "A1"],
  ["de-phrase-29", "Alles Gute zum Geburtstag!", "", "Happy birthday!", "celebration", "A1"],
  ["de-phrase-30", "Herzlichen Glückwunsch!", "", "Congratulations!", "celebration", "A2"],
  ["de-phrase-31", "Es tut mir leid, dass ich zu spät bin.", "", "I am sorry I am late.", "apology", "A2"],
  ["de-phrase-32", "Kein Problem.", "", "No problem at all.", "apology", "A1"],
  ["de-phrase-33", "Ich stimme dir zu.", "", "I agree with you.", "opinion", "B1"],
  ["de-phrase-34", "Meiner Meinung nach kommt es darauf an.", "", "In my opinion, it depends.", "opinion", "B1"],
  ["de-phrase-35", "Können wir uns nächste Woche treffen?", "", "Could we meet next week?", "work", "B1"],
  ["de-phrase-36", "Ich schicke dir eine E-Mail.", "", "I will send you an email.", "work", "B1"],
  ["de-phrase-37", "Ich lerne seit zwei Jahren.", "", "I have been learning for two years.", "language", "B1"],
  ["de-phrase-38", "Übung macht den Meister.", "", "Practice makes progress.", "motivation", "B1"],
  ["de-phrase-39", "Es regnet in Strömen.", "", "It is raining cats and dogs.", "weather", "B2"],
  ["de-phrase-40", "Besser spät als nie.", "", "Better late than never.", "wisdom", "B2"],
  ["de-phrase-41", "Taten sagen mehr als Worte.", "", "Actions speak louder than words.", "wisdom", "C1"],
  ["de-phrase-42", "Wissen ist Macht.", "", "Knowledge is power.", "wisdom", "C1"],
  ["de-phrase-43", "Letzten Endes sprechen die Tatsachen für sich.", "", "At the end of the day, the facts speak for themselves.", "wisdom", "C2"],
  ["de-phrase-44", "Man sollte die Kirche im Dorf lassen und die Verhältnismäßigkeit wahren.", "", "Do not exaggerate; keep a sense of proportion.", "opinion", "C2"],
];
const phrases: Phrase[] = phraseRows.map(([id, text, roman, meaning, situation, level]) => ({
  id, text, ...(roman ? { roman } : {}), meaning, situation, level,
}));

export const de: LanguagePack = {
  code: "de",
  name: "German",
  nativeName: "Deutsch",
  flagLabel: "Germany",
  family: "Germanic (Indo-European)",
  speakers: "About 130 million speakers worldwide",
  script: "Latin alphabet",
  greeting: "Hallo! Wie geht es dir?",
  vocab,
  phrases,
  grammar: [
 {
  "id": "de-grammar-01",
  "title": "Articles der, die, das",
  "level": "A1",
  "rule": "Nouns are masculine, feminine or neuter; learn each noun with its article.",
  "why": "Gender controls adjective endings and pronouns throughout the sentence.",
  "examples": [
   {
    "text": "der Hund",
    "meaning": "the dog"
   },
   {
    "text": "die Katze",
    "meaning": "the cat"
   },
   {
    "text": "das Kind",
    "meaning": "the child"
   }
  ],
  "mistakes": [
   "Guessing gender from meaning.",
   "Forgetting plural always takes die."
  ],
  "culture": "Compound nouns take the gender of the last part, like die Haustür.",
  "practice": [
   {
    "prompt": "___ Tisch",
    "answer": "der",
    "choices": [
     "der",
     "die",
     "das de"
    ]
   },
   {
    "prompt": "___ Blume",
    "answer": "die",
    "choices": [
     "die",
     "der",
     "das de"
    ]
   },
   {
    "prompt": "___ Haus",
    "answer": "das",
    "choices": [
     "das",
     "der",
     "die de"
    ]
   }
  ]
 },
 {
  "id": "de-grammar-02",
  "title": "Present tense verbs",
  "level": "A1",
  "rule": "Regular endings: ich lerne, du lernst, er lernt, wir lernen.",
  "why": "The verb ending identifies the subject, so pronouns are still usually kept.",
  "examples": [
   {
    "text": "Ich lerne Deutsch.",
    "meaning": "I learn German."
   },
   {
    "text": "Sie arbeitet im Büro.",
    "meaning": "She works in the office."
   },
   {
    "text": "Wir wohnen in Berlin.",
    "meaning": "We live in Berlin."
   }
  ],
  "mistakes": [
   "Using infinitive after ich.",
   "Forgetting stem-vowel changes: du sprichst."
  ],
  "culture": "Punctuality matters; arriving on time shows respect.",
  "practice": [
   {
    "prompt": "Ich ___ Kaffee.",
    "answer": "trinke",
    "choices": [
     "trinke",
     "trinkst",
     "trinken"
    ]
   },
   {
    "prompt": "Du ___ sehr gut.",
    "answer": "sprichst",
    "choices": [
     "sprichst",
     "spreche",
     "sprechen"
    ]
   },
   {
    "prompt": "Wir ___ zusammen.",
    "answer": "lernen",
    "choices": [
     "lernen",
     "lerne",
     "lernt"
    ]
   }
  ]
 },
 {
  "id": "de-grammar-03",
  "title": "Word order V2",
  "level": "A1",
  "rule": "The conjugated verb is second in main clauses: Heute lerne ich Deutsch.",
  "why": "German is verb-second, so fronting time or place flips subject and verb.",
  "examples": [
   {
    "text": "Heute fahre ich nach Hause.",
    "meaning": "Today I drive home."
   },
   {
    "text": "Am Montag beginnt der Kurs.",
    "meaning": "The course begins on Monday."
   },
   {
    "text": "Im Park spielen Kinder.",
    "meaning": "Children play in the park."
   }
  ],
  "mistakes": [
   "Keeping English order after heute.",
   "Placing verb third after a fronted phrase."
  ],
  "culture": "Directness is normal; clear statements are not rude.",
  "practice": [
   {
    "prompt": "Heute ___ ich Deutsch.",
    "answer": "lerne",
    "choices": [
     "lerne",
     "ich lerne",
     "Deutsch lerne ich de"
    ]
   },
   {
    "prompt": "Morgen ___ wir ins Kino.",
    "answer": "gehen",
    "choices": [
     "gehen",
     "wir gehen",
     "Kino gehen wir de"
    ]
   },
   {
    "prompt": "Im Garten ___ die Kinder.",
    "answer": "spielen",
    "choices": [
     "spielen",
     "Kinder spielen",
     "spielen Kinder de"
    ]
   }
  ]
 },
 {
  "id": "de-grammar-04",
  "title": "Accusative case",
  "level": "A2",
  "rule": "Masculine der becomes den in accusative: ich sehe den Hund.",
  "why": "Case marks roles, freeing word order for emphasis.",
  "examples": [
   {
    "text": "Ich sehe den Mann.",
    "meaning": "I see the man."
   },
   {
    "text": "Sie kauft einen Apfel.",
    "meaning": "She buys an apple."
   },
   {
    "text": "Wir haben keine Zeit.",
    "meaning": "We have no time."
   }
  ],
  "mistakes": [
   "Leaving der unchanged as object.",
   "Changing feminine/neuter articles unnecessarily."
  ],
  "culture": "Forms and paperwork, the famous Papierkram, reward careful case use.",
  "practice": [
   {
    "prompt": "Ich sehe ___ Hund.",
    "answer": "den",
    "choices": [
     "den",
     "der",
     "dem de"
    ]
   },
   {
    "prompt": "Er kauft ___ Apfel.",
    "answer": "einen",
    "choices": [
     "einen",
     "ein de",
     "einem de"
    ]
   },
   {
    "prompt": "Sie hat ___ Buch.",
    "answer": "ein",
    "choices": [
     "ein",
     "einen",
     "einem de"
    ]
   }
  ]
 },
 {
  "id": "de-grammar-05",
  "title": "Dative case",
  "level": "A2",
  "rule": "Dative marks indirect objects: ich gebe dem Kind das Buch; mit, zu, von take dative.",
  "why": "Prepositions govern cases, so learn them as pairs.",
  "examples": [
   {
    "text": "Ich helfe meiner Mutter.",
    "meaning": "I help my mother."
   },
   {
    "text": "Wir fahren mit dem Zug.",
    "meaning": "We travel by train."
   },
   {
    "text": "Das Geschenk ist für dich.",
    "meaning": "The gift is for you (accusative für)."
   }
  ],
  "mistakes": [
   "Using accusative after mit.",
   "Forgetting dative plural -n."
  ],
  "culture": "Helping verbs like helfen take dative, a classic trap.",
  "practice": [
   {
    "prompt": "Ich gebe ___ Kind das Buch.",
    "answer": "dem",
    "choices": [
     "dem",
     "den",
     "das de"
    ]
   },
   {
    "prompt": "Wir fahren mit ___ Bus.",
    "answer": "dem",
    "choices": [
     "dem",
     "den",
     "der de"
    ]
   },
   {
    "prompt": "Sie hilft ___ Schwester.",
    "answer": "ihrer",
    "choices": [
     "ihrer",
     "ihre de",
     "ihren de"
    ]
   }
  ]
 },
 {
  "id": "de-grammar-06",
  "title": "Modal verbs",
  "level": "A2",
  "rule": "Modals conjugate second, infinitive goes last: ich kann gut schwimmen.",
  "why": "The sentence bracket frames everything between modal and infinitive.",
  "examples": [
   {
    "text": "Ich muss heute arbeiten.",
    "meaning": "I must work today."
   },
   {
    "text": "Darf ich hier sitzen?",
    "meaning": "May I sit here?"
   },
   {
    "text": "Wir wollen nach Hause gehen.",
    "meaning": "We want to go home."
   }
  ],
  "mistakes": [
   "Placing infinitive right after modal.",
   "Forgetting modal stem changes."
  ],
  "culture": " 'Darf ich?' politely asks permission in shared spaces.",
  "practice": [
   {
    "prompt": "Ich kann gut ___ .",
    "answer": "schwimmen",
    "choices": [
     "schwimmen",
     "schwimme",
     "geschwommen"
    ]
   },
   {
    "prompt": "Wir müssen jetzt ___ .",
    "answer": "gehen",
    "choices": [
     "gehen",
     "gehen wir",
     "gegangen"
    ]
   },
   {
    "prompt": "Darf ich hier ___ ?",
    "answer": "sitzen",
    "choices": [
     "sitzen",
     "sitze",
     "gesessen"
    ]
   }
  ]
 },
 {
  "id": "de-grammar-07",
  "title": "Perfekt past tense",
  "level": "A2",
  "rule": "Haben/sein + participle at the end: ich habe gegessen, ich bin gegangen.",
  "why": "Spoken German prefers Perfekt for most past events.",
  "examples": [
   {
    "text": "Ich habe einen Film gesehen.",
    "meaning": "I saw a film."
   },
   {
    "text": "Sie ist nach Berlin gefahren.",
    "meaning": "She traveled to Berlin."
   },
   {
    "text": "Wir haben lange geschlafen.",
    "meaning": "We slept long."
   }
  ],
  "mistakes": [
   "Using haben with movement verbs.",
   "Placing participle second."
  ],
  "culture": "Weekend hiking, Wandern, is a beloved national pastime.",
  "practice": [
   {
    "prompt": "Ich habe Brot ___ .",
    "answer": "gekauft",
    "choices": [
     "gekauft",
     "kaufen",
     "kaufe"
    ]
   },
   {
    "prompt": "Er ist nach Hause ___ .",
    "answer": "gegangen",
    "choices": [
     "gegangen",
     "gehen",
     "geht"
    ]
   },
   {
    "prompt": "Wir haben viel ___ .",
    "answer": "gelacht",
    "choices": [
     "gelacht",
     "lachen",
     "lachen wir"
    ]
   }
  ]
 },
 {
  "id": "de-grammar-08",
  "title": "Separable verbs",
  "level": "B1",
  "rule": "Prefixes split in main clauses: ich stehe um sechs auf.",
  "why": "The prefix carries meaning and lands at the clause end.",
  "examples": [
   {
    "text": "Der Zug kommt um acht an.",
    "meaning": "The train arrives at eight."
   },
   {
    "text": "Ich rufe dich morgen an.",
    "meaning": "I will call you tomorrow."
   },
   {
    "text": "Sie macht die Tür zu.",
    "meaning": "She closes the door."
   }
  ],
  "mistakes": [
   "Forgetting the prefix at the end.",
   "Splitting inseparable be-/ver- verbs."
  ],
  "culture": "Train announcements use separable verbs constantly.",
  "practice": [
   {
    "prompt": "Ich stehe um sechs ___ .",
    "answer": "auf",
    "choices": [
     "auf",
     "an de",
     "zu de"
    ]
   },
   {
    "prompt": "Der Zug kommt gleich ___ .",
    "answer": "an",
    "choices": [
     "an",
     "auf de",
     "mit de"
    ]
   },
   {
    "prompt": "Ruf mich bitte ___ .",
    "answer": "an",
    "choices": [
     "an",
     "auf de",
     "zu de"
    ]
   }
  ]
 },
 {
  "id": "de-grammar-09",
  "title": "Subordinate clauses with weil/dass",
  "level": "B1",
  "rule": "Weil and dass send the verb to the end: ..., weil ich müde bin.",
  "why": "The verb-final bracket is the signature of German subordination.",
  "examples": [
   {
    "text": "Ich bleibe zu Hause, weil ich krank bin.",
    "meaning": "I stay home because I am sick."
   },
   {
    "text": "Er sagt, dass er morgen kommt.",
    "meaning": "He says that he is coming tomorrow."
   },
   {
    "text": "Sie lernt, damit sie die Prüfung besteht.",
    "meaning": "She studies so that she passes the exam."
   }
  ],
  "mistakes": [
   "Keeping verb second after weil.",
   "Forgetting the comma before subordinate clauses."
  ],
  "culture": "Explaining reasons with weil is everyday argumentation.",
  "practice": [
   {
    "prompt": "Ich bleibe, weil ich müde ___ .",
    "answer": "bin",
    "choices": [
     "bin",
     "ich bin de",
     "bin ich"
    ]
   },
   {
    "prompt": "Er sagt, dass er morgen ___ .",
    "answer": "kommt",
    "choices": [
     "kommt",
     "er kommt de",
     "kommt er"
    ]
   },
   {
    "prompt": "Sie übt, damit sie besser ___ .",
    "answer": "wird",
    "choices": [
     "wird",
     "sie wird de",
     "wird sie"
    ]
   }
  ]
 },
 {
  "id": "de-grammar-10",
  "title": "Adjective endings",
  "level": "B1",
  "rule": "Endings depend on article, gender and case: ein guter Mann, die schöne Stadt.",
  "why": "Adjectives carry the grammar signal the article may not show.",
  "examples": [
   {
    "text": "ein kaltes Bier",
    "meaning": "a cold beer"
   },
   {
    "text": "die große Stadt",
    "meaning": "the big city"
   },
   {
    "text": "mit einem guten Freund",
    "meaning": "with a good friend"
   }
  ],
  "mistakes": [
   "Using dictionary form everywhere.",
   "Adding endings after predicate adjectives: das Haus ist groß."
  ],
  "culture": "Menus list dishes with rich adjective chains.",
  "practice": [
   {
    "prompt": "ein ___ Mann",
    "answer": "guter",
    "choices": [
     "guter",
     "gute de",
     "gutes de"
    ]
   },
   {
    "prompt": "die ___ Stadt",
    "answer": "schöne",
    "choices": [
     "schöne",
     "schöner de",
     "schönes de"
    ]
   },
   {
    "prompt": "Das Haus ist ___ .",
    "answer": "groß",
    "choices": [
     "groß",
     "große de",
     "großer de"
    ]
   }
  ]
 },
 {
  "id": "de-grammar-11",
  "title": "Konjunktiv II politeness",
  "level": "B2",
  "rule": "Würde + infinitive and hätte/wäre soften requests and hypotheses.",
  "why": "Politeness and unreal wishes share this mood.",
  "examples": [
   {
    "text": "Ich hätte gern einen Kaffee.",
    "meaning": "I would like a coffee."
   },
   {
    "text": "Könnten Sie mir helfen?",
    "meaning": "Could you help me?"
   },
   {
    "text": "Wenn ich Zeit hätte, käme ich mit.",
    "meaning": "If I had time, I would come along."
   }
  ],
  "mistakes": [
   "Using indicative for unreal wishes.",
   "Overusing würde with haben/sein."
  ],
  "culture": " 'Ich hätte gern...' is the courteous café formula.",
  "practice": [
   {
    "prompt": "Ich ___ gern einen Tee.",
    "answer": "hätte",
    "choices": [
     "hätte",
     "habe gestern",
     "hatte gestern"
    ]
   },
   {
    "prompt": "___ Sie mir helfen?",
    "answer": "Könnten",
    "choices": [
     "Könnten",
     "Können gestern",
     "Konnten gestern"
    ]
   },
   {
    "prompt": "Wenn ich reich ___, würde ich reisen.",
    "answer": "wäre",
    "choices": [
     "wäre",
     "bin gestern",
     "war gestern"
    ]
   }
  ]
 },
 {
  "id": "de-grammar-12",
  "title": "Passive voice",
  "level": "C1",
  "rule": "Werden + participle: das Haus wird gebaut; agent with von.",
  "why": "Passive foregrounds process and result, common in news and science.",
  "examples": [
   {
    "text": "Das Museum wurde 1900 gebaut.",
    "meaning": "The museum was built in 1900."
   },
   {
    "text": "Der Brief wird morgen geschickt.",
    "meaning": "The letter will be sent tomorrow."
   },
   {
    "text": "Hier wird Deutsch gesprochen.",
    "meaning": "German is spoken here."
   }
  ],
  "mistakes": [
   "Confusing werden future and passive.",
   "Using sein passive for ongoing process."
  ],
  "culture": "Official notices love passive constructions.",
  "practice": [
   {
    "prompt": "Das Haus wird ___ .",
    "answer": "gebaut",
    "choices": [
     "gebaut",
     "bauen",
     "baute"
    ]
   },
   {
    "prompt": "Der Brief wurde gestern ___ .",
    "answer": "geschickt",
    "choices": [
     "geschickt",
     "schicken",
     "schickte"
    ]
   },
   {
    "prompt": "Hier wird Englisch ___ .",
    "answer": "gesprochen",
    "choices": [
     "gesprochen",
     "sprechen",
     "sprach"
    ]
   }
  ]
 }
],
  dialogues: [
 {
  "id": "de-dialogue-01",
  "title": "At the Cafe",
  "scenario": "Ordering drinks",
  "level": "A1",
  "lines": [
   {
    "speaker": "Lena",
    "text": "Hallo! Was möchten Sie?",
    "meaning": "Hello! What would you like?"
   },
   {
    "speaker": "Jonas",
    "text": "Einen Kaffee mit Milch, bitte.",
    "meaning": "A coffee with milk, please."
   },
   {
    "speaker": "Lena",
    "text": "Noch etwas?",
    "meaning": "Anything else?"
   },
   {
    "speaker": "Jonas",
    "text": "Auch ein Stück Kuchen, bitte.",
    "meaning": "A piece of cake too, please."
   },
   {
    "speaker": "Lena",
    "text": "Hier, bitte. Guten Appetit!",
    "meaning": "Here you are. Enjoy!"
   },
   {
    "speaker": "Jonas",
    "text": "Vielen Dank.",
    "meaning": "Thank you very much."
   }
  ]
 },
 {
  "id": "de-dialogue-02",
  "title": "Asking Directions",
  "scenario": "Finding the station",
  "level": "A1",
  "lines": [
   {
    "speaker": "Lena",
    "text": "Entschuldigung, wo ist der Bahnhof?",
    "meaning": "Excuse me, where is the station?"
   },
   {
    "speaker": "Jonas",
    "text": "Gehen Sie geradeaus und dann links.",
    "meaning": "Go straight, then turn left."
   },
   {
    "speaker": "Lena",
    "text": "Ist es weit von hier?",
    "meaning": "Is it far from here?"
   },
   {
    "speaker": "Jonas",
    "text": "Nein, etwa fünf Minuten zu Fuß.",
    "meaning": "No, about five minutes on foot."
   },
   {
    "speaker": "Lena",
    "text": "Danke für Ihre Hilfe.",
    "meaning": "Thank you for your help."
   },
   {
    "speaker": "Jonas",
    "text": "Gern geschehen. Gute Reise!",
    "meaning": "You are welcome. Good trip!"
   }
  ]
 },
 {
  "id": "de-dialogue-03",
  "title": "At the Hotel",
  "scenario": "Checking in",
  "level": "A2",
  "lines": [
   {
    "speaker": "Lena",
    "text": "Guten Abend, ich habe eine Reservierung.",
    "meaning": "Good evening, I have a reservation."
   },
   {
    "speaker": "Jonas",
    "text": "Ihr Name, bitte?",
    "meaning": "Your name, please?"
   },
   {
    "speaker": "Lena",
    "text": "Ana Garcia, für zwei Nächte.",
    "meaning": "Ana Garcia, for two nights."
   },
   {
    "speaker": "Jonas",
    "text": "Hier ist Ihr Schlüssel, Zimmer zwölf.",
    "meaning": "Here is your key, room twelve."
   },
   {
    "speaker": "Lena",
    "text": "Wann gibt es Frühstück?",
    "meaning": "What time is breakfast?"
   },
   {
    "speaker": "Jonas",
    "text": "Von sieben bis zehn. Schlafen Sie gut!",
    "meaning": "From seven to ten. Sleep well!"
   }
  ]
 },
 {
  "id": "de-dialogue-04",
  "title": "At the Market",
  "scenario": "Buying fruit",
  "level": "A2",
  "lines": [
   {
    "speaker": "Lena",
    "text": "Wie viel kosten die Äpfel?",
    "meaning": "How much are the apples?"
   },
   {
    "speaker": "Jonas",
    "text": "Zwei Euro pro Kilo.",
    "meaning": "Two euros per kilo."
   },
   {
    "speaker": "Lena",
    "text": "Ich nehme ein Kilo, bitte.",
    "meaning": "I will take one kilo, please."
   },
   {
    "speaker": "Jonas",
    "text": "Noch etwas heute?",
    "meaning": "Anything else today?"
   },
   {
    "speaker": "Lena",
    "text": "Das ist alles, danke.",
    "meaning": "That is all, thank you."
   },
   {
    "speaker": "Jonas",
    "text": "Hier ist Ihr Wechselgeld.",
    "meaning": "Here is your change."
   }
  ]
 },
 {
  "id": "de-dialogue-05",
  "title": "Making Plans",
  "scenario": "Weekend plans",
  "level": "A2",
  "lines": [
   {
    "speaker": "Lena",
    "text": "Was machst du am Wochenende?",
    "meaning": "What are you doing this weekend?"
   },
   {
    "speaker": "Jonas",
    "text": "Ich besuche meine Schwester.",
    "meaning": "I am visiting my sister."
   },
   {
    "speaker": "Lena",
    "text": "Möchtest du am Sonntag zu Abend essen?",
    "meaning": "Would you like to have dinner on Sunday?"
   },
   {
    "speaker": "Jonas",
    "text": "Ja, das klingt wunderbar.",
    "meaning": "Yes, that sounds wonderful."
   },
   {
    "speaker": "Lena",
    "text": "Treffen wir uns um sieben?",
    "meaning": "Shall we meet at seven?"
   },
   {
    "speaker": "Jonas",
    "text": "Perfekt, bis dann.",
    "meaning": "Perfect, see you then."
   }
  ]
 },
 {
  "id": "de-dialogue-06",
  "title": "At the Doctor",
  "scenario": "Feeling ill",
  "level": "B1",
  "lines": [
   {
    "speaker": "Lena",
    "text": "Was ist das Problem?",
    "meaning": "What seems to be the problem?"
   },
   {
    "speaker": "Jonas",
    "text": "Ich habe seit gestern Kopfschmerzen.",
    "meaning": "I have had a headache since yesterday."
   },
   {
    "speaker": "Lena",
    "text": "Haben Sie Fieber?",
    "meaning": "Do you have a fever?"
   },
   {
    "speaker": "Jonas",
    "text": "Ein bisschen, und ich fühle mich müde.",
    "meaning": "A little, and I feel tired."
   },
   {
    "speaker": "Lena",
    "text": "Ruhen Sie sich aus und trinken Sie viel Wasser.",
    "meaning": "Rest and drink plenty of water."
   },
   {
    "speaker": "Jonas",
    "text": "Danke, Herr Doktor.",
    "meaning": "Thank you, doctor."
   }
  ]
 },
 {
  "id": "de-dialogue-07",
  "title": "Job Interview",
  "scenario": "Talking about experience",
  "level": "B1",
  "lines": [
   {
    "speaker": "Lena",
    "text": "Erzählen Sie mir von Ihrer Erfahrung.",
    "meaning": "Tell me about your experience."
   },
   {
    "speaker": "Jonas",
    "text": "Ich arbeite seit drei Jahren im Verkauf.",
    "meaning": "I have worked in sales for three years."
   },
   {
    "speaker": "Lena",
    "text": "Warum möchten Sie diese Stelle?",
    "meaning": "Why do you want this job?"
   },
   {
    "speaker": "Jonas",
    "text": "Ich helfe Kunden gern, Probleme zu lösen.",
    "meaning": "I enjoy helping customers solve problems."
   },
   {
    "speaker": "Lena",
    "text": "Wann könnten Sie anfangen?",
    "meaning": "When could you start?"
   },
   {
    "speaker": "Jonas",
    "text": "Ich könnte nächsten Montag anfangen.",
    "meaning": "I could start next Monday."
   }
  ]
 },
 {
  "id": "de-dialogue-08",
  "title": "Renting an Apartment",
  "scenario": "Viewing a flat",
  "level": "B2",
  "lines": [
   {
    "speaker": "Lena",
    "text": "Die Wohnung hat zwei Schlafzimmer.",
    "meaning": "The apartment has two bedrooms."
   },
   {
    "speaker": "Jonas",
    "text": "Ist die Küche inklusive?",
    "meaning": "Is the kitchen included?"
   },
   {
    "speaker": "Lena",
    "text": "Ja, und es gibt einen kleinen Balkon.",
    "meaning": "Yes, and there is a small balcony."
   },
   {
    "speaker": "Jonas",
    "text": "Wie hoch ist die monatliche Miete?",
    "meaning": "How much is the monthly rent?"
   },
   {
    "speaker": "Lena",
    "text": "Achthundert, inklusive Nebenkosten.",
    "meaning": "Eight hundred, utilities included."
   },
   {
    "speaker": "Jonas",
    "text": "Wann kann ich einziehen?",
    "meaning": "When can I move in?"
   }
  ]
 }
],
  stories: [
 {
  "id": "de-story-01",
  "title": "The Lost Key",
  "level": "A1",
  "paragraphs": [
   {
    "text": "Maria geht nach der Schule nach Hause.",
    "meaning": "Maria walks home after school."
   },
   {
    "text": "Sie sucht in ihrer Tasche, aber ihr Schlüssel ist nicht da.",
    "meaning": "She looks in her bag, but her key is not there."
   },
   {
    "text": "Ihre Nachbarin öffnet die Tür mit einem Lächeln.",
    "meaning": "Her neighbor opens the door with a smile."
   },
   {
    "text": "Maria sagt danke und trinkt heißen Tee.",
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
  "id": "de-story-02",
  "title": "A Trip to the Sea",
  "level": "A2",
  "paragraphs": [
   {
    "text": "Letzten Sommer reiste Tomas mit seiner Familie ans Meer.",
    "meaning": "Last summer, Tomas traveled to the sea with his family."
   },
   {
    "text": "Sie schwammen jeden Morgen und aßen frischen Fisch.",
    "meaning": "They swam every morning and ate fresh fish."
   },
   {
    "text": "Eines Abends kam plötzlich ein Sturm.",
    "meaning": "One evening, a storm arrived suddenly."
   },
   {
    "text": "Sie sahen dem Regen aus einem kleinen Café zu und lachten.",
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
  "id": "de-story-03",
  "title": "The Old Library",
  "level": "B1",
  "paragraphs": [
   {
    "text": "In der Mitte der Stadt stand eine alte Bibliothek.",
    "meaning": "In the center of the city stood an old library."
   },
   {
    "text": "Jeden Samstag las Elena dort Kindern Geschichten vor.",
    "meaning": "Every Saturday, Elena read stories to children there."
   },
   {
    "text": "Eines Tages fand sie einen Brief in einem vergessenen Buch.",
    "meaning": "One day she found a letter inside a forgotten book."
   },
   {
    "text": "Der Brief dankte Lesern, die Geschichten lebendig halten.",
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
  "id": "de-story-04",
  "title": "The Mountain Guide",
  "level": "B2",
  "paragraphs": [
   {
    "text": "Zwanzig Jahre lang führte Yusuf Reisende durch die Berge.",
    "meaning": "For twenty years, Yusuf guided travelers across the mountains."
   },
   {
    "text": "Er kannte jeden Weg, Fluss und jede Hütte auswendig.",
    "meaning": "He knew every path, river, and shelter by heart."
   },
   {
    "text": "Als Nebel den Pfad bedeckte, vertraute er seinem Gedächtnis.",
    "meaning": "When fog covered the trail, he trusted his memory."
   },
   {
    "text": "Seine ruhige Stimme brachte alle sicher nach Hause.",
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
  "verb": "lernen",
  "meaning": "to learn",
  "tense": "present",
  "forms": [
   {
    "person": "ich",
    "form": "lerne"
   },
   {
    "person": "du",
    "form": "lernst"
   },
   {
    "person": "er/sie",
    "form": "lernt"
   },
   {
    "person": "wir",
    "form": "lernen"
   },
   {
    "person": "ihr",
    "form": "lernt"
   },
   {
    "person": "sie/Sie",
    "form": "lernen"
   }
  ]
 },
 {
  "verb": "machen",
  "meaning": "to make/do",
  "tense": "present",
  "forms": [
   {
    "person": "ich",
    "form": "mache"
   },
   {
    "person": "du",
    "form": "machst"
   },
   {
    "person": "er/sie",
    "form": "macht"
   },
   {
    "person": "wir",
    "form": "machen"
   },
   {
    "person": "ihr",
    "form": "macht"
   },
   {
    "person": "sie/Sie",
    "form": "machen"
   }
  ]
 },
 {
  "verb": "sein",
  "meaning": "to be",
  "tense": "present",
  "forms": [
   {
    "person": "ich",
    "form": "bin"
   },
   {
    "person": "du",
    "form": "bist"
   },
   {
    "person": "er/sie",
    "form": "ist"
   },
   {
    "person": "wir",
    "form": "sind"
   },
   {
    "person": "ihr",
    "form": "seid"
   },
   {
    "person": "sie/Sie",
    "form": "sind"
   }
  ]
 },
 {
  "verb": "haben",
  "meaning": "to have",
  "tense": "present",
  "forms": [
   {
    "person": "ich",
    "form": "habe"
   },
   {
    "person": "du",
    "form": "hast"
   },
   {
    "person": "er/sie",
    "form": "hat"
   },
   {
    "person": "wir",
    "form": "haben"
   },
   {
    "person": "ihr",
    "form": "habt"
   },
   {
    "person": "sie/Sie",
    "form": "haben"
   }
  ]
 },
 {
  "verb": "gehen",
  "meaning": "to go",
  "tense": "present",
  "forms": [
   {
    "person": "ich",
    "form": "gehe"
   },
   {
    "person": "du",
    "form": "gehst"
   },
   {
    "person": "er/sie",
    "form": "geht"
   },
   {
    "person": "wir",
    "form": "gehen"
   },
   {
    "person": "ihr",
    "form": "geht"
   },
   {
    "person": "sie/Sie",
    "form": "gehen"
   }
  ]
 },
 {
  "verb": "sprechen",
  "meaning": "to speak",
  "tense": "present",
  "forms": [
   {
    "person": "ich",
    "form": "spreche"
   },
   {
    "person": "du",
    "form": "sprichst"
   },
   {
    "person": "er/sie",
    "form": "spricht"
   },
   {
    "person": "wir",
    "form": "sprechen"
   },
   {
    "person": "ihr",
    "form": "sprecht"
   },
   {
    "person": "sie/Sie",
    "form": "sprechen"
   }
  ]
 },
 {
  "verb": "können",
  "meaning": "to be able",
  "tense": "present",
  "forms": [
   {
    "person": "ich",
    "form": "kann"
   },
   {
    "person": "du",
    "form": "kannst"
   },
   {
    "person": "er/sie",
    "form": "kann"
   },
   {
    "person": "wir",
    "form": "können"
   },
   {
    "person": "ihr",
    "form": "könnt"
   },
   {
    "person": "sie/Sie",
    "form": "können"
   }
  ]
 },
 {
  "verb": "lernen",
  "meaning": "to learn",
  "tense": "Perfekt",
  "forms": [
   {
    "person": "ich",
    "form": "habe gelernt"
   },
   {
    "person": "du",
    "form": "hast gelernt"
   },
   {
    "person": "er/sie",
    "form": "hat gelernt"
   },
   {
    "person": "wir",
    "form": "haben gelernt"
   },
   {
    "person": "ihr",
    "form": "habt gelernt"
   },
   {
    "person": "sie/Sie",
    "form": "haben gelernt"
   }
  ]
 },
 {
  "verb": "wollen",
  "meaning": "to want",
  "tense": "present",
  "forms": [
   {
    "person": "ich",
    "form": "will"
   },
   {
    "person": "du",
    "form": "willst"
   },
   {
    "person": "er/sie",
    "form": "will"
   },
   {
    "person": "wir",
    "form": "wollen"
   },
   {
    "person": "ihr",
    "form": "wollt"
   },
   {
    "person": "sie/Sie",
    "form": "wollen"
   }
  ]
 }
],
  scriptItems: [
 {
  "char": "ä",
  "roman": "e",
  "sound": "e as in met",
  "example": "Mädchen (girl)"
 },
 {
  "char": "ö",
  "roman": "oe",
  "sound": "rounded e, lips pursed",
  "example": "schön (beautiful)"
 },
 {
  "char": "ü",
  "roman": "ue",
  "sound": "rounded ee, lips pursed",
  "example": "grün (green)"
 },
 {
  "char": "ß",
  "roman": "ss",
  "sound": "sharp s",
  "example": "Straße (street)"
 },
 {
  "char": "ei",
  "roman": "ai",
  "sound": "ai as in my",
  "example": "mein (my)"
 },
 {
  "char": "ie",
  "roman": "ee",
  "sound": "ee as in see",
  "example": "Liebe (love)"
 },
 {
  "char": "eu",
  "roman": "oy",
  "sound": "oy as in boy",
  "example": "heute (today)"
 },
 {
  "char": "ch",
  "roman": "kh/sh",
  "sound": "kh after a/o/u, soft sh otherwise",
  "example": "Buch (book)"
 },
 {
  "char": "sch",
  "roman": "sh",
  "sound": "sh as in ship",
  "example": "Schule (school)"
 },
 {
  "char": "w",
  "roman": "v",
  "sound": "v as in van",
  "example": "Wasser (water)"
 },
 {
  "char": "v",
  "roman": "f",
  "sound": "f in native words",
  "example": "Vater (father)"
 },
 {
  "char": "z",
  "roman": "ts",
  "sound": "ts as in cats",
  "example": "Zeit (time)"
 }
],
  culture: [
 {
  "title": "Punctuality",
  "body": "Being on time for appointments and trains is a sign of respect; five minutes early is common."
 },
 {
  "title": "Du and Sie",
  "body": "Sie is formal, du is for friends and family. Colleagues often agree explicitly to switch."
 },
 {
  "title": "Bread culture",
  "body": "Germany counts over a thousand bread varieties; bakeries anchor neighborhood mornings."
 },
 {
  "title": "Sunday quiet",
  "body": "Many shops close on Sundays, and quiet hours protect rest in residential areas."
 },
 {
  "title": "Regional identity",
  "body": "Bavaria, Berlin, Hamburg and other regions keep distinct dialects, food and festivals."
 },
 {
  "title": "Recycling discipline",
  "body": "Sorted bins for paper, glass and packaging are part of daily life, the famous Mülltrennung."
 }
],
};
export default de;
