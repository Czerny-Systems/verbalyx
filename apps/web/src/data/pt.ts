// Verbalyx Portuguese (pt) content pack. Compact tuple rows are mapped to typed objects below.
import type { LanguagePack, Vocab, Phrase } from './types';

// [id, word, roman, meaning, pos, level, example, exampleEn, category]
type VocabRow = [string, string, string, string, string, string, string, string, string];
const vocabRows: VocabRow[] = [
  ["pt-vocab-greetings-01", "olá", "", "hello", "interjection", "A1", "Digo «olá».", "I say \"hello\".", "greetings"],
  ["pt-vocab-greetings-02", "adeus", "", "goodbye", "interjection", "A1", "Digo «adeus».", "I say \"goodbye\".", "greetings"],
  ["pt-vocab-greetings-03", "por favor", "", "please", "interjection", "A1", "Digo «por favor».", "I say \"please\".", "greetings"],
  ["pt-vocab-greetings-04", "obrigado", "", "thank you", "interjection", "A1", "Digo «obrigado».", "I say \"thank you\".", "greetings"],
  ["pt-vocab-greetings-05", "sim", "", "yes", "interjection", "A2", "Digo «sim».", "I say \"yes\".", "greetings"],
  ["pt-vocab-greetings-06", "não", "", "no", "interjection", "A2", "Digo «não».", "I say \"no\".", "greetings"],
  ["pt-vocab-greetings-07", "desculpe", "", "sorry", "interjection", "A2", "Digo «desculpe».", "I say \"sorry\".", "greetings"],
  ["pt-vocab-greetings-08", "com licença", "", "excuse me", "interjection", "B1", "Digo «com licença».", "I say \"excuse me\".", "greetings"],
  ["pt-vocab-greetings-09", "bom dia", "", "good morning", "interjection", "B1", "Digo «bom dia».", "I say \"good morning\".", "greetings"],
  ["pt-vocab-greetings-10", "boa noite", "", "good night", "interjection", "B2", "Digo «boa noite».", "I say \"good night\".", "greetings"],
  ["pt-vocab-greetings-11", "bem-vindo", "", "welcome", "interjection", "B2", "Digo «bem-vindo».", "I say \"welcome\".", "greetings"],
  ["pt-vocab-greetings-12", "até logo", "", "see you later", "interjection", "C1", "Digo «até logo».", "I say \"see you later\".", "greetings"],
  ["pt-vocab-food-01", "a água", "", "water", "noun", "A1", "Quero a água.", "I want the water.", "food"],
  ["pt-vocab-food-02", "o pão", "", "bread", "noun", "A1", "Quero o pão.", "I want the bread.", "food"],
  ["pt-vocab-food-03", "o arroz", "", "rice", "noun", "A1", "Quero o arroz.", "I want the rice.", "food"],
  ["pt-vocab-food-04", "o café", "", "coffee", "noun", "A1", "Quero o café.", "I want the coffee.", "food"],
  ["pt-vocab-food-05", "o chá", "", "tea", "noun", "A1", "Quero o chá.", "I want the tea.", "food"],
  ["pt-vocab-food-06", "o leite", "", "milk", "noun", "A1", "Quero o leite.", "I want the milk.", "food"],
  ["pt-vocab-food-07", "o queijo", "", "cheese", "noun", "A1", "Quero o queijo.", "I want the cheese.", "food"],
  ["pt-vocab-food-08", "o ovo", "", "egg", "noun", "A1", "Quero o ovo.", "I want the egg.", "food"],
  ["pt-vocab-food-09", "a maçã", "", "apple", "noun", "A1", "Quero a maçã.", "I want the apple.", "food"],
  ["pt-vocab-food-10", "a banana", "", "banana", "noun", "A1", "Quero a banana.", "I want the banana.", "food"],
  ["pt-vocab-food-11", "a laranja", "", "orange", "noun", "A2", "Quero a laranja.", "I want the orange.", "food"],
  ["pt-vocab-food-12", "o frango", "", "chicken", "noun", "A2", "Quero o frango.", "I want the chicken.", "food"],
  ["pt-vocab-food-13", "o peixe", "", "fish", "noun", "A2", "Quero o peixe.", "I want the fish.", "food"],
  ["pt-vocab-food-14", "a carne", "", "meat", "noun", "A2", "Quero a carne.", "I want the meat.", "food"],
  ["pt-vocab-food-15", "a sopa", "", "soup", "noun", "A2", "Quero a sopa.", "I want the soup.", "food"],
  ["pt-vocab-food-16", "a salada", "", "salad", "noun", "A2", "Quero a salada.", "I want the salad.", "food"],
  ["pt-vocab-food-17", "o bolo", "", "cake", "noun", "A2", "Quero o bolo.", "I want the cake.", "food"],
  ["pt-vocab-food-18", "o açúcar", "", "sugar", "noun", "B1", "Quero o açúcar.", "I want the sugar.", "food"],
  ["pt-vocab-food-19", "o sal", "", "salt", "noun", "B1", "Quero o sal.", "I want the salt.", "food"],
  ["pt-vocab-food-20", "o legume", "", "vegetable", "noun", "B1", "Quero o legume.", "I want the vegetable.", "food"],
  ["pt-vocab-food-21", "a fruta", "", "fruit", "noun", "B1", "Quero a fruta.", "I want the fruit.", "food"],
  ["pt-vocab-food-22", "o café da manhã", "", "breakfast", "noun", "B1", "Quero o café da manhã.", "I want the breakfast.", "food"],
  ["pt-vocab-food-23", "o almoço", "", "lunch", "noun", "B2", "Quero o almoço.", "I want the lunch.", "food"],
  ["pt-vocab-food-24", "o jantar", "", "dinner", "noun", "B2", "Quero o jantar.", "I want the dinner.", "food"],
  ["pt-vocab-food-25", "o restaurante", "", "restaurant", "noun", "B2", "Quero o restaurante.", "I want the restaurant.", "food"],
  ["pt-vocab-food-26", "o cardápio", "", "menu", "noun", "B2", "Quero o cardápio.", "I want the menu.", "food"],
  ["pt-vocab-food-27", "a conta", "", "bill", "noun", "C1", "Quero a conta.", "I want the bill.", "food"],
  ["pt-vocab-food-28", "delicioso", "", "delicious", "adjective", "C1", "É muito delicioso.", "It is very delicious.", "food"],
  ["pt-vocab-travel-01", "o aeroporto", "", "airport", "noun", "A1", "Aqui está o aeroporto.", "Here is the airport.", "travel"],
  ["pt-vocab-travel-02", "o trem", "", "train", "noun", "A1", "Aqui está o trem.", "Here is the train.", "travel"],
  ["pt-vocab-travel-03", "o ônibus", "", "bus", "noun", "A1", "Aqui está o ônibus.", "Here is the bus.", "travel"],
  ["pt-vocab-travel-04", "o carro", "", "car", "noun", "A1", "Aqui está o carro.", "Here is the car.", "travel"],
  ["pt-vocab-travel-05", "a passagem", "", "ticket", "noun", "A1", "Aqui está a passagem.", "Here is the ticket.", "travel"],
  ["pt-vocab-travel-06", "o hotel", "", "hotel", "noun", "A1", "Aqui está o hotel.", "Here is the hotel.", "travel"],
  ["pt-vocab-travel-07", "a rua", "", "street", "noun", "A1", "Aqui está a rua.", "Here is the street.", "travel"],
  ["pt-vocab-travel-08", "a cidade", "", "city", "noun", "A1", "Aqui está a cidade.", "Here is the city.", "travel"],
  ["pt-vocab-travel-09", "o mapa", "", "map", "noun", "A1", "Aqui está o mapa.", "Here is the map.", "travel"],
  ["pt-vocab-travel-10", "o passaporte", "", "passport", "noun", "A2", "Aqui está o passaporte.", "Here is the passport.", "travel"],
  ["pt-vocab-travel-11", "a bagagem", "", "luggage", "noun", "A2", "Aqui está a bagagem.", "Here is the luggage.", "travel"],
  ["pt-vocab-travel-12", "a estação", "", "station", "noun", "A2", "Aqui está a estação.", "Here is the station.", "travel"],
  ["pt-vocab-travel-13", "a praia", "", "beach", "noun", "A2", "Aqui está a praia.", "Here is the beach.", "travel"],
  ["pt-vocab-travel-14", "a ponte", "", "bridge", "noun", "A2", "Aqui está a ponte.", "Here is the bridge.", "travel"],
  ["pt-vocab-travel-15", "o mercado", "", "market", "noun", "B1", "Aqui está o mercado.", "Here is the market.", "travel"],
  ["pt-vocab-travel-16", "o museu", "", "museum", "noun", "B1", "Aqui está o museu.", "Here is the museum.", "travel"],
  ["pt-vocab-travel-17", "o parque", "", "park", "noun", "B1", "Aqui está o parque.", "Here is the park.", "travel"],
  ["pt-vocab-travel-18", "o táxi", "", "taxi", "noun", "B1", "Aqui está o táxi.", "Here is the taxi.", "travel"],
  ["pt-vocab-travel-19", "a bicicleta", "", "bicycle", "noun", "B1", "Aqui está a bicicleta.", "Here is the bicycle.", "travel"],
  ["pt-vocab-travel-20", "o barco", "", "boat", "noun", "B2", "Aqui está o barco.", "Here is the boat.", "travel"],
  ["pt-vocab-travel-21", "a viagem", "", "journey", "noun", "B2", "Aqui está a viagem.", "Here is the journey.", "travel"],
  ["pt-vocab-travel-22", "a ilha", "", "island", "noun", "B2", "Aqui está a ilha.", "Here is the island.", "travel"],
  ["pt-vocab-travel-23", "a aldeia", "", "village", "noun", "C1", "Aqui está a aldeia.", "Here is the village.", "travel"],
  ["pt-vocab-travel-24", "a fronteira", "", "border", "noun", "C1", "Aqui está a fronteira.", "Here is the border.", "travel"],
  ["pt-vocab-family-01", "a mãe", "", "mother", "noun", "A1", "Aqui está a mãe.", "Here is the mother.", "family"],
  ["pt-vocab-family-02", "o pai", "", "father", "noun", "A1", "Aqui está o pai.", "Here is the father.", "family"],
  ["pt-vocab-family-03", "a irmã", "", "sister", "noun", "A1", "Aqui está a irmã.", "Here is the sister.", "family"],
  ["pt-vocab-family-04", "o irmão", "", "brother", "noun", "A1", "Aqui está o irmão.", "Here is the brother.", "family"],
  ["pt-vocab-family-05", "a criança", "", "child", "noun", "A1", "Aqui está a criança.", "Here is the child.", "family"],
  ["pt-vocab-family-06", "a filha", "", "daughter", "noun", "A1", "Aqui está a filha.", "Here is the daughter.", "family"],
  ["pt-vocab-family-07", "o filho", "", "son", "noun", "A2", "Aqui está o filho.", "Here is the son.", "family"],
  ["pt-vocab-family-08", "a avó", "", "grandmother", "noun", "A2", "Aqui está a avó.", "Here is the grandmother.", "family"],
  ["pt-vocab-family-09", "o avô", "", "grandfather", "noun", "A2", "Aqui está o avô.", "Here is the grandfather.", "family"],
  ["pt-vocab-family-10", "o marido", "", "husband", "noun", "A2", "Aqui está o marido.", "Here is the husband.", "family"],
  ["pt-vocab-family-11", "a esposa", "", "wife", "noun", "A2", "Aqui está a esposa.", "Here is the wife.", "family"],
  ["pt-vocab-family-12", "o amigo", "", "friend", "noun", "B1", "Aqui está o amigo.", "Here is the friend.", "family"],
  ["pt-vocab-family-13", "a família", "", "family", "noun", "B1", "Aqui está a família.", "Here is the family.", "family"],
  ["pt-vocab-family-14", "o bebê", "", "baby", "noun", "B1", "Aqui está o bebê.", "Here is the baby.", "family"],
  ["pt-vocab-family-15", "o tio", "", "uncle", "noun", "B2", "Aqui está o tio.", "Here is the uncle.", "family"],
  ["pt-vocab-family-16", "a tia", "", "aunt", "noun", "B2", "Aqui está a tia.", "Here is the aunt.", "family"],
  ["pt-vocab-family-17", "o primo", "", "cousin", "noun", "C1", "Aqui está o primo.", "Here is the cousin.", "family"],
  ["pt-vocab-family-18", "o vizinho", "", "neighbor", "noun", "C1", "Aqui está o vizinho.", "Here is the neighbor.", "family"],
  ["pt-vocab-work-01", "o trabalho", "", "job", "noun", "A1", "Aqui está o trabalho.", "Here is the job.", "work"],
  ["pt-vocab-work-02", "o escritório", "", "office", "noun", "A1", "Aqui está o escritório.", "Here is the office.", "work"],
  ["pt-vocab-work-03", "o professor", "", "teacher", "noun", "A1", "Aqui está o professor.", "Here is the teacher.", "work"],
  ["pt-vocab-work-04", "o médico", "", "doctor", "noun", "A1", "Aqui está o médico.", "Here is the doctor.", "work"],
  ["pt-vocab-work-05", "o estudante", "", "student", "noun", "A1", "Aqui está o estudante.", "Here is the student.", "work"],
  ["pt-vocab-work-06", "o engenheiro", "", "engineer", "noun", "A1", "Aqui está o engenheiro.", "Here is the engineer.", "work"],
  ["pt-vocab-work-07", "a reunião", "", "meeting", "noun", "A1", "Aqui está a reunião.", "Here is the meeting.", "work"],
  ["pt-vocab-work-08", "o computador", "", "computer", "noun", "A2", "Aqui está o computador.", "Here is the computer.", "work"],
  ["pt-vocab-work-09", "o telefone", "", "phone", "noun", "A2", "Aqui está o telefone.", "Here is the phone.", "work"],
  ["pt-vocab-work-10", "o e-mail", "", "email", "noun", "A2", "Aqui está o e-mail.", "Here is the email.", "work"],
  ["pt-vocab-work-11", "o dinheiro", "", "money", "noun", "A2", "Aqui está o dinheiro.", "Here is the money.", "work"],
  ["pt-vocab-work-12", "o preço", "", "price", "noun", "A2", "Aqui está o preço.", "Here is the price.", "work"],
  ["pt-vocab-work-13", "a loja", "", "shop", "noun", "B1", "Aqui está a loja.", "Here is the shop.", "work"],
  ["pt-vocab-work-14", "o banco", "", "bank", "noun", "B1", "Aqui está o banco.", "Here is the bank.", "work"],
  ["pt-vocab-work-15", "a escola", "", "school", "noun", "B1", "Aqui está a escola.", "Here is the school.", "work"],
  ["pt-vocab-work-16", "a universidade", "", "university", "noun", "B1", "Aqui está a universidade.", "Here is the university.", "work"],
  ["pt-vocab-work-17", "o livro", "", "book", "noun", "B2", "Aqui está o livro.", "Here is the book.", "work"],
  ["pt-vocab-work-18", "a pergunta", "", "question", "noun", "B2", "Aqui está a pergunta.", "Here is the question.", "work"],
  ["pt-vocab-work-19", "a resposta", "", "answer", "noun", "C1", "Aqui está a resposta.", "Here is the answer.", "work"],
  ["pt-vocab-work-20", "o projeto", "", "project", "noun", "C1", "Aqui está o projeto.", "Here is the project.", "work"],
  ["pt-vocab-time-01", "hoje", "", "today", "noun", "A1", "É hoje.", "It is today.", "time"],
  ["pt-vocab-time-02", "amanhã", "", "tomorrow", "noun", "A1", "É amanhã.", "It is tomorrow.", "time"],
  ["pt-vocab-time-03", "ontem", "", "yesterday", "noun", "A1", "É ontem.", "It is yesterday.", "time"],
  ["pt-vocab-time-04", "o dia", "", "day", "noun", "A1", "É o dia.", "It is the day.", "time"],
  ["pt-vocab-time-05", "a semana", "", "week", "noun", "A1", "É a semana.", "It is the week.", "time"],
  ["pt-vocab-time-06", "o mês", "", "month", "noun", "A1", "É o mês.", "It is the month.", "time"],
  ["pt-vocab-time-07", "o ano", "", "year", "noun", "A2", "É o ano.", "It is the year.", "time"],
  ["pt-vocab-time-08", "a manhã", "", "morning", "noun", "A2", "É a manhã.", "It is the morning.", "time"],
  ["pt-vocab-time-09", "a tarde", "", "evening", "noun", "A2", "É a tarde.", "It is the evening.", "time"],
  ["pt-vocab-time-10", "a noite", "", "night", "noun", "A2", "É a noite.", "It is the night.", "time"],
  ["pt-vocab-time-11", "a hora", "", "hour", "noun", "A2", "É a hora.", "It is the hour.", "time"],
  ["pt-vocab-time-12", "o minuto", "", "minute", "noun", "B1", "É o minuto.", "It is the minute.", "time"],
  ["pt-vocab-time-13", "o fim de semana", "", "weekend", "noun", "B1", "É o fim de semana.", "It is the weekend.", "time"],
  ["pt-vocab-time-14", "a estação", "", "season", "noun", "B1", "É a estação.", "It is the season.", "time"],
  ["pt-vocab-time-15", "o aniversário", "", "birthday", "noun", "B2", "É o aniversário.", "It is the birthday.", "time"],
  ["pt-vocab-time-16", "as férias", "", "holiday", "noun", "B2", "É as férias.", "It is the holiday.", "time"],
  ["pt-vocab-time-17", "o calendário", "", "calendar", "noun", "C1", "É o calendário.", "It is the calendar.", "time"],
  ["pt-vocab-time-18", "o futuro", "", "future", "noun", "C1", "É o futuro.", "It is the future.", "time"],
  ["pt-vocab-nature-01", "o sol", "", "sun", "noun", "A1", "Aqui está o sol.", "Here is the sun.", "nature"],
  ["pt-vocab-nature-02", "a lua", "", "moon", "noun", "A1", "Aqui está a lua.", "Here is the moon.", "nature"],
  ["pt-vocab-nature-03", "a estrela", "", "star", "noun", "A1", "Aqui está a estrela.", "Here is the star.", "nature"],
  ["pt-vocab-nature-04", "o mar", "", "sea", "noun", "A1", "Aqui está o mar.", "Here is the sea.", "nature"],
  ["pt-vocab-nature-05", "o rio", "", "river", "noun", "A1", "Aqui está o rio.", "Here is the river.", "nature"],
  ["pt-vocab-nature-06", "a árvore", "", "tree", "noun", "A1", "Aqui está a árvore.", "Here is the tree.", "nature"],
  ["pt-vocab-nature-07", "a flor", "", "flower", "noun", "A1", "Aqui está a flor.", "Here is the flower.", "nature"],
  ["pt-vocab-nature-08", "a chuva", "", "rain", "noun", "A2", "Aqui está a chuva.", "Here is the rain.", "nature"],
  ["pt-vocab-nature-09", "a neve", "", "snow", "noun", "A2", "Aqui está a neve.", "Here is the snow.", "nature"],
  ["pt-vocab-nature-10", "o vento", "", "wind", "noun", "A2", "Aqui está o vento.", "Here is the wind.", "nature"],
  ["pt-vocab-nature-11", "o fogo", "", "fire", "noun", "A2", "Aqui está o fogo.", "Here is the fire.", "nature"],
  ["pt-vocab-nature-12", "a terra", "", "earth", "noun", "A2", "Aqui está a terra.", "Here is the earth.", "nature"],
  ["pt-vocab-nature-13", "o céu", "", "sky", "noun", "B1", "Aqui está o céu.", "Here is the sky.", "nature"],
  ["pt-vocab-nature-14", "o animal", "", "animal", "noun", "B1", "Aqui está o animal.", "Here is the animal.", "nature"],
  ["pt-vocab-nature-15", "o cachorro", "", "dog", "noun", "B1", "Aqui está o cachorro.", "Here is the dog.", "nature"],
  ["pt-vocab-nature-16", "o gato", "", "cat", "noun", "B1", "Aqui está o gato.", "Here is the cat.", "nature"],
  ["pt-vocab-nature-17", "o pássaro", "", "bird", "noun", "B2", "Aqui está o pássaro.", "Here is the bird.", "nature"],
  ["pt-vocab-nature-18", "a floresta", "", "forest", "noun", "B2", "Aqui está a floresta.", "Here is the forest.", "nature"],
  ["pt-vocab-nature-19", "o jardim", "", "garden", "noun", "C1", "Aqui está o jardim.", "Here is the garden.", "nature"],
  ["pt-vocab-nature-20", "o tempo", "", "weather", "noun", "C1", "Aqui está o tempo.", "Here is the weather.", "nature"],
  ["pt-vocab-body-01", "a cabeça", "", "head", "noun", "A1", "Aqui está a cabeça.", "Here is the head.", "body"],
  ["pt-vocab-body-02", "o olho", "", "eye", "noun", "A1", "Aqui está o olho.", "Here is the eye.", "body"],
  ["pt-vocab-body-03", "a orelha", "", "ear", "noun", "A1", "Aqui está a orelha.", "Here is the ear.", "body"],
  ["pt-vocab-body-04", "o nariz", "", "nose", "noun", "A1", "Aqui está o nariz.", "Here is the nose.", "body"],
  ["pt-vocab-body-05", "a boca", "", "mouth", "noun", "A1", "Aqui está a boca.", "Here is the mouth.", "body"],
  ["pt-vocab-body-06", "a mão", "", "hand", "noun", "A1", "Aqui está a mão.", "Here is the hand.", "body"],
  ["pt-vocab-body-07", "a perna", "", "leg", "noun", "A2", "Aqui está a perna.", "Here is the leg.", "body"],
  ["pt-vocab-body-08", "o coração", "", "heart", "noun", "A2", "Aqui está o coração.", "Here is the heart.", "body"],
  ["pt-vocab-body-09", "o cabelo", "", "hair", "noun", "A2", "Aqui está o cabelo.", "Here is the hair.", "body"],
  ["pt-vocab-body-10", "o rosto", "", "face", "noun", "A2", "Aqui está o rosto.", "Here is the face.", "body"],
  ["pt-vocab-body-11", "o braço", "", "arm", "noun", "A2", "Aqui está o braço.", "Here is the arm.", "body"],
  ["pt-vocab-body-12", "as costas", "", "back", "noun", "B1", "Aqui está as costas.", "Here is the back.", "body"],
  ["pt-vocab-body-13", "o dente", "", "tooth", "noun", "B1", "Aqui está o dente.", "Here is the tooth.", "body"],
  ["pt-vocab-body-14", "o pescoço", "", "neck", "noun", "B1", "Aqui está o pescoço.", "Here is the neck.", "body"],
  ["pt-vocab-body-15", "o dedo", "", "finger", "noun", "B2", "Aqui está o dedo.", "Here is the finger.", "body"],
  ["pt-vocab-body-16", "a pele", "", "skin", "noun", "B2", "Aqui está a pele.", "Here is the skin.", "body"],
  ["pt-vocab-body-17", "o osso", "", "bone", "noun", "C1", "Aqui está o osso.", "Here is the bone.", "body"],
  ["pt-vocab-body-18", "a saúde", "", "health", "noun", "C1", "Aqui está a saúde.", "Here is the health.", "body"],
  ["pt-vocab-emotions-01", "a felicidade", "", "happiness", "noun", "A1", "Sinto a felicidade.", "I feel happiness.", "emotions"],
  ["pt-vocab-emotions-02", "a tristeza", "", "sadness", "noun", "A1", "Sinto a tristeza.", "I feel sadness.", "emotions"],
  ["pt-vocab-emotions-03", "a raiva", "", "anger", "noun", "A1", "Sinto a raiva.", "I feel anger.", "emotions"],
  ["pt-vocab-emotions-04", "o cansaço", "", "tiredness", "noun", "A1", "Sinto o cansaço.", "I feel tiredness.", "emotions"],
  ["pt-vocab-emotions-05", "a fome", "", "hunger", "noun", "A1", "Sinto a fome.", "I feel hunger.", "emotions"],
  ["pt-vocab-emotions-06", "a sede", "", "thirst", "noun", "A2", "Sinto a sede.", "I feel thirst.", "emotions"],
  ["pt-vocab-emotions-07", "o medo", "", "fear", "noun", "A2", "Sinto o medo.", "I feel fear.", "emotions"],
  ["pt-vocab-emotions-08", "o amor", "", "love", "noun", "A2", "Sinto o amor.", "I feel love.", "emotions"],
  ["pt-vocab-emotions-09", "a esperança", "", "hope", "noun", "B1", "Sinto a esperança.", "I feel hope.", "emotions"],
  ["pt-vocab-emotions-10", "a alegria", "", "joy", "noun", "B1", "Sinto a alegria.", "I feel joy.", "emotions"],
  ["pt-vocab-emotions-11", "a coragem", "", "courage", "noun", "B1", "Sinto a coragem.", "I feel courage.", "emotions"],
  ["pt-vocab-emotions-12", "a calma", "", "calm", "noun", "B2", "Sinto a calma.", "I feel calm.", "emotions"],
  ["pt-vocab-emotions-13", "o orgulho", "", "pride", "noun", "B2", "Sinto o orgulho.", "I feel pride.", "emotions"],
  ["pt-vocab-emotions-14", "a solidão", "", "loneliness", "noun", "C1", "Sinto a solidão.", "I feel loneliness.", "emotions"],
  ["pt-vocab-home-01", "a casa", "", "house", "noun", "A1", "Aqui está a casa.", "Here is the house.", "home"],
  ["pt-vocab-home-02", "o quarto", "", "room", "noun", "A1", "Aqui está o quarto.", "Here is the room.", "home"],
  ["pt-vocab-home-03", "a cozinha", "", "kitchen", "noun", "A1", "Aqui está a cozinha.", "Here is the kitchen.", "home"],
  ["pt-vocab-home-04", "o banheiro", "", "bathroom", "noun", "A1", "Aqui está o banheiro.", "Here is the bathroom.", "home"],
  ["pt-vocab-home-05", "a cama", "", "bed", "noun", "A1", "Aqui está a cama.", "Here is the bed.", "home"],
  ["pt-vocab-home-06", "a mesa", "", "table", "noun", "A1", "Aqui está a mesa.", "Here is the table.", "home"],
  ["pt-vocab-home-07", "a cadeira", "", "chair", "noun", "A1", "Aqui está a cadeira.", "Here is the chair.", "home"],
  ["pt-vocab-home-08", "a porta", "", "door", "noun", "A1", "Aqui está a porta.", "Here is the door.", "home"],
  ["pt-vocab-home-09", "a janela", "", "window", "noun", "A1", "Aqui está a janela.", "Here is the window.", "home"],
  ["pt-vocab-home-10", "a chave", "", "key", "noun", "A2", "Aqui está a chave.", "Here is the key.", "home"],
  ["pt-vocab-home-11", "a parede", "", "wall", "noun", "A2", "Aqui está a parede.", "Here is the wall.", "home"],
  ["pt-vocab-home-12", "o chão", "", "floor", "noun", "A2", "Aqui está o chão.", "Here is the floor.", "home"],
  ["pt-vocab-home-13", "o telhado", "", "roof", "noun", "A2", "Aqui está o telhado.", "Here is the roof.", "home"],
  ["pt-vocab-home-14", "a luz", "", "light", "noun", "A2", "Aqui está a luz.", "Here is the light.", "home"],
  ["pt-vocab-home-15", "o relógio", "", "clock", "noun", "B1", "Aqui está o relógio.", "Here is the clock.", "home"],
  ["pt-vocab-home-16", "o quarto de dormir", "", "bedroom", "noun", "B1", "Aqui está o quarto de dormir.", "Here is the bedroom.", "home"],
  ["pt-vocab-home-17", "a roupa", "", "clothes", "noun", "B1", "Aqui está a roupa.", "Here is the clothes.", "home"],
  ["pt-vocab-home-18", "a camisa", "", "shirt", "noun", "B1", "Aqui está a camisa.", "Here is the shirt.", "home"],
  ["pt-vocab-home-19", "os sapatos", "", "shoes", "noun", "B1", "Aqui está os sapatos.", "Here is the shoes.", "home"],
  ["pt-vocab-home-20", "o chapéu", "", "hat", "noun", "B2", "Aqui está o chapéu.", "Here is the hat.", "home"],
  ["pt-vocab-home-21", "a bolsa", "", "bag", "noun", "B2", "Aqui está a bolsa.", "Here is the bag.", "home"],
  ["pt-vocab-home-22", "os óculos", "", "glasses", "noun", "B2", "Aqui está os óculos.", "Here is the glasses.", "home"],
  ["pt-vocab-home-23", "o espelho", "", "mirror", "noun", "C1", "Aqui está o espelho.", "Here is the mirror.", "home"],
  ["pt-vocab-home-24", "o sabão", "", "soap", "noun", "C1", "Aqui está o sabão.", "Here is the soap.", "home"],
  ["pt-vocab-verbs-01", "ser", "", "be", "verb", "A1", "Quero ser hoje.", "I want to be today.", "verbs"],
  ["pt-vocab-verbs-02", "ter", "", "have", "verb", "A1", "Quero ter hoje.", "I want to have today.", "verbs"],
  ["pt-vocab-verbs-03", "ir", "", "go", "verb", "A1", "Quero ir hoje.", "I want to go today.", "verbs"],
  ["pt-vocab-verbs-04", "vir", "", "come", "verb", "A1", "Quero vir hoje.", "I want to come today.", "verbs"],
  ["pt-vocab-verbs-05", "comer", "", "eat", "verb", "A1", "Quero comer hoje.", "I want to eat today.", "verbs"],
  ["pt-vocab-verbs-06", "beber", "", "drink", "verb", "A1", "Quero beber hoje.", "I want to drink today.", "verbs"],
  ["pt-vocab-verbs-07", "falar", "", "speak", "verb", "A1", "Quero falar hoje.", "I want to speak today.", "verbs"],
  ["pt-vocab-verbs-08", "ouvir", "", "listen", "verb", "A1", "Quero ouvir hoje.", "I want to listen today.", "verbs"],
  ["pt-vocab-verbs-09", "ler", "", "read", "verb", "A1", "Quero ler hoje.", "I want to read today.", "verbs"],
  ["pt-vocab-verbs-10", "escrever", "", "write", "verb", "A1", "Quero escrever hoje.", "I want to write today.", "verbs"],
  ["pt-vocab-verbs-11", "aprender", "", "learn", "verb", "A1", "Quero aprender hoje.", "I want to learn today.", "verbs"],
  ["pt-vocab-verbs-12", "ensinar", "", "teach", "verb", "A1", "Quero ensinar hoje.", "I want to teach today.", "verbs"],
  ["pt-vocab-verbs-13", "trabalhar", "", "work", "verb", "A1", "Quero trabalhar hoje.", "I want to work today.", "verbs"],
  ["pt-vocab-verbs-14", "viver", "", "live", "verb", "A2", "Quero viver hoje.", "I want to live today.", "verbs"],
  ["pt-vocab-verbs-15", "querer", "", "want", "verb", "A2", "Quero querer hoje.", "I want to want today.", "verbs"],
  ["pt-vocab-verbs-16", "precisar", "", "need", "verb", "A2", "Quero precisar hoje.", "I want to need today.", "verbs"],
  ["pt-vocab-verbs-17", "comprar", "", "buy", "verb", "A2", "Quero comprar hoje.", "I want to buy today.", "verbs"],
  ["pt-vocab-verbs-18", "vender", "", "sell", "verb", "A2", "Quero vender hoje.", "I want to sell today.", "verbs"],
  ["pt-vocab-verbs-19", "abrir", "", "open", "verb", "A2", "Quero abrir hoje.", "I want to open today.", "verbs"],
  ["pt-vocab-verbs-20", "fechar", "", "close", "verb", "A2", "Quero fechar hoje.", "I want to close today.", "verbs"],
  ["pt-vocab-verbs-21", "andar", "", "walk", "verb", "A2", "Quero andar hoje.", "I want to walk today.", "verbs"],
  ["pt-vocab-verbs-22", "correr", "", "run", "verb", "B1", "Quero correr hoje.", "I want to run today.", "verbs"],
  ["pt-vocab-verbs-23", "dormir", "", "sleep", "verb", "B1", "Quero dormir hoje.", "I want to sleep today.", "verbs"],
  ["pt-vocab-verbs-24", "acordar", "", "wake up", "verb", "B1", "Quero acordar hoje.", "I want to wake up today.", "verbs"],
  ["pt-vocab-verbs-25", "ver", "", "see", "verb", "B1", "Quero ver hoje.", "I want to see today.", "verbs"],
  ["pt-vocab-verbs-26", "ouvir", "", "hear", "verb", "B1", "Quero ouvir hoje.", "I want to hear today.", "verbs"],
  ["pt-vocab-verbs-27", "saber", "", "know", "verb", "B1", "Quero saber hoje.", "I want to know today.", "verbs"],
  ["pt-vocab-verbs-28", "pensar", "", "think", "verb", "B1", "Quero pensar hoje.", "I want to think today.", "verbs"],
  ["pt-vocab-verbs-29", "ajudar", "", "help", "verb", "B2", "Quero ajudar hoje.", "I want to help today.", "verbs"],
  ["pt-vocab-verbs-30", "perguntar", "", "ask", "verb", "B2", "Quero perguntar hoje.", "I want to ask today.", "verbs"],
  ["pt-vocab-verbs-31", "dar", "", "give", "verb", "B2", "Quero dar hoje.", "I want to give today.", "verbs"],
  ["pt-vocab-verbs-32", "pegar", "", "take", "verb", "B2", "Quero pegar hoje.", "I want to take today.", "verbs"],
  ["pt-vocab-verbs-33", "fazer", "", "make", "verb", "B2", "Quero fazer hoje.", "I want to make today.", "verbs"],
  ["pt-vocab-verbs-34", "brincar", "", "play", "verb", "C1", "Quero brincar hoje.", "I want to play today.", "verbs"],
  ["pt-vocab-verbs-35", "viajar", "", "travel", "verb", "C1", "Quero viajar hoje.", "I want to travel today.", "verbs"],
  ["pt-vocab-verbs-36", "lembrar", "", "remember", "verb", "C1", "Quero lembrar hoje.", "I want to remember today.", "verbs"],
  ["pt-vocab-adjectives-01", "grande", "", "big", "adjective", "A1", "É muito grande.", "It is very big.", "adjectives"],
  ["pt-vocab-adjectives-02", "pequeno", "", "small", "adjective", "A1", "É muito pequeno.", "It is very small.", "adjectives"],
  ["pt-vocab-adjectives-03", "novo", "", "new", "adjective", "A1", "É muito novo.", "It is very new.", "adjectives"],
  ["pt-vocab-adjectives-04", "velho", "", "old", "adjective", "A1", "É muito velho.", "It is very old.", "adjectives"],
  ["pt-vocab-adjectives-05", "bom", "", "good", "adjective", "A1", "É muito bom.", "It is very good.", "adjectives"],
  ["pt-vocab-adjectives-06", "mau", "", "bad", "adjective", "A1", "É muito mau.", "It is very bad.", "adjectives"],
  ["pt-vocab-adjectives-07", "bonito", "", "beautiful", "adjective", "A1", "É muito bonito.", "It is very beautiful.", "adjectives"],
  ["pt-vocab-adjectives-08", "rápido", "", "fast", "adjective", "A1", "É muito rápido.", "It is very fast.", "adjectives"],
  ["pt-vocab-adjectives-09", "lento", "", "slow", "adjective", "A1", "É muito lento.", "It is very slow.", "adjectives"],
  ["pt-vocab-adjectives-10", "fácil", "", "easy", "adjective", "A2", "É muito fácil.", "It is very easy.", "adjectives"],
  ["pt-vocab-adjectives-11", "difícil", "", "difficult", "adjective", "A2", "É muito difícil.", "It is very difficult.", "adjectives"],
  ["pt-vocab-adjectives-12", "importante", "", "important", "adjective", "A2", "É muito importante.", "It is very important.", "adjectives"],
  ["pt-vocab-adjectives-13", "quente", "", "hot", "adjective", "A2", "É muito quente.", "It is very hot.", "adjectives"],
  ["pt-vocab-adjectives-14", "frio", "", "cold", "adjective", "A2", "É muito frio.", "It is very cold.", "adjectives"],
  ["pt-vocab-adjectives-15", "morno", "", "warm", "adjective", "B1", "É muito morno.", "It is very warm.", "adjectives"],
  ["pt-vocab-adjectives-16", "jovem", "", "young", "adjective", "B1", "É muito jovem.", "It is very young.", "adjectives"],
  ["pt-vocab-adjectives-17", "forte", "", "strong", "adjective", "B1", "É muito forte.", "It is very strong.", "adjectives"],
  ["pt-vocab-adjectives-18", "fraco", "", "weak", "adjective", "B1", "É muito fraco.", "It is very weak.", "adjectives"],
  ["pt-vocab-adjectives-19", "rico", "", "rich", "adjective", "B1", "É muito rico.", "It is very rich.", "adjectives"],
  ["pt-vocab-adjectives-20", "pobre", "", "poor", "adjective", "B2", "É muito pobre.", "It is very poor.", "adjectives"],
  ["pt-vocab-adjectives-21", "limpo", "", "clean", "adjective", "B2", "É muito limpo.", "It is very clean.", "adjectives"],
  ["pt-vocab-adjectives-22", "sujo", "", "dirty", "adjective", "B2", "É muito sujo.", "It is very dirty.", "adjectives"],
  ["pt-vocab-adjectives-23", "perto", "", "near", "adjective", "C1", "É muito perto.", "It is very near.", "adjectives"],
  ["pt-vocab-adjectives-24", "longe", "", "far", "adjective", "C1", "É muito longe.", "It is very far.", "adjectives"],
  ["pt-vocab-work-21", "a prestação de contas", "", "accountability", "noun", "C2", "A prestação de contas reforça a confiança pública.", "Accountability strengthens public trust.", "work"],
  ["pt-vocab-work-22", "o consenso", "", "consensus", "noun", "C2", "Chegaram a um consenso após meses de negociação.", "They reached a consensus after months of negotiation.", "work"],
  ["pt-vocab-work-23", "a discrição", "", "discretion; confidentiality", "noun", "C2", "Tratou do assunto com absoluta discrição.", "She handled the matter with complete discretion.", "work"],
  ["pt-vocab-work-24", "o prazo improrrogável", "", "non-extendable deadline", "noun", "C2", "O prazo improrrogável termina na sexta-feira.", "The non-extendable deadline ends on Friday.", "work"],
  ["pt-vocab-verbs-37", "dar por adquirido", "", "to take for granted", "verb", "C2", "Não dês o apoio dele por adquirido.", "Do not take his support for granted.", "verbs"],
  ["pt-vocab-verbs-38", "matizar", "", "to qualify; to add nuance to", "verb", "C2", "Convém matizar essa afirmação.", "That claim should be qualified.", "verbs"],
  ["pt-vocab-verbs-39", "prescindir de", "", "to do without; to dispense with", "verb", "C2", "Podemos prescindir dessa formalidade.", "We can do without that formality.", "verbs"],
  ["pt-vocab-verbs-40", "ater-se a", "", "to abide by; to stick to", "verb", "C2", "Deve ater-se ao que foi acordado.", "He must abide by what was agreed.", "verbs"],
  ["pt-vocab-adjectives-25", "ineludível", "", "unavoidable; inescapable", "adjective", "C2", "É uma responsabilidade ineludível.", "It is an unavoidable responsibility.", "adjectives"],
  ["pt-vocab-adjectives-26", "pormenorizado", "", "detailed; itemised", "adjective", "C2", "Apresentou um relatório pormenorizado.", "She presented a detailed report.", "adjectives"],
  ["pt-vocab-adjectives-27", "desmesurado", "", "excessive; disproportionate", "adjective", "C2", "O custo revelou-se desmesurado.", "The cost turned out to be excessive.", "adjectives"],
  ["pt-vocab-adjectives-28", "enternecedor", "", "endearing; touching", "adjective", "C2", "Guarda uma recordação enternecedora da infância.", "He keeps an endearing memory of his childhood.", "adjectives"],
  ["pt-vocab-emotions-15", "a saudade", "", "longing for someone or something absent", "noun", "C2", "Sente saudade da sua terra natal.", "She feels a longing for her homeland.", "emotions"],
  ["pt-vocab-emotions-16", "o sossego", "", "peace of mind; calm", "noun", "C2", "Procurava sossego longe do ruído.", "He sought peace of mind away from the noise.", "emotions"],
  ["pt-vocab-emotions-17", "o desassossego", "", "unease; restlessness", "noun", "C2", "A notícia causou-lhe um profundo desassossego.", "The news caused her deep unease.", "emotions"],
  ["pt-vocab-emotions-18", "o regozijo", "", "rejoicing; delight", "noun", "C2", "A notícia foi recebida com regozijo.", "The news was received with delight.", "emotions"],
];
const vocab: Vocab[] = vocabRows.map(([id, word, roman, meaning, pos, level, example, exampleEn, category]) => ({
  id, word, ...(roman ? { roman } : {}), meaning, pos, level, example, exampleEn, category,
}));

