// Verbalyx French (fr) content pack. Compact tuple rows are mapped to typed objects below.
import type { LanguagePack, Vocab, Phrase } from './types';

// [id, word, roman, meaning, pos, level, example, exampleEn, category]
type VocabRow = [string, string, string, string, string, string, string, string, string];
const vocabRows: VocabRow[] = [
  ["fr-vocab-greetings-01", "bonjour", "", "hello", "interjection", "A1", "Je dis « bonjour ».", "I say \"hello\".", "greetings"],
  ["fr-vocab-greetings-02", "au revoir", "", "goodbye", "interjection", "A1", "Je dis « au revoir ».", "I say \"goodbye\".", "greetings"],
  ["fr-vocab-greetings-03", "s'il vous plaît", "", "please", "interjection", "A1", "Je dis « s'il vous plaît ».", "I say \"please\".", "greetings"],
  ["fr-vocab-greetings-04", "merci", "", "thank you", "interjection", "A1", "Je dis « merci ».", "I say \"thank you\".", "greetings"],
  ["fr-vocab-greetings-05", "oui", "", "yes", "interjection", "A2", "Je dis « oui ».", "I say \"yes\".", "greetings"],
  ["fr-vocab-greetings-06", "non", "", "no", "interjection", "A2", "Je dis « non ».", "I say \"no\".", "greetings"],
  ["fr-vocab-greetings-07", "désolé", "", "sorry", "interjection", "A2", "Je dis « désolé ».", "I say \"sorry\".", "greetings"],
  ["fr-vocab-greetings-08", "excusez-moi", "", "excuse me", "interjection", "B1", "Je dis « excusez-moi ».", "I say \"excuse me\".", "greetings"],
  ["fr-vocab-greetings-09", "bonjour", "", "good morning", "interjection", "B1", "Je dis « bonjour ».", "I say \"good morning\".", "greetings"],
  ["fr-vocab-greetings-10", "bonne nuit", "", "good night", "interjection", "B2", "Je dis « bonne nuit ».", "I say \"good night\".", "greetings"],
  ["fr-vocab-greetings-11", "bienvenue", "", "welcome", "interjection", "B2", "Je dis « bienvenue ».", "I say \"welcome\".", "greetings"],
  ["fr-vocab-greetings-12", "à plus tard", "", "see you later", "interjection", "C1", "Je dis « à plus tard ».", "I say \"see you later\".", "greetings"],
  ["fr-vocab-food-01", "l'eau", "", "water", "noun", "A1", "Je veux l'eau.", "I want the water.", "food"],
  ["fr-vocab-food-02", "le pain", "", "bread", "noun", "A1", "Je veux le pain.", "I want the bread.", "food"],
  ["fr-vocab-food-03", "le riz", "", "rice", "noun", "A1", "Je veux le riz.", "I want the rice.", "food"],
  ["fr-vocab-food-04", "le café", "", "coffee", "noun", "A1", "Je veux le café.", "I want the coffee.", "food"],
  ["fr-vocab-food-05", "le thé", "", "tea", "noun", "A1", "Je veux le thé.", "I want the tea.", "food"],
  ["fr-vocab-food-06", "le lait", "", "milk", "noun", "A1", "Je veux le lait.", "I want the milk.", "food"],
  ["fr-vocab-food-07", "le fromage", "", "cheese", "noun", "A1", "Je veux le fromage.", "I want the cheese.", "food"],
  ["fr-vocab-food-08", "l'œuf", "", "egg", "noun", "A1", "Je veux l'œuf.", "I want the egg.", "food"],
  ["fr-vocab-food-09", "la pomme", "", "apple", "noun", "A1", "Je veux la pomme.", "I want the apple.", "food"],
  ["fr-vocab-food-10", "la banane", "", "banana", "noun", "A1", "Je veux la banane.", "I want the banana.", "food"],
  ["fr-vocab-food-11", "l'orange", "", "orange", "noun", "A2", "Je veux l'orange.", "I want the orange.", "food"],
  ["fr-vocab-food-12", "le poulet", "", "chicken", "noun", "A2", "Je veux le poulet.", "I want the chicken.", "food"],
  ["fr-vocab-food-13", "le poisson", "", "fish", "noun", "A2", "Je veux le poisson.", "I want the fish.", "food"],
  ["fr-vocab-food-14", "la viande", "", "meat", "noun", "A2", "Je veux la viande.", "I want the meat.", "food"],
  ["fr-vocab-food-15", "la soupe", "", "soup", "noun", "A2", "Je veux la soupe.", "I want the soup.", "food"],
  ["fr-vocab-food-16", "la salade", "", "salad", "noun", "A2", "Je veux la salade.", "I want the salad.", "food"],
  ["fr-vocab-food-17", "le gâteau", "", "cake", "noun", "A2", "Je veux le gâteau.", "I want the cake.", "food"],
  ["fr-vocab-food-18", "le sucre", "", "sugar", "noun", "B1", "Je veux le sucre.", "I want the sugar.", "food"],
  ["fr-vocab-food-19", "le sel", "", "salt", "noun", "B1", "Je veux le sel.", "I want the salt.", "food"],
  ["fr-vocab-food-20", "le légume", "", "vegetable", "noun", "B1", "Je veux le légume.", "I want the vegetable.", "food"],
  ["fr-vocab-food-21", "le fruit", "", "fruit", "noun", "B1", "Je veux le fruit.", "I want the fruit.", "food"],
  ["fr-vocab-food-22", "le petit déjeuner", "", "breakfast", "noun", "B1", "Je veux le petit déjeuner.", "I want the breakfast.", "food"],
  ["fr-vocab-food-23", "le déjeuner", "", "lunch", "noun", "B2", "Je veux le déjeuner.", "I want the lunch.", "food"],
  ["fr-vocab-food-24", "le dîner", "", "dinner", "noun", "B2", "Je veux le dîner.", "I want the dinner.", "food"],
  ["fr-vocab-food-25", "le restaurant", "", "restaurant", "noun", "B2", "Je veux le restaurant.", "I want the restaurant.", "food"],
  ["fr-vocab-food-26", "le menu", "", "menu", "noun", "B2", "Je veux le menu.", "I want the menu.", "food"],
  ["fr-vocab-food-27", "l'addition", "", "bill", "noun", "C1", "Je veux l'addition.", "I want the bill.", "food"],
  ["fr-vocab-food-28", "délicieux", "", "delicious", "adjective", "C1", "C'est très délicieux.", "It is very delicious.", "food"],
  ["fr-vocab-travel-01", "l'aéroport", "", "airport", "noun", "A1", "Voici l'aéroport.", "Here is the airport.", "travel"],
  ["fr-vocab-travel-02", "le train", "", "train", "noun", "A1", "Voici le train.", "Here is the train.", "travel"],
  ["fr-vocab-travel-03", "le bus", "", "bus", "noun", "A1", "Voici le bus.", "Here is the bus.", "travel"],
  ["fr-vocab-travel-04", "la voiture", "", "car", "noun", "A1", "Voici la voiture.", "Here is the car.", "travel"],
  ["fr-vocab-travel-05", "le billet", "", "ticket", "noun", "A1", "Voici le billet.", "Here is the ticket.", "travel"],
  ["fr-vocab-travel-06", "l'hôtel", "", "hotel", "noun", "A1", "Voici l'hôtel.", "Here is the hotel.", "travel"],
  ["fr-vocab-travel-07", "la rue", "", "street", "noun", "A1", "Voici la rue.", "Here is the street.", "travel"],
  ["fr-vocab-travel-08", "la ville", "", "city", "noun", "A1", "Voici la ville.", "Here is the city.", "travel"],
  ["fr-vocab-travel-09", "la carte", "", "map", "noun", "A1", "Voici la carte.", "Here is the map.", "travel"],
  ["fr-vocab-travel-10", "le passeport", "", "passport", "noun", "A2", "Voici le passeport.", "Here is the passport.", "travel"],
  ["fr-vocab-travel-11", "les bagages", "", "luggage", "noun", "A2", "Voici les bagages.", "Here is the luggage.", "travel"],
  ["fr-vocab-travel-12", "la gare", "", "station", "noun", "A2", "Voici la gare.", "Here is the station.", "travel"],
  ["fr-vocab-travel-13", "la plage", "", "beach", "noun", "A2", "Voici la plage.", "Here is the beach.", "travel"],
  ["fr-vocab-travel-14", "le pont", "", "bridge", "noun", "A2", "Voici le pont.", "Here is the bridge.", "travel"],
  ["fr-vocab-travel-15", "le marché", "", "market", "noun", "B1", "Voici le marché.", "Here is the market.", "travel"],
  ["fr-vocab-travel-16", "le musée", "", "museum", "noun", "B1", "Voici le musée.", "Here is the museum.", "travel"],
  ["fr-vocab-travel-17", "le parc", "", "park", "noun", "B1", "Voici le parc.", "Here is the park.", "travel"],
  ["fr-vocab-travel-18", "le taxi", "", "taxi", "noun", "B1", "Voici le taxi.", "Here is the taxi.", "travel"],
  ["fr-vocab-travel-19", "le vélo", "", "bicycle", "noun", "B1", "Voici le vélo.", "Here is the bicycle.", "travel"],
  ["fr-vocab-travel-20", "le bateau", "", "boat", "noun", "B2", "Voici le bateau.", "Here is the boat.", "travel"],
  ["fr-vocab-travel-21", "le voyage", "", "journey", "noun", "B2", "Voici le voyage.", "Here is the journey.", "travel"],
  ["fr-vocab-travel-22", "l'île", "", "island", "noun", "B2", "Voici l'île.", "Here is the island.", "travel"],
  ["fr-vocab-travel-23", "le village", "", "village", "noun", "C1", "Voici le village.", "Here is the village.", "travel"],
  ["fr-vocab-travel-24", "la frontière", "", "border", "noun", "C1", "Voici la frontière.", "Here is the border.", "travel"],
  ["fr-vocab-family-01", "la mère", "", "mother", "noun", "A1", "Voici la mère.", "Here is the mother.", "family"],
  ["fr-vocab-family-02", "le père", "", "father", "noun", "A1", "Voici le père.", "Here is the father.", "family"],
  ["fr-vocab-family-03", "la sœur", "", "sister", "noun", "A1", "Voici la sœur.", "Here is the sister.", "family"],
  ["fr-vocab-family-04", "le frère", "", "brother", "noun", "A1", "Voici le frère.", "Here is the brother.", "family"],
  ["fr-vocab-family-05", "l'enfant", "", "child", "noun", "A1", "Voici l'enfant.", "Here is the child.", "family"],
  ["fr-vocab-family-06", "la fille", "", "daughter", "noun", "A1", "Voici la fille.", "Here is the daughter.", "family"],
  ["fr-vocab-family-07", "le fils", "", "son", "noun", "A2", "Voici le fils.", "Here is the son.", "family"],
  ["fr-vocab-family-08", "la grand-mère", "", "grandmother", "noun", "A2", "Voici la grand-mère.", "Here is the grandmother.", "family"],
  ["fr-vocab-family-09", "le grand-père", "", "grandfather", "noun", "A2", "Voici le grand-père.", "Here is the grandfather.", "family"],
  ["fr-vocab-family-10", "le mari", "", "husband", "noun", "A2", "Voici le mari.", "Here is the husband.", "family"],
  ["fr-vocab-family-11", "la femme", "", "wife", "noun", "A2", "Voici la femme.", "Here is the wife.", "family"],
  ["fr-vocab-family-12", "l'ami", "", "friend", "noun", "B1", "Voici l'ami.", "Here is the friend.", "family"],
  ["fr-vocab-family-13", "la famille", "", "family", "noun", "B1", "Voici la famille.", "Here is the family.", "family"],
  ["fr-vocab-family-14", "le bébé", "", "baby", "noun", "B1", "Voici le bébé.", "Here is the baby.", "family"],
  ["fr-vocab-family-15", "l'oncle", "", "uncle", "noun", "B2", "Voici l'oncle.", "Here is the uncle.", "family"],
  ["fr-vocab-family-16", "la tante", "", "aunt", "noun", "B2", "Voici la tante.", "Here is the aunt.", "family"],
  ["fr-vocab-family-17", "le cousin", "", "cousin", "noun", "C1", "Voici le cousin.", "Here is the cousin.", "family"],
  ["fr-vocab-family-18", "le voisin", "", "neighbor", "noun", "C1", "Voici le voisin.", "Here is the neighbor.", "family"],
  ["fr-vocab-work-01", "le travail", "", "job", "noun", "A1", "Voici le travail.", "Here is the job.", "work"],
  ["fr-vocab-work-02", "le bureau", "", "office", "noun", "A1", "Voici le bureau.", "Here is the office.", "work"],
  ["fr-vocab-work-03", "le professeur", "", "teacher", "noun", "A1", "Voici le professeur.", "Here is the teacher.", "work"],
  ["fr-vocab-work-04", "le médecin", "", "doctor", "noun", "A1", "Voici le médecin.", "Here is the doctor.", "work"],
  ["fr-vocab-work-05", "l'étudiant", "", "student", "noun", "A1", "Voici l'étudiant.", "Here is the student.", "work"],
  ["fr-vocab-work-06", "l'ingénieur", "", "engineer", "noun", "A1", "Voici l'ingénieur.", "Here is the engineer.", "work"],
  ["fr-vocab-work-07", "la réunion", "", "meeting", "noun", "A1", "Voici la réunion.", "Here is the meeting.", "work"],
  ["fr-vocab-work-08", "l'ordinateur", "", "computer", "noun", "A2", "Voici l'ordinateur.", "Here is the computer.", "work"],
  ["fr-vocab-work-09", "le téléphone", "", "phone", "noun", "A2", "Voici le téléphone.", "Here is the phone.", "work"],
  ["fr-vocab-work-10", "l'e-mail", "", "email", "noun", "A2", "Voici l'e-mail.", "Here is the email.", "work"],
  ["fr-vocab-work-11", "l'argent", "", "money", "noun", "A2", "Voici l'argent.", "Here is the money.", "work"],
  ["fr-vocab-work-12", "le prix", "", "price", "noun", "A2", "Voici le prix.", "Here is the price.", "work"],
  ["fr-vocab-work-13", "le magasin", "", "shop", "noun", "B1", "Voici le magasin.", "Here is the shop.", "work"],
  ["fr-vocab-work-14", "la banque", "", "bank", "noun", "B1", "Voici la banque.", "Here is the bank.", "work"],
  ["fr-vocab-work-15", "l'école", "", "school", "noun", "B1", "Voici l'école.", "Here is the school.", "work"],
  ["fr-vocab-work-16", "l'université", "", "university", "noun", "B1", "Voici l'université.", "Here is the university.", "work"],
  ["fr-vocab-work-17", "le livre", "", "book", "noun", "B2", "Voici le livre.", "Here is the book.", "work"],
  ["fr-vocab-work-18", "la question", "", "question", "noun", "B2", "Voici la question.", "Here is the question.", "work"],
  ["fr-vocab-work-19", "la réponse", "", "answer", "noun", "C1", "Voici la réponse.", "Here is the answer.", "work"],
  ["fr-vocab-work-20", "le projet", "", "project", "noun", "C1", "Voici le projet.", "Here is the project.", "work"],
  ["fr-vocab-time-01", "aujourd'hui", "", "today", "noun", "A1", "C'est aujourd'hui.", "It is today.", "time"],
  ["fr-vocab-time-02", "demain", "", "tomorrow", "noun", "A1", "C'est demain.", "It is tomorrow.", "time"],
  ["fr-vocab-time-03", "hier", "", "yesterday", "noun", "A1", "C'est hier.", "It is yesterday.", "time"],
  ["fr-vocab-time-04", "le jour", "", "day", "noun", "A1", "C'est le jour.", "It is the day.", "time"],
  ["fr-vocab-time-05", "la semaine", "", "week", "noun", "A1", "C'est la semaine.", "It is the week.", "time"],
  ["fr-vocab-time-06", "le mois", "", "month", "noun", "A1", "C'est le mois.", "It is the month.", "time"],
  ["fr-vocab-time-07", "l'année", "", "year", "noun", "A2", "C'est l'année.", "It is the year.", "time"],
  ["fr-vocab-time-08", "le matin", "", "morning", "noun", "A2", "C'est le matin.", "It is the morning.", "time"],
  ["fr-vocab-time-09", "le soir", "", "evening", "noun", "A2", "C'est le soir.", "It is the evening.", "time"],
  ["fr-vocab-time-10", "la nuit", "", "night", "noun", "A2", "C'est la nuit.", "It is the night.", "time"],
  ["fr-vocab-time-11", "l'heure", "", "hour", "noun", "A2", "C'est l'heure.", "It is the hour.", "time"],
  ["fr-vocab-time-12", "la minute", "", "minute", "noun", "B1", "C'est la minute.", "It is the minute.", "time"],
  ["fr-vocab-time-13", "le week-end", "", "weekend", "noun", "B1", "C'est le week-end.", "It is the weekend.", "time"],
  ["fr-vocab-time-14", "la saison", "", "season", "noun", "B1", "C'est la saison.", "It is the season.", "time"],
  ["fr-vocab-time-15", "l'anniversaire", "", "birthday", "noun", "B2", "C'est l'anniversaire.", "It is the birthday.", "time"],
  ["fr-vocab-time-16", "les vacances", "", "holiday", "noun", "B2", "C'est les vacances.", "It is the holiday.", "time"],
  ["fr-vocab-time-17", "le calendrier", "", "calendar", "noun", "C1", "C'est le calendrier.", "It is the calendar.", "time"],
  ["fr-vocab-time-18", "l'avenir", "", "future", "noun", "C1", "C'est l'avenir.", "It is the future.", "time"],
  ["fr-vocab-nature-01", "le soleil", "", "sun", "noun", "A1", "Voici le soleil.", "Here is the sun.", "nature"],
  ["fr-vocab-nature-02", "la lune", "", "moon", "noun", "A1", "Voici la lune.", "Here is the moon.", "nature"],
  ["fr-vocab-nature-03", "l'étoile", "", "star", "noun", "A1", "Voici l'étoile.", "Here is the star.", "nature"],
  ["fr-vocab-nature-04", "la mer", "", "sea", "noun", "A1", "Voici la mer.", "Here is the sea.", "nature"],
  ["fr-vocab-nature-05", "la rivière", "", "river", "noun", "A1", "Voici la rivière.", "Here is the river.", "nature"],
  ["fr-vocab-nature-06", "l'arbre", "", "tree", "noun", "A1", "Voici l'arbre.", "Here is the tree.", "nature"],
  ["fr-vocab-nature-07", "la fleur", "", "flower", "noun", "A1", "Voici la fleur.", "Here is the flower.", "nature"],
  ["fr-vocab-nature-08", "la pluie", "", "rain", "noun", "A2", "Voici la pluie.", "Here is the rain.", "nature"],
  ["fr-vocab-nature-09", "la neige", "", "snow", "noun", "A2", "Voici la neige.", "Here is the snow.", "nature"],
  ["fr-vocab-nature-10", "le vent", "", "wind", "noun", "A2", "Voici le vent.", "Here is the wind.", "nature"],
  ["fr-vocab-nature-11", "le feu", "", "fire", "noun", "A2", "Voici le feu.", "Here is the fire.", "nature"],
  ["fr-vocab-nature-12", "la terre", "", "earth", "noun", "A2", "Voici la terre.", "Here is the earth.", "nature"],
  ["fr-vocab-nature-13", "le ciel", "", "sky", "noun", "B1", "Voici le ciel.", "Here is the sky.", "nature"],
  ["fr-vocab-nature-14", "l'animal", "", "animal", "noun", "B1", "Voici l'animal.", "Here is the animal.", "nature"],
  ["fr-vocab-nature-15", "le chien", "", "dog", "noun", "B1", "Voici le chien.", "Here is the dog.", "nature"],
  ["fr-vocab-nature-16", "le chat", "", "cat", "noun", "B1", "Voici le chat.", "Here is the cat.", "nature"],
  ["fr-vocab-nature-17", "l'oiseau", "", "bird", "noun", "B2", "Voici l'oiseau.", "Here is the bird.", "nature"],
  ["fr-vocab-nature-18", "la forêt", "", "forest", "noun", "B2", "Voici la forêt.", "Here is the forest.", "nature"],
  ["fr-vocab-nature-19", "le jardin", "", "garden", "noun", "C1", "Voici le jardin.", "Here is the garden.", "nature"],
  ["fr-vocab-nature-20", "le temps", "", "weather", "noun", "C1", "Voici le temps.", "Here is the weather.", "nature"],
  ["fr-vocab-body-01", "la tête", "", "head", "noun", "A1", "Voici la tête.", "Here is the head.", "body"],
  ["fr-vocab-body-02", "l'œil", "", "eye", "noun", "A1", "Voici l'œil.", "Here is the eye.", "body"],
  ["fr-vocab-body-03", "l'oreille", "", "ear", "noun", "A1", "Voici l'oreille.", "Here is the ear.", "body"],
  ["fr-vocab-body-04", "le nez", "", "nose", "noun", "A1", "Voici le nez.", "Here is the nose.", "body"],
  ["fr-vocab-body-05", "la bouche", "", "mouth", "noun", "A1", "Voici la bouche.", "Here is the mouth.", "body"],
  ["fr-vocab-body-06", "la main", "", "hand", "noun", "A1", "Voici la main.", "Here is the hand.", "body"],
  ["fr-vocab-body-07", "la jambe", "", "leg", "noun", "A2", "Voici la jambe.", "Here is the leg.", "body"],
  ["fr-vocab-body-08", "le cœur", "", "heart", "noun", "A2", "Voici le cœur.", "Here is the heart.", "body"],
  ["fr-vocab-body-09", "les cheveux", "", "hair", "noun", "A2", "Voici les cheveux.", "Here is the hair.", "body"],
  ["fr-vocab-body-10", "le visage", "", "face", "noun", "A2", "Voici le visage.", "Here is the face.", "body"],
  ["fr-vocab-body-11", "le bras", "", "arm", "noun", "A2", "Voici le bras.", "Here is the arm.", "body"],
  ["fr-vocab-body-12", "le dos", "", "back", "noun", "B1", "Voici le dos.", "Here is the back.", "body"],
  ["fr-vocab-body-13", "la dent", "", "tooth", "noun", "B1", "Voici la dent.", "Here is the tooth.", "body"],
  ["fr-vocab-body-14", "le cou", "", "neck", "noun", "B1", "Voici le cou.", "Here is the neck.", "body"],
  ["fr-vocab-body-15", "le doigt", "", "finger", "noun", "B2", "Voici le doigt.", "Here is the finger.", "body"],
  ["fr-vocab-body-16", "la peau", "", "skin", "noun", "B2", "Voici la peau.", "Here is the skin.", "body"],
  ["fr-vocab-body-17", "l'os", "", "bone", "noun", "C1", "Voici l'os.", "Here is the bone.", "body"],
  ["fr-vocab-body-18", "la santé", "", "health", "noun", "C1", "Voici la santé.", "Here is the health.", "body"],
  ["fr-vocab-emotions-01", "le bonheur", "", "happiness", "noun", "A1", "Je ressens le bonheur.", "I feel happiness.", "emotions"],
  ["fr-vocab-emotions-02", "la tristesse", "", "sadness", "noun", "A1", "Je ressens la tristesse.", "I feel sadness.", "emotions"],
  ["fr-vocab-emotions-03", "la colère", "", "anger", "noun", "A1", "Je ressens la colère.", "I feel anger.", "emotions"],
  ["fr-vocab-emotions-04", "la fatigue", "", "tiredness", "noun", "A1", "Je ressens la fatigue.", "I feel tiredness.", "emotions"],
  ["fr-vocab-emotions-05", "la faim", "", "hunger", "noun", "A1", "Je ressens la faim.", "I feel hunger.", "emotions"],
  ["fr-vocab-emotions-06", "la soif", "", "thirst", "noun", "A2", "Je ressens la soif.", "I feel thirst.", "emotions"],
  ["fr-vocab-emotions-07", "la peur", "", "fear", "noun", "A2", "Je ressens la peur.", "I feel fear.", "emotions"],
  ["fr-vocab-emotions-08", "l'amour", "", "love", "noun", "A2", "Je ressens l'amour.", "I feel love.", "emotions"],
  ["fr-vocab-emotions-09", "l'espoir", "", "hope", "noun", "B1", "Je ressens l'espoir.", "I feel hope.", "emotions"],
  ["fr-vocab-emotions-10", "la joie", "", "joy", "noun", "B1", "Je ressens la joie.", "I feel joy.", "emotions"],
  ["fr-vocab-emotions-11", "le courage", "", "courage", "noun", "B1", "Je ressens le courage.", "I feel courage.", "emotions"],
  ["fr-vocab-emotions-12", "le calme", "", "calm", "noun", "B2", "Je ressens le calme.", "I feel calm.", "emotions"],
  ["fr-vocab-emotions-13", "la fierté", "", "pride", "noun", "B2", "Je ressens la fierté.", "I feel pride.", "emotions"],
  ["fr-vocab-emotions-14", "la solitude", "", "loneliness", "noun", "C1", "Je ressens la solitude.", "I feel loneliness.", "emotions"],
  ["fr-vocab-home-01", "la maison", "", "house", "noun", "A1", "Voici la maison.", "Here is the house.", "home"],
  ["fr-vocab-home-02", "la chambre", "", "room", "noun", "A1", "Voici la chambre.", "Here is the room.", "home"],
  ["fr-vocab-home-03", "la cuisine", "", "kitchen", "noun", "A1", "Voici la cuisine.", "Here is the kitchen.", "home"],
  ["fr-vocab-home-04", "la salle de bain", "", "bathroom", "noun", "A1", "Voici la salle de bain.", "Here is the bathroom.", "home"],
  ["fr-vocab-home-05", "le lit", "", "bed", "noun", "A1", "Voici le lit.", "Here is the bed.", "home"],
  ["fr-vocab-home-06", "la table", "", "table", "noun", "A1", "Voici la table.", "Here is the table.", "home"],
  ["fr-vocab-home-07", "la chaise", "", "chair", "noun", "A1", "Voici la chaise.", "Here is the chair.", "home"],
  ["fr-vocab-home-08", "la porte", "", "door", "noun", "A1", "Voici la porte.", "Here is the door.", "home"],
  ["fr-vocab-home-09", "la fenêtre", "", "window", "noun", "A1", "Voici la fenêtre.", "Here is the window.", "home"],
  ["fr-vocab-home-10", "la clé", "", "key", "noun", "A2", "Voici la clé.", "Here is the key.", "home"],
  ["fr-vocab-home-11", "le mur", "", "wall", "noun", "A2", "Voici le mur.", "Here is the wall.", "home"],
  ["fr-vocab-home-12", "le sol", "", "floor", "noun", "A2", "Voici le sol.", "Here is the floor.", "home"],
  ["fr-vocab-home-13", "le toit", "", "roof", "noun", "A2", "Voici le toit.", "Here is the roof.", "home"],
  ["fr-vocab-home-14", "la lumière", "", "light", "noun", "A2", "Voici la lumière.", "Here is the light.", "home"],
  ["fr-vocab-home-15", "l'horloge", "", "clock", "noun", "B1", "Voici l'horloge.", "Here is the clock.", "home"],
  ["fr-vocab-home-16", "la chambre à coucher", "", "bedroom", "noun", "B1", "Voici la chambre à coucher.", "Here is the bedroom.", "home"],
  ["fr-vocab-home-17", "les vêtements", "", "clothes", "noun", "B1", "Voici les vêtements.", "Here is the clothes.", "home"],
  ["fr-vocab-home-18", "la chemise", "", "shirt", "noun", "B1", "Voici la chemise.", "Here is the shirt.", "home"],
  ["fr-vocab-home-19", "les chaussures", "", "shoes", "noun", "B1", "Voici les chaussures.", "Here is the shoes.", "home"],
  ["fr-vocab-home-20", "le chapeau", "", "hat", "noun", "B2", "Voici le chapeau.", "Here is the hat.", "home"],
  ["fr-vocab-home-21", "le sac", "", "bag", "noun", "B2", "Voici le sac.", "Here is the bag.", "home"],
  ["fr-vocab-home-22", "les lunettes", "", "glasses", "noun", "B2", "Voici les lunettes.", "Here is the glasses.", "home"],
  ["fr-vocab-home-23", "le miroir", "", "mirror", "noun", "C1", "Voici le miroir.", "Here is the mirror.", "home"],
  ["fr-vocab-home-24", "le savon", "", "soap", "noun", "C1", "Voici le savon.", "Here is the soap.", "home"],
  ["fr-vocab-verbs-01", "être", "", "be", "verb", "A1", "Je veux être aujourd'hui.", "I want to be today.", "verbs"],
  ["fr-vocab-verbs-02", "avoir", "", "have", "verb", "A1", "Je veux avoir aujourd'hui.", "I want to have today.", "verbs"],
  ["fr-vocab-verbs-03", "aller", "", "go", "verb", "A1", "Je veux aller aujourd'hui.", "I want to go today.", "verbs"],
  ["fr-vocab-verbs-04", "venir", "", "come", "verb", "A1", "Je veux venir aujourd'hui.", "I want to come today.", "verbs"],
  ["fr-vocab-verbs-05", "manger", "", "eat", "verb", "A1", "Je veux manger aujourd'hui.", "I want to eat today.", "verbs"],
  ["fr-vocab-verbs-06", "boire", "", "drink", "verb", "A1", "Je veux boire aujourd'hui.", "I want to drink today.", "verbs"],
  ["fr-vocab-verbs-07", "parler", "", "speak", "verb", "A1", "Je veux parler aujourd'hui.", "I want to speak today.", "verbs"],
  ["fr-vocab-verbs-08", "écouter", "", "listen", "verb", "A1", "Je veux écouter aujourd'hui.", "I want to listen today.", "verbs"],
  ["fr-vocab-verbs-09", "lire", "", "read", "verb", "A1", "Je veux lire aujourd'hui.", "I want to read today.", "verbs"],
  ["fr-vocab-verbs-10", "écrire", "", "write", "verb", "A1", "Je veux écrire aujourd'hui.", "I want to write today.", "verbs"],
  ["fr-vocab-verbs-11", "apprendre", "", "learn", "verb", "A1", "Je veux apprendre aujourd'hui.", "I want to learn today.", "verbs"],
  ["fr-vocab-verbs-12", "enseigner", "", "teach", "verb", "A1", "Je veux enseigner aujourd'hui.", "I want to teach today.", "verbs"],
  ["fr-vocab-verbs-13", "travailler", "", "work", "verb", "A1", "Je veux travailler aujourd'hui.", "I want to work today.", "verbs"],
  ["fr-vocab-verbs-14", "vivre", "", "live", "verb", "A2", "Je veux vivre aujourd'hui.", "I want to live today.", "verbs"],
  ["fr-vocab-verbs-15", "vouloir", "", "want", "verb", "A2", "Je veux vouloir aujourd'hui.", "I want to want today.", "verbs"],
  ["fr-vocab-verbs-16", "devoir", "", "need", "verb", "A2", "Je veux devoir aujourd'hui.", "I want to need today.", "verbs"],
  ["fr-vocab-verbs-17", "acheter", "", "buy", "verb", "A2", "Je veux acheter aujourd'hui.", "I want to buy today.", "verbs"],
  ["fr-vocab-verbs-18", "vendre", "", "sell", "verb", "A2", "Je veux vendre aujourd'hui.", "I want to sell today.", "verbs"],
  ["fr-vocab-verbs-19", "ouvrir", "", "open", "verb", "A2", "Je veux ouvrir aujourd'hui.", "I want to open today.", "verbs"],
  ["fr-vocab-verbs-20", "fermer", "", "close", "verb", "A2", "Je veux fermer aujourd'hui.", "I want to close today.", "verbs"],
  ["fr-vocab-verbs-21", "marcher", "", "walk", "verb", "A2", "Je veux marcher aujourd'hui.", "I want to walk today.", "verbs"],
  ["fr-vocab-verbs-22", "courir", "", "run", "verb", "B1", "Je veux courir aujourd'hui.", "I want to run today.", "verbs"],
  ["fr-vocab-verbs-23", "dormir", "", "sleep", "verb", "B1", "Je veux dormir aujourd'hui.", "I want to sleep today.", "verbs"],
  ["fr-vocab-verbs-24", "se réveiller", "", "wake up", "verb", "B1", "Je veux se réveiller aujourd'hui.", "I want to wake up today.", "verbs"],
  ["fr-vocab-verbs-25", "voir", "", "see", "verb", "B1", "Je veux voir aujourd'hui.", "I want to see today.", "verbs"],
  ["fr-vocab-verbs-26", "entendre", "", "hear", "verb", "B1", "Je veux entendre aujourd'hui.", "I want to hear today.", "verbs"],
  ["fr-vocab-verbs-27", "savoir", "", "know", "verb", "B1", "Je veux savoir aujourd'hui.", "I want to know today.", "verbs"],
  ["fr-vocab-verbs-28", "penser", "", "think", "verb", "B1", "Je veux penser aujourd'hui.", "I want to think today.", "verbs"],
  ["fr-vocab-verbs-29", "aider", "", "help", "verb", "B2", "Je veux aider aujourd'hui.", "I want to help today.", "verbs"],
  ["fr-vocab-verbs-30", "demander", "", "ask", "verb", "B2", "Je veux demander aujourd'hui.", "I want to ask today.", "verbs"],
  ["fr-vocab-verbs-31", "donner", "", "give", "verb", "B2", "Je veux donner aujourd'hui.", "I want to give today.", "verbs"],
  ["fr-vocab-verbs-32", "prendre", "", "take", "verb", "B2", "Je veux prendre aujourd'hui.", "I want to take today.", "verbs"],
  ["fr-vocab-verbs-33", "faire", "", "make", "verb", "B2", "Je veux faire aujourd'hui.", "I want to make today.", "verbs"],
  ["fr-vocab-verbs-34", "jouer", "", "play", "verb", "C1", "Je veux jouer aujourd'hui.", "I want to play today.", "verbs"],
  ["fr-vocab-verbs-35", "voyager", "", "travel", "verb", "C1", "Je veux voyager aujourd'hui.", "I want to travel today.", "verbs"],
  ["fr-vocab-verbs-36", "se souvenir", "", "remember", "verb", "C1", "Je veux se souvenir aujourd'hui.", "I want to remember today.", "verbs"],
  ["fr-vocab-adjectives-01", "grand", "", "big", "adjective", "A1", "C'est très grand.", "It is very big.", "adjectives"],
  ["fr-vocab-adjectives-02", "petit", "", "small", "adjective", "A1", "C'est très petit.", "It is very small.", "adjectives"],
  ["fr-vocab-adjectives-03", "nouveau", "", "new", "adjective", "A1", "C'est très nouveau.", "It is very new.", "adjectives"],
  ["fr-vocab-adjectives-04", "vieux", "", "old", "adjective", "A1", "C'est très vieux.", "It is very old.", "adjectives"],
  ["fr-vocab-adjectives-05", "bon", "", "good", "adjective", "A1", "C'est très bon.", "It is very good.", "adjectives"],
  ["fr-vocab-adjectives-06", "mauvais", "", "bad", "adjective", "A1", "C'est très mauvais.", "It is very bad.", "adjectives"],
  ["fr-vocab-adjectives-07", "beau", "", "beautiful", "adjective", "A1", "C'est très beau.", "It is very beautiful.", "adjectives"],
  ["fr-vocab-adjectives-08", "rapide", "", "fast", "adjective", "A1", "C'est très rapide.", "It is very fast.", "adjectives"],
  ["fr-vocab-adjectives-09", "lent", "", "slow", "adjective", "A1", "C'est très lent.", "It is very slow.", "adjectives"],
  ["fr-vocab-adjectives-10", "facile", "", "easy", "adjective", "A2", "C'est très facile.", "It is very easy.", "adjectives"],
  ["fr-vocab-adjectives-11", "difficile", "", "difficult", "adjective", "A2", "C'est très difficile.", "It is very difficult.", "adjectives"],
  ["fr-vocab-adjectives-12", "important", "", "important", "adjective", "A2", "C'est très important.", "It is very important.", "adjectives"],
  ["fr-vocab-adjectives-13", "chaud", "", "hot", "adjective", "A2", "C'est très chaud.", "It is very hot.", "adjectives"],
  ["fr-vocab-adjectives-14", "froid", "", "cold", "adjective", "A2", "C'est très froid.", "It is very cold.", "adjectives"],
  ["fr-vocab-adjectives-15", "tiède", "", "warm", "adjective", "B1", "C'est très tiède.", "It is very warm.", "adjectives"],
  ["fr-vocab-adjectives-16", "jeune", "", "young", "adjective", "B1", "C'est très jeune.", "It is very young.", "adjectives"],
  ["fr-vocab-adjectives-17", "fort", "", "strong", "adjective", "B1", "C'est très fort.", "It is very strong.", "adjectives"],
  ["fr-vocab-adjectives-18", "faible", "", "weak", "adjective", "B1", "C'est très faible.", "It is very weak.", "adjectives"],
  ["fr-vocab-adjectives-19", "riche", "", "rich", "adjective", "B1", "C'est très riche.", "It is very rich.", "adjectives"],
  ["fr-vocab-adjectives-20", "pauvre", "", "poor", "adjective", "B2", "C'est très pauvre.", "It is very poor.", "adjectives"],
  ["fr-vocab-adjectives-21", "propre", "", "clean", "adjective", "B2", "C'est très propre.", "It is very clean.", "adjectives"],
  ["fr-vocab-adjectives-22", "sale", "", "dirty", "adjective", "B2", "C'est très sale.", "It is very dirty.", "adjectives"],
  ["fr-vocab-adjectives-23", "proche", "", "near", "adjective", "C1", "C'est très proche.", "It is very near.", "adjectives"],
  ["fr-vocab-adjectives-24", "loin", "", "far", "adjective", "C1", "C'est très loin.", "It is very far.", "adjectives"],
  ["fr-vocab-work-21", "la reddition de comptes", "", "accountability", "noun", "C2", "La reddition de comptes renforce la confiance du public.", "Accountability strengthens public trust.", "work"],
  ["fr-vocab-work-22", "le consensus", "", "consensus", "noun", "C2", "Ils sont parvenus à un consensus après des mois de négociation.", "They reached a consensus after months of negotiation.", "work"],
  ["fr-vocab-work-23", "la discrétion", "", "discretion; confidentiality", "noun", "C2", "Elle a traité l'affaire avec une discrétion absolue.", "She handled the matter with complete discretion.", "work"],
  ["fr-vocab-work-24", "le délai de rigueur", "", "strict, non-extendable deadline", "noun", "C2", "Le délai de rigueur expire vendredi.", "The strict deadline expires on Friday.", "work"],
  ["fr-vocab-verbs-37", "tenir pour acquis", "", "to take for granted", "verb", "C2", "Ne tiens pas son soutien pour acquis.", "Do not take his support for granted.", "verbs"],
  ["fr-vocab-verbs-38", "nuancer", "", "to qualify; to add nuance to", "verb", "C2", "Il convient de nuancer cette affirmation.", "That claim should be qualified.", "verbs"],
  ["fr-vocab-verbs-39", "se passer de", "", "to do without", "verb", "C2", "Nous pouvons nous passer de cette formalité.", "We can do without that formality.", "verbs"],
  ["fr-vocab-verbs-40", "s'en tenir à", "", "to abide by; to stick to", "verb", "C2", "Il doit s'en tenir à ce qui a été convenu.", "He must abide by what was agreed.", "verbs"],
  ["fr-vocab-adjectives-25", "incontournable", "", "unavoidable; essential", "adjective", "C2", "C'est une responsabilité incontournable.", "It is an unavoidable responsibility.", "adjectives"],
  ["fr-vocab-adjectives-26", "circonstancié", "", "detailed; fully documented", "adjective", "C2", "Elle a présenté un rapport circonstancié.", "She presented a detailed report.", "adjectives"],
  ["fr-vocab-adjectives-27", "démesuré", "", "excessive; disproportionate", "adjective", "C2", "Le coût s'est révélé démesuré.", "The cost turned out to be excessive.", "adjectives"],
  ["fr-vocab-adjectives-28", "attendrissant", "", "touching; endearing", "adjective", "C2", "Il garde un souvenir attendrissant de son enfance.", "He keeps an endearing memory of his childhood.", "adjectives"],
  ["fr-vocab-emotions-15", "le vague à l'âme", "", "melancholy; low spirits", "noun", "C2", "Un vague à l'âme l'a saisi au crépuscule.", "A feeling of melancholy came over him at dusk.", "emotions"],
  ["fr-vocab-emotions-16", "la sérénité", "", "serenity; peace of mind", "noun", "C2", "Elle cherchait la sérénité loin du bruit.", "She sought serenity away from the noise.", "emotions"],
  ["fr-vocab-emotions-17", "le malaise", "", "unease; discomfort", "noun", "C2", "La nouvelle a provoqué un profond malaise.", "The news caused deep unease.", "emotions"],
  ["fr-vocab-emotions-18", "l'allégresse", "", "elation; jubilation", "noun", "C2", "La nouvelle a été accueillie avec allégresse.", "The news was received with elation.", "emotions"],
];
const vocab: Vocab[] = vocabRows.map(([id, word, roman, meaning, pos, level, example, exampleEn, category]) => ({
  id, word, ...(roman ? { roman } : {}), meaning, pos, level, example, exampleEn, category,
}));

