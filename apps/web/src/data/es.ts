// Verbalyx Spanish (es) content pack. Compact tuple rows are mapped to typed objects below.
import type { LanguagePack, Vocab, Phrase } from './types';

// [id, word, roman, meaning, pos, level, example, exampleEn, category]
type VocabRow = [string, string, string, string, string, string, string, string, string];
const vocabRows: VocabRow[] = [
  ["es-vocab-greetings-01", "hola", "", "hello", "interjection", "A1", "Digo «hola».", "I say \"hello\".", "greetings"],
  ["es-vocab-greetings-02", "adiós", "", "goodbye", "interjection", "A1", "Digo «adiós».", "I say \"goodbye\".", "greetings"],
  ["es-vocab-greetings-03", "por favor", "", "please", "interjection", "A1", "Digo «por favor».", "I say \"please\".", "greetings"],
  ["es-vocab-greetings-04", "gracias", "", "thank you", "interjection", "A1", "Digo «gracias».", "I say \"thank you\".", "greetings"],
  ["es-vocab-greetings-05", "sí", "", "yes", "interjection", "A2", "Digo «sí».", "I say \"yes\".", "greetings"],
  ["es-vocab-greetings-06", "no", "", "no", "interjection", "A2", "Digo «no».", "I say \"no\".", "greetings"],
  ["es-vocab-greetings-07", "lo siento", "", "sorry", "interjection", "A2", "Digo «lo siento».", "I say \"sorry\".", "greetings"],
  ["es-vocab-greetings-08", "perdón", "", "excuse me", "interjection", "B1", "Digo «perdón».", "I say \"excuse me\".", "greetings"],
  ["es-vocab-greetings-09", "buenos días", "", "good morning", "interjection", "B1", "Digo «buenos días».", "I say \"good morning\".", "greetings"],
  ["es-vocab-greetings-10", "buenas noches", "", "good night", "interjection", "B2", "Digo «buenas noches».", "I say \"good night\".", "greetings"],
  ["es-vocab-greetings-11", "bienvenido", "", "welcome", "interjection", "B2", "Digo «bienvenido».", "I say \"welcome\".", "greetings"],
  ["es-vocab-greetings-12", "hasta luego", "", "see you later", "interjection", "C1", "Digo «hasta luego».", "I say \"see you later\".", "greetings"],
  ["es-vocab-food-01", "el agua", "", "water", "noun", "A1", "Quiero el agua.", "I want the water.", "food"],
  ["es-vocab-food-02", "el pan", "", "bread", "noun", "A1", "Quiero el pan.", "I want the bread.", "food"],
  ["es-vocab-food-03", "el arroz", "", "rice", "noun", "A1", "Quiero el arroz.", "I want the rice.", "food"],
  ["es-vocab-food-04", "el café", "", "coffee", "noun", "A1", "Quiero el café.", "I want the coffee.", "food"],
  ["es-vocab-food-05", "el té", "", "tea", "noun", "A1", "Quiero el té.", "I want the tea.", "food"],
  ["es-vocab-food-06", "la leche", "", "milk", "noun", "A1", "Quiero la leche.", "I want the milk.", "food"],
  ["es-vocab-food-07", "el queso", "", "cheese", "noun", "A1", "Quiero el queso.", "I want the cheese.", "food"],
  ["es-vocab-food-08", "el huevo", "", "egg", "noun", "A1", "Quiero el huevo.", "I want the egg.", "food"],
  ["es-vocab-food-09", "la manzana", "", "apple", "noun", "A1", "Quiero la manzana.", "I want the apple.", "food"],
  ["es-vocab-food-10", "el plátano", "", "banana", "noun", "A1", "Quiero el plátano.", "I want the banana.", "food"],
  ["es-vocab-food-11", "la naranja", "", "orange", "noun", "A2", "Quiero la naranja.", "I want the orange.", "food"],
  ["es-vocab-food-12", "el pollo", "", "chicken", "noun", "A2", "Quiero el pollo.", "I want the chicken.", "food"],
  ["es-vocab-food-13", "el pescado", "", "fish", "noun", "A2", "Quiero el pescado.", "I want the fish.", "food"],
  ["es-vocab-food-14", "la carne", "", "meat", "noun", "A2", "Quiero la carne.", "I want the meat.", "food"],
  ["es-vocab-food-15", "la sopa", "", "soup", "noun", "A2", "Quiero la sopa.", "I want the soup.", "food"],
  ["es-vocab-food-16", "la ensalada", "", "salad", "noun", "A2", "Quiero la ensalada.", "I want the salad.", "food"],
  ["es-vocab-food-17", "el pastel", "", "cake", "noun", "A2", "Quiero el pastel.", "I want the cake.", "food"],
  ["es-vocab-food-18", "el azúcar", "", "sugar", "noun", "B1", "Quiero el azúcar.", "I want the sugar.", "food"],
  ["es-vocab-food-19", "la sal", "", "salt", "noun", "B1", "Quiero la sal.", "I want the salt.", "food"],
  ["es-vocab-food-20", "la verdura", "", "vegetable", "noun", "B1", "Quiero la verdura.", "I want the vegetable.", "food"],
  ["es-vocab-food-21", "la fruta", "", "fruit", "noun", "B1", "Quiero la fruta.", "I want the fruit.", "food"],
  ["es-vocab-food-22", "el desayuno", "", "breakfast", "noun", "B1", "Quiero el desayuno.", "I want the breakfast.", "food"],
  ["es-vocab-food-23", "el almuerzo", "", "lunch", "noun", "B2", "Quiero el almuerzo.", "I want the lunch.", "food"],
  ["es-vocab-food-24", "la cena", "", "dinner", "noun", "B2", "Quiero la cena.", "I want the dinner.", "food"],
  ["es-vocab-food-25", "el restaurante", "", "restaurant", "noun", "B2", "Quiero el restaurante.", "I want the restaurant.", "food"],
  ["es-vocab-food-26", "el menú", "", "menu", "noun", "B2", "Quiero el menú.", "I want the menu.", "food"],
  ["es-vocab-food-27", "la cuenta", "", "bill", "noun", "C1", "Quiero la cuenta.", "I want the bill.", "food"],
  ["es-vocab-food-28", "delicioso", "", "delicious", "adjective", "C1", "Es muy delicioso.", "It is very delicious.", "food"],
  ["es-vocab-travel-01", "el aeropuerto", "", "airport", "noun", "A1", "Aquí está el aeropuerto.", "Here is the airport.", "travel"],
  ["es-vocab-travel-02", "el tren", "", "train", "noun", "A1", "Aquí está el tren.", "Here is the train.", "travel"],
  ["es-vocab-travel-03", "el autobús", "", "bus", "noun", "A1", "Aquí está el autobús.", "Here is the bus.", "travel"],
  ["es-vocab-travel-04", "el coche", "", "car", "noun", "A1", "Aquí está el coche.", "Here is the car.", "travel"],
  ["es-vocab-travel-05", "el billete", "", "ticket", "noun", "A1", "Aquí está el billete.", "Here is the ticket.", "travel"],
  ["es-vocab-travel-06", "el hotel", "", "hotel", "noun", "A1", "Aquí está el hotel.", "Here is the hotel.", "travel"],
  ["es-vocab-travel-07", "la calle", "", "street", "noun", "A1", "Aquí está la calle.", "Here is the street.", "travel"],
  ["es-vocab-travel-08", "la ciudad", "", "city", "noun", "A1", "Aquí está la ciudad.", "Here is the city.", "travel"],
  ["es-vocab-travel-09", "el mapa", "", "map", "noun", "A1", "Aquí está el mapa.", "Here is the map.", "travel"],
  ["es-vocab-travel-10", "el pasaporte", "", "passport", "noun", "A2", "Aquí está el pasaporte.", "Here is the passport.", "travel"],
  ["es-vocab-travel-11", "el equipaje", "", "luggage", "noun", "A2", "Aquí está el equipaje.", "Here is the luggage.", "travel"],
  ["es-vocab-travel-12", "la estación", "", "station", "noun", "A2", "Aquí está la estación.", "Here is the station.", "travel"],
  ["es-vocab-travel-13", "la playa", "", "beach", "noun", "A2", "Aquí está la playa.", "Here is the beach.", "travel"],
  ["es-vocab-travel-14", "el puente", "", "bridge", "noun", "A2", "Aquí está el puente.", "Here is the bridge.", "travel"],
  ["es-vocab-travel-15", "el mercado", "", "market", "noun", "B1", "Aquí está el mercado.", "Here is the market.", "travel"],
  ["es-vocab-travel-16", "el museo", "", "museum", "noun", "B1", "Aquí está el museo.", "Here is the museum.", "travel"],
  ["es-vocab-travel-17", "el parque", "", "park", "noun", "B1", "Aquí está el parque.", "Here is the park.", "travel"],
  ["es-vocab-travel-18", "el taxi", "", "taxi", "noun", "B1", "Aquí está el taxi.", "Here is the taxi.", "travel"],
  ["es-vocab-travel-19", "la bicicleta", "", "bicycle", "noun", "B1", "Aquí está la bicicleta.", "Here is the bicycle.", "travel"],
  ["es-vocab-travel-20", "el barco", "", "boat", "noun", "B2", "Aquí está el barco.", "Here is the boat.", "travel"],
  ["es-vocab-travel-21", "el viaje", "", "journey", "noun", "B2", "Aquí está el viaje.", "Here is the journey.", "travel"],
  ["es-vocab-travel-22", "la isla", "", "island", "noun", "B2", "Aquí está la isla.", "Here is the island.", "travel"],
  ["es-vocab-travel-23", "el pueblo", "", "village", "noun", "C1", "Aquí está el pueblo.", "Here is the village.", "travel"],
  ["es-vocab-travel-24", "la frontera", "", "border", "noun", "C1", "Aquí está la frontera.", "Here is the border.", "travel"],
  ["es-vocab-family-01", "la madre", "", "mother", "noun", "A1", "Aquí está la madre.", "Here is the mother.", "family"],
  ["es-vocab-family-02", "el padre", "", "father", "noun", "A1", "Aquí está el padre.", "Here is the father.", "family"],
  ["es-vocab-family-03", "la hermana", "", "sister", "noun", "A1", "Aquí está la hermana.", "Here is the sister.", "family"],
  ["es-vocab-family-04", "el hermano", "", "brother", "noun", "A1", "Aquí está el hermano.", "Here is the brother.", "family"],
  ["es-vocab-family-05", "el niño", "", "child", "noun", "A1", "Aquí está el niño.", "Here is the child.", "family"],
  ["es-vocab-family-06", "la hija", "", "daughter", "noun", "A1", "Aquí está la hija.", "Here is the daughter.", "family"],
  ["es-vocab-family-07", "el hijo", "", "son", "noun", "A2", "Aquí está el hijo.", "Here is the son.", "family"],
  ["es-vocab-family-08", "la abuela", "", "grandmother", "noun", "A2", "Aquí está la abuela.", "Here is the grandmother.", "family"],
  ["es-vocab-family-09", "el abuelo", "", "grandfather", "noun", "A2", "Aquí está el abuelo.", "Here is the grandfather.", "family"],
  ["es-vocab-family-10", "el marido", "", "husband", "noun", "A2", "Aquí está el marido.", "Here is the husband.", "family"],
  ["es-vocab-family-11", "la esposa", "", "wife", "noun", "A2", "Aquí está la esposa.", "Here is the wife.", "family"],
  ["es-vocab-family-12", "el amigo", "", "friend", "noun", "B1", "Aquí está el amigo.", "Here is the friend.", "family"],
  ["es-vocab-family-13", "la familia", "", "family", "noun", "B1", "Aquí está la familia.", "Here is the family.", "family"],
  ["es-vocab-family-14", "el bebé", "", "baby", "noun", "B1", "Aquí está el bebé.", "Here is the baby.", "family"],
  ["es-vocab-family-15", "el tío", "", "uncle", "noun", "B2", "Aquí está el tío.", "Here is the uncle.", "family"],
  ["es-vocab-family-16", "la tía", "", "aunt", "noun", "B2", "Aquí está la tía.", "Here is the aunt.", "family"],
  ["es-vocab-family-17", "el primo", "", "cousin", "noun", "C1", "Aquí está el primo.", "Here is the cousin.", "family"],
  ["es-vocab-family-18", "el vecino", "", "neighbor", "noun", "C1", "Aquí está el vecino.", "Here is the neighbor.", "family"],
  ["es-vocab-work-01", "el trabajo", "", "job", "noun", "A1", "Aquí está el trabajo.", "Here is the job.", "work"],
  ["es-vocab-work-02", "la oficina", "", "office", "noun", "A1", "Aquí está la oficina.", "Here is the office.", "work"],
  ["es-vocab-work-03", "el profesor", "", "teacher", "noun", "A1", "Aquí está el profesor.", "Here is the teacher.", "work"],
  ["es-vocab-work-04", "el médico", "", "doctor", "noun", "A1", "Aquí está el médico.", "Here is the doctor.", "work"],
  ["es-vocab-work-05", "el estudiante", "", "student", "noun", "A1", "Aquí está el estudiante.", "Here is the student.", "work"],
  ["es-vocab-work-06", "el ingeniero", "", "engineer", "noun", "A1", "Aquí está el ingeniero.", "Here is the engineer.", "work"],
  ["es-vocab-work-07", "la reunión", "", "meeting", "noun", "A1", "Aquí está la reunión.", "Here is the meeting.", "work"],
  ["es-vocab-work-08", "la computadora", "", "computer", "noun", "A2", "Aquí está la computadora.", "Here is the computer.", "work"],
  ["es-vocab-work-09", "el teléfono", "", "phone", "noun", "A2", "Aquí está el teléfono.", "Here is the phone.", "work"],
  ["es-vocab-work-10", "el correo electrónico", "", "email", "noun", "A2", "Aquí está el correo electrónico.", "Here is the email.", "work"],
  ["es-vocab-work-11", "el dinero", "", "money", "noun", "A2", "Aquí está el dinero.", "Here is the money.", "work"],
  ["es-vocab-work-12", "el precio", "", "price", "noun", "A2", "Aquí está el precio.", "Here is the price.", "work"],
  ["es-vocab-work-13", "la tienda", "", "shop", "noun", "B1", "Aquí está la tienda.", "Here is the shop.", "work"],
  ["es-vocab-work-14", "el banco", "", "bank", "noun", "B1", "Aquí está el banco.", "Here is the bank.", "work"],
  ["es-vocab-work-15", "la escuela", "", "school", "noun", "B1", "Aquí está la escuela.", "Here is the school.", "work"],
  ["es-vocab-work-16", "la universidad", "", "university", "noun", "B1", "Aquí está la universidad.", "Here is the university.", "work"],
  ["es-vocab-work-17", "el libro", "", "book", "noun", "B2", "Aquí está el libro.", "Here is the book.", "work"],
  ["es-vocab-work-18", "la pregunta", "", "question", "noun", "B2", "Aquí está la pregunta.", "Here is the question.", "work"],
  ["es-vocab-work-19", "la respuesta", "", "answer", "noun", "C1", "Aquí está la respuesta.", "Here is the answer.", "work"],
  ["es-vocab-work-20", "el proyecto", "", "project", "noun", "C1", "Aquí está el proyecto.", "Here is the project.", "work"],
  ["es-vocab-time-01", "hoy", "", "today", "noun", "A1", "Es hoy.", "It is today.", "time"],
  ["es-vocab-time-02", "mañana", "", "tomorrow", "noun", "A1", "Es mañana.", "It is tomorrow.", "time"],
  ["es-vocab-time-03", "ayer", "", "yesterday", "noun", "A1", "Es ayer.", "It is yesterday.", "time"],
  ["es-vocab-time-04", "el día", "", "day", "noun", "A1", "Es el día.", "It is the day.", "time"],
  ["es-vocab-time-05", "la semana", "", "week", "noun", "A1", "Es la semana.", "It is the week.", "time"],
  ["es-vocab-time-06", "el mes", "", "month", "noun", "A1", "Es el mes.", "It is the month.", "time"],
  ["es-vocab-time-07", "el año", "", "year", "noun", "A2", "Es el año.", "It is the year.", "time"],
  ["es-vocab-time-08", "la mañana", "", "morning", "noun", "A2", "Es la mañana.", "It is the morning.", "time"],
  ["es-vocab-time-09", "la tarde", "", "evening", "noun", "A2", "Es la tarde.", "It is the evening.", "time"],
  ["es-vocab-time-10", "la noche", "", "night", "noun", "A2", "Es la noche.", "It is the night.", "time"],
  ["es-vocab-time-11", "la hora", "", "hour", "noun", "A2", "Es la hora.", "It is the hour.", "time"],
  ["es-vocab-time-12", "el minuto", "", "minute", "noun", "B1", "Es el minuto.", "It is the minute.", "time"],
  ["es-vocab-time-13", "el fin de semana", "", "weekend", "noun", "B1", "Es el fin de semana.", "It is the weekend.", "time"],
  ["es-vocab-time-14", "la estación", "", "season", "noun", "B1", "Es la estación.", "It is the season.", "time"],
  ["es-vocab-time-15", "el cumpleaños", "", "birthday", "noun", "B2", "Es el cumpleaños.", "It is the birthday.", "time"],
  ["es-vocab-time-16", "las vacaciones", "", "holiday", "noun", "B2", "Es las vacaciones.", "It is the holiday.", "time"],
  ["es-vocab-time-17", "el calendario", "", "calendar", "noun", "C1", "Es el calendario.", "It is the calendar.", "time"],
  ["es-vocab-time-18", "el futuro", "", "future", "noun", "C1", "Es el futuro.", "It is the future.", "time"],
  ["es-vocab-nature-01", "el sol", "", "sun", "noun", "A1", "Aquí está el sol.", "Here is the sun.", "nature"],
  ["es-vocab-nature-02", "la luna", "", "moon", "noun", "A1", "Aquí está la luna.", "Here is the moon.", "nature"],
  ["es-vocab-nature-03", "la estrella", "", "star", "noun", "A1", "Aquí está la estrella.", "Here is the star.", "nature"],
  ["es-vocab-nature-04", "el mar", "", "sea", "noun", "A1", "Aquí está el mar.", "Here is the sea.", "nature"],
  ["es-vocab-nature-05", "el río", "", "river", "noun", "A1", "Aquí está el río.", "Here is the river.", "nature"],
  ["es-vocab-nature-06", "el árbol", "", "tree", "noun", "A1", "Aquí está el árbol.", "Here is the tree.", "nature"],
  ["es-vocab-nature-07", "la flor", "", "flower", "noun", "A1", "Aquí está la flor.", "Here is the flower.", "nature"],
  ["es-vocab-nature-08", "la lluvia", "", "rain", "noun", "A2", "Aquí está la lluvia.", "Here is the rain.", "nature"],
  ["es-vocab-nature-09", "la nieve", "", "snow", "noun", "A2", "Aquí está la nieve.", "Here is the snow.", "nature"],
  ["es-vocab-nature-10", "el viento", "", "wind", "noun", "A2", "Aquí está el viento.", "Here is the wind.", "nature"],
  ["es-vocab-nature-11", "el fuego", "", "fire", "noun", "A2", "Aquí está el fuego.", "Here is the fire.", "nature"],
  ["es-vocab-nature-12", "la tierra", "", "earth", "noun", "A2", "Aquí está la tierra.", "Here is the earth.", "nature"],
  ["es-vocab-nature-13", "el cielo", "", "sky", "noun", "B1", "Aquí está el cielo.", "Here is the sky.", "nature"],
  ["es-vocab-nature-14", "el animal", "", "animal", "noun", "B1", "Aquí está el animal.", "Here is the animal.", "nature"],
  ["es-vocab-nature-15", "el perro", "", "dog", "noun", "B1", "Aquí está el perro.", "Here is the dog.", "nature"],
  ["es-vocab-nature-16", "el gato", "", "cat", "noun", "B1", "Aquí está el gato.", "Here is the cat.", "nature"],
  ["es-vocab-nature-17", "el pájaro", "", "bird", "noun", "B2", "Aquí está el pájaro.", "Here is the bird.", "nature"],
  ["es-vocab-nature-18", "el bosque", "", "forest", "noun", "B2", "Aquí está el bosque.", "Here is the forest.", "nature"],
  ["es-vocab-nature-19", "el jardín", "", "garden", "noun", "C1", "Aquí está el jardín.", "Here is the garden.", "nature"],
  ["es-vocab-nature-20", "el tiempo", "", "weather", "noun", "C1", "Aquí está el tiempo.", "Here is the weather.", "nature"],
  ["es-vocab-body-01", "la cabeza", "", "head", "noun", "A1", "Aquí está la cabeza.", "Here is the head.", "body"],
  ["es-vocab-body-02", "el ojo", "", "eye", "noun", "A1", "Aquí está el ojo.", "Here is the eye.", "body"],
  ["es-vocab-body-03", "la oreja", "", "ear", "noun", "A1", "Aquí está la oreja.", "Here is the ear.", "body"],
  ["es-vocab-body-04", "la nariz", "", "nose", "noun", "A1", "Aquí está la nariz.", "Here is the nose.", "body"],
  ["es-vocab-body-05", "la boca", "", "mouth", "noun", "A1", "Aquí está la boca.", "Here is the mouth.", "body"],
  ["es-vocab-body-06", "la mano", "", "hand", "noun", "A1", "Aquí está la mano.", "Here is the hand.", "body"],
  ["es-vocab-body-07", "la pierna", "", "leg", "noun", "A2", "Aquí está la pierna.", "Here is the leg.", "body"],
  ["es-vocab-body-08", "el corazón", "", "heart", "noun", "A2", "Aquí está el corazón.", "Here is the heart.", "body"],
  ["es-vocab-body-09", "el pelo", "", "hair", "noun", "A2", "Aquí está el pelo.", "Here is the hair.", "body"],
  ["es-vocab-body-10", "la cara", "", "face", "noun", "A2", "Aquí está la cara.", "Here is the face.", "body"],
  ["es-vocab-body-11", "el brazo", "", "arm", "noun", "A2", "Aquí está el brazo.", "Here is the arm.", "body"],
  ["es-vocab-body-12", "la espalda", "", "back", "noun", "B1", "Aquí está la espalda.", "Here is the back.", "body"],
  ["es-vocab-body-13", "el diente", "", "tooth", "noun", "B1", "Aquí está el diente.", "Here is the tooth.", "body"],
  ["es-vocab-body-14", "el cuello", "", "neck", "noun", "B1", "Aquí está el cuello.", "Here is the neck.", "body"],
  ["es-vocab-body-15", "el dedo", "", "finger", "noun", "B2", "Aquí está el dedo.", "Here is the finger.", "body"],
  ["es-vocab-body-16", "la piel", "", "skin", "noun", "B2", "Aquí está la piel.", "Here is the skin.", "body"],
  ["es-vocab-body-17", "el hueso", "", "bone", "noun", "C1", "Aquí está el hueso.", "Here is the bone.", "body"],
  ["es-vocab-body-18", "la salud", "", "health", "noun", "C1", "Aquí está la salud.", "Here is the health.", "body"],
  ["es-vocab-emotions-01", "la felicidad", "", "happiness", "noun", "A1", "Siento la felicidad.", "I feel happiness.", "emotions"],
  ["es-vocab-emotions-02", "la tristeza", "", "sadness", "noun", "A1", "Siento la tristeza.", "I feel sadness.", "emotions"],
  ["es-vocab-emotions-03", "el enojo", "", "anger", "noun", "A1", "Siento el enojo.", "I feel anger.", "emotions"],
  ["es-vocab-emotions-04", "el cansancio", "", "tiredness", "noun", "A1", "Siento el cansancio.", "I feel tiredness.", "emotions"],
  ["es-vocab-emotions-05", "el hambre", "", "hunger", "noun", "A1", "Siento el hambre.", "I feel hunger.", "emotions"],
  ["es-vocab-emotions-06", "la sed", "", "thirst", "noun", "A2", "Siento la sed.", "I feel thirst.", "emotions"],
  ["es-vocab-emotions-07", "el miedo", "", "fear", "noun", "A2", "Siento el miedo.", "I feel fear.", "emotions"],
  ["es-vocab-emotions-08", "el amor", "", "love", "noun", "A2", "Siento el amor.", "I feel love.", "emotions"],
  ["es-vocab-emotions-09", "la esperanza", "", "hope", "noun", "B1", "Siento la esperanza.", "I feel hope.", "emotions"],
  ["es-vocab-emotions-10", "la alegría", "", "joy", "noun", "B1", "Siento la alegría.", "I feel joy.", "emotions"],
  ["es-vocab-emotions-11", "el valor", "", "courage", "noun", "B1", "Siento el valor.", "I feel courage.", "emotions"],
  ["es-vocab-emotions-12", "la calma", "", "calm", "noun", "B2", "Siento la calma.", "I feel calm.", "emotions"],
  ["es-vocab-emotions-13", "el orgullo", "", "pride", "noun", "B2", "Siento el orgullo.", "I feel pride.", "emotions"],
  ["es-vocab-emotions-14", "la soledad", "", "loneliness", "noun", "C1", "Siento la soledad.", "I feel loneliness.", "emotions"],
  ["es-vocab-home-01", "la casa", "", "house", "noun", "A1", "Aquí está la casa.", "Here is the house.", "home"],
  ["es-vocab-home-02", "la habitación", "", "room", "noun", "A1", "Aquí está la habitación.", "Here is the room.", "home"],
  ["es-vocab-home-03", "la cocina", "", "kitchen", "noun", "A1", "Aquí está la cocina.", "Here is the kitchen.", "home"],
  ["es-vocab-home-04", "el baño", "", "bathroom", "noun", "A1", "Aquí está el baño.", "Here is the bathroom.", "home"],
  ["es-vocab-home-05", "la cama", "", "bed", "noun", "A1", "Aquí está la cama.", "Here is the bed.", "home"],
  ["es-vocab-home-06", "la mesa", "", "table", "noun", "A1", "Aquí está la mesa.", "Here is the table.", "home"],
  ["es-vocab-home-07", "la silla", "", "chair", "noun", "A1", "Aquí está la silla.", "Here is the chair.", "home"],
  ["es-vocab-home-08", "la puerta", "", "door", "noun", "A1", "Aquí está la puerta.", "Here is the door.", "home"],
  ["es-vocab-home-09", "la ventana", "", "window", "noun", "A1", "Aquí está la ventana.", "Here is the window.", "home"],
  ["es-vocab-home-10", "la llave", "", "key", "noun", "A2", "Aquí está la llave.", "Here is the key.", "home"],
  ["es-vocab-home-11", "la pared", "", "wall", "noun", "A2", "Aquí está la pared.", "Here is the wall.", "home"],
  ["es-vocab-home-12", "el suelo", "", "floor", "noun", "A2", "Aquí está el suelo.", "Here is the floor.", "home"],
  ["es-vocab-home-13", "el techo", "", "roof", "noun", "A2", "Aquí está el techo.", "Here is the roof.", "home"],
  ["es-vocab-home-14", "la luz", "", "light", "noun", "A2", "Aquí está la luz.", "Here is the light.", "home"],
  ["es-vocab-home-15", "el reloj", "", "clock", "noun", "B1", "Aquí está el reloj.", "Here is the clock.", "home"],
  ["es-vocab-home-16", "el dormitorio", "", "bedroom", "noun", "B1", "Aquí está el dormitorio.", "Here is the bedroom.", "home"],
  ["es-vocab-home-17", "la ropa", "", "clothes", "noun", "B1", "Aquí está la ropa.", "Here is the clothes.", "home"],
  ["es-vocab-home-18", "la camisa", "", "shirt", "noun", "B1", "Aquí está la camisa.", "Here is the shirt.", "home"],
  ["es-vocab-home-19", "los zapatos", "", "shoes", "noun", "B1", "Aquí está los zapatos.", "Here is the shoes.", "home"],
  ["es-vocab-home-20", "el sombrero", "", "hat", "noun", "B2", "Aquí está el sombrero.", "Here is the hat.", "home"],
  ["es-vocab-home-21", "la bolsa", "", "bag", "noun", "B2", "Aquí está la bolsa.", "Here is the bag.", "home"],
  ["es-vocab-home-22", "las gafas", "", "glasses", "noun", "B2", "Aquí está las gafas.", "Here is the glasses.", "home"],
  ["es-vocab-home-23", "el espejo", "", "mirror", "noun", "C1", "Aquí está el espejo.", "Here is the mirror.", "home"],
  ["es-vocab-home-24", "el jabón", "", "soap", "noun", "C1", "Aquí está el jabón.", "Here is the soap.", "home"],
  ["es-vocab-verbs-01", "ser", "", "be", "verb", "A1", "Quiero ser hoy.", "I want to be today.", "verbs"],
  ["es-vocab-verbs-02", "tener", "", "have", "verb", "A1", "Quiero tener hoy.", "I want to have today.", "verbs"],
  ["es-vocab-verbs-03", "ir", "", "go", "verb", "A1", "Quiero ir hoy.", "I want to go today.", "verbs"],
  ["es-vocab-verbs-04", "venir", "", "come", "verb", "A1", "Quiero venir hoy.", "I want to come today.", "verbs"],
  ["es-vocab-verbs-05", "comer", "", "eat", "verb", "A1", "Quiero comer hoy.", "I want to eat today.", "verbs"],
  ["es-vocab-verbs-06", "beber", "", "drink", "verb", "A1", "Quiero beber hoy.", "I want to drink today.", "verbs"],
  ["es-vocab-verbs-07", "hablar", "", "speak", "verb", "A1", "Quiero hablar hoy.", "I want to speak today.", "verbs"],
  ["es-vocab-verbs-08", "escuchar", "", "listen", "verb", "A1", "Quiero escuchar hoy.", "I want to listen today.", "verbs"],
  ["es-vocab-verbs-09", "leer", "", "read", "verb", "A1", "Quiero leer hoy.", "I want to read today.", "verbs"],
  ["es-vocab-verbs-10", "escribir", "", "write", "verb", "A1", "Quiero escribir hoy.", "I want to write today.", "verbs"],
  ["es-vocab-verbs-11", "aprender", "", "learn", "verb", "A1", "Quiero aprender hoy.", "I want to learn today.", "verbs"],
  ["es-vocab-verbs-12", "enseñar", "", "teach", "verb", "A1", "Quiero enseñar hoy.", "I want to teach today.", "verbs"],
  ["es-vocab-verbs-13", "trabajar", "", "work", "verb", "A1", "Quiero trabajar hoy.", "I want to work today.", "verbs"],
  ["es-vocab-verbs-14", "vivir", "", "live", "verb", "A2", "Quiero vivir hoy.", "I want to live today.", "verbs"],
  ["es-vocab-verbs-15", "querer", "", "want", "verb", "A2", "Quiero querer hoy.", "I want to want today.", "verbs"],
  ["es-vocab-verbs-16", "necesitar", "", "need", "verb", "A2", "Quiero necesitar hoy.", "I want to need today.", "verbs"],
  ["es-vocab-verbs-17", "comprar", "", "buy", "verb", "A2", "Quiero comprar hoy.", "I want to buy today.", "verbs"],
  ["es-vocab-verbs-18", "vender", "", "sell", "verb", "A2", "Quiero vender hoy.", "I want to sell today.", "verbs"],
  ["es-vocab-verbs-19", "abrir", "", "open", "verb", "A2", "Quiero abrir hoy.", "I want to open today.", "verbs"],
  ["es-vocab-verbs-20", "cerrar", "", "close", "verb", "A2", "Quiero cerrar hoy.", "I want to close today.", "verbs"],
  ["es-vocab-verbs-21", "caminar", "", "walk", "verb", "A2", "Quiero caminar hoy.", "I want to walk today.", "verbs"],
  ["es-vocab-verbs-22", "correr", "", "run", "verb", "B1", "Quiero correr hoy.", "I want to run today.", "verbs"],
  ["es-vocab-verbs-23", "dormir", "", "sleep", "verb", "B1", "Quiero dormir hoy.", "I want to sleep today.", "verbs"],
  ["es-vocab-verbs-24", "despertarse", "", "wake up", "verb", "B1", "Quiero despertarse hoy.", "I want to wake up today.", "verbs"],
  ["es-vocab-verbs-25", "ver", "", "see", "verb", "B1", "Quiero ver hoy.", "I want to see today.", "verbs"],
  ["es-vocab-verbs-26", "oír", "", "hear", "verb", "B1", "Quiero oír hoy.", "I want to hear today.", "verbs"],
  ["es-vocab-verbs-27", "saber", "", "know", "verb", "B1", "Quiero saber hoy.", "I want to know today.", "verbs"],
  ["es-vocab-verbs-28", "pensar", "", "think", "verb", "B1", "Quiero pensar hoy.", "I want to think today.", "verbs"],
  ["es-vocab-verbs-29", "ayudar", "", "help", "verb", "B2", "Quiero ayudar hoy.", "I want to help today.", "verbs"],
  ["es-vocab-verbs-30", "preguntar", "", "ask", "verb", "B2", "Quiero preguntar hoy.", "I want to ask today.", "verbs"],
  ["es-vocab-verbs-31", "dar", "", "give", "verb", "B2", "Quiero dar hoy.", "I want to give today.", "verbs"],
  ["es-vocab-verbs-32", "tomar", "", "take", "verb", "B2", "Quiero tomar hoy.", "I want to take today.", "verbs"],
  ["es-vocab-verbs-33", "hacer", "", "make", "verb", "B2", "Quiero hacer hoy.", "I want to make today.", "verbs"],
  ["es-vocab-verbs-34", "jugar", "", "play", "verb", "C1", "Quiero jugar hoy.", "I want to play today.", "verbs"],
  ["es-vocab-verbs-35", "viajar", "", "travel", "verb", "C1", "Quiero viajar hoy.", "I want to travel today.", "verbs"],
  ["es-vocab-verbs-36", "recordar", "", "remember", "verb", "C1", "Quiero recordar hoy.", "I want to remember today.", "verbs"],
  ["es-vocab-adjectives-01", "grande", "", "big", "adjective", "A1", "Es muy grande.", "It is very big.", "adjectives"],
  ["es-vocab-adjectives-02", "pequeño", "", "small", "adjective", "A1", "Es muy pequeño.", "It is very small.", "adjectives"],
  ["es-vocab-adjectives-03", "nuevo", "", "new", "adjective", "A1", "Es muy nuevo.", "It is very new.", "adjectives"],
  ["es-vocab-adjectives-04", "viejo", "", "old", "adjective", "A1", "Es muy viejo.", "It is very old.", "adjectives"],
  ["es-vocab-adjectives-05", "bueno", "", "good", "adjective", "A1", "Es muy bueno.", "It is very good.", "adjectives"],
  ["es-vocab-adjectives-06", "malo", "", "bad", "adjective", "A1", "Es muy malo.", "It is very bad.", "adjectives"],
  ["es-vocab-adjectives-07", "hermoso", "", "beautiful", "adjective", "A1", "Es muy hermoso.", "It is very beautiful.", "adjectives"],
  ["es-vocab-adjectives-08", "rápido", "", "fast", "adjective", "A1", "Es muy rápido.", "It is very fast.", "adjectives"],
  ["es-vocab-adjectives-09", "lento", "", "slow", "adjective", "A1", "Es muy lento.", "It is very slow.", "adjectives"],
  ["es-vocab-adjectives-10", "fácil", "", "easy", "adjective", "A2", "Es muy fácil.", "It is very easy.", "adjectives"],
  ["es-vocab-adjectives-11", "difícil", "", "difficult", "adjective", "A2", "Es muy difícil.", "It is very difficult.", "adjectives"],
  ["es-vocab-adjectives-12", "importante", "", "important", "adjective", "A2", "Es muy importante.", "It is very important.", "adjectives"],
  ["es-vocab-adjectives-13", "caliente", "", "hot", "adjective", "A2", "Es muy caliente.", "It is very hot.", "adjectives"],
  ["es-vocab-adjectives-14", "frío", "", "cold", "adjective", "A2", "Es muy frío.", "It is very cold.", "adjectives"],
  ["es-vocab-adjectives-15", "cálido", "", "warm", "adjective", "B1", "Es muy cálido.", "It is very warm.", "adjectives"],
  ["es-vocab-adjectives-16", "joven", "", "young", "adjective", "B1", "Es muy joven.", "It is very young.", "adjectives"],
  ["es-vocab-adjectives-17", "fuerte", "", "strong", "adjective", "B1", "Es muy fuerte.", "It is very strong.", "adjectives"],
  ["es-vocab-adjectives-18", "débil", "", "weak", "adjective", "B1", "Es muy débil.", "It is very weak.", "adjectives"],
  ["es-vocab-adjectives-19", "rico", "", "rich", "adjective", "B1", "Es muy rico.", "It is very rich.", "adjectives"],
  ["es-vocab-adjectives-20", "pobre", "", "poor", "adjective", "B2", "Es muy pobre.", "It is very poor.", "adjectives"],
  ["es-vocab-adjectives-21", "limpio", "", "clean", "adjective", "B2", "Es muy limpio.", "It is very clean.", "adjectives"],
  ["es-vocab-adjectives-22", "sucio", "", "dirty", "adjective", "B2", "Es muy sucio.", "It is very dirty.", "adjectives"],
  ["es-vocab-adjectives-23", "cercano", "", "near", "adjective", "C1", "Es muy cercano.", "It is very near.", "adjectives"],
  ["es-vocab-adjectives-24", "lejano", "", "far", "adjective", "C1", "Es muy lejano.", "It is very far.", "adjectives"],
  ["es-vocab-work-21", "la rendición de cuentas", "", "accountability", "noun", "C2", "La rendición de cuentas fortalece la confianza pública.", "Accountability strengthens public trust.", "work"],
  ["es-vocab-work-22", "el consenso", "", "consensus", "noun", "C2", "Alcanzaron un consenso tras meses de negociación.", "They reached a consensus after months of negotiation.", "work"],
  ["es-vocab-work-23", "la discreción", "", "discretion; confidentiality", "noun", "C2", "Manejó el asunto con absoluta discreción.", "She handled the matter with complete discretion.", "work"],
  ["es-vocab-work-24", "el plazo improrrogable", "", "non-extendable deadline", "noun", "C2", "El plazo improrrogable vence el viernes.", "The non-extendable deadline expires on Friday.", "work"],
  ["es-vocab-verbs-37", "dar por sentado", "", "to take for granted", "verb", "C2", "No des por sentado su apoyo.", "Do not take his support for granted.", "verbs"],
  ["es-vocab-verbs-38", "matizar", "", "to qualify; to add nuance to", "verb", "C2", "Conviene matizar esa afirmación.", "That claim should be qualified.", "verbs"],
  ["es-vocab-verbs-39", "prescindir de", "", "to do without; to dispense with", "verb", "C2", "Podemos prescindir de ese trámite.", "We can do without that procedure.", "verbs"],
  ["es-vocab-verbs-40", "atenerse a", "", "to abide by; to stick to", "verb", "C2", "Debe atenerse a lo pactado.", "He must abide by what was agreed.", "verbs"],
  ["es-vocab-adjectives-25", "ineludible", "", "unavoidable; inescapable", "adjective", "C2", "Es una responsabilidad ineludible.", "It is an unavoidable responsibility.", "adjectives"],
  ["es-vocab-adjectives-26", "pormenorizado", "", "detailed; itemised", "adjective", "C2", "Presentó un informe pormenorizado.", "She presented a detailed report.", "adjectives"],
  ["es-vocab-adjectives-27", "desmesurado", "", "excessive; disproportionate", "adjective", "C2", "El coste resultó desmesurado.", "The cost turned out to be excessive.", "adjectives"],
  ["es-vocab-adjectives-28", "entrañable", "", "endearing; deeply cherished", "adjective", "C2", "Guardó un recuerdo entrañable de su infancia.", "He kept a cherished memory of his childhood.", "adjectives"],
  ["es-vocab-emotions-15", "la añoranza", "", "longing for something absent", "noun", "C2", "Siente añoranza por su tierra natal.", "She feels a longing for her homeland.", "emotions"],
  ["es-vocab-emotions-16", "el sosiego", "", "peace of mind; calm", "noun", "C2", "Buscaba sosiego lejos del ruido.", "He sought peace of mind away from the noise.", "emotions"],
  ["es-vocab-emotions-17", "la desazón", "", "unease; disquiet", "noun", "C2", "La noticia le causó una profunda desazón.", "The news caused her deep unease.", "emotions"],
  ["es-vocab-emotions-18", "el regocijo", "", "rejoicing; delight", "noun", "C2", "La noticia fue recibida con regocijo.", "The news was received with delight.", "emotions"],
];
const vocab: Vocab[] = vocabRows.map(([id, word, roman, meaning, pos, level, example, exampleEn, category]) => ({
  id, word, ...(roman ? { roman } : {}), meaning, pos, level, example, exampleEn, category,
}));