// [id, text, roman, meaning, situation, level]
type PhraseRow = [string, string, string, string, string, string];
const phraseRows: PhraseRow[] = [
  ["pt-phrase-01", "Olá! Como você está?", "", "Hello, how are you?", "greeting", "A1"],
  ["pt-phrase-02", "Estou bem, obrigado.", "", "I am fine, thank you.", "greeting", "A1"],
  ["pt-phrase-03", "Como você se chama?", "", "What is your name?", "introductions", "A1"],
  ["pt-phrase-04", "Meu nome é Ana.", "", "My name is Ana.", "introductions", "A1"],
  ["pt-phrase-05", "De onde você é?", "", "Where are you from?", "introductions", "A1"],
  ["pt-phrase-06", "Sou do Canadá.", "", "I am from Canada.", "introductions", "A1"],
  ["pt-phrase-07", "Você fala inglês?", "", "Do you speak English?", "language", "A1"],
  ["pt-phrase-08", "Falo um pouco.", "", "I speak a little.", "language", "A1"],
  ["pt-phrase-09", "Não entendo.", "", "I do not understand.", "language", "A1"],
  ["pt-phrase-10", "Você pode repetir, por favor?", "", "Can you repeat that, please?", "language", "A2"],
  ["pt-phrase-11", "Quanto custa isto?", "", "How much does this cost?", "shopping", "A1"],
  ["pt-phrase-12", "É muito caro.", "", "That is too expensive.", "shopping", "A2"],
  ["pt-phrase-13", "Eu gostaria de um café, por favor.", "", "I would like a coffee, please.", "cafe", "A1"],
  ["pt-phrase-14", "A conta, por favor.", "", "The bill, please.", "restaurant", "A1"],
  ["pt-phrase-15", "Onde fica o banheiro?", "", "Where is the bathroom?", "directions", "A1"],
  ["pt-phrase-16", "Onde fica a estação de trem?", "", "Where is the train station?", "directions", "A1"],
  ["pt-phrase-17", "Vire à esquerda na esquina.", "", "Turn left at the corner.", "directions", "A2"],
  ["pt-phrase-18", "Siga em frente.", "", "Go straight ahead.", "directions", "A2"],
  ["pt-phrase-19", "Preciso de ajuda.", "", "I need help.", "emergency", "A1"],
  ["pt-phrase-20", "Chame um médico, por favor.", "", "Call a doctor, please.", "emergency", "A2"],
  ["pt-phrase-21", "Tenho uma reserva.", "", "I have a reservation.", "hotel", "A2"],
  ["pt-phrase-22", "A que horas é o café da manhã?", "", "What time is breakfast?", "hotel", "A2"],
  ["pt-phrase-23", "Uma passagem para o centro, por favor.", "", "A ticket to the city center, please.", "transport", "A2"],
  ["pt-phrase-24", "Quando o ônibus sai?", "", "When does the bus leave?", "transport", "A2"],
  ["pt-phrase-25", "Estou perdido.", "", "I am lost.", "travel", "A2"],
  ["pt-phrase-26", "Você pode me mostrar no mapa?", "", "Can you show me on the map?", "travel", "A2"],
  ["pt-phrase-27", "Que horas são?", "", "What time is it?", "time", "A1"],
  ["pt-phrase-28", "Até amanhã.", "", "See you tomorrow.", "farewell", "A1"],
  ["pt-phrase-29", "Feliz aniversário!", "", "Happy birthday!", "celebration", "A1"],
  ["pt-phrase-30", "Parabéns!", "", "Congratulations!", "celebration", "A2"],
  ["pt-phrase-31", "Desculpe pelo atraso.", "", "I am sorry I am late.", "apology", "A2"],
  ["pt-phrase-32", "Sem problema.", "", "No problem at all.", "apology", "A1"],
  ["pt-phrase-33", "Concordo com você.", "", "I agree with you.", "opinion", "B1"],
  ["pt-phrase-34", "Na minha opinião, depende.", "", "In my opinion, it depends.", "opinion", "B1"],
  ["pt-phrase-35", "Podemos nos encontrar na próxima semana?", "", "Could we meet next week?", "work", "B1"],
  ["pt-phrase-36", "Vou te enviar um e-mail.", "", "I will send you an email.", "work", "B1"],
  ["pt-phrase-37", "Estudo há dois anos.", "", "I have been learning for two years.", "language", "B1"],
  ["pt-phrase-38", "A prática leva à perfeição.", "", "Practice makes progress.", "motivation", "B1"],
  ["pt-phrase-39", "Está chovendo canivetes.", "", "It is raining cats and dogs.", "weather", "B2"],
  ["pt-phrase-40", "Antes tarde do que nunca.", "", "Better late than never.", "wisdom", "B2"],
  ["pt-phrase-41", "Ações falam mais que palavras.", "", "Actions speak louder than words.", "wisdom", "C1"],
  ["pt-phrase-42", "Conhecimento é poder.", "", "Knowledge is power.", "wisdom", "C1"],
  ["pt-phrase-43", "No fim de contas, os factos falam por si.", "", "At the end of the day, the facts speak for themselves.", "wisdom", "C2"],
  ["pt-phrase-44", "Não faças disso um bicho de sete cabeças; convém manter o sentido das proporções.", "", "Do not make a mountain out of it; it is best to keep a sense of proportion.", "opinion", "C2"],
];
const phrases: Phrase[] = phraseRows.map(([id, text, roman, meaning, situation, level]) => ({
  id, text, ...(roman ? { roman } : {}), meaning, situation, level,
}));