// [id, text, roman, meaning, situation, level]
type PhraseRow = [string, string, string, string, string, string];
const phraseRows: PhraseRow[] = [
  ["fr-phrase-01", "Bonjour ! Comment allez-vous ?", "", "Hello, how are you?", "greeting", "A1"],
  ["fr-phrase-02", "Je vais bien, merci.", "", "I am fine, thank you.", "greeting", "A1"],
  ["fr-phrase-03", "Comment vous appelez-vous ?", "", "What is your name?", "introductions", "A1"],
  ["fr-phrase-04", "Je m'appelle Ana.", "", "My name is Ana.", "introductions", "A1"],
  ["fr-phrase-05", "D'où venez-vous ?", "", "Where are you from?", "introductions", "A1"],
  ["fr-phrase-06", "Je viens du Canada.", "", "I am from Canada.", "introductions", "A1"],
  ["fr-phrase-07", "Parlez-vous anglais ?", "", "Do you speak English?", "language", "A1"],
  ["fr-phrase-08", "Je parle un peu.", "", "I speak a little.", "language", "A1"],
  ["fr-phrase-09", "Je ne comprends pas.", "", "I do not understand.", "language", "A1"],
  ["fr-phrase-10", "Pouvez-vous répéter, s'il vous plaît ?", "", "Can you repeat that, please?", "language", "A2"],
  ["fr-phrase-11", "Combien ça coûte ?", "", "How much does this cost?", "shopping", "A1"],
  ["fr-phrase-12", "C'est trop cher.", "", "That is too expensive.", "shopping", "A2"],
  ["fr-phrase-13", "Je voudrais un café, s'il vous plaît.", "", "I would like a coffee, please.", "cafe", "A1"],
  ["fr-phrase-14", "L'addition, s'il vous plaît.", "", "The bill, please.", "restaurant", "A1"],
  ["fr-phrase-15", "Où sont les toilettes ?", "", "Where is the bathroom?", "directions", "A1"],
  ["fr-phrase-16", "Où est la gare ?", "", "Where is the train station?", "directions", "A1"],
  ["fr-phrase-17", "Tournez à gauche au coin.", "", "Turn left at the corner.", "directions", "A2"],
  ["fr-phrase-18", "Allez tout droit.", "", "Go straight ahead.", "directions", "A2"],
  ["fr-phrase-19", "J'ai besoin d'aide.", "", "I need help.", "emergency", "A1"],
  ["fr-phrase-20", "Appelez un médecin, s'il vous plaît.", "", "Call a doctor, please.", "emergency", "A2"],
  ["fr-phrase-21", "J'ai une réservation.", "", "I have a reservation.", "hotel", "A2"],
  ["fr-phrase-22", "À quelle heure est le petit déjeuner ?", "", "What time is breakfast?", "hotel", "A2"],
  ["fr-phrase-23", "Un billet pour le centre-ville, s'il vous plaît.", "", "A ticket to the city center, please.", "transport", "A2"],
  ["fr-phrase-24", "Quand part le bus ?", "", "When does the bus leave?", "transport", "A2"],
  ["fr-phrase-25", "Je suis perdu.", "", "I am lost.", "travel", "A2"],
  ["fr-phrase-26", "Pouvez-vous me montrer sur la carte ?", "", "Can you show me on the map?", "travel", "A2"],
  ["fr-phrase-27", "Quelle heure est-il ?", "", "What time is it?", "time", "A1"],
  ["fr-phrase-28", "À demain.", "", "See you tomorrow.", "farewell", "A1"],
  ["fr-phrase-29", "Joyeux anniversaire !", "", "Happy birthday!", "celebration", "A1"],
  ["fr-phrase-30", "Félicitations !", "", "Congratulations!", "celebration", "A2"],
  ["fr-phrase-31", "Désolé d'être en retard.", "", "I am sorry I am late.", "apology", "A2"],
  ["fr-phrase-32", "Pas de problème.", "", "No problem at all.", "apology", "A1"],
  ["fr-phrase-33", "Je suis d'accord avec vous.", "", "I agree with you.", "opinion", "B1"],
  ["fr-phrase-34", "À mon avis, ça dépend.", "", "In my opinion, it depends.", "opinion", "B1"],
  ["fr-phrase-35", "Pouvons-nous nous rencontrer la semaine prochaine ?", "", "Could we meet next week?", "work", "B1"],
  ["fr-phrase-36", "Je vous enverrai un e-mail.", "", "I will send you an email.", "work", "B1"],
  ["fr-phrase-37", "J'apprends depuis deux ans.", "", "I have been learning for two years.", "language", "B1"],
  ["fr-phrase-38", "La pratique fait le progrès.", "", "Practice makes progress.", "motivation", "B1"],
  ["fr-phrase-39", "Il pleut des cordes.", "", "It is raining cats and dogs.", "weather", "B2"],
  ["fr-phrase-40", "Mieux vaut tard que jamais.", "", "Better late than never.", "wisdom", "B2"],
  ["fr-phrase-41", "Les actes parlent plus que les mots.", "", "Actions speak louder than words.", "wisdom", "C1"],
  ["fr-phrase-42", "Le savoir est un pouvoir.", "", "Knowledge is power.", "wisdom", "C1"],
  ["fr-phrase-43", "En fin de compte, les faits parlent d'eux-mêmes.", "", "At the end of the day, the facts speak for themselves.", "wisdom", "C2"],
  ["fr-phrase-44", "Il ne faut pas en faire tout un plat ; gardons le sens des proportions.", "", "Let us not make a big deal of it; let us keep a sense of proportion.", "opinion", "C2"],
];
const phrases: Phrase[] = phraseRows.map(([id, text, roman, meaning, situation, level]) => ({
  id, text, ...(roman ? { roman } : {}), meaning, situation, level,
}));