// [id, text, roman, meaning, situation, level]
type PhraseRow = [string, string, string, string, string, string];
const phraseRows: PhraseRow[] = [
  ["es-phrase-01", "¡Hola! ¿Cómo estás?", "", "Hello, how are you?", "greeting", "A1"],
  ["es-phrase-02", "Estoy bien, gracias.", "", "I am fine, thank you.", "greeting", "A1"],
  ["es-phrase-03", "¿Cómo te llamas?", "", "What is your name?", "introductions", "A1"],
  ["es-phrase-04", "Me llamo Ana.", "", "My name is Ana.", "introductions", "A1"],
  ["es-phrase-05", "¿De dónde eres?", "", "Where are you from?", "introductions", "A1"],
  ["es-phrase-06", "Soy de Canadá.", "", "I am from Canada.", "introductions", "A1"],
  ["es-phrase-07", "¿Hablas inglés?", "", "Do you speak English?", "language", "A1"],
  ["es-phrase-08", "Hablo un poco.", "", "I speak a little.", "language", "A1"],
  ["es-phrase-09", "No entiendo.", "", "I do not understand.", "language", "A1"],
  ["es-phrase-10", "¿Puedes repetirlo, por favor?", "", "Can you repeat that, please?", "language", "A2"],
  ["es-phrase-11", "¿Cuánto cuesta esto?", "", "How much does this cost?", "shopping", "A1"],
  ["es-phrase-12", "Es demasiado caro.", "", "That is too expensive.", "shopping", "A2"],
  ["es-phrase-13", "Quisiera un café, por favor.", "", "I would like a coffee, please.", "cafe", "A1"],
  ["es-phrase-14", "La cuenta, por favor.", "", "The bill, please.", "restaurant", "A1"],
  ["es-phrase-15", "¿Dónde está el baño?", "", "Where is the bathroom?", "directions", "A1"],
  ["es-phrase-16", "¿Dónde está la estación de tren?", "", "Where is the train station?", "directions", "A1"],
  ["es-phrase-17", "Gira a la izquierda en la esquina.", "", "Turn left at the corner.", "directions", "A2"],
  ["es-phrase-18", "Sigue recto.", "", "Go straight ahead.", "directions", "A2"],
  ["es-phrase-19", "Necesito ayuda.", "", "I need help.", "emergency", "A1"],
  ["es-phrase-20", "Llama a un médico, por favor.", "", "Call a doctor, please.", "emergency", "A2"],
  ["es-phrase-21", "Tengo una reserva.", "", "I have a reservation.", "hotel", "A2"],
  ["es-phrase-22", "¿A qué hora es el desayuno?", "", "What time is breakfast?", "hotel", "A2"],
  ["es-phrase-23", "Un billete al centro, por favor.", "", "A ticket to the city center, please.", "transport", "A2"],
  ["es-phrase-24", "¿Cuándo sale el autobús?", "", "When does the bus leave?", "transport", "A2"],
  ["es-phrase-25", "Estoy perdido.", "", "I am lost.", "travel", "A2"],
  ["es-phrase-26", "¿Puedes mostrármelo en el mapa?", "", "Can you show me on the map?", "travel", "A2"],
  ["es-phrase-27", "¿Qué hora es?", "", "What time is it?", "time", "A1"],
  ["es-phrase-28", "Hasta mañana.", "", "See you tomorrow.", "farewell", "A1"],
  ["es-phrase-29", "¡Feliz cumpleaños!", "", "Happy birthday!", "celebration", "A1"],
  ["es-phrase-30", "¡Felicidades!", "", "Congratulations!", "celebration", "A2"],
  ["es-phrase-31", "Siento llegar tarde.", "", "I am sorry I am late.", "apology", "A2"],
  ["es-phrase-32", "No hay problema.", "", "No problem at all.", "apology", "A1"],
  ["es-phrase-33", "Estoy de acuerdo contigo.", "", "I agree with you.", "opinion", "B1"],
  ["es-phrase-34", "En mi opinión, depende.", "", "In my opinion, it depends.", "opinion", "B1"],
  ["es-phrase-35", "¿Podemos reunirnos la próxima semana?", "", "Could we meet next week?", "work", "B1"],
  ["es-phrase-36", "Te enviaré un correo electrónico.", "", "I will send you an email.", "work", "B1"],
  ["es-phrase-37", "Llevo dos años aprendiendo.", "", "I have been learning for two years.", "language", "B1"],
  ["es-phrase-38", "La práctica hace el progreso.", "", "Practice makes progress.", "motivation", "B1"],
  ["es-phrase-39", "Está lloviendo a cántaros.", "", "It is raining cats and dogs.", "weather", "B2"],
  ["es-phrase-40", "Más vale tarde que nunca.", "", "Better late than never.", "wisdom", "B2"],
  ["es-phrase-41", "Las acciones hablan más que las palabras.", "", "Actions speak louder than words.", "wisdom", "C1"],
  ["es-phrase-42", "El conocimiento es poder.", "", "Knowledge is power.", "wisdom", "C1"],
  ["es-phrase-43", "A fin de cuentas, los hechos hablan por sí solos.", "", "At the end of the day, the facts speak for themselves.", "wisdom", "C2"],
  ["es-phrase-44", "No es para tanto; conviene guardar la perspectiva.", "", "It is not such a big deal; it is best to keep things in perspective.", "opinion", "C2"],
];
const phrases: Phrase[] = phraseRows.map(([id, text, roman, meaning, situation, level]) => ({
  id, text, ...(roman ? { roman } : {}), meaning, situation, level,
}));

