// Verbalyx Italian (it) content pack. Compact tuple rows are mapped to typed objects below.
import type { LanguagePack, Vocab, Phrase } from './types';

// [id, word, roman, meaning, pos, level, example, exampleEn, category]
type VocabRow = [string, string, string, string, string, string, string, string, string];
const vocabRows: VocabRow[] = [
  ["it-vocab-greetings-01", "ciao", "", "hello", "interjection", "A1", "Dico «ciao».", "I say \"hello\".", "greetings"],
  ["it-vocab-greetings-02", "arrivederci", "", "goodbye", "interjection", "A1", "Dico «arrivederci».", "I say \"goodbye\".", "greetings"],
  ["it-vocab-greetings-03", "per favore", "", "please", "interjection", "A1", "Dico «per favore».", "I say \"please\".", "greetings"],
  ["it-vocab-greetings-04", "grazie", "", "thank you", "interjection", "A1", "Dico «grazie».", "I say \"thank you\".", "greetings"],
  ["it-vocab-greetings-05", "sì", "", "yes", "interjection", "A2", "Dico «sì».", "I say \"yes\".", "greetings"],
  ["it-vocab-greetings-06", "no", "", "no", "interjection", "A2", "Dico «no».", "I say \"no\".", "greetings"],
  ["it-vocab-greetings-07", "mi dispiace", "", "sorry", "interjection", "A2", "Dico «mi dispiace».", "I say \"sorry\".", "greetings"],
  ["it-vocab-greetings-08", "scusi", "", "excuse me", "interjection", "B1", "Dico «scusi».", "I say \"excuse me\".", "greetings"],
  ["it-vocab-greetings-09", "buongiorno", "", "good morning", "interjection", "B1", "Dico «buongiorno».", "I say \"good morning\".", "greetings"],
  ["it-vocab-greetings-10", "buonanotte", "", "good night", "interjection", "B2", "Dico «buonanotte».", "I say \"good night\".", "greetings"],
  ["it-vocab-greetings-11", "benvenuto", "", "welcome", "interjection", "B2", "Dico «benvenuto».", "I say \"welcome\".", "greetings"],
  ["it-vocab-greetings-12", "a più tardi", "", "see you later", "interjection", "C1", "Dico «a più tardi».", "I say \"see you later\".", "greetings"],
  ["it-vocab-food-01", "l'acqua", "", "water", "noun", "A1", "Voglio l'acqua.", "I want the water.", "food"],
  ["it-vocab-food-02", "il pane", "", "bread", "noun", "A1", "Voglio il pane.", "I want the bread.", "food"],
  ["it-vocab-food-03", "il riso", "", "rice", "noun", "A1", "Voglio il riso.", "I want the rice.", "food"],
  ["it-vocab-food-04", "il caffè", "", "coffee", "noun", "A1", "Voglio il caffè.", "I want the coffee.", "food"],
  ["it-vocab-food-05", "il tè", "", "tea", "noun", "A1", "Voglio il tè.", "I want the tea.", "food"],
  ["it-vocab-food-06", "il latte", "", "milk", "noun", "A1", "Voglio il latte.", "I want the milk.", "food"],
  ["it-vocab-food-07", "il formaggio", "", "cheese", "noun", "A1", "Voglio il formaggio.", "I want the cheese.", "food"],
  ["it-vocab-food-08", "l'uovo", "", "egg", "noun", "A1", "Voglio l'uovo.", "I want the egg.", "food"],
  ["it-vocab-food-09", "la mela", "", "apple", "noun", "A1", "Voglio la mela.", "I want the apple.", "food"],
  ["it-vocab-food-10", "la banana", "", "banana", "noun", "A1", "Voglio la banana.", "I want the banana.", "food"],
  ["it-vocab-food-11", "l'arancia", "", "orange", "noun", "A2", "Voglio l'arancia.", "I want the orange.", "food"],
  ["it-vocab-food-12", "il pollo", "", "chicken", "noun", "A2", "Voglio il pollo.", "I want the chicken.", "food"],
  ["it-vocab-food-13", "il pesce", "", "fish", "noun", "A2", "Voglio il pesce.", "I want the fish.", "food"],
  ["it-vocab-food-14", "la carne", "", "meat", "noun", "A2", "Voglio la carne.", "I want the meat.", "food"],
  ["it-vocab-food-15", "la zuppa", "", "soup", "noun", "A2", "Voglio la zuppa.", "I want the soup.", "food"],
  ["it-vocab-food-16", "l'insalata", "", "salad", "noun", "A2", "Voglio l'insalata.", "I want the salad.", "food"],
  ["it-vocab-food-17", "la torta", "", "cake", "noun", "A2", "Voglio la torta.", "I want the cake.", "food"],
  ["it-vocab-food-18", "lo zucchero", "", "sugar", "noun", "B1", "Voglio lo zucchero.", "I want the sugar.", "food"],
  ["it-vocab-food-19", "il sale", "", "salt", "noun", "B1", "Voglio il sale.", "I want the salt.", "food"],
  ["it-vocab-food-20", "la verdura", "", "vegetable", "noun", "B1", "Voglio la verdura.", "I want the vegetable.", "food"],
  ["it-vocab-food-21", "la frutta", "", "fruit", "noun", "B1", "Voglio la frutta.", "I want the fruit.", "food"],
  ["it-vocab-food-22", "la colazione", "", "breakfast", "noun", "B1", "Voglio la colazione.", "I want the breakfast.", "food"],
  ["it-vocab-food-23", "il pranzo", "", "lunch", "noun", "B2", "Voglio il pranzo.", "I want the lunch.", "food"],
  ["it-vocab-food-24", "la cena", "", "dinner", "noun", "B2", "Voglio la cena.", "I want the dinner.", "food"],
  ["it-vocab-food-25", "il ristorante", "", "restaurant", "noun", "B2", "Voglio il ristorante.", "I want the restaurant.", "food"],
  ["it-vocab-food-26", "il menù", "", "menu", "noun", "B2", "Voglio il menù.", "I want the menu.", "food"],
  ["it-vocab-food-27", "il conto", "", "bill", "noun", "C1", "Voglio il conto.", "I want the bill.", "food"],
  ["it-vocab-food-28", "delizioso", "", "delicious", "adjective", "C1", "È molto delizioso.", "It is very delicious.", "food"],
  ["it-vocab-travel-01", "l'aeroporto", "", "airport", "noun", "A1", "Ecco l'aeroporto.", "Here is the airport.", "travel"],
  ["it-vocab-travel-02", "il treno", "", "train", "noun", "A1", "Ecco il treno.", "Here is the train.", "travel"],
  ["it-vocab-travel-03", "l'autobus", "", "bus", "noun", "A1", "Ecco l'autobus.", "Here is the bus.", "travel"],
  ["it-vocab-travel-04", "l'auto", "", "car", "noun", "A1", "Ecco l'auto.", "Here is the car.", "travel"],
  ["it-vocab-travel-05", "il biglietto", "", "ticket", "noun", "A1", "Ecco il biglietto.", "Here is the ticket.", "travel"],
  ["it-vocab-travel-06", "l'albergo", "", "hotel", "noun", "A1", "Ecco l'albergo.", "Here is the hotel.", "travel"],
  ["it-vocab-travel-07", "la strada", "", "street", "noun", "A1", "Ecco la strada.", "Here is the street.", "travel"],
  ["it-vocab-travel-08", "la città", "", "city", "noun", "A1", "Ecco la città.", "Here is the city.", "travel"],
  ["it-vocab-travel-09", "la mappa", "", "map", "noun", "A1", "Ecco la mappa.", "Here is the map.", "travel"],
  ["it-vocab-travel-10", "il passaporto", "", "passport", "noun", "A2", "Ecco il passaporto.", "Here is the passport.", "travel"],
  ["it-vocab-travel-11", "i bagagli", "", "luggage", "noun", "A2", "Ecco i bagagli.", "Here is the luggage.", "travel"],
  ["it-vocab-travel-12", "la stazione", "", "station", "noun", "A2", "Ecco la stazione.", "Here is the station.", "travel"],
  ["it-vocab-travel-13", "la spiaggia", "", "beach", "noun", "A2", "Ecco la spiaggia.", "Here is the beach.", "travel"],
  ["it-vocab-travel-14", "il ponte", "", "bridge", "noun", "A2", "Ecco il ponte.", "Here is the bridge.", "travel"],
  ["it-vocab-travel-15", "il mercato", "", "market", "noun", "B1", "Ecco il mercato.", "Here is the market.", "travel"],
  ["it-vocab-travel-16", "il museo", "", "museum", "noun", "B1", "Ecco il museo.", "Here is the museum.", "travel"],
  ["it-vocab-travel-17", "il parco", "", "park", "noun", "B1", "Ecco il parco.", "Here is the park.", "travel"],
  ["it-vocab-travel-18", "il taxi", "", "taxi", "noun", "B1", "Ecco il taxi.", "Here is the taxi.", "travel"],
  ["it-vocab-travel-19", "la bicicletta", "", "bicycle", "noun", "B1", "Ecco la bicicletta.", "Here is the bicycle.", "travel"],
  ["it-vocab-travel-20", "la barca", "", "boat", "noun", "B2", "Ecco la barca.", "Here is the boat.", "travel"],
  ["it-vocab-travel-21", "il viaggio", "", "journey", "noun", "B2", "Ecco il viaggio.", "Here is the journey.", "travel"],
  ["it-vocab-travel-22", "l'isola", "", "island", "noun", "B2", "Ecco l'isola.", "Here is the island.", "travel"],
  ["it-vocab-travel-23", "il villaggio", "", "village", "noun", "C1", "Ecco il villaggio.", "Here is the village.", "travel"],
  ["it-vocab-travel-24", "il confine", "", "border", "noun", "C1", "Ecco il confine.", "Here is the border.", "travel"],
  ["it-vocab-family-01", "la madre", "", "mother", "noun", "A1", "Ecco la madre.", "Here is the mother.", "family"],
  ["it-vocab-family-02", "il padre", "", "father", "noun", "A1", "Ecco il padre.", "Here is the father.", "family"],
  ["it-vocab-family-03", "la sorella", "", "sister", "noun", "A1", "Ecco la sorella.", "Here is the sister.", "family"],
  ["it-vocab-family-04", "il fratello", "", "brother", "noun", "A1", "Ecco il fratello.", "Here is the brother.", "family"],
  ["it-vocab-family-05", "il bambino", "", "child", "noun", "A1", "Ecco il bambino.", "Here is the child.", "family"],
  ["it-vocab-family-06", "la figlia", "", "daughter", "noun", "A1", "Ecco la figlia.", "Here is the daughter.", "family"],
  ["it-vocab-family-07", "il figlio", "", "son", "noun", "A2", "Ecco il figlio.", "Here is the son.", "family"],
  ["it-vocab-family-08", "la nonna", "", "grandmother", "noun", "A2", "Ecco la nonna.", "Here is the grandmother.", "family"],
  ["it-vocab-family-09", "il nonno", "", "grandfather", "noun", "A2", "Ecco il nonno.", "Here is the grandfather.", "family"],
  ["it-vocab-family-10", "il marito", "", "husband", "noun", "A2", "Ecco il marito.", "Here is the husband.", "family"],
  ["it-vocab-family-11", "la moglie", "", "wife", "noun", "A2", "Ecco la moglie.", "Here is the wife.", "family"],
  ["it-vocab-family-12", "l'amico", "", "friend", "noun", "B1", "Ecco l'amico.", "Here is the friend.", "family"],
  ["it-vocab-family-13", "la famiglia", "", "family", "noun", "B1", "Ecco la famiglia.", "Here is the family.", "family"],
  ["it-vocab-family-14", "il bebè", "", "baby", "noun", "B1", "Ecco il bebè.", "Here is the baby.", "family"],
  ["it-vocab-family-15", "lo zio", "", "uncle", "noun", "B2", "Ecco lo zio.", "Here is the uncle.", "family"],
  ["it-vocab-family-16", "la zia", "", "aunt", "noun", "B2", "Ecco la zia.", "Here is the aunt.", "family"],
  ["it-vocab-family-17", "il cugino", "", "cousin", "noun", "C1", "Ecco il cugino.", "Here is the cousin.", "family"],
  ["it-vocab-family-18", "il vicino", "", "neighbor", "noun", "C1", "Ecco il vicino.", "Here is the neighbor.", "family"],
  ["it-vocab-work-01", "il lavoro", "", "job", "noun", "A1", "Ecco il lavoro.", "Here is the job.", "work"],
  ["it-vocab-work-02", "l'ufficio", "", "office", "noun", "A1", "Ecco l'ufficio.", "Here is the office.", "work"],
  ["it-vocab-work-03", "l'insegnante", "", "teacher", "noun", "A1", "Ecco l'insegnante.", "Here is the teacher.", "work"],
  ["it-vocab-work-04", "il medico", "", "doctor", "noun", "A1", "Ecco il medico.", "Here is the doctor.", "work"],
  ["it-vocab-work-05", "lo studente", "", "student", "noun", "A1", "Ecco lo studente.", "Here is the student.", "work"],
  ["it-vocab-work-06", "l'ingegnere", "", "engineer", "noun", "A1", "Ecco l'ingegnere.", "Here is the engineer.", "work"],
  ["it-vocab-work-07", "la riunione", "", "meeting", "noun", "A1", "Ecco la riunione.", "Here is the meeting.", "work"],
  ["it-vocab-work-08", "il computer", "", "computer", "noun", "A2", "Ecco il computer.", "Here is the computer.", "work"],
  ["it-vocab-work-09", "il telefono", "", "phone", "noun", "A2", "Ecco il telefono.", "Here is the phone.", "work"],
  ["it-vocab-work-10", "l'e-mail", "", "email", "noun", "A2", "Ecco l'e-mail.", "Here is the email.", "work"],
  ["it-vocab-work-11", "il denaro", "", "money", "noun", "A2", "Ecco il denaro.", "Here is the money.", "work"],
  ["it-vocab-work-12", "il prezzo", "", "price", "noun", "A2", "Ecco il prezzo.", "Here is the price.", "work"],
  ["it-vocab-work-13", "il negozio", "", "shop", "noun", "B1", "Ecco il negozio.", "Here is the shop.", "work"],
  ["it-vocab-work-14", "la banca", "", "bank", "noun", "B1", "Ecco la banca.", "Here is the bank.", "work"],
  ["it-vocab-work-15", "la scuola", "", "school", "noun", "B1", "Ecco la scuola.", "Here is the school.", "work"],
  ["it-vocab-work-16", "l'università", "", "university", "noun", "B1", "Ecco l'università.", "Here is the university.", "work"],
  ["it-vocab-work-17", "il libro", "", "book", "noun", "B2", "Ecco il libro.", "Here is the book.", "work"],
  ["it-vocab-work-18", "la domanda", "", "question", "noun", "B2", "Ecco la domanda.", "Here is the question.", "work"],
  ["it-vocab-work-19", "la risposta", "", "answer", "noun", "C1", "Ecco la risposta.", "Here is the answer.", "work"],
  ["it-vocab-work-20", "il progetto", "", "project", "noun", "C1", "Ecco il progetto.", "Here is the project.", "work"],
  ["it-vocab-time-01", "oggi", "", "today", "noun", "A1", "È oggi.", "It is today.", "time"],
  ["it-vocab-time-02", "domani", "", "tomorrow", "noun", "A1", "È domani.", "It is tomorrow.", "time"],
  ["it-vocab-time-03", "ieri", "", "yesterday", "noun", "A1", "È ieri.", "It is yesterday.", "time"],
  ["it-vocab-time-04", "il giorno", "", "day", "noun", "A1", "È il giorno.", "It is the day.", "time"],
  ["it-vocab-time-05", "la settimana", "", "week", "noun", "A1", "È la settimana.", "It is the week.", "time"],
  ["it-vocab-time-06", "il mese", "", "month", "noun", "A1", "È il mese.", "It is the month.", "time"],
  ["it-vocab-time-07", "l'anno", "", "year", "noun", "A2", "È l'anno.", "It is the year.", "time"],
  ["it-vocab-time-08", "la mattina", "", "morning", "noun", "A2", "È la mattina.", "It is the morning.", "time"],
  ["it-vocab-time-09", "la sera", "", "evening", "noun", "A2", "È la sera.", "It is the evening.", "time"],
  ["it-vocab-time-10", "la notte", "", "night", "noun", "A2", "È la notte.", "It is the night.", "time"],
  ["it-vocab-time-11", "l'ora", "", "hour", "noun", "A2", "È l'ora.", "It is the hour.", "time"],
  ["it-vocab-time-12", "il minuto", "", "minute", "noun", "B1", "È il minuto.", "It is the minute.", "time"],
  ["it-vocab-time-13", "il fine settimana", "", "weekend", "noun", "B1", "È il fine settimana.", "It is the weekend.", "time"],
  ["it-vocab-time-14", "la stagione", "", "season", "noun", "B1", "È la stagione.", "It is the season.", "time"],
  ["it-vocab-time-15", "il compleanno", "", "birthday", "noun", "B2", "È il compleanno.", "It is the birthday.", "time"],
  ["it-vocab-time-16", "le vacanze", "", "holiday", "noun", "B2", "È le vacanze.", "It is the holiday.", "time"],
  ["it-vocab-time-17", "il calendario", "", "calendar", "noun", "C1", "È il calendario.", "It is the calendar.", "time"],
  ["it-vocab-time-18", "il futuro", "", "future", "noun", "C1", "È il futuro.", "It is the future.", "time"],
  ["it-vocab-nature-01", "il sole", "", "sun", "noun", "A1", "Ecco il sole.", "Here is the sun.", "nature"],
  ["it-vocab-nature-02", "la luna", "", "moon", "noun", "A1", "Ecco la luna.", "Here is the moon.", "nature"],
  ["it-vocab-nature-03", "la stella", "", "star", "noun", "A1", "Ecco la stella.", "Here is the star.", "nature"],
  ["it-vocab-nature-04", "il mare", "", "sea", "noun", "A1", "Ecco il mare.", "Here is the sea.", "nature"],
  ["it-vocab-nature-05", "il fiume", "", "river", "noun", "A1", "Ecco il fiume.", "Here is the river.", "nature"],
  ["it-vocab-nature-06", "l'albero", "", "tree", "noun", "A1", "Ecco l'albero.", "Here is the tree.", "nature"],
  ["it-vocab-nature-07", "il fiore", "", "flower", "noun", "A1", "Ecco il fiore.", "Here is the flower.", "nature"],
  ["it-vocab-nature-08", "la pioggia", "", "rain", "noun", "A2", "Ecco la pioggia.", "Here is the rain.", "nature"],
  ["it-vocab-nature-09", "la neve", "", "snow", "noun", "A2", "Ecco la neve.", "Here is the snow.", "nature"],
  ["it-vocab-nature-10", "il vento", "", "wind", "noun", "A2", "Ecco il vento.", "Here is the wind.", "nature"],
  ["it-vocab-nature-11", "il fuoco", "", "fire", "noun", "A2", "Ecco il fuoco.", "Here is the fire.", "nature"],
  ["it-vocab-nature-12", "la terra", "", "earth", "noun", "A2", "Ecco la terra.", "Here is the earth.", "nature"],
  ["it-vocab-nature-13", "il cielo", "", "sky", "noun", "B1", "Ecco il cielo.", "Here is the sky.", "nature"],
  ["it-vocab-nature-14", "l'animale", "", "animal", "noun", "B1", "Ecco l'animale.", "Here is the animal.", "nature"],
  ["it-vocab-nature-15", "il cane", "", "dog", "noun", "B1", "Ecco il cane.", "Here is the dog.", "nature"],
  ["it-vocab-nature-16", "il gatto", "", "cat", "noun", "B1", "Ecco il gatto.", "Here is the cat.", "nature"],
  ["it-vocab-nature-17", "l'uccello", "", "bird", "noun", "B2", "Ecco l'uccello.", "Here is the bird.", "nature"],
  ["it-vocab-nature-18", "la foresta", "", "forest", "noun", "B2", "Ecco la foresta.", "Here is the forest.", "nature"],
  ["it-vocab-nature-19", "il giardino", "", "garden", "noun", "C1", "Ecco il giardino.", "Here is the garden.", "nature"],
  ["it-vocab-nature-20", "il tempo", "", "weather", "noun", "C1", "Ecco il tempo.", "Here is the weather.", "nature"],
  ["it-vocab-body-01", "la testa", "", "head", "noun", "A1", "Ecco la testa.", "Here is the head.", "body"],
  ["it-vocab-body-02", "l'occhio", "", "eye", "noun", "A1", "Ecco l'occhio.", "Here is the eye.", "body"],
  ["it-vocab-body-03", "l'orecchio", "", "ear", "noun", "A1", "Ecco l'orecchio.", "Here is the ear.", "body"],
  ["it-vocab-body-04", "il naso", "", "nose", "noun", "A1", "Ecco il naso.", "Here is the nose.", "body"],
  ["it-vocab-body-05", "la bocca", "", "mouth", "noun", "A1", "Ecco la bocca.", "Here is the mouth.", "body"],
  ["it-vocab-body-06", "la mano", "", "hand", "noun", "A1", "Ecco la mano.", "Here is the hand.", "body"],
  ["it-vocab-body-07", "la gamba", "", "leg", "noun", "A2", "Ecco la gamba.", "Here is the leg.", "body"],
  ["it-vocab-body-08", "il cuore", "", "heart", "noun", "A2", "Ecco il cuore.", "Here is the heart.", "body"],
  ["it-vocab-body-09", "i capelli", "", "hair", "noun", "A2", "Ecco i capelli.", "Here is the hair.", "body"],
  ["it-vocab-body-10", "il viso", "", "face", "noun", "A2", "Ecco il viso.", "Here is the face.", "body"],
  ["it-vocab-body-11", "il braccio", "", "arm", "noun", "A2", "Ecco il braccio.", "Here is the arm.", "body"],
  ["it-vocab-body-12", "la schiena", "", "back", "noun", "B1", "Ecco la schiena.", "Here is the back.", "body"],
  ["it-vocab-body-13", "il dente", "", "tooth", "noun", "B1", "Ecco il dente.", "Here is the tooth.", "body"],
  ["it-vocab-body-14", "il collo", "", "neck", "noun", "B1", "Ecco il collo.", "Here is the neck.", "body"],
  ["it-vocab-body-15", "il dito", "", "finger", "noun", "B2", "Ecco il dito.", "Here is the finger.", "body"],
  ["it-vocab-body-16", "la pelle", "", "skin", "noun", "B2", "Ecco la pelle.", "Here is the skin.", "body"],
  ["it-vocab-body-17", "l'osso", "", "bone", "noun", "C1", "Ecco l'osso.", "Here is the bone.", "body"],
  ["it-vocab-body-18", "la salute", "", "health", "noun", "C1", "Ecco la salute.", "Here is the health.", "body"],
  ["it-vocab-emotions-01", "la felicità", "", "happiness", "noun", "A1", "Sento la felicità.", "I feel happiness.", "emotions"],
  ["it-vocab-emotions-02", "la tristezza", "", "sadness", "noun", "A1", "Sento la tristezza.", "I feel sadness.", "emotions"],
  ["it-vocab-emotions-03", "la rabbia", "", "anger", "noun", "A1", "Sento la rabbia.", "I feel anger.", "emotions"],
  ["it-vocab-emotions-04", "la stanchezza", "", "tiredness", "noun", "A1", "Sento la stanchezza.", "I feel tiredness.", "emotions"],
  ["it-vocab-emotions-05", "la fame", "", "hunger", "noun", "A1", "Sento la fame.", "I feel hunger.", "emotions"],
  ["it-vocab-emotions-06", "la sete", "", "thirst", "noun", "A2", "Sento la sete.", "I feel thirst.", "emotions"],
  ["it-vocab-emotions-07", "la paura", "", "fear", "noun", "A2", "Sento la paura.", "I feel fear.", "emotions"],
  ["it-vocab-emotions-08", "l'amore", "", "love", "noun", "A2", "Sento l'amore.", "I feel love.", "emotions"],
  ["it-vocab-emotions-09", "la speranza", "", "hope", "noun", "B1", "Sento la speranza.", "I feel hope.", "emotions"],
  ["it-vocab-emotions-10", "la gioia", "", "joy", "noun", "B1", "Sento la gioia.", "I feel joy.", "emotions"],
  ["it-vocab-emotions-11", "il coraggio", "", "courage", "noun", "B1", "Sento il coraggio.", "I feel courage.", "emotions"],
  ["it-vocab-emotions-12", "la calma", "", "calm", "noun", "B2", "Sento la calma.", "I feel calm.", "emotions"],
  ["it-vocab-emotions-13", "l'orgoglio", "", "pride", "noun", "B2", "Sento l'orgoglio.", "I feel pride.", "emotions"],
  ["it-vocab-emotions-14", "la solitudine", "", "loneliness", "noun", "C1", "Sento la solitudine.", "I feel loneliness.", "emotions"],
  ["it-vocab-home-01", "la casa", "", "house", "noun", "A1", "Ecco la casa.", "Here is the house.", "home"],
  ["it-vocab-home-02", "la stanza", "", "room", "noun", "A1", "Ecco la stanza.", "Here is the room.", "home"],
  ["it-vocab-home-03", "la cucina", "", "kitchen", "noun", "A1", "Ecco la cucina.", "Here is the kitchen.", "home"],
  ["it-vocab-home-04", "il bagno", "", "bathroom", "noun", "A1", "Ecco il bagno.", "Here is the bathroom.", "home"],
  ["it-vocab-home-05", "il letto", "", "bed", "noun", "A1", "Ecco il letto.", "Here is the bed.", "home"],
  ["it-vocab-home-06", "il tavolo", "", "table", "noun", "A1", "Ecco il tavolo.", "Here is the table.", "home"],
  ["it-vocab-home-07", "la sedia", "", "chair", "noun", "A1", "Ecco la sedia.", "Here is the chair.", "home"],
  ["it-vocab-home-08", "la porta", "", "door", "noun", "A1", "Ecco la porta.", "Here is the door.", "home"],
  ["it-vocab-home-09", "la finestra", "", "window", "noun", "A1", "Ecco la finestra.", "Here is the window.", "home"],
  ["it-vocab-home-10", "la chiave", "", "key", "noun", "A2", "Ecco la chiave.", "Here is the key.", "home"],
  ["it-vocab-home-11", "il muro", "", "wall", "noun", "A2", "Ecco il muro.", "Here is the wall.", "home"],
  ["it-vocab-home-12", "il pavimento", "", "floor", "noun", "A2", "Ecco il pavimento.", "Here is the floor.", "home"],
  ["it-vocab-home-13", "il tetto", "", "roof", "noun", "A2", "Ecco il tetto.", "Here is the roof.", "home"],
  ["it-vocab-home-14", "la luce", "", "light", "noun", "A2", "Ecco la luce.", "Here is the light.", "home"],
  ["it-vocab-home-15", "l'orologio", "", "clock", "noun", "B1", "Ecco l'orologio.", "Here is the clock.", "home"],
  ["it-vocab-home-16", "la camera da letto", "", "bedroom", "noun", "B1", "Ecco la camera da letto.", "Here is the bedroom.", "home"],
  ["it-vocab-home-17", "i vestiti", "", "clothes", "noun", "B1", "Ecco i vestiti.", "Here is the clothes.", "home"],
  ["it-vocab-home-18", "la camicia", "", "shirt", "noun", "B1", "Ecco la camicia.", "Here is the shirt.", "home"],
  ["it-vocab-home-19", "le scarpe", "", "shoes", "noun", "B1", "Ecco le scarpe.", "Here is the shoes.", "home"],
  ["it-vocab-home-20", "il cappello", "", "hat", "noun", "B2", "Ecco il cappello.", "Here is the hat.", "home"],
  ["it-vocab-home-21", "la borsa", "", "bag", "noun", "B2", "Ecco la borsa.", "Here is the bag.", "home"],
  ["it-vocab-home-22", "gli occhiali", "", "glasses", "noun", "B2", "Ecco gli occhiali.", "Here is the glasses.", "home"],
  ["it-vocab-home-23", "lo specchio", "", "mirror", "noun", "C1", "Ecco lo specchio.", "Here is the mirror.", "home"],
  ["it-vocab-home-24", "il sapone", "", "soap", "noun", "C1", "Ecco il sapone.", "Here is the soap.", "home"],
  ["it-vocab-verbs-01", "essere", "", "be", "verb", "A1", "Voglio essere oggi.", "I want to be today.", "verbs"],
  ["it-vocab-verbs-02", "avere", "", "have", "verb", "A1", "Voglio avere oggi.", "I want to have today.", "verbs"],
  ["it-vocab-verbs-03", "andare", "", "go", "verb", "A1", "Voglio andare oggi.", "I want to go today.", "verbs"],
  ["it-vocab-verbs-04", "venire", "", "come", "verb", "A1", "Voglio venire oggi.", "I want to come today.", "verbs"],
  ["it-vocab-verbs-05", "mangiare", "", "eat", "verb", "A1", "Voglio mangiare oggi.", "I want to eat today.", "verbs"],
  ["it-vocab-verbs-06", "bere", "", "drink", "verb", "A1", "Voglio bere oggi.", "I want to drink today.", "verbs"],
  ["it-vocab-verbs-07", "parlare", "", "speak", "verb", "A1", "Voglio parlare oggi.", "I want to speak today.", "verbs"],
  ["it-vocab-verbs-08", "ascoltare", "", "listen", "verb", "A1", "Voglio ascoltare oggi.", "I want to listen today.", "verbs"],
  ["it-vocab-verbs-09", "leggere", "", "read", "verb", "A1", "Voglio leggere oggi.", "I want to read today.", "verbs"],
  ["it-vocab-verbs-10", "scrivere", "", "write", "verb", "A1", "Voglio scrivere oggi.", "I want to write today.", "verbs"],
  ["it-vocab-verbs-11", "imparare", "", "learn", "verb", "A1", "Voglio imparare oggi.", "I want to learn today.", "verbs"],
  ["it-vocab-verbs-12", "insegnare", "", "teach", "verb", "A1", "Voglio insegnare oggi.", "I want to teach today.", "verbs"],
  ["it-vocab-verbs-13", "lavorare", "", "work", "verb", "A1", "Voglio lavorare oggi.", "I want to work today.", "verbs"],
  ["it-vocab-verbs-14", "vivere", "", "live", "verb", "A2", "Voglio vivere oggi.", "I want to live today.", "verbs"],
  ["it-vocab-verbs-15", "volere", "", "want", "verb", "A2", "Voglio volere oggi.", "I want to want today.", "verbs"],
  ["it-vocab-verbs-16", "dovere", "", "need", "verb", "A2", "Voglio dovere oggi.", "I want to need today.", "verbs"],
  ["it-vocab-verbs-17", "comprare", "", "buy", "verb", "A2", "Voglio comprare oggi.", "I want to buy today.", "verbs"],
  ["it-vocab-verbs-18", "vendere", "", "sell", "verb", "A2", "Voglio vendere oggi.", "I want to sell today.", "verbs"],
  ["it-vocab-verbs-19", "aprire", "", "open", "verb", "A2", "Voglio aprire oggi.", "I want to open today.", "verbs"],
  ["it-vocab-verbs-20", "chiudere", "", "close", "verb", "A2", "Voglio chiudere oggi.", "I want to close today.", "verbs"],
  ["it-vocab-verbs-21", "camminare", "", "walk", "verb", "A2", "Voglio camminare oggi.", "I want to walk today.", "verbs"],
  ["it-vocab-verbs-22", "correre", "", "run", "verb", "B1", "Voglio correre oggi.", "I want to run today.", "verbs"],
  ["it-vocab-verbs-23", "dormire", "", "sleep", "verb", "B1", "Voglio dormire oggi.", "I want to sleep today.", "verbs"],
  ["it-vocab-verbs-24", "svegliarsi", "", "wake up", "verb", "B1", "Voglio svegliarsi oggi.", "I want to wake up today.", "verbs"],
  ["it-vocab-verbs-25", "vedere", "", "see", "verb", "B1", "Voglio vedere oggi.", "I want to see today.", "verbs"],
  ["it-vocab-verbs-26", "sentire", "", "hear", "verb", "B1", "Voglio sentire oggi.", "I want to hear today.", "verbs"],
  ["it-vocab-verbs-27", "sapere", "", "know", "verb", "B1", "Voglio sapere oggi.", "I want to know today.", "verbs"],
  ["it-vocab-verbs-28", "pensare", "", "think", "verb", "B1", "Voglio pensare oggi.", "I want to think today.", "verbs"],
  ["it-vocab-verbs-29", "aiutare", "", "help", "verb", "B2", "Voglio aiutare oggi.", "I want to help today.", "verbs"],
  ["it-vocab-verbs-30", "chiedere", "", "ask", "verb", "B2", "Voglio chiedere oggi.", "I want to ask today.", "verbs"],
  ["it-vocab-verbs-31", "dare", "", "give", "verb", "B2", "Voglio dare oggi.", "I want to give today.", "verbs"],
  ["it-vocab-verbs-32", "prendere", "", "take", "verb", "B2", "Voglio prendere oggi.", "I want to take today.", "verbs"],
  ["it-vocab-verbs-33", "fare", "", "make", "verb", "B2", "Voglio fare oggi.", "I want to make today.", "verbs"],
  ["it-vocab-verbs-34", "giocare", "", "play", "verb", "C1", "Voglio giocare oggi.", "I want to play today.", "verbs"],
  ["it-vocab-verbs-35", "viaggiare", "", "travel", "verb", "C1", "Voglio viaggiare oggi.", "I want to travel today.", "verbs"],
  ["it-vocab-verbs-36", "ricordare", "", "remember", "verb", "C1", "Voglio ricordare oggi.", "I want to remember today.", "verbs"],
  ["it-vocab-adjectives-01", "grande", "", "big", "adjective", "A1", "È molto grande.", "It is very big.", "adjectives"],
  ["it-vocab-adjectives-02", "piccolo", "", "small", "adjective", "A1", "È molto piccolo.", "It is very small.", "adjectives"],
  ["it-vocab-adjectives-03", "nuovo", "", "new", "adjective", "A1", "È molto nuovo.", "It is very new.", "adjectives"],
  ["it-vocab-adjectives-04", "vecchio", "", "old", "adjective", "A1", "È molto vecchio.", "It is very old.", "adjectives"],
  ["it-vocab-adjectives-05", "buono", "", "good", "adjective", "A1", "È molto buono.", "It is very good.", "adjectives"],
  ["it-vocab-adjectives-06", "cattivo", "", "bad", "adjective", "A1", "È molto cattivo.", "It is very bad.", "adjectives"],
  ["it-vocab-adjectives-07", "bello", "", "beautiful", "adjective", "A1", "È molto bello.", "It is very beautiful.", "adjectives"],
  ["it-vocab-adjectives-08", "veloce", "", "fast", "adjective", "A1", "È molto veloce.", "It is very fast.", "adjectives"],
  ["it-vocab-adjectives-09", "lento", "", "slow", "adjective", "A1", "È molto lento.", "It is very slow.", "adjectives"],
  ["it-vocab-adjectives-10", "facile", "", "easy", "adjective", "A2", "È molto facile.", "It is very easy.", "adjectives"],
  ["it-vocab-adjectives-11", "difficile", "", "difficult", "adjective", "A2", "È molto difficile.", "It is very difficult.", "adjectives"],
  ["it-vocab-adjectives-12", "importante", "", "important", "adjective", "A2", "È molto importante.", "It is very important.", "adjectives"],
  ["it-vocab-adjectives-13", "caldo", "", "hot", "adjective", "A2", "È molto caldo.", "It is very hot.", "adjectives"],
  ["it-vocab-adjectives-14", "freddo", "", "cold", "adjective", "A2", "È molto freddo.", "It is very cold.", "adjectives"],
  ["it-vocab-adjectives-15", "tiepido", "", "warm", "adjective", "B1", "È molto tiepido.", "It is very warm.", "adjectives"],
  ["it-vocab-adjectives-16", "giovane", "", "young", "adjective", "B1", "È molto giovane.", "It is very young.", "adjectives"],
  ["it-vocab-adjectives-17", "forte", "", "strong", "adjective", "B1", "È molto forte.", "It is very strong.", "adjectives"],
  ["it-vocab-adjectives-18", "debole", "", "weak", "adjective", "B1", "È molto debole.", "It is very weak.", "adjectives"],
  ["it-vocab-adjectives-19", "ricco", "", "rich", "adjective", "B1", "È molto ricco.", "It is very rich.", "adjectives"],
  ["it-vocab-adjectives-20", "povero", "", "poor", "adjective", "B2", "È molto povero.", "It is very poor.", "adjectives"],
  ["it-vocab-adjectives-21", "pulito", "", "clean", "adjective", "B2", "È molto pulito.", "It is very clean.", "adjectives"],
  ["it-vocab-adjectives-22", "sporco", "", "dirty", "adjective", "B2", "È molto sporco.", "It is very dirty.", "adjectives"],
  ["it-vocab-adjectives-23", "vicino", "", "near", "adjective", "C1", "È molto vicino.", "It is very near.", "adjectives"],
  ["it-vocab-adjectives-24", "lontano", "", "far", "adjective", "C1", "È molto lontano.", "It is very far.", "adjectives"],
  ["it-vocab-work-21", "l'obbligo di rendiconto", "", "duty of accountability", "noun", "C2", "L'obbligo di rendiconto rafforza la fiducia pubblica.", "Accountability strengthens public trust.", "work"],
  ["it-vocab-work-22", "il consenso", "", "consensus", "noun", "C2", "Hanno raggiunto un consenso dopo mesi di trattative.", "They reached a consensus after months of negotiation.", "work"],
  ["it-vocab-work-23", "la discrezione", "", "discretion; confidentiality", "noun", "C2", "Ha gestito la questione con assoluta discrezione.", "She handled the matter with complete discretion.", "work"],
  ["it-vocab-work-24", "il termine perentorio", "", "strict, non-extendable deadline", "noun", "C2", "Il termine perentorio scade venerdì.", "The strict deadline expires on Friday.", "work"],
  ["it-vocab-verbs-37", "dare per scontato", "", "to take for granted", "verb", "C2", "Non dare per scontato il suo sostegno.", "Do not take his support for granted.", "verbs"],
  ["it-vocab-verbs-38", "sfumare", "", "to qualify; to soften a claim", "verb", "C2", "Conviene sfumare questa affermazione.", "That claim should be qualified.", "verbs"],
  ["it-vocab-verbs-39", "fare a meno di", "", "to do without", "verb", "C2", "Possiamo fare a meno di questa formalità.", "We can do without that formality.", "verbs"],
  ["it-vocab-verbs-40", "attenersi a", "", "to abide by; to stick to", "verb", "C2", "Deve attenersi a quanto concordato.", "He must abide by what was agreed.", "verbs"],
  ["it-vocab-adjectives-25", "ineludibile", "", "unavoidable; inescapable", "adjective", "C2", "È una responsabilità ineludibile.", "It is an unavoidable responsibility.", "adjectives"],
  ["it-vocab-adjectives-26", "circostanziato", "", "detailed; fully documented", "adjective", "C2", "Ha presentato un rapporto circostanziato.", "She presented a detailed report.", "adjectives"],
  ["it-vocab-adjectives-27", "spropositato", "", "disproportionate; excessive", "adjective", "C2", "Il costo si è rivelato spropositato.", "The cost turned out to be excessive.", "adjectives"],
  ["it-vocab-adjectives-28", "toccante", "", "touching; moving", "adjective", "C2", "Conserva un ricordo toccante della sua infanzia.", "He keeps a touching memory of his childhood.", "adjectives"],
  ["it-vocab-emotions-15", "la nostalgia", "", "longing; nostalgia", "noun", "C2", "Prova nostalgia per la sua terra natale.", "She feels a longing for her homeland.", "emotions"],
  ["it-vocab-emotions-16", "la serenità", "", "serenity; peace of mind", "noun", "C2", "Cercava serenità lontano dal rumore.", "He sought serenity away from the noise.", "emotions"],
  ["it-vocab-emotions-17", "il disagio", "", "unease; discomfort", "noun", "C2", "La notizia le ha causato un profondo disagio.", "The news caused her deep unease.", "emotions"],
  ["it-vocab-emotions-18", "il giubilo", "", "jubilation; rejoicing", "noun", "C2", "La notizia è stata accolta con giubilo.", "The news was received with jubilation.", "emotions"],
];
const vocab: Vocab[] = vocabRows.map(([id, word, roman, meaning, pos, level, example, exampleEn, category]) => ({
  id, word, ...(roman ? { roman } : {}), meaning, pos, level, example, exampleEn, category,
}));