export const fr: LanguagePack = {
  code: "fr",
  name: "French",
  nativeName: "Français",
  flagLabel: "France",
  family: "Romance (Indo-European)",
  speakers: "About 320 million speakers worldwide",
  script: "Latin alphabet",
  greeting: "Bonjour ! Comment allez-vous ?",
  vocab,
  phrases,
  grammar: [
 {
  "id": "fr-grammar-01",
  "title": "Être et avoir",
  "level": "A1",
  "rule": "Être (je suis) and avoir (j'ai) are the two essential auxiliaries; age uses avoir.",
  "why": "They build compound tenses and everyday expressions.",
  "examples": [
   {
    "text": "Je suis professeur.",
    "meaning": "I am a teacher."
   },
   {
    "text": "J'ai trente ans.",
    "meaning": "I am thirty years old."
   },
   {
    "text": "Nous avons un chien.",
    "meaning": "We have a dog."
   }
  ],
  "mistakes": [
   "Saying 'je suis trente ans'.",
   "Confusing tu es and tu as in speech."
  ],
  "culture": "A polite 'bonjour' before any request opens doors in France.",
  "practice": [
   {
    "prompt": "Je ___ étudiant.",
    "answer": "suis",
    "choices": [
     "suis",
     "ai",
     "vais de"
    ]
   },
   {
    "prompt": "Elle ___ faim.",
    "answer": "a",
    "choices": [
     "a",
     "est",
     "va de"
    ]
   },
   {
    "prompt": "Nous ___ prêts.",
    "answer": "sommes",
    "choices": [
     "sommes",
     "avons de",
     "allons de"
    ]
   }
  ]
 },
 {
  "id": "fr-grammar-02",
  "title": "Gender and articles",
  "level": "A1",
  "rule": "Nouns are masculine or feminine: le/la, un/une, les/des.",
  "why": "Agreement shapes adjectives and past participles.",
  "examples": [
   {
    "text": "le livre nouveau",
    "meaning": "the new book"
   },
   {
    "text": "la maison blanche",
    "meaning": "the white house"
   },
   {
    "text": "les fleurs rouges",
    "meaning": "the red flowers"
   }
  ],
  "mistakes": [
   "Guessing gender from English.",
   "Forgetting elision: l'école, not la école."
  ],
  "culture": "Bakeries greet regulars warmly; a daily 'bonjour' matters.",
  "practice": [
   {
    "prompt": "___ table",
    "answer": "la",
    "choices": [
     "la",
     "le",
     "les de"
    ]
   },
   {
    "prompt": "___ chiens",
    "answer": "les",
    "choices": [
     "les",
     "la",
     "un de"
    ]
   },
   {
    "prompt": "___ école",
    "answer": "l'",
    "choices": [
     "l'",
     "la de",
     "le de"
    ]
   }
  ]
 },
 {
  "id": "fr-grammar-03",
  "title": "Present tense regular verbs",
  "level": "A1",
  "rule": "-er verbs: je parle, tu parles, nous parlons; many endings are silent.",
  "why": "Written endings carry grammar that speech often hides.",
  "examples": [
   {
    "text": "Je parle français.",
    "meaning": "I speak French."
   },
   {
    "text": "Elle mange à midi.",
    "meaning": "She eats at noon."
   },
   {
    "text": "Nous habitons à Lyon.",
    "meaning": "We live in Lyon."
   }
  ],
  "mistakes": [
   "Pronouncing every written ending.",
   "Using infinitive after je."
  ],
  "culture": "Lunch remains a real break in many French workplaces.",
  "practice": [
   {
    "prompt": "Je ___ café.",
    "answer": "bois",
    "choices": [
     "bois",
     "boit de",
     "boivent"
    ]
   },
   {
    "prompt": "Ils ___ au bureau.",
    "answer": "travaillent",
    "choices": [
     "travaillent",
     "travaille de",
     "travailles"
    ]
   },
   {
    "prompt": "Tu ___ très bien.",
    "answer": "lis",
    "choices": [
     "lis",
     "lit de",
     "lisons"
    ]
   }
  ]
 },
 {
  "id": "fr-grammar-04",
  "title": "Negation ne...pas",
  "level": "A1",
  "rule": "Wrap the verb: je ne parle pas; ne becomes n' before vowels.",
  "why": "Negation is two-part in careful French, though ne drops in casual speech.",
  "examples": [
   {
    "text": "Je ne comprends pas.",
    "meaning": "I do not understand."
   },
   {
    "text": "Elle n'aime pas le café.",
    "meaning": "She does not like coffee."
   },
   {
    "text": "Nous ne partons jamais tôt.",
    "meaning": "We never leave early."
   }
  ],
  "mistakes": [
   "Placing pas before the verb.",
   "Forgetting ne in formal writing."
  ],
  "culture": "A soft 'je ne sais pas' with a shrug is a classic gesture.",
  "practice": [
   {
    "prompt": "Je ne ___ pas.",
    "answer": "sais",
    "choices": [
     "sais",
     "pas sais",
     "sais pas de"
    ]
   },
   {
    "prompt": "Il n'___ pas faim.",
    "answer": "a",
    "choices": [
     "a",
     "est de",
     "va de"
    ]
   },
   {
    "prompt": "Nous ne venons ___ .",
    "answer": "jamais",
    "choices": [
     "jamais",
     "pas jamais de",
     "ne jamais"
    ]
   }
  ]
 },
 {
  "id": "fr-grammar-05",
  "title": "Passé composé",
  "level": "A2",
  "rule": "Avoir or être + past participle: j'ai mangé, je suis allé.",
  "why": "It narrates completed past events in speech.",
  "examples": [
   {
    "text": "J'ai visité Paris.",
    "meaning": "I visited Paris."
   },
   {
    "text": "Elle est arrivée hier.",
    "meaning": "She arrived yesterday."
   },
   {
    "text": "Nous avons bien dormi.",
    "meaning": "We slept well."
   }
  ],
  "mistakes": [
   "Using avoir with aller.",
   "Forgetting agreement with être verbs."
  ],
  "culture": "Holiday stories after 'les vacances' fill September conversations.",
  "practice": [
   {
    "prompt": "J'___ mangé.",
    "answer": "ai",
    "choices": [
     "ai",
     "suis de",
     "vais de"
    ]
   },
   {
    "prompt": "Elle est ___ hier.",
    "answer": "arrivée",
    "choices": [
     "arrivée",
     "arriver",
     "arrive hier de"
    ]
   },
   {
    "prompt": "Nous avons ___ le film.",
    "answer": "vu",
    "choices": [
     "vu",
     "voir",
     "voyons hier"
    ]
   }
  ]
 },
 {
  "id": "fr-grammar-06",
  "title": "Imparfait",
  "level": "A2",
  "rule": "Imparfait describes habits and background: quand j'étais enfant.",
  "why": "It pairs with passé composé to set scenes.",
  "examples": [
   {
    "text": "Il pleuvait quand je suis parti.",
    "meaning": "It was raining when I left."
   },
   {
    "text": "Chaque été, nous allions à la mer.",
    "meaning": "Every summer we went to the sea."
   },
   {
    "text": "Elle lisait tranquillement.",
    "meaning": "She was reading quietly."
   }
  ],
  "mistakes": [
   "Using passé composé for childhood habits.",
   "Confusing était and a été."
  ],
  "culture": "Nostalgia for childhood summers is a beloved conversation theme.",
  "practice": [
   {
    "prompt": "Quand j'___ enfant, je jouais dehors.",
    "answer": "étais",
    "choices": [
     "étais",
     "ai été une fois",
     "suis hier"
    ]
   },
   {
    "prompt": "Il ___ quand nous sommes sortis.",
    "answer": "pleuvait",
    "choices": [
     "pleuvait",
     "a plu une fois de",
     "pleut hier"
    ]
   },
   {
    "prompt": "Chaque jour, elle ___ à pied.",
    "answer": "marchait",
    "choices": [
     "marchait",
     "a marché une fois",
     "marchera hier"
    ]
   }
  ]
 },
 {
  "id": "fr-grammar-07",
  "title": "Reflexive verbs",
  "level": "A2",
  "rule": "Se lever, se coucher: je me lève, elle se couche.",
  "why": "Daily routines are largely reflexive in French.",
  "examples": [
   {
    "text": "Je me lève à six heures.",
    "meaning": "I get up at six."
   },
   {
    "text": "Il se douche le soir.",
    "meaning": "He showers in the evening."
   },
   {
    "text": "Nous nous couchons tard.",
    "meaning": "We go to bed late."
   }
  ],
  "mistakes": [
   "Dropping the reflexive pronoun.",
   "Wrong pronoun for nous/vous."
  ],
  "culture": "Evening meals often start around eight in many homes.",
  "practice": [
   {
    "prompt": "Je ___ à sept heures.",
    "answer": "me réveille",
    "choices": [
     "me réveille",
     "se réveille",
     "réveille me"
    ]
   },
   {
    "prompt": "Elle ___ les cheveux.",
    "answer": "se lave",
    "choices": [
     "se lave",
     "me lave",
     "laver se"
    ]
   },
   {
    "prompt": "Nous ___ tôt.",
    "answer": "nous couchons",
    "choices": [
     "nous couchons",
     "se couchons",
     "couchons nous"
    ]
   }
  ]
 },
 {
  "id": "fr-grammar-08",
  "title": "Futur proche",
  "level": "A2",
  "rule": "Aller + infinitive expresses near future: je vais partir.",
  "why": "It is the everyday spoken future.",
  "examples": [
   {
    "text": "Je vais voyager demain.",
    "meaning": "I am going to travel tomorrow."
   },
   {
    "text": "Elle va téléphoner ce soir.",
    "meaning": "She is going to call tonight."
   },
   {
    "text": "Nous allons manger ensemble.",
    "meaning": "We are going to eat together."
   }
  ],
  "mistakes": [
   "Adding à before the infinitive.",
   "Confusing vais and veux."
  ],
  "culture": "Weekend plans often begin with 'on va...' among friends.",
  "practice": [
   {
    "prompt": "Je vais ___ demain.",
    "answer": "partir",
    "choices": [
     "partir",
     "pars",
     "parti"
    ]
   },
   {
    "prompt": "Elle va nous ___ .",
    "answer": "aider",
    "choices": [
     "aider",
     "aide",
     "aidée"
    ]
   },
   {
    "prompt": "Nous allons ___ ensemble.",
    "answer": "dîner",
    "choices": [
     "dîner",
     "dînons",
     "dîné"
    ]
   }
  ]
 },
 {
  "id": "fr-grammar-09",
  "title": "Subjunctive basics",
  "level": "B1",
  "rule": "After il faut que, vouloir que: il faut que tu viennes.",
  "why": "It marks necessity and desire, not fact.",
  "examples": [
   {
    "text": "Il faut que je parte.",
    "meaning": "I must leave."
   },
   {
    "text": "Je veux que tu sois heureux.",
    "meaning": "I want you to be happy."
   },
   {
    "text": "Bien qu'il pleuve, nous sortons.",
    "meaning": "Although it is raining, we go out."
   }
  ],
  "mistakes": [
   "Using indicative after il faut que.",
   "Overusing subjunctive after espérer."
  ],
  "culture": " 'Bon courage !' wishes strength before exams or work.",
  "practice": [
   {
    "prompt": "Il faut que tu ___ .",
    "answer": "viennes",
    "choices": [
     "viennes",
     "viens",
     "viendras sûr"
    ]
   },
   {
    "prompt": "Je veux qu'elle ___ là.",
    "answer": "soit",
    "choices": [
     "soit",
     "est",
     "sera sûr"
    ]
   },
   {
    "prompt": "Bien qu'il ___ froid, il sort.",
    "answer": "fasse",
    "choices": [
     "fasse",
     "fait",
     "fera sûr"
    ]
   }
  ]
 },
 {
  "id": "fr-grammar-10",
  "title": "Pronouns y and en",
  "level": "B1",
  "rule": "Y replaces à + place/thing; en replaces de + noun or quantity.",
  "why": "They make French concise and are unavoidable in natural speech.",
  "examples": [
   {
    "text": "J'y vais demain.",
    "meaning": "I am going there tomorrow."
   },
   {
    "text": "J'en veux deux.",
    "meaning": "I want two of them."
   },
   {
    "text": "Elle y pense souvent.",
    "meaning": "She thinks about it often."
   }
  ],
  "mistakes": [
   "Repeating the full noun every time.",
   "Confusing y and en."
  ],
  "culture": " 'On y va !' is the cheerful call to set off.",
  "practice": [
   {
    "prompt": "À Paris ? J'___ vais.",
    "answer": "y",
    "choices": [
     "y",
     "en",
     "le de"
    ]
   },
   {
    "prompt": "Des pommes ? J'___ veux trois.",
    "answer": "en",
    "choices": [
     "en",
     "y",
     "les de"
    ]
   },
   {
    "prompt": "Il pense à son travail ; il ___ pense.",
    "answer": "y",
    "choices": [
     "y",
     "en",
     "lui de"
    ]
   }
  ]
 },
 {
  "id": "fr-grammar-11",
  "title": "Conditionnel de politesse",
  "level": "B2",
  "rule": "Je voudrais and pourriez-vous soften requests.",
  "why": "Politeness in French leans heavily on conditional forms.",
  "examples": [
   {
    "text": "Je voudrais un café.",
    "meaning": "I would like a coffee."
   },
   {
    "text": "Pourriez-vous répéter ?",
    "meaning": "Could you repeat?"
   },
   {
    "text": "Avec plus de temps, je voyagerais.",
    "meaning": "With more time, I would travel."
   }
  ],
  "mistakes": [
   "Using je veux in shops, which sounds blunt.",
   "Confusing conditional and future endings."
  ],
  "culture": "In shops, greeting then 'je voudrais' is the courteous pattern.",
  "practice": [
   {
    "prompt": "Je ___ un thé, s'il vous plaît.",
    "answer": "voudrais",
    "choices": [
     "voudrais",
     "veux hier",
     "voudrai hier"
    ]
   },
   {
    "prompt": "___-vous m'aider ?",
    "answer": "Pourriez",
    "choices": [
     "Pourriez",
     "Pouvez hier",
     "Pourrez hier"
    ]
   },
   {
    "prompt": "Si j'avais le temps, je ___ .",
    "answer": "voyagerais",
    "choices": [
     "voyagerais",
     "voyage hier",
     "voyageai"
    ]
   }
  ]
 },
 {
  "id": "fr-grammar-12",
  "title": "Si clauses",
  "level": "C1",
  "rule": "Si + imparfait pairs with conditionnel: si j'avais le temps, je viendrais.",
  "why": "Hypotheses need matched tenses across clauses.",
  "examples": [
   {
    "text": "Si j'étais riche, j'aiderais ma famille.",
    "meaning": "If I were rich, I would help my family."
   },
   {
    "text": "Si tu étudies, tu réussiras.",
    "meaning": "If you study, you will succeed."
   },
   {
    "text": "Si elle avait appelé, je serais venu.",
    "meaning": "If she had called, I would have come."
   }
  ],
  "mistakes": [
   "Putting conditional directly after si.",
   "Mixing past hypothesis with present result."
  ],
  "culture": "Proverbs like 'Avec des si, on mettrait Paris en bouteille' mock endless hypotheses.",
  "practice": [
   {
    "prompt": "Si j'___ le temps, je viendrais.",
    "answer": "avais",
    "choices": [
     "avais",
     "aurais",
     "ai hier"
    ]
   },
   {
    "prompt": "Si tu étudies, tu ___ .",
    "answer": "réussiras",
    "choices": [
     "réussiras",
     "réussirais de",
     "réussissais hier"
    ]
   },
   {
    "prompt": "Si elle avait appelé, je ___ venu.",
    "answer": "serais",
    "choices": [
     "serais",
     "étais de",
     "suis hier"
    ]
   }
  ]
 }
],
  dialogues: [
 {
  "id": "fr-dialogue-01",
  "title": "At the Cafe",
  "scenario": "Ordering drinks",
  "level": "A1",
  "lines": [
   {
    "speaker": "Camille",
    "text": "Bonjour ! Que désirez-vous ?",
    "meaning": "Hello! What would you like?"
   },
   {
    "speaker": "Louis",
    "text": "Un café au lait, s'il vous plaît.",
    "meaning": "A coffee with milk, please."
   },
   {
    "speaker": "Camille",
    "text": "Autre chose ?",
    "meaning": "Anything else?"
   },
   {
    "speaker": "Louis",
    "text": "Un morceau de gâteau aussi, s'il vous plaît.",
    "meaning": "A piece of cake too, please."
   },
   {
    "speaker": "Camille",
    "text": "Voici. Bon appétit !",
    "meaning": "Here you are. Enjoy!"
   },
   {
    "speaker": "Louis",
    "text": "Merci beaucoup.",
    "meaning": "Thank you very much."
   }
  ]
 },
 {
  "id": "fr-dialogue-02",
  "title": "Asking Directions",
  "scenario": "Finding the station",
  "level": "A1",
  "lines": [
   {
    "speaker": "Camille",
    "text": "Excusez-moi, où est la gare ?",
    "meaning": "Excuse me, where is the station?"
   },
   {
    "speaker": "Louis",
    "text": "Allez tout droit, puis tournez à gauche.",
    "meaning": "Go straight, then turn left."
   },
   {
    "speaker": "Camille",
    "text": "C'est loin d'ici ?",
    "meaning": "Is it far from here?"
   },
   {
    "speaker": "Louis",
    "text": "Non, environ cinq minutes à pied.",
    "meaning": "No, about five minutes on foot."
   },
   {
    "speaker": "Camille",
    "text": "Merci pour votre aide.",
    "meaning": "Thank you for your help."
   },
   {
    "speaker": "Louis",
    "text": "De rien. Bon voyage !",
    "meaning": "You are welcome. Good trip!"
   }
  ]
 },
 {
  "id": "fr-dialogue-03",
  "title": "At the Hotel",
  "scenario": "Checking in",
  "level": "A2",
  "lines": [
   {
    "speaker": "Camille",
    "text": "Bonsoir, j'ai une réservation.",
    "meaning": "Good evening, I have a reservation."
   },
   {
    "speaker": "Louis",
    "text": "Votre nom, s'il vous plaît ?",
    "meaning": "Your name, please?"
   },
   {
    "speaker": "Camille",
    "text": "Ana Garcia, pour deux nuits.",
    "meaning": "Ana Garcia, for two nights."
   },
   {
    "speaker": "Louis",
    "text": "Voici votre clé, chambre douze.",
    "meaning": "Here is your key, room twelve."
   },
   {
    "speaker": "Camille",
    "text": "À quelle heure est le petit déjeuner ?",
    "meaning": "What time is breakfast?"
   },
   {
    "speaker": "Louis",
    "text": "De sept heures à dix heures. Bonne nuit !",
    "meaning": "From seven to ten. Sleep well!"
   }
  ]
 },
 {
  "id": "fr-dialogue-04",
  "title": "At the Market",
  "scenario": "Buying fruit",
  "level": "A2",
  "lines": [
   {
    "speaker": "Camille",
    "text": "Combien coûtent les pommes ?",
    "meaning": "How much are the apples?"
   },
   {
    "speaker": "Louis",
    "text": "Deux euros le kilo.",
    "meaning": "Two euros per kilo."
   },
   {
    "speaker": "Camille",
    "text": "Je prends un kilo, s'il vous plaît.",
    "meaning": "I will take one kilo, please."
   },
   {
    "speaker": "Louis",
    "text": "Autre chose aujourd'hui ?",
    "meaning": "Anything else today?"
   },
   {
    "speaker": "Camille",
    "text": "C'est tout, merci.",
    "meaning": "That is all, thank you."
   },
   {
    "speaker": "Louis",
    "text": "Voici votre monnaie.",
    "meaning": "Here is your change."
   }
  ]
 },
 {
  "id": "fr-dialogue-05",
  "title": "Making Plans",
  "scenario": "Weekend plans",
  "level": "A2",
  "lines": [
   {
    "speaker": "Camille",
    "text": "Que fais-tu ce week-end ?",
    "meaning": "What are you doing this weekend?"
   },
   {
    "speaker": "Louis",
    "text": "Je rends visite à ma sœur.",
    "meaning": "I am visiting my sister."
   },
   {
    "speaker": "Camille",
    "text": "Veux-tu dîner dimanche ?",
    "meaning": "Would you like to have dinner on Sunday?"
   },
   {
    "speaker": "Louis",
    "text": "Oui, ça semble merveilleux.",
    "meaning": "Yes, that sounds wonderful."
   },
   {
    "speaker": "Camille",
    "text": "On se retrouve à sept heures ?",
    "meaning": "Shall we meet at seven?"
   },
   {
    "speaker": "Louis",
    "text": "Parfait, à bientôt.",
    "meaning": "Perfect, see you then."
   }
  ]
 },
 {
  "id": "fr-dialogue-06",
  "title": "At the Doctor",
  "scenario": "Feeling ill",
  "level": "B1",
  "lines": [
   {
    "speaker": "Camille",
    "text": "Quel est le problème ?",
    "meaning": "What seems to be the problem?"
   },
   {
    "speaker": "Louis",
    "text": "J'ai mal à la tête depuis hier.",
    "meaning": "I have had a headache since yesterday."
   },
   {
    "speaker": "Camille",
    "text": "Avez-vous de la fièvre ?",
    "meaning": "Do you have a fever?"
   },
   {
    "speaker": "Louis",
    "text": "Un peu, et je me sens fatiguée.",
    "meaning": "A little, and I feel tired."
   },
   {
    "speaker": "Camille",
    "text": "Reposez-vous et buvez beaucoup d'eau.",
    "meaning": "Rest and drink plenty of water."
   },
   {
    "speaker": "Louis",
    "text": "Merci, docteur.",
    "meaning": "Thank you, doctor."
   }
  ]
 },
 {
  "id": "fr-dialogue-07",
  "title": "Job Interview",
  "scenario": "Talking about experience",
  "level": "B1",
  "lines": [
   {
    "speaker": "Camille",
    "text": "Parlez-moi de votre expérience.",
    "meaning": "Tell me about your experience."
   },
   {
    "speaker": "Louis",
    "text": "Je travaille dans la vente depuis trois ans.",
    "meaning": "I have worked in sales for three years."
   },
   {
    "speaker": "Camille",
    "text": "Pourquoi voulez-vous ce poste ?",
    "meaning": "Why do you want this job?"
   },
   {
    "speaker": "Louis",
    "text": "J'aime aider les clients à résoudre leurs problèmes.",
    "meaning": "I enjoy helping customers solve problems."
   },
   {
    "speaker": "Camille",
    "text": "Quand pourriez-vous commencer ?",
    "meaning": "When could you start?"
   },
   {
    "speaker": "Louis",
    "text": "Je pourrais commencer lundi prochain.",
    "meaning": "I could start next Monday."
   }
  ]
 },
 {
  "id": "fr-dialogue-08",
  "title": "Renting an Apartment",
  "scenario": "Viewing a flat",
  "level": "B2",
  "lines": [
   {
    "speaker": "Camille",
    "text": "L'appartement a deux chambres.",
    "meaning": "The apartment has two bedrooms."
   },
   {
    "speaker": "Louis",
    "text": "La cuisine est-elle incluse ?",
    "meaning": "Is the kitchen included?"
   },
   {
    "speaker": "Camille",
    "text": "Oui, et il y a un petit balcon.",
    "meaning": "Yes, and there is a small balcony."
   },
   {
    "speaker": "Louis",
    "text": "Combien est le loyer mensuel ?",
    "meaning": "How much is the monthly rent?"
   },
   {
    "speaker": "Camille",
    "text": "Huit cents, charges comprises.",
    "meaning": "Eight hundred, utilities included."
   },
   {
    "speaker": "Louis",
    "text": "Quand puis-je emménager ?",
    "meaning": "When can I move in?"
   }
  ]
 }
],
  stories: [
 {
  "id": "fr-story-01",
  "title": "The Lost Key",
  "level": "A1",
  "paragraphs": [
   {
    "text": "Maria rentre à la maison après l'école.",
    "meaning": "Maria walks home after school."
   },
   {
    "text": "Elle cherche dans son sac, mais sa clé n'y est pas.",
    "meaning": "She looks in her bag, but her key is not there."
   },
   {
    "text": "Sa voisine ouvre la porte avec un sourire.",
    "meaning": "Her neighbor opens the door with a smile."
   },
   {
    "text": "Maria dit merci et boit un thé chaud.",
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
  "id": "fr-story-02",
  "title": "A Trip to the Sea",
  "level": "A2",
  "paragraphs": [
   {
    "text": "L'été dernier, Tomas a voyagé à la mer avec sa famille.",
    "meaning": "Last summer, Tomas traveled to the sea with his family."
   },
   {
    "text": "Ils nageaient chaque matin et mangeaient du poisson frais.",
    "meaning": "They swam every morning and ate fresh fish."
   },
   {
    "text": "Un soir, une tempête est arrivée soudainement.",
    "meaning": "One evening, a storm arrived suddenly."
   },
   {
    "text": "Ils ont regardé la pluie depuis un petit café et ont ri.",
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
  "id": "fr-story-03",
  "title": "The Old Library",
  "level": "B1",
  "paragraphs": [
   {
    "text": "Au centre de la ville se trouvait une vieille bibliothèque.",
    "meaning": "In the center of the city stood an old library."
   },
   {
    "text": "Chaque samedi, Elena y lisait des histoires aux enfants.",
    "meaning": "Every Saturday, Elena read stories to children there."
   },
   {
    "text": "Un jour, elle a trouvé une lettre dans un livre oublié.",
    "meaning": "One day she found a letter inside a forgotten book."
   },
   {
    "text": "La lettre remerciait les lecteurs qui gardent les histoires vivantes.",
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
  "id": "fr-story-04",
  "title": "The Mountain Guide",
  "level": "B2",
  "paragraphs": [
   {
    "text": "Pendant vingt ans, Yusuf a guidé des voyageurs dans les montagnes.",
    "meaning": "For twenty years, Yusuf guided travelers across the mountains."
   },
   {
    "text": "Il connaissait chaque chemin, rivière et refuge par cœur.",
    "meaning": "He knew every path, river, and shelter by heart."
   },
   {
    "text": "Quand le brouillard a couvert le sentier, il a fait confiance à sa mémoire.",
    "meaning": "When fog covered the trail, he trusted his memory."
   },
   {
    "text": "Sa voix calme a ramené tout le monde à la maison en sécurité.",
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
  "verb": "parler",
  "meaning": "to speak",
  "tense": "present",
  "forms": [
   {
    "person": "je",
    "form": "parle"
   },
   {
    "person": "tu",
    "form": "parles"
   },
   {
    "person": "il/elle",
    "form": "parle"
   },
   {
    "person": "nous",
    "form": "parlons"
   },
   {
    "person": "vous",
    "form": "parlez"
   },
   {
    "person": "ils/elles",
    "form": "parlent"
   }
  ]
 },
 {
  "verb": "manger",
  "meaning": "to eat",
  "tense": "present",
  "forms": [
   {
    "person": "je",
    "form": "mange"
   },
   {
    "person": "tu",
    "form": "manges"
   },
   {
    "person": "il/elle",
    "form": "mange"
   },
   {
    "person": "nous",
    "form": "mangeons"
   },
   {
    "person": "vous",
    "form": "mangez"
   },
   {
    "person": "ils/elles",
    "form": "mangent"
   }
  ]
 },
 {
  "verb": "être",
  "meaning": "to be",
  "tense": "present",
  "forms": [
   {
    "person": "je",
    "form": "suis"
   },
   {
    "person": "tu",
    "form": "es"
   },
   {
    "person": "il/elle",
    "form": "est"
   },
   {
    "person": "nous",
    "form": "sommes"
   },
   {
    "person": "vous",
    "form": "êtes"
   },
   {
    "person": "ils/elles",
    "form": "sont"
   }
  ]
 },
 {
  "verb": "avoir",
  "meaning": "to have",
  "tense": "present",
  "forms": [
   {
    "person": "je",
    "form": "ai"
   },
   {
    "person": "tu",
    "form": "as"
   },
   {
    "person": "il/elle",
    "form": "a"
   },
   {
    "person": "nous",
    "form": "avons"
   },
   {
    "person": "vous",
    "form": "avez"
   },
   {
    "person": "ils/elles",
    "form": "ont"
   }
  ]
 },
 {
  "verb": "aller",
  "meaning": "to go",
  "tense": "present",
  "forms": [
   {
    "person": "je",
    "form": "vais"
   },
   {
    "person": "tu",
    "form": "vas"
   },
   {
    "person": "il/elle",
    "form": "va"
   },
   {
    "person": "nous",
    "form": "allons"
   },
   {
    "person": "vous",
    "form": "allez"
   },
   {
    "person": "ils/elles",
    "form": "vont"
   }
  ]
 },
 {
  "verb": "faire",
  "meaning": "to do/make",
  "tense": "present",
  "forms": [
   {
    "person": "je",
    "form": "fais"
   },
   {
    "person": "tu",
    "form": "fais"
   },
   {
    "person": "il/elle",
    "form": "fait"
   },
   {
    "person": "nous",
    "form": "faisons"
   },
   {
    "person": "vous",
    "form": "faites"
   },
   {
    "person": "ils/elles",
    "form": "font"
   }
  ]
 },
 {
  "verb": "pouvoir",
  "meaning": "to be able",
  "tense": "present",
  "forms": [
   {
    "person": "je",
    "form": "peux"
   },
   {
    "person": "tu",
    "form": "peux"
   },
   {
    "person": "il/elle",
    "form": "peut"
   },
   {
    "person": "nous",
    "form": "pouvons"
   },
   {
    "person": "vous",
    "form": "pouvez"
   },
   {
    "person": "ils/elles",
    "form": "peuvent"
   }
  ]
 },
 {
  "verb": "parler",
  "meaning": "to speak",
  "tense": "passé composé",
  "forms": [
   {
    "person": "je",
    "form": "ai parlé"
   },
   {
    "person": "tu",
    "form": "as parlé"
   },
   {
    "person": "il/elle",
    "form": "a parlé"
   },
   {
    "person": "nous",
    "form": "avons parlé"
   },
   {
    "person": "vous",
    "form": "avez parlé"
   },
   {
    "person": "ils/elles",
    "form": "ont parlé"
   }
  ]
 },
 {
  "verb": "vouloir",
  "meaning": "to want",
  "tense": "present",
  "forms": [
   {
    "person": "je",
    "form": "veux"
   },
   {
    "person": "tu",
    "form": "veux"
   },
   {
    "person": "il/elle",
    "form": "veut"
   },
   {
    "person": "nous",
    "form": "voulons"
   },
   {
    "person": "vous",
    "form": "voulez"
   },
   {
    "person": "ils/elles",
    "form": "veulent"
   }
  ]
 }
],
  scriptItems: [
 {
  "char": "à",
  "roman": "a",
  "sound": "a as in father",
  "example": "là (there)"
 },
 {
  "char": "é",
  "roman": "é",
  "sound": "ay as in day",
  "example": "café (coffee)"
 },
 {
  "char": "è",
  "roman": "è",
  "sound": "e as in met",
  "example": "père (father)"
 },
 {
  "char": "ê",
  "roman": "ê",
  "sound": "e as in met, longer",
  "example": "forêt (forest)"
 },
 {
  "char": "ç",
  "roman": "s",
  "sound": "s before a/o/u",
  "example": "garçon (boy)"
 },
 {
  "char": "œ",
  "roman": "eu",
  "sound": "eu like er in her",
  "example": "cœur (heart)"
 },
 {
  "char": "u",
  "roman": "u",
  "sound": "rounded ee, lips pursed",
  "example": "tu (you)"
 },
 {
  "char": "ou",
  "roman": "oo",
  "sound": "oo as in flute",
  "example": "nous (we)"
 },
 {
  "char": "on",
  "roman": "on",
  "sound": "nasal on",
  "example": "bon (good)"
 },
 {
  "char": "an",
  "roman": "an",
  "sound": "nasal an",
  "example": "enfant (child)"
 },
 {
  "char": "in",
  "roman": "in",
  "sound": "nasal in",
  "example": "vin (wine)"
 },
 {
  "char": "gn",
  "roman": "ny",
  "sound": "ny as in canyon",
  "example": "montagne (mountain)"
 }
],
  culture: [
 {
  "title": "La bise",
  "body": "Friends and family often greet with cheek kisses; the number varies by region. A handshake suits formal settings."
 },
 {
  "title": "Meals as ritual",
  "body": "Meals are social events. Courses arrive in order, and bread accompanies almost everything."
 },
 {
  "title": "Tu and vous",
  "body": "Vous signals respect or distance; tu is for friends, family and children. Wait to be invited to switch."
 },
 {
  "title": "Regional pride",
  "body": "From Brittany to Provence, regions guard food, accents and traditions with affection."
 },
 {
  "title": "Laïcité",
  "body": "France's secular principle shapes public institutions and school life."
 },
 {
  "title": "Café culture",
  "body": "Terrace cafés are living rooms of the city, ideal for people-watching over an espresso."
 }
],
};
export default fr;