export const es: LanguagePack = {
  code: "es",
  name: "Spanish",
  nativeName: "Español",
  flagLabel: "Spain",
  family: "Romance (Indo-European)",
  speakers: "About 560 million speakers worldwide",
  script: "Latin alphabet",
  greeting: "¡Hola! ¿Cómo estás?",
  vocab,
  phrases,
  grammar: [
 {
  "id": "es-grammar-01",
  "title": "Ser vs. estar",
  "level": "A1",
  "rule": "Ser describes identity, origin and inherent traits; estar describes location and temporary states.",
  "why": "Spanish splits English 'to be' in two, so choosing correctly signals whether something defines or merely describes.",
  "examples": [
   {
    "text": "Soy de México.",
    "meaning": "I am from Mexico."
   },
   {
    "text": "Estoy cansado hoy.",
    "meaning": "I am tired today."
   },
   {
    "text": "La casa está en la esquina.",
    "meaning": "The house is on the corner."
   }
  ],
  "mistakes": [
   "Saying 'soy cansado' for a temporary feeling.",
   "Using ser for location of objects."
  ],
  "culture": "Asking '¿De dónde eres?' is a warm, standard opener in conversation.",
  "practice": [
   {
    "prompt": "___ de España.",
    "answer": "Soy",
    "choices": [
     "Soy",
     "Estoy",
     "Tengo"
    ]
   },
   {
    "prompt": "El café ___ caliente.",
    "answer": "está",
    "choices": [
     "está",
     "es de",
     "soy"
    ]
   },
   {
    "prompt": "Nosotros ___ estudiantes.",
    "answer": "somos",
    "choices": [
     "somos",
     "estamos de",
     "tienen"
    ]
   }
  ]
 },
 {
  "id": "es-grammar-02",
  "title": "Gender and articles",
  "level": "A1",
  "rule": "Nouns are masculine or feminine; articles el/la and los/las must agree.",
  "why": "Gender drives agreement across adjectives and pronouns, so learn each noun with its article.",
  "examples": [
   {
    "text": "el libro nuevo",
    "meaning": "the new book"
   },
   {
    "text": "la casa grande",
    "meaning": "the big house"
   },
   {
    "text": "las flores rojas",
    "meaning": "the red flowers"
   }
  ],
  "mistakes": [
   "Assuming nouns ending in -a are always feminine (el mapa).",
   "Forgetting plural agreement."
  ],
  "culture": "Many regions use diminutives like 'cafecito' to sound friendly.",
  "practice": [
   {
    "prompt": "___ mesa",
    "answer": "la",
    "choices": [
     "la",
     "el",
     "los"
    ]
   },
   {
    "prompt": "___ perros",
    "answer": "los",
    "choices": [
     "los",
     "la",
     "una de"
    ]
   },
   {
    "prompt": "___ agua fría",
    "answer": "el",
    "choices": [
     "el",
     "las",
     "unos"
    ]
   }
  ]
 },
 {
  "id": "es-grammar-03",
  "title": "Present tense regular verbs",
  "level": "A1",
  "rule": "-ar, -er and -ir verbs take regular endings: hablo, como, vivo.",
  "why": "The present covers habits, facts and near-future plans with time words.",
  "examples": [
   {
    "text": "Hablo español cada día.",
    "meaning": "I speak Spanish every day."
   },
   {
    "text": "Ella come a las dos.",
    "meaning": "She eats at two."
   },
   {
    "text": "Vivimos en Derry.",
    "meaning": "We live in Derry."
   }
  ],
  "mistakes": [
   "Keeping the infinitive after a subject: 'yo hablar'.",
   "Mixing -er and -ir endings in nosotros forms."
  ],
  "culture": "Meals often happen later; lunch can be the main meal.",
  "practice": [
   {
    "prompt": "Yo ___ café.",
    "answer": "bebo",
    "choices": [
     "bebo",
     "bebes",
     "beben"
    ]
   },
   {
    "prompt": "Ellos ___ en la oficina.",
    "answer": "trabajan",
    "choices": [
     "trabajan",
     "trabajo",
     "trabaja"
    ]
   },
   {
    "prompt": "Tú ___ muy bien.",
    "answer": "lees",
    "choices": [
     "lees",
     "leo",
     "leen"
    ]
   }
  ]
 },
 {
  "id": "es-grammar-04",
  "title": "Tener and age",
  "level": "A1",
  "rule": "Use tener (to have) for age, hunger, thirst and obligations with que.",
  "why": "Spanish treats these states as possessions, not feelings with 'be'.",
  "examples": [
   {
    "text": "Tengo treinta años.",
    "meaning": "I am thirty years old."
   },
   {
    "text": "Tengo hambre.",
    "meaning": "I am hungry."
   },
   {
    "text": "Tengo que trabajar.",
    "meaning": "I have to work."
   }
  ],
  "mistakes": [
   "Saying 'soy treinta años'.",
   "Dropping que in obligation."
  ],
  "culture": "Birthdays often include 'Las Mañanitas' in Mexico.",
  "practice": [
   {
    "prompt": "Ella ___ sed.",
    "answer": "tiene",
    "choices": [
     "tiene",
     "es",
     "está de"
    ]
   },
   {
    "prompt": "___ que salir ahora.",
    "answer": "Tengo",
    "choices": [
     "Tengo",
     "Soy",
     "Estoy de"
    ]
   },
   {
    "prompt": "¿Cuántos años ___?",
    "answer": "tienes",
    "choices": [
     "tienes",
     "eres",
     "estás"
    ]
   }
  ]
 },
 {
  "id": "es-grammar-05",
  "title": "Gustar constructions",
  "level": "A2",
  "rule": "Gustar agrees with the thing liked: me gusta el café, me gustan los libros.",
  "why": "The liked thing is the grammatical subject, so the verb flips from English logic.",
  "examples": [
   {
    "text": "Me gusta la música.",
    "meaning": "I like music."
   },
   {
    "text": "Nos gustan las playas.",
    "meaning": "We like beaches."
   },
   {
    "text": "¿Te gusta viajar?",
    "meaning": "Do you like traveling?"
   }
  ],
  "mistakes": [
   "Saying 'yo gusto el café'.",
   "Using gusta with plural nouns."
  ],
  "culture": "Compliments about food are welcomed; try '¡Qué rico!'.",
  "practice": [
   {
    "prompt": "Me ___ los perros.",
    "answer": "gustan",
    "choices": [
     "gustan",
     "gusta",
     "gusto"
    ]
   },
   {
    "prompt": "A ella le ___ leer.",
    "answer": "gusta",
    "choices": [
     "gusta",
     "gustan",
     "gustas"
    ]
   },
   {
    "prompt": "¿Te ___ las flores?",
    "answer": "gustan",
    "choices": [
     "gustan",
     "gusta",
     "gusto"
    ]
   }
  ]
 },
 {
  "id": "es-grammar-06",
  "title": "Preterite vs. imperfect",
  "level": "A2",
  "rule": "Preterite narrates completed events; imperfect sets scenes, habits and background.",
  "why": "Storytelling needs both: imperfect paints the backdrop, preterite moves the plot.",
  "examples": [
   {
    "text": "Ayer fui al mercado.",
    "meaning": "Yesterday I went to the market."
   },
   {
    "text": "Cuando era niño, jugaba fuera.",
    "meaning": "When I was a child, I played outside."
   },
   {
    "text": "Llovía cuando salí.",
    "meaning": "It was raining when I left."
   }
  ],
  "mistakes": [
   "Using preterite for habitual childhood actions.",
   "Using imperfect for a single completed trip."
  ],
  "culture": "Family stories at Sunday lunch keep both tenses alive.",
  "practice": [
   {
    "prompt": "Ayer ___ una carta.",
    "answer": "escribí",
    "choices": [
     "escribí",
     "escribía siempre",
     "escribo ayer"
    ]
   },
   {
    "prompt": "De niño, ___ en el parque.",
    "answer": "jugaba",
    "choices": [
     "jugaba",
     "jugué una vez",
     "jugaré"
    ]
   },
   {
    "prompt": "Mientras cocinaba, ___ el teléfono.",
    "answer": "sonó",
    "choices": [
     "sonó",
     "sonaba cada día",
     "suena ayer"
    ]
   }
  ]
 },
 {
  "id": "es-grammar-07",
  "title": "Reflexive verbs",
  "level": "A2",
  "rule": "Reflexives add me/te/se/nos: me levanto, se ducha.",
  "why": "Daily routine verbs describe actions done to oneself.",
  "examples": [
   {
    "text": "Me levanto a las seis.",
    "meaning": "I get up at six."
   },
   {
    "text": "Se ducha por la noche.",
    "meaning": "He showers at night."
   },
   {
    "text": "Nos acostamos tarde.",
    "meaning": "We go to bed late."
   }
  ],
  "mistakes": [
   "Dropping the reflexive pronoun.",
   "Placing the pronoun after a conjugated verb."
  ],
  "culture": "The afternoon siesta survives in some places, though work schedules vary.",
  "practice": [
   {
    "prompt": "Yo ___ a las siete.",
    "answer": "me despierto",
    "choices": [
     "me despierto",
     "despierto me",
     "se despierto"
    ]
   },
   {
    "prompt": "Ella ___ el pelo.",
    "answer": "se lava",
    "choices": [
     "se lava",
     "me lava",
     "lavarse"
    ]
   },
   {
    "prompt": "Nosotros ___ temprano.",
    "answer": "nos acostamos",
    "choices": [
     "nos acostamos",
     "se acostamos",
     "acostamos nos"
    ]
   }
  ]
 },
 {
  "id": "es-grammar-08",
  "title": "Por vs. para",
  "level": "B1",
  "rule": "Para points to purpose, destination and deadlines; por covers cause, exchange and duration.",
  "why": "Both translate as 'for', so the distinction is about direction versus reason.",
  "examples": [
   {
    "text": "Este regalo es para ti.",
    "meaning": "This gift is for you."
   },
   {
    "text": "Gracias por tu ayuda.",
    "meaning": "Thanks for your help."
   },
   {
    "text": "Salimos para Madrid mañana.",
    "meaning": "We leave for Madrid tomorrow."
   }
  ],
  "mistakes": [
   "Using por for deadlines.",
   "Using para to thank someone."
  ],
  "culture": " 'Por favor' and 'gracias por' bookend polite requests.",
  "practice": [
   {
    "prompt": "Estudio ___ aprender.",
    "answer": "para",
    "choices": [
     "para",
     "por",
     "de"
    ]
   },
   {
    "prompt": "Gracias ___ venir.",
    "answer": "por",
    "choices": [
     "por",
     "para",
     "a"
    ]
   },
   {
    "prompt": "Lo necesito ___ el lunes.",
    "answer": "para",
    "choices": [
     "para",
     "por",
     "en"
    ]
   }
  ]
 },
 {
  "id": "es-grammar-09",
  "title": "Subjunctive basics",
  "level": "B1",
  "rule": "Use subjunctive after wishes, doubts and emotions: quiero que vengas.",
  "why": "It marks the unreal or desired rather than stated fact.",
  "examples": [
   {
    "text": "Espero que tengas suerte.",
    "meaning": "I hope you are lucky."
   },
   {
    "text": "Busco un hotel que tenga piscina.",
    "meaning": "I am looking for a hotel with a pool."
   },
   {
    "text": "Es importante que descanses.",
    "meaning": "It is important that you rest."
   }
  ],
  "mistakes": [
   "Using indicative after 'quiero que'.",
   "Using subjunctive for known facts."
  ],
  "culture": "Well-wishes like '¡Que te vaya bien!' use the subjunctive naturally.",
  "practice": [
   {
    "prompt": "Quiero que tú ___ mañana.",
    "answer": "vengas",
    "choices": [
     "vengas",
     "vienes",
     "vendrás seguro"
    ]
   },
   {
    "prompt": "Dudo que ___ verdad.",
    "answer": "sea",
    "choices": [
     "sea",
     "es",
     "fue ayer"
    ]
   },
   {
    "prompt": "Es bueno que ___ ejercicio.",
    "answer": "hagas",
    "choices": [
     "hagas",
     "haces siempre",
     "harás ayer"
    ]
   }
  ]
 },
 {
  "id": "es-grammar-10",
  "title": "Object pronouns",
  "level": "B1",
  "rule": "Direct pronouns lo/la/los/las and indirect le/les go before conjugated verbs.",
  "why": "Pronouns keep speech fluid and avoid repeating nouns.",
  "examples": [
   {
    "text": "Lo veo mañana.",
    "meaning": "I will see him/it tomorrow."
   },
   {
    "text": "Le doy el libro.",
    "meaning": "I give her the book."
   },
   {
    "text": "Se lo envío hoy.",
    "meaning": "I send it to him today."
   }
  ],
  "mistakes": [
   "Placing pronouns after conjugated verbs.",
   "Forgetting le becomes se before lo/la."
  ],
  "culture": "Leísmo varies by region; learners are understood either way.",
  "practice": [
   {
    "prompt": "¿El libro? ___ tengo aquí.",
    "answer": "Lo",
    "choices": [
     "Lo",
     "Le de",
     "Me lo de"
    ]
   },
   {
    "prompt": "A María ___ escribo hoy.",
    "answer": "le",
    "choices": [
     "le",
     "la de",
     "lo de"
    ]
   },
   {
    "prompt": "___ lo mando mañana.",
    "answer": "Se",
    "choices": [
     "Se",
     "Le",
     "Lo le"
    ]
   }
  ]
 },
 {
  "id": "es-grammar-11",
  "title": "Conditional and polite requests",
  "level": "B2",
  "rule": "Conditional -ía forms soften requests and express hypotheticals: ¿podrías ayudarme?",
  "why": "Politeness in Spanish often rides on verb mood rather than extra words.",
  "examples": [
   {
    "text": "¿Podrías repetirlo?",
    "meaning": "Could you repeat it?"
   },
   {
    "text": "Me gustaría viajar a Perú.",
    "meaning": "I would like to travel to Peru."
   },
   {
    "text": "Con más tiempo, aprendería más.",
    "meaning": "With more time, I would learn more."
   }
  ],
  "mistakes": [
   "Using present tense for hypothetical results.",
   "Confusing conditional with imperfect endings."
  ],
  "culture": " '¿Me haría el favor de...?' is a courteous formal request.",
  "practice": [
   {
    "prompt": "¿___ ayudarme, por favor?",
    "answer": "Podrías",
    "choices": [
     "Podrías",
     "Puedes ayer",
     "Podrás ayer"
    ]
   },
   {
    "prompt": "Me ___ un té.",
    "answer": "gustaría",
    "choices": [
     "gustaría",
     "gusta ayer",
     "gustará ayer"
    ]
   },
   {
    "prompt": "Si tuviera dinero, ___ .",
    "answer": "viajaría",
    "choices": [
     "viajaría",
     "viajo ayer",
     "viajé"
    ]
   }
  ]
 },
 {
  "id": "es-grammar-12",
  "title": "Si clauses",
  "level": "C1",
  "rule": "Si + imperfect subjunctive pairs with conditional: si tuviera tiempo, viajaría.",
  "why": "Hypothetical worlds need matching moods in both halves.",
  "examples": [
   {
    "text": "Si fuera rico, ayudaría a mi familia.",
    "meaning": "If I were rich, I would help my family."
   },
   {
    "text": "Si hubieras venido, habrías visto el mar.",
    "meaning": "If you had come, you would have seen the sea."
   },
   {
    "text": "Si estudias, aprobarás.",
    "meaning": "If you study, you will pass."
   }
  ],
  "mistakes": [
   "Using conditional directly after si.",
   "Mixing past hypothetical with present result carelessly."
  ],
  "culture": "Proverbs like 'Si no hay pan, buenas son tortas' play with conditions.",
  "practice": [
   {
    "prompt": "Si ___ tiempo, iría.",
    "answer": "tuviera",
    "choices": [
     "tuviera",
     "tendría",
     "tengo ayer"
    ]
   },
   {
    "prompt": "Si estudias, ___ .",
    "answer": "aprenderás",
    "choices": [
     "aprenderás",
     "aprendieras",
     "aprendías ayer"
    ]
   },
   {
    "prompt": "Si hubieras llamado, ___ contestado.",
    "answer": "habría",
    "choices": [
     "habría",
     "había de",
     "hubiera de"
    ]
   }
  ]
 }
],
  dialogues: [
 {
  "id": "es-dialogue-01",
  "title": "At the Cafe",
  "scenario": "Ordering drinks",
  "level": "A1",
  "lines": [
   {
    "speaker": "Lucía",
    "text": "¡Hola! ¿Qué desea?",
    "meaning": "Hello! What would you like?"
   },
   {
    "speaker": "Marco",
    "text": "Un café con leche, por favor.",
    "meaning": "A coffee with milk, please."
   },
   {
    "speaker": "Lucía",
    "text": "¿Algo más?",
    "meaning": "Anything else?"
   },
   {
    "speaker": "Marco",
    "text": "También un trozo de pastel, por favor.",
    "meaning": "A piece of cake too, please."
   },
   {
    "speaker": "Lucía",
    "text": "Aquí tiene. ¡Buen provecho!",
    "meaning": "Here you are. Enjoy!"
   },
   {
    "speaker": "Marco",
    "text": "Muchas gracias.",
    "meaning": "Thank you very much."
   }
  ]
 },
 {
  "id": "es-dialogue-02",
  "title": "Asking Directions",
  "scenario": "Finding the station",
  "level": "A1",
  "lines": [
   {
    "speaker": "Lucía",
    "text": "Perdón, ¿dónde está la estación?",
    "meaning": "Excuse me, where is the station?"
   },
   {
    "speaker": "Marco",
    "text": "Siga recto y luego gire a la izquierda.",
    "meaning": "Go straight, then turn left."
   },
   {
    "speaker": "Lucía",
    "text": "¿Está lejos de aquí?",
    "meaning": "Is it far from here?"
   },
   {
    "speaker": "Marco",
    "text": "No, a unos cinco minutos a pie.",
    "meaning": "No, about five minutes on foot."
   },
   {
    "speaker": "Lucía",
    "text": "Gracias por su ayuda.",
    "meaning": "Thank you for your help."
   },
   {
    "speaker": "Marco",
    "text": "De nada. ¡Buen viaje!",
    "meaning": "You are welcome. Good trip!"
   }
  ]
 },
 {
  "id": "es-dialogue-03",
  "title": "At the Hotel",
  "scenario": "Checking in",
  "level": "A2",
  "lines": [
   {
    "speaker": "Lucía",
    "text": "Buenas noches, tengo una reserva.",
    "meaning": "Good evening, I have a reservation."
   },
   {
    "speaker": "Marco",
    "text": "¿Su nombre, por favor?",
    "meaning": "Your name, please?"
   },
   {
    "speaker": "Lucía",
    "text": "Ana García, por dos noches.",
    "meaning": "Ana Garcia, for two nights."
   },
   {
    "speaker": "Marco",
    "text": "Aquí tiene su llave, habitación doce.",
    "meaning": "Here is your key, room twelve."
   },
   {
    "speaker": "Lucía",
    "text": "¿A qué hora es el desayuno?",
    "meaning": "What time is breakfast?"
   },
   {
    "speaker": "Marco",
    "text": "De siete a diez. ¡Que duerma bien!",
    "meaning": "From seven to ten. Sleep well!"
   }
  ]
 },
 {
  "id": "es-dialogue-04",
  "title": "At the Market",
  "scenario": "Buying fruit",
  "level": "A2",
  "lines": [
   {
    "speaker": "Lucía",
    "text": "¿Cuánto cuestan las manzanas?",
    "meaning": "How much are the apples?"
   },
   {
    "speaker": "Marco",
    "text": "Dos euros el kilo.",
    "meaning": "Two euros per kilo."
   },
   {
    "speaker": "Lucía",
    "text": "Quiero un kilo, por favor.",
    "meaning": "I will take one kilo, please."
   },
   {
    "speaker": "Marco",
    "text": "¿Algo más hoy?",
    "meaning": "Anything else today?"
   },
   {
    "speaker": "Lucía",
    "text": "Eso es todo, gracias.",
    "meaning": "That is all, thank you."
   },
   {
    "speaker": "Marco",
    "text": "Aquí tiene su cambio.",
    "meaning": "Here is your change."
   }
  ]
 },
 {
  "id": "es-dialogue-05",
  "title": "Making Plans",
  "scenario": "Weekend plans",
  "level": "A2",
  "lines": [
   {
    "speaker": "Lucía",
    "text": "¿Qué haces este fin de semana?",
    "meaning": "What are you doing this weekend?"
   },
   {
    "speaker": "Marco",
    "text": "Visito a mi hermana.",
    "meaning": "I am visiting my sister."
   },
   {
    "speaker": "Lucía",
    "text": "¿Quieres cenar el domingo?",
    "meaning": "Would you like to have dinner on Sunday?"
   },
   {
    "speaker": "Marco",
    "text": "Sí, suena maravilloso.",
    "meaning": "Yes, that sounds wonderful."
   },
   {
    "speaker": "Lucía",
    "text": "¿Nos vemos a las siete?",
    "meaning": "Shall we meet at seven?"
   },
   {
    "speaker": "Marco",
    "text": "Perfecto, hasta entonces.",
    "meaning": "Perfect, see you then."
   }
  ]
 },
 {
  "id": "es-dialogue-06",
  "title": "At the Doctor",
  "scenario": "Feeling ill",
  "level": "B1",
  "lines": [
   {
    "speaker": "Lucía",
    "text": "¿Cuál es el problema?",
    "meaning": "What seems to be the problem?"
   },
   {
    "speaker": "Marco",
    "text": "Tengo dolor de cabeza desde ayer.",
    "meaning": "I have had a headache since yesterday."
   },
   {
    "speaker": "Lucía",
    "text": "¿Tiene fiebre?",
    "meaning": "Do you have a fever?"
   },
   {
    "speaker": "Marco",
    "text": "Un poco, y me siento cansada.",
    "meaning": "A little, and I feel tired."
   },
   {
    "speaker": "Lucía",
    "text": "Descanse y beba mucha agua.",
    "meaning": "Rest and drink plenty of water."
   },
   {
    "speaker": "Marco",
    "text": "Gracias, doctor.",
    "meaning": "Thank you, doctor."
   }
  ]
 },
 {
  "id": "es-dialogue-07",
  "title": "Job Interview",
  "scenario": "Talking about experience",
  "level": "B1",
  "lines": [
   {
    "speaker": "Lucía",
    "text": "Hábleme de su experiencia.",
    "meaning": "Tell me about your experience."
   },
   {
    "speaker": "Marco",
    "text": "He trabajado en ventas tres años.",
    "meaning": "I have worked in sales for three years."
   },
   {
    "speaker": "Lucía",
    "text": "¿Por qué quiere este trabajo?",
    "meaning": "Why do you want this job?"
   },
   {
    "speaker": "Marco",
    "text": "Disfruto ayudando a los clientes a resolver problemas.",
    "meaning": "I enjoy helping customers solve problems."
   },
   {
    "speaker": "Lucía",
    "text": "¿Cuándo podría empezar?",
    "meaning": "When could you start?"
   },
   {
    "speaker": "Marco",
    "text": "Podría empezar el próximo lunes.",
    "meaning": "I could start next Monday."
   }
  ]
 },
 {
  "id": "es-dialogue-08",
  "title": "Renting an Apartment",
  "scenario": "Viewing a flat",
  "level": "B2",
  "lines": [
   {
    "speaker": "Lucía",
    "text": "El apartamento tiene dos dormitorios.",
    "meaning": "The apartment has two bedrooms."
   },
   {
    "speaker": "Marco",
    "text": "¿La cocina está incluida?",
    "meaning": "Is the kitchen included?"
   },
   {
    "speaker": "Lucía",
    "text": "Sí, y hay un balcón pequeño.",
    "meaning": "Yes, and there is a small balcony."
   },
   {
    "speaker": "Marco",
    "text": "¿Cuánto es el alquiler mensual?",
    "meaning": "How much is the monthly rent?"
   },
   {
    "speaker": "Lucía",
    "text": "Ochocientos, gastos incluidos.",
    "meaning": "Eight hundred, utilities included."
   },
   {
    "speaker": "Marco",
    "text": "¿Cuándo puedo mudarme?",
    "meaning": "When can I move in?"
   }
  ]
 }
],
  stories: [
 {
  "id": "es-story-01",
  "title": "The Lost Key",
  "level": "A1",
  "paragraphs": [
   {
    "text": "María vuelve a casa después de la escuela.",
    "meaning": "Maria walks home after school."
   },
   {
    "text": "Busca en su bolsa, pero su llave no está.",
    "meaning": "She looks in her bag, but her key is not there."
   },
   {
    "text": "Su vecina abre la puerta con una sonrisa.",
    "meaning": "Her neighbor opens the door with a smile."
   },
   {
    "text": "María da las gracias y bebe té caliente.",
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
  "id": "es-story-02",
  "title": "A Trip to the Sea",
  "level": "A2",
  "paragraphs": [
   {
    "text": "El verano pasado, Tomás viajó al mar con su familia.",
    "meaning": "Last summer, Tomas traveled to the sea with his family."
   },
   {
    "text": "Nadaban cada mañana y comían pescado fresco.",
    "meaning": "They swam every morning and ate fresh fish."
   },
   {
    "text": "Una noche, llegó una tormenta de repente.",
    "meaning": "One evening, a storm arrived suddenly."
   },
   {
    "text": "Miraron la lluvia desde un café pequeño y se rieron.",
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
  "id": "es-story-03",
  "title": "The Old Library",
  "level": "B1",
  "paragraphs": [
   {
    "text": "En el centro de la ciudad había una biblioteca antigua.",
    "meaning": "In the center of the city stood an old library."
   },
   {
    "text": "Cada sábado, Elena leía cuentos a los niños allí.",
    "meaning": "Every Saturday, Elena read stories to children there."
   },
   {
    "text": "Un día encontró una carta dentro de un libro olvidado.",
    "meaning": "One day she found a letter inside a forgotten book."
   },
   {
    "text": "La carta agradecía a los lectores que mantienen vivos los cuentos.",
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
  "id": "es-story-04",
  "title": "The Mountain Guide",
  "level": "B2",
  "paragraphs": [
   {
    "text": "Durante veinte años, Yusuf guió a viajeros por las montañas.",
    "meaning": "For twenty years, Yusuf guided travelers across the mountains."
   },
   {
    "text": "Conocía cada camino, río y refugio de memoria.",
    "meaning": "He knew every path, river, and shelter by heart."
   },
   {
    "text": "Cuando la niebla cubrió el sendero, confió en su memoria.",
    "meaning": "When fog covered the trail, he trusted his memory."
   },
   {
    "text": "Su voz tranquila llevó a todos a casa a salvo.",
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
  "verb": "hablar",
  "meaning": "to speak",
  "tense": "present",
  "forms": [
   {
    "person": "yo",
    "form": "hablo"
   },
   {
    "person": "tú",
    "form": "hablas"
   },
   {
    "person": "él/ella",
    "form": "habla"
   },
   {
    "person": "nosotros",
    "form": "hablamos"
   },
   {
    "person": "vosotros",
    "form": "habláis"
   },
   {
    "person": "ellos/ellas",
    "form": "hablan"
   }
  ]
 },
 {
  "verb": "comer",
  "meaning": "to eat",
  "tense": "present",
  "forms": [
   {
    "person": "yo",
    "form": "como"
   },
   {
    "person": "tú",
    "form": "comes"
   },
   {
    "person": "él/ella",
    "form": "come"
   },
   {
    "person": "nosotros",
    "form": "comemos"
   },
   {
    "person": "vosotros",
    "form": "coméis"
   },
   {
    "person": "ellos/ellas",
    "form": "comen"
   }
  ]
 },
 {
  "verb": "vivir",
  "meaning": "to live",
  "tense": "present",
  "forms": [
   {
    "person": "yo",
    "form": "vivo"
   },
   {
    "person": "tú",
    "form": "vives"
   },
   {
    "person": "él/ella",
    "form": "vive"
   },
   {
    "person": "nosotros",
    "form": "vivimos"
   },
   {
    "person": "vosotros",
    "form": "vivís"
   },
   {
    "person": "ellos/ellas",
    "form": "viven"
   }
  ]
 },
 {
  "verb": "ser",
  "meaning": "to be",
  "tense": "present",
  "forms": [
   {
    "person": "yo",
    "form": "soy"
   },
   {
    "person": "tú",
    "form": "eres"
   },
   {
    "person": "él/ella",
    "form": "es"
   },
   {
    "person": "nosotros",
    "form": "somos"
   },
   {
    "person": "vosotros",
    "form": "sois"
   },
   {
    "person": "ellos/ellas",
    "form": "son"
   }
  ]
 },
 {
  "verb": "estar",
  "meaning": "to be (state/location)",
  "tense": "present",
  "forms": [
   {
    "person": "yo",
    "form": "estoy"
   },
   {
    "person": "tú",
    "form": "estás"
   },
   {
    "person": "él/ella",
    "form": "está"
   },
   {
    "person": "nosotros",
    "form": "estamos"
   },
   {
    "person": "vosotros",
    "form": "estáis"
   },
   {
    "person": "ellos/ellas",
    "form": "están"
   }
  ]
 },
 {
  "verb": "tener",
  "meaning": "to have",
  "tense": "present",
  "forms": [
   {
    "person": "yo",
    "form": "tengo"
   },
   {
    "person": "tú",
    "form": "tienes"
   },
   {
    "person": "él/ella",
    "form": "tiene"
   },
   {
    "person": "nosotros",
    "form": "tenemos"
   },
   {
    "person": "vosotros",
    "form": "tenéis"
   },
   {
    "person": "ellos/ellas",
    "form": "tienen"
   }
  ]
 },
 {
  "verb": "ir",
  "meaning": "to go",
  "tense": "present",
  "forms": [
   {
    "person": "yo",
    "form": "voy"
   },
   {
    "person": "tú",
    "form": "vas"
   },
   {
    "person": "él/ella",
    "form": "va"
   },
   {
    "person": "nosotros",
    "form": "vamos"
   },
   {
    "person": "vosotros",
    "form": "vais"
   },
   {
    "person": "ellos/ellas",
    "form": "van"
   }
  ]
 },
 {
  "verb": "hablar",
  "meaning": "to speak",
  "tense": "preterite",
  "forms": [
   {
    "person": "yo",
    "form": "hablé"
   },
   {
    "person": "tú",
    "form": "hablaste"
   },
   {
    "person": "él/ella",
    "form": "habló"
   },
   {
    "person": "nosotros",
    "form": "hablamos"
   },
   {
    "person": "vosotros",
    "form": "hablasteis"
   },
   {
    "person": "ellos/ellas",
    "form": "hablaron"
   }
  ]
 },
 {
  "verb": "poder",
  "meaning": "to be able",
  "tense": "present",
  "forms": [
   {
    "person": "yo",
    "form": "puedo"
   },
   {
    "person": "tú",
    "form": "puedes"
   },
   {
    "person": "él/ella",
    "form": "puede"
   },
   {
    "person": "nosotros",
    "form": "podemos"
   },
   {
    "person": "vosotros",
    "form": "podéis"
   },
   {
    "person": "ellos/ellas",
    "form": "pueden"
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
  "example": "mesa (table)"
 },
 {
  "char": "i",
  "roman": "i",
  "sound": "ee as in see",
  "example": "sí (yes)"
 },
 {
  "char": "o",
  "roman": "o",
  "sound": "o as in go",
  "example": "sol (sun)"
 },
 {
  "char": "u",
  "roman": "u",
  "sound": "oo as in flute",
  "example": "luna (moon)"
 },
 {
  "char": "ñ",
  "roman": "ny",
  "sound": "ny as in canyon",
  "example": "niño (child)"
 },
 {
  "char": "ll",
  "roman": "y",
  "sound": "y as in yes (most regions)",
  "example": "llave (key)"
 },
 {
  "char": "rr",
  "roman": "rr",
  "sound": "rolled rr",
  "example": "perro (dog)"
 },
 {
  "char": "h",
  "roman": "silent",
  "sound": "always silent",
  "example": "hola (hello)"
 },
 {
  "char": "j",
  "roman": "kh",
  "sound": "kh like Scottish loch",
  "example": "jardín (garden)"
 },
 {
  "char": "g",
  "roman": "g/kh",
  "sound": "g before a/o/u, kh before e/i",
  "example": "gato (cat)"
 },
 {
  "char": "c",
  "roman": "k/th",
  "sound": "k before a/o/u, th/s before e/i",
  "example": "cena (dinner)"
 }
],
  culture: [
 {
  "title": "Sobremesa",
  "body": "After meals, conversation often lingers at the table. The sobremesa is social time, not a rush to clear plates."
 },
 {
  "title": "Greetings with warmth",
  "body": "A handshake is standard in business; friends may exchange a hug or cheek kisses depending on region and familiarity."
 },
 {
  "title": "Regional variety",
  "body": "Spanish varies across Spain and Latin America in vocabulary, pronunciation and the use of vosotros or vos."
 },
 {
  "title": "Fiestas and family",
  "body": "Local fiestas, patron saint days and family gatherings anchor the calendar in many towns."
 },
 {
  "title": "Tú and usted",
  "body": "Choosing tú or usted signals closeness or respect. When unsure with elders or officials, usted is safer."
 },
 {
  "title": "Food as identity",
  "body": "From tapas in Spain to tacos in Mexico and asado in Argentina, food carries regional pride and history."
 }
],
};
export default es;