export const pt: LanguagePack = {
  code: "pt",
  name: "Portuguese",
  nativeName: "Português",
  flagLabel: "Brazil",
  family: "Romance (Indo-European)",
  speakers: "About 260 million speakers worldwide",
  script: "Latin alphabet",
  greeting: "Olá! Como você está?",
  vocab,
  phrases,
  grammar: [
 {
  "id": "pt-grammar-01",
  "title": "Ser vs. estar",
  "level": "A1",
  "rule": "Ser is identity and origin; estar is state and location.",
  "why": "Portuguese splits 'to be' like Spanish, with its own idioms.",
  "examples": [
   {
    "text": "Sou do Brasil.",
    "meaning": "I am from Brazil."
   },
   {
    "text": "Estou cansado hoje.",
    "meaning": "I am tired today."
   },
   {
    "text": "A casa fica na esquina.",
    "meaning": "The house is on the corner."
   }
  ],
  "mistakes": [
   "Saying 'sou cansado' for today.",
   "Using ser for temporary location."
  ],
  "culture": " 'Tudo bem?' greets and answers itself in Brazil.",
  "practice": [
   {
    "prompt": "___ do Brasil.",
    "answer": "Sou",
    "choices": [
     "Sou",
     "Estou",
     "Tenho de"
    ]
   },
   {
    "prompt": "O café ___ quente.",
    "answer": "está",
    "choices": [
     "está",
     "é de",
     "sou"
    ]
   },
   {
    "prompt": "Nós ___ estudantes.",
    "answer": "somos",
    "choices": [
     "somos",
     "estamos de",
     "temos de"
    ]
   }
  ]
 },
 {
  "id": "pt-grammar-02",
  "title": "Gender and articles",
  "level": "A1",
  "rule": "O/a, os/as agree with masculine/feminine nouns.",
  "why": "Agreement flows into adjectives and pronouns.",
  "examples": [
   {
    "text": "o livro novo",
    "meaning": "the new book"
   },
   {
    "text": "a casa grande",
    "meaning": "the big house"
   },
   {
    "text": "as flores vermelhas",
    "meaning": "the red flowers"
   }
  ],
  "mistakes": [
   "Assuming -a always feminine (o mapa).",
   "Forgetting plural agreement."
  ],
  "culture": "Diminutives like cafezinho soften requests warmly.",
  "practice": [
   {
    "prompt": "___ mesa",
    "answer": "a",
    "choices": [
     "a",
     "o",
     "os de"
    ]
   },
   {
    "prompt": "___ cachorros",
    "answer": "os",
    "choices": [
     "os",
     "a",
     "uma de"
    ]
   },
   {
    "prompt": "___ água fria",
    "answer": "a",
    "choices": [
     "a",
     "as",
     "uns de"
    ]
   }
  ]
 },
 {
  "id": "pt-grammar-03",
  "title": "Present tense regular verbs",
  "level": "A1",
  "rule": "-ar/-er/-ir: falo, como, vivo; você takes third-person forms.",
  "why": "Brazilian speech centers você, simplifying conjugation.",
  "examples": [
   {
    "text": "Falo português todo dia.",
    "meaning": "I speak Portuguese every day."
   },
   {
    "text": "Ela come ao meio-dia.",
    "meaning": "She eats at noon."
   },
   {
    "text": "Moramos em Lisboa.",
    "meaning": "We live in Lisbon."
   }
  ],
  "mistakes": [
   "Using tu forms with você.",
   "Keeping infinitive after eu."
  ],
  "culture": "European and Brazilian Portuguese differ in pronouns and pronunciation.",
  "practice": [
   {
    "prompt": "Eu ___ café.",
    "answer": "bebo",
    "choices": [
     "bebo",
     "bebes",
     "bebem"
    ]
   },
   {
    "prompt": "Eles ___ no escritório.",
    "answer": "trabalham",
    "choices": [
     "trabalham",
     "trabalho",
     "trabalha"
    ]
   },
   {
    "prompt": "Você ___ muito bem.",
    "answer": "lê",
    "choices": [
     "lê",
     "leio",
     "leem"
    ]
   }
  ]
 },
 {
  "id": "pt-grammar-04",
  "title": "Ter and age",
  "level": "A1",
  "rule": "Ter expresses age, hunger and obligation with que/de.",
  "why": "States are possessions, as in Spanish.",
  "examples": [
   {
    "text": "Tenho trinta anos.",
    "meaning": "I am thirty years old."
   },
   {
    "text": "Estou com fome.",
    "meaning": "I am hungry."
   },
   {
    "text": "Tenho que trabalhar.",
    "meaning": "I have to work."
   }
  ],
  "mistakes": [
   "Saying 'sou trinta anos'.",
   "Dropping que in obligation."
  ],
  "culture": " 'Estar com fome' is the Brazilian everyday form.",
  "practice": [
   {
    "prompt": "Ela ___ sede.",
    "answer": "está com",
    "choices": [
     "está com",
     "é de",
     "sou"
    ]
   },
   {
    "prompt": "___ que sair agora.",
    "answer": "Tenho",
    "choices": [
     "Tenho",
     "Sou",
     "Estou de"
    ]
   },
   {
    "prompt": "Quantos anos você ___?",
    "answer": "tem",
    "choices": [
     "tem",
     "é",
     "está"
    ]
   }
  ]
 },
 {
  "id": "pt-grammar-05",
  "title": "Gostar de",
  "level": "A2",
  "rule": "Gostar always takes de: gosto de música, gosto de viajar.",
  "why": "The preposition is part of the verb's grammar.",
  "examples": [
   {
    "text": "Gosto de música.",
    "meaning": "I like music."
   },
   {
    "text": "Ela gosta de praias.",
    "meaning": "She likes beaches."
   },
   {
    "text": "Você gosta de viajar?",
    "meaning": "Do you like traveling?"
   }
  ],
  "mistakes": [
   "Dropping de after gostar.",
   "Confusing gostar with querer."
  ],
  "culture": "Complimenting food: 'que delícia!' delights hosts.",
  "practice": [
   {
    "prompt": "Gosto ___ café.",
    "answer": "de",
    "choices": [
     "de",
     "a de",
     "em de"
    ]
   },
   {
    "prompt": "Ela gosta ___ ler.",
    "answer": "de",
    "choices": [
     "de",
     "a de",
     "por de"
    ]
   },
   {
    "prompt": "Você gosta ___ flores?",
    "answer": "de",
    "choices": [
     "de",
     "a de",
     "em de"
    ]
   }
  ]
 },
 {
  "id": "pt-grammar-06",
  "title": "Pretérito vs. imperfeito",
  "level": "A2",
  "rule": "Pretérito narrates completed events; imperfeito sets scenes and habits.",
  "why": "Storytelling needs background and plot tenses.",
  "examples": [
   {
    "text": "Ontem fui ao mercado.",
    "meaning": "Yesterday I went to the market."
   },
   {
    "text": "Quando era criança, brincava fora.",
    "meaning": "When I was a child, I played outside."
   },
   {
    "text": "Chovia quando saí.",
    "meaning": "It was raining when I left."
   }
  ],
  "mistakes": [
   "Using pretérito for childhood habits.",
   "Using imperfeito for single trips."
  ],
  "culture": "Family stories at Sunday almoço keep both alive.",
  "practice": [
   {
    "prompt": "Ontem ___ uma carta.",
    "answer": "escrevi",
    "choices": [
     "escrevi",
     "escrevia sempre",
     "escrevo ontem"
    ]
   },
   {
    "prompt": "De criança, ___ no parque.",
    "answer": "brincava",
    "choices": [
     "brincava",
     "brinquei uma vez",
     "brincarei"
    ]
   },
   {
    "prompt": "Enquanto cozinhava, o telefone ___ .",
    "answer": "tocou",
    "choices": [
     "tocou",
     "tocava todo dia",
     "toca ontem"
    ]
   }
  ]
 },
 {
  "id": "pt-grammar-07",
  "title": "Reflexive and pronominal verbs",
  "level": "A2",
  "rule": "Levantar-se: eu me levanto; Brazilian speech often drops pronouns informally.",
  "why": "Pronoun placement differs between Brazil and Portugal.",
  "examples": [
   {
    "text": "Eu me levanto às seis.",
    "meaning": "I get up at six."
   },
   {
    "text": "Ela se veste rápido.",
    "meaning": "She gets dressed quickly."
   },
   {
    "text": "Nós nos deitamos tarde.",
    "meaning": "We go to bed late."
   }
  ],
  "mistakes": [
   "Wrong pronoun for nós.",
   "European placement in Brazilian casual speech."
  ],
  "culture": " 'A gente' often replaces nós in Brazil.",
  "practice": [
   {
    "prompt": "Eu ___ às sete.",
    "answer": "me acordo",
    "choices": [
     "me acordo",
     "se acorda",
     "acordo me"
    ]
   },
   {
    "prompt": "Ela ___ o cabelo.",
    "answer": "lava",
    "choices": [
     "lava",
     "me lava de",
     "lavar se"
    ]
   },
   {
    "prompt": "Nós ___ cedo.",
    "answer": "nos deitamos",
    "choices": [
     "nos deitamos",
     "se deitamos",
     "deitamos nos"
    ]
   }
  ]
 },
 {
  "id": "pt-grammar-08",
  "title": "Por vs. para",
  "level": "B1",
  "rule": "Para is purpose/destination; por is cause, exchange, duration.",
  "why": "Both mean 'for', direction decides.",
  "examples": [
   {
    "text": "Este presente é para você.",
    "meaning": "This gift is for you."
   },
   {
    "text": "Obrigado pela ajuda.",
    "meaning": "Thanks for the help."
   },
   {
    "text": "Saímos para Lisboa amanhã.",
    "meaning": "We leave for Lisbon tomorrow."
   }
  ],
  "mistakes": [
   "Using por for deadlines.",
   "Using para in thanks."
  ],
  "culture": " 'Por favor' and 'obrigado por' frame politeness.",
  "practice": [
   {
    "prompt": "Estudo ___ aprender.",
    "answer": "para",
    "choices": [
     "para",
     "por",
     "de"
    ]
   },
   {
    "prompt": "Obrigado ___ vir.",
    "answer": "por",
    "choices": [
     "por",
     "para",
     "a"
    ]
   },
   {
    "prompt": "Preciso disto ___ segunda.",
    "answer": "para",
    "choices": [
     "para",
     "por",
     "em"
    ]
   }
  ]
 },
 {
  "id": "pt-grammar-09",
  "title": "Subjuntivo basics",
  "level": "B1",
  "rule": "After espero que, quero que: espero que você venha.",
  "why": "It marks wishes and doubt.",
  "examples": [
   {
    "text": "Espero que tenha sorte.",
    "meaning": "I hope you are lucky."
   },
   {
    "text": "Quero que você venha.",
    "meaning": "I want you to come."
   },
   {
    "text": "É importante que descanse.",
    "meaning": "It is important that you rest."
   }
  ],
  "mistakes": [
   "Indicative after quero que.",
   "Subjunctive for known facts."
  ],
  "culture": " 'Tomara!' wishes hopefully in one word.",
  "practice": [
   {
    "prompt": "Quero que você ___ amanhã.",
    "answer": "venha",
    "choices": [
     "venha",
     "vem",
     "virá seguro"
    ]
   },
   {
    "prompt": "Duvido que ___ verdade.",
    "answer": "seja",
    "choices": [
     "seja",
     "é",
     "foi ontem"
    ]
   },
   {
    "prompt": "É bom que ___ exercício.",
    "answer": "faça",
    "choices": [
     "faça",
     "faz sempre",
     "fará ontem"
    ]
   }
  ]
 },
 {
  "id": "pt-grammar-10",
  "title": "Personal infinitive",
  "level": "B1",
  "rule": "Portuguese inflects infinitives: para eu fazer, para nós irmos.",
  "why": "Unique among major Romance languages, it clarifies subjects.",
  "examples": [
   {
    "text": "Para eu aprender, preciso praticar.",
    "meaning": "For me to learn, I need to practice."
   },
   {
    "text": "Antes de saírem, fecharam a porta.",
    "meaning": "Before leaving, they closed the door."
   },
   {
    "text": "É melhor nós irmos agora.",
    "meaning": "It is better for us to go now."
   }
  ],
  "mistakes": [
   "Using plain infinitive where subject changes.",
   "Confusing with future subjunctive."
  ],
  "culture": "Formal writing prizes the personal infinitive's precision.",
  "practice": [
   {
    "prompt": "Para eu ___, preciso de tempo.",
    "answer": "aprender",
    "choices": [
     "aprender",
     "aprende de",
     "aprendendo de"
    ]
   },
   {
    "prompt": "Antes de eles ___, ligaram.",
    "answer": "saírem",
    "choices": [
     "saírem",
     "sair de",
     "saindo de"
    ]
   },
   {
    "prompt": "É melhor nós ___ agora.",
    "answer": "irmos",
    "choices": [
     "irmos",
     "ir de",
     "indo de"
    ]
   }
  ]
 },
 {
  "id": "pt-grammar-11",
  "title": "Conditional politeness",
  "level": "B2",
  "rule": "Gostaria and poderia soften requests.",
  "why": "Politeness rides on conditional forms.",
  "examples": [
   {
    "text": "Eu gostaria de um café.",
    "meaning": "I would like a coffee."
   },
   {
    "text": "Você poderia repetir?",
    "meaning": "Could you repeat?"
   },
   {
    "text": "Com mais tempo, viajaria mais.",
    "meaning": "With more time, I would travel more."
   }
  ],
  "mistakes": [
   "Using quero bluntly in shops.",
   "Confusing conditional with imperfect."
  ],
  "culture": " 'Pois não?' politely offers help in Brazil.",
  "practice": [
   {
    "prompt": "Eu ___ de um chá.",
    "answer": "gostaria",
    "choices": [
     "gostaria",
     "quero ontem",
     "gostarei ontem"
    ]
   },
   {
    "prompt": "Você ___ me ajudar?",
    "answer": "poderia",
    "choices": [
     "poderia",
     "pode ontem",
     "poderá ontem"
    ]
   },
   {
    "prompt": "Se tivesse dinheiro, ___ .",
    "answer": "viajaria",
    "choices": [
     "viajaria",
     "viajo ontem",
     "viajei"
    ]
   }
  ]
 },
 {
  "id": "pt-grammar-12",
  "title": "Se clauses and future subjunctive",
  "level": "C1",
  "rule": "Se + future subjunctive for open conditions: se eu tiver tempo, vou.",
  "why": "Portuguese keeps a living future subjunctive.",
  "examples": [
   {
    "text": "Se eu tiver tempo, te ligo.",
    "meaning": "If I have time, I will call you."
   },
   {
    "text": "Se fosse rico, ajudaria minha família.",
    "meaning": "If I were rich, I would help my family."
   },
   {
    "text": "Quando você chegar, me avise.",
    "meaning": "When you arrive, let me know."
   }
  ],
  "mistakes": [
   "Using present indicative after se for future.",
   "Conditional directly after se."
  ],
  "culture": "Proverbs like 'se não tem tu, vai tu mesmo' play with conditions.",
  "practice": [
   {
    "prompt": "Se eu ___ tempo, vou.",
    "answer": "tiver",
    "choices": [
     "tiver",
     "tenho ontem",
     "teria"
    ]
   },
   {
    "prompt": "Se ___ rico, ajudaria.",
    "answer": "fosse",
    "choices": [
     "fosse",
     "seria",
     "sou ontem"
    ]
   },
   {
    "prompt": "Quando você ___, me avise.",
    "answer": "chegar",
    "choices": [
     "chegar",
     "chega ontem",
     "chegaria"
    ]
   }
  ]
 }
],
  dialogues: [
 {
  "id": "pt-dialogue-01",
  "title": "At the Cafe",
  "scenario": "Ordering drinks",
  "level": "A1",
  "lines": [
   {
    "speaker": "Beatriz",
    "text": "Olá! O que você deseja?",
    "meaning": "Hello! What would you like?"
   },
   {
    "speaker": "Rafael",
    "text": "Um café com leite, por favor.",
    "meaning": "A coffee with milk, please."
   },
   {
    "speaker": "Beatriz",
    "text": "Mais alguma coisa?",
    "meaning": "Anything else?"
   },
   {
    "speaker": "Rafael",
    "text": "Um pedaço de bolo também, por favor.",
    "meaning": "A piece of cake too, please."
   },
   {
    "speaker": "Beatriz",
    "text": "Aqui está. Bom apetite!",
    "meaning": "Here you are. Enjoy!"
   },
   {
    "speaker": "Rafael",
    "text": "Muito obrigado.",
    "meaning": "Thank you very much."
   }
  ]
 },
 {
  "id": "pt-dialogue-02",
  "title": "Asking Directions",
  "scenario": "Finding the station",
  "level": "A1",
  "lines": [
   {
    "speaker": "Beatriz",
    "text": "Com licença, onde fica a estação?",
    "meaning": "Excuse me, where is the station?"
   },
   {
    "speaker": "Rafael",
    "text": "Siga em frente e depois vire à esquerda.",
    "meaning": "Go straight, then turn left."
   },
   {
    "speaker": "Beatriz",
    "text": "É longe daqui?",
    "meaning": "Is it far from here?"
   },
   {
    "speaker": "Rafael",
    "text": "Não, uns cinco minutos a pé.",
    "meaning": "No, about five minutes on foot."
   },
   {
    "speaker": "Beatriz",
    "text": "Obrigado pela ajuda.",
    "meaning": "Thank you for your help."
   },
   {
    "speaker": "Rafael",
    "text": "De nada. Boa viagem!",
    "meaning": "You are welcome. Good trip!"
   }
  ]
 },
 {
  "id": "pt-dialogue-03",
  "title": "At the Hotel",
  "scenario": "Checking in",
  "level": "A2",
  "lines": [
   {
    "speaker": "Beatriz",
    "text": "Boa noite, tenho uma reserva.",
    "meaning": "Good evening, I have a reservation."
   },
   {
    "speaker": "Rafael",
    "text": "Seu nome, por favor?",
    "meaning": "Your name, please?"
   },
   {
    "speaker": "Beatriz",
    "text": "Ana Garcia, por duas noites.",
    "meaning": "Ana Garcia, for two nights."
   },
   {
    "speaker": "Rafael",
    "text": "Aqui está sua chave, quarto doze.",
    "meaning": "Here is your key, room twelve."
   },
   {
    "speaker": "Beatriz",
    "text": "A que horas é o café da manhã?",
    "meaning": "What time is breakfast?"
   },
   {
    "speaker": "Rafael",
    "text": "Das sete às dez. Durma bem!",
    "meaning": "From seven to ten. Sleep well!"
   }
  ]
 },
 {
  "id": "pt-dialogue-04",
  "title": "At the Market",
  "scenario": "Buying fruit",
  "level": "A2",
  "lines": [
   {
    "speaker": "Beatriz",
    "text": "Quanto custam as maçãs?",
    "meaning": "How much are the apples?"
   },
   {
    "speaker": "Rafael",
    "text": "Dois euros o quilo.",
    "meaning": "Two euros per kilo."
   },
   {
    "speaker": "Beatriz",
    "text": "Quero um quilo, por favor.",
    "meaning": "I will take one kilo, please."
   },
   {
    "speaker": "Rafael",
    "text": "Mais alguma coisa hoje?",
    "meaning": "Anything else today?"
   },
   {
    "speaker": "Beatriz",
    "text": "É tudo, obrigado.",
    "meaning": "That is all, thank you."
   },
   {
    "speaker": "Rafael",
    "text": "Aqui está seu troco.",
    "meaning": "Here is your change."
   }
  ]
 },
 {
  "id": "pt-dialogue-05",
  "title": "Making Plans",
  "scenario": "Weekend plans",
  "level": "A2",
  "lines": [
   {
    "speaker": "Beatriz",
    "text": "O que você vai fazer neste fim de semana?",
    "meaning": "What are you doing this weekend?"
   },
   {
    "speaker": "Rafael",
    "text": "Vou visitar minha irmã.",
    "meaning": "I am visiting my sister."
   },
   {
    "speaker": "Beatriz",
    "text": "Você quer jantar no domingo?",
    "meaning": "Would you like to have dinner on Sunday?"
   },
   {
    "speaker": "Rafael",
    "text": "Sim, parece maravilhoso.",
    "meaning": "Yes, that sounds wonderful."
   },
   {
    "speaker": "Beatriz",
    "text": "Nos encontramos às sete?",
    "meaning": "Shall we meet at seven?"
   },
   {
    "speaker": "Rafael",
    "text": "Perfeito, até lá.",
    "meaning": "Perfect, see you then."
   }
  ]
 },
 {
  "id": "pt-dialogue-06",
  "title": "At the Doctor",
  "scenario": "Feeling ill",
  "level": "B1",
  "lines": [
   {
    "speaker": "Beatriz",
    "text": "Qual é o problema?",
    "meaning": "What seems to be the problem?"
   },
   {
    "speaker": "Rafael",
    "text": "Estou com dor de cabeça desde ontem.",
    "meaning": "I have had a headache since yesterday."
   },
   {
    "speaker": "Beatriz",
    "text": "Você tem febre?",
    "meaning": "Do you have a fever?"
   },
   {
    "speaker": "Rafael",
    "text": "Um pouco, e me sinto cansada.",
    "meaning": "A little, and I feel tired."
   },
   {
    "speaker": "Beatriz",
    "text": "Descanse e beba muita água.",
    "meaning": "Rest and drink plenty of water."
   },
   {
    "speaker": "Rafael",
    "text": "Obrigado, doutor.",
    "meaning": "Thank you, doctor."
   }
  ]
 },
 {
  "id": "pt-dialogue-07",
  "title": "Job Interview",
  "scenario": "Talking about experience",
  "level": "B1",
  "lines": [
   {
    "speaker": "Beatriz",
    "text": "Fale-me da sua experiência.",
    "meaning": "Tell me about your experience."
   },
   {
    "speaker": "Rafael",
    "text": "Trabalho com vendas há três anos.",
    "meaning": "I have worked in sales for three years."
   },
   {
    "speaker": "Beatriz",
    "text": "Por que você quer este emprego?",
    "meaning": "Why do you want this job?"
   },
   {
    "speaker": "Rafael",
    "text": "Gosto de ajudar clientes a resolver problemas.",
    "meaning": "I enjoy helping customers solve problems."
   },
   {
    "speaker": "Beatriz",
    "text": "Quando você poderia começar?",
    "meaning": "When could you start?"
   },
   {
    "speaker": "Rafael",
    "text": "Poderia começar na próxima segunda.",
    "meaning": "I could start next Monday."
   }
  ]
 },
 {
  "id": "pt-dialogue-08",
  "title": "Renting an Apartment",
  "scenario": "Viewing a flat",
  "level": "B2",
  "lines": [
   {
    "speaker": "Beatriz",
    "text": "O apartamento tem dois quartos.",
    "meaning": "The apartment has two bedrooms."
   },
   {
    "speaker": "Rafael",
    "text": "A cozinha está incluída?",
    "meaning": "Is the kitchen included?"
   },
   {
    "speaker": "Beatriz",
    "text": "Sim, e há uma pequena varanda.",
    "meaning": "Yes, and there is a small balcony."
   },
   {
    "speaker": "Rafael",
    "text": "Quanto é o aluguel mensal?",
    "meaning": "How much is the monthly rent?"
   },
   {
    "speaker": "Beatriz",
    "text": "Oitocentos, com despesas incluídas.",
    "meaning": "Eight hundred, utilities included."
   },
   {
    "speaker": "Rafael",
    "text": "Quando posso me mudar?",
    "meaning": "When can I move in?"
   }
  ]
 }
],
  stories: [
 {
  "id": "pt-story-01",
  "title": "The Lost Key",
  "level": "A1",
  "paragraphs": [
   {
    "text": "Maria volta para casa depois da escola.",
    "meaning": "Maria walks home after school."
   },
   {
    "text": "Ela procura na bolsa, mas sua chave não está lá.",
    "meaning": "She looks in her bag, but her key is not there."
   },
   {
    "text": "Sua vizinha abre a porta com um sorriso.",
    "meaning": "Her neighbor opens the door with a smile."
   },
   {
    "text": "Maria agradece e bebe chá quente.",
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
  "id": "pt-story-02",
  "title": "A Trip to the Sea",
  "level": "A2",
  "paragraphs": [
   {
    "text": "No verão passado, Tomas viajou para o mar com sua família.",
    "meaning": "Last summer, Tomas traveled to the sea with his family."
   },
   {
    "text": "Eles nadavam toda manhã e comiam peixe fresco.",
    "meaning": "They swam every morning and ate fresh fish."
   },
   {
    "text": "Uma noite, uma tempestade chegou de repente.",
    "meaning": "One evening, a storm arrived suddenly."
   },
   {
    "text": "Eles assistiram à chuva de um pequeno café e riram.",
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
  "id": "pt-story-03",
  "title": "The Old Library",
  "level": "B1",
  "paragraphs": [
   {
    "text": "No centro da cidade havia uma biblioteca antiga.",
    "meaning": "In the center of the city stood an old library."
   },
   {
    "text": "Todo sábado, Elena lia histórias para crianças lá.",
    "meaning": "Every Saturday, Elena read stories to children there."
   },
   {
    "text": "Um dia ela encontrou uma carta dentro de um livro esquecido.",
    "meaning": "One day she found a letter inside a forgotten book."
   },
   {
    "text": "A carta agradecia aos leitores que mantêm as histórias vivas.",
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
  "id": "pt-story-04",
  "title": "The Mountain Guide",
  "level": "B2",
  "paragraphs": [
   {
    "text": "Por vinte anos, Yusuf guiou viajantes pelas montanhas.",
    "meaning": "For twenty years, Yusuf guided travelers across the mountains."
   },
   {
    "text": "Ele conhecia cada caminho, rio e abrigo de memória.",
    "meaning": "He knew every path, river, and shelter by heart."
   },
   {
    "text": "Quando a neblina cobriu a trilha, ele confiou na memória.",
    "meaning": "When fog covered the trail, he trusted his memory."
   },
   {
    "text": "Sua voz calma levou todos para casa em segurança.",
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
  "verb": "falar",
  "meaning": "to speak",
  "tense": "present",
  "forms": [
   {
    "person": "eu",
    "form": "falo"
   },
   {
    "person": "você",
    "form": "fala"
   },
   {
    "person": "ele/ela",
    "form": "fala"
   },
   {
    "person": "nós",
    "form": "falamos"
   },
   {
    "person": "vocês",
    "form": "falam"
   },
   {
    "person": "eles/elas",
    "form": "falam"
   }
  ]
 },
 {
  "verb": "comer",
  "meaning": "to eat",
  "tense": "present",
  "forms": [
   {
    "person": "eu",
    "form": "como"
   },
   {
    "person": "você",
    "form": "come"
   },
   {
    "person": "ele/ela",
    "form": "come"
   },
   {
    "person": "nós",
    "form": "comemos"
   },
   {
    "person": "vocês",
    "form": "comem"
   },
   {
    "person": "eles/elas",
    "form": "comem"
   }
  ]
 },
 {
  "verb": "ser",
  "meaning": "to be",
  "tense": "present",
  "forms": [
   {
    "person": "eu",
    "form": "sou"
   },
   {
    "person": "você",
    "form": "é"
   },
   {
    "person": "ele/ela",
    "form": "é"
   },
   {
    "person": "nós",
    "form": "somos"
   },
   {
    "person": "vocês",
    "form": "são"
   },
   {
    "person": "eles/elas",
    "form": "são"
   }
  ]
 },
 {
  "verb": "estar",
  "meaning": "to be (state/location)",
  "tense": "present",
  "forms": [
   {
    "person": "eu",
    "form": "estou"
   },
   {
    "person": "você",
    "form": "está"
   },
   {
    "person": "ele/ela",
    "form": "está"
   },
   {
    "person": "nós",
    "form": "estamos"
   },
   {
    "person": "vocês",
    "form": "estão"
   },
   {
    "person": "eles/elas",
    "form": "estão"
   }
  ]
 },
 {
  "verb": "ter",
  "meaning": "to have",
  "tense": "present",
  "forms": [
   {
    "person": "eu",
    "form": "tenho"
   },
   {
    "person": "você",
    "form": "tem"
   },
   {
    "person": "ele/ela",
    "form": "tem"
   },
   {
    "person": "nós",
    "form": "temos"
   },
   {
    "person": "vocês",
    "form": "têm"
   },
   {
    "person": "eles/elas",
    "form": "têm"
   }
  ]
 },
 {
  "verb": "ir",
  "meaning": "to go",
  "tense": "present",
  "forms": [
   {
    "person": "eu",
    "form": "vou"
   },
   {
    "person": "você",
    "form": "vai"
   },
   {
    "person": "ele/ela",
    "form": "vai"
   },
   {
    "person": "nós",
    "form": "vamos"
   },
   {
    "person": "vocês",
    "form": "vão"
   },
   {
    "person": "eles/elas",
    "form": "vão"
   }
  ]
 },
 {
  "verb": "poder",
  "meaning": "to be able",
  "tense": "present",
  "forms": [
   {
    "person": "eu",
    "form": "posso"
   },
   {
    "person": "você",
    "form": "pode"
   },
   {
    "person": "ele/ela",
    "form": "pode"
   },
   {
    "person": "nós",
    "form": "podemos"
   },
   {
    "person": "vocês",
    "form": "podem"
   },
   {
    "person": "eles/elas",
    "form": "podem"
   }
  ]
 },
 {
  "verb": "falar",
  "meaning": "to speak",
  "tense": "pretérito",
  "forms": [
   {
    "person": "eu",
    "form": "falei"
   },
   {
    "person": "você",
    "form": "falou"
   },
   {
    "person": "ele/ela",
    "form": "falou"
   },
   {
    "person": "nós",
    "form": "falamos"
   },
   {
    "person": "vocês",
    "form": "falaram"
   },
   {
    "person": "eles/elas",
    "form": "falaram"
   }
  ]
 },
 {
  "verb": "querer",
  "meaning": "to want",
  "tense": "present",
  "forms": [
   {
    "person": "eu",
    "form": "quero"
   },
   {
    "person": "você",
    "form": "quer"
   },
   {
    "person": "ele/ela",
    "form": "quer"
   },
   {
    "person": "nós",
    "form": "queremos"
   },
   {
    "person": "vocês",
    "form": "querem"
   },
   {
    "person": "eles/elas",
    "form": "querem"
   }
  ]
 }
],
  scriptItems: [
 {
  "char": "ã",
  "roman": "an",
  "sound": "nasal a",
  "example": "manhã (morning)"
 },
 {
  "char": "õ",
  "roman": "on",
  "sound": "nasal o",
  "example": "põe (puts)"
 },
 {
  "char": "ç",
  "roman": "s",
  "sound": "s before a/o/u",
  "example": "cabeça (head)"
 },
 {
  "char": "nh",
  "roman": "ny",
  "sound": "ny as in canyon",
  "example": "vinho (wine)"
 },
 {
  "char": "lh",
  "roman": "ly",
  "sound": "ly as in million",
  "example": "filho (son)"
 },
 {
  "char": "ão",
  "roman": "own",
  "sound": "nasal owng",
  "example": "pão (bread)"
 },
 {
  "char": "ei",
  "roman": "ay",
  "sound": "ay as in day",
  "example": "leite (milk)"
 },
 {
  "char": "ou",
  "roman": "oh",
  "sound": "oh as in go",
  "example": "ouro (gold)"
 },
 {
  "char": "x",
  "roman": "sh",
  "sound": "sh in many words",
  "example": "caixa (box)"
 },
 {
  "char": "j",
  "roman": "zh",
  "sound": "zh as in measure",
  "example": "janela (window)"
 },
 {
  "char": "r",
  "roman": "h/tap",
  "sound": "h-like initial, tap medial",
  "example": "rio (river)"
 },
 {
  "char": "s",
  "roman": "s/z",
  "sound": "s initial, z between vowels",
  "example": "casa (house)"
 }
],
  culture: [
 {
  "title": "Saudade",
  "body": "Portuguese's famous word for longing for someone or something absent."
 },
 {
  "title": "Beach and café life",
  "body": "In Brazil, beach culture and cafezinho coffee shape social rhythms."
 },
 {
  "title": "Fado and samba",
  "body": "Portugal's fado mourns beautifully; Brazil's samba celebrates communally."
 },
 {
  "title": "Two standards",
  "body": "Brazilian and European Portuguese differ in sound, pronouns and vocabulary."
 },
 {
  "title": "Family gatherings",
  "body": "Sunday almoço with extended family is a cherished ritual."
 },
 {
  "title": "Festivals",
  "body": "Carnaval, Festa Junina and Lisbon's Santo António fill the calendar."
 }
],
};
export default pt;