// [id, text, roman, meaning, situation, level]
type PhraseRow = [string, string, string, string, string, string];
const phraseRows: PhraseRow[] = [
  ["it-phrase-01", "Ciao! Come stai?", "", "Hello, how are you?", "greeting", "A1"],
  ["it-phrase-02", "Sto bene, grazie.", "", "I am fine, thank you.", "greeting", "A1"],
  ["it-phrase-03", "Come ti chiami?", "", "What is your name?", "introductions", "A1"],
  ["it-phrase-04", "Mi chiamo Ana.", "", "My name is Ana.", "introductions", "A1"],
  ["it-phrase-05", "Di dove sei?", "", "Where are you from?", "introductions", "A1"],
  ["it-phrase-06", "Sono del Canada.", "", "I am from Canada.", "introductions", "A1"],
  ["it-phrase-07", "Parli inglese?", "", "Do you speak English?", "language", "A1"],
  ["it-phrase-08", "Parlo un po'.", "", "I speak a little.", "language", "A1"],
  ["it-phrase-09", "Non capisco.", "", "I do not understand.", "language", "A1"],
  ["it-phrase-10", "Puoi ripeterlo, per favore?", "", "Can you repeat that, please?", "language", "A2"],
  ["it-phrase-11", "Quanto costa questo?", "", "How much does this cost?", "shopping", "A1"],
  ["it-phrase-12", "È troppo caro.", "", "That is too expensive.", "shopping", "A2"],
  ["it-phrase-13", "Vorrei un caffè, per favore.", "", "I would like a coffee, please.", "cafe", "A1"],
  ["it-phrase-14", "Il conto, per favore.", "", "The bill, please.", "restaurant", "A1"],
  ["it-phrase-15", "Dov'è il bagno?", "", "Where is the bathroom?", "directions", "A1"],
  ["it-phrase-16", "Dov'è la stazione?", "", "Where is the train station?", "directions", "A1"],
  ["it-phrase-17", "Gira a sinistra all'angolo.", "", "Turn left at the corner.", "directions", "A2"],
  ["it-phrase-18", "Vai dritto.", "", "Go straight ahead.", "directions", "A2"],
  ["it-phrase-19", "Ho bisogno di aiuto.", "", "I need help.", "emergency", "A1"],
  ["it-phrase-20", "Chiama un medico, per favore.", "", "Call a doctor, please.", "emergency", "A2"],
  ["it-phrase-21", "Ho una prenotazione.", "", "I have a reservation.", "hotel", "A2"],
  ["it-phrase-22", "A che ora è la colazione?", "", "What time is breakfast?", "hotel", "A2"],
  ["it-phrase-23", "Un biglietto per il centro, per favore.", "", "A ticket to the city center, please.", "transport", "A2"],
  ["it-phrase-24", "Quando parte l'autobus?", "", "When does the bus leave?", "transport", "A2"],
  ["it-phrase-25", "Mi sono perso.", "", "I am lost.", "travel", "A2"],
  ["it-phrase-26", "Puoi mostrarmelo sulla mappa?", "", "Can you show me on the map?", "travel", "A2"],
  ["it-phrase-27", "Che ore sono?", "", "What time is it?", "time", "A1"],
  ["it-phrase-28", "A domani.", "", "See you tomorrow.", "farewell", "A1"],
  ["it-phrase-29", "Buon compleanno!", "", "Happy birthday!", "celebration", "A1"],
  ["it-phrase-30", "Congratulazioni!", "", "Congratulations!", "celebration", "A2"],
  ["it-phrase-31", "Mi dispiace essere in ritardo.", "", "I am sorry I am late.", "apology", "A2"],
  ["it-phrase-32", "Nessun problema.", "", "No problem at all.", "apology", "A1"],
  ["it-phrase-33", "Sono d'accordo con te.", "", "I agree with you.", "opinion", "B1"],
  ["it-phrase-34", "Secondo me, dipende.", "", "In my opinion, it depends.", "opinion", "B1"],
  ["it-phrase-35", "Possiamo incontrarci la prossima settimana?", "", "Could we meet next week?", "work", "B1"],
  ["it-phrase-36", "Ti manderò un'e-mail.", "", "I will send you an email.", "work", "B1"],
  ["it-phrase-37", "Studio da due anni.", "", "I have been learning for two years.", "language", "B1"],
  ["it-phrase-38", "La pratica rende perfetti.", "", "Practice makes progress.", "motivation", "B1"],
  ["it-phrase-39", "Piove a catinelle.", "", "It is raining cats and dogs.", "weather", "B2"],
  ["it-phrase-40", "Meglio tardi che mai.", "", "Better late than never.", "wisdom", "B2"],
  ["it-phrase-41", "Le azioni parlano più delle parole.", "", "Actions speak louder than words.", "wisdom", "C1"],
  ["it-phrase-42", "La conoscenza è potere.", "", "Knowledge is power.", "wisdom", "C1"],
  ["it-phrase-43", "In fin dei conti, i fatti parlano da soli.", "", "At the end of the day, the facts speak for themselves.", "wisdom", "C2"],
  ["it-phrase-44", "Non farne un dramma; conviene mantenere il senso delle proporzioni.", "", "Do not make a drama of it; it is best to keep a sense of proportion.", "opinion", "C2"],
];
const phrases: Phrase[] = phraseRows.map(([id, text, roman, meaning, situation, level]) => ({
  id, text, ...(roman ? { roman } : {}), meaning, situation, level,
}));

export const it: LanguagePack = {
  code: "it",
  name: "Italian",
  nativeName: "Italiano",
  flagLabel: "Italy",
  family: "Romance (Indo-European)",
  speakers: "About 85 million speakers worldwide",
  script: "Latin alphabet",
  greeting: "Ciao! Come stai?",
  vocab,
  phrases,
  grammar: [
 {
  "id": "it-grammar-01",
  "title": "Essere e avere",
  "level": "A1",
  "rule": "Essere (sono) and avere (ho) are the core auxiliaries; age uses avere.",
  "why": "They build compound tenses and idioms like ho fame.",
  "examples": [
   {
    "text": "Sono insegnante.",
    "meaning": "I am a teacher."
   },
   {
    "text": "Ho trent'anni.",
    "meaning": "I am thirty years old."
   },
   {
    "text": "Abbiamo un cane.",
    "meaning": "We have a dog."
   }
  ],
  "mistakes": [
   "Saying 'sono trent'anni'.",
   "Confusing sei and hai in fast speech."
  ],
  "culture": "A warm 'buongiorno' entering shops is expected courtesy.",
  "practice": [
   {
    "prompt": "Io ___ studente.",
    "answer": "sono",
    "choices": [
     "sono",
     "ho",
     "vado di"
    ]
   },
   {
    "prompt": "Lei ___ fame.",
    "answer": "ha",
    "choices": [
     "ha",
     "è",
     "va di"
    ]
   },
   {
    "prompt": "Noi ___ pronti.",
    "answer": "siamo",
    "choices": [
     "siamo",
     "abbiamo di",
     "andiamo di"
    ]
   }
  ]
 },
 {
  "id": "it-grammar-02",
  "title": "Gender and articles",
  "level": "A1",
  "rule": "Nouns are masculine or feminine: il/lo/la, un/uno/una.",
  "why": "Article choice depends on the following sound.",
  "examples": [
   {
    "text": "il libro nuovo",
    "meaning": "the new book"
   },
   {
    "text": "la casa bianca",
    "meaning": "the white house"
   },
   {
    "text": "lo studente bravo",
    "meaning": "the good student"
   }
  ],
  "mistakes": [
   "Using il before s+consonant words.",
   "Forgetting plural gli/le."
  ],
  "culture": "Regional dialects still color everyday Italian speech.",
  "practice": [
   {
    "prompt": "___ tavolo",
    "answer": "il",
    "choices": [
     "il",
     "la",
     "gli di"
    ]
   },
   {
    "prompt": "___ casa",
    "answer": "la",
    "choices": [
     "la",
     "il",
     "i di"
    ]
   },
   {
    "prompt": "___ studente",
    "answer": "lo",
    "choices": [
     "lo",
     "il",
     "la di"
    ]
   }
  ]
 },
 {
  "id": "it-grammar-03",
  "title": "Present tense regular verbs",
  "level": "A1",
  "rule": "-are/-ere/-ire endings: parlo, leggo, dormo; subject pronouns often drop.",
  "why": "Verb endings carry the subject, so io is optional emphasis.",
  "examples": [
   {
    "text": "Parlo italiano ogni giorno.",
    "meaning": "I speak Italian every day."
   },
   {
    "text": "Lei mangia a mezzogiorno.",
    "meaning": "She eats at noon."
   },
   {
    "text": "Viviamo a Roma.",
    "meaning": "We live in Rome."
   }
  ],
  "mistakes": [
   "Keeping infinitive after io.",
   "Adding io in every sentence unnaturally."
  ],
  "culture": "Lunch can still be the main family meal on Sundays.",
  "practice": [
   {
    "prompt": "Io ___ caffè.",
    "answer": "bevo",
    "choices": [
     "bevo",
     "bevi",
     "bevono"
    ]
   },
   {
    "prompt": "Loro ___ in ufficio.",
    "answer": "lavorano",
    "choices": [
     "lavorano",
     "lavoro",
     "lavora"
    ]
   },
   {
    "prompt": "Tu ___ molto bene.",
    "answer": "leggi",
    "choices": [
     "leggi",
     "leggo",
     "leggono"
    ]
   }
  ]
 },
 {
  "id": "it-grammar-04",
  "title": "Piacere constructions",
  "level": "A2",
  "rule": "Mi piace il caffè, mi piacciono i libri: the liked thing controls the verb.",
  "why": "Like gustar in Spanish, piacere flips English logic.",
  "examples": [
   {
    "text": "Mi piace la musica.",
    "meaning": "I like music."
   },
   {
    "text": "Ci piacciono le spiagge.",
    "meaning": "We like beaches."
   },
   {
    "text": "Ti piace viaggiare?",
    "meaning": "Do you like traveling?"
   }
  ],
  "mistakes": [
   "Saying 'io piaccio il caffè'.",
   "Using piace with plurals."
  ],
  "culture": "Complimenting the cook with 'che buono!' delights hosts.",
  "practice": [
   {
    "prompt": "Mi ___ i cani.",
    "answer": "piacciono",
    "choices": [
     "piacciono",
     "piace",
     "piaccio"
    ]
   },
   {
    "prompt": "A lei ___ leggere.",
    "answer": "piace",
    "choices": [
     "piace",
     "piacciono",
     "piaci"
    ]
   },
   {
    "prompt": "Ti ___ i fiori?",
    "answer": "piacciono",
    "choices": [
     "piacciono",
     "piace",
     "piaccio"
    ]
   }
  ]
 },
 {
  "id": "it-grammar-05",
  "title": "Passato prossimo",
  "level": "A2",
  "rule": "Avere/essere + participle: ho mangiato, sono andato.",
  "why": "It is the spoken past for completed events.",
  "examples": [
   {
    "text": "Ho visitato Firenze.",
    "meaning": "I visited Florence."
   },
   {
    "text": "Lei è arrivata ieri.",
    "meaning": "She arrived yesterday."
   },
   {
    "text": "Abbiamo dormito bene.",
    "meaning": "We slept well."
   }
  ],
  "mistakes": [
   "Using avere with andare.",
   "Forgetting agreement with essere."
  ],
  "culture": "Holiday tales after Ferragosto fill late August.",
  "practice": [
   {
    "prompt": "Ho ___ la pizza.",
    "answer": "mangiato",
    "choices": [
     "mangiato",
     "mangiare",
     "mangio"
    ]
   },
   {
    "prompt": "Lei è ___ ieri.",
    "answer": "arrivata",
    "choices": [
     "arrivata",
     "arrivare",
     "arriva ieri"
    ]
   },
   {
    "prompt": "Abbiamo ___ il film.",
    "answer": "visto",
    "choices": [
     "visto",
     "vedere",
     "vediamo ieri"
    ]
   }
  ]
 },
 {
  "id": "it-grammar-06",
  "title": "Imperfetto",
  "level": "A2",
  "rule": "Imperfetto sets scenes and habits: quando ero bambino.",
  "why": "It pairs with passato prossimo in storytelling.",
  "examples": [
   {
    "text": "Pioveva quando sono uscito.",
    "meaning": "It was raining when I went out."
   },
   {
    "text": "Ogni estate andavamo al mare.",
    "meaning": "Every summer we went to the sea."
   },
   {
    "text": "Lei leggeva tranquilla.",
    "meaning": "She was reading quietly."
   }
  ],
  "mistakes": [
   "Using passato prossimo for childhood habits.",
   "Confusing era and è stato."
  ],
  "culture": "Grandparents' stories keep imperfetto alive at table.",
  "practice": [
   {
    "prompt": "Quando ___ bambino, giocavo fuori.",
    "answer": "ero",
    "choices": [
     "ero",
     "sono stato una volta",
     "sono ieri"
    ]
   },
   {
    "prompt": "___ quando siamo usciti.",
    "answer": "Pioveva",
    "choices": [
     "Pioveva",
     "Ha piovuto una volta di",
     "Piove ieri"
    ]
   },
   {
    "prompt": "Ogni giorno lei ___ a piedi.",
    "answer": "camminava",
    "choices": [
     "camminava",
     "ha camminato una volta",
     "camminerà ieri"
    ]
   }
  ]
 },
 {
  "id": "it-grammar-07",
  "title": "Reflexive verbs",
  "level": "A2",
  "rule": "Alzarsi, svegliarsi: mi alzo, si sveglia.",
  "why": "Routines are largely reflexive.",
  "examples": [
   {
    "text": "Mi alzo alle sei.",
    "meaning": "I get up at six."
   },
   {
    "text": "Si fa la doccia la sera.",
    "meaning": "He showers in the evening."
   },
   {
    "text": "Ci corichiamo tardi.",
    "meaning": "We go to bed late."
   }
  ],
  "mistakes": [
   "Dropping reflexive pronouns.",
   "Wrong pronoun for noi/voi."
  ],
  "culture": "Espresso standing at the bar is a morning ritual.",
  "practice": [
   {
    "prompt": "Io ___ alle sette.",
    "answer": "mi sveglio",
    "choices": [
     "mi sveglio",
     "si sveglia",
     "sveglio mi"
    ]
   },
   {
    "prompt": "Lei ___ i capelli.",
    "answer": "si lava",
    "choices": [
     "si lava",
     "mi lava",
     "lavarsi"
    ]
   },
   {
    "prompt": "Noi ___ presto.",
    "answer": "ci corichiamo",
    "choices": [
     "ci corichiamo",
     "si corichiamo",
     "corichiamo ci"
    ]
   }
  ]
 },
 {
  "id": "it-grammar-08",
  "title": "Prepositions a, in, da",
  "level": "A2",
  "rule": "A for cities, in for countries/rooms, da for origin and people's places.",
  "why": "Small prepositions carry geography and social meaning.",
  "examples": [
   {
    "text": "Vado a Roma.",
    "meaning": "I go to Rome."
   },
   {
    "text": "Vivo in Italia.",
    "meaning": "I live in Italy."
   },
   {
    "text": "Vengo da Maria.",
    "meaning": "I come from Maria's place."
   }
  ],
  "mistakes": [
   "Using in for cities.",
   "Confusing da and di."
  ],
  "culture": " 'Vado da mia nonna' implies home, food and affection.",
  "practice": [
   {
    "prompt": "Vado ___ Milano.",
    "answer": "a",
    "choices": [
     "a",
     "in di",
     "da di"
    ]
   },
   {
    "prompt": "Abito ___ Francia.",
    "answer": "in",
    "choices": [
     "in",
     "a di",
     "da di"
    ]
   },
   {
    "prompt": "Torno ___ Luca.",
    "answer": "da",
    "choices": [
     "da",
     "a di",
     "in di"
    ]
   }
  ]
 },
 {
  "id": "it-grammar-09",
  "title": "Congiuntivo basics",
  "level": "B1",
  "rule": "After penso che, voglio che: penso che sia vero.",
  "why": "It marks opinion and desire rather than fact.",
  "examples": [
   {
    "text": "Penso che sia importante.",
    "meaning": "I think it is important."
   },
   {
    "text": "Voglio che tu venga.",
    "meaning": "I want you to come."
   },
   {
    "text": "Benché piova, usciamo.",
    "meaning": "Although it rains, we go out."
   }
  ],
  "mistakes": [
   "Using indicative after penso che in careful speech.",
   "Overusing congiuntivo after è vero che."
  ],
  "culture": " 'Magari!' expresses wistful hope in one word.",
  "practice": [
   {
    "prompt": "Penso che ___ vero.",
    "answer": "sia",
    "choices": [
     "sia",
     "è",
     "sarà sicuro"
    ]
   },
   {
    "prompt": "Voglio che tu ___ domani.",
    "answer": "venga",
    "choices": [
     "venga",
     "vieni",
     "verrai sicuro"
    ]
   },
   {
    "prompt": "Benché ___ freddo, esce.",
    "answer": "faccia",
    "choices": [
     "faccia",
     "fa",
     "farà sicuro"
    ]
   }
  ]
 },
 {
  "id": "it-grammar-10",
  "title": "Pronouns ci and ne",
  "level": "B1",
  "rule": "Ci replaces place phrases, ne replaces di-phrases and quantities.",
  "why": "They are essential for natural concise speech.",
  "examples": [
   {
    "text": "Ci vado domani.",
    "meaning": "I go there tomorrow."
   },
   {
    "text": "Ne voglio due.",
    "meaning": "I want two of them."
   },
   {
    "text": "Ci penso spesso.",
    "meaning": "I think about it often."
   }
  ],
  "mistakes": [
   "Repeating full nouns.",
   "Confusing ci and ne."
  ],
  "culture": " 'Ci vediamo!' is the friendly see-you.",
  "practice": [
   {
    "prompt": "A Roma? ___ vado domani.",
    "answer": "Ci",
    "choices": [
     "Ci",
     "Ne",
     "Lo di"
    ]
   },
   {
    "prompt": "Mele? ___ voglio tre.",
    "answer": "Ne",
    "choices": [
     "Ne",
     "Ci",
     "Le di"
    ]
   },
   {
    "prompt": "Penso al lavoro; ___ penso.",
    "answer": "ci",
    "choices": [
     "ci",
     "ne",
     "gli di"
    ]
   }
  ]
 },
 {
  "id": "it-grammar-11",
  "title": "Condizionale di cortesia",
  "level": "B2",
  "rule": "Vorrei and potresti soften requests.",
  "why": "Politeness rides on conditional mood.",
  "examples": [
   {
    "text": "Vorrei un caffè.",
    "meaning": "I would like a coffee."
   },
   {
    "text": "Potresti ripeterlo?",
    "meaning": "Could you repeat it?"
   },
   {
    "text": "Con più tempo, viaggerei.",
    "meaning": "With more time, I would travel."
   }
  ],
  "mistakes": [
   "Using voglio in shops, sounding demanding.",
   "Confusing conditional and future."
  ],
  "culture": "At the bar, 'vorrei' plus a smile works wonders.",
  "practice": [
   {
    "prompt": "___ un tè, per favore.",
    "answer": "Vorrei",
    "choices": [
     "Vorrei",
     "Voglio ieri",
     "Vorrei ieri di"
    ]
   },
   {
    "prompt": "___ aiutarmi?",
    "answer": "Potresti",
    "choices": [
     "Potresti",
     "Puoi ieri",
     "Potrai ieri"
    ]
   },
   {
    "prompt": "Se avessi tempo, ___ .",
    "answer": "viaggerei",
    "choices": [
     "viaggerei",
     "viaggio ieri",
     "viaggiavo ieri"
    ]
   }
  ]
 },
 {
  "id": "it-grammar-12",
  "title": "Periodo ipotetico",
  "level": "C1",
  "rule": "Se + congiuntivo imperfetto pairs with condizionale: se avessi tempo, verrei.",
  "why": "Hypotheses need matched moods.",
  "examples": [
   {
    "text": "Se fossi ricco, aiuterei la mia famiglia.",
    "meaning": "If I were rich, I would help my family."
   },
   {
    "text": "Se studi, imparerai.",
    "meaning": "If you study, you will learn."
   },
   {
    "text": "Se avesse chiamato, sarei venuto.",
    "meaning": "If she had called, I would have come."
   }
  ],
  "mistakes": [
   "Putting conditional after se.",
   "Mixing past hypothesis with present result."
  ],
  "culture": "Proverbs play with 'se' endlessly in Italian humor.",
  "practice": [
   {
    "prompt": "Se ___ tempo, verrei.",
    "answer": "avessi",
    "choices": [
     "avessi",
     "avrei",
     "ho ieri"
    ]
   },
   {
    "prompt": "Se studi, ___ .",
    "answer": "imparerai",
    "choices": [
     "imparerai",
     "impareresti di",
     "imparavi ieri"
    ]
   },
   {
    "prompt": "Se avesse chiamato, ___ venuto.",
    "answer": "sarei",
    "choices": [
     "sarei",
     "ero di",
     "sono ieri"
    ]
   }
  ]
 }
],
  dialogues: [
 {
  "id": "it-dialogue-01",
  "title": "At the Cafe",
  "scenario": "Ordering drinks",
  "level": "A1",
  "lines": [
   {
    "speaker": "Giulia",
    "text": "Ciao! Cosa desideri?",
    "meaning": "Hello! What would you like?"
   },
   {
    "speaker": "Matteo",
    "text": "Un caffè con latte, per favore.",
    "meaning": "A coffee with milk, please."
   },
   {
    "speaker": "Giulia",
    "text": "Altro?",
    "meaning": "Anything else?"
   },
   {
    "speaker": "Matteo",
    "text": "Anche una fetta di torta, per favore.",
    "meaning": "A piece of cake too, please."
   },
   {
    "speaker": "Giulia",
    "text": "Ecco a te. Buon appetito!",
    "meaning": "Here you are. Enjoy!"
   },
   {
    "speaker": "Matteo",
    "text": "Grazie mille.",
    "meaning": "Thank you very much."
   }
  ]
 },
 {
  "id": "it-dialogue-02",
  "title": "Asking Directions",
  "scenario": "Finding the station",
  "level": "A1",
  "lines": [
   {
    "speaker": "Giulia",
    "text": "Scusi, dov'è la stazione?",
    "meaning": "Excuse me, where is the station?"
   },
   {
    "speaker": "Matteo",
    "text": "Vada dritto, poi giri a sinistra.",
    "meaning": "Go straight, then turn left."
   },
   {
    "speaker": "Giulia",
    "text": "È lontano da qui?",
    "meaning": "Is it far from here?"
   },
   {
    "speaker": "Matteo",
    "text": "No, circa cinque minuti a piedi.",
    "meaning": "No, about five minutes on foot."
   },
   {
    "speaker": "Giulia",
    "text": "Grazie per l'aiuto.",
    "meaning": "Thank you for your help."
   },
   {
    "speaker": "Matteo",
    "text": "Prego. Buon viaggio!",
    "meaning": "You are welcome. Good trip!"
   }
  ]
 },
 {
  "id": "it-dialogue-03",
  "title": "At the Hotel",
  "scenario": "Checking in",
  "level": "A2",
  "lines": [
   {
    "speaker": "Giulia",
    "text": "Buonasera, ho una prenotazione.",
    "meaning": "Good evening, I have a reservation."
   },
   {
    "speaker": "Matteo",
    "text": "Il suo nome, per favore?",
    "meaning": "Your name, please?"
   },
   {
    "speaker": "Giulia",
    "text": "Ana Garcia, per due notti.",
    "meaning": "Ana Garcia, for two nights."
   },
   {
    "speaker": "Matteo",
    "text": "Ecco la chiave, camera dodici.",
    "meaning": "Here is your key, room twelve."
   },
   {
    "speaker": "Giulia",
    "text": "A che ora è la colazione?",
    "meaning": "What time is breakfast?"
   },
   {
    "speaker": "Matteo",
    "text": "Dalle sette alle dieci. Buonanotte!",
    "meaning": "From seven to ten. Sleep well!"
   }
  ]
 },
 {
  "id": "it-dialogue-04",
  "title": "At the Market",
  "scenario": "Buying fruit",
  "level": "A2",
  "lines": [
   {
    "speaker": "Giulia",
    "text": "Quanto costano le mele?",
    "meaning": "How much are the apples?"
   },
   {
    "speaker": "Matteo",
    "text": "Due euro al chilo.",
    "meaning": "Two euros per kilo."
   },
   {
    "speaker": "Giulia",
    "text": "Prendo un chilo, per favore.",
    "meaning": "I will take one kilo, please."
   },
   {
    "speaker": "Matteo",
    "text": "Altro oggi?",
    "meaning": "Anything else today?"
   },
   {
    "speaker": "Giulia",
    "text": "È tutto, grazie.",
    "meaning": "That is all, thank you."
   },
   {
    "speaker": "Matteo",
    "text": "Ecco il resto.",
    "meaning": "Here is your change."
   }
  ]
 },
 {
  "id": "it-dialogue-05",
  "title": "Making Plans",
  "scenario": "Weekend plans",
  "level": "A2",
  "lines": [
   {
    "speaker": "Giulia",
    "text": "Cosa fai questo fine settimana?",
    "meaning": "What are you doing this weekend?"
   },
   {
    "speaker": "Matteo",
    "text": "Visito mia sorella.",
    "meaning": "I am visiting my sister."
   },
   {
    "speaker": "Giulia",
    "text": "Vuoi cenare domenica?",
    "meaning": "Would you like to have dinner on Sunday?"
   },
   {
    "speaker": "Matteo",
    "text": "Sì, sembra meraviglioso.",
    "meaning": "Yes, that sounds wonderful."
   },
   {
    "speaker": "Giulia",
    "text": "Ci vediamo alle sette?",
    "meaning": "Shall we meet at seven?"
   },
   {
    "speaker": "Matteo",
    "text": "Perfetto, a dopo.",
    "meaning": "Perfect, see you then."
   }
  ]
 },
 {
  "id": "it-dialogue-06",
  "title": "At the Doctor",
  "scenario": "Feeling ill",
  "level": "B1",
  "lines": [
   {
    "speaker": "Giulia",
    "text": "Qual è il problema?",
    "meaning": "What seems to be the problem?"
   },
   {
    "speaker": "Matteo",
    "text": "Ho mal di testa da ieri.",
    "meaning": "I have had a headache since yesterday."
   },
   {
    "speaker": "Giulia",
    "text": "Ha la febbre?",
    "meaning": "Do you have a fever?"
   },
   {
    "speaker": "Matteo",
    "text": "Un po', e mi sento stanca.",
    "meaning": "A little, and I feel tired."
   },
   {
    "speaker": "Giulia",
    "text": "Si riposi e beva molta acqua.",
    "meaning": "Rest and drink plenty of water."
   },
   {
    "speaker": "Matteo",
    "text": "Grazie, dottore.",
    "meaning": "Thank you, doctor."
   }
  ]
 },
 {
  "id": "it-dialogue-07",
  "title": "Job Interview",
  "scenario": "Talking about experience",
  "level": "B1",
  "lines": [
   {
    "speaker": "Giulia",
    "text": "Mi parli della sua esperienza.",
    "meaning": "Tell me about your experience."
   },
   {
    "speaker": "Matteo",
    "text": "Lavoro nelle vendite da tre anni.",
    "meaning": "I have worked in sales for three years."
   },
   {
    "speaker": "Giulia",
    "text": "Perché vuole questo lavoro?",
    "meaning": "Why do you want this job?"
   },
   {
    "speaker": "Matteo",
    "text": "Mi piace aiutare i clienti a risolvere problemi.",
    "meaning": "I enjoy helping customers solve problems."
   },
   {
    "speaker": "Giulia",
    "text": "Quando potrebbe iniziare?",
    "meaning": "When could you start?"
   },
   {
    "speaker": "Matteo",
    "text": "Potrei iniziare lunedì prossimo.",
    "meaning": "I could start next Monday."
   }
  ]
 },
 {
  "id": "it-dialogue-08",
  "title": "Renting an Apartment",
  "scenario": "Viewing a flat",
  "level": "B2",
  "lines": [
   {
    "speaker": "Giulia",
    "text": "L'appartamento ha due camere da letto.",
    "meaning": "The apartment has two bedrooms."
   },
   {
    "speaker": "Matteo",
    "text": "La cucina è inclusa?",
    "meaning": "Is the kitchen included?"
   },
   {
    "speaker": "Giulia",
    "text": "Sì, e c'è un piccolo balcone.",
    "meaning": "Yes, and there is a small balcony."
   },
   {
    "speaker": "Matteo",
    "text": "Quanto è l'affitto mensile?",
    "meaning": "How much is the monthly rent?"
   },
   {
    "speaker": "Giulia",
    "text": "Ottocento, spese incluse.",
    "meaning": "Eight hundred, utilities included."
   },
   {
    "speaker": "Matteo",
    "text": "Quando posso trasferirmi?",
    "meaning": "When can I move in?"
   }
  ]
 }
],
  stories: [
 {
  "id": "it-story-01",
  "title": "The Lost Key",
  "level": "A1",
  "paragraphs": [
   {
    "text": "Maria torna a casa dopo la scuola.",
    "meaning": "Maria walks home after school."
   },
   {
    "text": "Cerca nella borsa, ma la sua chiave non c'è.",
    "meaning": "She looks in her bag, but her key is not there."
   },
   {
    "text": "La sua vicina apre la porta con un sorriso.",
    "meaning": "Her neighbor opens the door with a smile."
   },
   {
    "text": "Maria dice grazie e beve tè caldo.",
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
  "id": "it-story-02",
  "title": "A Trip to the Sea",
  "level": "A2",
  "paragraphs": [
   {
    "text": "L'estate scorsa, Tomas ha viaggiato al mare con la sua famiglia.",
    "meaning": "Last summer, Tomas traveled to the sea with his family."
   },
   {
    "text": "Nuotavano ogni mattina e mangiavano pesce fresco.",
    "meaning": "They swam every morning and ate fresh fish."
   },
   {
    "text": "Una sera è arrivata improvvisamente una tempesta.",
    "meaning": "One evening, a storm arrived suddenly."
   },
   {
    "text": "Hanno guardato la pioggia da un piccolo caffè e hanno riso.",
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
  "id": "it-story-03",
  "title": "The Old Library",
  "level": "B1",
  "paragraphs": [
   {
    "text": "Nel centro della città c'era una vecchia biblioteca.",
    "meaning": "In the center of the city stood an old library."
   },
   {
    "text": "Ogni sabato, Elena leggeva storie ai bambini lì.",
    "meaning": "Every Saturday, Elena read stories to children there."
   },
   {
    "text": "Un giorno ha trovato una lettera in un libro dimenticato.",
    "meaning": "One day she found a letter inside a forgotten book."
   },
   {
    "text": "La lettera ringraziava i lettori che mantengono vive le storie.",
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
  "id": "it-story-04",
  "title": "The Mountain Guide",
  "level": "B2",
  "paragraphs": [
   {
    "text": "Per vent'anni, Yusuf ha guidato viaggiatori attraverso le montagne.",
    "meaning": "For twenty years, Yusuf guided travelers across the mountains."
   },
   {
    "text": "Conosceva ogni sentiero, fiume e rifugio a memoria.",
    "meaning": "He knew every path, river, and shelter by heart."
   },
   {
    "text": "Quando la nebbia ha coperto il sentiero, si è fidato della memoria.",
    "meaning": "When fog covered the trail, he trusted his memory."
   },
   {
    "text": "La sua voce calma ha riportato tutti a casa sani e salvi.",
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
  "verb": "parlare",
  "meaning": "to speak",
  "tense": "present",
  "forms": [
   {
    "person": "io",
    "form": "parlo"
   },
   {
    "person": "tu",
    "form": "parli"
   },
   {
    "person": "lui/lei",
    "form": "parla"
   },
   {
    "person": "noi",
    "form": "parliamo"
   },
   {
    "person": "voi",
    "form": "parlate"
   },
   {
    "person": "loro",
    "form": "parlano"
   }
  ]
 },
 {
  "verb": "mangiare",
  "meaning": "to eat",
  "tense": "present",
  "forms": [
   {
    "person": "io",
    "form": "mangio"
   },
   {
    "person": "tu",
    "form": "mangi"
   },
   {
    "person": "lui/lei",
    "form": "mangia"
   },
   {
    "person": "noi",
    "form": "mangiamo"
   },
   {
    "person": "voi",
    "form": "mangiate"
   },
   {
    "person": "loro",
    "form": "mangiano"
   }
  ]
 },
 {
  "verb": "essere",
  "meaning": "to be",
  "tense": "present",
  "forms": [
   {
    "person": "io",
    "form": "sono"
   },
   {
    "person": "tu",
    "form": "sei"
   },
   {
    "person": "lui/lei",
    "form": "è"
   },
   {
    "person": "noi",
    "form": "siamo"
   },
   {
    "person": "voi",
    "form": "siete"
   },
   {
    "person": "loro",
    "form": "sono"
   }
  ]
 },
 {
  "verb": "avere",
  "meaning": "to have",
  "tense": "present",
  "forms": [
   {
    "person": "io",
    "form": "ho"
   },
   {
    "person": "tu",
    "form": "hai"
   },
   {
    "person": "lui/lei",
    "form": "ha"
   },
   {
    "person": "noi",
    "form": "abbiamo"
   },
   {
    "person": "voi",
    "form": "avete"
   },
   {
    "person": "loro",
    "form": "hanno"
   }
  ]
 },
 {
  "verb": "andare",
  "meaning": "to go",
  "tense": "present",
  "forms": [
   {
    "person": "io",
    "form": "vado"
   },
   {
    "person": "tu",
    "form": "vai"
   },
   {
    "person": "lui/lei",
    "form": "va"
   },
   {
    "person": "noi",
    "form": "andiamo"
   },
   {
    "person": "voi",
    "form": "andate"
   },
   {
    "person": "loro",
    "form": "vanno"
   }
  ]
 },
 {
  "verb": "fare",
  "meaning": "to do/make",
  "tense": "present",
  "forms": [
   {
    "person": "io",
    "form": "faccio"
   },
   {
    "person": "tu",
    "form": "fai"
   },
   {
    "person": "lui/lei",
    "form": "fa"
   },
   {
    "person": "noi",
    "form": "facciamo"
   },
   {
    "person": "voi",
    "form": "fate"
   },
   {
    "person": "loro",
    "form": "fanno"
   }
  ]
 },
 {
  "verb": "potere",
  "meaning": "to be able",
  "tense": "present",
  "forms": [
   {
    "person": "io",
    "form": "posso"
   },
   {
    "person": "tu",
    "form": "puoi"
   },
   {
    "person": "lui/lei",
    "form": "può"
   },
   {
    "person": "noi",
    "form": "possiamo"
   },
   {
    "person": "voi",
    "form": "potete"
   },
   {
    "person": "loro",
    "form": "possono"
   }
  ]
 },
 {
  "verb": "parlare",
  "meaning": "to speak",
  "tense": "passato prossimo",
  "forms": [
   {
    "person": "io",
    "form": "ho parlato"
   },
   {
    "person": "tu",
    "form": "hai parlato"
   },
   {
    "person": "lui/lei",
    "form": "ha parlato"
   },
   {
    "person": "noi",
    "form": "abbiamo parlato"
   },
   {
    "person": "voi",
    "form": "avete parlato"
   },
   {
    "person": "loro",
    "form": "hanno parlato"
   }
  ]
 },
 {
  "verb": "volere",
  "meaning": "to want",
  "tense": "present",
  "forms": [
   {
    "person": "io",
    "form": "voglio"
   },
   {
    "person": "tu",
    "form": "vuoi"
   },
   {
    "person": "lui/lei",
    "form": "vuole"
   },
   {
    "person": "noi",
    "form": "vogliamo"
   },
   {
    "person": "voi",
    "form": "volete"
   },
   {
    "person": "loro",
    "form": "vogliono"
   }
  ]
 }
],
  scriptItems: [
 {
  "char": "a",
  "roman": "a",
  "sound": "a as in father",
  "example": "casa (house)"
 },
 {
  "char": "e",
  "roman": "e",
  "sound": "e as in met",
  "example": "bene (well)"
 },
 {
  "char": "i",
  "roman": "i",
  "sound": "ee as in see",
  "example": "vino (wine)"
 },
 {
  "char": "o",
  "roman": "o",
  "sound": "o as in go",
  "example": "sole (sun)"
 },
 {
  "char": "u",
  "roman": "u",
  "sound": "oo as in flute",
  "example": "luna (moon)"
 },
 {
  "char": "gli",
  "roman": "lyi",
  "sound": "lyi as in million",
  "example": "famiglia (family)"
 },
 {
  "char": "gn",
  "roman": "ny",
  "sound": "ny as in canyon",
  "example": "bagno (bathroom)"
 },
 {
  "char": "sc",
  "roman": "sh/sk",
  "sound": "sh before e/i, sk otherwise",
  "example": "pesce (fish)"
 },
 {
  "char": "ch",
  "roman": "k",
  "sound": "k before e/i",
  "example": "che (what)"
 },
 {
  "char": "gh",
  "roman": "g",
  "sound": "g before e/i",
  "example": "ghetto (district)"
 },
 {
  "char": "z",
  "roman": "ts/dz",
  "sound": "ts or dz",
  "example": "pizza (pizza)"
 },
 {
  "char": "c",
  "roman": "ch/k",
  "sound": "ch before e/i, k otherwise",
  "example": "ciao (hello)"
 }
],
  culture: [
 {
  "title": "La passeggiata",
  "body": "Evening strolls through town centers mix exercise, fashion and gossip."
 },
 {
  "title": "Food rules",
  "body": "Cappuccino belongs to the morning; ordering one after dinner marks a visitor."
 },
 {
  "title": "Gestures",
  "body": "Hand gestures punctuate speech, from pinched fingers to open palms."
 },
 {
  "title": "Family first",
  "body": "Sunday lunch with extended family remains a cornerstone of life."
 },
 {
  "title": "Regional diversity",
  "body": "Twenty regions guard distinct cuisines, dialects and festivals."
 },
 {
  "title": "Art everywhere",
  "body": "Museums, churches and piazzas turn daily walks into art history."
 }
],
};
export default it;
