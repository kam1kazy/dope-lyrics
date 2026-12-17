# «С нуля»: передача результатов аудита A–G и диагностики H–K

Автономный пакет для другого чата. Все необходимые для сравнения сохранённые материалы включены ниже. Ссылки внутри воспроизведённого аудита — исторические ссылки на исходный проект; в новом чате они не работают. Содержимое ключевых артефактов A–G, B и H–K включено непосредственно в этот файл. Ключи и параметры авторизации не включены.

## Задача и ограничения

Цель H–K — изучить влияние явных граней, представления текстовых эталонов и системной рамки на художественное качество. База каждого независимого изменения — сохранённый experiment B: модель `openai/gpt-6.1-terra`, одинаковая тема, два куплета по 24 строки, `max_tokens=8192`, без авторского промпта и дополнительных карточек. История диалога и предыдущие ответы не передавались. По одному запросу на H, I, J, K; дополнительных генераций не запускалось.

- **H:** удалён весь блок настроения, подачи, энергии и пояснение к нему.
- **I:** удалены только описания IRONY и PUNCH из явных граней.
- **J:** склейка заменена полными текстами «Город под подошвой» и «Где нас нет» из базы: с указанием Oxxxymiron, названий и границ; представлены как материал для изучения художественных и музыкальных решений, а не содержание будущего трека. Остальные блоки не менялись.
- **K:** заменено только системное сообщение на указанную ниже минимальную рамку; user message сохранён целиком.

Тексты эталонов извлечены из записей базы №90 и №89. Запросы проверены программно: после обратной замены изменённого блока тело каждого совпало с B. Проверки и SHA-256 приведены ниже. Точное отправленное тело — компактный JSON в разделах H–K; исходные ответы провайдера включены целиком. Время — от начала HTTP-запроса до завершения чтения ответа. Стоимость — значение `usage.cost_rub` из ответа Polza; выходные токены включают reasoning tokens, когда провайдер их указал. `usageId` — идентификатор записи AiUsage приложения, `providerId` — идентификатор ответа Polza.

Отдельный блок граней H удалён, но тема и исходная системная рамка сохранили собственные указания на характер и подачу. В I тема по-прежнему содержит абсурдный юмор, а system упоминает панч. В J исходный system продолжает употреблять слово «склейка»; это ограничение интерпретации. Для B и более ранних A–G сохранены тела запросов и обработанные ответы, но не сырые ответы провайдера, как отмечено в аудите.

| Условие | usageId | Вход / выход, токены | Длительность | Стоимость Polza |
|---|---:|---:|---:|---:|
| H | 138 | 919 / 3792 | 115,511 с | 2,41851492 ₽ |
| I | 139 | 1042 / 3753 | 123,549 с | 2,44135693 ₽ |
| J | 137 | 3239 / 2309 | 110,490 с | 1,89707245 ₽ |
| K | 136 | 713 / 2821 | 95,931 с | 1,80278455 ₽ |

Все четыре ответа вернули модель `openai/gpt-6.1-terra`; в каждом два куплета по 24 непустые строки без учёта меток. Воспроизведение вслух и статистическая проверка не проводились.

## Наблюдения по H–K

- **Фонетические цепочки и ритм.** Во всех четырёх ответах заметны локальные созвучия и повтор «выше — тише» или его вариация. В H выделяется «карты, заправка, парковка»; в K — более регулярные четверостишия и концевые созвучия. Длинной устойчивой цепи внутренних рифм, сопоставимой по плотности с отдельными фрагментами эталона B, на слух в этой выборке не видно. Реальное исполнение не проверялось.
- **Смысловая плотность и образы.** H и J чаще развивают предмет через действие: сохнущие деньги, еда, пластырь, сообщение о враче. I соединяет бытовые детали с короткими остротами. K чаще меняет образ от четверостишия к четверостишию; некоторые находки выразительны, но переход с гардиной и домофоном трудно представить буквально.
- **Диалоги и сконструированные каламбуры.** Диалоги сохранились во всех вариантах. В H есть прямой каламбур про «отмыли деньги»; в I — построенная на недопонимании шутка с просьбой о наличных и майкой. В J острота «в красном дороже» отвечает на порез; в K есть игра «стираю следы / машинка стирает лишь ткань». Удаление явных IRONY и PUNCH в I не устранило эти приёмы в данном ответе.
- **Последовательное бытовое повествование.** H проходит через квартиру, поездку и клуб; J дольше держится рядом с героем и его спутницей, затем возвращается к лифту. I и K свободнее перескакивают между деталями, но тоже строятся вокруг ночи, жилья и подъёма. Лифт, кровь, еда и деньги повторяются в разных условиях; тема и остальные общие элементы запроса остаются возможными источниками сходства.
- **Влияние эталонов.** J использует повторяющийся четырёхстрочный фрагмент внутри обоих куплетов, тогда как в H и I повтор короче. Это совместимо с влиянием цельных текстов, содержащих рефрены, но одного ответа недостаточно, чтобы установить причину. В K выражение «под подошвами» напоминает название полного эталона, однако K получал исходную склейку без названия; сходство само по себе не доказывает источник образа.

Это единичные ответы. Нельзя надёжно оценить устойчивый эффект каждого изменения, причинно приписать различия конкретному блоку или объявить победителя.


## Полный базовый снимок B

Поле `body` — точное тело, использованное как основа каждого варианта; остальные поля — метаданные сохранённого снимка.

### B: снимок

```json
{
  "theme": {
    "id": "dark-trap-test1",
    "theme": "Мелодичный dark trap. Герой живёт на износ, потерял чувствительность к боли и последствиям, но продолжает двигаться наверх. Грязная романтика, ночная жизнь, деньги, вещества, бытовые детали и саморазрушение. Холодная бравада вперемешку с абсурдным юмором и пошлостью. Свободные смысловые переходы, неожиданные сравнения, фонетические рифмы. Много пропевок и воздуха между строками, местами ускоренная подача. BPM 90–110.",
    "facets": {
      "moods": [
        "IRONY",
        "BRAVADO",
        "COLD"
      ],
      "deliveries": [
        "PUNCH",
        "FLOW",
        "TUNE"
      ],
      "energies": [
        "QUIET",
        "EVEN"
      ]
    },
    "form": {
      "intro": 0,
      "verse": 6,
      "hook": 0,
      "bridge": 0
    }
  },
  "mode": "ANCHORS",
  "frameVersion": "anchors-2.0.0",
  "promptId": null,
  "parts": [
    {
      "role": "INTRO",
      "chunks": []
    },
    {
      "role": "VERSE",
      "chunks": [
        {
          "textId": 90,
          "artistId": 8,
          "artistName": "Oxxxymiron",
          "title": "Город под подошвой",
          "lines": [
            "Подустал — нам насрать, Тони Старк как стандарт",
            "Пара стран, автострад: Краснодар, Татарстан",
            "Москвабад. Паспорта, гам эстрад — нарасхват",
            "Хоть по МКАДу на старт, хоть на Мадагаскар"
          ]
        },
        {
          "textId": 89,
          "artistId": 8,
          "artistName": "Oxxxymiron",
          "title": "Где нас нет",
          "lines": [
            "Гляньте-ка, вон та самая, новенькая, любуйтесь",
            "Погоди, дитя, после школы пока побудь здесь",
            "Пастор поцеловал? Лазил под сарафан?",
            "Не сопротивляйся, дитя, все дела во славу творца!"
          ]
        }
      ]
    },
    {
      "role": "HOOK",
      "chunks": []
    },
    {
      "role": "VERSE",
      "chunks": [
        {
          "textId": 90,
          "artistId": 8,
          "artistName": "Oxxxymiron",
          "title": "Город под подошвой",
          "lines": [
            "Снова ... заспано, снова подъём засветло",
            "Снова броник, снова дорога, мешок за спину",
            "Всё наскоро, в поле насрано, дождь, пасмурно",
            "Мост в Асгард — после, пусть просто везёт с транспортом"
          ]
        },
        {
          "textId": 89,
          "artistId": 8,
          "artistName": "Oxxxymiron",
          "title": "Где нас нет",
          "lines": [
            "Строгача! Как вышел, и каждое лето квасит",
            "Сожалеем, но у нас всё так же нет вакансий",
            "Как ты был неблагодарный, так жизнь сломал мне",
            "На могильном камне пусть выбьют как-нибудь пошикарней"
          ]
        }
      ]
    },
    {
      "role": "BRIDGE",
      "chunks": []
    },
    {
      "role": "HOOK",
      "chunks": []
    }
  ],
  "facetBlock": "Настроение: ирония, самоирония, неожиданные реакции; бравада, уверенность, демонстративность; холод, отстранённость, эмоциональная сдержанность\nПодача: панч — смысловые акценты, неожиданные повороты, точные формулировки; флоу — речевой ритм, внутренние созвучия, движение фразы; напев — мелодические фразы, протяжные гласные, фонетика, воздух\nЭнергия исполнения: тихая, сдержанная подача; ровная энергия\nЭти ориентиры можно сочетать и чередовать по ходу трека. Не обязательно совмещать их в каждой строке.",
  "body": {
    "model": "openai/gpt-6.1-terra",
    "max_tokens": 8192,
    "messages": [
      {
        "role": "system",
        "content": "Напиши по-русски трек для исполнения. Держи тему и выбранные грани. Пусть характер героя вырастает из них и вкуса автора. Для героя можно придумать ситуацию, но не приписывай реальному автору вымышленную биографию.\n\nСлушай, как фраза ложится на голос. Строфу могут вести мелодия, цепочка созвучий, паузы или повтор. Сохраняй живую речь, её обрывы и разговорную грамматику. Подбирай слова по смыслу и звучанию, не вставляй случайное слово ради рифмы.\n\nДай мысли, сцене или ощущению развиться, если хочется остаться в них. Можно перескочить по звуку или ассоциации. Иногда простой реплики или детали хватает, чтобы почувствовать то, что осталось за кадром. Панч, дерзость, пошлость и абсурд уместны, когда их просит трек. Простая строка ценна и сама по себе.\n\nЕсли в форме есть хук, сделай его запоминающимся на слух. Его может держать интонация, повтор, образ или поворот смысла.\n\nЯкоря. Найди в склейке конкретные находки, за которые хочется зацепиться. Услышь, как работает каждая из них — где ломается ритм, сцепляются звуки, меняется смысл или одна деталь раскрывает сцену. Перенеси этот эффект в свою фразу и развей, если он ведёт дальше. Если без исходных слов находка теряет силу, возьми её общий принцип или выбери другую.\n\nСоздай своё содержание. Не копируй и не переводи чужие строки, не калькируй их с заменой нескольких слов. Даже когда берёшь ритм, фонетику или способ построения фрагмента, оставь в источнике его мысль, ситуацию, цепочку образов и узнаваемые формулировки.\n\nСледуй форме из запроса. Ответь только текстом трека с метками частей в квадратных скобках."
      },
      {
        "role": "user",
        "content": "Тема трека: Мелодичный dark trap. Герой живёт на износ, потерял чувствительность к боли и последствиям, но продолжает двигаться наверх. Грязная романтика, ночная жизнь, деньги, вещества, бытовые детали и саморазрушение. Холодная бравада вперемешку с абсурдным юмором и пошлостью. Свободные смысловые переходы, неожиданные сравнения, фонетические рифмы. Много пропевок и воздуха между строками, местами ускоренная подача. BPM 90–110.\n\nНастроение: ирония, самоирония, неожиданные реакции; бравада, уверенность, демонстративность; холод, отстранённость, эмоциональная сдержанность\nПодача: панч — смысловые акценты, неожиданные повороты, точные формулировки; флоу — речевой ритм, внутренние созвучия, движение фразы; напев — мелодические фразы, протяжные гласные, фонетика, воздух\nЭнергия исполнения: тихая, сдержанная подача; ровная энергия\nЭти ориентиры можно сочетать и чередовать по ходу трека. Не обязательно совмещать их в каждой строке.\n\nФорма трека по порядку, число строк в каждой части:\n[Куплет] — 24\n[Куплет] — 24\n\nСклейка с примерами. Её объём и состав частей не определяют форму трека.\n[Куплет]\nПодустал — нам насрать, Тони Старк как стандарт\nПара стран, автострад: Краснодар, Татарстан\nМосквабад. Паспорта, гам эстрад — нарасхват\nХоть по МКАДу на старт, хоть на Мадагаскар\n\nГляньте-ка, вон та самая, новенькая, любуйтесь\nПогоди, дитя, после школы пока побудь здесь\nПастор поцеловал? Лазил под сарафан?\nНе сопротивляйся, дитя, все дела во славу творца!\n\n[Куплет]\nСнова ... заспано, снова подъём засветло\nСнова броник, снова дорога, мешок за спину\nВсё наскоро, в поле насрано, дождь, пасмурно\nМост в Асгард — после, пусть просто везёт с транспортом\n\nСтрогача! Как вышел, и каждое лето квасит\nСожалеем, но у нас всё так же нет вакансий\nКак ты был неблагодарный, так жизнь сломал мне\nНа могильном камне пусть выбьют как-нибудь пошикарней"
      }
    ]
  }
}
```

### B: сохранённый обработанный ответ и склейка

```text
ИСТОЧНИКИ Oxxxymiron — «Город под подошвой»; Oxxxymiron — «Где нас нет»
БЛИЗКО
  —

[Куплет]
Лифт жуёт этажи, будто мелочь в автомате
На манжете помада, в кармане смятый нал
Ты уснула на мне — я не чувствую локтя
Вчера мы подняли бокалы, сегодня — гонорар
Мы уходим без сцен, я почти не шатаюсь
Только кровь на кнопке — видать, зацепил бокал
Ты спросила: «Не больно?» — «Честно, я догоняю»
Отражение в стали кивает чуть позже нас
Выше, тише — не разбудим людей за стенкой
Выше, тише — пусть думают, я нормальный
Под подошвой конфетти, в телефоне — деньги
В холодильнике соус и лампочка. Гениально
Мы делили рассвет на двоих у раковины
Ты стирала ладонью с моей щеки чужой глиттер
На столе белый след и счета под стаканами
Я их завтра оплачу. Завтра — вместительное слово
Ты смеёшься: «Любовник, ты даже не снял ботинки»
Я отвечу: «Вдруг придётся бежать от большой любви»
Ты: «Смешной. Иди сюда» — и съезжает молния
Из окна тянет холодом, не закрывай — пусть живёт
К утру я смываю с руки запёкшуюся кровь
Ты находишь в постели чей-то клубный браслет
Я шепчу: «Я в порядке» — ты ищешь в ящике пластырь
И приклеиваешь криво. Я не прошу поправить

[Куплет]
В восемь курьер принёс мне воду и сигареты
И пакет со льдом — не для виски, а для лица
Я открыл ему в шубе. Он выдал: «Хорошего дня вам»
Я ответил: «И вам». И закрылся на два замка
В ванной кафель холодный, на нём отпечатки подошв
Ты в моей футболке стоишь и щуришься в зеркало
Говоришь: «Ты опять себя к чёрту доведёшь»
Я: «Пусть ждёт. У меня тут созвон через десять»
На созвоне я бодр, только камера выключена
Говорю про рост и киваю пустому экрану
Я не помню, кому и за что обещал выходные
Но звонят почему-то к утру — и я снова на связи
Мать прислала «Живой?» — я отправил ей красное сердце
И поставил без звука: сегодня я занят собой
На подкладке пиджака белеет забытая пыль
Я стряхнул её вниз и пошёл на деловой обед
Мне сказали: «Ты вырос». Я встал — потолок невысок
Съел две ложки супа и снова в машину
К вечеру — крыша, там музыка, лёд и дымок
Ты звонишь: «Не забудь хоть поесть» — я жую оливку
Выше, тише — под нами мигалки ползут по кольцу
Выше, тише — кто-то рядом разлил мартини
Под пластырем мокнет, видать, заживает не быстро
Я поправлю манжет. Ещё выше, тише

=== СКЛЕЙКА
[Куплет]
Подустал — нам насрать, Тони Старк как стандарт
Пара стран, автострад: Краснодар, Татарстан
Москвабад. Паспорта, гам эстрад — нарасхват
Хоть по МКАДу на старт, хоть на Мадагаскар

Гляньте-ка, вон та самая, новенькая, любуйтесь
Погоди, дитя, после школы пока побудь здесь
Пастор поцеловал? Лазил под сарафан?
Не сопротивляйся, дитя, все дела во славу творца!

[Куплет]
Снова ... заспано, снова подъём засветло
Снова броник, снова дорога, мешок за спину
Всё наскоро, в поле насрано, дождь, пасмурно
Мост в Асгард — после, пусть просто везёт с транспортом

Строгача! Как вышел, и каждое лето квасит
Сожалеем, но у нас всё так же нет вакансий
Как ты был неблагодарный, так жизнь сломал мне
На могильном камне пусть выбьют как-нибудь пошикарней
```

## Полные данные экспериментов H–K

Для каждого варианта отдельно даны полный текст ответа, точное тело, полный сырой ответ и метаданные проверки. Сырой ответ дублирует текст генерации в JSON и дополнительно содержит данные провайдера.

## Эксперимент H

### Полный текст

```text
[Куплет]
Лифт глотает этажи, я смотрю, как мигают
Цифры скачут всё выше — мой пульс уже не успевает
Сигарета дотлела, я понял по запаху ткани
Прожигаю манжет, даже бровью не двигаю, странно
На мне холодный металл, подо мной теплосети
Я за месяц не был там, где плачу за свет
Там цветок у окна притворяется веником
Я б ему позвонил, да у нас разговора и нет
На столе гонорар — сушим купюры феном
Я пролил на него свой тоник, она — вино
Она ржёт: «Вот, наконец-то отмыли деньги»
За стеной батарея стучит: «Мне уже всё равно»
Её рот у виска, она шепчет: «Ну что, поехали?»
Я говорю: «Ещё минуту» — и тяну за ремень
На полу наши вещи, ключи и чек из аптеки
Ночь такая густая, что утро застряло в ней
Там, где раньше болело, как будто выключен звук
Я касаюсь лица — оно тёплое, значит, живой
В телефоне от банка: «Мы ценим ваш выбор»
Я не помню, что выбрал, но счёт у меня золотой
Она спит; я в подъезд, там воняет окурком и хлоркой
Слышу бас сквозь бетон — или это качает висок
Выше — тише… я нажал на последнюю кнопку
Выше — тише… лифт открылся, а я не сошёл

[Куплет]
Утро киснет в стакане, за шторой гудит проспект
Таблетки звенят в кармане, как мелочь в чужой куртке
Карты, заправка, парковка, звонки, переводы
Новый заказ — и на карте становится больше нулей
Деньги приходят без стука, уходят с разбитой дверью
Я подбираю наличку, пока не включился пылесос
На зеркале пыль, на зубах холодок ментола
Я улыбаюсь себе — у улыбки дрожит уголок
Вызовы: мама, курьер и опять незнакомый номер
Маме пишу: «Я в порядке». Стираю. Звоню курьеру
Он привозит мне суп, я глотаю пару ложек
И ставлю в холодильник к такому же супу вчера
Потом такси; меня клонит к окну — осторожно
Водитель сворачивает к приёмной. «Не надо, брат»
Он говорит: «Вы там были вчера». Я смеюсь: «Бывает»
Он не смеётся и снова выводит машину на мост
Я поднимаюсь по лестнице — лифт на ремонте, слышишь?
Считаю ступеньки, сбиваюсь, считаю опять
Наверху ещё клуб, охранник придерживает дверь
На стойке мой след — не заметил, что содрана кожа
Охранник: «Ты цел?» — я смеюсь: «Раз пустили, то да»
Он молча кладёт мне салфетку, чтоб не пачкал мрамор
Выше — тише… пока я могу, я двигаюсь выше
Выше — тише… не слышу, когда пора тормозить
```

### Точное тело запроса

```json
{"model":"openai/gpt-6.1-terra","max_tokens":8192,"messages":[{"role":"system","content":"Напиши по-русски трек для исполнения. Держи тему и выбранные грани. Пусть характер героя вырастает из них и вкуса автора. Для героя можно придумать ситуацию, но не приписывай реальному автору вымышленную биографию.\n\nСлушай, как фраза ложится на голос. Строфу могут вести мелодия, цепочка созвучий, паузы или повтор. Сохраняй живую речь, её обрывы и разговорную грамматику. Подбирай слова по смыслу и звучанию, не вставляй случайное слово ради рифмы.\n\nДай мысли, сцене или ощущению развиться, если хочется остаться в них. Можно перескочить по звуку или ассоциации. Иногда простой реплики или детали хватает, чтобы почувствовать то, что осталось за кадром. Панч, дерзость, пошлость и абсурд уместны, когда их просит трек. Простая строка ценна и сама по себе.\n\nЕсли в форме есть хук, сделай его запоминающимся на слух. Его может держать интонация, повтор, образ или поворот смысла.\n\nЯкоря. Найди в склейке конкретные находки, за которые хочется зацепиться. Услышь, как работает каждая из них — где ломается ритм, сцепляются звуки, меняется смысл или одна деталь раскрывает сцену. Перенеси этот эффект в свою фразу и развей, если он ведёт дальше. Если без исходных слов находка теряет силу, возьми её общий принцип или выбери другую.\n\nСоздай своё содержание. Не копируй и не переводи чужие строки, не калькируй их с заменой нескольких слов. Даже когда берёшь ритм, фонетику или способ построения фрагмента, оставь в источнике его мысль, ситуацию, цепочку образов и узнаваемые формулировки.\n\nСледуй форме из запроса. Ответь только текстом трека с метками частей в квадратных скобках."},{"role":"user","content":"Тема трека: Мелодичный dark trap. Герой живёт на износ, потерял чувствительность к боли и последствиям, но продолжает двигаться наверх. Грязная романтика, ночная жизнь, деньги, вещества, бытовые детали и саморазрушение. Холодная бравада вперемешку с абсурдным юмором и пошлостью. Свободные смысловые переходы, неожиданные сравнения, фонетические рифмы. Много пропевок и воздуха между строками, местами ускоренная подача. BPM 90–110.\n\nФорма трека по порядку, число строк в каждой части:\n[Куплет] — 24\n[Куплет] — 24\n\nСклейка с примерами. Её объём и состав частей не определяют форму трека.\n[Куплет]\nПодустал — нам насрать, Тони Старк как стандарт\nПара стран, автострад: Краснодар, Татарстан\nМосквабад. Паспорта, гам эстрад — нарасхват\nХоть по МКАДу на старт, хоть на Мадагаскар\n\nГляньте-ка, вон та самая, новенькая, любуйтесь\nПогоди, дитя, после школы пока побудь здесь\nПастор поцеловал? Лазил под сарафан?\nНе сопротивляйся, дитя, все дела во славу творца!\n\n[Куплет]\nСнова ... заспано, снова подъём засветло\nСнова броник, снова дорога, мешок за спину\nВсё наскоро, в поле насрано, дождь, пасмурно\nМост в Асгард — после, пусть просто везёт с транспортом\n\nСтрогача! Как вышел, и каждое лето квасит\nСожалеем, но у нас всё так же нет вакансий\nКак ты был неблагодарный, так жизнь сломал мне\nНа могильном камне пусть выбьют как-нибудь пошикарней"}]}
```

### Полный сырой ответ Polza

```json
{"id":"gen_2244835104085143553","object":"chat.completion","created":1797514512,"model":"openai/gpt-6.1-terra","choices":[{"index":0,"message":{"role":"assistant","content":"[Куплет]\nЛифт глотает этажи, я смотрю, как мигают\nЦифры скачут всё выше — мой пульс уже не успевает\nСигарета дотлела, я понял по запаху ткани\nПрожигаю манжет, даже бровью не двигаю, странно\nНа мне холодный металл, подо мной теплосети\nЯ за месяц не был там, где плачу за свет\nТам цветок у окна притворяется веником\nЯ б ему позвонил, да у нас разговора и нет\nНа столе гонорар — сушим купюры феном\nЯ пролил на него свой тоник, она — вино\nОна ржёт: «Вот, наконец-то отмыли деньги»\nЗа стеной батарея стучит: «Мне уже всё равно»\nЕё рот у виска, она шепчет: «Ну что, поехали?»\nЯ говорю: «Ещё минуту» — и тяну за ремень\nНа полу наши вещи, ключи и чек из аптеки\nНочь такая густая, что утро застряло в ней\nТам, где раньше болело, как будто выключен звук\nЯ касаюсь лица — оно тёплое, значит, живой\nВ телефоне от банка: «Мы ценим ваш выбор»\nЯ не помню, что выбрал, но счёт у меня золотой\nОна спит; я в подъезд, там воняет окурком и хлоркой\nСлышу бас сквозь бетон — или это качает висок\nВыше — тише… я нажал на последнюю кнопку\nВыше — тише… лифт открылся, а я не сошёл\n\n[Куплет]\nУтро киснет в стакане, за шторой гудит проспект\nТаблетки звенят в кармане, как мелочь в чужой куртке\nКарты, заправка, парковка, звонки, переводы\nНовый заказ — и на карте становится больше нулей\nДеньги приходят без стука, уходят с разбитой дверью\nЯ подбираю наличку, пока не включился пылесос\nНа зеркале пыль, на зубах холодок ментола\nЯ улыбаюсь себе — у улыбки дрожит уголок\nВызовы: мама, курьер и опять незнакомый номер\nМаме пишу: «Я в порядке». Стираю. Звоню курьеру\nОн привозит мне суп, я глотаю пару ложек\nИ ставлю в холодильник к такому же супу вчера\nПотом такси; меня клонит к окну — осторожно\nВодитель сворачивает к приёмной. «Не надо, брат»\nОн говорит: «Вы там были вчера». Я смеюсь: «Бывает»\nОн не смеётся и снова выводит машину на мост\nЯ поднимаюсь по лестнице — лифт на ремонте, слышишь?\nСчитаю ступеньки, сбиваюсь, считаю опять\nНаверху ещё клуб, охранник придерживает дверь\nНа стойке мой след — не заметил, что содрана кожа\nОхранник: «Ты цел?» — я смеюсь: «Раз пустили, то да»\nОн молча кладёт мне салфетку, чтоб не пачкал мрамор\nВыше — тише… пока я могу, я двигаюсь выше\nВыше — тише… не слышу, когда пора тормозить","reasoning":"__ENCRYPTED_REASONING__v1:{\"format\":\"openai-responses-v1\",\"items\":[{\"id\":\"rs_026b69999aa39263016b23e49f637c87d2922b7163c5c9508c\",\"content\":\"gAAAAABrI-SzPKuN0-3EK6QqWZiXY2YTcFuzaRQnUSjuSq-XDUcS2UVGk5HbLfjlh7_pMFLGUtNg8st3GNQ1atfCwGB09zFk2C3Tk3W5pe8KVhlbcHbt7NGC_Nr7KpmuEqsayHbv2m1K5DKDe8pCtUgyVHrHppv30DBpEc0mYukKXfHKJjZ2ynr_hE7PF5e79HLqdr8WpTA-kqNtgoSek43LgGscAQ3fWqMZUo-rocRFSKPWbfh0yasHtuoItEoLQmaAllnjuq2XU981d4-Gy9CmZQD3VKMQ0q_4xp1ZnQADniATxokxF6_UTRNhp9i3gL36FlrKbgIo6v4E7hSvSxzxl1p5DkDuH5clnplgLCXgUMuXJ-HQZV3BNrkXHtUy28Y36ZNalXlaFJfC5guXa_2I6mhzuHqiVPasX-nNOmi2Nm1G5Grimf0ZQfUeQE-rGDzFU_UsUU7siTHEZzNpO6W9LjZ4Z4N74Ot40UJpzTePe6N5RDk8sXBtQ7BedZ5670wOmvoDvSx7KsqjW0WBSCiFrlVlXaruHdL3bEmcB-5Gkh71rgfd5_2WFiTqCuXA6MOiL7lrsQl0RnlnamAPP-80HRdnlfvLWvYbsa_OkkU2dXeA9mBV23TjpZG-_MFE0dpnfhVF-BWiNP0YC514QGwWD0MyiNL3Ky9oS9B3DKk0qXG6BcBTQE-fE-4qM05WpjgULvqngeF0_YlccL5nhBc7-wg1Afcl2JzK0BmRN3ip2Yq2229NVq-_lktfvAjbJDzLeDV4JRehVSsQVjFRC_Ep1nomYaHC5esFc4chz9ePZKVw9xMocf9-Uq8amzRpk53un7ScdNIlp-vFEbxvGg7WDKna-oXnfs2FKBDt8tUiCFKeMwxqkDefpQOttpe09HFOuzylvjRYWuZ3RPGD31qZpbEjxK6CWY9F3_AU_0WlEhYhvxGs_vTbmlc-pi00kCnhzpmOf_8HW1tKOQ81jTUR876y-ieC9w7JYTYp1Cwoc4UVSfsu2Ww08obZMBJp9QrjdBYGEnL-UcpfwIV0YFktESsokRRffobnBCVzCjmlVnT9qugnwELpJAj0BAXyj6tJyHbqyyrH_165tcwWO2610lqXSsZx10X2CZUCm0QStaCbhqKrd7PKz_g0h4oef5zwuqaQ_MbSe0UtcDVGrY1ri7HXWAS8Ji_hzus9rQhgk5DJdiGyRxxQboDdADBzaBLX8okXswHY-05wEpE3EqXIccDCp_WJHBurXn-dc_H-vDpV6_NtIVMFjd4Ckaoo7jYwXSNLoeXueJDT63sBWhJPNA-nxwVaXugOTTOOTWsKizXS4vfXYpKycVueD4CkYe_KL_l_jvkX_BYYLlFphTV67yk7MeAyAoOukwV_0rW7DlyaD-ajU_MIoMdqiJRoBvId7e0wjzWpFsCGNyBbMWAyQxgHOfftGazyWww_PBw4UO4Th-slW_QWno3oeu83dFDBQAvNZ_7T2XIqZEYyAJTvXGKTInxXma7wjnuwBv1y8JhEdW19qoZecj3J4cSZUHBbnQD9Xz7PAHVNzJHbgU-aEpkRhsVd8wVlqDNspeohY-JvinKFhR2-HQHo1V5rUBcjvbIGvHfLk1At-r13QZjF1VZm2vbe9sRtWguWe7b7qmwXOw5D6TEYdSam2IkmqpNB3T6rI9zQ2C2_mGt04n5ZJNWZwF7KnIrXiNgVXMGbWfCiDzCu0Ix9ejy028FxNTkJqmZFtb9BC82hvRwt4a3XFL7hGbMaNlrXwQWMyP2jit7INtle0tGKLZHLNDC1zLP2rnLuY3dB9GCkeWOTo4wUtsZR8hqDltWlkxsf6KJu94ndR1ZRQ-Lg7oyk6xn7cGg3O86F1MWCO20JCrCoLVJaRA_6gZoVbmfqxviynDaz0TUKpLSV9gze2F-xOYwY4s1rY5fQddwA_PZNtAXN2UwulJsbY2BKB84sX-UWtg0T_N_44PO35YIfziL1m3f1n-PlpIzr4qfjjWtq5hVOWuw0r_3lLN-qZIfsXCYF1lyqDppCD-38v7xHEKjiAxudO0qD_bEqBkSLK7FCIudTpjtXdDPAv0772rTx1Yvu-wVL9lMKSIHnCi96KOxvMlgWtIvLvrxOGbh1uK-b8UXCJFrT3_KKO3WCZp43JuibfL-eQr-3rdTE4hbRIypRCc58NZm3CcgCBjj1ilZar951G03mIOOdoLjM0L_SmSgiPJV2MUNrm1sTpgP_izYx-bUMgrYkov8NJZKgHMD1v9I-RevkMN-vTyahJtF7qpX54STn6_dxu1baORirJGUMir_abBHmUv4bLizeXnTKeiQ1Vx-csXG0DTGbjzoqbXLZErG2IZS6A76QjIICkXYrTc4pkOmo-E1THxh6pi3TylT6MuuqfFUirGzOIZROrHsWRTQ5Ke-eVJEmKf8jbKH6YucUq3EMO5VhWRGi6Hc9d3N_soDY-Ov1tInT_OiWys9GUPOQ9kddaYHhmTBr0JHyZZowMHi2Bo9znSgHxemCpdjvHMeCUGwcx9_UV3LN-9RW_LZ38_qTMQY9-2Qh_fl2SvWLXsBrG1nhXLDzQgaxM8coVOh2XBjXinCmtLVMtXuYtmFEEZcXNCXk9wCLlGIO10JWVDpbYSRZ9FJ85Ju7r_CRz7mfSUFfMgnyj8GPNneobPiYvYsRFj-G-nxtco7MtPq1uDRbNcJu3XczkgaRA_wvdu6PA8zygS4py7i4COB-4O4fQLYfqePmx-BP2KqmYwVxHNh6YNXXcjcdGSlZoNEX4Q_NnwBdud1HAexhOkL5LXi-BX-nwNWcdKzG2fYsU9L2VF_SgEQuRthv9EWQUm6SncwVii4YP8k45tx7rrRfJv5PMqU7Gj1gjZ5syeI16MMgMnVGF6TVsuR6jFf-3D6Jd_PKPZ5wHrABIfq4qzWqtTN1cLhmAGeyU7q13NJov6WaVx1rzZl-b-EXhV7Mo_fHG1r7TJn2YwL0xxSrVS6CN-Mgj-jEYlLjwewjjxZyXmMf8RTG9hkVL4MWbH8sgW_GKLzGbnZavNjaohQEnhoQJvKnopAIh_gq_x9x3MgPU_KkDkky7S--V5MRwjKetQNCL5YkO75HPLfBcG8cEbIR1VJ-FNgeD0-a2u6xWUWfLbk3vrpUuzUsoqb8MLILwGYb2jL8Nv1GkN2N0_hUSPwc0UhjVBZYbxgA0TE1GaL76dbUnaKDbWH7joFuUAvnqkiA0U1-GKJGsIr05PXPiQJ7wv35ZbidzrXIeodTSalJCqM7LHtIGFNjAUnAKRlFFz__7U8PNCwHAyZTkaz8s1JW6Pqszf2TGQPYLmoYI2_fcepNhpHM_JfDtgkQLjo3E9UM88c4bnAMoK0zP793MW9Uir05hsk9Ct6viSn98gkTApeJHE5ljkf85JeXomkMhf2bPPbgGvxa7VkM73LiKmfFenRghcMIbCwIWwgpsUR71dofaDIrE12kbWmd9rKJaHZimUqDzjPjF-8kiXUVQP2DQRIoZb0xivdI6Fq9eUs6FArsZhFfJ0Jlyk9ChfP3lgxrstGzvBPC45cPmES0EECufteQf7EYF849tE4wmW3ftxw21VFSD3wkeoqv67u9Uu7EwdYpkT6zaKaFkgdclBuQdNajwZBmouO3SIXWxiXS2EEnlWy57NAPMglzDkupX7J65K0zXzVDwy7YyP_5iB_dedXsneY3Mm7Id-9t1TKhSsGSwCksrkyo9FlDQNE30NKbbWbKaIw_CDlWYruAye30aqOZwgkK2MG8ynOgZd0ow_-k31d49mfl6o6Z_Y066H-1XYjV86jMBgCnto4Xjk0ka3a7Ha8p12E6EsTiBGCuB2OIFA2n8z7lLJZADXx070hOfqYNJzHoVk2cd2Z8gUNWacS5MVGX38AWD4fW5DCV3Vam8QZ1EfKH8863QOSfmYUPfzub6a9m-AUm3LMtxdTiBHMGAgAMQ2sdPj8MOQb1UPqpVZD5rN-biTwSHjGQYS2Ij8q5VuO9MKca8b1zOH4jeX2cmil9DK8eo0LySxrDqKVfUl8Nm8kDJem3EoAyaGwuZfeRTby-x3e-NUP-XBo1aJjuTxAUqBPORCYvVskkErwwKdvZup_U1ZEnLeUxIIyCpaNFMoBTBMGmnEzEYvocTs-usnIlH1oxTZ4Rtnkg3GF41KXXvU8StvJdjKMBqj_8Np3UevA3t68UiWDqLrKcUN0p84UR2ojzTmXT9uU7qeVaCaIrB2tcNkQ_mKvLZOm5aRSenCIy4_O6pxX8dMLGw5pYOxsXx4LjoA3egEnVnmh0Z6ajlnkfmVPbvWBE6Ycef3ll1foN_DzZ1yozQoBCeAyOPtXJtGgqg9ecjTK95mpC9ytsdiXris1MHZHJBcjowv3hRS0TogOPQbPzskVCYS5SxOiK0xkbZy2CNAtSVRx9PhvAQ6YlCnpiUx6E1fZHkvCNWris44c94i5urhhp-f4Tkrpk8g9LtEZOCdFFqaKdW-l0YLwwlZUbkND4vR1lr7xcV4oKysOCrzvqZ_9N96lmGP6KtQrrSK0KuxMLb29MsGqaUllx5No0FFJ6L0moBEWcdWtr7j4sv8IguduwyCwLh2s5T1cVKjeeyujy5p4GDGjqQPsKZJeUpoKoKNmLXmyBEyNAip58B5Ide_9ZtwN2HwpZsoz6BlnqX66qKl0DZSWCWzB7NfFfA5hnHue7mXwKVjFeUorSb178XdX9LxUMPwG31GKjLcC5YLvJdhJWoVBMc_qWPNqBj5lDZOzFogRoYG0HmIdMcbwJcwVUqK8PlxmBwPvHCu9mLrP3iyX8FnxNmSYsUWEDQbsNVooCuYSdejiNzrthPVtI882vDKvPN_hV2hyo2LZcyme3LW_77zuiLpPiiZRiJzPGVbbzPoPSNMDdN02TPSKTpdatcqB0b34rjzZxUT8C8rVAp08v2DgEBzGb4_hiEYFi0Ytz3qER8iJL5I6_QiIi5m4qr0LYwsnXUhNvxnLGMENwGDYkwlL5qx9OPx7y7_XnsSCT3-rtpHqN9OlFgCOBamfSv88DK9F5LT6X-KcjB3ZQP2GxLhFt0Ket5N1GwNeCO0P0RV9E3ecBCKpAWziBp9_OYV7x3j0L7w6-h3Y6n-QK-TsuL-8muoAVZwwLTRJGTIS5GK6XYGR40tmjqavFWnFvF2wbzoPH7IsmnT9WvKaMj4M3aOom1kCmXyohVN1R0X8_Vw1wB6jf3lT-xsrAkdDkDMtapwB9j0LBx6htyxud4HzydsmjDwcYtz5MhRL9g1iLwW3FfPgHkpA3pLROe1U04_UbqyHiid5R8URaJ_-2V9KOaR8EbTLPiIf1XVb3tDX3Fdwgwox8vFiDU82yh_JxfnNspwKgr37UdIAn0qNQ-5_ZLmHZw2Zj7faAoW8xfJZgM4bj_1VTpO-hPO0knEkJ_RQUkRzARspKsXJ8Zdp8bq60W_u9XNa2gbqKF6OIkOIjNChvdfOza5LN1ldXyX9p9qWO0Hbx_A1aPEq8tKcn1aPpg75JPJkgOHNTMVQyKoWOodlHjcq4G2zZStTX4QK8U-vcWmglhXlhAVsIQ8Bv7ODMJLqXNKjYxPLpYgD1bBHTdCAnBjY_5bOnf8TBMrzJg956_Zkyr7mi9BOvOrUwvAXD1vNC_Z3mHzq6P6HrcYjQBMms3rGbO6nRWyQK7_DJHwaVNs45cOok2TX579NJ1zpzyomQN77dMau84J6GIPK7nJ8FGZU0lZC0rNZdmtvuCFW59xesjon5M0MbIvaL7CbDK4pk6h15chyQGTf5zbj3zJi8YNAgu1vTyUkr7Qi-Swcc_gYiGFQS5FiER-5caUJ5up72B0s70qXqwMM-enguJ_cWTO7OfbHGV4w_e7F1GUXE1Tg-IBks1sOHWaOPh5UNEyNgO_AcDJ7G6l9OLfBMZDMPWPSp06H_dtSjXhElf79OukY1_lC54pRNMID_bLFNU1mP6OdYzGrdTXU5wHwF72OwTiVTcBwBbZPpT3fUhzs3ouDYQSKg-eZHjFZ8bIz054bp006LY5ncBDkTmP3j7FjSVMBWHjVBoLpl0c6917ea9-LilX_b41ESnH9ypwCHYmFZsEBokxP_CNPJRIjbKKieLRp7X3VO5ow1WcVL9kdhI3aBKJbE5jVthxs6LCPAaZuJoWyHMWYaZQNGfNt5mWn-50i28SzXfiN0xaVSeaLS4AVl9iVFdUlZdH01Ke7pDeC4kJLhl6E9R2bIIovaCQr2U5GmujvRKeo8ePaL-T2LD536h-a8cSOroj9ApwXpYBDGrgOF15ewH87TGw__HlQqfqPzlf-Y8VdOiqyap3h8UlaylW6Zu7kcRyrFCLV-Yg5eQrU1xD7svpUcrhBPLvMLupmGwyCPshdroRbBeS1G6L-NvgGDN0PDuQXdMTcawy453lGNBxsuAniDxX89vxEOmjwbW0zGT2IGB61P8sVHa3RBhBaT_gGAzZ4MgKGoY7Cdhwf3Z76mUR0iVRZUSbxBETVoexcdf8nHFHShmkbiW3k7kZhtvZZLDuErTrDT2ujURA_r9ySeYSkT-NKitOzXPv62883yVHhLo9Y1EqKuIvnZgDWnQcS_LqSrjJmIRRfWl48WBR_OUyXHi6jyeVwP0j6Em-ePBmSRa7l3L0sQfJoQlFzpjunMC3ByIJpGrGnAiY4mpHFCM_Dy26nI3P6rq7Snsg5RsMBY1msrYwOzn5mbYXNopEBm2LHqzzKLucz_wpFv-RFRl3IG13EY4BEMAdPG4zLTWdSEV1RRa8xvf-ruru0bGKbq5AAzjduvzo5qRshdl6l29jrvqZms2EJqAhBcPiPs8Z0jycNAjaE520Xvk_uXpnbec1oDR7upvJGm1Z3O77e6MtmCI3sWpDI_OZFxrMUEFD1T5m45LG2jJ3BWlnksdQ0K4hOsu2wzolgfy7H0GB3SEE7f2CJayv7rE1E7sYWJmFyOBZ8uHjeUIyW_JlxEWMVwNPrWZ6JknIMHvOXTHDAcgBCUROBc7SJRwXWiRzNSkO87Xw1rkFhS6DpgofGNOBJy4sCEnibD22qQNvKGgAvw6DStBKxhhA6XdTTa_l6VHf92ujat6X_a6tHIGCeJKPS9CMnxowBnf9GHikJ-JVD5vl55AN2mjNR7WMM-RV6gOKqhNHppmAQca0ccN4-cbjohOVfObK9qLTdN2niXhIh7pGA1X0SPOU0F-SXvMraVyHwNB9gzyPqZ75Lk0uzHOP_0Gh3_IXDi3RQEwU1Zo37Dcs6P-Wrdn8y0ofCNB0N-xsKjygN-984cwrEXTLRZ3Snsvm7BD9NLtYMxVX9hpwjI--UXfGnUn-979KhPDCHdNsdTECBdpKdYiJ7RGV7R7ypbKtoDCdr9JTi7DX95hWnXXNLdcoCybHS2djAwas8MBcc2xnsbkrUsrKGkbVIT6NGJw6F3Q_erOgS2nBIBfM_mfB1WDefbQUfmBAKE9MngdJg5V0hieE4iaMiz01UZz-ch7Qu9Hi-mwLb1SxBI0mraEcuOHLiKhq1Uv6K3Wocr7azx-dfB18VZIMMZG7pBgTHgVgKwY_pIuYULpVQK_Cyz9ZZfs0XMZbXkMfNV-gDOd4skX_Z5rht3Rg6n2nv8-QRYLsK--rxj6-U2AFC3CoRxz7ykSnvIXysj_U7v9qM5pCdthPFQQiiMMPBvSLiATpfedPz5ikWCjI5vPhePwkOzjZvM-jRitm8pYJJGKLbXRtO_viOVMM8bSKQDg90uoRUtPFztobdQETWVfcfye_1JLnhSBzF5-wiNZyUaHyi-9hJhTY4Apl9SO_GoyFvs1XHLHid0BuOr54fpN7Hz5lFEq2GBq8NkE8JKBARZDPRfQA-ZHJT0zgXn3iEAhIHekSkpm7E6cfvIQYq-hmG0ucxhi8mkflcUQsr9uHCYfQN_03ngugmT-6Of_XGGEL6I-RmymVH3edkCzXgSYmD22vqb7g7CJ5K_RjabBboOLPlnELqCaHLS8MlFDb_jzKfSaDEZ7WaZL_RhwbFB4Ryn7d_7JXKDMD141VA60hkV_mhJaVJNt330P7Fk4L7CWsBiHysCE3Wf7P3T0IJQx0NutUaY6YxHhMX91dVFE82wr81_7TDbjC5U9NQd7MVjJkt_BaowAneWTuv4nrzC4KXc5mXsK47u2wzhPAYVzSSDGvZ0zZPNlL3NFPsDxkL-lht-fYII9nFHevisNAOXOyIXUk_AKFTUVbfcckq9RmVdNnEVhWrtow_uuggvl_evTHyrz3RfaeWuDBnnsx4URe2P5ArMetlnHcL65CHY2S4SC9p4pzQ1PjdEKk49YFqgneTTrgK79btpxAte1mR6aRLgbl0oPH7tb2DfFF1EyStDs3XRgzWWEDiWohag7SYObZVMEPFqG7-4h0GZeDSYXsmRcV1El2D2d9rtPXoWA7RwEa8LPHD3d50mAVsBXHR1kT-IGTPWeNKc1ZwG33SeBPPrLMrTzkkVtklz1PR4Z_GjMM25IyifIDeEZaEUBubzscGit11mIt_NsuL--LwKh75pVyUFgHJ_D4VVucdZ9u5bGaplTOxpngIp_5nOTSQuF7LuZtwN_YKoFjW5YKZtxUmWlvKWNoDwQ1pUXMleXBg_a1hnEQgAzpMDD8iX4-7o2et8M7o44_xcA8sFhWf9zq5jEUvnzavUtuE6Ci577j2jne3pvjlxhKiTvKtq_W1fyDzOLgQ7UTzul6l-eT8GyavRpl7UiNjCNGPa_IUKCqBx2ZOCM4tZW7HbeGJELHAnTeF7sJY6EBr-GY09_JHRimpIqhRjwuTMIv15XiK_ZlMU3Nh7rWkr4hiVbntVqf6KUjThQ5lBGd8JU7Fd-sOz58WLGFO7RwHD7AyJvUHOkHyfPkcG-Xf9dx4cikIhG-eabyoEtJh4M9OF0n8KbzQf0CYWjEcwIRsnz_FMFCJyjeJ7S1dglVr1Lsp5dEcs2adH5an9jp3EzOk2m5mZAC9NpvkEmcbU0spZFPlyTQydiQNp569F2vecqG4BXAV0ZbPHcwMD6UdJHGAIJbM-MnIhjT5wOOo0X9sR05juNK4tmPnHRYjMEYEc4_sE9DORWxmMv1Epa5I3F-DW_A_2nlmSRHZjzaK0ycC6PHQU9LHnqhmUKCS3ZSAxld-3FyV7pxSkf0taElsojY9OlSQ7BNpqLj_wddsukK_5MawEvNqxvffpoj1KxFSzBlhIeekPlZVmJSKTzA9WT0sfqRCQzDb1HV9rylrVTVE-x4R0gy8rn5G8v3tVF0fGArauZQYL-KOWMlw-t4uda2WitXT3NaXdsC8DMHA2ekQSA8DwfgT4WmXjffJ2vRntYaptbjjXDrvvJA6xRongSBMxbfjO9Eu2quSqhQ3qGTldRwSY0rfRjWOuVS6xQVPSI0-NPXF68TRWZGiGxRbkZ4VrL7opHnQ87WzYaIO4b3hQpFNTQbrqH8KwmGIrD1MVGiQXYCRTWlfZ9IQqvm9zbmzzfXRidQI_T8wRwaKFgNMa5lIXAjoL45Gt2hbYLNxVJhdzv_WUbtqHaKp-OO1bGdq7HndWW6IJBvQkfKOWY43ewNucMDtwNX3gXGbqXA==\"},{\"id\":\"rs_026b69999aa39263016b23e4b3abd087d2be1386eee44014be\",\"content\":\"gAAAAABrI-TGzdOQJvsiZEgXiRSEQO01HFKUTbdTp2nvrAWAGT30fxyCx0YTrfYvIXhLWrIzAgFpUoquseb0UuwziolFnCBSX7ehrLAhXixEWbcR6cHbx-ldEcZhpwxnV-1hAfAfCXA-atykGNqa1bZibVxDJREXimmvZeP-ms6OGqMIg3AQdNpap16Ej8lzgZwnajRKg7YlQw5YKvuvZyLtduAM9es8mzqwyycousZpiEAc7hnrNDvJCYTjG7EBXPRgMbgLbHmU902-lFUy7rLJL2EYfBvejEwL6Ce_zAjVBDbDKQOE3oV4xV_B5vZHXyLf3tezlDqofVd9zICjgm4JtLF_9AQpVa03YgXD5bnUaXga-bqexGUQg_-6IRrCW0nnBfhtBI_jJlFfrY1LgOhB5VlZ1AxUjlL5isYEiy2C_BZaEndBSdcCOWLhfqtAiZySsO7p_pm2KVwH4u59sQIAkIlAbzGU6reTowiJma03V2v7F7k1Nuqx6uTg54ff45p7-i7L2VFOOAB8FqHK70FZeu1iVaRmXw5ST8r6E8gCS8Z5EHJ8iI_mZ75BCoiAR04S3oWHqFaTQUvZbJA01NJLry-DDiiPCBXv6dSLANqDI5RfN4_A75ADOYllq0CiCl-hEQH2dmLIDef_RAeHJK6I5CLpPCmdhbLcczGXJBa5f8vG9CISkTYvs7a7AZX81tWGMzL_fMCPM7dPISMw1FcSeSjbtfA2jnfGtHLOQIeWflUy-8eW2M6LD4NlDU-2Oligrle2Fv-81aF0BF0ECXFftUTKPeYa2HyqFRsXYlFgKSgzBGGT425ntHZmlsvUOsE0RIFyGywBMaVMZe5Dm-0GEA5pDorI9bSc7Y02NscU_xGXzjFOPC3V8ry9-69BNfFUr1sGlYlJrn6gp43XBY8DylkTQUDOGXKvs4iYlLQW3qei4zPocguvrjp79nBaBjlKCYSAQI6cGyUxHQ1T3eq-U1ls2z9GS4CvJkXr5aXuav5IyjUSVEqpNcEkmvg8InIjjxMHJbPfEt7VYIXN5z99lPOLjrXzf7mheN4IN1Kz6thFg4gvtUuQ-6t-hP8PKrUqp94KHYNEoN46V-r4DaUpaHoKrTB5aNW9MSznYG_e6HimNOUhBI_xHz5KtnLfKlevb9ZblAqPs04IdfoJitFDCj-YOObMWP-9NciwRSj97cQKY7o44bf7p4z74FMgcHJbXD7kuZ8G5M5i_7ecB-qNvpFKDbcaK2GGZP2v8X3HXJYINPyivTJTZWL45Z32_2nTwjenjG_8BwjmB8Fl0D8WJFfR4QG1FSAI3Hsa9GMaG4iIClTajceY_znwY37pdJqiE7xyVmwIfplFI1muO19k3y22l4gdFzQ_tGrDeBFCo194eNxHUGnCZIPV58sd5CHZMY1oZUJmjnG1qndSEfWRo3a2GkacwvgB5HtdSBKtBeuvjhuRcOTjxB6X9rdZnqdTWB-OxNYs4sTYTOW4cjuYLVOF3z1uJLS9wJkPyWbBD3Uw384hAvpKSFf5Z2ceTLmVCGjfXXDL6Z9yYozPTZ7yqB3xwYThKzO2dR_46uXskoNAPcJo-94YVXE7J8Wv0HASDAH4tHDgpVUH5F6EOMRnnTZgCeHW-0dspJcB_Z0wCMK0BYOiUObZsLWhcJBuXzQ7Pt6zf2ZF_fSYUYrzh3O00oK534j6Cfd7_IjWGwWmh2fUBUMtL62m6VGyFfXXJdSoLTfqoAp3iW_Nmoek-ZOblDprRom-A3QrrOBhXbk8v2gB1bjexzXNK6gOqfJqgAFTyGLjqyP3_EDKAeWC7J64eSsWtoimkL25hLEHW1Tj7YNOb_cn7QMEvApjdOFDjuS0XLRUoQNeFSZvw4Kbad_XDD6MwoHpx7tcAEbtFe5NBzX5IWWdnBNQRF9w3UMYFu-08INu9UD91eh2GkJxi2zLpOK2J-HOs17HoVXCPVm2kFSCSSgNB79glEf1KXfOXVYtP1hk8fxH6ROsOdoMD_wAS3Kl6iCxZm2fViB8CnsXPL_qqnV_sfu7m7BDnp1qiA8zG1zjohIeAvsNZxfdyab-XSuaJVYs0TNlpC7aIHtmeNfw-oXmyaoOsB7vnTizs2j2uIQL7uGxzbvzyf0NgEOKwEVEkjdp_OpsPe3tTKkcvvRa7YRzARGKSojFqAVrrDlb150GhDw25T8siBIClO1S86ONrJ6xAHfUyRH6M2-lDaBd0vtO6EHrDJYglvnprLJ1Mt85z_DsIO2WnWzuP468M21JHOkx0E2ERFzDqVVRCEoRG2aRs30VG0Sy3q3_UuwOrh4Wf0ukURGWFiD7HOCq3VYNDhkMyJ_SHvo4UzoEFHFKYAdFNDTMOuz7UQu57Llers3wIo6kgqIdqFNalOLwUeLxn4MXPYk1W00Mw2nIhxHvzs2DYmkLG3hSCIuanVq1dXhZBayB1kFs2d8lVSSNrjVVAUbLsrkGZxYpnDF4etBXFMFUao9A3dET63upJZkDaC4iAE2f4z1LikwoiIZSqAa5-sufi6UgBZIxfgITXZk0FYVOKpOrUaphliUHI5NIv1S_KCDcACMaI-qKuVZAKLIsRUaL4tsgDiJ1CM58rT68HAiE4hgz6SQt_94v-co6-yxKuo82h_1PmWhV36pK1O6sfOVnTqw4FZ0KnzOk5TdI0IdvErixLlOv1QovQY288i-7DGVIassz3OQFfnu84DY-o31n2qMNY5KncQUbcqMv3eyHbMxkkfDFYR9jBOJieGRDSLxo4UKxMiwSkNDJD9YqFjsVq1yDOZON1ffThBINpd_Q8IeWzSTmuh7eGcC6bLymHP7qqZ8RaanZEXofcboa6LIP5JRS_DOhrE3jiOUrlOFLu3mnKPt7MJomyi9St6sdgTXU2VmIMCNGTIuGBF8j2IE5UCLtUjiPrPTML-tLs5Sg1RB4RmZRA93iykczUIuIcvwx54x2VOTvE2g7MFwgpsgHplp2ddI5JMs7PbL-gmWpHYkO0_n2iNIjqwUSHGl8yL5RsEihSYvyVS-7z94L7UV21h6MiYoCenNegBXeO83supwITvFW_mF_MOSqzX5EFsc0W3HZNn2RAzMRDM_AqEw6l3QwOhDSCkpVJHM1YSS7cpu5M6NslDLhTox86SyngX_FoFUO9s1PRsSpA0mYGyuMPLkyG9GILYqlnfMbL59pB9KDF6F8X3fXdE1SJOeXsGdiA1m488hvFzpsO2xyiaEuLdvI7IX4_MHz8lVL7xOBGZJCvJvpR1jSP-wFLPtw0i5m733hiQu_LWrUnJO_iBQW3LPc6atqgpPNaYTC8Jhdylzf6anVSyCq-utg0R9GcsUg8uuQ4n2CBUDcEDiJ7H7wz5GYByrkc7TpLuxzEHmYilOszQ5ON6K9DZq4xFzfN8Aob6u-XNLMXXmlY32b3IJ1EvDANz9XQjX2tRbfAVN-hmlCnRYNfKTyug-G31RKpSHjCQcZOmTdjBV9PNeEEuQsryKivNUoMsIbx_xQ3yaZPxVzBI6lwpg5OMcbUpIUouwUYqnnmrOFYqvT8xfMotz6nv5DL8Rxedgz-jKrnhhkrlTAsy-9WnRfYRHfXrD-tBUDlr-4xoyr3gc3zxljWYyFFqAr19ASWfgCevQbncyHpCgw6593_pBqGi1OS4Q5z1iUGIhDo-UecYygG0UzdJuyI1vEIq1sbum7W3IjmxHnPlQBh0O5QkYtZKqvHQDFMyj0sxk2HP-F8JOtlwOOsE6fD9yIYoRTLWesBzHI4Byv21Z1ceqzsVU61miwdD8VzrwkZ8m92P6887gzWVsfyGf_GjfDMe4cTTp2u-T5EeujUkA0vSKfynPE2IIolb9-rtREvzPri2UY9Uz7UufmMptmpTm02BI0cKyBZs7GcnmtDCSWpIfNsn8M-hNdXSYwBh84jtwQRlYoeVAUTKessG4x3ZJwGn7hrEA8yrBvx9h8RxQx5Ql4XmL33UDB9_6Smvphk3po6KaSil4FmFI_e8YwQJwDzCWi8GRncQYNuLNEQxL8zcHwJPzVpiWQclSXMDq9JjWgr0FToiR2Geb5qmeSiV1vk4HS0CqsDdB5t2KwD_zhirG71EDGsGK22ib5b9rRR_3NhXGQy0PXBD-a7H4nqV6s7_6g7BnqTMtRGE5w9QyrJQcUXiys5Ke18t_Srx-hXSPAXfTDtBQs6La0JUUgB12PcrO1o-eYqMLdsY_DUSiBS4AfT1sG6IvQxjWudh1VG7IIE_CEMUXvXk5xsncqTyG-mdbDxmQ8G5I3L4X3y5EtoHcehFvDNJZD_0UKVkiZBWCKAOQ__UqMb6OoxqxEHdHV6dZDvFWt03L7SknR6obYS11Tt1gDg0jh8BBbaqPRxIJnJpgkAnsz3aI6lWPgOaYOz0_nvNKqwkfm6xmH19xs5kGakcWY77PweV-VlXplBo8R1RGZYA9WcWMXPuW8zOCWWjrmNCJUJbxBVI5Hl1gcsYl66qlcOOcYWxqcrFz-A0iLAUOUI5xbW56TPvhVeonJp5nirXGopvnvCbEhdlbSqgA3o_xhEJVw6ICTDqSfqCNQMj1AZktZNEGFEaSyLVCvHmAeuz4F6P3McrmeR8IdswLnmJW9iCzorOO2JC_J-Plg9VH4MoB9EpNy0kLqajTBY_2iktV6zMZxT0NmhkdL4S5ES65gLsGY9V9XKhitlHOqwn8KJcdLQZhgR-uwpwqIZDSq9iBHFFg02aEzcztD8dRtHV4zeH77c1NlHErA40ySCncaCHyreWZXTlkJpDC-Rsl8K94H8Pojb0kyFZstZozkqdah_cTXrawziJyxPkH3xMAdp2ntWkqRyzEvfcufhS_ZLn3-rHKzX2aytxLNLxTqgLUSw1GkptpjSaWM3gIWXS9DuTg7grhy_mt3qFDG3C_QfrMJ0Nta69YCa3Yu8QW-EcoQ4PTVZDpnj9ZUjh4gayJ7MEmEIIbsuXLj5VBUaBvdG0OqaI1jHIeBV_E6CTIuDQyvJ2kI0rnLiWtd8fKfhenMSjSBQ2j0jrvJsoisgiwvLexTWFU96lHcpNfGQL05X4932oCAZ98TjvTQJ8IOqOaAttDNH6dxTdhntutKEo8orPQAKfYutdXWXqU_uDaFsq4_zckhZ8HhU0MP_Ml4W2-0SnO94uBMllW726KOBXv9CNWvjNrKY5VRjQGHYG14LHTkHhKT0QL64jRE8c7fne6R8m2AFBMXXrdZPbGUrmg2ASx3o2IG8v3T_PJXm4pf-_uGwxR5UhLNS8GQaIp3FujEeNIrHfVQLM_avUtXMn0J1DMQEkPABN52RY2rnkJqKfpu-wjpvt55rnRr_4Y9tp4FKD-cnNGhSbxVlTbNHGheFcLbpuZ8wi-CRiOYRNUXSt92It8oe11gLOxgcQmkzcUbsxU7lcexBPOgfpS2tpG162mnqIici1NiLLs9_EVMP5pEvZu7W72MDPfamFSIOw2my92KnUbDvn8hBkz7MZA1j9FD3cyHBOxT2bQK9yolDXWXQ0iWWhAL2a10og5kk7vHmpfds5ukjW_p2_Alel8L9oSRxF54rZv3PGD_7nFqNStNeh8VxoSo8_-dxKwTbSkl47H_sFQZpyZgJG8YK7aBj4iMjCLCr64L-LoeapUU5KMDc3QmGkUXcRCT2rn20M1EJdhq4kE82X9ErTGhLj3toC2Rdss1JQ-x4rtht86ILYIk6dHbJC_1pPiPjfr1fHr7LYr4YAojZFamYYIVkFZMD7Ve2HawK1_BY-13YW29waZgbV6vr6T_PQ9y4UcOK0mifAEw5ctWzwNPLvVXjQRIqsy1F4GLXqS07diTjttZ02c8yOGobTizb6uwQ0ddvspmFbcAPgOG2DiAxLHLOU0NZrw6wiYGjDF6SPsOx5Hcara749Lp8TUvJ4UA9uWw6Iizl8H-wv0tFofJsXhScrePrMRGFeisU7B8gvslzmOghZg3vzVTid0ww8fvqoFEyQB3UYiyYEqP_enx23f-TLJeZK7VW8N3N1pezu5-I2L8PgjP4cqb7uurySH9WZ-pOcloLoA3rBxJj1cmi6pVcUtMWk00fg-7OWplEOwd2GOMsAIURgpWl-TS-c0Hs6mALjVStdkkSJygZN4ez_B8_4tkGrN3PGyk07Tj68YQy4cgCgrmA2O8oCv7GOn7Bwj5N1Ll2e1Q610xQhLQXt1YF6w6TfXIH4z8DXSOcrzvV_6jc1eOop12uBVqUMw2k58oO0D6WkGQKnhIkPR1UU8xLPxi_DQCY-24ZpgEnLDw9CROEMsERDFYdiIvrd-VxCPyZtLspUfJsVgEYRQGoOU7p-LMM26X_wlZfNEHyyvnW3QLcLJVonysrirItQ7Pxs5ovmj7YPX4tgm0ON-F4UlGfZP2DPN_1OZT0YQpMnD42NVk6z3A6aqzcfad2xtmisOdKdEU6W15zxtRZjtvznN7UqWy_3U37sfdUQWqwCeJ6t-uaqFzE2_CABxpPVXt0RI-TWpKNgedGPTE_V57nxrRBQhGl3T3MT1IBacUIk2Hu8HIM6JP6f5Dm2_7vc3jqeK7o0X58ResG6PY548sfxgVzxNx2xVkoTJEaO2JsjQNKjkMmAsuTwUsnuAup3ruCpuCX0O0-ZDj6V4yCcS-cQP59K8FvrctmT0FqZ4kTsHdAKU5kLNYN2DeOPRa3E85vM1sh5YCj4ZeT8E7o36fwce7_9QlWjUV6i9Xyxtoom4MYilcmfM7kn_E95SKmM_eUfiE2LJqJd1GLGWdRcxiouPpnoz9UWb84_5nqf7d5pB9cJvg6Swkv1S6CTDc7koaRw_qCkFMXcK5yeFNi04vSzk9f2BExzu3A7SkHijVkQ9pZWhTnpBkgoRTQqjPiYA8X8RVDllOJMo1zGCYGcWZapvKI-4zXDWB7LfOZU-6vBR__eUV32njAIcCAfiut8jqAplcDrzFJJZcsv-Wa8JTSxJu2GaUlk6OlQjKLuyV-SGreRR_RN7U6sPrlx6a9E88aB7poRXRgU_GLapZbJE5GT5qPTe_9Tny9DJWZzP7NDxERmXCKiqXpKRkms056f15PYDyzwh6ftklcQJEfg3Q0LbH5YGpqAXqMHxp8ptG-ze1alG6JjmgUD3VDJMHB8WBdwwElTvZQuQQIbRiwLbUlVUbR6qYFVfzDsX9m3NOOag_q_xvMJLZ1laz5v6DWGMt8EVuhyse5igNmO60b6SmQ87oihrFq5zrMFa7UucFOtFDxlNYp1_8CvVKRqfoX3n_dd1012n_JPjtvkpPHrDh_4scmjG7lWoadeo8OjyyQdD2dLW2QCRDvBCRS6gAbk-Vi5xRIwKOEwA8k7SO6ZuWPYxRMmyoJKTj-pzne5rTijXQQLDSON9dtjs_v4YvX6MvPtkKDRrNXG9v8FhnPXHBZJnZIZt_VDEWswz10kundb0K_78y_H1tH7JH_r-gPGvWFBYVVqZSJafd3C2NM5yFKczCn2SLRpRANoz9_p6xhvinSm3--V52xqtQmLhDqHRmR3Q7CGqOrwmB-j3TsTSX56mi0z_bfAisy6MBVMoq47hhrbR4I-VmSEtrS-xcdZUa-X5h1VkMYEzRPCwp5rNGlvZl_WK4df6YfNh-M-RQtic_nbA9AmyWtEGmEqwcmz4-m2qx7YBBLn2qM9lyzNhVh6jxRUWhlBfaE7Ejht5zCfdcxNsxJSEqPS8lPi6qGw81g6F1x7Do7oC0_cTjqY-Ab4Nh6bKf2YKaOabtE7lYrlektHbSuN_RS1Qw-k15s977m6f-5z9u-tnZ_EN51EQ80UiXfhW4-54zqlhW2Q3tpQm5gayxTlFM2A6Fye81nWnS0zsP4fRDzM9btHIl9TCZoghLH9zebaTD5JJptRaM1f46kmyGrGThSPTZgDR1bMhO9-g62Faj1aKdcIa8MhphCh4YC3iLULr3lKZKZyOTRAAHD4O-M8f7-ty0iFtgiaPkZBzeVAcvjtxDDbNBydar6H4l5QcfDgDHTnkeUxtzkq-tP6hvsudKIe2sG0JhF-Ew_ZlXjGHOY9XXmjwaa9HfYX1J4LzrLnv0foOyCqBYExrsykUrvzFCjAbm54pASRlcIaBqhmbNp-0AgjZHmzAg3-Qzopv717mvcd5hmrOoXAhTC0X-DuWOrGYz0-3e2AI00pwrdxuYvMTwx0x3ln6XNJpmqRjtIMllt6g2IzSCXL0eIjjSgGy7TKx_CVXbeC8oVofS5T3XooAjZWiqQpTEbYBMUHw2NB69nST2XVttr4U4_KeQHZnPi06HTRfIbWHPFUyZSnse6mmAh8z-A1lDYOhu3eqRqgrsQTThdy4SxUUqiGisUHz4TyfnxjEH9zGBrULBlPF5f3hgsnKvbn-BQ7fjfLH6dBxI-BfLH-oOs4O7-q8s2mUCTTmaAqSy1n_1dYgekITFNxeDqlwe_i0lAqpF_MOppC2DXTKq86rxvJmqJ5cY5gpQYYEZdumg78htHfUFuNwHYio5N2v3g_Y9UL2TDbG7AU7nku0B6UV42Vdcq7NaDmpmxioslhXp82IkTvpfX-YS6R7eFXsZh8mM_rz1FP_mh5MF3AGg11yWZ2wwovyFjWh59eBK2Uzl5raY7ty7wrIuyzBlXfwLjSddum2G32PbyLxCKOOD1Vgzz90gXvqqzZjRWUSNEddaoWUde3_OLIo1ca4G09hA5P6tn9SKitoT4zJAYS7yoga-9yJxmv_K7bEaFipXJwK0VVUUnWJ83q0hvpJDVagvQu7CAXUnYg_4Z1aRsytYujtnaP8NdGZwZv89aFbAq5Iat9WOY4X2DuePHjW9zCUhSY26HMNv-Qd3Pzai2R7A-mgMBuudNzh9FgV_wrjtBsrPtmgE0yjAm0FNBPQbi4WvrZMZH9BmjhKE5C6HT1nTIsygI7hQJL7YG8XjRvioDWd1doeB8olTns3PH9PW9hs-_mnlkQ9wAYS2DQwg7zciwj1T2jmfqPP9YUplY7BRGa-IPne6nHvd0sa4H5JI7Vse9EHR89a2VQt9MaezeQyBbaZ7KrarJFFNPp1AL8SbQOjhwzTFfedbZBOB1spEitSr3bs6ewRq-vxu5w4XA_H-PwKVro1SVqNfqC0b-i-MYHSNwA_csayIf8Zr8bQNKAmW4jrsqSm0vBdQ8j5K6zR3hx31xtxut3ZK_SouuuvnJNzDfwBamTvc_nIREbpiBkQALgXHlSIBMv3zeFPqiUSVDem6Y9GAzgp7JMxAg56aZtR9e002_kI_6f0gmxuQibm-4n1zS2hEnKFlMEx3rNClJnM-aXRgbm2N6aav7gm_z9x_WB3V0Sh3JkDPqMKn7W9ovJiZ5DBdlr-RsxE9RI6-m_JGI0rIngRBBvvmZjeu2N_97oVmePgbnEct4JWYjpRYgqCCeo5VYCTurhC0dHG4LYZDcer-HgNGerT1O7yVMKAd-qJ-_rubD4EJ6FGmVBR-0wXAPq5OLNewCzdRp2Gw5dAiaNpmFWyKog-Z8jJocU-LJLNvLZCVJBmL11tfWXiazsHZxbC3rMnLhudivYIDKvHbrxw=\"},{\"id\":\"rs_026b69999aa39263016b23e4c5e7b487d281b808b6a4561139\",\"content\":\"gAAAAABrI-TXtn6mVpkGY9I8vEYKiwXTQtFekGMs7J6PjqT2syPLrqt9WuFCiKZk5ga0jIOjAjez9R1CJXlXNGBmS7izgJe37R8-8z1_gVI7pC0gqrlc-Y2ak0aeU67Wg4Go_nHWM8_5VFzemmXDyj_eM_MdgsMIs0fsTp0clFSxI9jLXejkUkk1Pyy__ryRe06f5pcxGbdhUDNUACJN6BaV4YAsSkz5jzP5mhFg72joe8WHl_acTvPyfhN5QlOlziYw_awTYVAl1CYaWUuwuC5uColtzwGNAF47IiMVYyaSeC21e5aTEAhMmpxMQtXxWG5U9YV13BD92CDcF_ufLnJwf_tousdTlv-M1h_w2z6RT8JWmbQAg6kv4OM903einMEd-nXtB1KcS_a2Dur5eHr5UVh1eqDWkKEetpcMUpJr5lSqznIOUokzsDdg3BjpI3WYhicFttDcI3q4U2g_fH5b1bFbCK211xiatk_klVPownybangRSTKVl2QoWn86y9Jr-qqoV3upTU92HatUBP1b8c9OU3pn4q44qADyiAzK7jJzPNv-hHTNDjDVcYLbRRJAiA91a-ycXbuPhIFOpRwB0LwoFjq9rUCHNVtQPmWj80uaVGpladqm4B7kfCqv1XOU3CIMOulVfRb2gVF_9HYIwtsfiB8YapanEZ2v6zlOroOYIDGM7LgP9CX5f5a5oMCGTUTQQHcgug3btuZ7bfkFqHO8vgVamFVpJq4zM7x81bpAk9aEIw3MyQ1oGPh9m_BCXf8gabXz5PAfI43rAUjy9q3uacEaIOpU2Y4tia37aH2ImjpUsn65-W3Pr-ABiHF7ZnZ25Ql7hMG1AnTampxq3VxXq6uZGK5--6w4mR-8jY2My_bosasHZBH_4cWmHmLXAItZI4OKh-KLZzIHuXQ5jqVTaXvV8FNLETVIuUO0fI5-fgZSPAJ-4fMn6wStZg226TjqiPULLwHkmu83GT7d3ExzNJz2YwsWE7a6wuYLC9BhDjj3WI20BnjGkOSRvJb1VyXboUCwdB7MCbVIzTOLc02xLFPGFNI8sPxg3ZK_0LLfksKVdp2vMmWpsRHoDFsmREHEeFYd3ArYDW6ub2Ci5nWJvyfGw3DF67w4bRUCrApA_I5Bv6c-oUmGthn-OlkbZDFcZEC7tAuv1mKt0ZY26X4KJeoKb5WHAp4Bk46tmC3FLjLIJRFBWijtBEPDEojrFjaxD20mP9ogsA4GLPWMxD4K_B1Lac0B0TQilnl5_08m8bcyov1BO9djZxGAzlLAz-i_eN9aEhhIQrrSMbZGX5gqyqyo7NJWfUPXlDrTEt7ZJOuIPwY0u1WaLLyGEyRqwV_21463roU5WndT-TqcP9v8ztvfQSdOUIElgXauIddWOAb8hDS8CENuhT-f0lk9Oe-Pth8EDlYnURWC-6RAl-gvxWZWx0nM9r6ZFUvHRJOUNBt9RfxDiJ-Li_ByKqFi_IlMUL2P9pEkT4jj3-8uMpT8SDyTdvGUtCrBCHAy0zLpN_ADYVnGy0L224Rm-H3vfeukirIXEIjH7Lr8KKs3z58LytzsYzzFZdDVx0-RQ4OV0jQCdH5nR2FEBfMq4dYIh0ruFNAxBBbqLTgRHtmTGv6E83bNmT0p_ENqK6_PVwfPhZ1aiBgfhVlFW33-kpg9jZqxxRJxFTreoiSaUFGvSnBLM1jzLjjh1S_yJ_1YI2QUDioawZ30zDkSRmvYzxjF7V-e_67DckTb0QvAiAI-hSZ1A1Y9BPaYS0ThDKL01yBt0q6UQlOSb3CgnHgXWSeWAiBY-fOFFcCOIeDvsb0P2M09JC16cZ_cMxYte3Is_g0ZTwd4lHWSYQEhOlsQHoPvZ1T1O-SYmvpNOpgJJ6RPwmEl2epPcDtVlBWX7A1vAn0WkA-8_Vc24NeH__I5SfQJKNYek-ExyD1P-zoGqvirUDw0n0yBlPijoTelC8JicKOeCdqUFuvkhmmROvoGOFZsbf-mlMyciUH6Id2s6B3nYM2WLx72YbJj6iBWgfJEFqvSOS5j37QkSB2XWnlr4TPvh71HnYItTe9nEpuElnvOMrrjq-McGljE72084J1zQ-uFS7KbR_F8aCF6-wBE3mmFNK8dAtCM7kwcIPEUhwx-_y_yYoeMnNOAjzzZYkABLZpnBjHK9umx7-tAJmk2g3VkpVFjOPdeyFsuLif_z5EuSl-LENO78xrZD_uzh1ph-jB3czw8kQIpXDaqM6I_AHlXF6Xi7cGU2Px3agXYIM1EH60lvMCs55ay1dT8msbeHjP6SVcbFV4yYnMzN-aQD8gTKI2XJLH4ur4IjFvSWK9TTsc6Ww9nJ-sjoJHm_Pkm3PamWf25uCINiVH9fY9oq2TRPLycNPRPG_hz-b1-gJAtTlNGRdJb7X17cnEeo-fyYXF5IVul1QZof_kpP87yX6ElVFofOqYjeFq9fidQhQ4Yj-Bi77dvrINasoC0rtZbf7KAZbgZh_6WE5ULL5jo93Ben7lBuqje_lKGdPlOekrNE40_IZy9qR_rorvzRu_l4Gh4UlcV9Yc91vAgma4WVssSPMVyv5ktEIKjD42WuBGcBSGay0KT-PQEKK1I6oZqde4Y2WLZpYZgDNyrdTfeDmH8HR_rz8ad70DHZJks_JqJRms3NgTyFqHmbvKwA7o771f9lxAGDTaR8oauumZdG99Co4X4WghcD0_kMzXYC4aiy9szrtcX-JZAEhawZpiH5ivYtTJPADUvv5O-cbRa-fU2xaURmgO3osApnnp47ziciDx87OjavP0S-8-IVtPuXo1eDD3ZAoNPxej7t9BHdv2hq_FV-fl1Oj3ZSCL2ZBS_axtc-Vht14D1qtlwjIkru9P0Ro7HC_DxtoQEaIlBangDrGzXpvTSmby-fReKWRC2zrJL-rD2FeEKnBXtlvEukVb3aPJ_S2BikF2HaoZcRvySgWwJ-dA-W5nixsvyuOgBgGnjHoQBzMe-n6GrO9gkyBoVZM27riyTqXTeBXARk3VHUJj1HEZAllZ4DYExpOFfdX_SRVi8lxwfBp25YnbbtlZYwUvx-wGtclREQqcYRYF4SOhd6uo4eB6-cGLE_HmFuXNpi0rf0EBLtPtfX8yugrtuB4eEpPut3HmbLxzsZkGJbTnIy9UeyyIac1JXSWDitdXmJiVulvGRsXFc5TG7Erc_LYjKOUMdL92PIpcKyA0oQ6T1_RPizERzlf1rmUtwFrSqUKWhzAMZ1Rj1tlEgwshuE5TStF03KpcI42sM0HBWf2D5DJ-f2id6Fz1SDS2hlM_3-Tl3RJuN1KJoxEReTAIREwyp0KjDpPFKPzENKFeoh-XJuAsE4od28KmZ80EaIKYxjMdnCblhovIWsEThkn51dUtbSr61eyO6c1bLOd93kV9v1roldCE0akuounqP6nzoxwycgLSE667ASN3s5TrQvp23qdZ7RNY2fcvG4TjEN9CSQyaOpDlRw6LrxXTYTr_QHjoHUIbMFGtFOtjO03EQQSVnvTrn5VUx6leV6c95QFEn5dIhKxsnwOnlEoTpX97Na12mSeEYP8bwe5dWOu8Jfy4G44V58MWQflydBmSTTBSPePlyF0LtmwBLiPdnAyNm1mt-93jEVFuFAlF7rstb3XbWeAaSHx-xuukbptsOe6-ToRnPOAfgnjibFkcnPhuSi_4GFirKuLKOGycERYuCWsO3HgXS7Ezso-IvN9ZyAUw8yAh00NSgvjApP8rETHVLbwHJ2OjjAaJKbi13ZZup1tSauPV6R6zSu7rKnDfGH5S9H53STh1sc2GXYyjNRjb9kg5gFXQwVlUt1jUWso-gaD6UX9lWKgF--vs2D9a8ROgKLXB1G6owKlHlnq4y0Q4-LWHZN-JPMhQts-bAraO9WO7ZDqU3LhBvBzCr7VyJFFP9Ja7K6D7wM4oJzL43cd5A1V8O5YNfiTtOjhixw5Leiz_Ow1eHUudzPu6zhATXsi8LxTMJBzFivuXFMMQ5RtNpKJkQG5nmVSgfktTOOX-_aD0H0twnJ8OYvPWLKz0K4PbLRWaIi0zccQUw33OoM8ItYUKPzM80q1ZbE4uSUC3UMIh9I3QYPNdZX1wWZIUR4MQou1p25Ms6oq80QhxzTKMWK8pBVAUevlHN_H40rPNtbiDqZ_snqxbt4zoibn8pHcSo_xXb3-dxT4d0WHvGljzZc8ptXBvhWHv0PWABjIRRABGPzBCYhL_H2Y0L0XMPgvGyi9Ibj_SDv9yzDtNBGUk9PCGgKHA7liYWhVstMdSXfibhBhfPGSdgcOO_EPEh1JYMXwKC8fHX7VclxrgjmsSNLNSLZoYv_rPYPbixSWhGI-_4EyB5Q-bDZt_VNo4oNm12cZ7BzymkeoJdziZ-QfezMJr_IfmqDtVELHc61GW0vzbcTAG-qpWBgZxW_KaR4TaRz49nrjbQZkI6dXZ02pJJeGQJnHs0xG0o2iGr9nYPGvoUHzseWXlTAAkfODux7l8cc1JOwk6U9zQqs_hv-DI-WPKPEAJo4okE27CNoGsmWKjXjPi66RQo3IzBe8DQg6HyeNXtavBXC4dXdTs93fxDmpHPYuKo2igelp1i8YmGT_GCOx2HIA-VXJElL9-4hiEFbk8ui1ekKxH_dpybn9VI9Mrd5v7JZn57Bjf260Qn3L-kdAQaDwvI7s3SuFUMJthW7btDHLWW1pEH_ch9RrxK9xL2o8IbxJmTyFur3Xnu9zxJG5HjtzG3XpR5KnBPnabIIycuCyMDi-IcvcoZj9nDZOR-u2-m3L_JIvjPWeyjoANdTUID-clYKyPRjOtUT5EJCEJrE8kljErT8ZbnQgmxIJuFJNqqPFTWuG_sfzIzYp4e1uLo5sZ2HHJ2Nb7WwIyu7u1ev9UJh1-PCh8pSIabUeCt4O-RzM836fO4cEES-bzC-RkiXOnzXlZ6T-8wQ0caazOnkOxBjzXec8xhhS4nmzjXycSM3tjWlBJih36pMbOLrRYb8ysAwrTQCmXIuCFzTirH7ainqzD5b-7O5d24qCEBAbNzIq0iZxr2SjWYqGMdvxDRR6e3bDxq6-p58G25h2c43TVfC1h8doFbbsI3WKYvU2yJL_NKssXPBKzCtzLPRK7L3QPhbv97J69IzMfwJD90Qxedhl5VhC-T4-y4p7aCIim2QgqR5bhm9U0TkrqlWUHCWrZxPz0PuFWexEPiZ735EmyTfsBDfS5pCGMcEzl57OJfBMsj6WDWhDVn0ttK-IEvm-oR37gLYaNb84rIihb93LntiolwXzgn5qNVcuQ85qNPNh5ZcNCwfDOzMM3QuTYkqAdmEu-o3tP7Ix4BpWrC8p7clC_jBcpcQdHuQOD-qKFcV43MvUlGX6krCJ3fQROZdtxvVuJevB1FPa9D034ij9CGqycvVGT4s4siXhPFwgUzHoZjeDAgmX8NoFks_J5x1aYAabwLv3r6cVub6q6cn9NIXotV1wy68QRH1Yn5HzCU-U8H5QEYx6ZKi5F1sO3Yl22ROzmG7YhGrS7nmNEfRoaG7QKWtSvbAFwUGEJGR8T18WJNEwYu20-0A1TZfKQyS1A9m7Gm8rBrfcle3Eigul9IOHsiLXdmdMceQDPS-tXAGGYwdXoQZF3CjCWGxoDSXqXA6snzJVqCX7xwgcIk_47Xb3jaj0RSZ81jlitIH83GhSI93HZBDJx7_h3lGjQzI2xltLBrIIGcIFRgT1XOB7v2JUTApuI4wdhZDhNa6M1Tn5psk-ZsbZqLTL_chK85cCsDzbtErl7aQfiY0Vg8A0tHpqUo4kWYvZD4rObqtbCqN-dtdY4nhGCGPRCQDhMwJKyBfPT23gw8B_XMwYG3NV3nWSyJshsky5il7qRO84V4nxDRzkdGrRBLwe1R-ntj7-Ocrj0z20RwtVufdytGkQWuoNedmLJu07VPcCwmciwnBUANdkZ-rzRSm8_gs5issWoF5xlOzoFbO5Upt0iLREN7fdldnsLsy3G-JUaZy26rcLXIw4Pyvk20BCQAxc6ICLaZgW934Yeo5UzQ3i6ciMwK-A6hx1VgmU0nrBBDWf_ssV9Tx8_FGt-l3XQdpnCjuCn4lTRj-X4BU6IykLTUiK7gT-_Ez3Oj1IMHP5fUVo6sq-0H5iygDbLkyngRL2loOnhxunXCP9FvQUccHJ2A8U7vWxM2OTk9zYOSVxXs-2NXWf6lYEnLrYt1fyjTM_JZWYSAfBRPPJ_dxB9ChpinK4fSTcOLsNrtLlvoIB3AJsdFLw_8ddk4fxINlqdDTJnamF6OkbPmq171GumP-QuJhkvOZtlOZd4OPDjls8FOCglK8uQzXFuSS84935bc7bu8benC_kc8PxrtbNBScErw52pTwUynA98soQXrmgnmCXs8E5gfSy9ohYCXxmF5BXL15lNEdSkg89ahFLaOOyt-YY71xUXMkJlD4AOols-YncAYKFnxX5Cwrr0_LMwA16lKF7MXI9Gix-n3zWhX9n1PX0gStDF3XpAgDSAQNBMzM7clIh5_rCOucpauW_EdYCPSQUK7gfEFCppiqVXtrU2KVCxLtzOxd6TMi21rF6bUIrooAR7B3eqX2u8xxS7jRuKpiLmPaO0VDv4144JcpcYPVm4cC-GmK1ijoJ2i4d19b0A7_26tY1alBBU4u3Y2je7eBQ8W-Y-6m9Md_sXncUU4r_AdfR8yfH8WcdPd9WpHDG9NNSw0HCPwwB2hnKNcdg3lRGqcubRmKWRInhaMLZH-_bpOSwywdLQDSCf5H6zNADXL_SidH0q2oupIMHY0poLeBiiMUGuLE9teAMFnNYYKP6UI2amLHIzZrEUS4QuCascLZK1rMGJdFTtEMIasYFgcpuvaPqoN_QxHK9a4c_nfMOSAHjLA6slZ2zdYAcsaArqBESbyLU5hBk--rHbcvw2Hs7am71amjzofl0XAnEMXDyncBaY0WhUZYmQ3OBWSZx8MMCYgeSSHaTeBz-6m4s6qS8GCUrFfhKVL6HienPt2LkRrxSZxR1HW9twBaX2VMS2EUQSAF_e38CQ5frFERDClx7Qh9cC99lv6b-u2ptitbweP1LOZszNMX2wRfSkMzQ8RmEFto-lIEtBl7cHvnBsCWSCXYtVd9-rOnEVD69yR6RHOhENW56N-tXGK9bv1lnrHXQfw6_PMonw_PGzKg3eARLJ_K849cdiWok1XzrxlZB0EFtRQo6DoziwBvs3MXAPvr9YrNREGekbBcbLhD5EkE7r7cpCs86TavXwp7iSvMctVp6SJfwKRg7EjJOr0a61pWK2EfdwWIaMG72-rLqTBnesQW0cMdOFF8OkZYuO_owMx6KxmbAO2LpyECL3XZ_f7rK3WxdUeeXVwNDM6MUsveKCQ-mkAaLHRgTrZXD_Yn3snvEEqX1lDZxN_XlYolrzPeg-SXi-cGyvNW9a8vrjs705OoWfiDr6NxfueLea4ssnNqiNbDu5ttiOaD3D6NtvuIbx4y0FW8E8aVtZPKWJGF-T4vEq_TM2P4ZCU2resFyx_vOFou6jK3bVyrffhL9m-dq2OIgVMUXm-kB026jNww-etJp9XEp8jEsbXpNCo8uybL-bzXfZBASpdFiC8lFqBMm_g0I2qY4sjtK-ZaNKYbzyz5dRESVR4umCeBWLaLHydfNALNGKKeSt_9wGVEm9Q6hBHWAb3daSXmXXxlBhNsmSIXlyjJaLr_7ECfZ0110DVy7wsEAx-mXgM3Ok_Nb5G9ftrXK8yu9dnzrzvYJE3OgUpfcTjS78U8HxGbZXbDT315h2i3-znOCR945iFWoR6rOJcAzEAMRkZimWHwiNBgVUM4Q6B0K0kMtajpNas7_YH0AWENZ1MfWugt8QRkgfCy4sbLP9VMcXQ9-5okB8BJ3Kcr6kBns1jXGZmNmD1vQthO363M9iKmX58Eqf_sPjDZCaWMiUMEoSSpO0mRKAfHBrSEDadK0vXQySJrU5VSST-qilsbgYj5PECJB5Vq_Cvhg81JPiHsjdf31x1HQez43XeAwexa6TQ6AnxPEu2V3TzG9OmVuIUlXu96cGk2DhUxf0fAUCCbTzpvxwX67e-WE_1AREUMvj21fxQe8mgO1hswOpBYtq5ObIUR_68m0k0togDHSP__MfSyHTd9s18JbMb5zXOmUqVNRJvxS1vciJknvbRiZ13GPBQ_fS6153EjxGooDSOYyZLsQak_pB1vylOzRyo2C1cVQfnQzi4X7E3P4ZIdc_9O-Xcw-fWo7OxnSyCEBNqa9hi8saExF0IIvTvIYiJaEClE87GYhXrDZgQKoR6e7Ew82UvBuG6XU6Jr7GqM-hME-vp7Hy5lZg0FPIrcEYj1MuI4RCK7eNmZSmYyIxzdFkJJCacwoejtRpI7MNXn3H_1PkWnXHJqCMYEJia3H6gsKfD8BLPcfqoz_0ct-e5DfhuYxIgDyDSnT-H7eVwqRyLdTkevVzZbpgjxrgjlCLjDFGnPJps5Go_VUXlNghpN4g3fdllFOXBwIS4X2yJnt_LkRJwVdyZGOjEC_OpWusUvbTsJ-sSvux7Dhfzl5vDpEaR7FFqs3RzyVblj5BVpz96RvjuETq5Qs9dYrn1H3qWCFXRYoh63qfzodqxrfpLXQGPm1N_62oihZdX9b6F4wRgNV4t1EcBVqrWpTFSIuQPpLHHobsknAr94j5wVxQkdffjBE1VKJK4UApfYnHRvtUgtr97ogztPgyRgdc3Ob7Et8sUIOiaSooYh1xJPq9azPFhaip4H2Xr43odMdyHvs8OtmnCUbl547j7fJm2BjlkiBC4I3HQoL2Fnf6rozulMbGGtv2igWKqVV-OlBfoQn5RRoUcxUdaUi3nLAfkh1PrBi8ZoS2igSaTw4dBar7jhTLsvIYtAZdQ_0eyB_i0MIfsqk5FH2BHkw4UQPdFOXSlTahKZsKTrO0zQt7MdlD2NQFcDOm9SAMHt1ntjzDBQ-EoSROhtvk9SoFMZjbcdqVtOH5OX55jCScnsFvYnD_Iz88gtGA7z3RZvXPrbCLPV4OmMkckmJDx_2j26AhSFPyZI7Rks6FYUGlaq40rH69eagrftSjdC40j33fHOC5C8opzhYiyPwqUhaoaPXKSsjAs35UAiJM0iRbbKr7q3KezZxhXT5F4uba_yLgXOkrfR7R759iybBJd0M8YnZBQqtW6HidpPltKn7WxsoSWTWddS5YTmpTqx-6ALGt2rn3MDtlT4BXabJ7hT7hqtDwXFZ6Rq9bAEIPpi6J7Hy2K7rqcLrdRusHtjf9xxmzZSl2NcroYAVwk3NaOLA5z5NgLUYjzb0QeYxSe-b_keX1SdQMQ5mXq_ppHIddJQQbpfMNAxDbCMDQ0lJMlRCRdrP9UFJ1kyHE_34tnVzUShR8mceQTQANtprK00I5km36BWXRoGi3V6mXwLb395ClhfMFfUDy6CH68qsznolxcuLZqdDLHujT3E6brL8XPaeHru3cdZzKIxAcDa_PLTVPfiq_1zubCrAQxrWIMI__ZIOGtuXNDj79fqIM36tdw53nIO53qOthyvMs5hMjLyrdfJ6YAvG3Hy4RgJR6SF5Ug5DN3yB5vAbWyp2H6SyVEpd8SQYWZEGLoWtPNqleB8Q4=\"},{\"id\":\"rs_026b69999aa39263016b23e4d7e10c87d291b2a990122ebdb6\",\"content\":\"gAAAAABrI-TnIZ6ahALVpQ2BJgY8sDgY_xHje12oUpdsEFoNT_mSUgkFJRPxdA5WzWonOS_pnn75N7mwZyTJXn7ZRVSQlsSSG-onWttpPIYYH6AIZK932QP8uXTQA-7sAVg2fmXG2PRRo1f7ltNp1sGnOCmtFcVU4qeSoiuuZQs_qIGGig27wkdoq4wFbI5-ePfBcJloJCIPQrA_QE9zsMgGPhcTWXcqz0v6XVebC9A4zEGV_n80uIlDw-xZGljFw3JQD-mzSpQ6l_9u2ylXbdF9dsU9IGBWUHvNmZLNWplVQ1OnUzNdwz_j3HGIPFAdXAsGBhz5bNl6Ig4b85VUcji_3VZOZj8bNrxZWf1HipFiDLC0OlHwSbOIXKyOe_ZlAFXiN9XX2rDJwtqQ8YCa-jPunC3kdbzgw_bPW4zSOCCSex0CKmSp8J9AbROHIrrfANTzxZOcOZnShCrlF3ViQ-MC5hQNsRi6bsrLgHxrXHcGFruGR3g_BzAKw9aN4qUgMqk3zZGLeJ9LDelu3khOfCLocrHvh0f4iW0-wRooE4T_hpCSrVU_6c9OH53vKWvflBYns0Ro5YWvt1fxTOtThrWkzvSN21Y8ezb_zxEW0kHj4qd4N-QuxvWmY2fMHMBFXp2h3p10cSnkv7_85GMK-LIAmSs-reYvwWF_ycTIVqs_ss0gTb1vvAHMmPXpUh5CJA5X-IWGXr9gVNn0kQPMl3Tkl_RZDRMUZ6OEOOFUE6QgPWeAt8B2a1qa9yThXB1YT20gCzxBNkYAtY5ZlGGoLd0iO4ffEVWmmFLjQ0wI6AMvzLkMtDqgO1XoYRiGOzKM3RBV24Ipii8FhkB2v6k36LQXgLabiNd28Lkz5j1aezu5YiEj-ch3eYTyDi2jze36IElmvDgRJst4E1Dy8vxTSzE1v0VHaAulqSAzdy3P9Xwto4HFgL3d71Vhnfmhlx1ijKu9lG_XITdHqNzGONdCQV-pFXH7pOXLCDOeqtALpD9ur6cHGzNIJzr3xoUDMiTi9T1cp8T5PGjNRi4oY-hfqGQVxIXjU0Of_Kys4VqNrO3ZFZSJHitEIYJkgf5Zcyj-xaon82YXxq8D8ObD63yeJZ4lchPRBBbzID-6N9P6fBlEzxn19133XMkRrH8NpU9bINnqTQk3zFjS3i6v-cDoULNR5j_78mxhtCgVaEPRy8gDyukZDPZ_Uq17SwOa3upQk0ggCL1tF6g9mLZjlR1YT3D1uIiaLkPJ2vN3-UBe4TyBqS4WZ5ZdXnNY6NIbH1oEkyrhlcfR4iXia_gvFuTR4E0erJATF585xBo4cEZfUfE5WW5AT3xYVUMTfkipUWT6KCDopg84yzbyDtw9B66I1wL4WPpFg7E9ZGuWaFSJKu7vT14E3CVAI4JfogXIByvah06fK0xiODe3yk75-q94gUEpJZeZTzzg8Vr6riT-JR2OcgPWQuYic2Dr2gyJTdxKe9itWanj7tNnNRtkZiPrS6DGyrK2zKD82lAqg0ovFXX2aOxFYIT8A_759CzgpsC0Jmsdh_VqGz5gmo0KNF-vli3IgHECoAuNuKGpsfnUJJ2Gw_AGs1lbGqbknP1eha3pl18rWOuJOxLqnP1ho-N1KfqlD2oFsCj6EJcOiMYs1Laf3fOoYpc1RRdWZUQueUNQ-qiV2x8p9EAydabNphbPT-HNMpmG2PDU0mXI-w6Fb3ukuwR1Yc0aHrKNE7lnAmvFazU4X-P2SY43sAmqrF2mjnMdj-PqXlnxA5acQZkwXGZmUOjbB75ARa6T7lvzoywUzRiYuZJTyxUKNUJovltEwi9-sPZNBoCGhtsvA39fSnfpCYBY8n3kpcOApzO7RUzX0AuvANcTmFbyTI68S0cB0ZE0PwMJh9_Ynd8sX_HKW5s0UptD61W005INOISgsseKZjDAh_fhL8VXq5h4366plog0LWx6L-g734WNUMhkeSxUWF-J_9OvSBSrsdR93EbYGtbXWq5HfPTv6KBNTIvVSxh31LLovcpMAvdJbZUiyg3k080VIoBoQcl42Kyd3YIH4mAA23WgBcwyFsmo6VjjqRD_8U1WTytQ5Ub0FjcStfb9hRCGYvenOHNR50Jl9r2jFOFy8HVNDh018qIp7wl7vay7ZaNgodMT3p7C1KL_5tq1-ft9PY4aJl8D7rbsSGMLFJ2x2aEll050t64osbKWi7xUTQ25fPdkj_HQTXYR0uxgFxQd_3S_o8-EkO5o-5xICin6IYXEW2kK5veZ8B9YUJ1QJqBjR2JhIw5hl6dPIccI2XUoTOYMDgvsspgecfjgFzQ88fVggR5iPdI2oe8bmtxzn1Sd-WMO-glh-fMEXO7kSRpHyD1kW79I7-Xkp7TRN7NOeDRTBWG4FpfvGVUFrXusaOyGry-ysKet1Z7eE4gSQHvWp4X_ApwWqy8uAapOZ0s8KroiGU_j24dwQIX2OHpWYzCRfOxn-EOSzAnuJm4HkIyO9TCgJLPKR3GBGCq9t-zKdJp0c41JLDsKWka-cWUKTO6k3jpI7FSHjCESqH5KXvM1VoU7-AmBA9n1wHl9BFWKiv-b3x8niQ3GplGeJ-5pUSd2oktR_Ov1UDj6Nt6gjESsdwUT1vZZijc-d71gNLLYiSE4pLmDzfldBYHce5Kcbg3fJi85dDx6-wbdnn916YVH0WYd6saHm03LWpXHOOSxVKrsTz6sk_M3eA6mh6HvxN5Tub6PbCy97NBzw2VScl0OH2nj1k9BcxvABGDhDKQhC1Go7CYoTGX-ffH7KmTnzAE3JQOU9Q_M-M58hyrFXO7kPEm7RoyABWwdg4BQSuR66QtnZh58RCxv2itPFKH0t_8IyorfGZOPVPorOdsMoNU3QeLfrK0cQo9TeWzz1J17Bh46gJLFeyO-r7Pm_tvnErFybM9cbAzddFARzx41ofRyKmKihcIkg9_r8TM6PwKW9cyx8MexY_1AlRMojwNZY0-a4N4G0sfM5cUvr7eMOMkpZxGO9s3Ev3fwZ4EHmvALPF21XesePmBrcPwQJoCwtW5gUZfhWrCT9qF1ObD5jvS-ykj8MlbeCspbS_-GtLdcwLr0KkGb23bfwqYyRZ7IPEnaha-Ggp3OIpBmhnU0jOGDNpqpvA8ZDm4hg83xFVAIwjuEa18YvGbVxfgcgDa1fSZJmd1jvf1kCN5bFIHeiPbqrjINPY8aMi8r9wxOMxr3ldpwXKenp3XWeqEJCD6bq3DNFDaiOTgjt6k8oRGX2-UBO-vD-BK-wqoUN23salofJbPLTagAQkP2kOIJOKk0i1P_lsPJmgs_BnN3W8J_Ph7Z0wn-Jf88AcBvjbTCdto5fFjC0tpD7dRsKzD_djgB9OpqU2AOBnUr_DPgzau3S5VxfThv6n44PvtTOwbrg1BccKX4aMP81P9y62tygGgUEeo8hQ8K1dXadSwH8V5nyHXnUediUeT4ip2pVSi8czajm6qnXVk5RY4bHrfeUfDX5O_PGwW9ke0GDLIDsXgwNuwfornWSvhIo5swRDG92Wa6zaBfHpEXmI9uZAsU6v1NU6fYsbF3rZV7G9mw__89nQXG3nolla9TyLLiHE7w4ueTgIc_3sTScie8aayGBw5tFhDbPHVS4V5TFn3_w74KEuyu4YK7R-S2QBa692d52lzdhsoIHvkxubAvsclZX4IwzIry1RFOdxNTWROBmNRZvGeXcHYaU5wzwZvPVCNBJeR0RL-Qe3IwHNYDVHHSNTuxggItcdYyga1nFxUFGg761QwslTmn2cfis_VPTDu5n-0cAq1fgk84gBA1MlO-NfIIic0uIyCZxU6rImu74opDWl-9wvz8wlPE963oPpDrOxXsHod_TNk_fD0vDgojDZU6U_rl60SmCAdrvBz5ej6a9dyYn6sheFm8cIpb4So0bw9-nrI5hg6uj71oaqt9HG5rcqbYz0G7E8A9sMWVC28kjzF70wcRzVRU1KMCb5KsX3gyym2jc8PgPgzS2Eq1l8ONnrShxPTOxpXuZPYYDfJZQTJbCphjW9Oyd_Z7hUzYiqbvl2CTcUbhyaL2p1kwLFAq5n5S_IThFvaT8ak1PN84dNDCU_WEb7e81PYJ8uH2nuuNllVtYtmILL17mCahMkTbPQhRBxgJuuFcppfMdRYLdLUREVl2ZmbWq7v1Wzy66RKwoN99q8nBsnwLJI-ICrXSirRhLVmQ6mIsAz8wm8RHZOxegDan1Qzf6wSuvIgxSNsPcnn7ONJd0_g1a4oGgUB_dw0bh5fWcsoLr7vaeBv_oB58oU-mDL097LrOV5CvvNN6CwgKXPbiqjyQL83Q5Jdyr11-mI21O2Anuqk-sCVn8zig_xRJFo5kNjPHmKyokLDd675moNKoxTGpnhxkdegaP1WI9UCJlfAdOjhgAZCUGv75r1GzL4chPbs9JGWLO64IUvS217jCffxRne3HoX_p7fXb2QO0ubHIh_zABtdUQffJFewWOSlhdpG6c805rGF4bB7ZsN-72wTFoyzhBpGI-jC03zDsFbJDpNqHfwZTnDal7A_qTNU6NMDm0H0GEjgFpCJjCg2iY2fbNF2poq6iu4y8X1spJA55sNWKBw3HvnoVbuH2tee41lyn4o3kwOBHZIEUgC17iImxTk1JA7Ek8qwBRv3TkAArTIo2IstAcAEyUAo1A_VDNQYqWoKXPMdGp5spL6tfcuhSWUy4LLs55FiKb1H3qHsrZ8VxvhUeOeNvEQ5ac4wNfTpUMtxRGW-RvVeJRhbQWHORxNKKh7GBHKeJtaa9t30UBW_2W-B1vYbw8DHKNub1foWQyxQXjBwyYRJeX5GVY6KDrEG8U9cElYj0M72LujxGphThg1_RftqhYtekHWpPqi2vPk1N1R9MI88sKv5MqvYPbEITi5506TMoJjCIlD3s-SH7lfm29KWGOpJmxE3YMBFuAxt57-PoThiq1TqxOHp6sdgK-dP5aEnIy_CBIu_-cgzROkbYVV9CodmeM0vPpGH2dalXYN0MSDwN8r9FeO5_qi_BU3tKrJp8FLflTY_DMRoGZBPNFTqsUnjD9IfA8qU4Cpr-3BEkIWmacgk3IhoKMETe0pDw7-aecgv96pPysaxa0BerPp9goxVAIr0Mj4PpSVWQmD7EDFSGCh95F-lSoDu6ZujDbzUznaCSCvly3w88ZmASX-Qd15J7cS4Q-ood7D276gk4kEtlQRRxQrC6SiFQZ4U2351uowEBJVt1pC3S4jj0R7xnQ3PbE-T8a2tqpHezBzYpJzfr0dtGT1nZ1RQjbWZdfM5McBUDhaRG5S9DAfNmD2aUokmzVW_TpV9GQroU4CgHOV0v3qEPjpFv8nundyvbdsHVyrnyde2MuRkz0nzBn7cvnj15UMWPYhuhryPaBOWRDC-VzgdKTOalkFWtaqjtPZ9e4Ee5cOmu4FGwvPdWaXbtVRi70MlwA3TQoKTXUaB6EsmrsFrwlo3H74moAFBQkq-ThaS7j6ZAvUvQZHeDweOHgg9-NyiA-JHqZKS6s9ZP22q1NiKn-sV0B9OHXJzEA-oCZDhkx0D7BekCCfMZaK0MR_jPpZFiVlfQSuzG6SWgwosLmfbBRK472LNOSH8LC9roEyieF_Bnsz67Gk6EjmvfqWi6aNVZKKo2KrYOK3cMyWU7HbRcZYTqpiZlpDnZNpr74qMu4UdGX-2H6cqQX4qSfjdJ4CsFplwpRQU3F0IGd6EmHoNouTs3r-nsH5uVFK19LeATOUYEU0UXp4s7TPAmq0E8TUEVzUyyKPnIq8OT2DQ-mtcycwUiQtYasgsaj3v6cUkO346QNJZJ5g_aaWj5-Umphylgu-NmNwMUIBmgTpemieEtbVxO8_XcqvIUqUnFITHak_qlYhqsXSqYXs_i5WSEiNltCynirYHkMRXaR0F8yyiYi7ukmwwRe2FOndAOuF-LE3g21iOjOirHMa_WJmiWcBPdKRDWuv3ocIePPtt7kjGWBM65emLTCnxkqc7cc1VEh35upPd1JnDWn-RNaPa-qInQxmccL76W_cIRmnl_WP_8oTko5H8HHrzkbTX2f11pn4iCtfXPPjN1arwu23_8l4xaSeN796jwVft5bwHGybpL_mqLdjB_iSNiZxlKV9RdD_zLmYXGkkzY1OcxjOpXR5DWqrEjYwv5XGxmI-cuaGuXQ8k3_-Ztp6IVPI2MmVpJXPVIU5xIFb_cVu_thdCQD0a5ok9QBcQAsKZhKqjazFnTw3DoRudNeD9IDyjqJAVYubqdsXYFv-jHzR6igtnEgSfslr6mUbwsPVsjQKZeXHAH9DoR7Uaev5DXVuehOSNM8VxPj1w0uo1QYbJYKTyqhRlIGMcmcZYd95T7L17KPqLLUDbxKCBO7IWq2qynTNUhCszs_qgnTXnLtHKXdju8I9mYpih864zHlDZnXTDgArsf6kXIp4lA3EzIShuc19xSs2yzZQdvpMmI8mnqLtyFEyU9nsoEdUwL3nrNU0kkWzz1NEd4L22EKqTTuy1SvL0O7v-EDgzB5wIxsSi09nmG99MPleFYvYj8H10LLQRRBQhWgrQP94dTY7zogoVP49qVtAI6BvvjvK8qVMHXn7tDjV_9TeWVQACt7Hm3qnSKKeVE1swzRb4GBm9oOSPgolLQZSI1kxDT82vhKv4SRsG0dpdYXMocHt66vFVqCqGtAq3COgQxZVEaEUodgBZRyrX2H9iItdDN-tYvfXQGs0fDcObeZF6bvgTJz5yRjyFD5bLXCZaDgu4yyESNdS-XZcgJSfuCb1DQskndEReQz2_dYn5tP5LL7zNEIw17cXCVJk8-ZYZUSWLxKhvFo6xJjBhzcvbNaqcGkqqTDRPrwiPPztzcBp3svipBoyWM4_jFsGC6h6Fo3IbR_G24hRKK8dFmKvPdKv9YzNEZl6FZDtO894GHf8rWRd-EtIBpgO5jBOJELON_6plWyLm7UPlEZgTTwLCDY375WghAnfNirjm8nEnYEZ6yKzW-CXFo_LFcFoaQOI_8vTdY7jMb8wFVEgPeIrVocxVj0TTTeOqMIH-hbni9IhPcPoaajnH_UNixdVcEpDXmyiHZnFP8Rp6q-nFOgZP_LEnvilj8Az0OZCGS-qH0yMPSZxzVdOPZs6h0uhGtMsulhlU-uK62TAkGDPhPbw8J43tc7X3Uf8narOXNYZI5OaevCLYfGCvSB_n2uK-Xcq_fdsEBjs0T4XukNBTi7TAqxPAjwkv56u7iPAfom8PGPsf-D4WPQtFM4Oq6mi2ut9L0jvj50f3KAhJ7IkvnQ18qPiT--eHJYwqRKc6217d8z3AEMArZn9awfgjiQ5bhjtbBBLvxtN5oowvtkZM51Hn70JBbhPj9FgXrXe45hH5cOZllTGWhQb6PH5EGJgBGj05rIW_-7j3fm7nkfRaXzS8-5AU26HNQuiptken5n7lX1dDobgo9YAPD4bZ8ad8OVK94X6VVlSBVqJT5L5DnauEgSUGbFUpeh-11IIVJyHF_E1YukIq4Af1hiwS5Odo4vf8PWopG1gy_THY3NevolYGcLLu8Su4k4TNqjO8WnN6-HslaWkPd1DeaI5nrqvnDD7gtDwrLKNYo7jkol_sK_rE7xdzXZH_8RwjgCzCH9i_2a5NFOoxU6r9jIO8c6dD__ZU8keNpMl4X9j2DjOQHyTNxZ6LO_LRtFsKmuSYRts7LClLB6W-1jzfvNp4x0roVe_DFUwfCmF3eSMYCPwi-R0PNXIJTMy_hgUxej4kKeoSJNWBMx391JipjbdOKyuM4J_bcaDZC7kCpRy8L18l350GNTgQbCDLA2Dy1IbaZD24SYceDcvvC4HdQGs_lPnaQVdbdWniQZJryUgcYjk7rKnR8SaMysmgg4aTpD9TdhBJ52rT1cB1z6bF1p72xFJxFh2Usyqq0tgHAZX4DFfuIr5kCXOG4te_mCuLpSOrbIVXXxu-gFvJXTjL87Sae8XGqeUKfybwuVyziQEQn0Vhc6qw-jFIN8fzTnIMv39KxK2RgL_nlC3npTPde8oMBPd47FKR2ldjAkX4xNPX5JyK3uPloXjSUDO6uOSxyXVsGoIytZBFQhSvG3eXkQazJ7e-p-jPKnP9kXBxaUK1tMoF66HKGsKP-in7UramLDz6Ib8KO9pIBwOxwPsLp-YquXAnRrry-zbANXputtwDEUegqfGt4yLe8fZdMbuUC7lEzNdyiKcW-zAPqIaHoFAi1hexdKuvYUmt5mB_qzkw0vQLL23_VUzCm26zkRGA4wll6C80DHkfn97jxwDLVqMiZ8VLW2Y-107ybS3pZwRDYMQQPzy1G3SVttWqH5CGf1zvUBQ14NWXVyP2-B5hIdbecqOcoodFWkGMjk9Ol9jlzjQoWmNyEqBd6o3rXqq_pN-XZYCkCUunOdxKyAPAZ9bZ2VqJ0DwZ1eFciD02elEhc4HgLkFOKW4Xc4k4ynT_5dqXzCszysIY0kMo2vgcAzRZ8ar9p9lxiWxlxRq67nxEwRJUC6yZSllD7xPTF-bLdQ43XlG3IbICS3W0Jx2mv__vLHXEzJ3T3t2jUxfgxOugD4CxL_F5-l2WKrpwj7MHgig-XTb-rTpNGaRw_QernJTzUx-IbkqmNJc89Hf1iTA9LGDBjmHjNdMKG89xpfcEV-nIcehdzr6JohQJPMI2lS1sChwqmlyhC1_HFdjoPv222IL_HxAqoJAA-4--E5hVZfSmHW7OUhjLQ9IHp9AH3TzSlj3auLlr4x0UvHAgbpMdAOkLjUv34xx4Tt7wgXIqkUEop3WebmIBGQPERQeBnghhRB0R61wS_7-SLG1F0V_vMab8lLqZh0LGm7fMdvDiQhZA1e55zzZuAlagEjebtesW-7mW-nq-26KFAU07vRQWoIGCQmRxlL9UCH-me6OqgEGx-nCjFkfwOrxq3rhGQkzKUqpDottgC3AbU0TZuByLluW9vEMbaCq_r0iEhsTEAnmwBFatu9luRz-PtsITORSXKUcUJ9w9KX0-R9jVxRlkg2Q9RJz3qhhVT_4fKPd_PPesoihk3ZQ_gPz7We5lgweb4_kwWIXdXuJgSk8cFuvqcDorDp_Rw4mb11Xr0WCL3I1p5OYm0PKjt2T1GJKiQmBt68GiycmB-bLgoZtJ-E8BzfDsutkEX9qxPs5kDejzkshiL-4_MV_YPVVFV9MVEXda6YN4kbiAivNihDoHIx_G86fj9oSDBZ-6bQDMSEVl7wuFRUDVHO1FWKj8trkW86YlCffS5v7sAT5IjLUhiHClx0mNyInYqjIZHgwfG3QIxHZaR55Jx0p4FlQqbeNx_zAKNwGx0SIpAQLnvTWblOzJ5q301hdJfkV9amekjPG3DfRX_3HDJuwOgKvlEQwY1Lb1GP25Cgq31cf7F19rHZMu5Apb-L5kSwmyy_YHXL4Au4TNSeBWIWPKywggZvM1aOJMAmpkrvO474HF-RU0y9JgJwaEMjJ68-9x8FLpIdLt0I_1ImWf_COc8eb5OVObcJo7I45VQ\"},{\"id\":\"rs_026b69999aa39263016b23e4e7ce2487d284d807b0044df3a4\",\"content\":\"gAAAAABrI-T4QkhS6sPMVnFmB8sN5_bBA7YQKQ2U2zaWDOs9hSDu9228ps5XL_MT0eIP4GXFzA8lT0cTx415UUwDdgzRk2642N5VblQoDGT11-7mNKmFOw26Ai2HM2UBY1IjTk25ROixlgGIF0p9-8EnrRH8HJYFyjLNsTKy-KSlp7RDn6WZvnEeXkImbHHJLtseA7Y-a-HsJ4gErVaRVaxdlvOqVBJ6FY8DKHLcqADYMQ-qrWj1uIuZrMopj-kEJNW-4oOqt3J1Z0i2dDbHbCYi7aPUsQ0Jsy9BDzK1YFkGlOhACmP1aYhCpUZVrwqZ2eHQpFGIgOKn06p6TuQA111cnwzYvCN-uv1M3WqAz_PSUqE2qrA-lvFoj_Hr34lLZClEjtVtI-aChaAU-EpGLLWtklZUmpWRr0kFwDMpcVj33rd3ylsXZs_C2-SItEMQy9UyorSW0Y310OO2UMuc0dVsxlSitMToDf6hojHnGYeEGS50w-whvYnrUSELcGdlR4kag_vXRlAMK51kUamjA-UPgMC8Z4wPCfQoweN2niEgkvo-R41GquhWRFwr30jsckiYLapsjYWzfbOk5B7yrsutwL9vj8ERe2dCmLw1t6ssuRdUQ-zeOOomGq3Rt3CZdGNARcLRgx2e56gT0jxIFDD9RK-pPcI1Fhy-kANQYBXwrV5ZVukslmhvnTW8r9nzrRCYmxpKc_oXuPoT9rwvPtLxDuPgfgvKJPzQQoFxt3rlrS_IxvLFmpNqD004Zrm821o7c1hn9tDTWXa8I5z-J0nMIahz15n0PJuED4l4mklyyqw_KP6gSUPPEkdR1JuuydDFBoAOh8ZFHKVKnw_oD7QHMsmcuD2xI3oDcMo-DAFNTlqPbHhhdrU456XRKt9cs2QmzOGGikUGbGZJfu1HF_WlwwYPfSquZtwUz1m2xad_wYM9MN80rG96NK_RHaf2nuxvMPi1Ax7y2KyTKS9OLhp9XiTN0lMCtDXolk4UGd-L7u8T9vCOrQ6VyIy63pjBKyvaL0FviQv6ahuvBaaDOgPlp0TXhu9D2jj_BeIZSV3QgEJPGBiWMP_0hjURXzm-IroahpBQhkAfo3XlU0E6sDXVd3IRwN_675NZdhY58IgtGRVduna2Q4ncfBi0ZRAP7PxjAFgFpTY1Vo_uOQnp6NpdQ6XMh5QIyDRjdW2Vv7km4R30vdAGGvyOxysMkjSn7_Ti7fUX2r6vGJjey_68CqVkd3d0uiOCSXZB6Lz09pdSfWAgK2LrQnC8OGjLgL4_aAo4UESaiJgLFR3fH8NsJYVFhAH7y8BV_8RjDVSntX8KCHHNvh7D2gIKgGL3ob7sO9yX81YRU4ADhBvJPYH9u9MitsRwJMK0tQ_Ard5iouE4kiFvKPeKkwLgW7JR3R3dd-A9z4aFNquTQ0i0XhvXV7Sw7-KWY05Q6JSn5bG7fBpCPrPC7XqXuoRKjhOEiQ87Ejc_-i5iVdMcSSkDINSdoX4urKRdVX_N2S6pkxX8O7bOvpM-g4Znhymk0ta3uq36k0-m10w5hiMtHOw_vrjZo4GP7OIgYmwzpSVycVTZA8bYX8LLs3jUPgQKWJ7T9wnwjXBhwtiLCrk0WdFxrRnKYJ3qcRVzpfQiWeCMuwX9FMWl61hL19fzNZG3_Yyv2W0dLEc-xIgHZnsgEXZEnlKSmyup5jKUknIC4Ta95hgzGi19v4iQZRtRNMVrF9Qx2hNyAhqqqj_sg1xnqf2fBhuJ-qUp8ECuabrzakqM5SD0AQ_5rm9laV02K0YPPHJDmUGtGtJd9R3hDwRGbdOiPNu2eSOoiZCE4tBpK6FbNLFF86a5koj17uqI7qEXwur-8lWd1YEYgWwFgXM7Df2YE-RNPHhPKDrxR-h2ruLlsllylyzgHKSoWsQxhdxhBCxBuRWUPgkzTrKfB-018HitxHdDZWVObjnePKwF2F9wbjjmb3_QYMGJXNZ3gT4eYmyeZXpWQu1iWnZKlLwP4JkVPsYCpPVWC4TIsswSrB41ztcNkV8lgIt4El6Rp1bqWSLkkNg_XxKDZ4ryRWERTMZAQkeNwKdn4TfbcVIr_Inpa5WZuXuGgskbmvuKreCnI8QoiZq-WxcrQscAwZAPy8ZuYSknG1mYibbJQxNfiif9Z6rtxmUCiedXDVAo_f-qbgFjszQHRp19qHkCMb8sTw2DBtLI1jEEx1E25IEf11ochd7C9xvVnemWFqDU0p4frLBVkn3HlaDXw75wxBb31y7W6fUk8op9bdUrmZ5BQeiwKAcVoJlcbtiCVfjEpfBIELbCRuqtzv5dTK9MJAFiOi2cIWVYDpAbtyCtzxpJ0zHyUEHAIw-7k-iLn-DD5otpNK5fxs2yKXJS6xEBN0qO7eirxWUJDaYClrKq3fRJcmwS1ATOD_vT2cTza1GqlasvR4-sS_f3sg3BICFnkg0DcbrUPtioHgtzhqyOFqRbtn6s4MQa-jqDhtdjzahh9SY30qw3lsX3OJ8lLr3aftpntDogY3GqljswpueVdNCggAiVBGgRLaPKGIiaCsMLk3u3BC3ufl4m4l_n2jHfcGfgYjoBIQCprcV4BLQ_8vn7Ztp7-6S77--b4nzGHHDni5-iscS50lYt0BXeKGGYeg0RgiH8x4IUIeLt5UIqZRcUujRJ-xMjXQUCLozIxDmKyg_qsMiOtn4BOySzI5IMZyLSQgpHHkOPB9mXiMLHJrDoTIgktZnpGcRIuvcTw_16E31zqY3pJ1tIwRcgJEO4syk5DjbmNNvkROeD6FBzpJZkU4SqlJWZhq-0_U6UdpIMrWK-mQhk6KE3-pmYkFwKWW_Dqjvo9vrcXpIjOwjkdQ8fs6NtLIj75RLV7VvUdDWD_xOM-Zx8WBl0JesHWpXH8PH6mjWnmRqrb-dy3Mxj-qeXXBtozPDBgTtV_VH7UsXmSZUDvq001ad7IPgAGjEldBupRirlOhT4-SKHtB3rqsiwvS7Sp7ZbF_FbaovtE-P0wuPGP0AWsjydUBH5VVKg3Rcr_zQAaI7w1iuottt6S9RE-Y6pQRxvHSUJsJH3IYc5aM-uxAZCKl0qGOuvn7n4-H1zYVz8_Gf4svybfGOAVkLHRA-OYetxbXo4pYGM9Up3gFyjr7bDkbclGbWSeiKcC89xsfjqIHAzFRvOG1Wat5-4KvApu1jnqxEg5ETaVxZq9qopswXP_xMWCmwpvMt5tymQftnBf12vf_UDpELqLxX6o9H949FWqoY4sCTATS4ZF6yC19V4jaWDPjSlepxgSM9Mb8i_vMySV-g1VLKPP344PgXOHLTq49gqRVeWQDIi2GXCrWyTWBUcBFfy4ibFCbMe4Yn1XbuqTnVUkye20V8FCs8p4WWE492fs_zP9J_h0GIcwy1DZF339UlzOIkJND39es_tmkj3ejVpDEO1_AW4LrDktqKb0al7pgTquNcPajDkLeonxXjRKF5CNM5caeLfO95AVo5eVAsxM7D2TIr0thOdFF2W41UKLgqcR4_Thh9n7D8yOmdDDmQDyYJ6FPgThmWXg5O07KWQQz-rePRbv6CComFMV3Xz8k91bx8YT4LXWE7e7UlIjxVrnDptwDUsGaqIAFwbYtmRBQ4KQzOT0STSdkINgBmHXarkTPDx1ljGiqUKhCNwwUWoWh-Jfnc_rMgqrNkWEoQi3v66zMzzpmClod8yxwAm7O_8ZS9BZzfykNoUzsHJr4ltLdE9sxGVdPclexSy_h-C4Qo0CArflq82a5ohOkKVltj489aAyLaIKj5unWF8ncuXR_FlwbWqNalMy0C9sU5XzsBc2amTvFX9n6B9ta1hLtLj4pZjqrWU9UjYSTlogvfgKzxYelIp_v1CYq2HhGv2oEo6lyaX9BwKQO5ZPiDE-yb7f2jqhdeIHGGIlnN1Al5m-oQti3I165K-PuIe1PiUbenP63tWCO9Fng6sXSKydKi6nisIlfsKuhfmzGl79brw4vAKxCjcV3-Tps9-aPxyysYxXyJQnLLSqLbViA9OY--iwmj4V-QT-69VNYre0BOnj0aHvOfRshzOswojFc60pDJIjGswygofbkBYKewB-_obqkWXDTbZPTbzdLKBzMpdtxk_O2so0Pxy5rDoGlnZmklECoeIJSi2wKeKBFCw3nAz8kbJncogtk4yNndjaXBK6o--2M0PKArp4MJfBQg5vVfKxm3LnZOQxHyBcpKv1Cs5sc1yeO9i_3KLKQjWf0vcuW_GaiBfEz4W0K6r8_GmzfOW27_wT2xvk3iXsObIQvxxdJGF0tE0_si8GgywrvuQolzYKCv9rkl9JvdLew4-yE6hMhvsuzKrv-QQ-w_X8VTU8MYBxCuzfkh_Q0V6dSHSkEwe3ezXvhJJSl7UDbzFcHwNHMav_iz7lxS46BqGgg-glX75B_1Yl2ZJWKJjjmzZlmUtlzAeD8e2lUYztGW098sx_bCnTqWXhQYFo-O6kGoXFwnfQBpspVzx9PW0r_z1FyB72nSwj9bKVGZ6T2PbuktNJkAdQVid8tQ28tK1-dZnTh9VPJ3TRXwbli3iYWj9rU4ZiD-dnTxRv6I7P2VmHZsvwR9AM7XKsea52xMN3_XeMsW26wLsL82zijKLjWJwatHrf_Zl3lWubQLMcYIMNKX8MXhtgjkG2qGBu3fAU66O-AHmhM6U3LnrkfEjxP8TXoWNQ-b3N5zO2y6h8qzO3_unk7vegzlN79LpcTbtVu461L9admVP_8GMcztqx1r7CorzkHXOaFZ_12-4cg5zs-BRydN3QAuK5Ftegqyoh6vBnbxQvHDRJ0Ww-pfGMqJdK_ML8nqFsxjg6-Shi6usTKCAsCe54XybXZeEP3lMFJRV1l0zeXksZaQLVqpARUN9xhkHfttUWBOEL4ZoANI2xikArRjqDQR2U2TCdx5TayOrGVzW9lCSA7tnVFQhZukJSxrbLaZ9EaCICBl6kETB03dDn0CUlV9bpQtepnqBxY1B-wbmw3QJcjJh6UA9Ddx165wTVQPuStFXTpjlTGZpHPEr2bcfAwMPSGb5QwOK3HTDv0ns6sx2mr5RC5-nB0wTVfmpk1B7nDDyxuSYUqFogNyJNtJSKExQ1tIY_w9Hg0DZoB_dM-STe-Rs16Ywgkhir8EP5N2yoZqjQQbqBtstD4ohQyNrxUYurCeaSYbwUjTE_gZ5iCdYVk2HwlYKOhpqZCcCNKFWUsRq5jhfK8EzTXKSgJy8n_YfnG-4Cx09Iahc0JkJskbNNkz7zlDb28ISRe3aWqS1_AXCq9kkjMCx01edcG-9fwkuc6gp2N7ywnBiokQuKGn0Jn6mG0NomZn_sFv1XA12-e6ct_TYFcguZh44bMF8uDve_SpMLRyQMLghcPYsb3ZB0B40jrhlkJHrjq070PMyu1fuuzwM_i6Rq46TKR7lpPePiWh9aP4NJew8KOOD_8WgJ-mPbAOogbDvgC2WTwITHHTAc2nS58KOaCrMctfb1WFsWdjwKLlsE-iUONUVS4XEUyZQMHWYZUosg-fqWHl0GJeutIMF8_XQQsPohSbo6SzOF7y040kVX6MKzMeqLSs2WFsfTc8pIiek6g0xD20R2VOieSc6N0REbSltiTqvJwIYLK9U0dbjPAKVIBuRO7gh2G06-_-daieo_xJJt7k5g4x361c-Mml5dchkvk4x55qpjlJtLdZVQpX3NQRyYke0fBG9hRYcSnO6OSaV8m4A6biGxu411A3nbQxHoaxWzPmkRqrUbClvFtGNoUcRSsp0DBffZUa2ax1pmmLLEjgXHj0l0Xbak_7zVvYaqdy2kTWPR484oImzlWtm_qU--7bbXGAdZnyT8g9rP04abo2C9K_a2Z-srYFuhXXQq27uvJiUOa0BrCldM06qAJgrm9YcLWea9LaXCoPceANkpDPHvw1HIXK4Zv0xwk4O_kmC9zlFoumUNfAnNIuKoHbatRuu0ERo-XPO5Vk-OxkwGz3-Di9GACCqM6om2S52zueCDBgVpNC27vNav1vTB3_kF87Tw6u5jj4UgjqPhpuWHSt4mBnaG5hrqH4EyEq0qxx9o3SUjG65OnuYMSetG3xaYwQYq22STYoPciQJ323dX7fGtyYdyO_CXHzvOOd6sW1paCuq09ulAU7A77T6kYu69aLnCGVK3XDO4D27axEsmnvzB_X4nRy-ijerHOsE_6WGgXyq7sQ6-fB37_6Rq2p5YOSuJV0mkRCXPJSCSzFzvZsR-BwKvCMM1-5bRv8LJmaACWeNjpvkS_JJXgETX_drFQfqwHJQOuiB9F5j59-cGTrBQRM9xj4ojUjmlV1vC4oMm7F0b8BPycypNRO5JYHWktZpSnNudCXIDGqG_9UcKsdlBIqfhFCw4XQUM5XfiOXP7-dJa3PeuD6uIS8zapeVE-i8husPAsGNpCtLoO-3CkT1So7dC9LWB7HOILNsNhjLKt25ooAAzmVh0-4A48uFiZAFWbavzM5YQhQN0t_A3GR4SLP5TvV-S7cRrEroPQ49h9U2iiCnDLe3tngUjI2-UonaT3afP0u48bNN85gJjrDlmDoTsa0cGM1Vzdfohexv6qZId5FgSnmLV0RJBnLFP8nV9DR7W99rg4Glbqa0Cwd_aIBCpf3ODYPVlST9-9yP5yLYqmwHo1U1rHYOMJlcglvKnyeqZuNVw721383H9LBcREECvfQ-PYVi6Pec98wrZnY2laIQYsSXH2PAvLYH-D16LVbQjDLgexSSLUyvYRML2RjGQo1IYQSDDPKvWAyUCzEj3jxDQbkA6wKydlBxn1gFHOtTqyJWOjPGaQXtC74y_8eugr0lrQZvMLCQmtHL2N7tEnJ1uNEe8iTi-Gb1xjqvIkpnvBM1ypEknYlcDRhumtXLoc-29xsaGWqumtrSQtVM9UrxeM83iEcTIGpVHExx4kUCfAYHsw0q655rY_wnokaFhN_K0h084GG23Uazk_7-SB0zE0pN2swwLc-lD1U2wLWKd50H-xE2XVQgsu9JuE0ZDT81dkXKmpBGAEm_vXoPbyQ6K7MDBTGn_OntnjYFqWyxQvsRzpYizXElXcrmlwCIWl2Pw3X3z1Ee9sgIIn6c-PFEMUzu_uNnPlDvalJOp34nyh5wdZIpo9W2zRSg6pVPITKIEgPYpaDDKhzqMPn3d9wC-4PcEwBhyg38BUCsKviI1-o_niDesgD4hssoqG4JZua7u-FhxpPWRIaqrt4Jcq5Ez-Fsq6V19hJdaZG4dH1hMdF2lO5-hSxk8VwDTp_0WLvpop4vPpUIaTSNSbwwK2xTpuedwUIw2ABvb_MMJErrE1NUcyg-MaSZMKcIB0lVf6rUpaIBFfmitUjViEgxE66LuZ9relCEazbEx7NVeiH3LemTPrD89An95Q3O4SAivawMT7OawUCNfxtBj-Z1PcrelR-oBGVssWF04aZrvWwwYbnexVQYp1dJ8-p3ox2pbPYD34Pfyo1JKuZWHezbmxmSlVvQbZnd-6uPrkpmG2G2lNC5Pv7F_khHVfFcxhHm6fiGAXNLu0SE_6s3hcQzkm4pfz9vphYSiRGMieBhOa4-LBlrArHNTfCZnF9NOKtaIiz50MKEClklfNY6JvImqeWnei3NqUJZp4e1jYA38sUlTA8Zm_-QYOy_ZR8OY_wWnE4OeqGFJ4orbKD29rtL0I-k4v5IV9-PGMXVR7XTfh2Ra_Mg8lK_Eg69P827GVYruKRFY5lOXDrJjgLqPz0SBwGMZKBAlzcSYTBXT-eSK6mCXupla11Rgbl8fHrKW7aMQd4rSWc2eJUV5D2C11Rkv8NN85Jab4_kcWPVGFjU6SrEUROxVzZ_kU0tAcQOwI6sTZCsx3PWr6WAbGrHjVbw7T9BrqLRWQ1BM2T31dFoJcODTXY7_Eu3wQU7Ez2QU2Axub_dsqrxQWP6Qf-C_SpbLKN6LvUXXVD0xWu0FBadKFMAxTeTz1m_y4GSUGoSi7BMv4K-ajwyr9ZKzQB-u0Lorkr-G15SDq-U9quQ85kygID9tJ-GtrHU9ncwKsc-o5M6hC3NZMvjRPa7jkBMOs4JgvMrTtnwED_UCzsVThQx43yGDplSXZi-i8LY7FBw0OdfrMI8SWDrFuVGG_f1y8XKCeImS503wgzlU6Ui_5Viaf14AaoBn1D0YyrIVIuOZqs2mbvvNP2DOnsBrabFc3en8386qVvlxHk2hNQw7sKT1jFBydZ4D7EzXoOFBNQRbfs2-mZ8uXdpcXb4lu1z5-z6DAviSY3VCMbtqs7sXiAL5awaLrhNq9LkPsXaAauBxGhraSx7SRlkHGhp5JWJbr5R3UUq5tsZmcIp45jzSN4f8M-ieopNiylogcgYIfc4lQAtV3YDtmwc29JGzAZxlZWdLm1HVvEimYcjF6-LHIcm17yfeMul5i1TM1-_zbrxQG8SoAxbveNqKOk0X5TAvZtArxYOeb6nFYJckuD76ov2CCuE5TRbPKUtiZ5rJ6quCrs-N1PvTLIFan8kdQYxxS3yWRFRIZwM19t9A77qeckuTMGMimOjMevy1zxMSNVSCNNrxdG-JToRb4-p1mL9BXtBpqP_wQ5QaAhR7K8h6eicPClMSoOnKzglqNPh9-LXvi9qSzjqexOHUsp-yN6STsLOvUuRT1MUs_4B7JLfNzQTioRRms16URXtLkNGH-EPYJAKFy49zRx0ZxdPwzGJQLBwDqtjGgJ7YzS2mPdt3S7qpKP-VYej3VbLw4cxMwhrB8q1vekzQTw8sM5N4nTQOplAN4KtzTqcadppLY_RnD2d_42ur4IJnJN6UU9aaw-hMpjqz88oy4nU-wkdmyCNzanNagyxirpFTVm-cQdMTJRLvccbMjUVgPGp1px4R__fZqOztFwd8a3OBlrzVAF3exGjXNMr5BJQRBEDZAypW9xbgY7447uMzyO5w67F_4q_gHRrNAGxHlBdbGqJ8Rlb5WMnsjNEeoYuxL8-8P9ZDIv9SVgqBa8vJYgyIEHeNp-0aVC3jRbsJort5GCEArmKqNGg87okqxm5kIyZ0uukirYADUTkGWskvCjQTxzggYLhFjvl34TdGm4iGkcJyQxMyeeN9AvT0NgI4DKLa1H60PiyIv4dUc54eyiKYvuzOOTEUj4CcUHwYk1BOTrkn7WdZI4se5hxlWv22HbTyFWgaYWCvMQ_EJAGd6uXCHAd1oBkAOfIWXVLGSfKEzyA6sg0Xeb2ZtpLdHqOykU1jqdgm0XGgPhPi27sIm_mKW8WeDfLfdpQ41FDgGpdAqI6aMDM0ilfembKDhl3-kEzCnzW_Dq9PG1Gh2JILLZoYAOt8BY8nSFvZtW7rd5Gtxr4s0G3YKNv9K9WCOwWwNuGd43UXxlVbZQVevAbdcWmpMA5TxscLise0f5id9Wv_Bzzcl3ZNW6BXXCqAjjn8zjclS2fqc7SrYiC9vcWkk9oetlIi9AX8jyq5isjKuHDPDsKb0wBcKZ1-0WAWJdgcTbaqbqS2PbeCGF8wgHEIV10J9jzZ5ARJIlSzHvdM9SbBdKFv4SNLeTbMFRfpowa--xdLGACGH78X3Xio3GbsGdG3qaB7cz8S2XtdpLvmEU-Rdy8jR_YiHSnfTkCuzlYZlavfJ9Jv7Wrnhbcwl92KoAd4FeccEPRIFDvymkNoBEM7cnuaVV7jPQFirfoPvS2guhLLiwCVd1mTS1x0z0Lgc8eepWFSHMSY_1aht63PQJ87PUSczeAbie2UD4xiTWdEdgONWWE3ic=\"},{\"id\":\"rs_026b69999aa39263016b23e4f88eb087d2a1c561e1161f7416\",\"content\":\"gAAAAABrI-UFN3lPz1cfoopqqvs5nCLdiDKJtvOezfBBVDiPpklJF0P2FiEayFDC95noooVswN62fZ7Fvb43zLZ6f7sQmwRusYnKUi9GxD95HKTt6Cmg4J5M90uB2-l0kFiqAZLDBM037h6bAvm9aJ1EEAquuCb6jjnRCbj57pzJbyXVOQMFrV8-eEhxDCG_5ITiEvYHq83LfZ3TMXsCCAOcVMfn6nzMYer4LIp1Z6ACRlNCpOo6HL6UXgOkAHxiB33qP6yxHE5eorgNUpb_qhLYr0f6ZsOFXbPEPihkE3B-NxV2rsB5qajCNy7kdHbCJm5VpoQ5d6b97lb9ZtSjnjWkdweOiznnPo_sa8DUIaV6mP_K1WFw5MSqtEIgRdKGuHVUSvH9h5pSHlhhcxubHTemUlUGcJVcwFilPbBUEmBCRXeBqV6iy4XvQzi26ApWhgtP1VKwvhIhXp6ypICFHP3vk4FDq382_Ztn_IOK9vLvENa3WS73ILu0kwWTHOLfQp9nP-S0g8ds8Czt2kzLWzejL2S8-D0lvAza02pcJjItjsr_p5R1rrN-znGQ_6yI7RmvL-if-iqcFJbJbR_0Y0dArA0wxt8_U4778M4F_QqceKYqvBbWg7fBnPJ5e-zcdxOikRJCuhunT1NSGzl_Tn9f0uOB7djJ0XSk5tQMSLNjEZK8aC0wSMBJNFqnsckEvYnbW3dVjqClSxpkefjKC_e8CGdQjN2EBtI6ZMzRarSb7TcP2GSqqlsYNE3hTvkQdkSYnrZCQC5TEdd_7cVH7bRPT66gKSNsNHJJSRGeVrs6Bk2Rad88ozvNusCMn4dbInN-4WE8Woy2VIE7O5RDLi7IFxZN7lSzgBiHFC6z2d7-_8x2pYAaRVvxih4TPbnuLlmVhW-cyBKbhIFZv_eF1-m-bVj7CjW48rDLuW46SoO3W5Z8N75PnLrzjX80jj_ukEn3uqD1FmBt7ALAONAp2rXZP8LoUmkGNMA4s-m_53TOVHZI4CJ3OiPDaz6VHMOyR0ozwtWUiDgdepOpKQ6Cb-mPcdJQQmOoaHNgeEviaFoBBLve83V3HMHqX-f03hUjQgKyssM0bYksgFUYdw3tB1NIpuchwsvugf8eM4AVpX2UtBtZm5lm1dSOVrszwyYhqP-WRyVJ0aqIYKmWjutH1Im_zPdwZpci8SBZGx6GpcAVoTmDo9l1nCDhuyjC36U25WX8HXGjpjNqvq3u-3Q-_pnr1RCxtWqSGJDtIf19IumJi0ggLfeqZt7AVCTJyGwIur73QlBYRFaeOGPF0HnIxh7Tw_IBdB3MjXeZZyajhKbPBp-sQ9PYlxgZ_NI6MAv3iEmsATm-nqW7qPZvF6JvL464RqsBoHY4BYs35qb9puSFFzXxQ5yo-zTpwBzNHlJdzCkCelqFjF6n12GNyjgeDHKABzhVn1R4Z5TyY0rnHV5qnOgTo5PncMpAq4lxAvUzxed7qXOrAp1NXlrdqcu4ZGYkDcT-nR07uQNdcQmYPmnpwraQSSTb5g3BoY5cSGopoKpl9fazR_po1iMoKBFjZQYCnd1z5-YMIROXojyjSngw4QdxcFzM3WvhGktexMEHfkvs_vWGfEWDaWUhGZoZqYEjMvVssc8LFVSXDdQnhDzB5HNgDdasFmyEL-mOLIlIWTHJDKpxGUYktwlWEJpE3Wv5WwD7tDArDuw3X0oi8lU9ChXH3I-btZkgLEkObLs4YD2NdQjExKGL-wNtomi08PaPWny8jQENTNgkbL7JzePkx-UOXB14KH_G4LbnpODVJg4Gl9WWUiK2tcLw0aLQVovtisQ80lwu6ot3m6uyTRvz2-80N2vnmqB_5V_reJlZgt4HhxQjW4QGtWsOyJrd8r51Q8N5y_aQbPbSeGouQCCGpDdrHtLgU2VrSqRXyCCaoAffhZuciv9Hb-GVF8j8YSA9mdIWSsv5Npn3VLDMteqL-6i9OFruBZ6Qj9Rm71ujPP1MtKerBw-a81SudQaBrXVNPFfqd7tdunFTf0_znN0E2FLcoZzBpExvtGjwiy_bThxjCMMiBwKTUc5RV8hLkPT7rKDbVJqwIL0N5TaWe8Z4GFkoQf2unYIG5DqymbYYxaOv8A_SknmyX4dWaw4cgFVtHK6-z_BsLs_zUMaBaRM6IQ4D-R-lOTgiSNTuK4jIhrTe4G5jUowFykf6Z_9B19cqajRUogi_b_imGCPyhCUg_m0qQOhIwJJbmN2xuM2jqpPaD_KK3Ydo_Hvo3UtQfsyqYvqdIvUuxaCYpCvIRYDkbidn8TuHjQzz3aVeID4WHBEKt4wYQhRxxG-uAIdK3QvJkBVpuJz4XUyEPGIk51s00hVNjL_XSmJ70f5DjGTBAnARmLkEGiCasWKx-bbX_qNReNiHk4joE562g1LL-iXQw_8wlAkBp0YIVlWySfz633JVvBNY_tLjQz5Rx5ZIH4S07ukRcnR1enUEgvukFA4w37LPsbM3AhrUEGVGGrmd4KOc40dX_VG1djxyP-YV_uymocSW6tj6p2ya_sNHNcOxoH3eleyzRo3C4SNapGTzPrAOTkVl0BB8BJ_f7qTAQ7j3vp2EFxH4Bq2AZjOKUhRlalxEyqEY3L3M8wWCLBurJ4bLPPT6NdU2ASHtL_icZBOtelfFm2FrvU28G-436YUtuGz7JEiIXymEJ2eaRS7dxA4_O4CEdtN1sBdAjpuIeJUX-IEn3a0JMY3cmX5A3bfwitklLZvS0aEdaz9QhX7cxw0PO6TJKgMQiVyfH1kxZf-YqPcLKBlLCgl1PqyF2UbkWZtTy5H1yxxRdpsmg0G72MsprHEPr45eOiad76_6wUglexxgbIAy5DUpCeZydqq0FNEct8F4-0tEavTfG_DYcG3hf74bmADcGL_VQcWSPxHczr-Hchc1viPFYd3urGd4OkbewG6vge6XR0oYtFP7_5l_4q_jstfuJVvDBhuHFmbVI1dl-dOvGJpW6aThZ31sdOZ5ZGOi0iaYNjNfjt0FKdBYkqLE6xrinZe67sr0TU5JMIiuDJg7ab23uIu0EHJofkKdKdllWGbqP0pKWiCSTlgHdoJii6aTv0cM2qLJh-9VorHtfKlZ_Hhx9bdZ2DUxmXpTQpDFAjuI0nOETT0PNTXfX22qfk_SIKW6U8e3OLiI6OnBORMD-4USBSfm0T4ZEfLDG6YTHafT_XSqk4eF1qhoYEI8bhzAotPmLB-B6zOwijJR0LCCXb7m7BrueBz4hHtW7bmqC-eoNtaKk9f75rcnCYl5eGGgoQRa0BE0xBSE0EgXBrZjwDUaC1esbv4s3kt_IGCQGuzsE6F11mjGWzsKmkEfMf0wgDHBP7JpGS_e3hOYJqFkgTFCAjln71Es80rr081cjb0iscDcE4MHKMvl8bXq0G8sKjTd2FFcS5g0LzFoW4J9PUNosw5BBIL4e2wq2CrPPrVl0VV4tnnHvdm66eB8tz8Q2RMlqwJc_MhUCJLMCT4T_CLtaIOrh9ID4dwvLfhMP9PMy_izgPWkNEEDfJ1wf1RSqZnHNpuAsD2vzxfY4BiAxHwpw7l4uuUrR5R2y5PVFdO_k1kwkDm7ZyinCy9V2jTEIUtzfvhCARYo6MV001rb6pN1sWK-DkdbcxguVkKAJ7XK16NnIPXHWy2y5s4tDxXnuHpxUAVB_s-9R-HeT3x2Kmm9JELyetfo9GUdgcMF7MGvKmxI0qZJ86jj-v13baPsRUmm-z56bd6VBOpQH5RUX1AizDOXYPyaU7s-tsE9xlSMDg01ipgA-6fWsTdjfNvPw1S8rOz_7Vh9QsB7EWryAK771uUvyme6X8R87qj1vq7FEVHdWOQg7ptbuFObmUOaddavAKTWS72PXk0-a0asCJVFm59ZRWCv7BIKLT7NTzRMN-rOK610KP4FHt-paeHSYJLkMnTgVAO3cICMSfSQjH2TVazEgaY5u76yToH3y7cT-sTevHXjYm9L_FlSOrZGOb-vN_Azt-uT5Fkr_r8BM8xDRJOHvHPqj0s8cl_DaDjQOlhA7GKPcPnecdraXMQOXTG3WfyRFQBZKp8S1Y0plQDfh0lBQZp8HXNCeIwgGkSm2pUL4UdyZASGUHTxIh_C8p_1UYwtf7gZw19FsUmC30E-mrEP4rm2XO6XChLM0zxQa7Y6NB3z2yb2lF1o4jrX_d_T6gNN2tODVAVPG0G0eelfeKFhJIeOwlpQQTX0x-TYlaS9IhSnr9XL6IzaCMCjGINz09pq1BqoTnlYcXBFYnPcl7D_LNOSK_A84NklML8D3a2MPm1ZuqLMT1GjkF-t15XSknUndD_s1_XSbfU99XGqFZWxIVZz7RRbc8b4uIABKsIKPXLOF6HY5JqZIQuzyXQM85lAwpWrqHJEYeQCaFtH3fcmubIAKH3LE9rMSOMfUUbU6G-TibchGTxLt9_3gsYXZSzAJWa9QOFrh_azx17olqB1yi4fjumBOYXQ8ZzTC8ppFeg3EFw7mAFHopPd4qITj6U5RCMiGJ_-kPr-1XV1HHqtV3WeFtqKt501FENZ5I2ErqPlB6WvKAB5EPBxZA_9zSCyZ-Hg8oBAwuHXO4l6qgimhoFCjo2ssDUTjRiyrcp46CXOToQFx1-P3_jLH9ZcwP48LcwOhu-DA5o8ZTj5jSPO2LIkATYQzlUY63PY5IbpNCaMqvdBVV311aY2Cn6gL9bsP-0uP7BFmFUu4nIsmesNGEGodajNwtFFRmtRYB4iDKJBHzmh9ZMzpAwKMLW0Q2VHmFNJgWhI3X29haV9-lj9AqQIhS9cNdi0SRDceXYRrBGDGLrnIr-9aIeZYDN90zwbjnHU9XXKIk9Rvd-8lRxoymUTN_RQh60eX4MtzfKYd8_EmED7_t2LpZEvlju4sbU0HhW_K1Jfvl_LxuoPw5YZuwy-kwBRfyDbB_1YM8z1Dus22IKFUVRKzrttQuoC_NtBlHGWuFniXTRYj2uCwkYt8soW7MjuQhB99IcUcBQjP17dQR-tl21K5OzOgr5Ssu2ZqMZ04lxeX2Y5cqGrDoH0zdoGT0yrWNEdWUbx-sH3TEnoxDTjMwDu0DHnvMYk1nFg0g70116Qijj5vFlQEsjcx-0AXZhUrHhmT61gzmtycYh5I3cyK0nlXqUAr32W8_CFo_xiyLCA3mkU9LVg5yD_d5i2UtWpzF60ey0KVqAMI05K3xV0RVQ2HAaQ--XWyBKXLDZpQQBQZ0b-5-LmHD3NCfl6HxosshjOEFT0VtNA36i-d23AOatjXhxle8BVLPl1YquYPMiBwZmMCHuoTadCo8HOLr08Y3qynxzezJB7t2mxycJjaDFnnEjedMXJGC-9PrVApWXR7pTcuipQF-ozJV8fN7bcUzN10Sm8hPefRixZDRkGJ1ecXMrVo1w9us_oVkvSjhGucMMk5nGvU4CRNbb9gL6zA5rIQj2zkGrz0zHWBkWaqbqgbyaErTyHRPMVQxzH6vfulEknnZ5e0hPs7obl0nmfDm0lyLd1jwpqUPiqbN-8EkBV8Nuc3SX7SUI60JD0x7qEyQUZF2c7VaeCgTNfOfmTqpwV1TOiMpvxDA_LrrvmWwESzukvfCUUkAnJaIDsWz_Ej8EotLpRxw7-enCbP3Du3OLfwJGt2aubTSrqRcZwBVAPTkbBkTUssAqaAhzCuHK3Rgi82XU1qkVc_j7jHBqar2M0ca-7kTjxasz62vNraYILI1EXnQIASDIdp5U9ylYGvODBFu1EIqo8HA41VpqH8nm67tCRKDdT82fqRJQvAz_FuMPaobvwrNSuxDO_eOT5b9DPeI4K_uYFMK3_d1m9r88KvfhmlCn-x5j_X-VroIp3NZRESDtwr8czGdfOmVQclrxEFWkksAIfDuQdoBNjePMRZRJ8ffeyYTtScHyh2phib5DBW-kxMfVnwHzcag5Rpb54gMg6O9utp-stUxO9hMGSUdZUEY-PArRaz5-vFguYOTWYwV4G5I1kTd2cVkUaq44qKpaInW5Uj39MtAzdV8n0w_QcBp7qphEnE1EOmlazn8X4JoXAd7I1teCIndKiFh2-JXpyS5dTDsLeKQVPNe-Txl9JRQO4_5hmRruJiBn0WbHZ7-tHjTBsgXeQyke0nOOlBUmDTpHYod6iQlm6p7cha4qDLu_xStyBp2g5MkBr6fhQuhK9KHLmHemMUAv9ekhx8jd-7HMWFmgWlUjNBgRBpktG4XLnbNVgDVDTV8kQzYCRCvLMBFvRlF71eoOD08i7XKTcnGvE1cleLBtUvBckx4gKeE3NMdpKsscNS1HVle7PF2WvQzJYKy-i1z7ao2y36NOxGEx6iX_DKGnIDOOjA4ODbLF652GwtYK1iXKQEEVG50kOTbvGfFeE_OImrrSaLoX0qLGZgTrY2rB8sQnO-xhra3cbCfdd6jyVUG_Ia7bikyW9PP4FZ8nsLOHyRgE_yDL_bblK_FqI5y9T5NqRPe2NvifV-RTFIpOKMrsFMfQuUHgU2ZIvUkOPi0KeTyjgPdYmZXYVIHfPA_4suzi2fJlaOk3_3fxWq4nL1tcpgKPEsixwzY9QQaOceJ1UkvbvAUTSyC_E3dcBW56QyX2MLGP2J61UCTVGPkauQa-MilMUecJB9zIfy7X1346o4nAIANBvGY7McgfJNZGiot1GqFEhf7idqzAfWeLcA4iVmjS6-2U3TWMlezxrEaRZNxmDaK06w6RFSDJIB-D1mUz7O4JzP_o9joxw4spKrx_mTZbRgHRRHOmHlzy2J7oQXwvjzwEXnAfm5TYqvwofvG-GwhA1whdUD31jRD3XPgVBSaWXrbiF-z673dR6ibpnOY8fFke2Hogjlf9Y1T3OvSNX7NvAEJ0Kfbs6CdX42GWP_r3jvzuHzv8VTIrLYm2b1SiTGiUM4l8jbRuckTotIjnOBQb2jePhIuj7itmxyUwiP5qAoSKwVY1YCpQzc41TVL_BIizC_EPd8nhbrFVD27lyLIg2R7mqP156UuUfZwYjvxX2s_803wIoqzByfhX_mq3nGU_KhSVu-BfTR5BHB5ucM_FnEEYFfacE50NXO2AjAFPw2svXi7rCgnrjkGr-MXO3EiJOvPDwOFDzVQSHPFSbWseVVot_dpMRahtfPX91JQmC_I5nelPOew4v1IVoug_Q2u159YC2-VXwFGs6_DmDWaQPISXmKqC2iHsbRME_lHSVFIXZ4Vy77bgBn0Pn_cDutIymUjosXN549SHn0DeyOGZaMZcE7T5mmVWgVKoVC0AAsCB9u79fAY6jZs7IBQgMxtsSJdxl_Dx6VeNckaVY_fukoEB-bbwwD8TVxFuGllh5v-zAI3fnPsACipgRY4rPg8nYQF8JHXry6eZNgZsX4ORm0kN8mFECz6mtGD1-2506CwJryel5ntagi2Ie8HvYiihlYRptTcdtNt66evXEOFWpOJhXCkieVR9yVf_vRpdY8UCHj1Cb6HRgnL0jwbK7S_gwAEW4yJAZoJolHkyAGytCMvwo9k30bd9hsHrpVB2u9EoH9Ihu5u6B7-xRX5Q0XlF1FNId3y9uNlIOyIRunQxGxLhD4M_GSMYvy4-aUv2e8aUEPMORZZMOCx0b_buignUzR0kcIHzQQUkoF0BY2uC_C2XYzWTc-Al3frBefF_EZhD7El3pVRN1EHu5_vqb7IdIkRKQkTvy2D5esDridNyyQkofdjUVZqAI8xzxctY8iwJrx-5kSI3RFtseufeflRwGueThuc-_JnhqVlRNTs4CqcX42eaWvGHRUu3Z5Y__xm2yGwNlymvc5ZOlOdTGe1o0hNsOqIBsdxDOe4qzqGxvIDits266E_8_Lc6y1nPg6F9Ta4MkMdLBSWToeeCxK1ykeTz9xkoNP_zJzNNLLfH72YPQHY0S8iI2STBQlVFQEO5_tXtP4oSIqLgPtH8y-lWvQr7OuVWo-VjB_JKNmpBrdilExY-_MMHg6xKV94SHls-wmTGe-3KSDhuqpgbVHdPL2-kqbifRwtk4hKu-4HtX_S6B3z5ppWzcNjfX_x22Azv1axCHW0AqyVVJdNFZ6j_24GWeq2UKj15nYn1q03ohalpNzomolJY3PwRz00jFWQKkkZUKJhOdjpB_Y2HC0XqFZmiPXGvYwu4fdDGKxZ0Oyru31sCEKta8diTQSUMpzZVnTO8rCWWwIfUlB0O-JpS8N-2OFEA4Oe-EClGV83ezDNurb0jCyAwL249GGz9bc6e3tBL-LKBR3T5_oz8f_5EMOnYtP-0ui1F4CC3ah4RXMWhWfTPK02-MvA2j8cj9\"}]}"},"finish_reason":"stop","logprobs":null}],"usage":{"prompt_tokens":919,"completion_tokens":3792,"total_tokens":4711,"completion_tokens_details":{"reasoning_tokens":2998,"audio_tokens":0,"image_tokens":null,"accepted_prediction_tokens":0,"rejected_prediction_tokens":0},"prompt_tokens_details":null,"server_tool_use":null,"cost_rub":2.41851492,"cost":2.41851492,"plugins":null}}
```

### Метаданные и учёт

```json
{
  "status": 200,
  "error": null,
  "usageId": 138,
  "recordError": null,
  "model": "openai/gpt-6.1-terra",
  "providerId": "gen_2244835104085143553",
  "usage": {
    "prompt_tokens": 919,
    "completion_tokens": 3792,
    "total_tokens": 4711,
    "completion_tokens_details": {
      "reasoning_tokens": 2998,
      "audio_tokens": 0,
      "image_tokens": null,
      "accepted_prediction_tokens": 0,
      "rejected_prediction_tokens": 0
    },
    "prompt_tokens_details": null,
    "server_tool_use": null,
    "cost_rub": 2.41851492,
    "cost": 2.41851492,
    "plugins": null
  },
  "latencyMs": 115511
}
```

### Программная проверка относительно B

```json
{
  "basedOn": "experiment-b-1.request.json body",
  "modified": "facet block",
  "sha256": "aed00c2e66fb6ff58c0f1afa575ff59e16870a2abbf5c05c35d8e8c3efc71edc",
  "verified": true
}
```

## Эксперимент I

### Полный текст

```text
[Куплет]
На батарее рубашка — табак и жасмин
В кармане чек, на чеке размок телефон
Она говорила: «Набери, когда будешь один»
Я один. Телефон не просох. Ну и ладно
Содрал костяшку об лифт — не заметил когда
Кровь на кнопке восьмого. Соседка: «Беда»
Я вытер рукавом: «Это так, ерунда»
Она молча достала салфетку из сумки
Деньги в пакете из-под магазинной еды
На дне мандарины — пахнут праздником зря
Я бы мог и остаться, но вот, видишь ли
Она ждёт меня в баре. Сказала: «Вдвоём»
Выше... тише... лифт жуёт этажи
Я кивну отраженью: «Давай, не дрожи»
У неё на ладони блестит конденсат
Она шепчет: «Ты где?» — я сижу напротив
Её каблуки по плитке: тук-тук
Её платье на стуле, мой взгляд — в потолок
Она ищет зарядку, я ищу свои джинсы
Носок под кроватью торчит, как язык
Телефон оживает, на счёте прибавка
На экране — лицо, не узнавшее сон
Я давно не считаю, во сколько обошлось
Мне нажать эту кнопку ещё и ещё

[Куплет]
У входа охрана сверяет фамилии
Я в списках: в гостевых, в чёрных, в долговых
Улыбка заучена, будто пароль
Пропустит куда угодно, но не домой
В колонках басы, на стакане помада
В тарелке остатки чего-то с утра
Я снова мешаю таблетки и градус
И снова смеюсь, что аптечка — мини-бар
Она говорит: «Мне бы что-то наличными»
Я снял с себя майку. «На такси, придурок»
Потом гладит по шее: «Не дёргайся, милый»
Я смеюсь: «Это галстук. Меня не душили»
Выше... тише... лифт жуёт этажи
Я кивну отраженью: «Давай, не дрожи»
На последнем этаже так же пахнет едой
Только окна до пола и некому открыть
Мать пишет: «Ты ел?» Я отправил ей чек
Там вода и лимон. Ну, хоть что-то живое
Мне прислали за ночь ещё пару нулей
Я прибавил к будильнику сорок минут
Говорят: «Ты сгораешь». Я трогаю лоб
Он холодный. Держите, проверено лично
Снова кнопка наверх. Не работает? Что ж
Я иду по ступеням. Без звука. Отлично.
```

### Точное тело запроса

```json
{"model":"openai/gpt-6.1-terra","max_tokens":8192,"messages":[{"role":"system","content":"Напиши по-русски трек для исполнения. Держи тему и выбранные грани. Пусть характер героя вырастает из них и вкуса автора. Для героя можно придумать ситуацию, но не приписывай реальному автору вымышленную биографию.\n\nСлушай, как фраза ложится на голос. Строфу могут вести мелодия, цепочка созвучий, паузы или повтор. Сохраняй живую речь, её обрывы и разговорную грамматику. Подбирай слова по смыслу и звучанию, не вставляй случайное слово ради рифмы.\n\nДай мысли, сцене или ощущению развиться, если хочется остаться в них. Можно перескочить по звуку или ассоциации. Иногда простой реплики или детали хватает, чтобы почувствовать то, что осталось за кадром. Панч, дерзость, пошлость и абсурд уместны, когда их просит трек. Простая строка ценна и сама по себе.\n\nЕсли в форме есть хук, сделай его запоминающимся на слух. Его может держать интонация, повтор, образ или поворот смысла.\n\nЯкоря. Найди в склейке конкретные находки, за которые хочется зацепиться. Услышь, как работает каждая из них — где ломается ритм, сцепляются звуки, меняется смысл или одна деталь раскрывает сцену. Перенеси этот эффект в свою фразу и развей, если он ведёт дальше. Если без исходных слов находка теряет силу, возьми её общий принцип или выбери другую.\n\nСоздай своё содержание. Не копируй и не переводи чужие строки, не калькируй их с заменой нескольких слов. Даже когда берёшь ритм, фонетику или способ построения фрагмента, оставь в источнике его мысль, ситуацию, цепочку образов и узнаваемые формулировки.\n\nСледуй форме из запроса. Ответь только текстом трека с метками частей в квадратных скобках."},{"role":"user","content":"Тема трека: Мелодичный dark trap. Герой живёт на износ, потерял чувствительность к боли и последствиям, но продолжает двигаться наверх. Грязная романтика, ночная жизнь, деньги, вещества, бытовые детали и саморазрушение. Холодная бравада вперемешку с абсурдным юмором и пошлостью. Свободные смысловые переходы, неожиданные сравнения, фонетические рифмы. Много пропевок и воздуха между строками, местами ускоренная подача. BPM 90–110.\n\nНастроение: бравада, уверенность, демонстративность; холод, отстранённость, эмоциональная сдержанность\nПодача: флоу — речевой ритм, внутренние созвучия, движение фразы; напев — мелодические фразы, протяжные гласные, фонетика, воздух\nЭнергия исполнения: тихая, сдержанная подача; ровная энергия\nЭти ориентиры можно сочетать и чередовать по ходу трека. Не обязательно совмещать их в каждой строке.\n\nФорма трека по порядку, число строк в каждой части:\n[Куплет] — 24\n[Куплет] — 24\n\nСклейка с примерами. Её объём и состав частей не определяют форму трека.\n[Куплет]\nПодустал — нам насрать, Тони Старк как стандарт\nПара стран, автострад: Краснодар, Татарстан\nМосквабад. Паспорта, гам эстрад — нарасхват\nХоть по МКАДу на старт, хоть на Мадагаскар\n\nГляньте-ка, вон та самая, новенькая, любуйтесь\nПогоди, дитя, после школы пока побудь здесь\nПастор поцеловал? Лазил под сарафан?\nНе сопротивляйся, дитя, все дела во славу творца!\n\n[Куплет]\nСнова ... заспано, снова подъём засветло\nСнова броник, снова дорога, мешок за спину\nВсё наскоро, в поле насрано, дождь, пасмурно\nМост в Асгард — после, пусть просто везёт с транспортом\n\nСтрогача! Как вышел, и каждое лето квасит\nСожалеем, но у нас всё так же нет вакансий\nКак ты был неблагодарный, так жизнь сломал мне\nНа могильном камне пусть выбьют как-нибудь пошикарней"}]}
```

### Полный сырой ответ Polza

```json
{"id":"gen_2244835111911976961","object":"chat.completion","created":1797514520,"model":"openai/gpt-6.1-terra","choices":[{"index":0,"message":{"role":"assistant","content":"[Куплет]\nНа батарее рубашка — табак и жасмин\nВ кармане чек, на чеке размок телефон\nОна говорила: «Набери, когда будешь один»\nЯ один. Телефон не просох. Ну и ладно\nСодрал костяшку об лифт — не заметил когда\nКровь на кнопке восьмого. Соседка: «Беда»\nЯ вытер рукавом: «Это так, ерунда»\nОна молча достала салфетку из сумки\nДеньги в пакете из-под магазинной еды\nНа дне мандарины — пахнут праздником зря\nЯ бы мог и остаться, но вот, видишь ли\nОна ждёт меня в баре. Сказала: «Вдвоём»\nВыше... тише... лифт жуёт этажи\nЯ кивну отраженью: «Давай, не дрожи»\nУ неё на ладони блестит конденсат\nОна шепчет: «Ты где?» — я сижу напротив\nЕё каблуки по плитке: тук-тук\nЕё платье на стуле, мой взгляд — в потолок\nОна ищет зарядку, я ищу свои джинсы\nНосок под кроватью торчит, как язык\nТелефон оживает, на счёте прибавка\nНа экране — лицо, не узнавшее сон\nЯ давно не считаю, во сколько обошлось\nМне нажать эту кнопку ещё и ещё\n\n[Куплет]\nУ входа охрана сверяет фамилии\nЯ в списках: в гостевых, в чёрных, в долговых\nУлыбка заучена, будто пароль\nПропустит куда угодно, но не домой\nВ колонках басы, на стакане помада\nВ тарелке остатки чего-то с утра\nЯ снова мешаю таблетки и градус\nИ снова смеюсь, что аптечка — мини-бар\nОна говорит: «Мне бы что-то наличными»\nЯ снял с себя майку. «На такси, придурок»\nПотом гладит по шее: «Не дёргайся, милый»\nЯ смеюсь: «Это галстук. Меня не душили»\nВыше... тише... лифт жуёт этажи\nЯ кивну отраженью: «Давай, не дрожи»\nНа последнем этаже так же пахнет едой\nТолько окна до пола и некому открыть\nМать пишет: «Ты ел?» Я отправил ей чек\nТам вода и лимон. Ну, хоть что-то живое\nМне прислали за ночь ещё пару нулей\nЯ прибавил к будильнику сорок минут\nГоворят: «Ты сгораешь». Я трогаю лоб\nОн холодный. Держите, проверено лично\nСнова кнопка наверх. Не работает? Что ж\nЯ иду по ступеням. Без звука. Отлично.","reasoning":"__ENCRYPTED_REASONING__v1:{\"format\":\"openai-responses-v1\",\"items\":[{\"id\":\"rs_0fdaedfaae22c1ec016b23e4a179e487d2a9c1bf5c94a33c33\",\"content\":\"gAAAAABrI-Sy4eZ__TOMEomjV3ygSlOdmd0KVn_dNdaw5JNypu3ECWz1uJB8YxgHc8ALBq0TqFKOa5y1ftn5vGl1-HCWQrvotLOtVvUIWfgQpeWb2fXyHYZwguv1iJAlNx4_AtXEheGQHTp1juCd9c9Rb5jNl7HWBXmLtx7z5Xq9Qw5A5SLdKDUrJwWCizHEniiJdSPOWBqelAZXJM-W74yxNDLJZ3qRzVEL6zRs-WFw-73-Xgwq_RinP2qPP9kIF83-CelT0IC4sH9GUrFqD6678SMYqWsBlLlQtjxoVPwldJxfnN3wAxkgtZcDuEYaWE1yklO99AqiehByqWNAjkvm_BnFLFqHivlPRp96kQkAk1jmbqaycpbnBlbwnM68pPT4LKt3FqXF8dJOFfCf5M2md8ImgK7o7bWRWsd76anQk1FcFpAhpJyEvLAL4Tw_a5KW54hTSIE3k8lxMIb81rqq2jux45IpRDXGY_NkUi92wqmj8erBz1AF3_Yu-J02dXKwe3llNwMFqGvVz8RCH-EtpYuIj_EIGIHrVkI_qkwemBHJs8n1h4hxw1ins2VxEW1TI3fXK_UEUur-aSf0R5ptjOkh_-6v_8mrE02-wMPa2abNNp6atxEIUJqlOUIy1bU7qYIajV6Pjns_Vwb1aMG1Cdu_UZDPaM7dU9DNlMQbQ93uzabPP5eA0wePWViiPS7tQleYbQ6tnF1DbPyP3bzu1riG2vtol1TTp4cNI3NTBeGRfFKE60tKuMLd590a4917JPQJEvDktY2Wm__78TmU2xnsXhTz4RRnxdYnQEFAO3m7yxQ4tWk9mTPLckXVGfdScNlSGxXRBIgguQ1KBbtSCD-I8XC5ddY3ijVjHDazfkXh2Z9bIHeWEQnWjphfTc1aH0mAq4wBV0A2Rl9ANE8DxHBf_XInIYtxz6eXk16mNNCoBRuvH-a4LYGWH38iMo4aNcRlZbZhLPFZvN47ZtpWOo8ae-nR7W23AnSj1QRS8YH3Z_ocn3H6wqzQpdXDa1-yk7IEDe-KyHgkqVizDB4G8sj-bf9LXzHDjsH6WRPWq6kzSJK1cX-JEvJtHEPcU6UoGqm2LN95KQStxDi5f4o0XbXHYulttpiftwPEZLvnVEcHJa0XdOq4f0xJVM1JmdXsgezUHR4y4Pi98IUIz8szOyn09cxvjE2vI02cHx9ehvq3TMRWS3xKsfG3D0Jg_Bkv-76fWD1j_yKbjmf9_MZXswyspHcMGfE5t0Jl_NK1XGDeOvn2mp7S1vqGDFdH7_oG2JmcClCR8NemLg5mOfp6sVJVr5FTODDbyEBxZMga1k1C00ckuyH77d9BHqcqytCSqaczwlUVI45OMCbvPC_4lB7EOuWYMXmv0NhlaMGMvckD9gv38nEvxsjTdXTyuV8z4wTlR-oKW3czSOnf8LqjUXsO37IIsr75vW25PU9Uopq-s1_7pVMRat6g6B6Mg8zliQ2LC6pqHokt5z-bZPU2HHp2xwLP_PJ0bRVtAuTX-PemzIr-zkcE6F4RsIHpxFtuIjVJqaQmg7yCNQUyMMtVaghRwCLf5NVOWeOjJY2vNuawv_UFdyLBuhXek7wSA4UXLYorp8SUnDjzNI3dpNTSb61bwbdEI60EyRmWHz-_6xGDR_NjmDr9dVRZh46JxjUWBp5GmHcOwwSYS0e2yOoHwCG8vYrFHzTVo_KSASAtB20WfrM2XkMMjwgBPMXl6IPaoEGUhdaZr0uGLs-tFoPz6oRVeSm0D1TO-y2AigbOBV9sWy9e1S7dk6guB-CsTG2_lZ8t2FWyOYna7OoHyHxh6KrqVb6UQ9TwHsVOmvxG4wEGCIlNpXOfR8_heSNeUWHw98WXHBuzg6ucNMTtoadE7Jc5VAlkC5vOPsje0dWZluWA1hPNfg9mc0UUSDlvDLjqBaZibzcOGiN9anE3RiRqFf16_Ko1bTQqtcLYPZ4LTVLZXxZZIOEgb4_S3o23TXpV53BJjDlKLHyEk-mB1Wz0GP5FIyT0o1-LNBxgMlcXP-xekuzygEI3-Gl3QJutduX75dLMUr3EiY6bx7_jId9RZXYBV5y3MY7oPfPBZjHW1vIUpAbwlEr06IynG09vWtRALb-DZtySYjbtwsbv_DmAWQO6B4jOcvcVABQs0o5jQkryHiKxYwkeYEUkuXD-9Lpii9SXUuYrUaXicZdn56rmDqYkEN8C5EScrZuEPhjobco1sw3nc-oV1gC77Rqp-qP0pEE5ymy6hhXT4sBJ9uMaAXdgbkZEWrPle65zlykgcebCb1G5tTGFnQizr1YlBnUKZeII6_baigsArL3pz72y6xEfYIOUSoI36wW8U23ssx8VSm-JTWdhcXZB45UkK8rgzOEiSh_84sttKhUrUrrLFBJ1CyZyaYz2yYwdg3nrhZimZYjGY5MzaKRMZu2LEuKs2LqpJkzo8sQA017RqKINpCMhb7etZpDS5TdzQPJb9AeBqvV6kbwwvCNHq-L6PY7aJEUXctiO9Dbr_QtkfMIWojn4XklRiJQuoBrfp9iclPnjgQlpn8kTbix0XhlNaO-DYgeOlCYOua8RR9VWzJHVtiehjlsoyrMQ-XOwp1iNGoHXnzIF94v76lih3SgEmix5j9gdgIW6GLRMaGKOM5D17uFjLJKFgvvIL7yvsseSU0UJBC97QCW6-0DtryyeXgqc7Lnb42EzDZ_KMnJFDioVGbneseSClCr9-jvxzfF1Sy0Kx38HCeNFW3OhyqeOd5rIfjt4-Y6FZ6k40uxZgDzJa7YlfgJco46qOfWmO4dLY5o8iD5dAPvtHVZVLOn8tIL6UZ1dh45ZFbnt4NYf6G6TDRM48l3xDd7rw9xbyei1MgJOadKsqXFZ-4hMMfu7NZYpUTmO1Hu4AXAD3H-yZLtSt0IvVrTW69xEO26GPet0icseLIMsBry8gPpoPctVkXY4jzdDP2w3HvLkMsZ9kYBNxsb6Zkk-p6tJ-8ID0eYADtsj1fO5QOgbgGEeCXZCi5SjHq74ob6C9KvV23Esl6rNKJTew_UMu2XT4-1Wh_naz2AamF9e9mt3Wr7oWEQE56Z0lOqHAi_5Wpo_UQMQFAFDonaC9C1X4JAk7AepDWEvqnnIWRnQXni2V3XIhrGPgiP2ZuHM-azsOlCr_6DYWX4EVQ4Nlh_iy75BYjJEYQI05DY_-Amuw2-TtqRzLUq8R5Zfl6RInPf0LkTaKIXv59FTTMJisoyjXeQI0IsB9Cj0UOAUJ5NF5IbqAOeT52v6eW70lp6MihxWOqWJarx7XD-F36_64z0tX8WZFpoR-8Ttpi3KVszrFAHx-0XatugqgHc-ylj9GSaN2v2PqLMPEe2SW8uTx8SBrfjc2cS6a_vBdeuAOXUYB8g9zrJFLWph0G7Sib6Ic0kOGUhdi4byMYddDv3FOW4yzfr4Vwh4GBqVf_RF5Xw6I6NQCzwMlWTKsxSwsCxsg6I9IALr2A1tTq17pOdB1xSF3Y9WDEwfo2sewFjQ-sRjUDyAJvsyaad1F0lUCfWJJ9ciX-q1ONG6PFye_iBAHK9Ebpr8hxG4JZ0QxL0nFoeGxXm7pJ8nz4NPJthzxaGdkxenVyZ3mRVaCoSf98aTLvXf3slbAEkjFQYoGxtZIyHFeiHlPg7Mh0rRjmDjBZEKEq4p94eBX1-BbweGc75tqvpADduSjZT7MXGFb1JU5wqgIdHWzAVpUPXa_uRcCBZ4-BaqnkpoO0TAVovJw72VpCHX2KjEjRT63zRVKpJa11ZJnz-QkFVR16j27cAb81cmSNm7TKlzPeuT5oLnTpe4WA6qcYXJJlfHEsENfU8PDjXadJNaVbAdaKRCqk2ukNJd1n9suhwcemyjRhOD_kqcsULv3L4ozOpFBw0XcU6Pij3M8dGwRFn1d-9aQgv2BuByZqxTzhjMSPVNCoz5-vWiffPrgctwQCCMAfWjGPMPUtsRvSsJKp89lq4dEqPglcbOcTcxg5lWanzB_egSMUj755olEonLCSXdw0V3DSA3cqdl1gKkoyL8nO6lRlfmipxuJ1HQfy1OjsClWMqUjRhnVENq4-ztkj0xYp8pKmZMxFk7UviOAhZxuSapiCzXWOPv0osn_e9yE5TJEwzE6obNGrqxAoOPD-OlQGyPCUJGz69MriZiM8azLZ2vC2JTvsylttoTA81ZE5khXRAIBjOPpOHtZO4g6DxqgxDIQWXi_Ywv_wmmWbpGAfoqrz55hXk6A4vYQcdiahdpKfT3lyGasSj96Mv7sOu4P8uHwH9MzoXJMb9jUylCutQoOl1v2YAbou10xEM6hUicbH3hyUxAYkh53RrWgDV8C58m8hoqTevSIoCbLsxINzHbmn3Yh0Hs1VQFKp6oeJAmNf0UnvrjU4tcr209LUZv-yjGu4gLuSvgs5_BDYv0xcJnt0xCH1WaT37gVLKokF3OmnDRUm7fJPC1R6qKsr-YKnnJ4qSTkVRY2slAOXrYFZl-yYN9NpxHvavYP5RBkOLL9vc1ecPwUOB0lS-Qf31oqEQYPoJflymD32S_5Kdn8H5AahFFVaBmIYmlQistsVUxfAMMvwTlnpVGAjalFfRzsw699YG7wOYSenCGD32zjUloMHTW5mPX1BpvyqCdx9M4e_QQ_xmwdEuN3f9d-Vfbx77ht-ql_tEoqUpCfmQz4fIaCqqLpSkgbfyX5xZPrYVc3m-hIULN1PuZENFr2FzmiFzp6cTpEjOI3sU5aZr2SBP1xnF5sXcfWqtFWeMcA_8KnzewxSW-7xL3VYK6Z6WpucBeufQ5F3HrRf71OFLm_xuohnB6B_ylVAemjae8Ew9jptybBfmWrxKlZ4sh6o2H66qAqY0033Bb42kiKsry-2xr1IxTQ6GHUrPJ6j6au9Of5oOho0pjnAD60DHD5LkAI3Vgo7cfDSQJbTCPOsRX9qop2_gSYqpD5VD_7y2LkFFBqRlqM85t9dh2f1qG7EGhNuNsB2gUGP64lp2YcRae5PL0oSQTCntTvv636taTFjbiV4OBGFmvw4lgL6orCbfDt2kph_cT8MUhSXdICjGea6_DGX3PqSQakObY-w2KxzdbqQjKWLOVrixQwpqGFw4b8INfTuX_bIU20IvSXz40jS54Gldh327uX_5rHHJnu1kja_I1oUq0dpIT5kTGoWyQNrwc0ALZroKX9lZSFlmLI2MD4KQfSI9n9WknhOhKavdnPMzVvE4ca7EiUUDpknI31H5kAIhmiUvkSMEQzxkp0ixbe7aBFf3vYplfi_ojKAy5tlYSHyOv3S5GNE2Gh9wY_4XCV8bk0Jh_7qbmuJ3CH4h6-U9gFv78R8lFu65wEa_dkJAGN1wl2qzSitKknA1AFloNE8P8w9rtSC8Fmi8Po0LP9hVNlfCi0OPm4Ekh4TmfxOojds-4_YUTz4J5HK0kXy4nMZ0nWKE8ZGUGZ9LcAIRqn9UX9lO40uIBAy-OpIyGLRq0n1aVDwxVD8zUXLe4h_mf6ONR-sJF3JqZzh32cTgLm-AIfPvc_JYCI4FLY8L1i1oyogxPzMMHmuTIU9zpyLd-ozHls4ZlGNKTaKJf-PLCFVlBAOJWJWR4IqGw-x-ejjxn4rQzy69UJ_yQNt6jddEIgKoej1n8denUX1TAhehT7dq8ag3kHuQd3i4vMaW9vhZhxteipQYimmm53J3iGJw3sFaq0C6kyvjXaebuCBRKy0Lp2e1Z6m3_oiBF1QsGMgvJpTr7EKCVHiWv7m4kIz-j0A69d3ZEP7H_GN5Yju2kgMIZCdlB7Gyi5tezUxSqxXAsxJDUMXNqER7wX5YRiORczcrj--6y4Xx_XFJOKyEeDKQETwdIA7RoONWcT211UeJAhaL7rluIsaPbJ7ITf3maSccaV4hjWqfOekcFKunKH0gBT7_H5zyUwqiPFZP53uTKiMhxz9k0wu_k4PPtRD0GSg70YDb5mtTSkUZGKSXmVceuRb0wYECbSLBKWDhgGR8DHP5vX7FmgsopX_Kmpm89p8qCOUMCBW_merrj229mHouv5TNZACe3cZJmTWexEDzSDrbIo231VX0Xnego0agX-QPxY-lBJxVx_-Id1X_Si8OjtnCyASnUaKAHIMEfhlCpR-1ZTyFzjpCZzoWA5x7EcmzRTibhXv3iAfore6m2NauDkGKysRTUvOGJU8A61Cwfhb7lxDfGBPSMN9zlOcKGpWQfA__c-Y3JfuxWMGH7BBfx1rB4LdHhfrTIYQ5wuTYwlun351szYTwatASa1iYhWTzaLFWRF92k0qofpnWJS3RR5vJDm9zGOj1bBSlDcc2P0maHCH_Aa8WKBsTrjuKc3GPVgF689-9TOTC4coHz2XfEEulZf-LAMMGoMVrRdQJCQvTWlQR4SRfQsVN0ePHkhT5MI0tZrrwpzB5ie_JMTKdfZNvlKV0mveddvhTwT9-oFHQ3cMD-2lgScGJ10FIp7McbpxETmQoFax0lRbP89_gBtb9wtbaxrwPNRtN2mMhMo4zd6LYG_hRGBkXUeNAeaWfwmX7qkKZ5AbMdzJ8NNA4GfPzR66vVeEYkW3a2BLTJKKWw6ZDgtxASR5qVNBoG2KWwgSkQEfcA1SBrZ3hW7goI5pJyuB1Exe6aZXCZ_TPF-8xXKl66I0ztqq55cDzxZUWAfnfgoiIvD4t182cUwt0TmomM80ODFkc-OlqVCu3NFd91RksbWM34ccY92-ZaEPNmX2gHrexQicZAFcGC67S6GxmK2T5rQttsc13eiqJiVp-FR6JpRxGyNHxOJvUn37UCwp02C0LPkTqcZjU5GXzLTuOxGihDJXBGPhWnfz4uxUJZa5LyxyIUUOKBCxWv1CQcaorPkIJk0uXXP3YdZZmHhOlPjPUhEjiW7EpcP02d8vL8xgl7jWrK_rzd8H-xvRmr6RzlGte0WEcWhPOLbJVrqEG5geUlH_Y5RPdPtTqstE1hM40e2sPJ8DLea4uXvLf8a1MePquNUjjwyYDZiyUnqiDby2paf-SEknJtTtGYnCGsHNHs_4G3epUMOI_VL-sspf9nViEtBIAjGPCuy-fCwuXCib_PBRBJvYi64twYPqBNMMbmQkKVAJwysOMAlaH6yu4ZcSS5nYe70_tIqx02t4nDElrh9iLJPIgjPijHbVH9b0FhySb4KhjepyRseOx0vHkQ7UcDu9BbXYdmF0k9RULGZ0sev4g0WEQq1V4_tsDYmNRHQAt6XPXv25-FnTpNPTmz5rAopJ5wjBXr-EFkxtedXfa9ygUfxqblNkXY6PMy0iQ0Qug5n34mscPPuRrE5f073_96h-kG3Y2G4vLaOOunLjHdYvTLfHUwEi-TG8rCEg2V_WlWp5yJXQ6sMvU9xyJ_dEMADdfrKwX7ugRRk6UMAmzFi1Phy5JIPI-3jCM9d4dx1a4RB2KuDLdR6gFyD1RdLTA4vCMUTrYYQwYiQ4CTraUiBLMTV3BiEGQTytrNyLfT2cJY4LNvBABBGBe7TokXGH8lHVfq8Ot7TAqg2ZHEa7TJVyDJIb7CLHnG6Z6Wvlh38WzWfB7Ps65zZKM1QkB9hprrW4i8sYhYQhcr-aKmcAVhwABO1dnzjPF4FRCV3NuzxGsCYqRUAb0hbGgSsOwSl04n5YjPn0A2j-s-ktL2P2VhjZDvTUqziWbZkDuX4P91hx4GTVbEDNBLFfj3DN-frERRhnOXfe8zBJZULwkIbTz2gyl-L7WNmu02TPXWYk-08lGGGzjxWUzMmD4asLdb-YB69ihhDS5LBen3b0x_YeGRsbaugtVq_Nb2Dc0M3X1O6t_2ub-1nSoYIwVWgq-K9OdwqxyU4e9Ix9wDGlLdNXpz5ZhkBLM5cT__uKwec5hSrJX4WCEgZn4ZzH_yNdSbviuHUS_0m_eRpP1m78bU5sMEkQJQpztdnOtm50soFDtW3bY8V0uqkOEFHlgyq8eyf4CDi6krSXyr-DSz5NH_IB4x175IkVMNT95fIGtRuzDTgfcFhEitPno6ST3j7FAOY53bY8Ukk1OC2TrMYzgGlwqw6MXDaV5CLjHTt-vov42IYO3tl-II4dYSbfXgkbuwoI3vlzeWDIqyi1nk5e8io4j1P3dj-CBmPqMVwdepZLB8OgK79eSbcSSU8B51uX7RgxaWPpuu6mP7GLfk5S40eNAwUX7YkDv-rgM0pCCbABTyf7UUYL-qSgvIGfHciqLs2lTKI3qUBxjoU0nLwGYrvD1Hhdh5UXQolfmTzDInoZbi22ZIjBu8UARdr2Pfl8-1yKCRBgeN5Dm-pPtrN-MnQm_aya0uTEL0Ni7Rtu2Vw9OEfisLhNqH0jEEfT9K32k7z_12TIrC54oG-nTUUUMRoEVPA91NE0PWaRbRIYmpNNNRdPOHS0DcQhUfHVDDBWFiStiNwidM7ksokDxHnOkCrqeo4hd4LRhKHeNoUaqG1o4qA5fQnw8HyEuB2g-HUTUFz5uqZOcDnDVeQwdeJwr7Ke2kUW3EHbcEFjS8y0zrZq_lm715sTeVeq7VyatVOEgXhW0-5T-VOT_LtEhMsCeN7tuHK6GJRP8asuADGqAl3G0FQBfJOnWMJvhDPr4Ea4FkqPnaxHkuY-VPmOtnzX4LveWz89he2TVZ-8HlyFqkOdjG03ndg3dBZC0FozXOFIAXIY947-a3Yf0ZzxDH8rZkzbpiXkYPZ9L8Knc5RKFBf8K5Wq-A6IVCfxX7SwGzRfAUmNRffXtUVZAYMgvbEJGuZ-5TjhsYT0a7Y1IhLfI7V4FAl3lJUG7hipfFY20Wy4Aagl5JnB3RfgJAWORRXkTwALnGQ8pfipy6CB1Rn0DyAsoCExU5M1Fz7zdA1bLqyp-Kt9iKTc9tUstdArW5gkY1T3lFBHkhtWyNi8Fl4u41E_c8rmZRpeesdnVXVJZZNBn0NkRxtVHWX31JVJnVJeS79mdGja2T2cYOX6u7vSH7Ei-AR2lDUGKfjT9WnZlFKyF_QTGCl8Sp32p4mSSvOJLzCgEZ1OUexzPYb0NN_yJ_ZKu5FL9YBrEKPfnL4Hy4jNoG1OG5ra9Wio3boDPf6f4KAL_-2m5sciliCUlRSgMWZsKrxXIj2QZ07j7UKo6sb7Jm2ydkvTdqfF2J05dW_lIDkhm1s8hbvAC_tkYTKj39OknsrjwoEEX5ylOJOuCou6_i0Le5lqaizJ28OseRMP4blVfLIV104C9FBufjkqNIU4iCkj9JfEI5xE18bvoLWZQNIcmsISUUx4cVChO3bSrugNwYNjFQQiNbJ3SWTaf8I6F51haEAyoCMidMHr9gt7Rxie3_QfmdE5NsOB0paoICX41PA28lVTMv5yTYozLcy59_rp76m04P76BXAgeboVQXljyIfrgyPTfr5ttIn0xN8BkEK8nEYUHi9PYYkTXzhCs7r3vc3kx6FmtPe8PjfkL_Kj7hVS24-zdAsmcO4l1ScZpnC5-aoOita91_4IB2_DTHXxnsZJeh10x8zVjEf6UYC1SgMPyvOkU4xY7neltNDq03AgILMN3F8Udk1sepW_p3TYoJJmEYXGMdQx65E4sZPTY=\"},{\"id\":\"rs_0fdaedfaae22c1ec016b23e4b2a3b487d2b7409f98c866fd3c\",\"content\":\"gAAAAABrI-TFXW1NEJ0POI6q_pJPwHekQ5vPBfpbxH-_IgML8-D60T_HRKEIxiYT-vizFdR2eM5V-fhTwokhvgHxvLD6FDE2vvILNWWs7xe65y6JqmtQ4xsKxmSdZHbmpFof5hoxO2y1jQwNsSXdJ1N0dZ37zKahVtmJzAsyMTbepYOf0h7lf75f9gpUCio-SOs63bwjQ2psYAYBSafKP79-JjyW7Cy00omPunDcEjZ2337UqqW1E6Cmo62pSRcRPXL1GZVTqDmOQbnYGByoaDEMhLJE04aMYdIylQFGJkc4ZpqIl-eSNaDZWKU68ErXjFHWtb-WJ7Dy6iQOzkqvzGchDcJgiT87vCo-9cu3fsrplSQEe4-9pwwMOklMJWICyNpoWtdL1zfPshU_FC1rJQFhNiSR-d88xIYNNvEfYqMvcfzTsF0Z_eLJ_OMEsYoJ5mEQeyrDGfDmkVHPIe9GfMHISycn6b71fkhIuzN5VtazIHcv4gnmEUPvaNoIIFHlrBEtOvqw20-yijzLz8lurY9ZqcgZek74X8F3zbiPhnEEbtcDRY-V_MIpOzPL5MVsi5Gn3s4ZMCmKGARC1qZjbOZOHNmPIRAz_4mZCpx0OnD3O2j69mw7rBaoBrIdxlmaPWdRlayBifpI02szoVl_IxwbcznS-gcslTzeNl_rSV2W_3p2zY5eb1NIIANFJNglt2t8Rk-xbpG5zY0ffaFNghgT4b_lmMFVYgGo_pwM4d_Z7edWnOM59VIq1JvHqp1K6YOeV21BQtFhRLz0uyFDfd6FSi3j9y9C6F2ikU9BlcsrsINpQw4yfcvU8BO-GJKICvIr1PVCz0y6UGh9PrxV068BiEGECfQvG5gb9O_Osk8Iw5kZ6qlJMk7PprUGXQsCn8tkJEI1O1c76yzufjGXzJINciIchKeaQJC5IRqgXq_QyEDMvsW9Hc_1Ofmqm6rMD19hkNJtNiQs3Js1yL5At59QmHU6bwcWMHkyAkFHQXrgXmiaIcNDVYkWuXS6WBDuJArJJhKuTxSwZ6myWn5aep1GJmolQJACCeAENilV4FELGkxttwtgEz12Qvjj3gCOed7KKVoZnjrjhL9yNoI1vSGJP_61Vkm5AFY_POpnKfwsYvAnEcbpA74IaOYPAefPRO08VwFM94w1niKWOX7I1azBYM8aSkTf5-e6hjtKCofLJ4LTNVeu4qNkkUOGcYk3kixYE9Wso3gBsz4LSrRTSp84krSoQa7jNlMKYRFYbkF5AXUkbiCfIuQtswtSQSMDIKZosPC4OgLzcyQ36kfhmvxKI16rXSEYpV6R9z2eJ-J1S3FWx9K5kpLt_zmFY-UuGR_IOAoc_51Ki7KFA2O-uDF-qL_GPpTgDrfxH4wfRtVb3It48FCN89pEuawa4xlCn7cdYlMwNOVqG4EXwxWTGWdKV7D4Xz-PuyDq1Qyx3z235KGKXyRhPXe8K82foJG5cnE387FU8iuvvK3pc6W7BCEL_JFQ5jIYs5weH-Uu7UAJ54_R6muXOI7cnEE18KhXnDgmN7_z-0vXppP-Vq2iPEAyTObUqqYyPFHBFZ6nsdcWliWk3ssGYLzkJU2PQaaw84w37fUIzNDfpVA6XnvAdU9YRvZT269q1fYEHNRC_-lWg5wUzxN55_-0-axAvyJlrrgivaX3l9OFimqf8JazTRyPLr_zOiSJht0lv4dgVzUnlk5jLLWOuCTdFnLPbw7SlHNr_0pZj4AGdKBU_w0L9Okce4cEqOrJqIZwh5--377YajQSOVL4kILQRg0HO6gcvl4Dqz7lYjb_hYwGgtUk384dybcH3COnx_SPjuiCpG0c5H_YLdsXil79OjgMGlK6eNmrPfEpboH0-a8JaYfyFxt8sp1eiJspBxTEgOnWjRDEelmcZHXus1wmisr0s0G-xhVmgBXR6ja2e_I79JrQxWA9-YjsTFHiNZOYXIAuUjlYYVutvn7YzZuzvW-50NQ6UPW4qf9F9z3Pl4KjCk4PPNFaV8T4_vbDOZx7TMVE1_tjQnw7f5cDNMkdVshkhHufrk7uU-nkWYadj3GJvXrWeAwxkA5cReY-h-W4O1cfM-UQ_TJwF-Qdd714qUbdEVt7oygLjDh-9uXaG7tAY_kBp0N_Lhvi2MUTHYMorWAWfIwc9H3tEhAQ7MlWd575tY-P7iqG0aSVo5qJgk8nhFGuk71zSc8GsonzNRxpbcgAwf3MbhJmfSYymH8c94AGm3pD9TlaEGHEeQ1Ciseuw2LoSUpauHS25mQUGZZYQEV6M3QrlmYNfE2cuGL0KgccfJJT0PY1tQq_Z-2cmNQZ5pkujdUh_MpFlACiqcvymscU2BH91s4PB-djqlk1XFa5d6UrzaSf2aQkc7KJbPFnGz38537pIrs-tix0jmq08yzVPo9meKvyJSUEKEFaq6mh7xjrhSpnOM7uBGV65JkXYkavhgyIhrca0hIUN7F-5ohON8vPMgKg1wdOiznYqII-A6U9xbpYGciXtVeWFdmDL4-X4nrjpQPGOAgH-E4fI20tslQlRwjo9iJAMhQQoq6M9a7mAquxHdwF39GGHp01UKXa9yuA1J7FTJhLy3r9bGpJbmc70hiUs7qtkV3YZu2nBz9hceHLkz0juJBD2NmIyT3Ir5RLGie7t8YBczPABxiwe_4dN4knxiHGanwEVueAuyg_6ctM7TQhJFcHPEMsntq22mfcr1PVK9VyT3byOw55a5JCQ8-EP3mgRk-x5MVjVu7hjbGdeuY6z6FFGeRVocO6aPjxROoZeihUfIan9wBHCHSu1Shyo7zQXOr4tJA65B5PDgnQh8elAU8d0R6Qfs2uSWdBT0vOYklwA58so2q3FGgfsf5xPVnIUZICqN4-pwzAaFm7ehHoEHgfAiRt95TEunsn12a2efVJFZDmOG8p0yj0JwCNCnFNwxbhri1adB6FtqWcULEAGtdDThDG9XQ8QMBysbwKH-x66nwEkUjaQ2X-0NHDai3i1xuwTJS4bhMAjdKj0-pbehEJjCR82auBaGMUVhnWW29RUQ31IaD8DFvP89ge19_Zxclp7AMvbnhtPHXE7KPFpFmScjPP_erlXbencARzNtiiHl2TGm8kZ55xi6EE2ypsMjb7BaH-cHGyjng31xLOG-c2WOxHDUoQ8kfnseR3j1F6u_8BR1nWUVS3MdyPTwML40hcasXcmFpd-9jizY6L1irDJXxXtdq8d1b6mPLb7mco4z5DlXvchdHX6Kkz1dgVpZaPJ88t1cBzyAIw7pFxLyddepZ3JRlhpunAQxqJJ2HbNnVYG70YkGUhCEMd0cLZIUV_cdshPrqyBn8AGLpAusV0kC8rTf47rRdxq9DTK3Y2tRXMzL7QUDSqiqrlGtCO8hKPZ6rb5k28KbX5JDT8PHk1KNuGWOYdZ1vDbgaTuPVaRIT_1KvXciYlE4-JvM3TL_mJT63bVRGaIZ8NGR1Bpg9NwgLBPiHwiEfiPEPEOSUbFunl9_-A1dH3frThx58QvstnuEonTs8WJd87PLDNEm6IBCh7XL8NPGguwv-Cw9bVDVNiwFZpoP1pHImAudEEmpwwUzZIJlKipa-azBD5VegGvE5Jv4zGQrGfRKD8Usg6cadQiCfOrFicw8D9oFckPvDVIkNwSkXFxL0M746UQpo-UvmNfBasgibF12HBeRSncZpWOq1PFv-9tZ3hoPOGPRhgl6rq4rhcc3CbW7FArT-pEYn3_r0TOHaV0BHCg8ZR9kjmIEUZu5knBJoQTXFotkRI2wSh4uWvdg47dhQExWz605Y0aq4Flaa7TjMUEylo4J-SscdiFN1D1J0RjsuSscvdIkwo_qoUh7aLaIO8_8LonhHbKGwzZ6TBvOjLiGlM7cI9l_NtOgkWIGCC5dY-gP_5EeBhDSlIicYTmtJBs1BF9Rag3X9AyyVpFaYYaOqu_tOcc0ollEkLbeLPeuG0I-T5txVEpkw6oZuTV2U7RP7fJ34LM7J81cEeqe5m4a_j-HdZsTXRkmrjl2EMPtVGZLKuSY-Db4v3Wg3JzDaLFk0qdWUMtjp7rIBGxHjTOgj9ZAz2cIGg4STranYQl7XhocZGu3-yqgbgM_V8_38KNkPpv685by55_yq1l7GvjeJdzVCLsQ5PaCEPtSsPFztJjf_eEkioVdqQ-FGqJiteCQl87SXKvrzGeAemBelUhr2ujDwskbG2EmNOHoj7Ip_ZLeXwZLfwtG1oiRr7jPsMhoPJzdnt1dEUcqavPQmsMFG8lLG8mmLVvzWxbTqBmPd6t9NZGULiDM3VkTxeTiolxlDQwyob9FEMJR2DZLO95Brs9JXVsNB4adU7cuqw2DokqPhl51fJsFXjFqgIdzoh5EU5aRp17Ov_g3iMzzV1W5d4iMn2cVpZXhLBEa39QV-fM2_GA61Ow2p62KVA8HmsWVrueezoC3weo-WHighZ6SzAVgTRB9kZS_NoE-_fYTeHkC3V5XHDKu-I06_qawBi8nYGdgL0mriijUwlS3PPmgI5k5V_ojgQQILOsQgOQC1buMhBXhCDp1EM7QWh0EiFv5qx_JBcrzc6BywtocFXmMXeldXO9d6900l_0E6e3qmUviIEJMhNxPWx-EZe7Xoz-8schywnNbyhiCCOU8GIBwedV2ecIAPOoDwfRM__fvJoTPI26r5dpwiXN6K2Op_mwmY5D0FUYkK__gnOZN4_k2tF8nV7Qrh8Oe2NNSg_i13FSNBS1bmrBHPeVuzMp2LkDAlXNhVJ9vj0DnoFlJI30_rTiv2x-8J7yBhNAQi0geHBTQfLgXLukgnb3ZOCX4hN0KILeuybPkkS3a_vGuYS1WfAl1WH2_7xX58NzNwEHQw9TBMoLsTsmaRMgzura6vsymzjmVDbu4ccrgaUkV1WUl-8q9at8uQ51tV657-ARw-xWK7EUvbIXMN9Ylo66AfZLnIvIn8be8Xq3HxAKUhYPysXU7OThJGdITYNsnjybTFfTNi7UwZWWvLPn1Wd-PG0W9PiTEqasxnYQB2AkEMa7kxEXkdga-PrFHjGs_3a6NdKPaviQ_PsRWM_Xybp_FqHYKfx4zb4V3GKbD91-FByCDiqw-pJYOMHqrpvqznqeYIhWFB2H_WPItMDFEYxzqgwspn-lRzBQEGNP3oSqjmOtdJMGhbL8aY2M1pt9rXMpNIxQJa88nPKWwIgvKTClJqUihhw-MR_apnC-Dp47_BWLFo1THSZULLbsnAX_ysXRQ8yqAtypLmg_IfAbepCfNv97O9aih8cXg3HRB4ONRYbiR_Suy-PEyCI8Qvp5kbe5X-uzOTet4_lGQsAB6RkCg_ggphbnYnlFgyNY36TP6nOaxMo8XUogu6yuNRww_HtTJZLqFrC6kuKciQIXdrUZiywm-vXbOXdEQQlH8hUY5ZWUFuBjgiRhuXnlAilBWqWOkhGc24zvupmODBrlngEsb5WMJsKvM8qGUtegrrWVxI5k42dZ9DWOYJa4LWATW55eg0_NkhVD-WpsFePx3Vo9Y7-Nyz53CwB-seP1yCzlPseOiqW_Me5eFxviFhGYkQgooLbeOm_pvDsis_vsZUWK6oqwCb1Md-nMJ77afqysynZ7NaTq0l0JZIF7XdBt2K0BWQVNkaGq1IAaZPZTWGoCpjF56SpKeFuZFlhy0Cm1AvksNaS6CdNBrvrvZjvDdeY5z2pbdSEhbmBxHgjOPvepksXcYYLIweHHG_eH24h7QhFRv7XTPGN0hXyM1tXuJ4bsrg_OZlRzEW8foCfFV6WFcsgTrSbdPFQO4YsIft6qcgipsyb1IBswHjRl7WKruZ4oVBSEVydkxhK6lzfCzKXd6oHwY5FLeKBSjYQgH1fUkvl6kdrbaI-_KVHsAq7Bl1KVuvy_T-fhtJf7eAFbD90L02NrJ7RDn93caph3BTfCXmKofVU5bOmq00ZZiuV8fET27-S-utZnbiam65NjeCsmgY30joUq_uIOofFrmldsvuxdMSmnD5uv5ulXfzW0yaN1efGBLNIXU6S3orsdLUdutuG8PeT_sXtwB7eQk-he8SEXrMEetdTxcD_0L75MgZvaDSLaOArI1DLtW2cvNk5xMfwJyg5vRwyZkhPWljtJl4EWnFDm7rEQU7Y8una2thuv9BaHObwf6D-Ljc2jQ-00SgtmpKt5v3jXYI0QEgyBKEgDHQx9AArBHgnTVPa7j-9ISBzSbQs0zHm71Jg39j3J7L9-QqzLrZyBMTm1S5DXijISO9HFhj5VQSJQ2UO584dzjVeSKx_tohibH3SBTX_ISlIq6W30WcsS_KMkCm3gRVlu3SzL67-LCgCtTS30TnW0DIFZRb69ZRgcORQM-4rIS513lADmqaVF1xNhXxjhbX-PA7NNWGWTyYa-o2hIaGc-mTlCwfZkWrcPq7ek_iWeZhxGrQO-Lb63v3EJwdeKTptfC3GVh4VZJTyLQNtImdSs8ptQVdsMQxHJITt7h39zdQjfM6SVVsFfkz7yT5BAECPoEkwbmo84EEPTVGQhrdanD71RUl_pr-tmjpUjOzdZbHYR8cz2NyAhGYQn1Igi6HGUnVlrIgE-M5ciiuHmgPeLEscSJu06cnX_Gk4nMNeoc-k6ziq82I4_-Tbk89-LFpWd2Yhv9ge8nAVWAWFCvNQKZDef5h66agVaIm94knK7azWlmfUngH_vwmItYBHwmQ6uj-o6aEKqzMt7zLyOF-BG3WRtX-lFt3HVnsCHyUcuJU64CAjH_oQE4gvmwOwN930XPw3JlCaFG4f5q5x1PpB0UyS6QiHBRdzROD5IXMI8G34133gG1uVz0mxqJ7zXJRio453ZFUAZTiP7a54BW6qpNrmPU1CTQry6aw1vlB__-uoV0AQnbkxQDoGFj8bjOYLc0d6N3PH5_3w35jR7kIVcgMEWGG_DU1PiRZalUWA8lpvGvd5nc_A2BSMwbmgIriqBOcs6F9iCVXLA9Dp4gpC35s2zvXsfPi6i4lmWMz18CHJ34Txs7I80pBDb6NU9G4G6IsXjbUETIWEbEk33Wg2vFvolyRdNl6Q0cQJ7AFcwabGUIrxUVuX5xvS6TapPUKsKRkzPK2CxxKSBETN91PMyWo7LID7ogQROSQWvBZB85KvTOBqBxoZmY0UfE1-97vGfEWLP1YvCNsOJUsALKf8vigSqTzOkwZiAO6cA9uuhNRJs6hSpqAfe_KL4qkaGCBfL5QgAj1NBbOfbfR7xu4_nwiDOqY8yjDXbhix1o4ER23S5mnNLVpx3FMI4UvUDTnfLjNGn4V1oeAd1fSoqLwBMljMA_PKrcByL3RTRMpcHzDNGBrwkZapqr24IYEWWGsFCx0w3tDu3K2gMIB4Q1YkfN4JUz-k4ZyNAX5Lf_dJut87D0W1nPZGD6CcNxXCm1Fa8BG63_MhzpvL6RWm62xEN4a001cohiaUGavXi_AFbzkgWQU7kr9f6EZ9fTJ3kTKgFvVRHREtZA7FwdSaIChAdLsis0LObN-U41ivfh2yGSj6ajhYt5KTcb2A90Gd8hJ238gC0DD7J_5TgHCeJu_7lb1QP4-oV0Hez1FOv2n9Yd0XloQMm9_PUArUsZz-CbtslOpowq1KSxk3t78lqhG1QgbSfre8l3ly6hY9LThcTGxE0qkTKk8rKLcBrdxk5bLeYkTSX1M5OpT5Y85SBgVMrOcjUeIxrTp6ojmzjhcSEjVRjcmW8DRfe1kNDVjs0TKe22cvh6KbR_BZC_kGvVIfgDTtUBqnlNjK5E10d7-y-AordEb4ye5BZ9no-WqJEZvqWdHfAapmDroq6AlSye3A8UtHrPxzfIVvsWBFF7oC0kocPHB4t3pEf9NxK_Eqrb_BaA31Qz2EGX7JeR_4WHK80yUtjnui4BHQSRsMTk0LGuHSH8sthE05AjoRBq1WpkUEc8Jq9UFXbahDfhmy2pGvqPmLEV6WY1Lcx9bdmT_EUBgr1yxYQEmZCF0Q7ht2nPXcQv7jv-8QWQQpAsjYi2ziK0tRsBfRZ7wL2c6YtCPss8cIQTH-AiTD6hoqffJdQdTioUMjAOZFE0Qd3kZmVO5ScE0k1wvpBUAKbBg9gj6vTiU_gbO9cv4AG6c7hg8NZVAOJ0TuwhwOErM-HocVsz_Heq1aBFtyNjxOo2SE8Wkjg2L0751viNJjLQir9ncnhv1HLLkt0HEHi74gSMzE_wIClq7fU1UdXwUvS-FMedpNEX6Jzv01kZPJ2QSZjX3IGC2V129qApsil2b7sKRiUGBWRxUIo8XsLxifBDUPWElP6gDJld5jxQ2N_DNs7Rpi3yOcC1g_zyKBd04R9XKJM79cxn5k7GwXc0H2bBTReoesy8CulkwupsdXMyYx_HyLcDWzwFiHIKouLQAAY1UOKiAjpnpYn90uwcQgVxswAm2DNAiMPMhU6jfmSu3PbFcfKTLQs5p-Y5JuQE5E6SxPzbRDaxZgQsVOf7gNrf9FyV66kpN-HQ4vG7JgUX_umMhVJx_skeeuOH1eAxhS9Z7vWhnY6gaSEBJlSHNJyoAkQK5YTeQg6O3JIIZDV6JPlZekc3AW9o9lCNlCzpXPpqgnqAlfekxlfZ1EvWCfZOL4F_qtNbJGbMU2yD7j1iHHqYAlht_gY7VugncP0LOfMqMgCwhSfKPxxNN_Ck6ICFwcCLYx8gTXzmPxEyGQbpU2ZffIEiEwFbfQTu8FYuEAWFmw_d9-D9OUU5cLvJVvt3PTLt6wtG31Tdr67E8qMEPCFlF3_l32kKp5hzqUsMH8EUH2O-_JGXOfx1pJNiXNeTdTqq5OT04MWzH58slOEBbUq-HSFIPfSqbuYLPFx7AicIrAtTdpCQE657Ro-WjYPNgArjadj8WsTyZHihYM1ltSCp6gPOY41RAKfCiaipGwJe7yClELzcv5YrDB1rOa9a0cYrTX_qm8kgix99-IPnwBFCeCXILJWwGNwBYDCRn3txhz49k_Bo2cYYUsJ2LS1uQIhE1s7gzcIMSuxP30Cwbs983Zabp3NRapnoNytvqmP0BMKwEZvZKODxeUumW1zD2zShcnmlIe7aC8Bg1_D_2C6FYPQwA_AgzZkhEpgxSmpVtn0Rx_NrakcRNoGmqO6HHa00HGJLiKJ9uDjJdSm4lPek-_aLDbht6uoOEWRDinfpukJ6f-EOInblvPUsMaPyV8fDJE-9V4JIMPpKmz-TF3hGx59kkeCyrGkM2liO7eAUhGCsgQlOomqauS2CtpPRGQmR09ZJSYbmecLKwMyqARvUpoUnk1XG4XbzbMAZKn9uZmpjHpxKdv2BbfbZ6FgYZ_wQuBkcTfDg_zJJ0-3dtvvMZcEcGbhgMgtfnNxpO7_o8saHwft4JObvuanWOeyCW3G1INAEe100W-n65uiuqp9WMsOq0MVZdLAg7mr-bSQCFkpYMUlvKME9k=\"},{\"id\":\"rs_0fdaedfaae22c1ec016b23e4c52b1887d2b5cdce3e595b76d3\",\"content\":\"gAAAAABrI-TcikEuBZo-TvfCt-Wfahu3ZD4p3jYADBLGWqoo4eS5Hdn9ITPX98mx88iq76gkUIH-ebIdrzvRikjCZcCXj1XfG5OeWDs5vdtSiC0gb2roivuK10H9v_QI_iQMDX_g1izQ4LkP4hqGW5EBrmdp9azUm8Ifzt7CfLc5lzhAq-UCj1_qVENlwFCc0CKa9vsNbqtmbmfQgTSwp03Rzks2_lkP39o_TrHjallypYbqErGo8WR7m5wmZqU2Gbxt7KYW-u1M-O9hTEFuIJqgNdNwojfHUg9T0XeCNgb1Xlz-QDS1PyJIYSqArYUyl_a_xu--fhCTK-MxURm5z9I_tEq86LkQ9A0W1JCWvW6oJUn1PbaKepswuiObt393KVp7I7vNOTBu2N5ZT_lo3vc8AeOUcNft-0jmmH8XFttRqGBcgrwWtAavm_3o9zR6L4Ir8-TvGVXcg_z-srS9j57TXUMhcU8KYOBJEaFAN6X9pHyTsd3qkVNEz5a60Uh6SBpo3hVxNR3MAAorzSh7AgPzwcXCAbeSqLlhXxrnemfyyewpq-Gz-BBzfV84nzwiT96Utm2-M9HzKwhrwngY0Mx2QoKai6psPwP94lRiOG7V47Mso4vQQB9nByeNg16fphiWeGZKvSK73MwrZ3uPkC_hjmRJQF6Gg6Tc5IVzl76-Yoewl-25FN0REFmVH85wz1MwXmcQSN6hEXOi0p61aLopb7-y8Ry8T2tmyKMJWhqOCjfKkZhSymj-oIPvnI-HRjz-5IWUiUjXpp-CiVYDUFj1mFZuTda9hvgp72uEgX0hp68vsWd67Xp5JGe3b28R-2kS7XYdb_NDaM64CCDLellvHtEYHPDETP0KwQ5OQO1gfm_VMdpxU7zlvBGMsYEELyHKtTcfDKIoh5dYhy4w-5l7nv2JiVkj9jYoB5mtqC3aeJIWgMWqeIcZwfBV9oNT2oiFlUAW3IlGkonXJib6_tMsQSxLjKBRwlnDKNtjHVfAa5R_qz0n2JqeaCE4xWhTMDW97UPdyOzYj_tKWGA378TfkKEU5bi0nb4mic81xFfSy74X3Mk6LxZZJQ6uWtlm2YNuKc1uDLgiIrG_LiDkmcI_vvJ-T0JGbTcCLdsjBNbiFYXC8lRuCcMAzZTXozLDbzU_IVwBJm6NBkyTtH9GT9_bjL4DYbtJs1rORmLo_RC64iX0vcQnvJkjhf2wXrecRZM3YyERX5V3K2QjsFr16LMSiJ27iIl6orx7ILfDuIjT7JrZH0Ybh3bVkdx9NaRYFKsXjuyx4d27uMF1Uzw01cJQr0Ns8v1nqbWGmpMkPDuS_Ts5IMlYReFuqRb-dt6j9rLTkTX0uZ5v-JFd0Fn8n5WUNRusEoD1tqhwkbhMn0lDn5jRhFDAjS4TPi2pUbjBOiywNi9uU_8IYdEMmnjhLVOk5vLl8cYhadd73nI6nebQIWUROT_93nS_xAaIy_Ve4M7hTZYeYAzfmPceEQu_EEd8NI6fMaqsEXNVNhadoP1tAL7P9-D5MKFdk3Su8RW8g07RCcL2DdX2oYMymHD4x9_Jv_8xoYcAI0lExTjdCHNv6pqOgWRhTzdfjWU577cw2vPosOzmixj2_qLrG0DQCaZFSmo9Yn9CAO0jFaRZDbaxKG_WW8NYg5T8Uy_0JRkdlNKawQvwkWUVgGfVH6q7axXrjruGdgWb_iRejLKBC8jL_Zm4hs8_t-j8wO_eXLuxUKyJRcNTJgEM_ti-IPDhlYHxm53mcuiPQvLfp6VTqySdwe-oS6b8TmUbG_1fSumMKfbNvFfnIeJfkhF1rBLmwVbYjCBeSzDqhO-ZUKOzbhcZ2w9H_f6eCEV2IQyD1WCb27iua2M0eiLeM6wFAxGBgib_So4TPQJdBXI8VJPrnzUZjb0VaPQry-AvfjDQbzJhSwjH4CQELWA4PN9bBG3eJhCM9rRSwJSngZPzNxRvlaOhp260EmNfocha_cWfG2Ll8DsJbdnuMs3iBA2Z4I56gjBuJRMGc5lyf-hr9aN1LEEqjIOb4vqG3fH8EtrAwR-qehDpwXnxGyC9EuYePYYoDT2bVi4QwtgubcsXSnu0OAA3-Iu99cO_Isc94GW1vg7bit5KzH7SZ1lLR6bWr8wGxfSA4Gbux-ct_mOMnZzCiUwBSCZxAxj1dZSDn5PuPUlPik00aUSMQvd1gSKqJyfrBdRsTjYVQy5Q3HYYVy72JOnEG-TKylY3fUO2RJ_Bi09TgBIRznqKbic7fh5uudMDsaTe9_LhAWyUXI8KtUrnwN_RAE8J1S6U15UK0E2s8tm0gsdD9_-bnd6Apwee39b6N1qk4D6iYJE5hOis20ek1h8VNR1g-ornm9XjC18B4eFmFPyfGwGxZ7e8vGybBPjdlvlLNfagVaHhr0-5tiaryWW0BLJTkBl_cqD0uR-N1Z3pocuYKeKe_V0J4Qb3ftvb8t61AAI_7_TUDQgwJpWCwG3qWJKfvYoKewEMXFsJWMuXKs9HLIhUlEdFcVlMz5-ngT0FYIVxKlIgIVePx1k-wHAPf4W2dJzCKlI1JChktZTYGyENTRlu_dt4xAZpUGMffSxjnuZP7HAmRj5WVINUbZuVcNw8zE-6PTzQaQPOGPbZBYMbcLSOsHbUICzZzxMyMVeMyG0Cvg2FMQSxy2J0LEY40MOn4TTirmAKevf_D0xhKccIV9UDSAoDmKGgc8U9SkbVSdh_I7-ebMfY1NGdtkhpW6HeCW4gic9ueEECRO0UNScTF4RoMN66_ID-etxNs896zRqzTuBhy8pC2mBdeLDdqgoAlgKalMkvwplDl3hxV1IunHzQNosAaKx1EIcP3s2X7wF38rJ65UoyyMUIUdjzQ1-mbm6C6FUrmiit4CHZdJ5jYExDmpOB3S4C6V9rB9dvP3L2u5ljcecECR2t5_OYdDaLjor5yI-7UeKP8p7SN1iZTb6S31-MkHhEuVYXlF5Xc44YcxxdIgZV5kXSKxjqEuV1bD3g7y0Rplp2SZ4bh6lh-rTZAAGUTAQRzk6hxEVj2qQkqSiic7-slZwYeT-Ekt1sUxX0U5qbuJ4VVFp_4ta5esc6Dlw9ITzsoMrejcQzE7kjuAJf-h0YK4v7m0WoeSz-kbeb1JFGNQayJDTNX-5wleHaEv_piZvTcQSUqLS88yuyPKgsy43lJxWRmtldroxnP9LOCvvfGLzU46YK4IW6qE0ldp9mIesBy0ErvTtoEPVmU3UM3KbC5pWlu15zVg4aPMXpll1mmDLxyPreS36Wz7o54ZPMLHGuIhNo-ocQPFPz-KNHTaxvUEaUdIEnjLUScqK1sW7j86l4BbN0bJp-mIl-1rPHmjlyihAgDeubII8iAw1MTDA4rI9XKsNLLxL8MwTRB4sQ9enq7QVsMNp2vp2T8P1utmp5GHbLGaYhFD_nEa0rD3tQDlvH9OS8JWBBfkwROj2caR6p8qJ501agv_Fo7IZ2teMzwMvmZPlql7QrXJTRMtCOcg49tOH_SiIaJPt2tilgWLDDkLr1OdviKUBVY8CrhO5mJrlGchlVqHucKPtT1Wn4u5MRSfoXqQmE7rWiLfU2F2knkjmwhExoZLYDcRqdTKVeiVswjv3LzsEowOmzYEu3MkFZuQelyL0gbYFjjD9kK7BnRLSJC-gyr2StDKMlGO5aREkv1-SYbZmhbAPgLFS-0yVMWvJg632wJY_3KVT1-QvPhDXQsNJA6GCclNUTaUEq08ioDT8eNlyV8fpAY_RIdJnBreQrDAU6HNf5UdpxcKE2vwxHgCXhzsRw8i8X8hvIbITf2Yp7mhxE4sppy4lU3tf_MWpPYE_YT9O0S4O-rj85cCE7dxARezPwHnWR-jsnFdQKf4SlXaj6IGLVVzupox2AME63NHzGEqA7CpNnan0zwWK0XXjzmB29AoawsN9xHzkdi5JXCmBVP6olMArRnE-NU5W83x3YcC5p7w3P_iJOyI_Fvo2thp3HqciiZlJ6v9icjdzU-HJNaOBQhgbbLjqoPhVxSf2ZPbt_RtmD7usdtvcd931egHdsGcyzWW2KtESwKu0Iuz45lEmS7j9dyr9p8U4R0nMrxv7rLoX6JqlYgCNbysipcZmE4Q7L7pK9hLZrVdxcSYLL4aTkRgvyFUYI442OZIqSWqXe6bQDzzQlSIVMNejySfUeMrp9hXVOC2IdTKM__IvnTyfMPeFRTTVUHTIOMg0SwcHdLF964xE1iI2jwwwNqEF7k1VChmkd1ReXERl1ktNEt4mdI4grDNKZoysbhcCGSPkhLrjyu6DS20LM8rieUV5QfPyn-qJ_TD2aavknoq_EPQWQRkJ_a7mkITLwwmLj-wNacK7Me_wzEqwBvd7kWZbe3UNCzj2Ej9GNwDxvBtPC82Hge6t5abh8b7Rs6Lxv3uFV7pQ7wSFjtnUmXC0biW01LTEH-iNsMCE5OrPGgCma9SxoUgkG3mCaKIBQhkfIXIQEZrPpPMGZRItKyqGQDG4qwciICjcb7XG93tg2JyubF5-mtBZPlqTTr_GNU-kS_qjbctxltn29UqVvzY3Y2MpvOmG5GSEN9Q6r3TNAl0TCGNIN-EjTm5SlxRVXaJRUcRWeGi-TubyLh5cTiVSimfRZn9v_9BfZnqA-hZ-HE7N4hTX1G5kMIo61iEqT0WStz86D6cqBjVoTW9OMLh_p2uMzBocMJ65BaMr_cEk72YpbNEEnRrU4oJWEF_b_QhEupdWbOdp13dZH0GEUfT3-t_ttKfRb07bkSQs970HrbBWkGuNvfiTI9sxdJEEQ7lhoBSKX0u9U80xzOnYRXeTMgCIH7eFmfCF0-ysTuAksPjh985FhzzZdkWk8g4ZD60AasKVQenNqVacHu1KyzaPXhf0X8SfgexSbyUUcvSWihypICCJTgSHmflWGplSszt-6HM03CeN5O4PAcms6ZSKzuSjqNl9H9fShx6G_ssoXEHwx11DDEHXCjIB5xUILU1Lx9w4NcgpxN--MlFUi1qHbveFbcMsdBQCq0nHuOUKYU1VzPKtgjDnjRfMm4bkyxuPmdrhRXa5caemOdk8gUBp9FDylLAcgMjG2zboSHEVX7sP7qVnXeh6ogmaW6HDAP7EOnMjfuTVOY3hKTeqP1lbTL6a9i7l5oHWl7qPMIFPIFNuh6sMdTuUf_sn_CenB57nC_Oh0ZWW3NV0v-TAYZje6Pb4XK5JuYsAqy9AvLL6m6JyuLBE4_YW4WasTGFlHRDBnxwQCWjdd67TXe3qgQp-_7gp5ZTGe__rnJ45d1Rvpg93In7ov1FE3r5FmgSpWjFxJCDmhJE7BQf92xbFgTFEbpLIiFXhnkKjrY6C75UL7en-GUD5VwVejyQDtkToJL0VV9bpS7IXRIpAeb8UyMI_QkJtBr8KWvRWd8ApqZBSxhjn0G5kFnc5DAywaz068462iL6inljm3G8ljE64uIipOjBJyHEsKzN4Wk8zep7BGUPjm3XlIRvYSOusWlaYW1p6RaO0SXaooFYsqOQnW9rqC6pbpCL3VrQ2hmNPhKs_A0flrugoKMw-31ypP_BrZ0ILH2FqDaZbhxcMuOoEB0UkI-XJ7no_K3c3VkoGWqYGhKPa6WpjDF4WIAFbsghqsuu6MzEw4XVQS4zldzC6gZzIWPYTJbam6jjJpz-zB-1cTDj-UsBcd0OAK17njTS8oIRA1a3BMcWE4WaeHgz_cYS4G3_iKSe9pyXPu3aH3hkmY-OgIFqS3Ul0LwVNmZaQRQG0WBIEfMPdDKDrSmNj3_SpAXTK4qcWo6Xt6ZQI9pMDzZ6c-wvmVAMmHGK5qkC2hJ8DCbKfxIWq7gX7IiPkr-p0w_hSwGSWjaXjNX862ahTXFrFa3qaSIGglB_W3wD3G7XCAI_MRLFdxfZ5XcefGIg9Fg1Q7AhhC1o3VR87bfz-43RcAkoZ-8vgeDZu0fd2p79ZwEYPJn3tr6PFyt552_ZBGT7riNOWcgK3XCLWTEAZDkPIlpt3ji97S5EVwdMFKfJa2TuuafJh9fzRCZH8YYhUaAZtTC7uZsWmx10f5cto8jYijXgKUdGBWkUfR9MRKGoFb7W6CgOVCRs8HLEEDUq_NqL_Z_6mZ_1N3MERU_XGE3_CKmZ6eOz4SipoIHUsWv93maGyrg3pZFSM-UNjIWEsq8QH-vS2JMC9laucV_YtylDjrvBkagunRRiZ_641VgiJi1nAlU4lIynNUWz5kdGYT9vn-WYkzWkLyKoRel7QeBQhqvNMVwtmEQnEiSiwb76D8vcs1us6J6A3A2dtE5M6BJsVY3EbfhFDKp-aTFgmRPzvMst2zUD0kS49QGSNP9bCjPlPuHGd6Zou-yBxYXqyEQk3aSd9fkb55iYWtLJRPNz0iHxzj7kbeI3Jif5X-jBidoMpeU0V78aMPKEMc_H_k_eElecdSnRqnfM8SqttZoLWKTy-4xMRVYZuVrAaiK6b0np6ajzJ0RelrgHPHNPGEO8ZRpLUudaL9eH7GqTR2VhtIPQd_MQLqAloiZE74x7Z58XriV4FF3XjG_93xuInmPfdqWGUeEkKIfkpDRgMhVlsCYIU7HFN9TA5lxIXZSB04nDHfmxV9XMUMnwWzUZofjOullebTGP0fY0Uqgk3wxeUNHKuJnzdyj3W-ET1beC8vfwKsCEp19oERN7rizPzQrPwPo_H8r_0mqWC0aF7c272qeGKZ_YtD0ByWeyQfAfv33ubE5PhsB0rxQpc57b_EF6yK3zYv9jfJjaclAFGg3bD60tySAwDbBeFimblPp2Rk-yOJcXMfZHHBQAhYRKul0Pbp7muXVy5nA1XxFZDYaNOdRGKutg3CebKFKac2kMejJvlUGWSYfKyJsX0BbyFyb23UVy1Zas1UUX06wIZArGnUWxdQiOKzf0c9MMLqUE9Jb9aZyCa9OKy-zVqJUuLOHpvwX_y3k3ftq4OLcxJR86Ws4Rmg9cefGmNuEC08bCFNCzVf4Bab1LHwn3Wj6ANBmb-hAPvRiQM_PAnhdDPZ6zwyGK7eOjOlcrbdWVUXLd-_5KublyHvGvUo_v-AlPKkVDZGwa_JAMbyryXiF5mHXlFylpy50Z9mAoirweoDdkQnKO8F4QSGaQRww_j5VdDBoi4UT8PsBbDP-xE19EQ4-Qz-cZdhXP3N5lf6sHY1v9_nrfz_NwmLh7imWWJZCg5YnyRV00lgKYrdhKJTbwUOxS-OLxppfwpEgtaTaZbIhBBvQJ18GS09PvjqNyAn5Cy3Urs8pzqQ4Is28pn2jFgb6Sx87Ij_XLzaZMGn60_ADRNsygX0sc5sFmOc_fz0U4fibMdRf57WBi_G_Yowc6SUN1IGEBi7IhiD24UVBsWJLlaUWs0p5laK7wghOyDrV5RA7L69sHjrq7TpM2tQa4eHnkkyvLdl3K5wF1ZyFpNM0pe3cW0JauQeyTlxqgAzgz-Nr74ngv4DrBlpFjVwaOXAed9ROqoBTg4oyEifu6TH_EZxc_1AOwpFdmrzw-fZqLoQUJEj4Tp-HEVvy2e5BHHNaGRkzHwTLu-rBeX1xUwoyAcy-EUjCbOm1QgOVT5nhk7rt9xHLtqLISsI6XAEWkxY3k-oUqHbgsFvJ7KNH6eOVQthKnkFpbDP7IyLh6gtvydhgmxfPgLvrol7xJI_R38ErWsbffR0LzsS-7I0aIJZ9F_t9pQTjyRCSdK56dLfK0xjbeejxcBDp_GrXBFgHcQKPW5tBlJq3qx2voHOQlmVXFHXvim42UwrJolebPz8OgemDadrgW3WWo-zMqXY4vEbA6Co7NeMCO2jtErkljyIhvzXMeA9pRyC1ti7RESxUCpdcXhOgqgppzG1Q02hpjUp74xvIQCViQR4JLtX-aSkU9HziF1i4DOgq9IaD_8PWTXlL-yKPHO4ncOZFghfKVD_JZxeL1wHLELuMpPRuoab0zj53iiVYupL8W7AH2QoCCqqS-Dekv-efsc-O9Kifi1r1ZfYSY9BNoBzKTkPgfcpSV-rDvPU4y8ZwhPOsmGAMpn_RmeW3pqKa1aXK-ArcCpgB5UbxSM8vo-P2RuZ4wH70sLTOssEl3WwNvgY-_Euw0uNwZsS-QWhMTs0nlxKh1_Ra3OMwmwg1HDLMr339T_lvZIZtPLN8XUFPlnlQufbfpG8a-FLkySnVIePk_WJWATqnUz0DjvE1qpg2giLC8jxIDNgRvCHzwB1ooot6bxCsy0b2haiKSt8Ymk5TGWiLEUfnY4Ts-E8xZYJXtD49RYSJVgbN-dNWzbl5138LtU8oP7knSD_LwwhyIvXkjEv0NWKdFxuM4aRCRq74o91JXWDTZ7XN495i58SzqIVnaXRvfpBSHPIb0oNmwQKYj6rYgpZzj-AORzSYArdkKxmIQiKnoezfSQhv42z7w-bXAV0jLn80f_8AxeLptckIBDxIT8ArcDKL1J5nr5Eb2gT3eWYOxk70oWxjeVs_MFEcoluUeuZ-45D0DmfO05UzR5TGhMiw0w46Hi25D_xdlP9i2rBojeDV-6eQohodfaT_bZbIPymj2-u-fofysHes9phYjmJcQxw1hduNaPqXaYlapyO8B8L0i-nBwpWmRZEvMJzDqdL-Rup8dKSRi_1hVPVbpJpZ0iUfT_dfmv2mnhZXUeEk8xNCWPeaOAQWb-xkHSclFeFR_iJCoOI7BRKQqIqXrjFdGi_ZAx7qWEUCgAHWZ4eFihBVz-x7uCrTVAWlYNkFWXIKazkbaksvmVzohOC5m_keSGTno0tZpJjZbcsWI7Ckph1Iir6oDRXDbp70kKFLNRZMHEUodLbhr69i2EHFNQwbqEbYfdeNXchvRi_UcH78R3HmA3yxqCaVda3sxAo1Uosdfwd9E5m_8GPh6cvfXEUTuWHyxifADpI8VBvZP2_sMIrnAtxoaoIKvrmBqfIPq8jSSFYDGiWyXY7sCuP27mYqjwmqA6Pz-azNGugHrLfSaP4dJrmR2L-Fah-DNrU-Z3f3Alxjw7Xyk4UqX5Phqd_pn5w_q-RpuFUJUtKcCFyzQ5OPbO5-S5RflAz-4YCiLSDNbjpaEgrYxF9mWBfqT811PxAnG5St0RZg62Xd7t6X5SeTNPvelJPtoa5cjR_6MCsI_aWxC4coFTuUwDJVThmfu4oSVUqFiHfAucpba5ACSy7X9pjElbC4B6NlGoyiJ5d2nHDFFMC2d5VjYsckrKOk6pj756BjJY6fCZg5a7iwZ2BBTD0eWYhM1LqKOyld30YJdR55DvtxcIN-bdiiHMP4eOLWCzvajbmv9UKa-RhfAIiDnyIUR7do2onWGPPDRnxoXBYBXLps02dh2S2oTs6wQpQwWTmMQ2lbdswZR-aJ6ZkWc8dUfsN5TwsvBITl2E7TDlK87Y5_LLLpx9N7MPOe7oZWL3_bkNQ5jqIkcPMCd-O4KGzqiVh5iYyNEkoW3srLQTvY6K44RODflghsZDe4S-wPuY-pjpBfnuTxyl_gTc0A9x40i2ulEoBNP5jfaPCia0qpk_HlBW6KJ76JMCjraQ1f82RfsyKFnuR_FyECFRf1YCsilbywbDse0mOYumI52AeE_DrC4HAbl2EFGhoYIEQ9EgkYVRYmyhngdV7sMolIyZSOZVSPjXHHkjxpGapebe7U6hVh2a6ovcqOKykxaoXJ790Tg1eTwF9MvWYHCZ_139yu_G4miNG3snWZQMZxVBKskwB1UWbQBwMzQ8yHMlnJ-ADKu5eWpyllOY88MH4JY2tpFI=\"},{\"id\":\"rs_0fdaedfaae22c1ec016b23e4dc7bc887d2872563f0d152d659\",\"content\":\"gAAAAABrI-TrhpbzO8NtUJTR-iOKd1urMM6r6EqwnUJNUIs1wzXe7BfP-LmtvGlfNx828I6uPLG3wP0REFwX69fs-HJrcSII48F-m8hf1MXQvGpRiswf8fqqMbh4c0mGyHuU4B2RMGCLAULxypRI1nK35uiJTiPgs0GXJ85GV7Zj2AtwTw1JisdKKtQgkb8rR_RZa8cK6Ev-DexRriEExIeMF1ietk3lPALzlgzFe1bowDWFyNrg5iK8JJW1wsakRUFskkA-7O--waGXzzBihjx7YcwkPfukpqm7n05UewqR3PaFZtVxEz4hI6QRNrvxEnuyi8-GHFPpstcPpx7wa2G4JFTSXmENzvObuMuD5C_-lf3dxe58uR5GODmaIq33VCm_0gbE5C-FLulK8NwDo7g4rYqChCSKkG0RQr_KY2lXHTQxWHV9QjK6D34vAq75yCpG3EqSzgmr0oyCWWDsDDoBjDtkuxJv26s2Lm2iipfbMNCfp31yieHMtrJeU5ri5kFzIsSbkGG6pufiENYb8ALevvF89QUXey5gljKUoChSAlluKSKnUYnCyFYgnmjOyStTGgAzRndCEr0aei7fTGjVJOa_TX0nMhy8A9RY73KgwH2spf5vh51Z_MDHQ81EjsKdt4aNBdWEWdyPKnNgH9Eas7UMthK3LuvKRshITKvvbpocRyXebxojlMJ4v2eGqsoGfTVo7XpFJiRJO-rOs9urI_b-gfOM1QF45HrQbVA8UFRadh0XBWn6WH_MCTTmWD_W-rKyX47gAN-9yCM6WoNimIGWper-fIHjINOP9LfNhPUkBsPq1ZN6ly5ygk2nT8Mq-yYzR23mVHDjVSs5UcpOsfSKdcAdO1Y0vHjQWQZng0YjzY23y761tJKSFhdifKI3JiItwteDHJhZ2J_giVcP-5FApoWsWbJEfBe0c63VZBMz-rqOj7JKuw3dvY5HD2drmkxEjIA1abIOXUOZmEyYvzirbd6sLoaeSib1R9U6e8oK8qXLCBdyht6n4IOdprOq4tUutxkJHo9I9JFocr8qDNPi626T3TyLYyJ1pLVF_zAhwnScFhNa2Js1EeLcDigz8tO63bzHdoBcuRYWU6a7v0NvlQNVDTzpXzNnS7J9I6kRYK_AUhuBLNwt-5da0eO_EgTs8_4qyfK6pxBj6ecWeGgpglL9GRXUCvS13gdZiq8JsN_51o1CxMqGHyax6--bn3PO_OwyXyBkeo8GHqwZwa1CJUtnz6e0fcwny4KsQ-gJrYIWy8eZpQaWVfBYZG5pyruDBVDLMxET20-cjsvO563oxL1SKQtHwBVVBKMos4fbtEcDQlloLi2oajGYTsAj1aTpro1GiL4p1TT9jXk9uImPHi59nuah-PK1Q62Tl2o7yrgws5o8PKlgDxQiEOVH31bqT64PEiR0nGjwiVwhXEF4E7L_YE0YIMMzpcpIU0vT8WonlzJrNqv845m6RAh1j1jtnP-JqIxxKjBKZb6p2EAELbFPHI66YYvbokbSPSNQl37GDOw4hwvwh1YgoFf82MkLvIAot67tuUfkEvP8Nai9MYYqKSYi9HpM0qO_TVUXyDWk19dWjFRS4V2Z5lvJStZQFvX9ntiXHW5VAaFMZQJlWmULtFoI2hFb59oAXaavALD1EFGLmiQVU38OhBNirAHNfFp1RZrp9Pd3VE-U7z-qOPpHV4j7EhYQvzlvzNc6jWip3-cmj9SfXJ1n_fgHNxeTkRQ1x0ZLV0EUVatK4iCHJnuLpMy6XJZ1RMdTmqiE6wzUUsZ4PyBjuCCpBxgj9fGiRfonSnBS-ITyspDKxQVDjaIeqSwN2-e3bj8CLaHrxp8jykcWGFt2OpKSKCVx_c3Z3q5qfX7bmoIwZe-U0cxc6X6C2ZJJBrxihsS-XPNE8gs2BARd03CUcmNxqg3ukr0ixQxvp0UeycOae-JeXRXBLjEM462xjHt1zcSEegUaTbnNVaFsxwQhjM7-4vwMKFNhWoi09owlvLAEFGsDLVCym3PcNhbQfLUEdG8Hh9ZxAjyQeSu6-UU4nghgwT_bdRrAYai4GmiF0Zx7Yfi-asqTqao3ofLdr--1GEAt5vsCV9fTPjcaTgnRKpXI1aIKQp67Sq1uubXpFp4HozNUnwTLLc7W_IPuaW1365T-qFf15n8_VTuwsQzdDjMfKCPbocHqXlxhgj2-mGPJxUyRPHQ2ZWpcqd6YQLkFyUbCYYKMuZba8eaoTDKsk9qIp_xL80d_3lDX_MAsIkekkc-W-Qt5AgV7E4cjAKvkVEopbBK3GpZs5_t_JMLErnqQCK5riYknL7ATgmH9WXta_TTjNT0Fo-m17ZKMQ0N41BT28g4hW8KN_oZHPgD0ZZzDaT0M5nLSJcXnH9Mvtif6mpYskBC2i98wizh9DCAMWXGrDuBGO2DJiIN0PHUNFSPpSr8InT7aIwkcz2rP6sMMxVmX7WMjnIr0AJZb7jWel6XX30eav7Pr8Cc0G2HmcMUNqHbdUtNMZwJktDjrcEhMOpERFBFTkSnOeuORDSJBWQVENL-XaA9nnMWj6SFtQzwZoFUch9vgHju5DXBj5rXis2KDcpcqZTkl3N6LFsM8bEskIt75GOp7bwxlKOD9TOlYoKjxmAGIgeF-Y0vhmjQOk1AjSw8LOoDdIt80KMHKJ5L1i2pA00k41YUDHXTk9N8M4JeN22_M41YSUmzYTjhxbXqzdU437q1s44ANOvTrSFW1sN6vpGjzq849pnIJvAPrOWVX4eSmgRRkG1kaAQF41zQcPOXghtGyVCCXgeiAp4DiMVGxNfVkoex03zzmbDdRr2qBreQGsDpZ2cl0mgXeo3zeXjWnUn0Cx9-3G_6USM-8V4NlgTRfbg1kiQu_HNU8bxsLtahTO_c8svPt1BDceG8SruNe8Qnxo3WSIxF7O4aHLnWAPpplHc3XqCjuVLafw2lOTTOroK36KgtJBg5sFPrm--XR7QuOlcE-qHJXfikm2ZAR50tWI5_BhgcbLCcwZo6Tzm3TrgTLJ_lQo5QjhKnLIw7s9dfqxto2OlE_yqeK3JVZmcNf08liOOIPlNgSE_kneXczZ9Y3VvZ_wyELquX9bFLY10nGZJ8Q9lXoMaeKrbYS819zbzn1XkU9qRpnFSQLLRBZikJJEPqRR1i5lF8a-XMkSuPVuyMiCyQmiPkoqi3cxBvHPgFu2KMe3uL-2BkbsoAX1mvJ3OxlHSPkPfu_oTu0tAmsiXRzMnBHSKPaGu0dkVxyXLBR1Qx7uOhDMc0vuGvNJ9czSxQ4Z_Fn73jNsNJr9EW5hTYEZdx3yrLQlqV6X1hRKLW8VHqWsJTzQ-cyeR7wrhoGasv-mo_ah6TKQtPpW_lrJX1KdB82gxBjRYdcNJ01rHyShSXKTUZIn2My2mgbs2jICH9bpHW6TWBcfHjupAgVbMWsSuwWsy526tS92-RUTYoeBuKlinWj1EtwOqUkGFAq5fPwmOQzJ1Burr8zmO7V_XrSCi7j346h2R9OHq32k9gDyZKhDbrwIoVnkrnnYeC-89cFvEMWCYrtrg_RD5PdGQBxV8LqJUkkealk2BxiPkeigs7pSWdSjeqzIlAAl4cW_9-UDGknvH7FTIFIlBa-_b-pX18Zb0KKiHIKM4Xn2xWVe84Z7aUKWqr40DgZMBhAUYJ935-r-ZA2LX5Csbxj85pgMAv8U8QsgTtXPxZBT7h4saCGhKS9UgzXQbXsykIfI7Xbdy6-hlFhw_HmGEOIkSvhNpx5vEY0IEi5EKZh8X1CmGpLVT7nuTzeeipbQABw46VXbHqA_zzrJK4DTqHSmkvHh2cHBbKzK-YZTrt7UHzCYF-ymWNMLeect3fCTb8NJQAr2wNChKEtBthIzpCsKFJQm2KVaRgpxyw0vwh26u9sJu4sgNKTPqAr9-nm6ue87QpEo6iYGEpOUIrCxD-02fgCTNtjJxa81aL8Wk1kpUKuE4jzBCT5osDgBkkx8jX0DhhHxe1l0NRlRHj5zkOJZe9BzzgDHnc6FMV69I5VLz8jsHE1yMregswMFcFIa4qmp2Lxu_NSyhDci8l2MpAaHSWXft4a_q0nAsmysVATayM88R8M6cNi__sEjUF3XHEHby5tTbwOTgk7UpzQ0BsN0dPtDD8YLx93rwNCN1fHzU2G9BjmL_OIi9rSzaPcdIupmuFMueKZH7bjHOOaFvV3buDWMDvtBv48ec2K7JVPWhTHZASx7JMMWjrytIJlaXw5eopyRx-vuCYSjh_NqWc93e7_YQzPQMmDKb8tQR_lG9firxX7Ifne0NtAa2pHLNgo3FTQornFvJSisS84iE8BWtQeP0O4Hpx173sEyF9t7blwKPhxuU_jA12_jDc6zd0INGpUm_LlRcYcREiKQVfLEBpn9ONc5MkDyB-mBCrWf3bBx2VBsIRpz6T2psV5fdmqWMpQcNqwCcEHWu24ibokIztzWOZUrUzM-I-cAoAjMS0gvwiyfHt9MoH2lWVD158UyHYRuyVU3VMy5OdzJXi0umFan86kF7MyOfLj89-BdlOlScasB-Le0LaSGhsz7q5aBaVjSz1Q8zN6z2Hsv5xBdT0993tvJ0Q-2iUqv9M4kDyDWMIyr8gYxTPY6C_w3BDjeOwHOO0s6qjAjbkuTk-zRYVLmb44JxTPLcvILnSEx8X64KP_HUzh4JCInV1jAN5xSFbsn45a6dQYXAT1Sf_LP-2OpT3G1V-H-mBEXxQqsslW16ULg0DHFQvHtdKKULTVxS1Pp81IvW4A3T2Usmsg4DGeQvF3KVZXbQdWTyIWLbaQNs7NwO_tbDj8YoKbYW5ueui7KU1jAVF5qTwCVMyOA-cZNDi7oQJQNUDnmrfnGx9heogP3bObE-gpVm381P31RkHK1QwVl-jYRUPPI4zahv071L9FflE5qlwOOboGK_mJj_HmBqL8pivqA9ARAKXG7-_dIvBR56BZ_7lmh_mpCzpK0Y1sPMjdTnPqTv1mZdMJrIPLCC6u9tl2WOxypLv3oPnUUHq05PgUZV3WqSAH7b5_1KSAgXp_Xmn_wqim8gpwvKdquNlNV2PzYY3NrHE9Skd1uhCCvfO0SPmSKiNwBkIFeZT0wt5uY8uSU9rcJIboE0HKIkKWnu6ge5BESZZVJ87frMPCkclgbfaFVV-7F8J9Bus2NmdApMDPSXs-UctYWrw6SH1XgC7yjZNECG1ummNmCynHJd5LAP6GQsomPy3JWOX6_0fVAnOj7tCl7EDLJ6y6C0VEH3aO9735n6grFUyvLPvWa7qAVqjxqJWFmRTijoXCwV5bDHpQB5549KbmOU12eaUoc-ZR0YQgMt2ZazS26i_h_kb7782kXHAGkyH0v7mmOLbYK2LwEvwxc76gcYf1MLiEWL0B73UgZlCD04nlUJ2IFV8Ew7WnMjcpSqi5hADWEjwCtoJscT93gGhodJRTc8SQwAKo2vPha7P7fzYMqddPKOXs52ks_ipSJBDusO3JNFduVi8hOP07AvwkQls4zR5fqQQSiI17kSYuhZr6ynxsWWX4AQrjstMAEpoTP-aUmaqU-aUWagv1deNKroe7VmiX005AqzW-hNoVifGX9PTbyrQruKIXr31sE7rXLqMArpVo03fztu8ztknK3l-FRyZiy9-g8Bdag_t7hJxxd1yr1UiB7zoHTPiBZXje50tnMF9LLIp3GO8vTLi5MXmtzZ_XDr3-wnLvMd-Qw3KJB8S29JIDshDbQ3ybU6KMUxQ64cMmGY8W-xrbU1TS3Yf1LZC2-2hAiRSQqdM8Im_ezAs6H5dYBYMCJFnmjAi1NPonM3dH0F-kEQwUNFyyqtj1yFMk3fHG4y0JNLhjSq6nRqJlVA-m6vWinGcaj5Mx1vwpnIhaHSJk-rmzAP9kgPFSBciP4IvzWtNB74x53iBXc9yN8_lxtf_JJPNWruVL_1Vs8Eb1XD9WkmRy4h97GzDN2D18ArqPy_EtHHWFWa8glOIaM1fVsFD7GubmVmaZJ2mWmZ72nKh2_GbZluENU2WLQ39eBVnxuo1O7n1wFYq6s6NlS-ZdskbzbQ9CXwHGrYWLhJ0G0_9gyQoORZ2IHuKUapHbItsqmUZ4nM4MqkhBzEpq7sCGlIriWO3XUvQw2fcpB47PCWuWV64FX6P4q-5rYzOom1mVeHkV-2Dbh-YmyIkYCl4uq8PNdOb5d1cJgWxJFRFTNFGXzQUHqyHn71Vm4mEebd2kJzMqAIqY_yTEXSxjqp5wqTWjfyzq04Ltdp3c1FTuOl8fMvAzQ7Ora7h6IN5B9-mXpU04X1fPlX6WT5Dcgzr4B5fjjkNscrkMlZmwpaf6549za4iGO-sffLjxJiDiM8x4_WP8J_8eb2Jux_YMDv4s-woIFSC_y7TDR-InVkNSR681rGb0rVnB9EjoZX1f6tiQhfymFxgmv1XNEiBfqdf8upNQqSQO90gzFkU44wyNo-ctoJWJ7g8OC1Xg5Eh0GKJWikFY9ybC2fOG_o25bEad6QUnqTiz7V7_0-JSxe_CAcSawDcMGcxfvYYLCRNpnKMS98Cyd6ltCtQvvasQJkssZhnbt6qglDGOkao6ZnqC7Ab54DTEW6FPmz-KaMU2yB6Lfg7la_7Q_-MyDRZyHN9WCkQBlnqfQFHMVv7O7_cQ8d10UyW5XFKKICWO6lMmpksa2N55ev1OQv1ZbLBSb1d0nD7cBFIS4jpWCIoy6zxPbpb0Ji1D6dyKmCFM7ATrGCQRSdIGJMvN_-4UPWg4Zqn33fTn7F2Bym7-FsDIZ30nNEvZly-gnezaJK-6ELXxXGI8EHU2tFrd0ERhijK_C3gXH5o1AUJdZSSZDIYvamht4HNnZ_D1ECOU11Adb11-rr4LH2VhS9r-3IVr1z2EAjDboKZjgur1ELfMDCNogP3EDhgp3DWbaX5recOZkPH5h3gy747B5ZEyLFFQrQvkfXnD-OBVS-II-H5fAjfPlQzRhVoEx6TlNfUq8St456vIGs79x4oXoziBESQDzTl4Jre_PDhd0VDwUOWhhgAwQAg83FldKJsexN5yeIfxUzCulnIWnhuCaT0RgWOTK1j9KKF_m07MUMckDAexnpVRh4fty46nskudgeapmgcl3p9Rppvq8HXIRr8dyOQeLAJUKd_ZxO8HInfZRC5r2xskVWvEyTw3NfNOfCTgzH1gaUklE4aFRUultV8phs3b_GOfhnmd7BxC1y4xvjkLwRnwwHY7onW3MT3MybFXZwcZhLBbvE_PYr9OMnMJsv8mmHWHNW6T441sZ4oPu6s3r94B20mydGbBz2zQ9B0MM6oYuClScb6sP_ipPSCNyJysyohLZ6FMXN1-KL4kBBsv-rBW3S82JCFUObEI88LhExO3Lbxovx-V3GMQmN8U4Ka-8oWa7HScOY6B4ZAEzFiTBkDwt4btK4OOMYdpue4mc0qQOLtfyvK8ywRBU99aBO44efcA8814REpZfz8Y_gepn41FTlrrZnVlcFqinAc84GGDDZkqX7r_CUGqgB0ZglUgyCKw_jh4guh4_MO0Jet7HQBqY7SHbCbAGxLWFRJ2wapt3nw7M74qc42kOQZawygU5_6fW45mQQ-cGbBxGw91sQ29Djs0SAgwX0aobvi0XL0TD2C5jd7PDo7z0xqrxlDBFaz6UdVLRYBhuDxAiAJQUCbMTnGGF8DXZZX3tFQGsTbOcQL5GRnYJdK5a_AqUrA6bhrmTCJJLzdCdiKydhIjinLoFK5ViALBt2ZwRPCaTpppF-Gk7-yfwODuMbjMkzWim_DSi5jxrlE__W8-fmsIwNKvQP7WtFv-dP7J4SHrI9V8lt_0UtMz2NliT4o6zcrh-8T_AzEbUA0-YbZ5x_j5XKaZrpCCJFDZSEPd6vM0iz7lS4S2avgnmePxqenvragWX14IGcNGhFgLddckHSSqjDTyy-4qplTHpO2YvZeVdWwZAGpbOun8C6NfwhkyY3KOLHc5LAk9TQW2AOPuQfMmzvf5HF-ZwI7jueYJH_11uZbcnqlHkhzmiL-F5wQgeK5DO4qGe5Sa1RcwNNYS39fFSLgYFrV__NRebWtlwXd352yr_sbrxB3cu8TblIARVZ8RtqRR24NJFut1dVIOpgKC1NKZG9bK5yy5iXZxyMy3hW81YFPCK_q22Dk6W3Zwo4bfPmEUWfRN_Fj18pmIGpaCIAP2wScnxi25dKC35FRo-VOf_X4Il9CVdvoUHf05JGWhksyLlEFMBNy8qgPWvoT0hvvSIRv3xC6r14K_x4VqqpttHiSHfHkBM3R5H05WMzxPvBy7FXfgrHlag9kY5e2nwJmHHa2XwKtBEw56QYd1E_L7JbcWaMZMbnSgtYPjm7GK6OgBTD9zT-tgou_N0BMP4nuJZEGbQ5nnkgxDTWrK2N4_UdjFwvdAAhDef7aohS5H1jQFfOx3bCQ0CjbRvPrxf5gF65ig62n1tn0ZkhYbRXac-bCGRd4FQVpf9zPX0eueBKjYusxLl3s_C8_LDTjCVwZ39vPv1SNQccNVpJHd_YuacnTHt9tsF-VZ7tnYmtSICzmZIwrpMYhDBSFmxUlzgVa863Xy7lO6zXBnMNMHHPm0vumN5Oc_EwCSgPQEO35aQKs30K-5KiKrOYiFx9ptX6MxCvvDtigr0FfRp43D8yEUXuCh9fH3YGREg757DfuzoNMkSeZwFkGXif9Gf0wkRJrxlRSgrT8_TlMQOeJIrSXFkdcaH8m_v7F5pG4Hj_e4BaQDX-AHHQz8Z3vLLi1oL0oT1NMvirTdILLVABEY0ahaywSLJ18ZX8jrWkUUiGRXYRAJXzziAUryFyjN_S5gn4sIWHgs4lt_IyLqEB29ledBMC9nk-Y5vr7noUTX_LIFyw3CqB661gCs90YmGxm_qnTbVJQ4bHtKe4-tLoSXXJkSnHIugBqw31ueKVPAORDDPnu1sK95YQhdhpuazYkSB2XTCYZ2boUpP9wXFegSg2C_Ef0-LzJNOA6ie3HsR50fAj4JDXDaqOhU_tiuP9VSk1atQ4qd26KnivMSOn0UHoxx4gXHXhR4mf9W3eJVnMh-jR60zV-BsOivhu8xCuw5vUb70H7bdrLFT8cb4o_Kp8SRD0F2G01GKtKkAwfcMUNTUXa8KyT5jmuYNh04NCkkrUB6z-C-ntjnAVbavHovUsyz2knbhrWdBZ6RkO7SnZ1z3DDZ-qWl4dIlbt4Uj3YT3JrkRF7nkC0oVijBP89nF9UpFNuitE2451_x8Yjm\"},{\"id\":\"rs_0fdaedfaae22c1ec016b23e4eb4ad087d28c70bcb1fdcbc87c\",\"content\":\"gAAAAABrI-T7ALtIdPqi5zP2rvmjTxWnA5A1yIaLzVIrvCcj-6RlCzHa2CfA3f5wRzcJCJ-YIqslrvNb8m1S490IrG2hBkCw_BBnZ3_7Eb4qEsxa2kX4EWJSfMPBIWdKnXWsWir70vrMCfwCuwCBUKy2wA6kyXJHQJkGYMJSM54Fcwy0o2bjpbFRR7fWZzjnN6FLFRhsQ-OyBh_Ur88MtZ1hPE5O-WqlTLIB-TO-URbl0GnU25trLAyj600--zwy6ZXGg76mdSXT1mjz7GQ9eikhBnbPMaL0PsBWNmXi9fOTv9oe5huz61ojtOkCnyW7iT1EiSEXHaiAWL7W_B7j4t8v4LKT_RcbCfL3qjK-4lOh_yysTcBgf6fGfJtIUhz17KFqGUL-d6Puho1vx1bo0kWr3iFdLtuljPEPN4r4gNTtaP_O2RewcvH1DITt0awwE7apEv-TEdYepcabQWstTc_c7ht7toUrwFhu7VC6bCtiGEdALRBwWpbaNSUMk9nbhWnQeOnLNw4WvYb5VGLlb9dl8aWqxhrvEn2DxtcvY2dEvPOb7RZVOnqg1KFHOMGnyYlmpY6UavypSVVHpHZ-Ezp2nJ0xfGydvl0E8ju2E2GVxcPe8SJd9Buvc07t1UqhK9OM1w9SvnalaoO9RAXrRBTiETK6B_B0hJIio_4fbblk3owMOOXbbNvc5danwDAV9XXy2kzz5PGoBsGFQ16EzitqFJnWO9IXSrohk1v4epDC_KittsZCMKqWifranSAmpHvwWfA0h6tZQt2lt8MMG2mw68X6gDDqD02cQ74PGR2gAtn8tHpLItqCPsenLXCoY42nlAuhqKsPZvgAZreaQ0Sh-GKQEBCzbVgJuOu0yXvA3HoU0qXfnMgIuurDHh8SKBhJs1JjO4kjUTSA9FOO02bIVhjTn3A6WbfjvE74VOE-Hcw75tdqvly84a0Vqw3pbDJaZxTpFBHDn_-aAMEeMFMZfdXJ8vSS11-4cPQv4q2cFGoGwV_Maje9RPOQQQHzUWTmajVFotZ-2m04e-vO4KdeeSbLMLcvSve32cPZDrWUz5AbhKDkSgtjY-Flzh-IY63V39cankFsMc-Zs7_tsRfPYpUxQ23wG6EaOJb_79oNQfk--b21wmLSg59snF1wlRygZ4YjlP0DU--aSywbFZauCBvzq8mfEvuA6VOO_7JzTDhjo4qn3FDc5Yz6Uu78p7lDuthNx5P4pxWrf1VzTRhuOiVeyysM00DkOwVbA6w7iKLss42AaLuPOtewbjfl7F3nSyAAVc07m2_A8HzKJIbXhJrAQ2nxrBpu1wYD_Mio2A-V8CYfr4xXKDis5YTXVI-k1WFujHDdRfhPZ_ZCX29HnSJ4nIwI3Vr971bZUZi2VPTAvqN6-iFWIDRS4lcF_8QHh1n8pBpiPDp7kSBsrsL5ww4WZSFBjLprio7OKzbGPv7n2dinlKLo-C0TdGSlFnHgrkh-a6XtoX_FTrIe0ySrx_vLkFlt9hDjy20BNPugOZQ3MlVm7J72ALxWNizL3RXqe2k10f23psz_-jPEg-I2j0KkhtL8m1aTKuswp19Amtexzyvu2jWXtuwCJTlrHUZscFxcyic_Mwo30PyZ8F8MngqOOcicA_sG2nqkv65QKry5_2jDtJ8cCTzJG7QKdqZw8x9g9cj7L10PJK74ImzUOzRx12XTQbzmX1F8pUh7S4qnXv6NnZpHrJMkfEs3Es2CPf9lyMjbjs60Npcu335NvI7QNrqO6mfPjT0Siu9w8ZgAEzTSFaAqnreMlT2KET60OCiRELfkHbT48yDSd1Y6YjnH5K4IAy9DXFDq7Sa2JE6xydGzHgOwy25KBcks-OWrWy-x3ZYPAx3bNHnFulG1qKWjyirUcpbhZ6wULTysG_lkpZG8A-QEL_IAedK3DomR0KryuKDwtErcNXkUK1kB4JdHW4vkRDXmxSeXC-FjkzrMohXgS5kE9oJkLG059tjK3snGKFVWhTQDIfPb7CyU0QCPmdiqzSvTqvasbsze0MP4S_SY4qLMuaXvrDtzalzTv06w8t-XvDuGBOcVd43zKA7qQ7IGTSndy_4feWrZ13lRdGYrh9gDTQpx1Gw8Sh8HLbOHmPWD1PPtX5jq_JSCTf2Hk8qaBBR4fx6dms3r3O8XvHaD8rfLBB9ZZ1d9M240g_9ZOEAnquwehVl5NGG5SWQpYS0Ui7YbIWVfTGURsUY4yTd7f8HDMu7UHWJrKtg3Eg4XY_71RddZr1zyecWtu-59x1SNoS_wCZovPMy6nkhp0dPheY5_Mw07_3ktnAEZfJQ3h_ZnQVGVzs2pbnNISaxKEewIdPDrzjPwpJihNtTVr-ZktnD8p7Dd2u_LF56TP4EuoiDAm4hPypfSdv0H0WDxZEuIJ0OAm2Z6fHV-AH5SiKXPweAqxCi7v45a38fPruWhyyy5mMxZG8PEDTOABADuiS0cGREhE5SHwTFS7BuQ0gQGsIvceMGkahoDE62SzvQtzuzDqjvbxlUABv3xDabhZExYjSLjRUMdyZszZg0wOSJBWpwCjjsBe2mrn07m3tIV_xyphDvdqyPQPsCGGhNKc-Kv9toWy6Gv8hKc1u8ZMTozg4yGTjQiF5XdnvBTOd0bVAgowaHipMiviMA4F2fmPD1z2J-YA-6HgZ24m3ws0fm_uS_n_whJPo7XVQ_yJMxOSuCpdAR8Zhqo-wBB_mtGFCcDVGFT-dqzGI1jOfObqUbG2SzlnXW534BGRZ95I1uxpEd7kvwML2KgUZn2JcyOJgi4_fBsEspnZNIPzZxjJl8UFL4OAtxZe2CFVDJWsfQXP242fyVPqmuZ2zDXs7anIOFyXMEdxVp3Ui6u0SonZiS2n3R4iYA9tebCuAv64Mgwa9Rn_P52S1MyRuPsnYz5FyFl7kLHPRY0nwnrmojSY0jMYY3lpyIodZxjKoqoVtJpYWhX7AhSRcB9_wuXYKDS1NUwxVtxDBhHddF1OpZ1F37RPLHxmAk6i3Fcts7yYYkJyrshd0I-zAroDuYJHAvvMMgbrT3mtmOvjhOKyKpMeg94N8tQI_HX3HeCQLvRpMAJrofUDTsib6AOGQUAfqOhA1_wQ7-9XzNv374rw7rwgUVyTdwvynp0ZfhNB7u4F6gisfXbuz7geP2JdT2X3xcnwpob86o1UpgIod6pK-WcrWmajpYaaVAzIgkx0dKEYOqx5XoHC9wB2itYJkAffCpawr0s6yUM8vl4drQycDfpwzR0GU7rHizlxnSwAz1ne_byoFlHOxHCstmeAeo4gteVFFxVnqc7LUrnmmfCVc8AQ2m9DpVxVO_6a3iI1MjA_koV2TK8cI5ee9ILue7BhNNNlQCIhWGFmgh19MWFVH_eQt3j8OYGl0HW1eyIHsc602lNTcYPB-UOG5yYXwyLHAc1d5I74sDYHfy43N6q196mA2Xnv5K9Rx7a92KdStbGPKbWmffmTmLp2zcVq-Dh9sMG4cdFnv9ptCHLZ72XsdfxLT-hiSxQ9409ldT84tWatQxqLkimBnbDQ9qqaNeDkns90v5W5rTGklgUryEdXTdNRYgDcuf23Ybye7L0j4cWUi2nA7vCB-8_VrbmKPDf1khWInaSWu3Xg_aYrF09YLU6iDhemqZp57BJfHFwJa7nsYrTrxSfD__-yxrSxHbzCi0whyejUCr_vvv9_mXp6cliGFEiSN8cBB7Y4w_4F1nETQo7FbkcH4oZhnH5hhaYax0ArJ_IH11il41fOqu-v-pRAsXUCocSetISUakeiwvO0vExmV2qIO2En36hbm-n9rbckdKLMaGHnJ5qgCrhu6Zx89JWfeTpzmyRRRz0MJ51BJdUEJDlwkG1jRa0sA0RQXgRvwF3LCZEnGgnSAWcCExMZX-rdjaLZjpaA--kK50E3-Dqk4WlLUCyij2A2pX5g6Zbofw7bkDNIZ0VCBgFbj8pRvzHcBA2brUhI04zuk7mDXDzDHy5Cv-5bL_GtRns_oMiKLd8qgAGequ9R2wfscY-1M8dNkjzPfsQi54ZcuJv7gGIoKDwhujqDgyljZBwWN9q83x-TaMkLTxzdzfd4xFof7oYUKxk_pqA2JsJq7vYsYlbvBUmCcTpu8nVezjZSafxVMt-F9zbDVoz35vd6zUwiApG6xxT6wPZZ6MAZAQwaqnPoT3eDhdTeQMXOWZjUlbfF2i-V-e2OaqgeUqDUM_16qvI0xAFKbEHcD6XkSPQyTlLxKEzQHJySS3ZUf8ALNa9zrFoqEsMUlzEOcXvl3ovYR_bxRBFZ9ropZBwcKac6cP6wzlAqoi1FfILWfsFs1AdwUOfFVnmXcfSiWMMJ-u-fNCgQFGcA74jHkems5DX7mAFHv8UQtAlL-yLJvcbCy_CkiFGmbjGR1MuaCGqyyPRxHNhS3m9EA5QvMwcsVKD-SXg7SAsf02fUKVjrADVPE_m1CKQuZ5_QzqplBK5Tqc7pwKA8fMP0n-N_GHIZMarz1-dwBOBpr2JfC_8oVokVf-RqMnIGEZuQn3HeDqi40aglunnjLjLWsB1weXhuSyI4ZBU_EdbtN9BxF1tMHaPIA_D49smj3Bdvr0dqvDpFyx6_6zceT7-pyMBxjEWjVm4_f3pjJnF26suN2IJAH2wYuSlVpdXEHrh_wyBOdHpFJk6Md483RptwY0zSZHKIdqv8yO39KBDsWImTbDjZ9R0wfsro-phuqt5wAb6IqcTv31ItphA9-j3BMilo13P8FPFmx_qGf6cDdA9dZB6dUlqVjtfys4uluD6ZiRyLyck-5yxJABx0kfW6MPltuTo_8PinL__K59P0XjvW6DWo-mZPW6Ew3Akl2UF_alioPJPGOXZYNCdQXtw11jqHA0w3iDhktG5YfW00aoMaJhtri-YRqp_NneKhzjhcTCDZpXR-kDO6ZXlFdJr9YhFXitxQHotSCa548Znx7VS5s2k0uUIiTXriegVa5VbnlnATVV-xE7tLv9bDyydpS6b8Fvs9GVrLjSERKUAnAsOGnX5ZZ1JGCyNyhXzMsEvJKafh1yNU2hMPAgTB2IpVWHlcjtIVlip8dVWNwwTHgMTKPZIcgxhXlVOAMqdMa5KkvktLOSwCFpGQTxJaDTyDWtku7ogQcQzYHInApPadvB9d5t3dzlL9LDv-ahZHtieNe8S2Lcv4XR5ryQ1tkxAVTxDZ1cClv38iV8YGBcfd0kFvpokrOPXrq3Wm1xE2mQSfZg8JSIQt8aP7t_T63YpNNwfsu4ZKUMlO9emu3_cXGThCjP085bIC05rlSorMkWKpYbVImQxLAos4boiaghZxb9EA6-HuvbZBnF_OMiU6ZrafJFQcb_ce7Tsu9m0JxQBlIwCpilA3Pkk0kmAW0QFD87knkGOdQE9Ip5uOsQh7QRiXqF8W-9B_OXh-F_oSsAuLMXcdP8NuDi690jyI81pwvTEBtN9JjSDHc5hENSKOgDcgho_bQEy3L7LvP1oI_LK_mIzbH0RLkXobndJ3Cv956weD93IgmhIa1dMFvAZslAWrxd2J_VTvzDvh1xL6daj8tkKoaVA9rJY3A3iEkxcd0OARq8pXPRwWU-8fhWL6AK4RgPzpTgRU34-sbTNYAwjB91RjEz02EcmYc_cEAugNvIoQk3uXMk1xZLlM5mAUr4QsRgV9ucVq4ZaHD1Rw2zDmf0SHnyEvicE0UM3ufeLJsmI9xVIE3HqlOY-9kT_mSD9h2LeqIOwGMN2JtQztZqCgL1R841MoM-_OEmoXL5TtskKur8olCoxoIlE0Qv5LNj0JYa8Qw0pDNVu_dt5W7GBCusstanpMPtnBiGYEoCOx8W0SHlHnF4MNaOgnY_AtL0mwWEHYjCyay7X7Oi4ZBJgyGelZOHmOL5StDqh2kXta9eGVkYNdoEpvWZhCzpVScM-cwHSO3IaPRIUiiqHm5aJePD9VBFTt8bt-SiDKl00Or4MIMQat5HNkM19Fj_vWW8MmhG1j95WGZqnwv4OLQD1C8V0CE2gNH2jYNMJEDfAvVfaopso5ZFHX39eEBVCmvdzGa_v8M7uJDQy_DlBWzggHmNsilFyozUk4Zr2sqK1mgq47QViREBsd39jG2OA8j6jxsojroKPLzcSsvdXiWAZ4gtCJU1o0dMOQPm1bEh-Ec8kNreqz9CYCF11O9iSJhtHNTqrsJpQzNeSwTbVaedN-KU7GiU802JFIohMOzp38h5sJvkHGk7WdF7mH0mSWIfdhPYVE2WZeuFgNiyo-n-IWYvhuLsAycYliZXz7TTPbwrB-Rx-0kzdpLESkYFeL_YH1dN_qzO4fezJJXPH5KERUVb8J1kTV2-xRGqyT5Pn-_Ha8pHLapuI0oQCSPBFQCv7T3z5EnavG7W9fLnspOmo9qpH6xahpsmGESu9hnYvehq4L0_dq5XcjYL2wVz1ZWo5efGL1gnowYuPmIU00sUAdTL-CKGAbK4TvkcxZk8HUUJpQq_hSVV1y4FXaduyetr7CswKRuEmpedXMDFLJq4FiIOKRC1LfA1NN7wx2wurwKOPqSBfThlvbzxBxUDR24310LoSrzmwNkjqrEbI1WNMsTjWlV7SRqpO15cdmw4n59KtpYs2spyTVXwizoG7-c5ZuEhQ7fl0h_uKl1Vqpo-yvELt5aJK3SmMu4FqGUdfPCwyHN4mB09L9k5W_9AQ4wPkDJlkWMIgpkkPEG1mpLbalbhcctXMM33ZqOhC53iOG_jXwXNLxD8hAA6fHFyISzjGxzNcqT36DKXPmwqIzh4Z5OWMrfT6YRyOqS9LpMBWkfJSzY_xw6jMRywLaWBtSVkIirtuyQXZNuWJWO8Fepn_FTI-2I29Vpp26Gk-nRcjNcPX2ZLO2VkCgsPRjbns_pj3An-iJc-zHQ_EGUfCiRltWSe5PTeRnHs-AOFYo_Z0n_mhYw7HS9QGkqTL6FpkaHUDx5je3gtkLVcnEK7wF_fQ44-xLk2_edwiIdFFX0VfNA1PVTktWpLOpX7NgZKzUp-dTDT8itetqwJswNVRNnZx5sXEi3hq4donxTP1m1pi0iiKQRRpRpl4cE8DSjzOjRasW-uC5JTZjq7ea0FdEPPI8mKUG2w767tEUunZha-ZMMk9uWDBnYZ7XA2oyQ-X0ByMEXPxRWG3KCw8M9ZBvN52sONSsCsBBfCS1sVMueoMdUtWqdDGre5u9J8EPbXMtKqgFbW5O7ZKTN2HKrYj-rJXLM_WnR6ph6RhH2a0DJtVsaXCm3tZ6ydyw0NsRyzeTfhHDf_or59rNtTl2bj07wXeShCXGwSLD-medDgMW0p-2Ze9dj1NwfDgd6Lo1qDNrd6vN7CtbkTxMnuv_YkXINM1iXb1x_NBTAUplvWAy_d8uvo0jCGFBR0ljtfHUZVl1rjrcu-zaZ2GfetYMv5f-DNid6rx0AaR01_r8B1uoAtnGeXbu183iUprIdC1SvfmbYD6WfXCNzHYN1es-N9-ZxACiwrzoXawjdNg_cpKhKUKOEVmuBuJcTKqZDvSqycKoEgEzjK4vY04leIpx23wa9a_eiD6Orr-cjfSbxBU66hhLnEAqtVT_0m6FTHbAd5DAZ7OLOqkRl4VOY2FQUOmXKqoe1d1dod40vkBkOlnqSKvvmmP2BOPrLFRATA7OktEU0s1Wb1ohcDJWjYhcJ8QW4cZZTQJPMp_fGg7uo1jrqTnZF78WwbL0YG_67DxD15DzySSpNCa3vgHj6Nml08awZfZ7AgkxkLFFmTWsLz2gOSsfuOh-Z_-GaFyxpgasjcWG2bLJFlKa_B50b5IMgXKkYS38nUcsj1C3UhNPVEJO9C9PdrrddI-YzpO-0cuG78xDo32nX8MNdoGyLqoWnk7Unq2YXAV-FPWNHZOR2aPMjjFX7oJC0fWE1D9TLVbZ9oT3i7KHYSwOYTgQYJk0hi1zLZdVwjYYsaWytB_NVxGpxMWtIVrFbvP1bziedWSxTeYAOroB1BgSrInA6Ae1slM96o2l9gj4KLd2jiV3nmRU41JLfmM54Y-zm2gUcoDlve246YpV_GLWlQEPez9V0jgzJlABe8rcn9w3de_bWWkYiR3w3LZbBKtEgQFIYLgZyBAVGHAE2_5_0EzdGjqs2PmVYw2eT0hPQ8_Vu1DiY6EcHb9HYHZ1AavzkqzxgmTjceBvYC32zoDGQmkAC6V7USMm44-yRjmRGAXjCe7c2YErp-hqjtv4d_fj6S-ZS857be4QwuFXpg991QGe2LQ6OF3b1KO-4dzHWfpZtRFGACSdVCqv9gtL7PpEkJT2E0nwaDADNARv-cJ9lP4bhQknFHtHcfJ6sWE4WbjPEbtqeXo4eIEfl9ggfgTWscvEJiiECkv2Y4qkT_QUJIl39qCOi8RV-wthHK-AUU30I_E-PYaLht3SPchzxLPsS9L6qcnJ_1KuP5Mz5bFeGcpG2pScp_62jba3zLH9_CUojwNYLHGIpf_qrr1j7aDhhesox8mhZT3-lPmQSHJzqvdt3VI1P66VSAIyFclPaxb-XBwaMuomjlLYiu6IivILsssfHi-fzlSfJkz1I0zjgNbParhDug070HpEhi_egtl8LIBNkKKUYbH3Uuihr2p3fZ9Vkc5L1YLIMUUrhKW_E1ZN_xwQ9WnblDiEWEudFG9jRH0zwnvmHDz4WGuMj0-PHl4Tm7vekEzq6KIerIXrjB29Ex2Gp5Svnv51eesS-ZxqHJz8ItIYLAATRXtsizzOQm_0wyjrJ-iAxSsHoIclrLUt_21ze5BiXexixRlipVkQp4FQ_6cppUI3XpCZqvV02DYRQ6hhJExhbnzoISLHL3Y4mktVNCgK1j3YfTdtYTK9az2mcnU2EO7Y-x4Fs-bYamTMnxbzEVmIQNQVoIBK3e_3w0q8ej8ctJycxdX8Ee1TmIrqkmzmthdVTtCeMJPGhnDjt_Mhb_Ec1qtH8h2jz6kD4-3NGgJC553WbWYfCFPeihx60-Bp0jZvuqY9y_eLf93MSVaXzkVcVfN5edTY1XukDUjOBIzjy8zSvqoYHF9anI7QXBX_j4prQ_RDbI7Xc8pK8LpdslxN0yLKgi3nl5Z9dKTcucLuowgN1mB6BkK9ruA4z7cpfjkxi0_KfI4qK2vhN4c2NSbeSoNLVmmihMD4y7ows2WffDEW9YKP8ij7nTtMy65zB9dwQ2VmhriPmZCgVqu3oR-G3OaTyX3OhFqsb41hEybwV7_dxwXPZg-qmOz3rRdpIpULLB6NKZFfAIxY_00VTyO_Nz54gO7R537l0CColeU992qYialLfud3U_Uc5oiRuKS3irF4yibz-t4y3s0uktERfJPJ14KEA3tCyE7oumrSF4sNVrbMu0ZISizZRlYQ6GGOCsH5FUfOO0Ga-F6JF8SBEuvcBgji4vntDCg4vBeXkbIWpNsGIXd8k7DwKgMY_-45FdmmDV1smQCfDhUa0X3SMOwz-uEuzrxrJaOAsv1f7O8bODBiS5yA2EHNU9AvNSCCh_ei-mLa7gs_DOn1Jxewtuo49OMyHlQljiuNv3_c764mkkJAHzcZqdgydrutbEB_PDbxEzdRWf6efD5U4b7wGd6tuEmFBPAe8Kyq4IQZQ0jMJksEOk4yUzJTrh02aRFMaKqWAUT8jf2c1VL4HpM\"},{\"id\":\"rs_0fdaedfaae22c1ec016b23e4fb5ae087d28fcd575246b27ddc\",\"content\":\"gAAAAABrI-ULRnO-8PB2D4etDCZsUcaxvBwrfLJ3cFLXKc94hzXuSB5OSh3gPclqMTMNHX3258UOqT9or3QU6Rb5Q17tKKL5KzsdztnJvHxv-D4AFsQZBjtRE4CBwOJ07pVgzJfxTca5OO3T9ginwUuKsQW2d0DhlmzoEmDVpfUxMa3nx8I5AwLpVFdJoxjIjFV4ij9MYOy_B_YgKRWtkPj0JkVo1sR8yTfwLl9IH7je2552ykLyizTQl4Z_7-oQpLo0_Uobjxixu8ogGNpmVnW-Ws3v2M30drSh1_8rPOZK-GOUBdOsMKW5jFXbK8ybpo8vOwohG74JV1mdONodL92crs19nkLh7g7HyuE4fU9ifiuF3ASV_plFRolYsX9phNfuwwlLy7kx_d3i5tqJi-2wOMjp_95aEogcQSHGJkrxR_TOcf8-jETUUk7yAFp_TWcaknK0R204C30_OrllkmR49dCEvgjs4lCC608NwG6nCNMyZKCpasTloEWmMUtGy7qMJJa1dSkz_gDHBpvVQ32fO6Dp3tXYLE3EVyn0BAD2mu3aASAxCCkECKXIrpvCegJbzkbyEVw-5GmvUh1yPnt_VufKVMj4um-ImaCiXDwUj8Cg_ivov_lT4U8zgQEhmxpnvpsTq_maiaP4RkdUIJ_AEJ5GxHLPOdmKPvWhJSd-nA_uoLvM7l_y0tx1S71QtkkIRdPHOBi12MxGI1CxdAcRnYfzHQBP0WKHPpWU2rCohU1SXwb1DjBPFv8Ls7teOgo0_lNkI9xnJutgSdDFolkXB3N2kBUIdsiw2onBqGbk0AMV8lL_wsmxdSH7LN5mb0YDBozTE6KW1soD7Z-ZeGSRigLQ1X1d1hTCR-7XuRlawZAmC9yPxVwegTWDoteCwRKRKSN-0kE1KrgzMYijRLccUEG60DRw85-YSVfed8zGe_zAOk4hKxXFuLDLGoq7GxGaEUJhEvtMQNY0DHP56RIbbKW1rdzwoaVHu8Eyx0OQ68GCmAhms1GfqdmDyY8suXPBQvNUuWcrbe2Ip7xGNAvW9gI_8PrC0WTLjvmUFwUYoh7FwoQlW5ZXTk7_9yCRleZUoqlc2P-OHr42reICBa7Z4RznNMZxuNUbbykGnpj4inARpsihF6ocpOVHfiWpigeW1oITH9IQKBq9mb6HkAsF7J3H4L0MkAVDPH9-ZicXGqN3D-svrMVhN0Ygq5yGtX0TqUsL0VTpBuPaqKQt0AWWPkMQrD8MjvxXaZdCgnk5qbXtkpJfgnwG84qdgmGcbLaRXlA7B1nIP-3A_MDAr3HPCMiBRwHMHSHMP6L8oRK1KoiuNh31DEYXQ5HSE5qtQX3ZjXtWD1QD8BXdh3RORdRyUTGcN30PG_wMTFrtcdYxeOoPQ6jYdMnThcuPLzZd-HEMtomOr7M47Tk-WTP8Q3YT1tFhj5pZYH0iI5_jKbZIn2pU32cULbZyp7b5yH1hNt_GE_FdYGsNJa_NRPnelmhHjBWqvIn4kMvu_cFHI8DLfchiFqg1veXHCot1X26gkGWyM9Lx6iMJ0oaBKUL6HfKr0mDzLQgrhn18Cmi3OMMck7UTk2RcpkaRre6WcRTcsRfwhXREw7vqElbgWUJvGkBXypLN4BuYl28PEi-c2FfbMeXF8HOs2PDjeBf0mz7Lgrm_HRIN7a_ttFl2vYkJYKznO9fs24HHVhyWNCz032TLi6wmkB9VyKxeTK8rdfRzbFYTrrW8wDti7PrX7KVWYBRIc11R5UtV3pOkTl4NtR9SjaEwgr4kY0FErbDciHsngBAZjSr-CjqLGvl9TR66uFq3cUumgXn3ILzFz0gs4NvWYAJ2uPutbb7GW_IUuVYvXw3BJRsoOZNkjEu71uhJvm_JIIqTkmEMRFS2IGBW4okSV7ZLy65udBHdMHN8DzWi5OSH7gVbfryn3Enlgo96vvs7FiHpHJ2Uorib0HGb1FPVVwB8b986xCeLTDyvzKb1mYsM6nOSJDtkp2JEqbKWA4YnBDsfjIuBHO9ng198wIFrpb6KV3nHHik0L7ByesoxNrdxrpkMXF_Vut_TugZrKLqdqvFBlkkaGFubxxKttl9FyXVV3V7rfqEQQe42kedJIfEjThn680yj-V3M90QMNhIgzhs53EZH34W1AKB6RycdQQKVxf-HtT3Z58Gt-zHs6xyQgmYaHPbF5eeNg-cUdvMnzpj_3-xP5AKLB6Eq6iPGXsnkwv2LRBrbTMZiGrzCf6fBuKFn9A5FtUA5mNwE3SHFnSlLrXsRJdHtQpXeuYb4l7ahnisPyPmmuWxiDI7UGgQogSsgz0W8AV5T4VFSSOr1M8DpY4Bc8yYneQ4MzNrCRleEWb36pJET3mU0rpeS7hYH9kUl-6buda2Tu7GHU0e7y2kpJPQFBDdqX1l6A8kOiBA9l5wSoGE5Mj468H_TZYzmXYA_TobfrQvK24WKS4WF0XZ7Y77LSNBUFaw5j_IEFBdTuOwa3sKfVHFCd2We84xXGl0_E19wLuaNyv6vS_L5YFfac1VDzg58EGUp-QggbqY8U-C46CCicFXlzSomV264DU5oz55VTzzceInMTXlwXJ--wg3ldyzX543KtBn7-UMHvxdqBHIZGWNTp_vBSaZej_O0hMA3O_lVcsdYnMXkbYDivSGbue-5O6XFl2WrCNxchmqzz3BARGL4DgZwFNcVSYQaSmizSCzRHWeYq3yGoYR693jq-u90cO81gImNw3QTdaK2HCXU6XrtXhMbiiUbqi5Q1WW8hL2AunAMI-8OIC26rmIn49Jkp7YFsksBvhkYu-4HalQp86Xa4ChrG9mXVrI-QnmQmVnNHYIlc9M18MdvUwUcyjIW0NA714CDy0fyyiZQ3PP1L-1fAkb4AwCACEoJcjGYqQYyP7vme7niru-DG8qS1U7vAVWggBj7JdBBdJyo2hf7CtQs7EyySs5hP8LipWq2PnoeAKAH0726mnUpqPHmrxTkSIZi7s-Ne5-V3Bf5WjjtlVYohBzRqzogjTw3lBelKdeag8HA1SpzsbA7KSXU8F1MIV1xBxjXAi6AABRZfR79YLj4ch-5pEKd3EV_eZQpnIq9LGYjYbfBjCPAEXCt5X9QJYkc-MGglvdwdWc_RxAUJPhfbgdiLuxFtr5GfwFA_ZwyuqiK_rZWNxlFIHCE1yKpYdy-KK3mVL1PY9F8ndLkH0gJW-yEoYpNM12ew3STOlGO2oJvbRauo4vGjtZvz-sO1k-iosNWDn-ZXemFSrN11iEQC8zQkwhQrX548UB6IdlHaayDFqxAnUIrVZcaXK5RKJNh3qUBqG4pAiin4w0t2mFzZvUI0ISXOwyQywv6_2ZV8RPLHkrzquKiFoJ6t13z6nWgWM44a1KCiKPNs9PtVzs0D8oZOGiN-meA5rRu1oNRY0I7wEuvigC_jgtApxK8cfzjGbUazn9uRDHQf39dZodvx1aZiu2vHZyq_xi9EcICszhHzlsbNo2KU6WwlAc5DJigwUuU-OzxerCZ5Tx0Aa64hn2btVgWa-GygX_mIKHYsmIfV7V8hLd4y6G2eSl5R-7V92FI00f9RVdyok8Ad5bHnW4wnRfRlzN88UFGkLmHnNjj85yApvLaE_NMllhKjto1i4WNnJaCwnm9Q8KZ5GZxFNeBl63iIx65ObkrSSQIf1do-7U8nUefE1yYe01l-CRicMxj4k2_c9oDmGt0UALesW-piN9k9Tvj1mtYRPC512KlfucXMYGk8QbtgPCYEIVOAWbcATmPl0KXSv8-5yxAQb-2DtBxPOeLWqvbA4ulKEM6xDUEnVlhVyCoL50vgvtTci3D75YFIBfiNX8PMJ7EvzvGZ0X6d0mBxStbaXyN-tq3nmcV15UWYxGUFfglOpUP0F4vhB0lnwsI0SI2My2yJz7PxAVmJ8nSmWD3EdCi4q3YRkHUQ-kFAhaJWoRL9fcgq-TCx29LOUm3-vAQXijrqErHeXv9B12zk-CuVlJc7_zPhxIOB5EkFR8nyWKJBqp6qCMtuQvGgxPz7DZLUiaCI7VzAgcvSB2Q7fLq7o9HoKqBDwspuYbB1mY5kdBEsPB73QJEPRUHM6HGppvY_n2fPSNC8tF42bwpTnkV3-s-j7HokvysOAHFeZ-JW0yM8C8D3HMkS9ANXm8OHCn9toS7hDTbjV5a_TZ3xpvDRHLQrmbyvQjAFHAKSBf1nopIXxuiqrTtGcEO23v9ZX36ARlzB12cgR0t5dsvKYS58yBBI_zYdqWzWJcaT1hRS09eI1BbL969NPX_8tfkds_PqLTnNvzOhyaDBOMAnYxjwcNRgswqZt4ZFlPU1WW0qrMIVwId7sJPCMeTZ2xbk7B9eJnBMHPGyZpVku0SkYjtBqh1Lzrb4ahpreRv9i2RQXQQRi5M7sAL3a8DYGAD1TWFM_kQqRlQtbk-F2uDkRc_yRpblcPsCD8Lx_YKGexTPRBRUDAPT29QHVkxA1n4kF6o84yCQ46TDM65jmDeH-AGw5DktzjepdFQyc4NF9k7HxTBagvOKo4vA8Xl3QSdmsb0w7VSA-utqx3F7m2r7AYGxaa_ZIGE6TgyyL2Wd1R0FqXCUjhXnNDY6MjYzteSgM3NmxSMjtG_cTNJkRQbi4Cq689jQT-NavQsW66-Pp2C4ZOp3FD85rXS9OD4UmDr60Pj1jVfkiVEDS-Cxu7rrvHd7xGHDJVLxKEGT1CDGGj4Oo62EeTP7s8xkk-cQdvZFndx2V4_jsSWZTCvCZRECcovr_EdxaCh3uSbE7rwQex0XmfAG33HsAhAnd2vs2ahwTv55iW2a1_tQSLRhPu9G0uHtgMX4PxL7fwkVF9tb8gH0STpzKMwcS0H0rah8DHpw97TcVY_8Tupko99Fn9E3o49ZDdS5EMP4UM-TfznyvUYNwR3VRJ-4H7bftRwePa98f1aw_XgOCZeHPUimh149b1BzwGCpNgFOOF5F7Ih1fwoHzmB0NDJK0Ci5Gzfd4EnwT9S-CQEgK7gK29upxiZM48lSvj0_RJqaNJrhaGOPZSzmdYTlu2ESXxW80_7TmywHNyaOiYahyIFMiIux4iT3672BEo26LJLTuK4u_aY_wiV6KngD2-zMUsAwztcDF6jko4gerBW193SOi-NO6r9dFpI8_vAZXFDYAVL4AwI05Zl_Lj2G92sU23o4HMFqVElBp_gU3qzdGBW015I4F7CxFSALNyu3IBT1PhOSMjb3USKEUV56re7HYKie_kGSR2bHgqMtaPV2ymKUfau5S2t90i6moh0dx6iCwX1bc-Iu1yF4pF-c3B5T3Eo15mzEaVRCvb63MoLSVpuYoHGGTR_RwK0JMNkVel4rTp_-ML9ZQyO9RuquFH2ePfUfyEBcFa52_3euMDODOtI8T6tuv9uuKsiQUbWS7Drm_iDrZUFUO_57i7RI7e09LLegyLV4IBtjhHJNCeGKzen4XULehq1hBUHb1MVxfHdCuw9XrZVHkahjvO0Yw-2njZlpX9GDpu9OkpCW06XGhUcZPJGJLcUKx88Zi9qassfc7XINDBSip2d1bPWk4tliKHNTeZBh2-Nchc4TX_nZzodBfYIIGJBQOA7olNY8aEnjsepvggSLofGkEl3bYOS4JxTANJDOAcPSaFeKPAHN3xegxHVHUub8-qUPaRs7y7kFAxhl5bGCTQJzyeV64qCddosLGxOMwTW01-Bj2DCdsRqA2UiKh9S5ZuJvXPVBPdCiZZ_MW6Rq-FjYJ4-S_1ao8oFW8ZKXOUhtLki_TL1I_sV4Itjp6kt9KHmXEUYXT7EUE9oh43FKDb4EyvuQTE6Mlc62pjBXHqz31AWcFadqRqo4YTwmeimAr3XVPFd5mzuLlB-Jbd2FVZw7cUbthXyg0_TdhCYrj53yjv76Uq-4o4QY-nvEvVbU3179h1vts-aoOVrdODPW426SaMo8ieNTLZxb7ndIs8ITVIks6_mxgA1ju8GKb-wm4kTzs0_9FCv7MttififOXlk_69Iv-0qmqo4Zk74lp8wXchTLO5ehhqP1BCZYlkQEVf0MO7A0d4UWa4MV1K9IBpHFTFND0C00uVYo_xBKeZhuPs7gUHQC-txbNx72l01JMeIn_BeXq7cLMSqEfSTflsce6I1DB3XHyCD20Y0OGkV6Gx97lAZSA3RQ5ZFlw7cEhczgf8BXGMa6d6dU2CUeLDUhbHXEV_Me6_cZra46YEz0FycMS88FbKTkO7sC8Np5-EzJ3kjmWXILEHOch5mpNyU4aLY4LWDddjhXyVhICCpAKPoU6UQohRyW6VKJJZM8xu1PksjvkdYEfL91IsUxC4K4IaEYF2LpCR35jq-4K_i1xBmSIcvq6t6qw3Cdy2ON9BaDEDsQ5X4auD2FTcTIOWiFOk394jyrYXH_tFu9nYwe4lkLY7SEiCJHc4tlOwgul4SYvafpt2BoLPMeYOUWf_hhMXzEBvOaSgfqWrz4J7C0gYCJqAjaysO4FvNvmU9rir8J9qOGZfCYMZW7pBZpKWSUsR7JImkGqtPoTyRPvoeMOxyRM07FqKQ-UIAq1DJDDlIR2DA16Nd5lSj44W9v3IJVRjw3z7myGt2zf8QvvaFGSL7f0fxS-wbg7FUcXiO58Uox6DnIUFRb8-rU_M9vEcqKsPABrAfqV4cga0A3sLEutAt0F0vXk2FiUF8vRnVeMqM_39R8ESgJkTZvJq86WcJjJJIa8DWc2QZMS6bUtF0ftumQAz4UCb_-4D0Gr-h868s5m0mmjtnyUOVXbgxXOvM3MLnj_5hR4FyPprPUu6HoUlzyZBJtpmcZGHvj2PX236axRzlcAcRgLK6eWj3cipEelp0T6oXAJMQQn-RUnf90fqpuYtOdK7LwMYidnJ9ZNE0qoJ5XwJQomXHIw0QQ_9ozJhBt8J1f3tU1XF0Tz6snqbrhGV8JOT0QA6uVTaSETVLODKS9HkThOJViQVhKg6KHeK4AX4V_kOBEyXeO1gkeYjzGgbSlh4j_p53EAnpjIef6y5RrFsR8TSjkStN0SExl28tgNW25lQf_9Py6_fiJP4RgU7x_0WBMSvtmxgb7qC_4injGFWDL9nQvw7i8KCcRfRFzwvPD0kKOyPWnq3f4bSVWGy32sglu3_VKVsDP2ULIahPmakUxLC2FaE0IGX-UeyYbbQ6LNk4pejF2LcjLfqekhE6rte556tM6UpHgOz4aO8pSSJhifdyy6i8JbEmUMJTh8eBTCorY9K2YTVUNskoTUx3x7Mq5F-LvHUJRTnazLAmbPhGhTteZ1rAjQ_iQ4CAnQXxY-xJPA_NFw7Gx9DzCxZ4W1XhYNohP3MMhCdEU-TzTfHPSDb04USwspVwm1SZ27E9J3y_DRZKF59fI7zexNmjjmdNcntP85PGQ71XzhiEw1bEREn-zt_J4rs6F4N_WZybIuXLNjtjsNVByBHLaFwtY-UFtNyqB2tGJY4Pal0nJhhBwQSPSzErPT6L36mKY66y7N5Wwebf8Hy4r56GMPFJaexbZGXVYrlhzAThTERhCQ-nFhFxvyWjKufIcullBUfmTlhGhH0yrIy0tQRVBqEJL-0DYJ1TqySWJmWJ4_ZCDn_K9DLQwkbjH3Qy6t0i5aI7dudFfENoDahlB9dY4AHaP4WMuyR-vNPiStJNDVATKgbvi849sptqp3nRnR-6BAJApUArhB2t5qtMv55VtRtN_mGoRK0X4_JUxY14NUXY8ZxR8JuXai4HXOXZ5KHveYm7HfET0vv4hKFZwD0GdyCroxrVx85Kh4hgzMBsGkF-kZ3osU48Z4hHpR70d7N08k24iaKmfpUtz1buASybb3YCfSVvNAcwBQi7zZhjtkRLThRBD3M5czGfgHPnfow3qY1-cqohMX0UJvhkxBgLPfZi76xPmdAGB22BJOqZ9BkjMDPP-HXTNhXQDK3hXSd51oHYzKY_Dhpg0NiyzzeLz19rtcq0N4lZeMnhlWqosiGz98jQtL4H0OJPKQBn9cYH4_p6sPjGt595LctMKAKPpMm51OOVdPZvw0eu3AZl2X4bU24Z1zUw72m4JVlyHL9q2xL7cCwt6fhfrzjeZ0SR4xNLfAc6poSt3ddO8cV4NKOodq7PoHEaOuVdHxgqUfcNYXxqYVqtUdsFUsEFAcAbi2bG5JFn8Tt8xckoxEiz8wxCYCp-usRtrKiTUjIO8p1GRzEt_pHDI8niJ4fHxgQx6SVfRmEId2v6iJjKIFW6XEbvLh3aU0IsgvcHUY0UWaPvt1RZ_LzAsJjTWunABaZNqPpT6-r39xc5mZgNcEZG1hWYeDRKuqaK3wV5C8ZlVPeaHusSeX5TWw79zIMokPpAwKJ8JaqR65beUCHKfT7A-JWoO9Gy_DXgXDHVi-aV1lZBq2axN0rUZiAF880xoazUKRUe_mYnctbzP3x4tD4PSZwZQ0ZR1eZBJLjM6haT2BjfQqw6t4ZXWodJz6TnyMffwa3hAa0tihjXHdhtZn9eMjrnSSJlXLL-rqqJordxvwoINuNSmydy92Kt1T3BJRus9l2S7q3p1wf98W5Y4I9znAsK7G26WWk1CY5N221MihsSMKGcEhD8bWFzaRvmVyziUihEEhOBXi1WO3FW6NDj1f-OuY6pr4J2G8CWgKOhUdVBQjgAOTxJKUl0CrkhyqWsCbGrLqbdAus5JoP4uUMVuqo2e1QJJa10rggc039QYWiuiFr2kvsAsvxLQsGSJSgOfFa9_q7Xl7FXUaGIehLhOjWUCOcTKuz0Vedp5ZaD6KmyccY_Oz0xh3_35zW1edscQXuP3cqyoVZ3RdaMdhnTxp1fDx-zlVVRcvbUVmWmU5Dv_bKBj-kb2nCDpUMIA1PLOemT4ShjGRzFTAziZd0plVMUjbTZT11qI5mlLiAMaNNJ2otrRQ7n2VTaz11Rnquv2ar8j6Ubn7tJF97wrKqirzirkPztEFpsxc7e_2XfvUCLf2DWYPFa9MdV6hSZlnjeNLfsI8gjA1PkRW6bh5r8LTK_vHXxsrbFT8nHfxoFSN1iAywggaEXoCDPi9srOKIkSGrGmMlQiT0xtMWjzTyDREyqU2I2XKuHE1Fd_Ix6fi6qsvEySyvDF-tvX9lxEqW12hwZ2WsBYiNhBUpVBjNwOs-n-T0pHEJcMjBuKBWX-i-MJ42blibuiRltPCyWEn73Q4y5PKbZQjC7VGItxKDch2poCtGIQ2ZkSJnMRxukbTZ1XbXQyGsHTtVbSN3BlojJqsOqS8_gJsgOMq8I10ZhoUzwOvu1rwE6_-ZxD7FgMw==\"}]}"},"finish_reason":"stop","logprobs":null}],"usage":{"prompt_tokens":1042,"completion_tokens":3753,"total_tokens":4795,"completion_tokens_details":{"reasoning_tokens":3079,"audio_tokens":0,"image_tokens":null,"accepted_prediction_tokens":0,"rejected_prediction_tokens":0},"prompt_tokens_details":{"cached_tokens":0,"cache_write_tokens":1039,"audio_tokens":0,"video_tokens":0},"server_tool_use":null,"cost_rub":2.44135693,"cost":2.44135693,"plugins":null}}
```

### Метаданные и учёт

```json
{
  "status": 200,
  "error": null,
  "usageId": 139,
  "recordError": null,
  "model": "openai/gpt-6.1-terra",
  "providerId": "gen_2244835111911976961",
  "usage": {
    "prompt_tokens": 1042,
    "completion_tokens": 3753,
    "total_tokens": 4795,
    "completion_tokens_details": {
      "reasoning_tokens": 3079,
      "audio_tokens": 0,
      "image_tokens": null,
      "accepted_prediction_tokens": 0,
      "rejected_prediction_tokens": 0
    },
    "prompt_tokens_details": {
      "cached_tokens": 0,
      "cache_write_tokens": 1039,
      "audio_tokens": 0,
      "video_tokens": 0
    },
    "server_tool_use": null,
    "cost_rub": 2.44135693,
    "cost": 2.44135693,
    "plugins": null
  },
  "latencyMs": 123549
}
```

### Программная проверка относительно B

```json
{
  "basedOn": "experiment-b-1.request.json body",
  "modified": "facet block",
  "sha256": "5532f48970d7480cd91946100b7eb873457f198b8ca3fe87ccc6fddd1d21b52d",
  "verified": true
}
```

## Эксперимент J

### Полный текст

```text
[Куплет]
Лифт жуёт этажи, в зеркалах — я и я
На ладони ключи, под пальто — гонорар
На манжете темнеет не то чтоб вино
В клубе стеклом полоснуло. Не ощутил
Она смотрит на руку: «Пойдём, промоем»
Я шучу: «Не волнуйся, я в красном дороже»
Она цедит: «Дурак», зажимает мне палец
И целует меня, не меняя лица

Выше, ещё...
Тише, ещё...
Там, где когда-то болело,
Без звука кино

Дома лампа мигает над горкой посуды
Деньги сохнут на батарее, как бельё
На столе белый след, на губах её пудра
Она просит воды — я ищу штопор
Мы смеёмся негромко, чтоб не будить соседей
У неё на коленях мой грязный пиджак
В холодильнике соус, поллимона и ветер
Я заказывал ужин. Наверное, зря
Она слизывает пенку с моего капучино
Я целую ей шею, в зубах сигарета
Говорит: «Ты бессмертный?» — «Нет, просто красивый»
И тушу сигарету. Она не об этом

[Куплет]
Она спит поперёк, занимая всю кровать
Я сижу на полу, прислонившись к тумбочке
Телефон говорит, что пора заплатить
И напоминает про запись к врачу на полдень
Я кладу его вниз, чтоб не видеть экран
Он дрожит о паркет, как игрушка для взрослых
На ладони пластырь, под пластырем пульс
Надо было спросить, как она его клеила
Из пакета торчит недоеденный ролл
На чеке мой адрес и номер квартиры
Я хотел что-то вспомнить, но вышел на балкон
Постоять босиком и покурить в тишине
Мне пришёл перевод, а за ним приглашение:
«На закрытой террасе сегодня играешь»
Я смахнул уведомленье о записи к врачу
Заказал себе кофе, ей завтрак и платье

Выше, ещё...
Тише, ещё...
Там, где когда-то болело,
Без звука кино

Я вхожу в этот лифт, поправляя манжету
На запястье часы, под манжетой бинты
Мне б хоть раз различить, как кончается вечер
Но водитель звонит, и я жму на «спуститься»
```

### Точное тело запроса

```json
{"model":"openai/gpt-6.1-terra","max_tokens":8192,"messages":[{"role":"system","content":"Напиши по-русски трек для исполнения. Держи тему и выбранные грани. Пусть характер героя вырастает из них и вкуса автора. Для героя можно придумать ситуацию, но не приписывай реальному автору вымышленную биографию.\n\nСлушай, как фраза ложится на голос. Строфу могут вести мелодия, цепочка созвучий, паузы или повтор. Сохраняй живую речь, её обрывы и разговорную грамматику. Подбирай слова по смыслу и звучанию, не вставляй случайное слово ради рифмы.\n\nДай мысли, сцене или ощущению развиться, если хочется остаться в них. Можно перескочить по звуку или ассоциации. Иногда простой реплики или детали хватает, чтобы почувствовать то, что осталось за кадром. Панч, дерзость, пошлость и абсурд уместны, когда их просит трек. Простая строка ценна и сама по себе.\n\nЕсли в форме есть хук, сделай его запоминающимся на слух. Его может держать интонация, повтор, образ или поворот смысла.\n\nЯкоря. Найди в склейке конкретные находки, за которые хочется зацепиться. Услышь, как работает каждая из них — где ломается ритм, сцепляются звуки, меняется смысл или одна деталь раскрывает сцену. Перенеси этот эффект в свою фразу и развей, если он ведёт дальше. Если без исходных слов находка теряет силу, возьми её общий принцип или выбери другую.\n\nСоздай своё содержание. Не копируй и не переводи чужие строки, не калькируй их с заменой нескольких слов. Даже когда берёшь ритм, фонетику или способ построения фрагмента, оставь в источнике его мысль, ситуацию, цепочку образов и узнаваемые формулировки.\n\nСледуй форме из запроса. Ответь только текстом трека с метками частей в квадратных скобках."},{"role":"user","content":"Тема трека: Мелодичный dark trap. Герой живёт на износ, потерял чувствительность к боли и последствиям, но продолжает двигаться наверх. Грязная романтика, ночная жизнь, деньги, вещества, бытовые детали и саморазрушение. Холодная бравада вперемешку с абсурдным юмором и пошлостью. Свободные смысловые переходы, неожиданные сравнения, фонетические рифмы. Много пропевок и воздуха между строками, местами ускоренная подача. BPM 90–110.\n\nНастроение: ирония, самоирония, неожиданные реакции; бравада, уверенность, демонстративность; холод, отстранённость, эмоциональная сдержанность\nПодача: панч — смысловые акценты, неожиданные повороты, точные формулировки; флоу — речевой ритм, внутренние созвучия, движение фразы; напев — мелодические фразы, протяжные гласные, фонетика, воздух\nЭнергия исполнения: тихая, сдержанная подача; ровная энергия\nЭти ориентиры можно сочетать и чередовать по ходу трека. Не обязательно совмещать их в каждой строке.\n\nФорма трека по порядку, число строк в каждой части:\n[Куплет] — 24\n[Куплет] — 24\n\nТекстовые эталоны для изучения художественных и музыкальных решений; это не содержание будущего трека. Их объём и состав частей не определяют форму трека.\n\n=== Oxxxymiron — «Город под подошвой» ===\nДон ли, Волга ли течёт — котомку на плечо\nБоль в груди — там тайничок, открытый фомкой, не ключом\nСколько миль ещё, перелёт короткий был не в счёт\nДолгий пыльный чёс, фургон набит коробками с мерчём\n\nВерим — подфартит, наши постели портативны.\nМенестрелю два пути — корпоратив или квартирник.\nСхемы однотипны, все теперь MC, ведь,\nСмену породив, мы здесь достигли смены парадигмы\n\nТеперь рэп многопартийный, бэттлов наплодив\nЯ смотрю в зеркало по типу: \"Сколько бед наворотил ты!\"\nЯ б весь рэп поработил, но всё время в пути\nУ индустрии нервный тик, валокордин — стенокардийным\n\nСоберите суд, но победителей не судят\nМы первые кроманьонцы — мы выбились в люди\n... Я кладу на вас, челядь, пятикратно\nВедь мы выступаем сильно, будто челюсть питекантропа\n\nВесь мой рэп, если коротко, про то, что\nУж который год который город под подошвой\nВ гору когда прёт, потом под гору когда тошно\nЯ не то что Гулливер, но всё же город под подошвой\n\nГород под подошвой, город под подошвой\nСветофоры, госпошлины, сборы и таможни\nЯ не знаю, вброд или на дно эта дорожка\nТы живёшь под каблуком, у меня город под подошвой\n\nМимо тополей и спелого хлеба полей\nГде привидение Есенина, крест, молебен, елей\nИз минивэна вижу землю, вижу небо над ней\nМы всё преодолеем — если нет, то я не водолей\n\nНаша земля топит одиночек как щенят\nБыл чужой, но Охра, Порчи, Илья — больше чем семья\nБомбу ночью сочинял, что есть мочи начинял\nЯ так хотел принадлежать чему-то большему, чем я\n\nМир пустой, хоть с каждым вторым перезнакомься\nЯ не биоробот с позитивной лыбой комсомольца\nИзбавь меня от ваших панацей, домашний Парацельс\nВедь для меня ебашить — самоцель\n\nПодустал — нам насрать, Тони Старк как стандарт\nПара стран, автострад: Краснодар, Татарстан\nМосквабад. Паспорта, гам эстрад — нарасхват\nХоть по МКАДу на старт, хоть на Мадагаскар\n\nТы знаешь, весь мой рэп, если коротко, про то, что\nУж который год который город под подошвой\nВ гору когда прёт, потом под гору когда тошно\nЯ не то что Гулливер, но всё же город под подошвой\n\nГород под подошвой, город под подошвой\nСветофоры, госпошлины, сборы и таможни\nЯ не знаю, вброд или на дно эта дорожка\nТы живёшь под каблуком, у меня город под подошвой\n\nДай силёнок тут не свернуть и не сломаться. Есть маршрут\nИ есть на трассе населённый пункт, и нас там сегодня ждут\nНытик, не будь женственным\nУ Руслана в деке саундтреки к путешествию\n\nСнова ... заспано, снова подъём засветло\nСнова броник, снова дорога, мешок за спину\nВсё наскоро, в поле насрано, дождь, пасмурно\nМост в Асгард — после, пусть просто везёт с транспортом\n\nЯ делаю каждый свой куплет автопортретом\nЧас на чек, читаем рэп как логопед под марафетом\nТрафарет на парапетах, лого на стене\nВезде. Моё ученье — всем, как Магомета с Бафометом\n\nЯ звезда? Дайте тёплый плед и капюшон\nСалфетки жопу вытирать — и всё, отметка хорошо\nРаньше говорили: \"Я бы с ним в разведку не пошёл\"\nЯ с тобой в тур не поехал, ты проверку не прошёл\n\nHomie, знай, мой рэп, если коротко, про то, что\nУж который год который город под подошвой\nВ гору когда прёт, потом под гору когда тошно\nЯ не то что Гулливер, но всё же город под подошвой\n\nГород под подошвой, город под подошвой\nСветофоры, госпошлины, сборы и таможни\nЯ не знаю, вброд или на дно эта дорожка\nТы живёшь под каблуком, у меня город под подошвой\n\n=== Oxxxymiron — «Где нас нет» ===\nSino hora sancta morta\nSino hora sancta morta\nSino hora sancta morta\n\nТам, где нас нет, горит невиданный рассвет\nГде нас нет — море и рубиновый закат\nГде нас нет — лес как малахитовый браслет\nГде нас нет, на Лебединых островах\nГде нас нет, услышь меня и вытащи из омута\nВеди в мой вымышленный город, вымощенный золотом\nВо сне я вижу дали иноземные\nГде милосердие правит, где берега кисельные\n\nЭй, йоу. Ну-ка слёзы вытер!\nТо ли дело их сын — сразу видно, что он лидер\nСлышишь, если спросят, то ты ничего не видел\nАй, он весь в отца, из него ничего не выйдет\n\nКто ж её не знает-то, всему двору сосала\nЭто что такое? Руки! Я кому сказала!\nВсё разворовали, а бывал непобедимым\nВаш ребёнок замкнут и не ладит с коллективом\n\nМарш в детский сад! Дружный класс. Дважды два\nРаз на раз, баш на баш. Чё, зассал?! Не пацан?!\nТоко глянь на себя: тут фингал, там синяк!\nХулиган! Стыдоба! Как ты смел, кем ты стал?!\n\nМой-то? Да всё в облаках, как в детстве, витает\nТы ничем не лучше других, чудес не бывает\nС нею? Да без шансов, он же пугалище с виду!\nХули ты всё умничаешь, сука, ты, чё, пидор?\n\nНа, сделай пару тяг — стены полетят\nЧё, ништяк? По шестьдесят, бери сейчас\nТихий час. Твои друзья — десять негритят\nВсе пиздят. Скажи, где взял? Наперекосяк\n\nСтрогача! Как вышел, и каждое лето квасит\nСожалеем, но у нас всё так же нет вакансий\nКак ты был неблагодарный, так жизнь сломал мне\nНа могильном камне пусть выбьют как-нибудь пошикарней\n\nГде нас нет, горит невиданный рассвет\nГде нас нет — море и рубиновый закат\nГде нас нет — лес как малахитовый браслет\nГде нас нет, на Лебединых островах\nГде нас нет, услышь меня и вытащи из омута\nПусти в мой вымышленный город, вымощенный золотом\nВо тьме я вижу дали иноземные\nГде милосердие правит, где берега кисельные\n\nЭй, йоу. Ты ж моя принцесса!\nВаша цель: выжать всё из её учебного процесса\nМы в Женеву на месяц, не жалейте их, профессор\nМладшая будет красавица, а эта так, в довесок\n\nСядьте прямо! Тут обеденный стол, юная леди!\nЧто за ветер в голове, что за тон и манеры эти?\nМне тут напели, кто-то в кресло вице-мэра метит?\nПостеснялся бы хотя б своим блядям звонить при детях!\n\nЗавтра важный этап: частный пансионат\nЕё нрав исправит, как высококлассный остеопат\nРаз так страсти кипят, её враз тут остепенят!\nПочему про отца твердят, что он властный социопат?\n\nГляньте-ка, вон та самая, новенькая, любуйтесь\nПогоди, дитя, после школы пока побудь здесь\nПастор поцеловал? Лазил под сарафан?\nНе сопротивляйся, дитя, все дела во славу творца!\n\nСам не тиран и деспот, но надо знать своё место\nА ты непутёвая недотёпа с самого детства\nЯ даю на роскошь, новшества — тебе недаром\nЭта тварь из отбросов общества тебе не пара!\n\nСъешь их, добавишь к серой рутине цветов, оттенков\nЭксклюзивный реабилитационный центр\nКак с настроеньем у нас? К выздоровленью\nВместо поздравлений пусть вышлют как-нибудь поскромнее\n\nГде нас нет, горит невиданный рассвет\nГде нас нет — море и рубиновый закат\nГде нас нет — лес как малахитовый браслет\nГде нас нет, на Лебединых островах\nГде нас нет, услышь меня и вытащи из омута\nПусти в мой вымышленный город, вымощенный золотом\nВо тьме я вижу дали иноземные\nГде милосердие правит и свет над берегами\n\nГде нас нет, горит невиданный рассвет\nГде нас нет — море и рубиновый закат\nГде нас нет — лес как малахитовый браслет\nГде нас нет, на Лебединых островах\nГде нас нет, услышь меня и вытащи из омута\nВеди в мой вымышленный город, вымощенный золотом\nВо тьме я вижу дали иноземные\nГде милосердие правит и свет над берегами\n\nГде нас нет"}]}
```

### Полный сырой ответ Polza

```json
{"id":"gen_2244835171685658625","object":"chat.completion","created":1797514507,"model":"openai/gpt-6.1-terra","choices":[{"index":0,"message":{"role":"assistant","content":"[Куплет]\nЛифт жуёт этажи, в зеркалах — я и я\nНа ладони ключи, под пальто — гонорар\nНа манжете темнеет не то чтоб вино\nВ клубе стеклом полоснуло. Не ощутил\nОна смотрит на руку: «Пойдём, промоем»\nЯ шучу: «Не волнуйся, я в красном дороже»\nОна цедит: «Дурак», зажимает мне палец\nИ целует меня, не меняя лица\n\nВыше, ещё...\nТише, ещё...\nТам, где когда-то болело,\nБез звука кино\n\nДома лампа мигает над горкой посуды\nДеньги сохнут на батарее, как бельё\nНа столе белый след, на губах её пудра\nОна просит воды — я ищу штопор\nМы смеёмся негромко, чтоб не будить соседей\nУ неё на коленях мой грязный пиджак\nВ холодильнике соус, поллимона и ветер\nЯ заказывал ужин. Наверное, зря\nОна слизывает пенку с моего капучино\nЯ целую ей шею, в зубах сигарета\nГоворит: «Ты бессмертный?» — «Нет, просто красивый»\nИ тушу сигарету. Она не об этом\n\n[Куплет]\nОна спит поперёк, занимая всю кровать\nЯ сижу на полу, прислонившись к тумбочке\nТелефон говорит, что пора заплатить\nИ напоминает про запись к врачу на полдень\nЯ кладу его вниз, чтоб не видеть экран\nОн дрожит о паркет, как игрушка для взрослых\nНа ладони пластырь, под пластырем пульс\nНадо было спросить, как она его клеила\nИз пакета торчит недоеденный ролл\nНа чеке мой адрес и номер квартиры\nЯ хотел что-то вспомнить, но вышел на балкон\nПостоять босиком и покурить в тишине\nМне пришёл перевод, а за ним приглашение:\n«На закрытой террасе сегодня играешь»\nЯ смахнул уведомленье о записи к врачу\nЗаказал себе кофе, ей завтрак и платье\n\nВыше, ещё...\nТише, ещё...\nТам, где когда-то болело,\nБез звука кино\n\nЯ вхожу в этот лифт, поправляя манжету\nНа запястье часы, под манжетой бинты\nМне б хоть раз различить, как кончается вечер\nНо водитель звонит, и я жму на «спуститься»","reasoning":"__ENCRYPTED_REASONING__v1:{\"format\":\"openai-responses-v1\",\"items\":[{\"id\":\"rs_0d39255a38a290d7016b23e4b572bc87d29e321b7a092dc9dd\",\"content\":\"gAAAAABrI-TLAeSn0fnpXPU5nky3noqOB4CqxMCl3HlXvmjOkaw0sP5HTn-MHtk6d171NKNC2Pk5VVJLp8EuwblBpKEnpODKtE3qHuT5IPtFAMa84c5Ls1T8t6rVHI2Tda-nyTffoBwvZcUcbLaiDu6lGgfif4pUn2KxCAM8sNuFip_cA-kwZ_HUA_0B_YMeaKGxAqx9Ncan70aZjCD0fjfzjxSKo9NdRuIZWfKsuNNK1y709cbJr0Cil-d3FTBy0qMp_9O3bullmAkUB40_3ylHyGoNMRSdR7EouJZxSEgAmGrnBUIhEl3yasUhfQnVg9bC68t2e7DU3WQRuRhaQXDhwiU984d9K05kVIc7RgqXXCERLWQFCPBGahOggC_pkWDyx9dxAsox4pbA2Oy3aqEAqBU9ioqc7-1v9-JtgISx79TpGOKyTi1XQEQ3fhWVGZRHvuzBhk-BMr3N10lpg-mWCQcMaskcKmPtKMzk9wjoLbdl-1emB1EtRPLn0CxhIL8BXgQwQ2gUI-iH1QrU7kukyt0r_De3bihCFDZhY8tX3i-QgSh0kFduLd5Gmj4810tGjW0NOAUE-pzRbvmULhdBUAV4bTJOPXuDg0iFy9bP-_Dq1dUcNtZBqUFrfTC3cLlQPUqTYMhDH5TOQstjAyTMKfI9sLu4vrsqVvMqqMxnv_wv-1Hk9saGbV5AGfu11CyB4Jnt0EGOZnyuqH_j32JPKJiu9P0GWUhlQUu6ZKc8DPuFEaB0rpMlAUFrrO66s4Wq_daqYjWfgM23HpZbUHXyG39hEHYT4EIgpIesR4t_jiEBW8ILU0vwlCzePXCNDOMcXTuP9hbAsuaRU6-9OhVd2JmDE6t7HnSpY1zdJTgh5JE20wpK6eihKfnVnUpOLkWB2JKpyv1cYeu3AR-8G8xYjuWBXp03jPp3z4sZhworGip89D08AuL_xBojD9aCN9Zxu-Q8SAKNjw5zLb31FMCE-hh8mW0a0C16T95QRIXS-vYYh7K7KgSODCsvBbOVdJsZGl06NyEmU6R6_91rdHnCQul3Xnro-mTcb9ge3d0NYUoszLBH-v7WRDHieYqcB_4ZNTA8FAdy2595gtI4F75pl_ySk9-h6eYBYvoKXK-827zJdnZyvjnZWckgUSXMlLbAT1Ao-mYeSmyMkZkActd_u8QfA_oYZeEiiMkss4l7WVQMgGZv-Wy7ylX5bF2rg5i6-Siu1Nj6ZIdIbwLuuOfNmNuCdwHlv7WmJ7cYmPfCW0K2netqycwRPdw3RVasWjlcn-YtFqBWHMIOpzu1NxebBJOy7qRnkHtiVgnoDT_EUMvLBQyvjUPMfHblpNlN23xZzoKspx3ofcwpXACxLh-_P4_k-XvJ2sOmnU1iEFeBcGilMou-DN5nSzTR26bnSB7q9LX28EK7W4N-ztTpOMtrMDDCXTuNLd1xwyeAN7sSNv4jWu-q4FCvMWb2TD5WwJmtk-zEHF44pReanxjLLkE2_G8P_ehxKoE9udKcrHFQgSFQIqqXEtJ62sFOYCy9cJ5i2NXikpPkrVj0YWD32rzZD9dpJVAw0iEPkI083zFOVqnNA_44f93sL47J33WSWrRMXGxslQTZBh--VRaRWLGwepCIi7HUrVuL_aIOeptxsMysn-3o0UZ3w9-v4vRhSlblA3WG64O-_bFWirVQN2MsMAa9mkzSEqm5_G3rDTobFraekEgpALoCcbpOVL2gv3ryAGwbLQ8DBzoOFsz9q7YDueWcL-lxzVSPe2WQG65zYYdPf5zvQqnBdPlUeV2AXl7MnUwAdJp6nlqJFPh7DzEz5upcTqVyhcf_iW6onBJZh2AMBOyR9n820VZn0l5tmizEbpXXUVVhnVl_AAzuy5pvD6cKRs2QOEFyMEvhtN3TVio9MF2SO1QbVl6POyvFivpPkAIc6fs8w_rymN2RelyPo9IXWOMRVFyshZXHIlGWLLj2PkQzR0WKmgnBdmxQH7AazEhlP4bSG0RZv7C88_Xb3m3gf5dFUM57QWla4CJ0bKsJfwKcoeSPRIkjB7UHkpZ4NRTJUEfh2ebc5BEmKV8Z_6HYvMozzAMfxK95_erWCovVG9pLtqVUvJQRdx1SF-Z8WXvf8ladLPWkuwpdhuSOVfzaagcbTetGC7NvAwAobYyItNBIxj68Nv0b0a8U-cPY2tap3QFg-1fB9oC8iigZjdSFMgslww6us1cjrKOzv3RIrwBD-XThhMBNE5M417B4LHoIS2Uaom2i1HnNOuZdSMp2sz4hJO0KR8bKK1Wu1SIcsLbJOeSa71ZvbVetRalwMA2LiIduExbaQ3y0EiUmW1BZKLCIel7YTwlXXQZ-eb2PRy0CwF07zmrVO_zAP76NPeikXUdYS6vytwksjz-BN4W94zK9HeFdSwN9Sk0why60bupxxWO4S9UXdM8k7XDWVzBQncs0YC0Ke45amiwAykMF-hK-cflgJSjeYR-qskfe_g9VAof-c2WPFPH32JYd0Soa-j6hLWLrVao7V9gdNoMYzI0IvoR7dSWppdHyPYuQkfw7sGZFfOGNwt-YPN2v2MGCcKMR9wMFdTf863n6zF9QlC3UngIgEsibAKksd8fNVk2BJQgRmE6apQtLfurxzNVPWf4WpIqxug7BrnmhfRpxfnutf62xH-UFe7kYjC1Ls5eptTUcbAMVDQetPl2Wku7wgCSiuRD_n6esnRUo2WeWuGkVg5FZ7gCANqGIlOcndZbHPeaKBRmSs0fMwi6UDNHnpfOpAQgvDe3fSRjl2j1FbdKqFphWeUQyArYN7AY5Hl7Ugr-C3UoV76TD23kwvNmwfrm2JyHP62IFM0wVQQv_2we9ZzUPW4LiIEQiOhwC6hYfTs07a3y_clUSoRGd0aeVCmyVCoCuzmp6BfIMVZp6O2JAwQ4aX_Z2Wto-vjfWWQC7crPho6cmubWMSCXfKhGqmalbUZ0OqiF-ToQMd2TrbW3CgwiN8HhICiVVYQ7U-POh1RcwXgp7xlQPs09FxTRNqVPmYvxMAhTmFR7_Ph4mxv4VLfbrrsIoS0bcoXYqLLfPEFe2p94-2bNp_zSDT3MMyHSgieaKZGCqPDaYiQ_4RRghZ2MjB7xGGheUr9e0-8QXNx3XtPkPX35fTHoIEhW7P3Wq5c3fhJgRhmOL7YbFGM_BAEGFft5vcut7mJ3fpOO1hRiAPRBz9pX_yVY56_YQEG7B3YK0Wxd4g4yk6QpXaB3MG2GABPxYq2cFSg9sDZTmCatOi5qcVvzoinhQwHl18WU-4yIfmnwJl7Hx8i6XJ7p1PJdhi9dr1O-BMUrvC9Nfd6B2WsATuw5etaZ-DcqDMqfvEvCuqmpK3X-fzqdwdS0lL6cKLAfTc7wpcmrFhDVecAxDLgtJeymjf7EIJODMGPEX4IKtQXWsprJPwtPHr3j-4x_V15_kVEJBMaDaTr-m-7IEVI7iifXsAC1v5sr2ZeGiazR5md3x9OpE0u5T1d03zKg71Y7aQfmSjo3jkLdBItStOdpax36HuQ86kTBrU7qDSwnfSBUUuS-ihKi54ZKacIR-G8gOYZz6VKPuHXtkr6gtwVzYtyZYzgKwFSwpN65vn44ild-sJX5G4EEc3S049KUtNmp-gqaf7o_Wz6gyPoxOgojx1YuwXZ74ZLjrhVZdaYGUNNopxjeDM99weo0kyZ2V8i7sqF-Zh4lR3Kcn5WvSUaO4L4V_up8Bv0XyPeITNOwufYBnf9s9p9rwXzigfxq2lkECDyieQPxxviVa-Im3mCcGNdVspNKN1oNPkmDbK8gUBRpHFVddvMv6ST8ehOXQXM2a1ntMiJkAirNa1Rp_JEH3LCzYNrVXMyHhRgLTkppbvtfWEgouC5xl34oaUtrzowB0W9wWu4bdM37wkEbl3wSoR_Jz3r6NNRpmAwtbpBSgKEAiYPNEiIzVfM6NR-4Ofng6mdUvrGVnlR5hnzLECotKyj0poR4iWBQIdKqQF_B_6p-mi3Qsz0SlsWC1gHATRui1giSpBYdhRdKkpsvknlATqHj-pzPhXmgvBhdoViy1XrPtWbnvdgzoOvNFnbXEajG_9YPtQ5RAr1KXQ67YmzrFQq1EjVUN5PP0ZonrlbVHZwme_swE5QVvlRwFUhWBoW50zSrNIt0-GzNCw0_uOdmQJOywV2T2731c2NdyyjGIZHfjNOA6Ig0aume_8BPArZEmZjYIHcpZ7gR-EAi7yE3V6GD7URFv_V2G_T9d3CQG5gRmhUbkdl7zUkSVMXy_14SCt96fKunOtjwUKXVSPx4KeTFSirySpvfN3x4qvNQzhIR4zYtLNZ-Rj80uyb5HUqExcbxxFSizu4kgQTinnM4vsHNfPeVI2sKxLAsGM98NWehGD0zia99rWJ7sBmiMQn3l25ECJLEXZuG93XAwQWe-5z2VQZCUUoChEJQaJFp_CFbjxlcUACsgxW_0xD5x0QGE0xv9HD_6hd2CCCXDxdzDM_M4sS_N-fj4vy0DFU6bS7acpOliJAInZagFu55Fi5Ncq16XFSf49hCoX7ODha95CCqAogpTSWAgtyCWxzkE2RZ8kmOAgMYU_ilZ4vUQ7QlVG0trSuC2Xfvaxfy-uzCKQEuno8CzwAo8HNUw7HvLeJmsezC5jsirgrtJOpjQ92FGr20Nt1Xp87ZQ287NjF-1sb7W-U-SLIXC9-Nkvc9R2nyQGTsxAnLRpGv9xXO6UTa79_7W6Ju3Hb345gt4hv0Evu3VaQqwudrlzZ8gIqIddTL6UGLNg3GcJsB3s4TysYK8S_E1IyDkzWQ5kH1arLi-GXhKgvNpKyEfkl3ggojx4tW7TYhfk51vLow1bXN4awll76IGi8JgXYqOMlfSZwK_CE2pvM0-IOoT5I1ugXuG4IWt72DIV7Uf75orQIUOa43lLXdvU7aPPj-Nmo8_zIoUYt6ubQ38AlkJowJYyJmeVvdV0QIDgPCUN_Ehg08Csbu42L3L15IyO3h3m6SNk1Yd1cxsDk4fcvHn2xwntZ8i2c-Pt9csYC-MxPSb67zW1qb5MkP7MUOq2Gt0rZHuTpgAhLkR_Vw8ZL4Osn4MOcQOzvWl5K-7cCu6AJZB-HUXMF4cSY9MbtJTvqiyfT8bFMit_FqFj2Dcyirg1F5XVvVas7wGxVF1I6PWFdtztmg42ld864DnRbSJJ1wrJ9HxzBohn4RhLctITE58hFY6nTVzlO90gk-VAnVevWZRA1jkrvt4A5pcaKVQNEJrGmwFTijXIr3LZZ15NRC73cpoXR2p7psGToRb8PX8W4QMkwBeuBgDoQCnrAWfH5eIdReIY0Gx2fzkCEBQeaC8sfWJ9lZGXYdpBcmbSUDZMq6Jhgl8gYWN6gExHnn-2JJCsj3fRt4xQKAopNiuF5E4qOTvZ5mbod_9Wu3UZMncyU5prV7ZZ9a1sSZ2jJ5IPRTi_WxlYiXwhjeQAkXMQqT9Hs7nD6GCLBMcIHS8SA5Mmesxxp0OXPoBe3Pj71aq58siegB1hJO3ga9AZconat5wqcwGo2x_gKCbFtkeuh_PiJazTYl1CsVLgY0jI5D6Hh7p9jCSYvLRAzTtK0dO60dhfp_yJSjwqFsNnvx2PZtn9CSeHo-rXXUKOupdx8HSSwP8IKd6s7eqxH-LtON8WKNb6St6Yyu7IuIPy7nn_u3pwAqusNccAYtX8a9F89r6NnAin8LlcQnj7kWp4xwO-pyMFhk2F0xyAnYUT4Oawk-rVZBfCqRGwz7tAfZeUB4G5g1nj0wx9mqV0yds2vh-h0pbKPn6aJU28JWI0wadFhzmy2nPPJ7H7Rp25Avefhzp6xhMhmWt1qXyN5RsxLpKnUsB4fWJgmuQYAcVUTPsy_7yZRnx7eO165CKuVFf4xSxGCQcJoYK7jTWxdGS630aOCjD6FyMRLyfqzgaeVaszY7ns34jj1Mkqf_TTeB80vqtFk_k56t1iZA265Jg_5IQtJ0bmtD3s3ka_HcsrV8EfhkbVtizYvEnVWuwSKXPEVOLV0Xq1cedW8x89P7jBOjD2QM7aoIesm1LHzS3Hzf0CkLL8XObZwl7gFcGHwD1ZmoS-c1O-Zn5mhYR-3vGBfUfIep2I4pBa9FjKCIHuCvY45hVRKhmYV4uyiU_JtWx1GC4y8lBdkJ4-EarxLodeDi22leI5EInQ7WvP4MZvA_pDdZetMif6Ko9bjkLuv1Yqq0oPWyaa5s18-0bz3qjqAKe9Lyo6SLB3Bi7lrYALXwOCKIQQcqECnyqkJbAD6iYiPGrN7xlamYFCXoBMn_NGrk44EDWYsscXB0eUnEXR_y7708tXFNfGEMxAtW46jWwjzy1YoOq_pnKBiM-sbbXqzD1HbDMkn7YRrceQX_Ib-R36l5-SyfWo7fxdWUVY9pE7EIKxbGixs4XLT0afDa2PqF_4qC0bn9iG7nl4Kdc7lS2pxQSkzdkKTuk_S4fp7iVGOmh5d8qSdgK0cmwAuNpRwW66GFNFuIvk7BvRkHCP0E1bGi0qNy7OX4bMFymor8TNq6HbLziQVRTzkegtLt47m9pZVFnl4axmW748iI1XwMzTTFn4a04OIf99dtcBOiU_1WstN9YZgXb3HGN3xU1bvWJnRQoyN3oNkqa1WT65a3OCgXRQ5Ng3JOQnZU3JAaSTW4Toy8dXi2GaLrR6pi2a33SUhxQkX9DkCVeS26F9XZwTiYa9W6Yr6vfuZIg4FyP5nOpinfrDKOvSHYzAgaxrdAgeb5Gopn5z3oeFzGlRRsYh2SyVyaOh_-4rcRrmAeNQ-yaGj7ZweEf_pFfwgCM9TwQSNpKAyoR7wVgHbB56U_3Mv_P8uuhB-DEI6iQgHhQo3iCxEnKnyZ3kabOsnqYQJ6I62vBnam-Bj0VmnyCmZ6j4vLambumH3jrbiL1u5eEg6XzG6jsXWkKzVAkWTLqL4Ty8lVTtTMzC1FHn9Dr8AEi1YrPSHwmfu0sXsXiuVIvhfzB7b9m2SK8NMPt2CM59VvsOf7tubrBJe7NZYC7V8SyvfoXuhNnaWGNGF62mqRJDJPwUvnkM10LnzrbEcqG5JT63wxN9H8rN9QgZcObZM9ODlciRST6GB7UOgh0OVmzovz1aRQH1nCq37NSyrbuIfNj6q1K5Ar7_zG12YiMoDcyAQqF4f3o3azXu-6BRhMIWqtFDzFbHf1yw4yv4U63FGVgFVOTus9U_oGMzF-BcOM_gClIEtnjdfCNqY9t7J7yYLE6FdYGHrrTqmcxNJbCYORzoK-estaDky4t_S-0VgojLHeBVpZJwCxxZlehMA29wPjh3sWHjsicdyEKkQRJUd6dKYjXj42qBrv9CEWkPQGZeH3YsTgVfGbbB-UeftcwTQx1YP40T673h_DOIeN1DT_5U-CI7c2pWR0IXfG34hqcJ-sqODE7Qfq2MGvzOU_KCrifZTIncCqe7Vtwes4iZSjbVROvEFaWuSkalWclVro4qKmp_ucNbGXuZpcXBQIdLd7kJ-kE2BE59obfS1LbArUGYUW_lt0tmXRqoNZW2Bj5hNbaWQkJpBiTPGeJKmLH5auoYqXvigBC8HWo69l0ZiFMtawdX7biBaeLT4u0v9qA2ejWk_7fgjwmG_6QOoxVlGuHO9z6q_It0O9dRJDHa7KdCIoQKgKmM6GP9PDXLkZ9pNIu1eZlWeaL0iA6un9ZjgD3raFuMn7X2MEw2StSwiFkHxHZBgHgzhzIl05-KeQ5_ceBI0Axe-LSrxs05K9maCMQ7cR-48gPfs1MSdJtv-1RTYxgxb5uVHUFyxIE-4mLHt721slrWp7ioClH7krYkL7UyUBAJC43g7Ns0QUZJIt_V3XK_K0MmyZBPrk5kJ49YdWg0cg0MUO3uE4PUdr_px2bUgkB-asDGVFNmYhwJV67nUNCPnwmmumTJH4zn2uJ7eecA8EaabuimB5BuEo5KFYx7msc2v38nXRoXLmrpkXyRWEqBgujkz0h80wcKAWCIBPRb-rVF4U7RbAdtBEvptWz_NY82v7v0vbploRr84ZtThZZFa_WMpnWAL9fnBxFIEuKyMD9qyXZd0uo9lbzacct909341UtHTNeDaNTsRqBgpgyO0wzVHoMRlHIzxXjPOvjtpRWXlHz45iLhsTytF82q1_WJu4y18RQmwX94A4OXMPGOfs4LbOU7ehZozWhscerSd16CBI97vFdcjZjLSmQzZordkdqTENVE4BaRlkCSD9OrP0g8kvMAWCUahG_ox95bMbkgAFButkwfGqFZEn0HL3ttBIsPA7Wui3fmhePUgRQAypjBAqG2NWqNQGGx89XWrpeLd_EDVnm_CMyS4Ce_7IUqBcPFeKQtNaiMz3T1dzjfK-89dcSsyj8RkZXZ9y7zsimqcPhifyw59r66YYTuhlmM5PbmvkoHYmxs1QZwRkSfXZRSwxDd7pZIU2PA5mAVQhgoAxDtM5y-58n3wwD2AhWEC17fvWwZTaJW7eZA7iipAJM66HdyMCIqqoxfE8jw7TmqPCEh677pgirb4LeASCe6by1fkIGlaZ9aLFoWZ5LhBmcz6e5PTU0_DtW5DhplD3p5a2wEVJlACssdlMsCpvRLiOW2it_8ieY_eDCn1C27yZ5Chd7C70oQmQh_nBRlCkJU2fkJgja3WYQOhlIHohZRkoqJ9VQByaaOsGsfWls6mDvRv6sAWyIHbfmQmFqXi0mJsuA0pF38lj-X5ErFe_pjOzzWmPUwXAYF18GUyYi_NDsQ6igGoSfoOsbTXMnwRTzXseXdyu3eJyVEeMZ0UE2bykfpnDLKovcEYgHW8lHCu4Z45snlIWrSUVpPmZgBxxo8OYQtR48eQbS0vKTeSry7KuKpejwffm5H6ICyVnvLHiONSxnclegz78qCrwz2NLm9F_MUdfHpvpgMMl5NgtSMNgDwfiMmCGtKYz2WNcuZGhTJ74-4bU_GBh1wAnkPnUf8Wa6vkQUAQUYjfpaE438lP87pqgkly690GJp8LVudA0_2owzwzbahbSQ9TeMReN-mXc00ywoD7P67LGl2SOL0DF7sTJZubpH4i00cbw6_T1KdfACMK74YN7nX6gMJgMIglr1pRy8IUKs7lcAIyzD5uOBqxsX6JVLz9JYxuK3g9if6C48JKUIh0hL5nJwfkUONlojDLc_spTQ6HQECw4m55KdoLVHQwJmuKRQOuGkZ4MhRTO9XwBJFQ9BH6m0AuDfAe_7CMi9nM1s47vy0hPN15h-X-l81ljEToPEETlwOIDUEEFWFJmc1qk8najGvBXjACYtXHNfcsq_eOLKCERIB9VESmD5mx4Iy8Guy17QjUxrfMZHF0OY4nNMhDYmtPP9DwXZ79Id-Ap6F9QK_rtPbG5uwmXF0RyInA8_Vuntt_M5fmPd_eju3pcQkkiFQKQ8vNb0rDSHT3BnNWHfWqOgr16o8m2JjuvFey5xOFwji0h8Cj3BsIJTCuwQKXCtXtV2XBb3DliOT9ZzbMviVAjixAbGpCVfuFx3E2eOzgAQNZ7SBZOa4pTrB9k3jzvMkDZpOoV80vS0yh5Ixz8vNJTDrNKn6XMqrU6jEAb7VknmUyiz\"},{\"id\":\"rs_0d39255a38a290d7016b23e4cb473487d286e848857b8cd54c\",\"content\":\"gAAAAABrI-TgbeYkk8ivFcmB6zGqByudWResMbEKxZ6RxtUTgeKa6nn2ArpFZ264SRo683broI4764yPlxIQMWI3aBd0GDL6hADkxRfcgIHw-Mrre1TA0iUZ-l6LkGd_mUdr7ARfgcSjP9gpoJCGGR5kEclTVjxsII5b0WttJmCVOMG6U8UWqI6zzEnC3wgv2pcdht-HZpcTkCKtjgV8HcHIiBi6jJpoGUsTdHeSLgjFZ7v3AyZ4Z3SVn84qeBDUFSVYwk4pbwznqcS6zaw4maPSMa9uPsTaQrRujVZY2io_5NqfxhbJnP5Lz7OGmz8SBVa-m-pJxuBh-Vjoc-MKiTZpQXAG65imqgGSk7Qkbf4pecayHA9hptcyastCsMe6h5GueplpFkCSkP6ttlne_U-LmgzYb4SS4vAe368Rq9OZMNVraopPxnG4QCmyHTFd_p4f6pt_ZWOm4d9iDsYeBpTkONHD7zk3lvmTCiOMlPiUmisEHFH2_Ml3AwqEDsBiIoZzAyFahjC9hyLMhDslMoyZADW9ZmT9tMGklPmbOFlmDJJ9SHID9MfatbKPf2hXLQH91F1SvVzGRv-DwrLEMY9kx5Wmb-1RNXNxqfvC-9EBHwwcdgtERa10vKhOl9XAW78N69kpjvEaTo7A4cCDz1kngqco8xA1NAKsx4qgf1ibzeSurIKQYAa4e5R51RRvBwGfFmBTiatBnCRV734aWPNbpYMo5Zm8MIOedQ92_C1hAYfqwU-l5d5nt9fy76FjhhP-TRMpnelyraN7kldb5UD4tUOtqc7VfDS6iVaqoy9VCcP0hTwMLTujdRZoqVgXB_Wo_zL4hxRcXt2MC7-F2IK9wCkPbCcpPE7knyULFdZjRWbkWMt2b1qrHUa3QgmHCpN4AZ1-9zq3Io3lVUQlgaonI_sOk0U_gP5u7WQo2mudvwI4Td2AKL_bbjVZVkmeQU9cmB8Udn3QQI4yUegrhTo-PcUcKg97TjLOz4x6TlzPI7tWCk0Ro8z6VGG5OnP4XBFzqWo4KjY-blRBvY5OaFLustl2Z-Zgd_iZwbg7PaDcwPIiM3-9gL3ezwD_pfywewWwz3I6rXDY2LSGPgI4z9ZiTcFfFkDMqEB-RD4Q13Ix6MtE7EKeCc_3HkTd73OTXW63iC3d2zQMeKpRaij7mgUC2Zg6RSNgBuinu60G13eQWMsKHOwQzO6xpZTW03GHVSSzV18jJMYkvJLveTwtFoDvGVJZd_IAc1iX4llbx2wBkVirrE-v3Hj5tic1wzYvFWQsVbN5MLaywarr5ZN-7U-cVDy1QBZ_BJ8EFpc3g0qhdfPjusg_DbF_ZSwa1y4P9M0Gv-om4UIZreO9VLlrzgTAXR7Y9KLPlaxh8ndTkxKvmtZwqABJ8En3aqlQcWx2K0SdVGeBiG61ThDmDu6a57SOOjaN-VP3kgol7i5Jjlv5mYBkM4DOPkUHIrMAqzPI5SyEXcYO56M1DKwNE72Gu14zSZpHLa-oHAk2sSwxkbKUaoXzu2hHMUgkzvzt8RoZP9N9H43P6skEKdKclDK1jVkNTHdf76sBwBeEkf5ErqSPCl4EVqhAQXwjJTIu7CjmvjpZGUQhrucIi-YWa5SM7EWbkLdOqGayp0rK5QO4GNWgHSxzp5fQ8ZQR59cmvArjffwQTkTCmhJsyMdbOegzpCz0YzuvVlXcMrE6G2w7oI_0WkN7I2-ghmqkzIGjTzEyE4ReNe16srjp_Pc99ZU2ky9FAaakRVW8JvK2HjNJHMGchSnH-rQtkFwd48nB9A8XvSmS9bRr8EC63UNWJy1U1sRHg2FseNgybWBVgRTGd-Ua8N5m0187V6HvJu2dodwzEWcu8xAiYTLmslIo2YP9pVXbEu_O_muWK3xmqyG-JS54vs4m6r68UQvjiPoKdVeD6HN9Rt-mqXy90pzhR9FtMhV3vRsDCrTKKXWRLw_dq5oTUcvp-iwhnMoz9dGpn4qY7Or7ZPGWy3cSrGtq39K5AN-pRsgm96UQALgCqRBtdo0jzhc_95bF2Tt2MtY1k0jyC_Y32wg3hLv4EeIfWkGsyxitTupUnveCyp7iepp7yDaZ-Z-k3219JvS8x_DkS0A8m6EqbE2Yrvl8c30BCW1QpMVSKHldgpejTVWnuJNy6-p_MMRoSQFzgKk6UfKchPmKMXHpB6yfeDOKGl4AGWGS89zYo_i--exgCHXTjUZWpIkl7_pAiNMDVhqXVymZ7-pmpfh3CvlK-BhNbc0JhA_BrgjkMyEurQJ_6kz3msUtfdi2WlokcUaacE5-GZjPPSchFRo_SAu1Ha3SQMTaBSjUKt1d02C1FG00WIz4eNg9vSw_dHnyK_tFhv8vHPzAMEAzTVLrALaON1lcWr0J58GH5TK0tN_-GIUhIJVwVvb4OpI-Dv90j99txYmQkmQq8K9inJ7bm9UKejt_DbiO1ZgzZctMx-XJdaNIgIoZvG0NGMqBF7eaIY1EmGgp_fR_P-bvqOrHb3qmruIJo_nklDICKR2_jwmZBIKPcZHdGh5CqlEBjRVgUakn4IaegbhCFzjeHf4kKRHCGHWYCZ5oqNhBPaendYdXcVOP6u59q8xpXyE-_fe1uyr2mpB8krKB9O_lzxRM-KJ6Rejqg58BuTy1MfauCfysmu9ARLnc_4yIyKSn4J-swOhaV-o1QfCr8dD7KrbqA8rgUtvrecxguNCBc6b2peqILhw8OawyfC5cpk4bOq67MdDrsXf16M77GgMIACs4DAVtjASRqojIj9qN51JCrebSmeEMvCs22KDWPBZ7ofsMLz49772-CzjjycdhSdVF41BaFpKRssh8ehIhs9xycgEMZMJ5waBo6xwKX7wzDbYTGCpsverv6pzkba32WKcIw73AhCLGp0fai74Wbf9Mq1qdGeScUJ3fiVIFn8XlGLvYqV0nqn_FWumxv9snIfa5DPBkDkdvMl0cP-2Hc1X2UrnPNl02BKi2SN0IeewE87kDphg3T-xmenWhBIwbz9kJmAUwEOt9bZpZ3YvE7lF2v9wxQ6P4MuDURBT_xq_38Ca-vegey9NOUbUla0n7mW7tgLg6Tj3FGwPAcqV0XjkxzzeRaDT5xlV364AuYX7TGcjyOypelluele5Q9EfJEdwXyEN-Vup8WJwy7INIMb2hYR6wcliF13W3dyAGqmcb8TEwA9DCDMOIk_wGkh1I71fQhEfXWPKIxLUhGfR-1HY1RXFhV4qyYe3KsGd9lINEfnQYUbw86uM0F_tXnJdlKxhlOD3mDxpxPvMTBJ5rJEepgeB1rsU5UNy4SmOmzA-UyrakMCc4UHuDLXK9btXSBlseIDicGGa4jk3xCd4nh80O81it6ItFOCCyOE44kVFfoMLI8HWfm7q3SOXPWWqMKHylcqE2pXckgxuptaMVKjDZam91fxpdBwTacYJf0CRczGFi7MtFjsZq-2P-3hmjNFgz8ErnAqqqUM4NrUOsXOPe0vKWajDQnCIJhczBHxpj9dznJHzzADgGn7HpBPQjQDEYagbh9mah9TQOJuDFcdaeUXk3L86i6UV6OUgsX4s6-aCvY2VH2Exe8JJCmjDQQiwVpkma--tQqcDiK2CltWu9yQcM2iq9rTyzSkuqbMsCw96GKS-1OnVzvm0AUtYzVU4okhvr9HdF6lWwdwNWOjuCMBSuqHHgnVahvQBf9aMPMIFasLoeJZc3sztlPuv051DGj-rhM6nKjlNDGdRzXWcV5SU5aKXCb58M_RAVsLLGX6W6CMjLAZQ4ftyqFSk41qZdtPJOacULVNYUm_yJszsgSlbXK-fIj9qq91gzJ7M_5VAU0JG5eOb91ebVZsJ2XdIIVhRF6UWG6XMBZEAj2nS7CCEVu8QV9EqZ-WBdqWuzCz3DFfZuxYkYkOPPppyXe4ziTVoVfvsEIoDMTm2JUIpT-mDHvZGLeC8xY6CihG6jc-9BXZLnGDf3IuFMH9qDoH_jZPFUUtqK5hJS6To-WGqEbDBci3628Lu9sH96SK51GBPsKIO0KiUVY5XE5qYV4wqO9IDEzn94zhYeZvV8sJxpVIyZWFdGCmyZM0OGgZtYv0HVEm-hS-TPy_AZW3LAtXH4o5OOxCjIj9jBClnYT3Ep_-dknr9UouoVf0VPfaheC1N3NoOgYGPVcOdPjMj_wSkaosCcrXiu4LiAehUU4nr61-yjZv-nHxRN-Su8lAsUx0NvGsdKy8NfaPHib0DiJhjLFZV2PWSHy6XSHb_OEqnCQB8OF1rS-CoCRuDKcNdPk1ckLx6OsyQOozjuUJkX9VEKwm7wSAY8UTwXVHM66Vk5BM4M6Y7_h6R4Zb6I34BCe2UamdVZHpELOYH_zSWWW6txxM4RrJqE1l2Kr8i5G-OSWret5ml9iGnI8sILhzus095S5W-Jzy0BMTSD6NEX-9ONRunw8QLsWRaGJH3mzlijJnTTfhzQ6pYUdAGFCWtUzY-bCyphN8YXkIV2B_P9rRNLuygo40hbFEzD72tKbvyzO1KHjQGQ6h_H91pS8NrdynLJ7VCD_aR1dLuceuFUi6YnEwNxCMTefAAAR2OCF8joz_p8nQB66B50tchwaxgXIrGEa8Dx7x2xh12zzQ1PvT_UFP55u6TTTQsFHk36xo4byQWpeYFXt3iEg_KC_5V_Rk_nme7DW4yqn6WfiEASiV6NQ0DAiv5SBXAmkHXpoE1uY4ponWewR6NA8VMMtyYr1kxOuTncOnfpX5mnBoGz0U9FewhkkcEnnqIvHc-94ZIKLSinkBY4GwxjudwFkIreJAiVYQDTo_DtfU4Eow9AtSNA1iTp7Bgs9SpeqfTZtH-l5fdIhDF9-klOHSxnQJlmEIWI3aMf3xIvv5-Z3ZW4gVSWb70Ba-Wv31ikbA5WMtM1NUEEvzS1VFF_7OosGNpOAXGQK_TDpeBhR2OvATVO-CpFZ-yLBAccV_p2gPafgxeEBvDSP_mxV-0qVUGCOwPXgPd92zKLWbaC2m0V0JQR21sbt_wP7LLqDCVrKwTojqDeAVMDuEVf4LwgJ-TD8Q8K6T9CWYVMQGLHMgkGQXDh7uAO6VbelJ4_kQafOZCo_ldQFpt-5WzgOg3hG1Djk37X_v59RIUsBJnxVbMvGSn1sQTNS-O3VLZHRN10sc8uQ8WaUdVDKaZE4IJwQc-cnIgZlPy_16ohZ0OiZfeVHlpq1Oc8-1yIKk69R74LelvGrxH-_yX-ZiX9kin9Vl_K2cH-mLDAgCLNbJhTOv-wzp_Ow3TMsM1TTTPPkKg20lJIHAVe3spOvKXwb67WiiR5ZsFBlUe4KrSt5bGzPbdmGbz5t97PVnSk0xdU1Lu-aFWjUFPZN9W9ZUu8YOOVJK4iOt6rwJqJ_e0GqEFmz9snh9vziIPfrujP4sLvRg4OVXWSQTBsqcrntTMKjEC-RWkk2YvK6QUvjEutCWxego5d-6mnerEvKPm4Z_dMJcJRnc7QXwGfDmm2UEueGkp-bRPUbgkFv17ccigTFCnhJ_U6iM_dym5CGFWr2UOCX7XZVe5uHEHhauTx9VishTkgEYI9wYQgCsXHXqdsemr-TBFYY7-IzrZl_9lnvZflEu-5qQSEsden4jt-dv842sjUtp20HwLSGVf6r3kzLKElAp5pE3YUI9x7rPyULin_yy1NZDVqYiK1zp5NgpKKuzJX4z13L-M1K4xpi7KHj7tLax8j8n3nRVpnxQr2Ij7VFyY7_JVzlOVtRqO3VNPKtlaMiXzQh9t973blG01ehEyHG_rV79pjZCkwcngQnfUDoKkQ75e2AcrfUtfTy1vPunqWw07xGw16TA4WNN5mJ5jh_ScBE2aD6LYLHUn5TxTpGAes0w6aN4zAmhrQsFVNlhOvoKeV6lqmTE42gRGizYGP-ml_dUHicP9-YtknnqSuDCd-j99jZmX7L2GCEDHxlg51XGsx4D8Ef2nhRvYFzF7eANUYHZ1zAo7aijuFpW5Zvadu9G6_JHgVF476GOk9kAcTkQ0glimKQq3FVzo9nZMAV9dkp671f-zZ0ppxnMvziCkVBoEQLCiSNUEe9ta-TuAt73LiaHWiz5qN8LH5bV0kcE_taMO1Vt631YUPLaA8gYaWL-BF1ZVr9muQA6LeLnQupJLXBbY8EspbqSQy7KRKgOQcy2t-u0H_K2hPCoHXVmdz0Rm1wD-f0-KUHDQxVtDeqlUY0Y3_q4IrNd4RFC2h6si2SCxqbTiFc_QWO1KtuibPIslxeUMHZbhCaJRQSgBmSqqbXjV664ABOvpOx4g7hgwAulK3E7K2KbYH0M6AAHihMZZ3AJaZnMRtTiMr15a3RuB4RxA_Quchdd-6HyVzXG1aRXxghut5XJchhwwI91lEL-auq_qmV3zLyhLUGn4B4VG9AQhVigD4-cIdME7-rMYuHNTrrZhKT3jQXUXnw4D2-2O9b-rQrn7eT0NXpaiGpftaqIRf2NRXutIoH8vv16N-Ib6UehOgIeUIA5YeiAIm1QHtP1k_0AofhT1OgEeP_l92kuJxWLfKh2Srf3AaYrg_IwxJJzWnL0yyOSNlM_7ayCs5klVVcWeiRdxcWoJAsqrq3ABbUP3EAkjuCoIu48RSe40wFaeYmx9RactSY4louD5vCZ6NvIAjanbGU6IvXtLNY9gpcRRsfk_RQmri3NqImUDkt6s9cGeG8eBQwe6yiFsLQf2JxNLQ5ljIz-7bKBcwMM6qNHfb__t2MeK9MTj1c7P3r34i9dfrIZc2sPyndK0ygRhypJxCWRrdJZINIokF8fRJTy1stQk7noFccvZOxWCs5_8ai3d1k2PRhKXpGA64NnFFf4eftAi_rFY8UX6DcOo1xTOB1ev9K67Ges7qL2YZMrHeZ_gLveM0Jj7rDBWz4u-XXele5J6KF3EeLt2EZeS33CsbrBXvrNLKFc5uXo0AlP82VNMoEeR40m09JkbH6S2TF49dhbQK5g5byuCaEOMd1xtwfAfQL59wdwGlAtn1mvbkdUZxQsG1OxZ8os1nbigRt5ktFC5fZZT0D0CFRJE4zbeckTR64HsO1n3fJogbr6R74iZ_UJo9cvT8RtakuDIexkjeAtH1-xi7nqSj-t3wOm8jKSTYfpCutmLSzMX9fuzlJIvod80843nldAfOuXZcvEzVZL9rlPm-3EJ3VEhJBAoQxaA1UsksIMzcpssE3HPiJ2LV3TxiZu9n7Fifjrh0zVjaDxw48RP6psQewN431Npg_WDbyiThdlaRO5WLpMQyjY_dZLBfWsZKiQNiAfZox15bAR2pU3CcGhNrqdYn1iP0uLVjxkQ32NnxD8Nf7o08chVxD_IeV1kHnzymIM9vodD72d0vBO_APHDOZ-jcm3F30VHNo8P6T1t4EumMLnzG9CdhQJhsnS-ukrCbnCqxkdgosd_BK7HvefGSaVBkf3sDeVsE9akICf34LAsfyqI913kpTa1LezpAFVIgPi543v08Q4IhaAq8C67rDcwArVeIXWzzDHdxTg2OLs5WkomRvJdJ4icojOz9pyeiwns-eVjeI2L2Yoy8mHhPczk6-el4YqEQH1jBtnb_wWyhzRLacMQw09Cb4SnchhOGQO6Aw_5DUHJnWRWyL-cwDVr-1lNfJgwMsaqRnFc4X9PSjpdgvKFZfHY-ZX-diedxBGzoDerbc8xQhVjLvzT8Rp2gQFv5BBtNYDSGSXmst0Ykt0SsdjVmrDfFQhd7mH_AajCXmrHcK-MUDM99UDK027rfFjUYiu0GG302q5pEaryZS1swr0zGoLUWTTDD5lQ4DlzbhpK-_XAWGkI4uA1ITNgS1AOxRNxEO0CGIf8tFUvgHcMIF4bRrtE3ORmt-ZHFC1xGvooAFh6x3CekwyI8lXAqhOhvzLKjmJFDANMnZzCb_9LsWqmJFuFTYCzAIy3AJoVniZSIGyoE3KVMMkngx9JBl0togDPl3opAPRAJErX80Zs5jd98owCWOKAFz4y08GBwsKxjwDLN9ATyWIpiwHRymLWuOFnI2PAUGeykFgXWhmqCS4inyaWtT89QYFatz2FjpAquHYvSmtX2Gbb3CT_VvuUquuD4GfbE7n4nxnVCaKxTFNU41Ka1edsUlydDvdVdmomk8RqUVecJOWf740vNxLi_M1xxy_VYQihA1-ofBy8qJLZPBFlzoj93Ffm8bhuD0junm7wm4VFOrQCe8eO9miRcu0WyuAw33FQ-_BuRIs0r1MVkIboTipf0m6Q80DtFnPk8DzpTduFTQsh2-rX0mUTt3KHJrCwzaeQqI0O13CAUbNKggCyWeK7O-3d5HcQ9Di1ekj-wQvp1pyQ_seWEXEN2-SfSbp9W7CLmtvkdJVEX89pzB9LuJ32jLj9g-NRWQQ7tUSBm-QIUnX37bOrT3A0kEVDIwBnAgwtuIB516sXTrCCDBCcqXrUxrjSVm8c5cTSz1THtAEvrzuk3zdJBCV084xeNkin9CEtBlPPp8uBBVX34OLu5BHMCZ4NKtcf0o1vLOU7Y18xBOlTJksJHDZjh84mH92Oy8QuvkXh8tBYDujzqx9riiqjfu5bSYYuGh-LndOIgtAf3K41P6FvbCBqlnD0TpcYcWm-OXSErkbyzlS9-dzhpIAEt6aa1iSWVpaYCjhcVXgrm2Z8zrDnV89xEdgD-4T3tCDiHqrmlvQmdjdUXPCC0HGOrLRU2JNnZoyjQO2b6Tnp99O8AABuLTbvKEquumYJhndlKggnJ0VUIlWTyBOCMN2ju5ptQ9dqUuqjLXZFA4xzEF3AvoOOvfpdjx5z6FiX-ACGzFu2RzBYExoUYUnZ2vrnKKePyGKJXBrW3IpT8HkeW7aO3ICg9Da8NjLyePgvpWAlt8T1oxS6eZlMq8fnvaEqCKi0WFAvFeDFIS026wNRnJDrQ7r3HHLD9CqHPz2bf1z2peiShekROuNIGXXOGNXGjXvkjM0f2m1VfWr3qHtLH8QxGe9uA4vz1Y6jpZurxRCShoaJZ-PVP-EEXIsMimKR9roPH9TtehmH1O2n313vwpB8jBBhKFkALYHI_ykt9iwNBeH8gEfcB-a-OmAJ_ZcJQouyW5a0wBCavXUPmmXS6_DNm5l4h9w0e3kwMyyB2FuRPVA7absk9qh_44ew0NW_kVFsivXZx78cOkJ85sK31J6nZEbhaFV4O7-arVWI53V9D20X3IDIS00ksnoVr1v-ktoRVCsY-TfzD3wxlmWfFmUUUrKh37TIPTVXVUfr3pxFuBOb29IZDQw7nHoW6vx3Bhv6I6rYmxb60NPU7VyGxFtHFD3j6BpwdEuXWNkSMkHoakLSBbzywOi9s5mtLcD02nXO-2aJe9X4QJjmNQczGxQqmoWz5tJ4hPY0ZZJ3y4IesXJOR_Cb1mHJkmo70vWxOWNYBUCVFH_IXGKNVmNxAVxq93ZK4Fdo4hfEuqYa6HZw066A_M_qK2kYhvDJx\"},{\"id\":\"rs_0d39255a38a290d7016b23e4e0c5b487d293c654bb940566b8\",\"content\":\"gAAAAABrI-TuJQLwpktvAXdf_vRN2WtEHucUN5k5Rf8mTvwdxtwB2mb2gFKrUkdydYfrTPZJxSiNLl7Y59JVbUKg2E87FT_pSWuSGujLcApetsfkxJPOxR94UAadSqluj0O8fm4FdyCUMcP9usy_B8jHA3h27lNnHKQy3Z2Wof4tf6DwdTh7bV6ee-zd6ZDE5aLIS0qp72PTuW2cjnDHn66Eq-vZayQIrwJiiENI26tHuBVm0qKhUSZVm-8NjEQjSq9OvR_VgRAzNBxZrIIwZukJBJ6R3KcBpFnt5OZ5Y0_32Zw6JTE5DeWoXmzcPuDvfAbzZJq3o0_U-9CaY9CmeC1IewVc2NIvs1kVwv8Ea7TAvTXDe3ywctxwxm2FwZ6P91e1CZsk0VWtDVnbcI7xsPYfO6paq7CLFXP9JYRnhEhUX6oPbnIndQnfWfnUvfz1zmqxOOr1jRe8EQXSsTxftFu7PKSHO1tpLxi_pl9LbxjE-NVXcVW9kHN4QdhSBj3JQJD0r9x1Y5S2dZmfRrZREf_V3CHAvyOm8QCVhQcdu8S0jMg9mkQJ8imn1Tk1gdAlV402kwjaaNeqQJr5YWuxPhiVnspE3c7pg92_tGPX1_ODQth0ySTphpBc6LcL4rFYyh4y5DtRm5KEdeQEo8RliYeO6BS2tvGCKVNefpTc4zvQjPEULlJD_ez6O0O3SHap_Xfw6wyd2WU4ylxzwyxPdGiQ99dPhVgzeyJVD5Fn3p03kucliXDQRxkUKMa0QZwkz-vThZEi6ej-ZMjFYypPFmSq4CdVgPi41cLJXmn9JA-mw9_qrC2eiQhwq6MUEq2LCqj-oYqAUJw8Cj-u8nEHIqn_lIfJ4W-4jgKeaHaofKCfTcg9MfS2usljBrGyZPU6ej0nZOe0Yt-yzdxhc6tthea62TiFGhBnNSTr6cFmf30iaBex92cxQunaJlHU3Fa-_h07KrsSbq58djFchCeadydswnLMYT_qezpan-drljhTKPpeAKNjv-_9r_UHyEYJfIBid_Tc4beXJvpli6sl55d9sH7tbFVlh6Pg1V2Xr4lGRsflPpZPJaZ8-dK8SAju1yJi32BVSa-AdC8kiwGlKtLAS3x8L0GPhgLtAxrupp68lK2dcNSLXmPmNbC7xF10pNMcZY1KNQogA5OqR1yPANtSov5J0BeIBD31l8CdwOLnuY7smldEjVtjG8LFd9yWu-9kUgg0NOd_4p612U_1vt_4gMvob1au0zjkLxQE0vFcumUnl2GoqQLR140cJ9gm1dVq1K6tFVas6YtqAlOCHSXJpr_uzuSSPzb_olcm5f37bWJ4lwW4MBCm0AueRAbxk_NspaIpZK3yV-FUTIqIaPJ23fRLbAqfhl-WNTkmtypXi15dkWU-sOqZpnOgGR3hHxycx7-J7seX5cZxKWFE5Q-QeQoMegNP6LdxucLa5TijOYqeXgm_HGpKQL34s13HtbcfBOeLeG9UmoPqdCARbNtZaASlXWCKHnMNjDLeMU3EFOpw7G8L_i3naFf2-a4LWHUmyiuMkbuQ4sDavEcyREiC0EmRIg0lVgb9yvx_GOdbTQF2a41euVXwRVhflHlp_F_zkLZ9JmIAYANpXRQsRmTZBh4zJ9OkT-JwWLHgdfWcy6dIIwAt1OhGtV0BMMDPOwsHRmcvllxpjBQ0OIokHJHohiespEfZTBPRlnD1GzWabX8Za5VE8VjhYf66nfR4Rs5GaJq8RwkqKWFr6mJTSYJVTLiuXsL_nONq3OjasDka4NkBUJ4Kpu-_fU6Y1kOLKrJSGe1Xmba8slaAmpsZRSjphQF0lNArfE67l2XMibjz70BOf7Ibvt0lS96bC5YDOYevaBzrh7uEPUOsgbMKEmQL77-D3IDOIM2M1NHxTFlWbcBXYufIJBi0kStLotejHtF-vXsaHictKwLL3R8LW1ACEQPg7Gtwh1w7ioYWG96cLv65JdARWPwMMZipvlEVDC6DHTrWlqc12QnH3uu3_n5aWpthi7BJL7-1A2AkS9Grn0qr5D2gMb-1Koki6FvNQjIaV6FMXxH5RgDM8a6RE5p22b4lh5MA3j-AT9oCzkGnI0QzNVGV6gE9H3K4tIgs2Jx5G3S3hKv8BTtf1HhQ1oiMsAkaH7sQDGgrqLrfu8t1c3FwSCzjj1BjnJIB-sEt8ELZvPyiTPocNd83Bo1-1r-eZOX6b29Xifk4_Al-Sf7o7YpWlXi-vuGZxZctgA0tfOJ7_2HcpsiSNddezi13sdsNeJgzYvcIZrX2j1ibreTK7LckheQXwgFvxoSzydTvhVYAKFvhALrTeyYyscL6eB9REqzefOtVJl1E3W7VwigXXqwYPt_zKF9UnLLx6NRxBty_AIYd6khIhcEoEIUa4wwNPErGd3pmdNl0EMjOUknFdZMH0oyvwXSJZ4bJwSEcsoZHErEpdSKvNlwwk6IReo1RAdTaieHkSE1vHDYfwCgaxJXPHt5jVpSda-XGTe2xC7Zl4EsHOhmEeKb_9XyOSAJ0MkHMxZTYaFo-dwvB_-m-wLWHth2napidwGkvVaPOli9OtU8A0N00sQ2ge-decIcU-M6i4BNQ_YHAeKS5g7bTb5D9C8gP-C1MW6c4880tnaZvjNso7OK1fm_IPc5DsyqNdr9TT78CcVC0EmDTYz66aVoU0WspogyJcNc2ql5pKs4gtw_ukffD2YnRL26KMgvlDAWzQXDjBpP0k9FhQzbAV78P5sgFd_lfsdUFFEwZBXlwnlAZftlTvz9mbV6T19ejtoGkNbWFn3tFprz7j_oIQSY3H8zdNFWnxk3MY5mH9CBFpjCZzP8QH61jCQV6sXyo-vWUGlrn4GpTqQ5f48ZFhQAe4Pi1Vjqde8185sddOuOkB_27WcHsYohP-N1icw-G71BRjAg4NtCACH0c4eL4GhLLGip8m8fta6GwqR4ETVes9GjpA27Sy8ONifW7MjhVA-JnDyHvzP27d4knJCHzbeaUuS4s7E5AkDAoIQaTAbULEYjdgEnl4nTmyDrxaq883-r45bvUgJ4GqIkoVp_oztw0wKDrextc66fDbshxVIu3ksYdQIC_7mt4bjbQ2JXADy4PMGCJLaQyo6ouxm74N1G66fg0Mb1Z3GyeL7UmKp2mh9rLQW8v58Cbq_8ruEpe9PiXs1yTxxJ6lSJG_5S1eq0PBLehTLXZSa5Mxsf4leWIL7gAlc3y8kSQVmEcSTtmgzpbh_YJDcTGcT6XiIz0JwpVDymCqGLA6DJ64_F0T0Jua9P9wvhfIWMZw7-3f8jTJ7_bDaWq5bSTiOgeZnzQnYmFfGgg1lqhLTsrQXH5U_Gz-NsCnMAtleHzS1kz7p5YMs6M1k20mhmYHd6SGBXyYayLX73qR9YJv9_mMTc_UtVnwK4qG-73x3RniCRcy-sKzJKBlkflcnvixFn0koOv_Ztted_hW9dgkLmmMUAg4aglEgs5ChSi7oMIZUTRtwFpJUZbQQky-5sqlfEdq6npVsAMPNpS7UmlU1I5gEg-Ifi6GDszX3ob7peVjYh5Zuo8F_3aU0LQ_HkI8ym0UCLV_KSy1e-qWkWRGNvM4QOQDfRPXJZEe9IpsdPCAZ9hJwWpSdb8lSwQM5HwdQ_BaiCgF5fY-cb5YbByWcM00xeiLr-fLnD2vZKjBIv68dBbGSqnakmkMohI6HOomB2yRPnhudxUCgAtW_OG1NeCmnSIKCpShUq_473cA9UM2rYMyAIP1G4rqxShJxxVhWd5TcK25LGMv6bwnDA7duRbhy47XfJei-_21n-nZLorg48F9be4gmuMovxdlaQ_CD3Z5-41nzI2sFrxOtfFT1DZDda5d9QnoP-gO1K9bLKFl16UenbY3ZD8U-CxeYhY1lNnunVxSZ4YHoiZ48vC0HrHPIHn874AxWHFhQoFV3sXgp8dl2ouUTD2nizyB-J69hWAgnf9RKTzJ0ScbEabzmRBuK7Qj9JLP785oPBdLGpe2S8p1QoKOz75gekuhQ6NvXVSnSdyz9BZPh88bcVe8jjmbkkatzhNbdELXtrIkoZDJKA6uRZTbD0mpQfWOOMZpjl9sxEntYUwbXWE-wR295Izw-ECG735xjcSUxcCSF966_tXMUYdEoSEOP5cELXFQkOaxd4H2SONEUYCgVqmSVB0buy3xtfQPknTtsWdfrLr0IXYVZdByFuUaVLHRCR7uHpAkU5dMAgU1iLmqjQ_j5y6pXIBe80oQJVsVdWRL0eLCNquhHxwEHFsU_p0XZzcgQ9ebLmt9nwLi7zVIqbEfbi3DQaOBDv50luY3r2Rs92GXiHy7wF37fZ-OEXIltOx4NnqspEkXWg0ATrFIe4gAarZqfRZmn2e2M9mJE1_idytGfni5-Z30iLyCSHrlRIq3bXrM42x2U3HpL_4O4H1enCksqiGj77zSNNldoVr0A4_OjozHhqFpRTMM4PMZyFbBlm92RIRMGzZsq7q7xm1W-KV61PiNXvRg4t3Yp1SjLR8dw8I3KHSELCzOxD3lCstHQ6t3RSdl8rUessHntrdhtofX1N1gyZrYWNX3nGr4QMUuRRSprGOmPJ0qmfNl-2-4XiqLiIV-bFAr-t46zJXeYHd0yIVZfjZW-tdPVblxE_Bi9xPXupBC4-lAVpK4sZhx7hqSuw8xSej8qWuD4RXHIC0AmZJmYGE5Uj0tBFoADK0VY8GM34R94MbQFwvtVUJ4rIeJjebi22ogK_mQIPxi9e7uY8w40HtXdVsmE9Ui0NHDcBaFJEMKtuh6pbhAoQnAxvzk1iqEA6auUkpOGLFWmJugb0f8MMGZmn7hXtFQgHlJIufqFBwBAYpFiEO5P7CWsu0785-Rr0u-aV_KDgMrXs7xSvDJT3enQWxTDmGvMKFD5oxb-OrY7aWcwYDTiYISn0QX4JWyNLALmliPjCOCCPx4HR_X3RsuEfnjWM1OpLyD_glBpxG6DrUWEnoxGbTPf38KLDl64DWiFh46gSQLnQi7SD6yN6pxp0fdvKzbCCW0DL5T_61ujCTni3pVLYSGYy937e4Uz1kDm2bpDwEAh4EZD_qEG_5Z7uHVDPC1gZCYhK2vpM1OdJ0tXtSp3-Ix8TxQhID_0OOTjgGgrse4m9IFtqa_qMNsCUdJco0D8SA5atT4S7uFHNEMmgp1BI31xqflZ-4x6R5AhrEyFMsGpYgZrlpLchNg7vQ_HAlUxX7zXtweFY0Q0krsR2-3ToCn1wcETECKb5aB4nSp2Oyyb7V18p0tKSsXviNF3tTr5nfyLZ2G58Q4ZZupZ88CXIJZDcxM26Q3IjAY7N00Dh7PwMgjvR3KIrW6R7SviPuT9P40tk0aZW9c5OZlyzw8wf4xSvqouI4NBl_UEtu00NLgPg7JWCZKrPCXxAbuviGC_q7hCWoi1lPR1ssrpDenGlMyJr9VlkWRkrB8qZIG6-jY6MQi_HDM9YCEZwV3ABgnmrBklzj-jKkzilJ1G8bbSuhfTBblZyKlbdQvEM0gYiptFzNnW0krU9YE60fQq74Ib8Tyjs_wu3UGEfij-Cw10yiSo5_3JH4TQTGlSjuKMOxVE0wg_0O31AfWK5frOypLkEXfohamG32kB8KSxQHTE4C7Yo6IJxv16KtlUjw-_PIsBaBhP-1yo1I10bgIXl81-SC9QiO4Vuq8L3rJeoD4kbQ2QLx5I2rZhhrxBOgt1znGekriPAhW7A9s4B-wPxaTHSGkYM42uduGaZcJRDn_Ej4R7wcLdtQxic5sXTyPU2zzT_XVv0J0aTxCD1yUVp109zSXJBfEuupNr5dWD88Dchi49yCO5_agdiPaJKgoB1SxyAJCJQbq4sYbLBsXk2LuUgY9ogEDDwEcvLKINBWXzQqbQdEFRdg9FEMFdYZiu9b_zCA9o3Jp5vjTEPYrTJvcVALbZTbe57vyy2bAvPjv_Wa_6tAvJNUYdDrmWMiayLOmfbYS_dAlGcLkX5y_zVWqPe5d4X_nz9BgQUYAbgqVZaDmlctrjwxcuhFZi8zdDpIWkuZdlqcnHe_qY7wLTc29WFllvXysYaZEn_SL2vd31YvMr-s9JnrfW7204XIzwHR-deg709h3b6J6SvHBrKZpqUWeSAurS3O75V6Z3tegwAZA09IanInS3bvraTbZAcgRXqyjwvxbHSKx_-qN9DVjgYhfT8PWKq5T2zyBIEdyfqsM7hfd9CZ-VXTCa_m-KqX7y4mZ1WGhxgD7mbqPQTHX_G9JpUp2Rf9zlsWHA7wdSoDSS1XCKPNQNGV7U_uHzw1BfPXSxo9lbiZv8kfX9dc3yxVdN6Lhsx2QLj4d8_Zosy7xbGAAx-eYN6V1iHrFa4KMxWM-6xzyavf0iLRpt25NP9lq4toFR0JUndDVbQJJ24gb3ab1kkcGchiMGzhxGgDyjjxfsMIsXjnUyWUTQmv0pX8J3ubyNzkfOrZG8N5RyQfGw-Jh0Z_FM8v7pIceOI24GSTDc6x-ZQGMeLUTUevAiFc9_krRcKCImwGLRM6QYe002yega4Oke1ij3EZtcEVlLe8rZOWYSeRwJV8VPgOIMCdEyg5U7mRSsfEj2GwQ14J6ssUA3pblmRe3OzI9tAGA-JpzS84fjgLDN_GIZJuhOws2UHOgYkCeVapUWsx7sDcO-BXFrw9JrVUn_kycpOfZmqegkNirup0GSR3sSiMz_Xom7BJLx4Lgtj907yxQQY6WewWA6fD1M2tx4Cgfy9-Q8Iv5AzExrgdDY5ntWousdLmUfWLFi7xeaCTWp9U1tROET5x3FGnxuVzSkfchmdGHzgvG5ECtBGvG1egFJES36k3nsJ425MziJvJSKznapA0LA4swxCQ5nRFcE5hFE_bnp20ZAehImCJXwF4QsBwUDVARkWQPOTHgZeexk4CqKPkh6zQvKayMLj75drDGOvIIH1nAFuNuP9eiMXMhmDgjds8mrJYm1giVsBmRPzNYlyQfY2ATdFLrCRFRInOIPSv51faOmojJh6ksrOodi-X-3I4G7GRRs2Xc77p9uQFxchXnYS3hYS8cr5xHh0vSk1tHtG-Em3LeK30S4t3pi71pIwoTMjJ0d1P8RvDQSxTBs0YQlZ3DSG3HgmiHvK3DYUBxtK4PRLZco7ZYYtAsPVsQcJLVbFByFv6P74zPvC4Jw5ytuJQpi7nGTrasHmH0gS0htxuWx3uq20JvM7FzzmHxagvHY9Ok5IQgZC0pyJXw1Jb9F4HIzanL1KgZ1RM6wuE6hLtbkKL5U9z-PRpGEpO4oT8iF83V9uEzqjCXyTrlrxk2PWGwSS2vwumgXJNANIuKstRi9w6GPk59G-AnJ37RjLYqMNWvorzBa4ilLOiAnvdX_-XVhXD-y3khIHft8HHwaQHMpMqZt7lWu-6n4Y99h6nsoELgR2CJ5e05UK8n2lzIDvHXYEJZBj88kdSn0En9l4H9lyYxkUmA0UDdbGMpFBt-1ORBCTROwiOzoQLUyHN66V0ZqPwlKeItC-ymMpzkzdwQeHF4tbwKIZnq8lHh4DQr2Iik2tSsDMOY0pN0_jPqk7en4CubJxsjr0kb9eJis17FLZOoFm7Ty1C5LibxMjPDxf0qIIcNox9JOflDro_JUrY5lSwMxgKDwMQdsRy0091biFHct3q9Et-WeFgq97QgLEtRrGbV-fbVnXnIRwDpmXL4lEoYeNMhpFgu0SmI7LDyNqeagKu8GjMECi_jDHNgTjBeAJfC_ryET0pS21kpkdqebtjHP8w_bK_dbV7AK6wBN5MgmPfKZOoxNNPWp_A4EjInm72NPMftKNHs9ZgCwwUyfL-IRC7WeM3xgF2pz2jAnnmRzmsG9c5y5DgaKfQDii80xOueusbUokVayIc3XPx9hsx6lb8_FSjFKMC58guV-1sUu7f1_LpycL3duQr1pqfmWp2coRuROZjpRWwSMI4BZZ4NwPzI57QjeC6pE35PqGYB_Qlo8rpQny5MJm_IDrHvVnHCfs7i_YBf0drqfhDNXyolngY6Ox9Y-aNJmdadzn0Uvfo_HzwI15x8Boop6jjViAz6ZKD4A02v4ce4jH__RQ2gmnKPCrktSHl4RJP5FOVENROXI_wfctNtjjxnJ_aDP2iw20dFpcnLgUDocC8WJwzWxN4YLPTVjDKWXUsQweCi_-_U0mhPhK-e2aiGJkb4KtaNDC3SSSaf_nZYyA4K16rDrvZdOgBmla7Xl1EFlQDnfLQcJqVxYNwKayLmpc1IX8RLA9wKoNpFH89R6RZ4lswCC4BTFjzTZqRPrjOaf9-38U4BLBjlj-i1nj79Ni2eeMwYmJYBzAouPddoS6H9tGxsboG_SFdHUm5dQXIDe60vsw4oRLWiy1YvRVK2KknrkxXutM8uNFQMHsNyQNr8ynPtuHT2IeZFGOKMPteDKsrMNfthCR6MSx5Cj15P8OgNORlhI3KmB9P5WzHkFzUCjLLGXue8HC5x6j3fkxeH2cLLb4cL_lhjSiv5mUpJj_xnqgvFT6zVJ6G51iySK0Xiegf0_6SxmFXH8P_MrX3HS_ITfmrfSgIHN2icpzP44H2ZR7Ql9AEvjSV8AuoxBsGKNAykItmTkh2l9Qap6l60gRKZIG0e0ch3994G9SiB6kp4MV-3aTy-eufbG4elmfSKl7IACWiXvWFC2IHejfxCa3XUvhSxyqLZraCJ7UZYyIWejEhk-aP7DOBP7c8da8gwUBM8UK_RiD89PxTXRQQJtULMWhvhR65j9T9yu2DhQM-JNbxy91Lfl3oJJGNYTuMqCSrmjUa2yushUUNAwuYBBqNaoctmvRTqSuk3Vvd5BfGamBZWg9dxCASogFxLRdtQpTdEENj8ZNspGQjHM9sMaEMNWUFZUl14E2M3yh3CXgOs8RQlN3wrIKx0T6-V2ghWSoRd-6L6AWgNqh1PjCrBgy7J3s1WRU3vkdf9G7ZN-7VxdwNe8WsMQDaVfNBuoCTrWgxZlW8nu8pnAxfTqrr1BKLLQTocQb08obpd57lNCWpH3h7-DIs_W0QnmGW96YbMeJVGVE9sjfew_MUDJEP_GX9hUubK5OAfCj1iRJRBejaw_kLsWuCUZTzxv6xuhDoFHHzVurfeW73H_kOO5XzvGjfT8bY2pPV4g4SgCWS3Eke6RWZFfLyEiyBcVHjsqhc9n4SU6DqTa1yImPkSQpDZIwIUH2pkddv9j-aV6jDyzYmVmdY9E4m-fxEN-IuFaR5L683Yl4cF7g0-yB_EzjDW-1ykpLyHZWTuzkZmReJYBBfIrVkYYFojBEogAkJt2FESLIFt8E9n6CiLwjvprG9VcZsYwOOUc6PE8AXMuKEWGeMZzWN9Zqpby6Ghw==\"},{\"id\":\"rs_0d39255a38a290d7016b23e4eec52087d287f9d0435c75d60a\",\"content\":\"gAAAAABrI-T0Y0wYBUJs2bjUvRTcH2GQjem9tLHvRJ-1op3yb-iANk8n3YuR62gbnidTCqQHZnKsNRIBh6grbtxD9HEZOyMNacYctOPWOHvE2s51dcBKv17U-zCm75hAxHUABnZKRps-jNDgX-wz5MtXEGl83R7_Kz7qvSTk4LR8mv0EWQDhDLcKeig9_QGMAZYqeJ5tWPCS_ayHt4hDo5QaGKVxWdf8MDv8hxeUBTjFZqlg46cyE7ybt5V-AlnnyGsYuES4HGPc_sEA0HggCDaOPyBbztt-NDKtsXjEWK6pycyhr6GTGGOyvekQejz6o26w3XFX8TikuaL5MQxZnZKocbPaG74qV9_-7MIzOz64i1j6XDZM40CY7EaEMNPzy6gQQXpCrSl47-ogEN_8N0a043UPWTuLNMAQAnFWb-YeY7Ujn4yKjafvecmEz0zFAZZL8359BAYdxYvrU3D__JvmLYNnHGC42vYGHQN9e5bwtpAeVm_kYf26FhT-HIekC9dGwKF_AlNwBXNKBCyKi2oaKqESWvajLwP6GFHJ92e2l_rgsajDoiR-PXVwtY-0moBmQUsYECYFiooFGlRO4V8VBL9NFbTQ9hAfrRIA0VNbe-gOhXRSIfrdBTLZ2NB1FUk_35991EwRCe_p9SOXtuyrTa5fe6UKs-bxWTYXJbFPA0JO5U3fsLf7n8KV9PitYO6NT_3wc-kNu7yD2tBJys0she8jxB-DjrcUJI-DIZUe42dlx8cCNygRGxFx4pyYbZkc1wZIRBzrSTP_5ZxKKilL3ZThvq_IultPndVwKftd0Sl-4PiX1E55q0v8K3f8g9DEf6b2-Vzd6cuLytKyixAYKcvxUoiSs1w-e8krKlIcS8hWhJCyJSdhu1IuP8NC_WzMRwvuzLKHbKljcjaetRdeHf7MdG7Dw9goIwm2_PRErI-7vrAaqFDluUBgTyLVfxPdIFNhUyOnapcHfkL22bSXrgLpc-zRd8MtciYr2Y8wsOfIZQsm00IY1kMMCK23p2E88OJOgZVuIJiMG1SIVlxADh0TiIVxXuRwvbiPfuiOxsUDZm416hHGfikF9JGh4-Pi5hziId7pQFPrfycTPmAbkSVy0cxxRBKNw9dcEmiwsATjvIW5SnRQ46tz9eNo0BrtaBO8-X3dtDdwI-cZNViBHhfqQKq8qAp2zdnolftCSNlmrcQIInpx6PncMy77WnNss2Q0_d2OdIX-C1lvY4ZLyvuZfH7q18KlJTxgG6YYEKdzNKnZzXseGRtODEDoqhiHL6iGtXxdFFCUm1vaVtgSA2Yf9aUujg5xGRkGK3OJsncvjXH1nKTK-3i_K3k4fe7xCLvIwgJqDfhxwsL9OHAgdgsVk5sf76Qd0c3OTH-LT-R2_sYMqONgrsmAWCLRft_7btgN1OBnyOhWPcL8ysEjriOdodzEZIdfp462K3zzpewOmx1Rj2S-2X5rPON61gZPzr9DXajz1TXahvMPHcY3hR5eDH8lg6zedw4Pi_CIICY19F_-JO55s8--Qot4AWRLr4T4hQNousIMW_YJyTLoV23ADmnY8bOxecFAFcKBZxF9zg84j1X-ohrUybCSr6DDGZZiNfayObcsPOKTVVKUEYGdg1gMjRgznQnOSOYemnwLwacNgw4TBUm5LERp4VLeATfSrMCXS35lLlgASqdNoKBtv22-Ue3FUTJLCrcqAZj-PaKb2EXkdoxNc33xuiIb4Av-9jWbpWmpoDwQL8kWcZmqaw_pHyjRaFU5WJap5xA7SKQ4PELb5Ivn_3eBf6Vd-8LnaVXd5JgySsseFlWaQnfmos0I7QWf0EzFQJ0LjzQaS2HQgmkNlGbbXTdhYBroaAbxmJSjFMhoE_VKnXpRZDg0pCK20bNebrNZa9ymHkSKPRs4n_yeTbTJkLy-yt5hY-BGx6pEDcfH2-MZHkpsRyTBzKy9DpFfctDlFHlo3xITDu9RewN9cg7NnxYubgGoawlGo7VLtilTUxkMfksLHu_kViu_x-ZE3qZH2sBRbAcmx0XBrSVwEPccTqouqZcj22qH3zWl3dbD2FTxpXRFtYsuMUUAl6TFTxcg51jHuRhHXnqRIQn2BSE1jfdo80TOnPRaSga7WZUKlfzgcMw52nfIE5RZiuhHHWd05_El6-cO48PbzADzea9FTjBWyYP76c5TL09bJ0tfz6UdGUBaYgUfZ12R2wKHkCE1jAAlG5v6_siB6zy5mI4KunZGxuMn_Y0tVG_tPwRneI2HFRRxaago5WHQ6qYPC0HRAFl__YTHE0uWVFjmlmt4XgfJFPyDAcDmJ-SIrTUr6uFX1hAYuxul3o_zW__BYsTCb66oPCA6GkB24oiK0KBq8QKGlg6VSIgx0sp78pyhd4gEXaG7gL8gVnxiJy89VsHfmYVrVoPYqTDqiBgUEVNJM52HBZFN1VWJ0ePnDUNXgmEdjmxy7sNz4zkNgaYFN6T5ly1BKKPmL3VgFhxRUm8Zn21UmwY1inUpYr2IPfHu-BqbaW9A7kzmGR0oB4MFDSUlSmOtqgXWJR0xbMVpxXmkJ1WAIEI7vL8KivsJiz6Xw2wOC_jPVkYpYGD3BSZms94jbXx4EeFERkwu5Wo_3xh0PkgbHKhmlSFFzlnW2eSMkOnF5GYX4SqlJIWbIbCGF_7L8ZaJpZNIszYzEZEEwmZCAFQ6ILf2nQcxbdtgRSu0e_tqEw4RcvZDzKNegkyLhRqGberrM_NBtF-CqNJ8vCv3vi04ewFRdJk7PuRe_Cpn7ng5oGP6EUupnlx09SHZDzFCbOgkcy48LhL3_rTrPgN4zGrPd3DWITg0KCA6gSSIioqFBPnanKo36cMFdnesfUR0DOfGKhyETap4DGmkxdRSJnJZkJK2TRtFy1XMqlFs8UHHPCr9-40nwdgSdjFCBiiTEJes2WTVZuanbmnak0ttDFyVuFcASqbXY7KuUGPiIgc1OGY6XXNqEV_UGLRONdAoU64xKGtGcJrLkcX4BCdPDzods42ZL3yAPkgJTN-8dKYc059V_HdUSS11vHnNoUlEGoPjoeY545qEZY1PiFKdqlNcA3Gkk43q4r3aESfpYn3gWgW2TM1AWm4XJomhgq5plNNZJ9sn4VDjo0wvusC9nzXYGX8RRvXVwiDeyFrau3vVpK_1EMAlV9RhzYW4up0CelOX6RsXT9g7O7ZvmmZX3uj7psZyR2DidUQtl-XoXdVrHgMC-7PAiKMRv9Z_bMD0m0Ad7KgrQr8JiAIB8F7Ez1JL7wRakpP2k6PChRRsuUtXlTCAFkBJEJ-BmLncuhnqrK4G4e5hrjChZVnDtsPg3kZLORyIkMaHZa07yc3T9yPuS0Ym6l5XiMfbN2CaC0HTq1VT_6JldD-dPLceC8XESZ7ocCvdcnH1Ff34fADj3XaSidoEeayGVsTX_Yd99pfgV-L12Yh03aRzO0Odnb3PqpwAglYasZkk9n4CpjZnbod79Ucy8EeM4_uzuGICpsTKro_CNYcDFvkn96QWHU8G5XmoPUJtRu3RNlGvSt_5HbeCzdG-4YafvVLuY5Pj77iybr0y0Hgkl54Dzit55VYnIgR-Ddjp5OQikGkQHEvEWaHusE06hq87RVrts-OGcJxbDCyrNX0Sx6vFyPfiT-2fVEim9dnujCJ1JC940mgk4jgDHSPCwY3E_zPkTq6mdCA-B_b7aAJmqIgOboEFp2DNNpwiREAUkQlT6M2tVrDfOCrVdzLoQyngg6FKWBX-YYFZWuU7RnIFML11zORHkEFJvewQ5-jiMQu3BlFeVRn5I8QRnqzDyDX4aDWhfhMHPRcN-v9gxo2AO95EWE-xmGcv5yB1-D4qlRPpExWX0zm1g0X0udp_QLz2-DpBxbQHlDu4C4kocA79W_RpPZjHNsvVbCRdbyl47B4BydL5FDsWAOpY4fHfQm_p0kF2V7vdH6wKWg4Vuimuy3EQMQsmujM8HAnaKPUrQyL1OEHM1PiLXBzGmuhAHXQgjRtY0HdetdDymur7WWGFk8qjFx0AY-6DtD6TjumsTgdvgVurR5i4tZXfnOfIEFifBviJkTRm5D_nvzaia_Je9NGC5InDePG1F210HMzPgmT7n7zlhp_-SBNevfqJSjV7icAgjPjs1RrBS_2bU_O4ZLJi09ItmQF9R50OqO_ot847SDSlGSk-tSGktjV3XmU2ouy5sh-hII_qxm6Ep9M6Db7rM11jtfKV3334TP9OyyuzThK8vfVdg_V5e_3BaWqx4HoOpLh-M_l2dKlYmtI25UZDcWJKo-802VFukd5xFN8QlS_4cv-kadYUCXJmPhdyn8yLt5w2i8IAfVY34PonG0-Tc_Jr1QhxXJxkjPC3KqsMH5pTx3YTg_Gc9sprpdU1Tb7FeN3ZqW9TToKhyrYAjDxeLucjGidHqWf3we1exkxHY1uI3eyrwXuMPhZmjAG4aSKQ-S7gQct70yBVtiOOCDr-blx4zswsIWDpEQuQrgbHQ-KQCjndG_LOuDwVi8_-SRDoFoiwIT91dtxsdK5eTyJG6sDv7hY0Xi-mYSqQNSrN9uPM5fsbRuJQ8_z56IFtABzHIW_oR2JVBnAWWrSg3Mb-jNAOCRll8gcoPLdDSdP_8HivTEvtA4VdELqIxpssb2WHJmc5VRA3V5ywS-JSwxT4hwZV1edfG_XdZKrv_OMDIjgk-93Cc6H6jqHN6TScyOeVfQ==\"}]}"},"finish_reason":"stop","logprobs":null}],"usage":{"prompt_tokens":3239,"completion_tokens":2309,"total_tokens":5548,"completion_tokens_details":{"reasoning_tokens":1704,"audio_tokens":0,"image_tokens":null,"accepted_prediction_tokens":0,"rejected_prediction_tokens":0},"prompt_tokens_details":{"cached_tokens":0,"cache_write_tokens":3236,"audio_tokens":0,"video_tokens":0},"server_tool_use":null,"cost_rub":1.89707245,"cost":1.89707245,"plugins":null}}
```

### Метаданные и учёт

```json
{
  "status": 200,
  "error": null,
  "usageId": 137,
  "recordError": null,
  "model": "openai/gpt-6.1-terra",
  "providerId": "gen_2244835171685658625",
  "usage": {
    "prompt_tokens": 3239,
    "completion_tokens": 2309,
    "total_tokens": 5548,
    "completion_tokens_details": {
      "reasoning_tokens": 1704,
      "audio_tokens": 0,
      "image_tokens": null,
      "accepted_prediction_tokens": 0,
      "rejected_prediction_tokens": 0
    },
    "prompt_tokens_details": {
      "cached_tokens": 0,
      "cache_write_tokens": 3236,
      "audio_tokens": 0,
      "video_tokens": 0
    },
    "server_tool_use": null,
    "cost_rub": 1.89707245,
    "cost": 1.89707245,
    "plugins": null
  },
  "latencyMs": 110490
}
```

### Программная проверка относительно B

```json
{
  "basedOn": "experiment-b-1.request.json body",
  "modified": "reference block",
  "sha256": "0284f739b84180388841618619149e53416d85d4e3e3ccff4125528cda0d1fc4",
  "verified": true
}
```

## Эксперимент K

### Полный текст

```text
[Куплет]
На окне синева, на плите остывает еда,
В батарее вода бормочет своё «не-а».
На костяшках засохла бордовая ерунда,
Я забыл, обо что их разбил. Ну да.

Лифт скрипит, как кровать, пока тянет меня наверх,
Мятый нал в рукаве — мой зелёный немой оркестр.
На запястье часы отсчитывают успех,
И секундная стрелка торопится раньше всех.

Она вышла ко мне в футболке и в сапогах,
Говорит: «Ты опять не спал?» — «Не спал, ну и как?»
На губах её блеск, на столе — порошок и спирт,
Мы целуемся так, будто завтра отменят быт.

Я оставил под дверью соседке букет из чеков,
Там расходы на ночь и средство от тараканов.
Даже призрак пришёл посмотреть на бардак и съехал,
Захватив на прощанье мой зонт и кусочек дивана.

Ти-и-ше… Под подошвами хрустит район,
Я привык не морщиться, если обжёг ладонь.
За углом круглосуточный, касса, кислый неон,
Я покупаю пакет, хотя дома пакеты в нём.

Я стираю следы, но машинка стирает лишь ткань,
Снова ночь на зубах, словно чёрная мята, горчит.
Мне бы лечь и уснуть, но мигает табло «пентхаус»,
И я еду туда, где не слышно, как тянет на дно.

[Куплет]
Там на блюдце купюры, на люстре чужой пиджак,
Кто-то нюхает деньги — гигиена покинула чат.
Я смеюсь беззвучно: мне будто убавили смех,
А хозяйский кот в ошейнике дороже, чем чей-то оклад.

Она шепчет мне пошлость, я шепчу ей ещё пошлей,
И на шее следы, словно виза в безделье ночей.
Утром курьер принёс нам лапшу, я открыл в гардине:
Перепутал с халатом — он молча нажал на домофон.

На ступень выше, выше — я не различаю ступени,
По стеклянным стенам проползает больной рассвет.
Я оставил здоровье в залог, не заметив подмены,
Мне взамен выдали карточку «скидка на мягкий свет».

Мой секрет? В холодильнике суп и просроченный кефир,
В коридоре гора проводов и ничей презерватив.
Я тасую дела, имена, города, номера квартир,
Только выспаться некогда — я же такой деловитый.

На балконе курю, выдыхая в мороз облака,
Пепел падает вниз, будто пишет кому-то ответ.
Я не чувствую боли — она далеко, за кадром пока,
Но на кухне в раковине кровь не смывается с манжет.

О-о-о… Где-то внизу остаётся вчера,
А в кармане звенит мелочовка, звенит пустота.
Я всё выше и выше; соседка опять без сна,
Ей мешает мой лифт. Мне — его тишина.
```

### Точное тело запроса

```json
{"model":"openai/gpt-6.1-terra","max_tokens":8192,"messages":[{"role":"system","content":"Напиши оригинальный русскоязычный рэп-текст для музыкального исполнения. Используй тему, параметры и текстовые эталоны из запроса как творческие ориентиры. Не копируй и не переводи чужие строки, не воспроизводи узнаваемые смысловые конструкции произведений. Соблюдай указанную форму. Ответь только текстом трека с метками частей в квадратных скобках."},{"role":"user","content":"Тема трека: Мелодичный dark trap. Герой живёт на износ, потерял чувствительность к боли и последствиям, но продолжает двигаться наверх. Грязная романтика, ночная жизнь, деньги, вещества, бытовые детали и саморазрушение. Холодная бравада вперемешку с абсурдным юмором и пошлостью. Свободные смысловые переходы, неожиданные сравнения, фонетические рифмы. Много пропевок и воздуха между строками, местами ускоренная подача. BPM 90–110.\n\nНастроение: ирония, самоирония, неожиданные реакции; бравада, уверенность, демонстративность; холод, отстранённость, эмоциональная сдержанность\nПодача: панч — смысловые акценты, неожиданные повороты, точные формулировки; флоу — речевой ритм, внутренние созвучия, движение фразы; напев — мелодические фразы, протяжные гласные, фонетика, воздух\nЭнергия исполнения: тихая, сдержанная подача; ровная энергия\nЭти ориентиры можно сочетать и чередовать по ходу трека. Не обязательно совмещать их в каждой строке.\n\nФорма трека по порядку, число строк в каждой части:\n[Куплет] — 24\n[Куплет] — 24\n\nСклейка с примерами. Её объём и состав частей не определяют форму трека.\n[Куплет]\nПодустал — нам насрать, Тони Старк как стандарт\nПара стран, автострад: Краснодар, Татарстан\nМосквабад. Паспорта, гам эстрад — нарасхват\nХоть по МКАДу на старт, хоть на Мадагаскар\n\nГляньте-ка, вон та самая, новенькая, любуйтесь\nПогоди, дитя, после школы пока побудь здесь\nПастор поцеловал? Лазил под сарафан?\nНе сопротивляйся, дитя, все дела во славу творца!\n\n[Куплет]\nСнова ... заспано, снова подъём засветло\nСнова броник, снова дорога, мешок за спину\nВсё наскоро, в поле насрано, дождь, пасмурно\nМост в Асгард — после, пусть просто везёт с транспортом\n\nСтрогача! Как вышел, и каждое лето квасит\nСожалеем, но у нас всё так же нет вакансий\nКак ты был неблагодарный, так жизнь сломал мне\nНа могильном камне пусть выбьют как-нибудь пошикарней"}]}
```

### Полный сырой ответ Polza

```json
{"id":"gen_2244835109654388737","object":"chat.completion","created":1797514492,"model":"openai/gpt-6.1-terra","choices":[{"index":0,"message":{"role":"assistant","content":"[Куплет]\nНа окне синева, на плите остывает еда,\nВ батарее вода бормочет своё «не-а».\nНа костяшках засохла бордовая ерунда,\nЯ забыл, обо что их разбил. Ну да.\n\nЛифт скрипит, как кровать, пока тянет меня наверх,\nМятый нал в рукаве — мой зелёный немой оркестр.\nНа запястье часы отсчитывают успех,\nИ секундная стрелка торопится раньше всех.\n\nОна вышла ко мне в футболке и в сапогах,\nГоворит: «Ты опять не спал?» — «Не спал, ну и как?»\nНа губах её блеск, на столе — порошок и спирт,\nМы целуемся так, будто завтра отменят быт.\n\nЯ оставил под дверью соседке букет из чеков,\nТам расходы на ночь и средство от тараканов.\nДаже призрак пришёл посмотреть на бардак и съехал,\nЗахватив на прощанье мой зонт и кусочек дивана.\n\nТи-и-ше… Под подошвами хрустит район,\nЯ привык не морщиться, если обжёг ладонь.\nЗа углом круглосуточный, касса, кислый неон,\nЯ покупаю пакет, хотя дома пакеты в нём.\n\nЯ стираю следы, но машинка стирает лишь ткань,\nСнова ночь на зубах, словно чёрная мята, горчит.\nМне бы лечь и уснуть, но мигает табло «пентхаус»,\nИ я еду туда, где не слышно, как тянет на дно.\n\n[Куплет]\nТам на блюдце купюры, на люстре чужой пиджак,\nКто-то нюхает деньги — гигиена покинула чат.\nЯ смеюсь беззвучно: мне будто убавили смех,\nА хозяйский кот в ошейнике дороже, чем чей-то оклад.\n\nОна шепчет мне пошлость, я шепчу ей ещё пошлей,\nИ на шее следы, словно виза в безделье ночей.\nУтром курьер принёс нам лапшу, я открыл в гардине:\nПерепутал с халатом — он молча нажал на домофон.\n\nНа ступень выше, выше — я не различаю ступени,\nПо стеклянным стенам проползает больной рассвет.\nЯ оставил здоровье в залог, не заметив подмены,\nМне взамен выдали карточку «скидка на мягкий свет».\n\nМой секрет? В холодильнике суп и просроченный кефир,\nВ коридоре гора проводов и ничей презерватив.\nЯ тасую дела, имена, города, номера квартир,\nТолько выспаться некогда — я же такой деловитый.\n\nНа балконе курю, выдыхая в мороз облака,\nПепел падает вниз, будто пишет кому-то ответ.\nЯ не чувствую боли — она далеко, за кадром пока,\nНо на кухне в раковине кровь не смывается с манжет.\n\nО-о-о… Где-то внизу остаётся вчера,\nА в кармане звенит мелочовка, звенит пустота.\nЯ всё выше и выше; соседка опять без сна,\nЕй мешает мой лифт. Мне — его тишина.","reasoning":"__ENCRYPTED_REASONING__v1:{\"format\":\"openai-responses-v1\",\"items\":[{\"id\":\"rs_0e88fd8705d1ea06016b23e49fbbf087d2a841759a15ea6a42\",\"content\":\"gAAAAABrI-SxLoIA21gL05as2mJx9g5BYgogF-kkDCNTYh_SIBVnBPjJ8CHsswnRsIaF6lcFIcuH-Y-9tU7xrLnadzk_1E7w5mPdhEKEOXA3VeyFOT_gLJgoI-PrWkI-PQWOeV4DHQ58fUzHMPjlZDSuhDATJ-ermFoKdz6cHWErH1c06IekI69xnA2_lSO7xvw7Sk9ORvWgAZRmj9thGBI35Y1q1Jm6ByhKG9q7pu4b4n8o3Q2pz7TlLkIc84Y3NndPPxluZMDayDLelNO94_77a4Vw0wQe9uHW93FqAllg5jgdIz8Rs6IXO9LzqN_MYkHqgQ9zPLa04mU32Pb0KZZzwSo34leXB4vo-NTIJbKNPStvYVYlX1cwZ4-YNRCoy4eEPILhXjKLIslRBNwIyUMCqr3b-vM-guowyTYYJsXmTY10XXdeqFxsGx9ZEQPK7r1NLACGLtoa1VpSNFvHKFUusd19sQ0UbmZhTYlPLsnd_xMiv0y1J-UqKU6ub9m7kooLuCejIGCrAhOYK5P3m9YXx25NluCyBiWlMeykJ9nj1umhpiPjZkfQG25z_nZNzITyq8_QCd-aQ71gdW6HbjetF44HNEnoMSI_gHUcPSGbPdibRGT_J5iRLxAHsVu6P-qJp0lHZNiC3VdUv85gQ-JcsG9y3OCXTgKzPKNr-8OxUlm-Fnmwz8j8MvzOPjtp4ZO7yD24nV6jEQLwTvvN1veKZIkLt-J2zGDedSMYc-mosYsKSdtq2i0FnZL6IftDRuwClyPw2aecNyOc4SexlPbSLl6N5V7gRHee2U5Qa-Ab4mzH_uPEo2AGg65mTJMP28P2ZNhB87cWn8Bk-_fRsvK4gLTee7hYMlHZPvQ7EpheKwqiYyh_JejRVeP1n3kOZFCst6zlMbVBxu4_lBRQcM_quTvwRlOEzGE1pAtk4K3Z0ppF3lHpZtg2EClJ85lD-m4E7kYHvnbXPt6ECNRr56RIi-FWZQfcidSa-XNiWGv69w5FGjxtp5psSqKOfY-Bg831l-VfojvFzSd0e55UojQW0n7mSR_NMwPwxr33N8CLlmwnVq_21FhGiVJj91qALkcE0A4NllGTdPtjI898LIg1vkpSr6g2H1ItkMCzl-_sQ4yRom00XBn2vLW4MmSCVthKQNsYm1Y26IsgwefPk5Jm0Mlj_L8kpdY5t4m7RM7TZiVeAjHyWmykNC9LkRlwt6NXFh8qq5mNww2Yspm3tfI86zOGHxrCZpc6SizVB-eJgFxyTHQ-QVRVGm_5G7bm8JYiXey1BpjvlpqGWA8uArYAVDb0Fy6biGX7xNSF7YV7MhHOgbQwN-hnGU_xSvxFinQz-QV8zMMm70bLwz8IvB29X-704n-hkHxE0VfWSt5WgelDX_NaAOHFU7BeFBmrypd3GOQ2lY-gD1jpIa9WSc3crxMqEKc-knAX9844Fl5Vg7Y9FW5Kq5_gU_tZKD3ehz8Qg9Cn5f-CN3WImaGh5ibaP1wEtwnLaMxKXypGmKqRqWaPIM1bLFyiO01sV9shJyTyVKGhGSx-729n0TNIlmIsMLx9Bpp3pJphKxZ-IpjE291WB6oAo_7ythpLS2SYzurtytUt1tfXkMm4WvbkCIUhjrPO9LDF-obiPDNCWEEGfRT60YuvAS_wDNkUD0e7oy7f-SwMpVEZ9YC4dqhjQezX7u_RmZecjeZEo3HHK-l7hxuWmoj7TU_9p7hGJ2C8emxYaUc9zXpGUOp-6qkRSNEt78BBQ9wCJGcVW0o5X90-gOy8bocxFt-EQyrw1UAx060PQsibgo2nhj9sVRPFi6CdV-jnzUrFXltLRaXZBMO-Hs2fovjBYRnMn-fq338_zYk1mIDDIQHwbg1p1f0JesjxN2o774Dnu-Ko8je-WCDhn_QOqfl6DLLQ7FPCK9sB46IgKjfvFrB-Rt5gH0J2a86Y1fTUv7YZd5DD6j6UxuvI2hTBM7mP8JoeRlpoRAgu8uu0YVpbSyl8f4ZMZ77VrGB-esBidWJiaxDb2kqdWwHTM3cN4flawsXBD_to8bXSDZ8xKtntzI2o5uFGGwrHZI6B0EOU8kh81oVCSNwLoUIZnfObD3Z6a-m5gq5Cqiaq6rlW4iVuevWbKQb7_Nhux4qj-LUFyTP2ul_3_lCu6cWV121Rf47vG_6_G9BqytQnD2WoQ6FkYbIcSrazeveIGyQnBSdjiR7KQtEpvtKwmb9YjPxSHaNXaxYlQpm6_sjOMgscKBXo-165xzq2ZtGcvLADbKLhQmUwJ4mjU0WhSEZZDy0lJfsXTKfTKlyvWkjMy-3K2TzE6B_gcGCX2j3UK5tyJjVVdpwyWv0C6-I6996gAB8CQm0ZVAvFrWeTDicccCbzF5lh6eZZDqAR5mOGHSisn8-d3oj5q2jIgBp-BSnnfa4DwtAustaBh5DMyFEEQAfiZv40IFPHXjpjtQq0fLPIrXz9b9Cyj9hNDTxmFnT8knUF040hG33oQVwQJsTmHsJpUcXytK8Oj5NoiNUJzV1r1SVIBIhrT_A2k4pd_HFCnS82eUx88nqe5uu1iCDq6GNWF-tiyM-ZumM3Bo-mpCPLrpVFZkPMf8muiYehLeqn74lOa6-J7urYxGuXcSlW7ateOuPQCnvTbk_vaXBqJb2s317k9sGJdqvRYR-Wg82OrDz1RyYCFEaIlDl9nPbMBoEedfmWiH--WkNwgyoMu39iUMJkRU9holhad50KdPsia_7IsNPnc_9wjxvSS0PFrs654v-k7lbyKoQD1VC3yJVDK_Qcpd_pHjm7UH-xldcRaltHzJEX5H476aYoHbseYN28xOvp_bJ0IHfiGTBbRK2kEVmGevX9oWDZ1zlCbJpx-ygJPWpEbIX0ft1IgceIHiouDpwIF4cNrBt7e8xqMMxM5ul3_ueM5wlXK4DMtGEmYFQgN0rGmtVMFF3lA0_QXKZSPHKjxi7U3YKBZBhHB2VqSoVn4R9R-fCQt0Eoj9wvq5-LW_S7Lq3xAx1K6xMiWGp19cvolEHpeb425O6TyMdN1gPyylFElKr3M-hLdcu5vDoGEd-aOffPc8BQQjiIoX6nI3Es9T8IKb-ZAIQITOrVHG69rk0bs01vnHDo9UERrzs3qQ2MtthdhSMJmuBVBxiKzRksTNG7BhgtF7PtYNZ7FbbPi7iYxGKmUW5hCWjekDKLt8uafirfM0ILOlqssAoBSdzOV62wlYnhpw4kctRq241ouGwS2ZnLl-5ACLQuT6vUJ3FiQZ3C53sjMXlyj5esz7aESe0TwyBwMLL_-LX92GBdPNBRybeIomGxQiWvtuNuxkTx4jKCorDCDcb6VOJypcZS1Q-rQILLdXKM1Mmc-JSP6cKHEitpXOtnGnvJNYIaiV07Al8AgKcFkQ-hT8FJR7YIpApFFdABFNL7ruyY_6KBPvHA9niOudohL3xRedQUEN0TNCebMOHgB-MV4YRTXPyDE-9kNdyjs3TjPqKmc567EVGW7FT9pj4I-Jpu67KVDATxwsjMU8Fl_ZeLonkjSMCRaf9a2o48j4pvIa-RWG3-B_U9eHQkGRvh0xAQr8miXmqOJaHpRwCExxLLj2-KPhvwwgO62C0ewHqMMKBU1FOx4Pxeosj8VH53f_7Z143qBFC1LcXj_4WTlMicYjtMcSSZkTO0Mr84ULqEVA6cKUL3PEwlFs9h79iBpgw6EZNbWqxZLnqdOm0KI7e2rgdzZfCUYGVz1ZaMxXuLf-jzh0OAOKcOMNeYwVKyby3e2vUkBvpPJDzOlrT8ZYKrk5sxodgFzZS3FASKdXSAnmH82OVBA_PQ0yKvp39VIG2HGG_n3AIQNiuleqy3ThcRDsumDqMeZXFxq4FmgkDppDByK1QcBmRon7MQUWJ6bCbOOO7-5PS-WEIaOwjjEvD2R8eUyZTwlPgpkBDP_W7gERLB1BU3HUHBh1vC7gYQ-dkfhiSnEt1_21jAyVycHO7LlCQvwbwM96e1ZzRdc6XhYTs3s2fXGItahw4r8FypM3FoEokiHjSdaI7_5C_K4oLVZl_VXvgbxo8LDxp23TZFs1kJ1z7yzWusCx3Kzm-UKDBXLdUg_E4dGoz5nY3ru3v-OIldy7reKWd3wg11hYFspQC2H9a2kZo3dpGikw_YUbrRKaJzewqn6tfIUDRs6h2-RJ7CiEBjv1nfqjQhM9Phk8nJ8U6-Y4AzvtijKXE9gJ6pYJ0_UID91EynOIn3yNQMxEww4Heij8bzmzhGZlkaKWiOfDmN070WLcvu7EkoyvKnlNU3Y70weWM7Z0IeXUhudrBeAthrU4oU6LLFPWM6wQkRlptwMQnbzyZbnfOpeTCpKCxLStOPBL1d42SS_RCbOM_PMaDVvLqnNIh7XEDgdoh-Yj4TOEqad9TOuFgp4pXOpGWDxExjuWSx2M4iteTTnRYg-PaV0aVEjz6E7i1kKlK8GVZBjVcj9uO2SshNONOfICPmBPwAsyTmPavO7aRYpQFb8xVPpYBPZzMNBVqU1BPBTv1yU8fhb-JrGW9cQwLoJNKYJmmf7fQDpkoQbTin_Rw4KmPLBsBey7SFaA3vHgfXG54nsZSvAKvZ-If7Y4-R051RalDMpyqfQRM83vmvRp-7rKLo8HhM6btbJTB0cmVvwHW4aiqehplFATLlLdWi0sS8bYsLbghEavgT_j47rA9xkQXCPMpbjU8mSHD7XgKR3x43-Gn8tbvo5UPxA3LaO5R8fANfvful7ogszyPaejCeFPQcA2fpU44UQv6jH1DdLMRKYrMVR9sqwVSA3JbFabzUG_XU5LBeoooixigFOHP62hBUl1FJistqw5er9pkegFMc59i3tz0Ves_Vh2kQT7d3i_sut68bbHrNZ9YLK37T8neFGf3rN5zmP6-93ajXDvHqeyimtAdQjev3K52-doyIrWLPBT7VdBQpGNaBq3XwVJV9EXsXggAsdlMVcrNju-X89l-5UOgx7T9JeOmdZXb68hqhQRNJt8wV6qPseMk2vEX3FsD9v0YnfaQzp1vAv-jerJtRVYbmt4-1iGSD7d5Cc4LIFuOWywFmDho-BU5RKNVac-Wa4aX5zzxgw1usQcdKWCwaftdOk8SPJyBG9LTi00rJaBMXdvYmIs5u2MVoEWCGWbCQjUXcIAQiX9MXQL7mSsKUPqqTcAzzNZusFRH8hWEn1PDXeVWnEgnAno7R99WUKTfyOYcT5Ggec8PnT2GyUbweihAeFOjeSceppy0DQhyVvX4-T8KU0ITHoNBriaw6yCfDpLh5ipyjoEocFrT0FOG2UBNVrNi-bT9PdDjnku3LsLyYK_NOHEhJbIVWabOnSdriOOMQfi8PshqAzQ3cYN3SnhvsZI38M3r9gmpp6SaWfMnoZVaPXZmkWxGwY_mnC-fPtt0swKH91R_PsU4rt3qiTxuX12TOtaXmQXuKkXSK6UJsxydPjCfKggao8lfmfjH2nZ0aY0vyD9hpV5lzDikTryajkhHHV_HqZuV0X02pv_o3UeAyPkcK93trutPmXk5Sjhv_Qn9nnsZl4u6b42MDRQd-ieHhTY0o-1CrW7T8CnRAjL0FDQj1zOHOq2iwp-HkP-VXVnntCz4lvSOBrTbiFo2XtSWtf4hyX3sHrdjduEGXXxCHSFHyivUBRcC6eBKNqqw6siaNeeZDE53lKK9fbRM42qmgi-s8_ZDN1rtwYDBS2r-Hpd1Ky74DnfM-xgyKG_7HgyYldfgqa8OZEAjVMDPMXwDe5prr3u4xYWyEpF-M0AELKl-04c-g3XUUl6siUYrKrKkIkmWcedEBKImVbwhapUQij1Y0lcWZ7BKM5AojnJxskSffZljwERbNuODmpC3vHwnS6rPspHJdj0eVc2g6Gq5MyRlDz8PRk0w7ABiDAJy5K3fXQ2OTxt6GwABW-D3v8bdLc464EIE7txlFDZgJs4axrp5L_5VM108e4GhsnjgcSlxAbsarcSBRgZh8965FV70pg6FVK0M3GV5ndMGBeTzBCIXEu_aaaVzhatItwL2WUyGx-jsl36VV3CIe50dLkIVoG8bPBQqRFcZxw8plaiWeRLvglLJVHYtdfUYwSdUS_Vtfu4MjiXr_BID3Dd7h7RcaO1iIJoX3Muj9RSvO7vT544YrK7t9GQbPo40-tlw9nLmG4Wqq3YPDSL9CXMjYBhsfZQQj53uaGNTU4mBi9kQmAExVYZWbORvoOVwSyRxyP8ETWSJEcOZsSwLzJnoM7kxbf3n_wM0Wb_aw1oxKB1Mp_vL35p0KBvjmkWY9TzI64joIiD0qi2irH93sYCh_ywslJuLQrTekDCDQGm1gOrlSDbp6Y5vs56KAk5P16KUw6syFM_fk3cyyVbarLXHL_LIr2RMhOstnsCvcRUVE1A1BQSLPWdvs7RF3yH_w1m9w6oafAjE0BlecXrjz0oG115GkaOQxspEIhjmrmJH3CvgGnSpChzQgE5XQF3mHFEgZZZcwv3HKukaIY27VeAghyaGQ-pMS_dpEf0gw4qjC4pWjMJPEolKgDmU5orxhuYkwHmx4-J26wH29chr0G7LeOr7oc0W9_A7DDteDHhTs36QzW0cYwqNYmjCMos7PRk7T3NJ-ln0gMv2BTH627k9Bx0BHM1oANfRFU-fhagJDuuh2tsD32j0I3f00oaooADCWVM813O9Cv_cOjegV2-VAlXebHFNXibguYYg9By0GqeINFEo4I41PPvaCAJr9MzF0Q1AJaQz2h0kjGn9nKxJV0EndLdNJc0WZaUNZBrJYB2QJYKz_a_k8JtyC3C8MFhx5tgqGXNCMfhFvPAGrXrIllezd2bzu_r1U-kwqF7PGsZt-9P6DUHGl8pL-V5b2sj4lR7jNgpTMfE3fwjKfIwveyT__s4T9xm3UxTusQCb___c2sin_VRwqzkK8nQAQXzmKmub3PO5a_a687jH61ZYePnh7j0Nvvz7VJTbzuV3Ao6hEH_Q6LiRRIy5BmFL7FQhE41SL-MBYfHKZkA3wyCGquX7UjJ1LLop-vI5s92X7818WDqWaPXBIlQL4w3NbqtyIv_jUBoHtyNghs0XanbGjO8zb2goPAqbwd1RV8yCfmgpu9fmmsNguw8CNH_zHKX6V7eC-Ek2H2OxAx2a0DvSJg6TNoNilHTCICclhK_wR0XA8XeYqCtXTuwuyHHRgXkh_l0FO--FA8kHgatpCNIpqh5F2Wux_YAP88Tw1H6zVMSjcU3vadY8gAUZ_bEegzMmKXrB9K7pWJ6X2hQsXPLo_xz_lxeldgZYhZ5kGqUecPaq03uphAaTf9J4OFL3BjyIQXkJxASIp21LyTGJofcP-shzwRhyzwvrFNERqObyQ6js4-O03ghTQkO3ya8xLtTbBLyMWiDERt2Q81ZmC47rNyOQYTV0Hj1Aklg_5Laul9X8KuhCMrlJrtbNCwbFdnFr580Iv-ccC3Hbt3mj6ER0iWpsUGpvSBM8A_EXjOTywXYyd3_GvnM731Rcg5_yKOrTntIeM_2kc8Rmg431_vHg8A7l9dUwbRzegmJzV4EZuCIO6viXTwraKgQEFNJZWvx9CfSFm1dmT0aQu3Jr7-2FRuaamutB7asauYYJAnSrQApvnE3pcodYYyltYpvue9SuewIe33Wz4yg4wMsMBRwxpKyTsnEjytcrZFwR95C3ixw4H_1CbU7blVwTZK8OdwlFRmll4SKKlhDqpTD05WiFtLAMM-fPLoSZFtpM-MeeTjuoZlrZwsr7p77rhgSbVaUDtbsr4xIWT8OkpC4I3w55c7s2qfSb2fowjpfF80IIR2iWb6om2Ijs7RkfPxiJ8dNMEd4mZddGqR20Ovqob0K-MdZXOsx4kp3O4JKUlreiaN3rPTCO1WNz6VLN_nw5NDBRNuKakwxc3xqwo9QFPo-4uQY0kXQbCWJ9vWokdMsuGUz6VgveEsR0oVOFvhSwflJwj7Ic3MQMtEcWSa72sqgRsr3gjAiNzKf8OtlOSdNq_HADU2KRFiZbv5hJufs8bTj4kJoh5Nf9Loqpv90CM2j7g5CGiLaPjzEzKbhsHFYxzP0J11BMXnw12qvKNhjM5XCyH9Mz34pMX0AQmQmTwsUSG74TV1mdI2jCuSZIRMU8KM27FBrwdSMqFK4hZJYJMSVs48xykJHIX5DUltf945nv3Osq8I8aZweERM6QHyhEwmlfAWXjsplWAPU0AWMAXtaQ0-SrJO_uIXkQRuuaLEgGN2LfQ4XS09GoClU8bYQHAjII98bN7iDzpjZdbgeOuyMh8FUZE-noENx9trUkRgbTGgdevLZOOmU8-oEQ5EqSNzmWF0_Ja7I5clVTzL2ABq0kT7TgFXisPgZb-uFug0XWTikAmUPsONyONnAEKXRN_4huzIXAi1U29Wz6h9AacSUv_9lF5Ly-lN7G0upw4vLRlzLoqGEPTY48StCYJgYfyCR167yYe6pUnxl9gex-0y9eWZ3ItghkAL4Hyoi4wp2woe9jXUa-5SS-G14Cq4QMOwd7JeNzI4lG6xTq65hvrGBC7k2JuNfWbZUbCl-kbdifi5i_aNOApjJ86TZw1aKspsF_XbrWzp5c_IGiSFRLC_ipo-YgPmDKNGgYrZ56Je7YV-AI8b18y5MK9QoN-qLjw7V6W2xhxpZmHccDuZioWWma6CbaZRjnAVnznD2NcNCB8yw-C9Xe9RFDNyzmb_WWlFFgYNtIQphamfbGZzoSKSGap3yltXllGXa4yXp6yxfo-PYe6E4NCmEYd4v7PKraeaIxp0-qvGMff5ovCaPqKxeojQzSXynvv7Ooh87gtt7FojDNpm3O8YjN-cqwGUNkMm20hyRoUBEVAheg9EVz_qk3MmHRdxxsOx2Ul-rMRReVDBuMvPwnrQ-MGfV6fKpS6azmQAxrfEE_bfh5uoKLwKheRyAQ68OjOVjlEn3J0c9vBd-ogl5Vf0pXOGn6mOMeNbmd9b2Y07PG3yCSnau-MzJLgDYeU6NblcI3NCtm2Hq71Y3JJRQnhfNRXP30Ok2uMsnNi1AUiXSp48JlLzrGPMO3HzzUutL54ntYYElGSNTEzzIeBv_p9A6m7CalPVMurOoCJC2RIJ5sJs-DusQP2co93Y4NzhyVG4wIC13sDK9WW-0E5TYrPZ8zl3L2a4gkmK31RRx1ZRu9Bvlk0gIIQF0uA9Xtz3T7xWZoLs5ppMazX5PEmSTAM9Hk53OovzUllnlyZt-ybIoS4LbuDPmx5oKN5qqKRTzaIssnUIbTitZu7Ba-1sbnCnQTtc3KnEuTvbbpVrJmZ8mBmajHrvhGdcZNTO19Fgi5jVvvsVn5DdrIAkxibEaEzIKaVWcawU2_EVs7A-jUZit96W-pFejsLHBTS9kjMML8SkRVQPWhWWdef3owXn7MeFmnCAv7Utw2ls_QSxkzo3dXnVnYTjOT5FUiT9TpEMH8VDOIdWgdcji8TLJ9-yQ70eRB7Va00rUkfhOMhfDXWsDd9vsss2ehUDq57C7jBTP6WRjGp72OOw44SD6eUECq6mIxWae63g4OkBQ3d8e4Oj_H5BsinMjO-4aruqOb6sJLHE3kmtZKWgTl7M6AWJ1vBsyodnek_SWtBEoS1t3zgZNX7OUr_xErQKq6ynAsfjUIIGjnczV1j7hjcCmOIPi9owu2GrTQO9w==\"},{\"id\":\"rs_0e88fd8705d1ea06016b23e4b1984487d2bacf5ff5e727bc39\",\"content\":\"gAAAAABrI-TFn5ZRiZVoc8O0czOmLomES4VAyaQxBahvf_Nm60Tg8bJ-zpnPPXwf9YauKxbz2ouSljH33bbOGwG_ZL7JAIG07aQMmPhoAY9lorcUbmHX34lcDaU_BHNQKnuFMSJEPKcR6mnr-9uU-IENSP4mXDUU0SDnUgFAea7Yw16Ru9IgJ7s5kXnpbPyGBhPfkf7kQhJMyKdO_56rVORuakSj-2NUN6I4u2LOu7X6Grcyf46mex6SrRRnmBPQh8Sg6FFUGR-PHMzaRnZMkONHvV6N-bAWTBFmRpkW7Cdq7xzXoFjV1Tm3Qvy0Jtwubb1rSCqvCl2PCnS12eB6bm6DLPiJOpOOsV4TE5aw-cL717E--NKh60L2Qnkdx0khCtnBc9NuHBx99wcLt9w0G72L5PZXmAwzmlJgOITE9OoY-sPmiteu7PMwwDc31NppP60fu9ltcAO90dQyCFhok6agC5jlwJvwpCYliSC-ex3hIuuwCPKsxmt39kRlM_KS7nkuoVBFH-NrRXGlVRSKZOqiAfE6XCr_DSU7-PiBP9vwL8Fldhy6sYC-jDw7YzK3ywR46bHv6cpZ6xzXojEpmyJrTYnp1Kx1oXkpjoPIyD4rjKuuanbW3A2uK90NcjvlXchyaYLS7BAVSCsJqWMUQaUUGXexX9QL-szgi5lvoIwBRFlj_EE0Z606sMP7a0bwuzh7V41c54mWxeVOtDVJCZ0Mx_1ciDYsFJcIihr4lDpJPvQyggMQedmHAyhqWZyYqftqOB2hf20un4QOhEo9zWgQnR3LLrkk-9SEtJePJm2Jet1vkIZrJ5uaKRyoPO3gtg3b5kUedKc8cUli91nBhxGrWGxmrTEH_oD5vyo2TxNYnPy82selt8-owLbvbZk--jdFcOzJGO6DK7b1BdblNEzL9_c2ozhu3TDDTwU_4tn6GZkTRm8GMJdQVHP_Syfh-JKfXZW8ZwtSj613sFMuUHUjBj7zPcjV-3DmcIdx5xzP-98Jj4tnBc4KwtMKwrHBhC07H7cgS_cYRNd6Uaz9-W4oKpgdYK6Xyc0eSunhFWkzz3bEHazNzDizrsoF0ihMYrQeuaw6j1kyHv_Y2wbxks2-GciNCsEHzpFnVF8-BRtJLJ1NoScTCe-HnaakWyNijQuM0sia7NbmymKQs7rr8vczOaTXx5FVeKWm0XJa69W6RmNIogi5CrxJoaxGui5vpD0UontGEa1zVCaf9UFV3ImOSv9Do5uls7mDikK1fEcIRt_M_HOBu608DEDBaPpFZoXgJzcody1jmsJHOmjdEDNlDWj1DsRDUns0P9pb7yguIrPB_6cmUFwpIVu8UtTLVVI7_Zablu-EhwAEGxOL-ZcXZ6soQMxtakY4LoFh8Y-isGeVTXiWDSezxGj5xvcrtVPO5afRnd0f9L9KJLsIpHemjMdjqM0QstGA8bDqgRgY1ucuv0nC0-93iw7PHcwB1pTdC9KxWSUPCh3v8NsCHm7EENN734Za87iwIQr9Qjg4Zvez498gbLsOSZd-A5ws4KWsI9K_E4Ao8MHyO70bAiY7mTPjirshCPdiseu7C8Dez_9DxK9BRfZZ8kZjwwbELMU6OrAs70MNqNPsHAaeqaFgPKvveBIj5x82je6nwHs-EajSPGxEcBREfVOTfAsqFDCfDX4kmVJX6F16nXyCA6DiWSLactMMORcaRLdemBvEH6WG-v0lQhFhjsCg0F7iosBAADRTrLkxS6W-OoRk664bftlB26CwhZMSJpJY2Q9Vw-bFGT194ZVebx4eAk4V2WGLlfFFvnXT4SVQbrheIDDpTinb_LJYQVVwaLaHUmNGH-oJn6mhGFgGNXPWfj6sPgdgGy4q18ugGNU-yppXosDB6388OOxAwlWPMbepA80sC0DFPTKBf07FCnhwjojMVzDEgNqUP67msUG1ZfPxEIxAvA4WrrYo4JNbnk__Hj8HF06jf7eBheeluEy_eIxCJkDoZb25Dqu9crvebYFW8JYPv2ewBKSHieHj7v_Q4c9VvOwPipfqyZxW4XHb6z805xkY4NGs84j0kGSWoZODBUnkBqzOPDDHg_JIgVcm9JHQPwiqsBLfIYgzlVszx5MzDQ6mFsC0Fpd26Sh6PCFwVv76nlrBCgOkr6rSuTx05Ic2XyOBThvXGRv_gncU_bB8KA2z8Bct5OXbLhpcZGbVraZouypvVi9byRA9O0avSgFFSrkr0UPySMJnEkEp4uu7ZNAPxMlqEkc8e_vH2m_JlEJDx09-kI_V_Dd6CUSzNUz2wNWeNyiEGAaw7JBN65hwrOst4pI8O_iD40OH9Xsrpi0EoiMbqHNpBqRgSpWiCKepqXsDLgOqM-Xb7d_qi6bLG1KtjQGeD8IITfhmtYaQUx1bOUlR3wZPcGHl67zrIhswphXU7BEoyQDN_TIJfGrcVQEdKx6EdEl7IlrtQFrkDs1cu13fjpU1q21zp61gTBZ_M603YshRXaQAGyJtbF8KKvjuH9LGFRZ3v41WNjouik7QoocGNuREFHDmLS98Xtfk6ZC1LiuLr7_tNzWXy-0n3Kg7boSUJmiomCO2L_rQo5-4hnkxkFAbaZucAwJm0q46a9q6mFRPHclFgj2wnTPGtD14U03Sj6q913_mrLxca_ssOykxXIw2Wthz1K4Jh-1xUSPp6MGA9Yra5c5vX5Il3WXVfws_eSv5Uu6idP5PRVgcflCOvyPuGHOK_XgvT0ILZIFYNY3hx4IJ-9OPgGS8q0R3AD_uSQlkqRX4AFbbzIAt_K67PWqWrULuLVNDVRdt3PvBHuo0M7R4mv8gfRMlqXLRTqfNIEOgz674CWA0NEGCJzlh5sF97mZb5A6rZ7zSM91LqNi8Uu0aNObvJr9XWNKKexAxAeU0Im17AqBHq6lE3JT-fcOuYvLTNYB9yKXcC7BIdarYoQpZk4UGGrwNVW1Jb7p513vXNoNc0hJpzdImvLiUSq3sMMFifFXD1Xm66DT4CxEJqOmKLq3tQBmS-LN0opQ3hmU33BYG-dabRniQv6HrO-WGH19ADTnMZ-nlugA1umHYL4mrz8ViAlRnL416RRenyit9zXdRXc8MdS2v4rDguyF97SvOHADaxiFuyEr1EJidBcbATV7RMzMfZEe7cvtFmCUDTtoNxOuc8olQXcx4nlXjIenUXAwwX9jQuMrvMvHbJNU_MZOsTpMdDKIH0ISzR8nTcwkWHmEQrs6ijO6ZDNssw9ZnLKU3wyvGUQObNvGWU7x1osP1U-AFAaOQLh669smeY-KDgl-UvpEVoJH0p2RmOyUS-zR_L4tkkvF7tXiEK5OtIDVu1cW318MghWbFoIrlkwZEn5z6LCpaJJD_sY_rlGgjhI3q8eJqFpP9R9db2HR79vyMhTAEmh-QtDJNLdpShuDuJ2ugnISUgBCZTpWWtCXVeFFnZhebXngqf5GwmPjmiVsvLvfHEhQlT5GaJO6zaSeTW01ybJVlQoONzUGKcrOm1tbJAoDP8wJxfwRiY8xh3flhy3lDQ9w0yGu-pLC9_ELFKzRAts5KKrznkXaEvxR01mWh8_sCHzewHez2wQLxPMQuVnU6Bv5np-ePbmhFEkRaEWoXNZ5vpRYWqFRLPh2aQw_grQz1pFynLHD_er9JcN6ZiltUTBJb46oCKi-pahot1alTqfHSK6zC1gC7jcBx-I9I0Wl9ITLEizqrtBcq9oQCyrFMYV2F-ELLaS77qOnp_GkAL06VQNQFdKnWCN3HzUkg8OHhRNE2_sfFNA1lU-lc0TfpeCj3a56805SFvaR35AsEIurqx0gk7GnzesA6MHkSnzaDAI3-lnHYKJRqg2DWZWatq9-5E_B_CJCHYQ974aNZsRudck3BCwvJwNbKxy2BDWiuHh-cwnh9A2D31QQqTsWpoWSphMMGX5pIzdCkYHPhXBH3fK2IaG6dcqIwRvMLtKwagb_YKP8rbxRadtVj8Bph9O3NUraR73wOlBHi8gGD3CN8WNFEZ6q8HFecaYdJOlW22Td66hY_jH_sLA1cGZpyy5r3RMfQs_gbp-2e6OgWX-f8uQU9WocY2rsf-SL5m4A7HmiGpAVehOrC6mq9sbIz9xzLNHkJ88x6nFikCAtdoimCdxh1OAeXAs0P43zsl4Vct5FPLkPMtJNvt6wjfufyorBd80lmJcpY_1f1ytHohxh61Ay18PFAQaVMZoXmTTU93cM7qu51hjKHUwHguDdy4ZGhvpfY4fmc5eGQOfIn7zdIdBVd-w-MnHo_ArI015q6ERP5XS5zFLlkBf5POfxrqCcnypg3DC41e12aiz--rzUe8RxLH3x6yr03dGQs7QTKm6yGUHMJb5GyaX5p_P7BTpdJRqrM-_v8NE1ON3KYg3Ym5em7rlH8uDOJS7gaZi5x__uGQ_-axrlljmIibXIcF0h_blRQQqvnlRSfriU4ETbWmkWHjpVV96bXrfVdYsttwRYVU-j6prbBooGj4BsEAQJAAQ4cHltRpPMn2Bi5Ti-cASN4ZSsNGl_whDswi1LdxMnr5DsCUYBvzxYw-4oxu2S1ZtgjUe4r99T6hNByidl2wpspMR48TLT1I1T4a4prjkUXHBcmQ95n8MjNuHfrXAXTKoWo-po-q64Np32nebWi6Z9Yea1Uo0PtGD-LsZeQmTBK1WoMiumtd8LMotij6mVNJc1PtrvOhuZbiACgw_hMw2CDdi9oyq0MlXdKBnwQeV1PK72SOQo6k_6fNHZNr8VIGLeAU8nZB9Rvow-ooW5BGottl1nP83PIuU0YgGbtWKS_p-rczi70rYC955bPgVvi2LeRJDn8bzFijpMAYgXK1wSf5qi3wzio4NoOlivROO5T9wSEH8vHOT_Nk-_zJTPL-ZcgD0mpWKqsT0dmF2Y28bHKM02Bw_b-e1GeOZK1JZj1Fko_NHof97HjKZcjyzr2e4oMma3-nnr4JiZRJCVwz_ccaO_Q1toLwTd3_LX249GB2pJckRYud4HbWMMABr4gV9FMGEUvyyWIWmNiiIWCbyQFM-25l_yBK-4lIUA92J0jcDmg8I4I0xEHZ86EfFVzMeFoIe6vYJaRjI21tRwSCHnNCsj_ZFsIHfjI_10DnO2Wqa1sjTgOB72QP8IF9mu_rM0sTNjuBgpKJZbiKt4fUnHRjyKexprcLOQ1qZmKAyqZabHSVafQ5Fq9H9oRCYeFW-cw039fbgCMrOMWjkOCRkaD9ZxkZZQJca-Dw2u0ht_n_nYKAqGu-E8x4QDNIQ-1bW83Om7u0XM5z3ijMFV7Pio3PG7arrPW4AbkkhA0oPwS8j_h6Huc1tPI7TlAh37tdIS2f8RkBeoZCZHc8upnnoCZgREIrqOcrsDl1_cP5ah-SUD2Sd6SX5xez_n7oPZ6gbwusa7L69ufIGqLmroMINdSTX96AaeK_ynvsl4Iy-D8BNx5a7R5aLFIZ2foOzsCnJs4VWan50m3OU6pa2n1jdvIZx-chp1m0I1bv174V31KLZtNnbBbE_hCSiIzcHY3UNEGH2UjkgvO8rTBNYccGkkVaV5h2M7opGQ4gzhgR-mOeK56ZxWmBKyC6r_bxzqx6R-YN1-BSvoWzuRxwu9EFKXIJ14AP6uLTlo51a2RD31MhFas7qvQkh6V0aczriHbeu71u_VHRk4pghOkcTpmb5Sg4APcmofVDL-mo0o8B9qVanMozHMwRojmZt7tYKa2Bsc64mT53xNQTYJi2GJwcY1SeEVOR36ZWBCcDbRXitnNgSRxY63B1DGxG1eE_L1Pw7MSYt9mvVOw6-saobSbIVsLp4pxi3GZo07yncTeHE-3aP0r4av9zXLV9_J0-KAu7uYLyyW2A5Vv1bQFogAVsPwPg8oec1w0h890jN-hBJb4FdQ6W_EK3u2Zg-LpfXeTBe3w_MhkBMqsilujuWegsqaetuUWomBK__zYKA--1aIa5yNWwU6bIS7RQe1lCKQe2lixVHTGqk4IMvcuA_A-DvCgss1O-VynjuQ_eGQjHLtRML-yE16lcN57aEgsLCRKiAQRYjWQuBFa0a8n1qLem8AmDWtC71QGanIuuflkrWxsYr8SeGgC8BOCN60ifP7S5Bago1nuQFDTdqdJM_VL8K_A7oyk06Tao9DWYXnFAeZ6P4tOTc3BZs6pnK9VW_TL_Pru7Dqvr_un3Ymbgwq-Uf7VoExoqy0d-sLo9gvJpRYI60rJfdP6cbl5kKzL97v7YzNizlmkrQe1WkkmG3XhD8yd5OYh0XPp5cWdxLH-px-7LZ_762UU8IQD1zq-52cwgnLSslrEPGTR1CrHTHh4LmhWO_auC9CbhIxtKXJYNYpK22PWWug240W5bgo4f6JOiXbuJu11xF5foqD1FmqgL35AZerblEdFfs_DtmZL97pe0gi0f4Ae2ifPWOnQW6enKuWdB9nkjrDuVIveKUmGDk3KR0U17ZZAPfZErv3fZxrKyrlQldBvYhKb1fRt3Kb_cxtPVIdWyUaxFAaWF_C6GRYt9r7BlOteeh31GfIM3ZIaOV86BMj8YnjiCYRHMWu_WtJAZ9lM8tgz-yohNvyIhcASCPIuS3fTQsfFfZv8IlcRBLEnulRjO0_m6EytRdxNbbY2fcLnaJRqXrYkn7donD_h3x1LI0VFEPGlRyCn9nOfQFHvIq-ECdAG1elKBOfcaTNposzb2WleHUStIGCUf0ZZ-1A_JdZM-RzUUAEijPCypbm0jqhbxNxfd5yB4esGbSm62aUC2CdN7G-sH0ZZTrLOTjZ0jPQF34FSxNBSH0YPMDLD-_te9sDl5mKMeJPeQdMOmrn7OpTwhRAX19KXU1JyGzBeZMfMarfJfwaA14PRYETmrokiHjPcLDesJOPfjhbsP-80r0EAiOjl-rBIdNZ2ZO5U2YctD3YBRQ95pG-KVIbgVfDheNjE8cHS-hFNhkUtcn1YhB52qW0G-BwCAUq9Jqk0aAqYiHo0vsOn1pzwAF9BFlyAsdBJfNw39iBhBGDfAGP4kL3DRtmuHqk7MzLVPOauT3X_oxI4EdmunwvQNmVx_opNamjKO8Ln2C8njSD2mJIoQNzN09fG_uMs4j_siPFdIHeCVmh1BicX2PrjRo8JFHrZIw3vMTtOd0gcquimX390-IPPn-3u4ieiPqyQvn1HEwz1XrBXb0yxO_z_VlNjs5s7J0xsqC_kPQ45N4VfgNzVy2imn_4RrcduQYyCBEuImmuOoEob0t9UM5tEs5SdDrrADrdZglA5yumcyaogfZtJe82WmV9cBJjUQF1UdUqQNI1bAGM3YgESbSjxhtGISKsNFrt2TT3TT9B-BtQkxE6VmbL-jkmYBfAKXg9ug5qSmPV7uRnBbKjBgW_QsFyXX2kvAU2znuegnyCOE_NfillQDs8wF2rmzs7rSQ2ZcUqr9Y3ofBR8HV7u1DmB_I8H5WeoIReyOFu8S7IZniCVhyAUrmh1mDrvutvFw5r6u16aFPYpMqzgtCaWiVNhEQoPd4FfVez0OtrjQQ1L9mr7P7lYI2vxjfsEjjYjicmhMdE2i57rU-tjZzztgYIDIggtZ3-MQO-p_59e8CkkD7s2Tx3WAtZ98tHZKOU_1O1n0Hc753nkGH0mg3BTLOBTwHqJK5XetFF797xMVuTvF5XW884rfPwQ5-tl13zkVNzgTDsf0xZbY_2IqbA-ZXKMXebUFYwNLQ9DDW35IEDbJx-goDS2aZiz__STq4S2T97khVTsLhqUZBwUrg6H7Nfsc7NMJPeypO80gTMH2sLmFTYABYTbNgpkjF2Upf5JLwIOlkBJAt0gqynjCW7ej9CvVyrRlvBZB0EFgsOT6ctVvQoKoEFaUltuaghcSs2vGD64XtPlHPJ29zpKnJywoUnkx7LE2PHpJtXyLsIQIsbQbMhqDtUzq2NIHX7K1wgnIayAVrT_ObXNjgyxOVY-wvTfbaiUOxV_Deeier97akfT_ZEZeHrIyoRDRpEV23O0xQXY9hyF7TL8JX4h3DrroXQrzw7QnOnZDtaYM0Xd5kjhBBOYVH6XlP5Apf3rCXQQWebfkzrGoiAZa6ORyx0tXZZcalzyA-myDUPcjFa5piqPcloFz8Ol_FMUaOPOjA52RwOnz-NEkcPSHWtkRLOAi9zoOV4iioF-uNiid_65NfqO8I-wrz0Wj0gmAp72GvFoiQ15Q4ZLyYv8ecqpVz32lX2UaktclEZuwHGPE69m6TlbKClGr5Vm1z1mP-sMX-LqZ7XoVUbb1uvXjjY2bBy3qQ1vELAU_uVsTKKBQscxFt9iCjE9bSKk3WxNpXK0ddot3yTkT4QDe_KKLkFXbUTAY9jDVmpLeIsAr57iW4tt1Wc86mGIdiAbzA0kUlnsMRUghwtBzJpCNTyie2WQnAzw05e3DJUgFQhhpRELt6yFfsaHGKBLv_s2HyvNTsBUn8U7DuvK5A7g02iYmStdicj0BRxLaJO251yK47aVGPcH_S5zZ02I2ajS9vf9vnkrGb0K9_sEx5MKXOQVckCnWA30TxeJO0pvvZc1GM_I3oo_gxl-ypSrDHx4GTYeepDCSdNGu1Owy3RYNJiQdQdCtqpx2sKh8YQ6nbEgraBVlNzC0yt5OyWagaqjGpQxYEWagq730zhf9EMfxP2MnTKZ2fljw3HLYV76Q4mb150NLOoLAyGts0uyW1YsfAK6rAvxYmUSFuBdnZBfxVKZIPw-waUifwb_kFNyWrlHcZjQHKDPtbVjoCM4X-DvQeqLo0tsGkLUq2AsjPWFrZjxnfLPhO7t0DxEFaJiQUIACiXv7z8jYeISy-ylBUsEGH2icBeSnlhNzGxkgz1RImTfP3yPU2gFThdmgHTGLDgVJe_2EeSFavxW1GfsXFcEZRspn5tpnzClRPspmwaFMSihAjtdyITWkaPkfCo87ekGK0PCx8THHtD5HxYxa5-cZeRHsXuvVE4epQpnq9GP2PCgjwI0_eTem3Xo3RVuPsDDHlxuaLmiZIHoki8o52qgYWxAB7UprZuB-z2yF1bpZ_EiiXM4_bc24JouqAcb05nR9TzglwJz7g3xxAPJh-80EgcOoT6PN_lEDQpsEiRr-Kenm630HbxnRndWp0RJC5HQeUOSbPKAIoOh0ZjxfFV6hixJ9jr3NP3E9b0Gqmegps-LdND0BBuHm4PtxsK9cazPs05-i7QyfD94fY_KM1a9bFUFaGTw5C2a0ArPyf0UFVvLzNIl3hz1Qx6UoAyJwuYo6F3tKl2WC-3xzq7LNSQEzOc5O8XOifWILpc0cRX9kfM_Hz8v6xqC99E7pB7CEXc1tMbxcFNUEmM547HEngSjVShIuTEtB5xb9QQV4bjNBtfcI2ktHcXijYDpg6qMEnHMNy2wFJyjmxZBaXJA_XToza0o2WIDQHR5znnnxz0M8SDiPGzru3nRJMkkHGgKAygRFYCxZ2EzSLOEWjYArc9W3zAVBCI6fJ_IN0Ojgj98RO7oa3cMmZjLCRfb4Due2lEnZ-8bhyqq6q29pj1J62gfUpQ6y9o_JaiTUJUH4KpBTtauOlYpgACgVZ765qA9GWPgDMvPqqCkw6X9kNVg39rNT0TxVbU0plk0AUQCKQRMJtYAlH6-9iouyk2B-w7dkoyAaEoeJ7Nc_hXVhASFNKSEhXuMKtGrr-yGOcnNXkKxBw==\"},{\"id\":\"rs_0e88fd8705d1ea06016b23e4c58ce887d28ead79430977c74d\",\"content\":\"gAAAAABrI-TdpN8AvAkpAl1Y3JUSWz_KJOioCl_D9yz9TCOkJfu7l8tdcgk1xehNH0xzri3YWAaOh9KcarNHAcPF5g-f3mDXx4xCASp4nmPNVNtaQhWVGDZXXUNWseGOHVKcp6-WCZ_2H_vOr3nfmKghTbxbp8cTjWQAhhTczxm7o1oWtt5bra8QWwkUdGHGnCBCtk_K2_446wtTSGdbpmDtjCnVBHt71qhgNVcF9ECXG3YobFoKRSHHjyoZgypwXzRZ1RwyKbKKqMfB6FBB3XWQm7xqPwLflWOTsWlXzcw0p2VDCQnaJqDbLgr2s44gIoH6WqjAk5lkcEHYXWARgvkWUFSEE7pi4X8vO3N_spa0kMGEIZ92vMuhGLQSpRpqK02wlJMRSx3hCDxNBi0ft6PKBeZpVven5LorC-8EHnoSJMSbRqhNoXJYUQCXMHePpgsMazqzYhkx8dRzlJES8d13voTuOgJcmrYk1MH106jmXguWbMcG5fzicKRepu-ugmP3CeSodUdun95R6nZZFhBy8v_Y_dMdx9FJhGqLYpPVivpCPr6wUklAvEktLu1HQ1HKXIqyewrk_lioq8CBE3IryFQJGdRvPuxnLv7-slE3lrW40JbHs4wh6dOCPEhyqs_YUTdhCGDtIygw05FvCABHsugtv1U479ju863KdeDVVbAnDW2gIjuTo9NHkeJFZjnCDwORAsRWEGVQ4aJ-Fo3XkZfBm6IWUJIQAMj24ZVYbCyvPbtdytBp3hPwDGWMMalY9BBbuX7Auh3jDEZRepfop03grXCMzB6LwdDEn4abvMRuo2Xm55qKT7cysjHtuVGH2x6UyG3n7OpuEkFa8UWYmH7ZbWqtUqtqObjQMhe2j_aTpKh4jKCuhTc3Vo3GDALN83Ck7qkAI1nWXudXcd9T_GoiWl2GpkAMNUD7vOZ5M9BJkwz0MWnKeD8v9H08Jo2M4NtFiKzI03Wjd6PYqZPlgTrlEtpYhEY4NQnL4HGE4gnLJDGiyJwYZcYhrIWID3_tQTZqx5TNatW010EB9UKPZxHUmMTLDuG6UCEcnlRnw8xKzHvu9jOaUpUz01xH-4-YJmbmS7v6ikTokKou14nrXruGjFdwYNGuqhgSC2FHLWjHMEMo2d1UOvjSbrcF5UYsYQCn8gu6FDvGwR7Fhom_L4DxSen7qrJVrxf-Hg-qPX2C_pvtp0XHDO_58q-zh899P7ALRnf3do1ErHDld2FAt9ZvOLGLVit7nGdPB1yFxYkJIGyDdcmchcy__Q1c692jjCe8v_wC0NlewmfjuHpTb2OJMT0jlBZdNpcDHn42ckOWjwoO5EGx2zvB-IbmJ02c-Pfhi4ZOuqb7T60V66tVSgeVD0TvgEZ5F7bXdHBK1WniYFpqurTjlDaFgySv2wgC9YEGt8aWZxSeVg56otcymgM7BCKzh-WmfZLrhdifyAalV2LAha8cXWAEFQQ4bh8_9kEGZ5B7kpm-fw21wYlZczPd38vPC9XKKso6mH4oGsFkNOPP6LbB9uuv5V62-JRamGOBJNK8wTTwIqyWIc3wcH_i1nRNPkLKhTYhsmV1HN9KE4kDHNQuQBSaBp36Nndh7g5c8ptyaiK1vXhrg4prFQs3NZo8ANv7YEqo-5gV_HrvSSjUyA4UiufmsE_xx9TAJ5DY_Y8LidTppol0pkNyzInuXVvwCAp3T8IkluGJ-tzEULU2P7JL7jvMoFd0yN8x15dTIlxUrzKvXIxskBEGlY2YLL8ZVcWzvdIaw1Q8lNpZjvES8llN8wPHu5ntbvQelAT669YRiHRkNiS3-KdfLwVkf4Z-HCcxwHbLy6lcrop6K3vCguycKhgR-yVRgaK7qiJ6HtOdoDnhZ9F0nK4a9WyKtM02S35kajfNUc11LikogZXbKyRo8gbssrA1mDDtJnpIBc4Y36PIU0u1wXzuxTup84A5sdv_C-GWdzSo3obmZhRAydYm08o_MJIAvZTRz41Q-AR7SF8mLm5xt2KKj-ZW1C24rn530SQ6y1HPFHtMcaOhI6Jzk3BoynzdX9KgX7uBov7SDR7VEbNKxrLnhEs3fe5l2x_gPbVdRzdDZUNkPEeYph7Wp0Gi_EjWWtbPXHICc0ufIsWltTJoWEMZL51kDWRdMiBisUFOsqHStQmm2983F8dX3bwcFfWoqbVf35VGin_ZzXCIYhhOc4zKavLrTtSJ-0Hbd3jq02AOcksNSeVP3WgAf_TTlBxLkHrWXV4ke6pb0a6K9tiwKxAJXeUaM9OAURUaA5QssXYBcpyNKofIeQJAuD40lHFyWelP9ICH2HlfYUWSYFiyUzo8Cea6l37kzgt3mXDq2U8JUk9S_EuzQWCv_3l1_LDikeHJu7cGmNj7KDUOMKjq0CrQWDN1obJpQjIGePNAowuNydZFHUsFJ-hJO73R9l8NXhhTxT1-DY14Lm1HRmIx8QyqyxnHcBjQ8A9PzZYEi2ccQshB3PYM1O12ju4pa4HQubKsP_EUQNS-1TAcZdQMJG9QevqqOl5jArZG7JIBdcPulaTSejVVHUVa5-RTdj-XkityQ6YZj64qHNvbjxIQgCQexR7RzoFJmiPs0uMlDE9aLTGo8RmRMn6fBcP56by2aoBL41IfQPqjcb4fG-kChx6_4JOdEGLLL08uAo-HUb1K8rgl_hTMb9V4CLYInqcenT1yFBoRtj5232YekAPDfHcGxnR2wYa4P5nRUQuIYpN7G1btTVlGX7VIi5OPLpFVOs7i6d45J22G93TpO7zjofIdZXzx4epuAZVYtLGMM_V0iwxMlL6LQHLQ4IFoi9StvtGUBOPk9X7AHgSAuniu2GZXtNn2emwScoWxZ97vmGrxaGEZdC1Wbeziby8YHGWdpQDB95Pwm6MpUnBVH43Xsti4N0FRrbdgR6XpAq7aWw7zTSVd01kVCevOECyQO7Cz_cqybdT9YuaH7tdKUfB-YxHMQV1TaKJ1rMImaHZAcQB2Nic2Fxqz1XJEuCJrJRhTdi5Sk4luyttghLHPjQLXqTlGol2w57V6YAkUri15EFF9Z78jBW2QfETS0aYzxnW-etgdRlrel8jW8m0My0yydxWCdVeR7OcFikIvyRV8dMz8YyOwi032OPy56nbvL8Nb3Jz4q8n71CwMkD0u94yUazVbDOi4U-0NyiII9k1hvWR9B6yk80-3cbZT-py6PZvNI-nNDHvazyH9GlBbRc5UW8W4_hohauxXcgv0SEBpVHvhvkVFlF5vG6sUFyYVBbzoNZ5K7sM3JE6Bo5LtlvNCFtBinUGsGHDUtGCpKSZ6sd_W7UA6s7raoyT9lHMs6mVFJFz00bQo7fneGJRSVWSUOl-uKlmB20C5wlOo90lEZJHa2PLZKPF3XHMjlinE3_1nDMb7PzWwBCa9W6Xat1Eiz98hNQACQBi9HJdxH6M6E6305Yd846YIbeeohCyZHjGnbKFp1HjHqEs3z_VV95vsTxkiagVpuGa49GG8HAVBtkA7XTd3qi4GK9EWqZPWAIarWNyQXBw7PSTuNEeEunQzLtjvK-Fc608oTf9lJW2NRM4Efk9H4Mo8XoANWVas2f1fJfzEiuR8qbr1mCQsIE8YjTbZ14OVAhgfb__NBNMHoksZmiR76VMmaXc4Lv1wEerq6bTNqYP2MR3Ekhwds9odZB2n9GOcq1EmT_NjWG0AgllT7Qfn6KQiDcaJ25gab9uX9FDQpdGN_HDwFy1_RoLzFcfYlBw21vq-XhI5P3z-hjvSM4RJHNS2VNYwfBRudC9m6w367VX91g-HHSMVzTd6cfJp117LRQwxww2xMOfafzOn8Ae3Jyas6ao-BH_L1JyHcBGM-o8LevcSufvFLS_UYtEcctK406F5iTdCuEE2PJJWZTYSW5Eh4NfK0N2n-oRIrQdbMYqnuM4qVhg2lV3aP-vpAY118juPkpqeqPi3pbrSmNYJm4DbsAvrlD7iArfEq-2heLlCjC-4vlVfsT-qk5K6DmvJU1M2K5cnhM9UVaP-dDxEfUEusTl4CNB_tD4iXbDNs1HxLWcy6XeIuKiRxjcfMRuyez5GIZ_a6bxO_c0sKDJphLhlmfpNDDFnFCc1YwpW3Hs9oCt_6hymHrEwFhLUqTbeNldmIwqtXXRSZyTW1QdWkL2Pwfx1eMDqvQC4XVTrgvXxs3uzCUP_KP-9VAU7APmJKXw2zo5pGjXKxGTQtDq4nNNK_JpPY-aOzVh7uLC-jnmw-QCbaSWvVuHrBDnNt-00KpbLq0-BT83Ps8gxKQ46a8X-GoH9OSMhnPY17-9v_dafZjwFXqAmCNnKISalMYQuODBpPj7RBSFuNqwZFiTAODUrrJOgvyW70oyzfpI9GFcyOQwWfI_DujkkHGg5gwtw9W8WoVl5GVnaKa5EslcbWFGXo5m7gVxgKxaQGcHSlHAW8tmH-uHFVAG0W6J9Drg6KDBLKM9kP1bKd1C4RSyT6gJfLKu2KTKFXs7rEXTCvlqVwVFwDPbEdMTgfeu3Y2e6lB_MjNXLRYXrN-pEB3yUq0qku0CVrdpWAI4UmMttzo7Duv2dSVi7aKL-KpUYDGAuKEldIc-c6W83gauvpHAafa6JpJWZpEZzedygurV2pei2W0yn8dQNor4uSoH8ZLdTJytTe_SFnmT3OTA9o7k9J-Uqtn5XcKAM6rsYeeSjgauCWhSptT05BeSYEpvyJu8T8eYb0PgQGee-2amOo2E3JhZH4OGJREQyB3bE7Fgfl0Z92ea3k8u70cuxpWlptEcmN65LHh_OjHiW3ZZTyo1BmKd43Ryfw8HW_Q89-1ukXNKi_ScU5BmAVa6NjIg0ueV11LRs6-3i0QuABr4z_tXFUyTc-X_Ma_MnDTLlr3KgVFgvxQIREmB-PdkY88oI9_KPPsuAEz9XXgGJ0RRDptqMULbq76oGMB4utjsI09q-cuMNFxyMG45DvEO0SnS6E6WQZeZi1qK157aY_FSB4mhOm5e94RtaHS8GVLaPcr6fT7uzc7BpzTcd4xPSVKYV8iIEDpzQG4BHH9ZoPZr9FBwWUu-ETKwKM6MDMVy19HC3EB8uW4p3AeE_9eW8qID4cdNNwcBVT1ovzL2TElOcF3Q3E2ovl5LSLjDeNFPcionrjAShwySk6YwQmqhkpgmcL3B9DqA9DDIvMH8AhZsEeHYg1WgJAJg4vivOBYs3Hw2SuhF8tpVrp6YsnYzDW710t54WMngDgEAbpSOBP7hbLmXItFgrCMfva1m9J2yIocfge2gF_zrbj3e4roeBrGXddYNWSdxCvTlVpn8LFapneZl0_ywdXFGgLdRBkvcC3dzGgtE1AJ3r7xHgJo7TUT3eOZkm8ap1Khfo58sbkLgkO_-HlGThR5R18wraLLgc1ZQfEO_ktCkJYIqgOwgFFgI5yE5zLE7Os9vj4NJgadKLS5AKKJyrpCR6TEvaN13WysIOgq6qnsRaS78RYxVMuwOiZ0N-q4fxdkGrdlDC9LDvd2_gBRPzpE3Qg-7TTJNmIaFi2iEXUrdLruMyFHGAuF3S82MPM9c1lMhggjCTAkc2SvXCACXt2KVCZTkoAT8lSTTNvovPY-qcZYDH2CtZ16xNO3V1InOTqSwp1YLwVhAua_UwWZ3WTuB-_lAnwqkDKYIBUn7Tw0P8878l8JsOklU_nxwaWfWyNgau36vIKt6sHC8XBt6PE7YKwbu3TD6TkxxsNgu_zzBIzzlN70VCMoZRH5qU31fdQ-uyk3DvKiwggA8Bv0jv_TrcIcMUT91bx5bPjwKOYrYCC38DO7cVrUnzxB5nPKuX8FuAPjjooLFQ_WKtd9woOBO75GhpB-nbwP5sw3K1eHAVQyQx0KSemyxPvX70sspPBaYH3LdKvakyUqlPwIDx6yggIMZJtDDjA4_3jesqs8K7EvqH1eqD91i6zduCU5PE3TiMAMHSuJ36hZdcMBA3SAcNLPog3yjUk1X5IHDNxkYKwnxUXlj34x_gWcPQ4NsXq8HpzChFVAXu-lkMJpS_jl35D1G-ATWH6clRN5nFeHq0NgV55dDLcdcDbeYpfonpFJM0mFw8p5dcB57-R9H9zxiA9flVn66nz9A7yth6w0idGSBZj42iIBAICn7FNlMC0milNO3DpcuiH1bwXiszgZ2SykAvZHCejQj8s4tiH32vQq_oIJzUhGW4jIgQj0-gRdVcEQOPbGVvjakhwps5USITVg-dTactLjK0ZWlAtGSUZv3s0a_f34FqF4L5XZZvX0ycwEVEBehCk8-zo8mtuCTR80lJPxiAySejFuqO8XkxElRH5XMje1DtotFghkEqPRQ6ich9RWey1_Q2T93eGT1Cix_EW-Qc0SEX-MEFY3mZcIiFtfoyh-UHSYcuw3ENbTfxB347pIubrA0japXdHUQ5-dGPyBike7qOaImyoP_Em_iZ-grj6e2fwXSWqY9SiQa69cTjXT6SRwVYP4J2bJouD6wO9FBPA15eZYAl64WGKyNcR52chxVtiHjVedpkPt3-qcQP5fTpXCF8mKfX3FETnWw1V1jcX_7aeBpwQArpWeDmLQ8iD3IYEu5Diy3QS-j3eVPK13wYohPACgj0AXRTmzX4EgpVsQgGg3xabyS89QRPPfNm7sGoj3jHcxizc99um9am2rR1ltLyPfUjkSEI5hcCABfw15Iw8n2GBh9jWA80NGW3MLU1GxcILFdvDJNVSN0zmi3uQsusEb4sbykCLVqVHR0WZfz5W5SdbpO7wfbNl7aBX6mFo1Ll97F-Krz4YzDDZdxreDuYbvdzDD5H0RzXc1dHfCNrWtFR3gGh8Xb572P5HdjerOTVybWkTwrzzgO9mN1Dz4r8qeZktMGHmqI2yz_bWla0BhFrD4JrgvZDZ0WQZDMZSDJPDOHW8QTmWDaPo-MrUwQDNxGhE3hKIVHJNyy4uwd7oMg1shNcv2DTjUDL4U9ahVmaO1ZUtUvdiyTv-NoQ7p0ZNitBFkBloMiJE0rX3K7EW0vuR9qn3XgjcyJUkPL1uJMeNUqgcygV8-ZQGEcdRFru9qIllJrVuP5JoBcE8pqy16xKUYOO99SPFWC5ASU4j0eT9emxIWgKCHEzq6Ms2tecoCnwV6jRIkitQopDODJ7jce3ihlUo7wddCq0wsFfB_Ll7jqEUbtZyd2Ooaat8s0l34mHNKaDias56FkGs9Hoqa6LIjSbRJpgzFAPt_zkuTkuCf0HsKKrq6Gj5MeI3h8kp6VX5I1tyavSmH0762q-2eV_Q_oEaPaMummlVD0efQ8t_4KdF247lUq_Vlq0zpeZKOgCvAL3TWBZoLY8MdrlUp8EGKK20CUR-doMBCvRlOf-DCpCBbrYIpiOyMpknfh0MgqDoT6mtczcy4yOdJo3dokpvXtxsUTJbxyJmjlBeH84Y67tycRf8jik7jOPcQzgy6HhjDpABrVOgt1_IKc8-2cWXezN8A9PIz6yOPl1NDK8g2iAlpC1tOJ5hk1HpYZ9-OSiqYAAAhOf1VLGFntkufMH4_wo6eMgFk1dkOn9A6h-4I-hk9BWs4SKDrA-lVsul7McwuYENY3KTBGA2LRpUB3vriFJ7XcaRjYRnCzhuRBNjpGKmZ5HSjDlBrN9NPX6amd_dPI_fAUqAYvFB6bATKTzIBxyYCvR59XWQGLWje9PujoT1J8WerbsRC6SW6lKdtWJQk2W90VK_U8U325uKoP35n6LpXfJLwkNLwcn8NQFAplsVkTE7xYyGWbjNue6RLPRfbXAMmuxyeQDehrsbSLQnlRsBRjTciJEyOv9VX-knSjZp0bW9KrBqzPL3qkl_S3k9aBI92Q3h2oH626OF2xEuCBwkLecKGcNAaNLEUe5DgvnjXDGOy2YdiRxOpSMjCC1LHXkMRkqaxRu3FzaenBW_rK_2fL8ptgyrHKy4tNmJH-rgCbgv2GbniXvFWKCMXlNQG4rxdotUR0x1a-O_txo7xKCDdoEZdrevw1CqkjqdUol_UkEaLVvHc2X5bSckXVuuhiDwlDSS7Xre8BwBMVV-IetZt7psPuWvsrpVwpAheZDBmlp46SNybQUN9eyuVcTjjSRoaMw4Ammbl3WACj8CHpycS7cZGs6e9SlcJp0bKsftnArm-MOpZyB9f8vhwtNYM9WfXS8B5TAyQfp9egjo8yM66S-6OlWtQFNqVEIc9g4xpzcfpzxby4fn-XIP1C2zIGE6q0kePwHY1ykZUK0X-lnlaDSyzn_-kpL6sG9kWkU6E4dikwsDGRNgViAT7_7wyz5in5OwTr-i3kDSt72NT_nM_hOLNJZPVYlmLwrhsnKCfwqKijGA7FErfurksy1xT8AQRU0I4SRjlfV0Fsewcdi_wBTgVmkVIBVg8IHa3uKY8VlzqU9aSz5ojex93MTWWXfHr-5jQHyaPruR0-TYBjkZ76ecX2Z24-BDCNNJ5Mq9MPdIcx4KKp5D_qjnKzO9cZ-MizfPcAgg07goGQmiDM5l969NR1Ob9-wIHGD-8cD6yR89GkphfNyZvQ-kJkVwPcSD9IbQFvyym4907RbHaAlKAMtAg0-wOOwOTZ9fAl9GUwH72UphY9VUuaRPtEooVI4rEZ9K8hcLAvlM_-mTL3m3TYhdZTtPJvJrYOAKk2Nd9cWCBpc09FFtsSEjyr9U-E6OFpiIZ2mpJVh4BAjDWC5Q4VvdbBESa3Yz9bXXJxFZcSZa3mAV6w-nhKOlizbPjGPgNwtFeYvJ7QH8TZlh2lZwacotMqSxATuWOlOzftcY_N1LNhZMvhxe25CyPoNy2Mv6SKMg3Du7fil0ERWwzo9QD_rtCAd48kY4K8WQ3g6YPGeyKGc2ext8zO_ygLdXH9S70tgvfpijyWF5kJ2O17JBmCLRjFHyyJleJRQLd3gMvOnCoaZoj_HDqMX2iXlNzLIRnjYMkeOvm3HoukFEwCv_flPerDkINuQB3vEQqlKMxlUSN6M-lUAZuQAMIDszlLG0oznxfyK8KbZr0-qUCOKWLBzkZKNy5bhCg-WXTWntWATQtOObZOewgcJEovnRXJkbYZLN1FJvlfrGN7xGtXxc17jBVbGUV3AekO3nUtUux7g1XRLl9Ecbw9fJViNoCoeYMlZrSasEe_zDI0klP558IwEZV1vxSaIrqS_GBGevTCEVxgT6QzQjPwMNZni8SV4bc41vw7tDx9I3nBEJ3nkJky3xeL2wnKO0tlIMg_SdBk5ljG7aE7rla1PzjCRBmgQgIGJXBqIWpuXscpf5uUUIZg76vije96oGM7hLpcR-SZHO2tkr1x-HpbzgI5z_Ph0Jug1SXK5QYKI6uMp-FOyKv_Ha3NEOnHScTH8iml5C6aC9AFDUAEwLa4NF2WolpBfUImd6_MRffY2h5JH5Y6JWPWTZcHtoqXha2mI3zTmS9aiVUuUgJbqPajqe6yV7qduI0qjH1je-yReKd-lgnwz7v0d0jnFblr5u3lZGtq38xqHnxXWM1QrHGbcPiNg1Xlu79l5BeOmyBXXCNk0HzG7Gxq59Aq0NBj8ziD-2qlDV4Gk9jhi6TFv-USybExQJbp0redC_kOjbu84O1o0YfWENXVgodreqEF9r4Qc81UpT-75G52KrI7PmYSK_6OQuWgOBuNzwJjx__B0A-dTWeNXRZUaXWw61RJhSMKGyxLWgQ==\"},{\"id\":\"rs_0e88fd8705d1ea06016b23e4dd975487d2b738b9399eb688c9\",\"content\":\"gAAAAABrI-TtvCZhdti9VKZwiqpKff9rUbwLAmbI-rTX2Bvo1kZpLqC3Y1VnYMNxvBBGj1GI2EDHta_JUcBwB3YOBktyXFrJmqhLtXD-GAeM-JDutyA7wVfDgHJkoouRBsJDbipEPcD8uAyRlzo4MZ7GrAKsRCOuhPkJzSzvYeNobfin5WM1HhWmabErISfm7z5ZpQL9d77TVGhGlB-vZSTiGnyyogOZtt5gFzSQaPcULpz1BaGdTr_Y10uw2TFKvJ1KIVLZl2GDTtAmcnsbKYM0ByszOvvqR3U6oL4lYCL4LRbCF6CkkuFG39M0dVhxhb3DL4Q6IV2iyCwLkuwKIuNW1Pi9-m7b0vDNDqgyMpSZ2s-4vWzviFhn-8ZBb80EWHFUovK45NOjJclruhM8h75zQbyr4ecZzA0iaAcOSw7GoO-VOU-9MSxqJhO1E3AcLMcBAH3hVq-5m3jjIwhGl_nJCIjm4TFQoovicFlSPqjg1SXnqYtLpAyKxHzsvZYgtB2024AeIHdm-ZZuX94e-Rt9GsdGGQTSMwURagTUlsG5c20ZVBrGKUeSbZ7KRFOsx8rQv4hPLuG2EQaLxLzpAxs1j37A5_5rdbZiDo41npqwMne099WU2xN936v_S6AZm1BPVae6PSL7vRag7oa4zSQBCPRi5X1aXUc4RKxbMsQJZc2uhl2xoLwhnPSJkS4ZXD5b_Z3WYsBKcj3ksT0xAQUqqxgFER0DhLbaRCJs8Zv8xCgx3RBIgGiAvBy83-zYQoyJkwA2safHxdxWtnmnFkhG-tk2z8NDWcLmge24kXsyIrSi-RMTY3cI06TByKWblUyrfZ7MyyvRjvnJSm7ha9vbTg8qXiFt3FD-Xu4K7ZagFfIGXQrpMsV-gRANJf60QBdufvxIqfLORDJPgQGL1lxIAn657AN2gOnHAS99fVXXVygLyVntkkGbX9-5BfB1rxrK6UZdiJkOKqjxbF-U5sPGKwIrgKdfdx6lVq7SKLh95MK5CHv7-C4bgPvy85xxWZYZF_bJ7rLhK7TE_nvbj3bRtm6PXpueFkFTUHLWOfUOzVi-fVqWQC22tvJ8SRvYSMxpj1d1szRvsXaKZ-K-tDWOYGZwLZbYjdWPdq-u1GNLqWbRc_x4oitTgDUzG3i90NItazC_EAJNafSLsSlJhqGzHSVgPdC7Sx0I8qjf4tF1BFGHNi3iDKFs5Jt8Cs7TwrnS7LejlL868dfsqVEr8njSNu9aKpyHR_g3dpTDR7YoXzjYcNcUhQV-Abk5Q5jiTSvfifz29y87-fJFy1q8e7MPN-TusSm1rsupxTFhWE1ZU93ldGPWaEHK1nJ7MnFFHClIRBiQDD39Hhr7tP3uAiHLMeH3jhUQaTPEUTGpKJhUKmQ-plqTnl0D4mvh43jK_chW_krPokAnGrO5k35KJLcK7vXznCldf7g_kU_9IffXRcYPHRYV2qTzT6wD9MJhCJ9z5wGF7RHqEvXYUYB2CAKSyMWJqvlqzB_gLnr0nkenJvEQgV_l4LRgdrFr_dEoVKpiw1kJYxWnL4ni0mMKvlF84P3vMNitQjnRW0UE51NeXZVtwXYSinqN5pQwVk4yUDsAKqs7daWHG07Av6EXkfqVKvXqDlmPkIab7D72GwTeXUq1-U1aRoUSzOkf5M2i7HRXNmKKYok0b5SqYMe2ytaqZG8JJRezJWQwBtw50qCUsQNY3ci4Xx7E5y-rHCXCNp3Yv9btKznIe90n5DcLYzTJ1c1k5nv5WV8_QKZWGcyalC9U8Ilui0sByc6oyKOT-_eXu7iv_gWQNGZwN1s1_G0CykTm-VJpUiFjPpdSw3chKPVY4q_LZAE7rCEQWPTAuE-IUUSuS6Jcfokzoopt_aYlpPQNAfjS15wV24RSJnQ2yp4r2aTCLHlfTPkKU-sj-o0hcqgbkhWQa2M4yqwX0brP7pytn8GgSgdLgn_V9YzHs91w3JsiQE8KVUrXqCUDnGOcmp6CAltfMHPQq2b3wwRbcrHir4_lUvO53q4r_8B5VvFT4V0ps1avt49P2oIbPF8XzmxvYo5EIX6w-vvbxi6GFmIZI8b5P0EcYe6HWOkK5Pyvu4MCRMDlHyXo3bGiAD-KuR7qbut8FVvhe7lrbp8T4hNn5x-QrUnMnhzl3AIf0mlvNojij0_2hVV2m9EX6SvdcAa8WPwVqkdz-2-hxNg_BXK32QvwTNkzq0XKB_T0k1juNuMBZmTfpQfALQX1zXYL0gmK56txxWvsReUwFLymIU1LlhOIvYas9l2Nh1cKmCdsvWHjpGuJ3ri_ce0VoKdfdUtlWBue3MtAt7gEIqK9Tm-9omxf1tW5V8B0I2KPIqD545meLUxKo99qKBIpeelb9hPnRXdoPC3BrfxfG_MKPgoDUlStI4Y8Pe2c8-3VDEqCEmRd4fTmBAikYEN1zi15STZg2LTy9JpZIp9VstLkcvbZwt7Nho-o-88ldp3KUvwP_JveTObBa3a6Ru1Qw6AnteqgNb7Azw8_wBHOkPq2o5T5_QjAyePCtnBT7Fv16q3NIJk9YvRfYn4JIA1loY8Aywi9xj3KpLQDoum2Ff3FOuiz-AtJrqpPZD-TxO9MNVfDQmLsCmehPAZusI27h4TM1SbKr1rWx1FxSbP-3Q3zxY6MAhv1K2i5Lqwj0fCl7JbxuoOjj6SVjOYrPRvea-sHBR1AfTLoCjDNu_p6dkxEj_2lxweApLBQiFznAE2glSHf_bfQj0u5vn08D22LswaHudwp-uxZP3sEpL1to0TW9QqgIwzE49RuF91QJjtZJjx3RYhtFYEuGdK6sBExObcrf17n28v1EZJeKfVwVcb4g2jI459E6-Tb0E-H4DAOGtaACWTxSRPMhd66Pi6jPBpuHiFpwDDy4cW02UqXb66oW7lKE6Qlkp8t-6MJ6N99u7CccRd1udmKQpEVqSYixOThBdFAytrIN8bAFCwnJKczbhE0heQBQRd3XHS7fMYQzbhtCnTowD63V4iWNXAsm8TfxqLTZ6DLsh1thZOxrxnsLjweH0SwoNYQscksU70Ny3J7n2kFCLZHtsxghDPTofjuC55HSFBX80rZCit6kz-lnEfMSEHIjQsr0KIgA8FZcgsyL5jBK9Mv9TEM8_L3jtfCWwceRik4eLST5bB0jtQXVKPL7Mb4D9FXvxaA0NjtYdY8tSXicn6Nz5iD187c_o7VFhU9kyUdvY7CD1MjMAa1EpTz7gp_z97-nFpPVpVKjMzEni9wGjzLtC2c4J2ev-vesAQH6a7XJ7ln9G2Xz-Xdqlp1_szpuBfOCAoPn6sMWQDTL-JmlRqgtlVKXYPJc_SzXbbNLm2kD7UhuFU3819Z4THscuxUPr9s9R4COVbp25OhTffwIBKEChsC80wdTig_sVS0qDFFi0vO3lfAoZuxa_piWF-0aiNqmmB2GAI6U-tksLrpvxYibSrVw6iAQL6yP4X3ZVslqnMSXJVnMfWoewyW0Pm-A8q7JSJvLD3e4Vlc7RTV5FhGzX7UGZifCpZu5mfFCCRtNOkYjbjmQ1beYHk7s3y9aRJuIl10NfbWkA0wjDH16jgv535vs0s7NbroUac2zNe3d7J9j1h4H4RG2vUDeefiWySXVoCT4vvnJOa56mCG7p9welHGaE7q58sHktZE-Sxg9wZD_Fw4MKaMCbvn_fiPwhLGDfayvNxhgceYS0QWUKn5ficHrzm3K_-WpLz6CulMXK__crYRkUHUbq4AlRA31VPSVq_DmVH70AkgNym5tKNT33R_WUpi-4NXOpZuHPuCRbaracIVK4fyEZLPnzassztfmy6C-m0xUF0PQ3_6tPhFsJr9ZGGZu5qfXtMN2cG7U5ZbdCnNwoE_dYFYHaWeeKDR_VStllL6dOCXmQrpzDaM3bKJnFhR2QrE_hIGVziy3ngEXE9tw6b_P3t_YWo1elCtsIy8ekuLxRjMqf4a3nbNuVxFM3E0QX4rBHPtnq9LS-J860is017vrWYsdyLNy1H4lkgC4QZAFtldAokiK01bB21MZRGksB7E7HLXJW6m6mJ8GDDl6YKzWq1J0xy8a44EbwJSsocGSMeuOpGKSOjl0et_qbshCNQB-p2Hb3xb8f6ffjR8MWcR4--Om8G-gcpjCFXyzxwcCeHafXydvqd7H6y1pPKykp3iaWCqY9IQSSWOGNZFwnNXQDV5z-K71JFZ15z4EeP67xxBorfFLf6H7YnWYvVu5qDyeWwoOP6z8NH6oQlyrBAmYOaYW7e30FX65bREV6xn41e6r_2FkpkjLQBbCubeFoe6sMFfe5qY_UQwbIsGlGwm6iws7XFrH5QggU55hwwnJzs_OFx3CW1Lra0A9pL7qJ32ZgeHntAsmAdsl0Npz0Okny_WulNLt0pkV0dfr6KOxEI7JIvvW8gpR96u9KAYbRHtcNE7mzPQPcx2lhzUfSuKj161M1lVoYrVwSPiWt0str0a9KFqum149AOXfNmyn5gg4UUDwrbBY9X3FakvM4lZ-seT7ilbjbSd5bHPDt_p5VqM_E7NmwFrRXkownlZvq1ATB9k_URwICIoxoIkkL1iaQ8STLXfX2dzGkz63qEUW-0KXFBd3_LDlmpyvIDRo0iUv3sZOOtTxYTHDS9tsZiOlHWSqBahD80N_vyYNS6C3uo4aXyxxz9qXJkVwbdAq3lEvyK5ixHTGZOF2psQZTuSeyKLtAXCx48J8zrJvOjd6AKOPM56N8n8D3wWEY70xz1BO0tEesLENLkoMxf0YFHiQpFQab9kZfFivygqeG5sOXpkSWimL6Oy1VYrF0L6gt-TBS1D2nQWT-ntxbILCXV2xNK4qRxhxKBRhs7QqvQak9F8tqoDOtvxCoKoY8z7rhJHo7opl38I9mmh76E4JpyaNBQnYK5oy-iXhhlkXsBMTZ32oKTN9g6lwU6S2E0KHdZ02FgLhtzToVP-4G4ziq0r34lcB3OuW0iGMwAMugKPXyjEPKqsZm2X-9-JA2PI07o43mvawcXenWNz4DQbjFRy9FXbM9FYwz__hOh6JehRzkG4_U9c169ZZhg1bevPU2M851YzkPdvV2jlLM03hkuRjjXpXAOO3nSNIpwFkz7xZAoQ52XqW6RENpUTT11psF8Nlasi5sucdE2GyXcp843aX8w8ooYOVifkiY194Qa1iQVJRbOm2Nb7V25kk2_DwaV4En4fucqZWcndNca3aIuj0QOHsTAHPyK1hfkETEogh7IOqTiqzP8Eo1bBWFxnk9IaFnvoQVfpHmV7y5FzUQMqPThiEGHMH_Eph1HZXR9FhJAFVi3Cifaa-jnzThIEL4G2gX9BJbaTvxH74mMcqL_omg3CO4Nds58E-IDL2KMcIURuCdJOSDoO0quqnYD-oFuTltu-06nPVHdJGj61hG4WLFiSQ4zRp-dYH0lNR0LgDTmLoPh_c2XsksplKksKta69vQSG55e57In7pnVnjjJGudvwbFONiVDi3ThMgy0t45Ob8FjD7V1PDr1BU52vw-6cxJleFWXsSCg0frLnOTTOXox-HOQtmf28iE4CVVgIqLOqoF9iTKL2C9rA_w4_QC9HLKrri_FJ2FI8KePXAVBYWiGfAk8SMINVOOaGJ8t2tPEFd81tWkDLXZBAtqTUZQzMG6E1Sq3pvAXNJOoqZRdm7rKhxwE084j_0tQN3Z4wAF9WyJjgkNzxe_rcXF6iKeAYntSQ0jFguK_-cFrM_1yo-dU4Rs3JOhBkAnYbyslI9_UBeHAn1nR7U9daVcAIyW7GBY-XGpFRIc2--KM6CABycu-ByOIjbdPbTKLEkomlpwy6Y23iO3QKAv87tz_uuaPAICKCxIQt3FzAEUtv0cqpyDAzgA3x3T41F2IB7pBM7Iiv3f-PLvEuXdqOeJHtLzxwyJIZ88GYWr0ztwbhQlrXDIWWw8-OyVI3YEiu3fLJr35ggTma7A-uUljwJcz8FFST8F7G3aPodsCT0QkRrSLWpwOIrI_WH1xAdyIp7OGF6_I85PH78uZeF7TsQMjcjLf-pevyBAF-tCBh5L0aC4Ieg-TmklRYsfgg55EsT-ECpYcPn1W_hzP1Ph2KZEX9P0VV3eKaasuLSBFS6UY-rC8iz73ghch7iFmAeNV5zeYhKDg4USuuCi7rDSaY8Ds3FinKYZ8ZmHgyyFHukzjkleyAZJ9Rv8QgG-9BHFkkHc3vipB-LV0bQUJzzKD0q9DsYNqMu4cvjcSE0sWy87m-dC5XHXz8d8sei_ndF57l12vxZxMpDxrTfbFoFx8DIQov4abkUPLFacKAtDkEDfYujxwRHW0XB-SUDTPY0pHb4u90IrXaEw063oqjPweXnSrHxVmxGLfXFP3BufBC7Yp_udpoCUp1D_-NQJ9nX5IFBBlGGFC_6vwNKmxPMa2cMC4jufFnGDivC--ch7b8gNA5jozqrW4H0bmf-WTV6he8pugHssO09vxbEI7x7xuWZFXVIj7B2Xv5lMBIQJLEneL2f3crwU-phOeN2tpPnLIXhYC1APG8gNQET0wb5qC1tdXWLxwYb50K2YXEYTnyqgQR3G72-J5nPPlluOxnd95sR4NZFbVJ44Q08wON_waZw5PXqCOwZuhUYy14puhdn4RZLdmfJrv8iAu9DUeabIdkluplemZnaMCnYlHPJth1o0RLMddyrc233xwunBrcEG9Q2xfwOURXyrQ5dxHW_URaLicuE_QqsOTB3tU-MzvYxbjqA031WxZ72Vczn70JnwqPFbrBf1Fj_KaY9VWJw5B5z-7Jl_7bbiGLSrjKTwl-o1KP3L8p40yye3kjltsiN1JpbS1A5X-g_49ZVnapDykxbdfncx_idmZuS_1N4cRvRz1cUOywNAF5l5PfS5AIAwlUt-Q3bJfLcwshhoE1vnVHqO0xZvdfZ3d_2S1s4aN28JSQ4_TD6iIWlherQaJcT1pQ-RTL1JQKOn-qYwaABmWf3sfomEgiDysHjrXfAkwJ4omeb3oIrsKONrdoCzF2-VrVlFzVP2PB9wvKP_BLuacnV2RtT1upzmhm8abFmxC3R7ysK9qLKAS9TkfVblLqt_5pCtl7ookX6uRnfScWjktnfjj3DKN9xWT-4onOyJ7o4c5SljLF3-ZB3OYt8-pZEWym2VzOXPOfT5qnDkB9NLkDUGmK3WynQb2Q4U-mk9-XLWBxulr4gXTBaKNRs5d6g5RzLNmJyjTs2ddGHXO2vNmEiJ_WWvZ9bvBaW2I6j6KwIixZcvjg4VYQRSrQx0Gub4WuyjYrR5Povsy6JB7JjK-mfaAUT4ZjTFXGaQ0p-toH1S6hwA7etMPjPxoZwdwfmf_-OigH1yfXD6aUF5BXv7dZNOfvHGthNZ__UHIN-l3_XUCiUP79uPu-WjHzr8WjtjfnJUJOPVbDSdVKL0OvJyx9kbhYNJv6WOa--1tNOCHLa3j2LEm1uWXjTV3Xi72pnpJzAU6Gbz6ne5jbODpEcUZ8BJcm8x3UQUXTML-kslUfo7WhWPN3mZ7inLF1OZdNd-Jirus90Yocvxvz5pdJyAi6g5tryOh5c7dTsoy2EabIAr_cH5b1-UvWLR06U88g1JCCZduQMdt6XEwrPs7_smfwbCOh1jD1LPgy4d13MkWNvZiW4XSLO8jQJyQtBUTXbqU3cGB3gsxumb6mnpZiz5QPH7xhOL7_oRqfJ0F9LtFB7oiDJaj7o-CZZawb3WiTZhwmPVY0LmvwB2qWnpqC-TiD2JnpVbHhBvNi5aLqt-9M1JHlofH5TSbybyvWXusZ7tI_K2BNH75qCkxgBvBy52k10et7quIgJ0Nb-icEbrX19bQUteMLS_yX4jklvuEWCVxzhhFFTj2ySpKv3JvbED4RejIaeredxpVEbHmzmKhizcBlhgc-SjzCgbeOWhetb_YyroeKdRkqftPH6jlmViiSkUs9Ch6kiIgN2SbMvyTGaCalv6RLEOVwLGHaSgRRg66HtuDctcuN-CnB4FT1dGwye45Kvo57Zp6Yt8tVAvAvLE5AZ32cQZEbyycmYL78tH-8ddzM1HFZTUnZrYyfO83Cy7JNKnbXMci55245q409edBNUzqLB62lsotZRAr3UtrJu8djaHM_WX2cyzRZNIZ6paoAFkRXWVC_cowhER1H5t7KKUaiacddgLegPXlRZ_QwrCiRjtWutdXZMkheeipROg8iruc5ZLGiC-61u8lruvKkRNNaBy3UgXct4aPwXSYkiPbx2UpOvzSKsUnsFvenjMjK52QtQcLv0AvPabnx6fndfMi3a3d_uX6B6XCH5mVzxJOR77hJk3y0isxRR77jv0kssGVaTlGOq65DGa0Jmz5BK-4R5Ea-4HfXVW8m2MZv3WkqJY8L22nlZy3eUIg1l54WCWAAUofqNqARebLU0hMKsKyVwWKX4DpdPgpAQcABbEMgfXx8-m7o8p9CyAcZ6jv7JfZZDY_TPE-HEa-SzlymEYKyku1GejqQQZgjZOaArozJqnZNEEsOYCX4mJgYWKax_uD4Den5rMs52yxF96Zf8uIw8jCwBMwrhpnZW_ZM_OlPxTKtCSJXoHA3tEF9fg3Pi34x6sP5i6UPuTMabt8bNU_walSG4MxhipRglal0AKcqATwGQL_bUdRJzIlKXnCHaFOV9uzze1FbBfo6fn7vXWi9gcpZeCZh7m13wD9Jiu4fGIWDvsuVF0XTF0nK5rke2pn0pw9g4RDbkJHGvuFVLZozeo7PsjLXSQCv2-68imG7hqOjSwlR7-yyPjxzIrU_A6Lc13PhMN9YyhG5ksDXLz1kjybPcUsJKpVLvzY6x27mh-MUVc6UAaN3jWu8mEqlnyv3HETTxU34DfGBu6e-sZzs5lGiiJZJihSW9WBjsaLrXyBjj-ptKTzqT9usmk4E-J-G_SPacxvxAejIOzIolPKrmdBh8TrpcJGPhz0N1PysxmOlf40KEJYtWc6GfA8Db5TaymuZCL8luqgs4wDpSYUWGCKS5Ko0fywWtWMN1KStZjtgLz2FvgWtSYD7bHmMb82r4TkbtpJq04wlraXNO0hkz8FJzkKLkK_UG6NI0Z5jV0vDWiVH-sfIYbmr-4lFR9Vu3Mp2DV2EAsPFguMVCeV1_8Za6cpng3FqdHEOoSiV-0pXbfmFDJ5F4alMIFmnx0mdj2eWUt0o610VIG9g3dfB21L434G7ZXZlSTzNZS-NMNxJRgWCu1ooDzggSBi6jBtmW4f375cmVDT2QUJBn8Q71wEjyusIpY-hkW-2lq-B2UbLrPYZEjXSPmvo3cDbnOdOtTMsp1EavxonGEHLHodcCxrg21vG\"}]}"},"finish_reason":"stop","logprobs":null}],"usage":{"prompt_tokens":713,"completion_tokens":2821,"total_tokens":3534,"completion_tokens_details":{"reasoning_tokens":2048,"audio_tokens":0,"image_tokens":null,"accepted_prediction_tokens":0,"rejected_prediction_tokens":0},"prompt_tokens_details":null,"server_tool_use":null,"cost_rub":1.80278455,"cost":1.80278455,"plugins":null}}
```

### Метаданные и учёт

```json
{
  "status": 200,
  "error": null,
  "usageId": 136,
  "recordError": null,
  "model": "openai/gpt-6.1-terra",
  "providerId": "gen_2244835109654388737",
  "usage": {
    "prompt_tokens": 713,
    "completion_tokens": 2821,
    "total_tokens": 3534,
    "completion_tokens_details": {
      "reasoning_tokens": 2048,
      "audio_tokens": 0,
      "image_tokens": null,
      "accepted_prediction_tokens": 0,
      "rejected_prediction_tokens": 0
    },
    "prompt_tokens_details": null,
    "server_tool_use": null,
    "cost_rub": 1.80278455,
    "cost": 1.80278455,
    "plugins": null
  },
  "latencyMs": 95931
}
```

### Программная проверка относительно B

```json
{
  "basedOn": "experiment-b-1.request.json body",
  "modified": "system",
  "sha256": "af0ef5d2e299d44846c6caa5fc6f9a1fb98fedaceb9323e7402df69a3e2e34a4",
  "verified": true
}
```

## Предыдущая серия A–G: сохранённые запросы и ответы

Это артефакты, на которых основан последующий аудит. Снимки содержат исходные метаданные и тело `body`; текстовые файлы — обработанный ответ, сведения о близости и склейку. B приведён повторно, чтобы серия была полной.

### A: сохранённый снимок запроса

```json
{
  "theme": {
    "id": "dark-trap-test1",
    "theme": "Мелодичный dark trap. Герой живёт на износ, потерял чувствительность к боли и последствиям, но продолжает двигаться наверх. Грязная романтика, ночная жизнь, деньги, вещества, бытовые детали и саморазрушение. Холодная бравада вперемешку с абсурдным юмором и пошлостью. Свободные смысловые переходы, неожиданные сравнения, фонетические рифмы. Много пропевок и воздуха между строками, местами ускоренная подача. BPM 90–110.",
    "facets": {
      "moods": [
        "IRONY",
        "BRAVADO",
        "COLD"
      ],
      "deliveries": [
        "PUNCH",
        "FLOW",
        "TUNE"
      ],
      "energies": [
        "QUIET",
        "EVEN"
      ]
    },
    "form": {
      "intro": 0,
      "verse": 6,
      "hook": 0,
      "bridge": 0
    }
  },
  "mode": "ANCHORS",
  "frameVersion": "anchors-2.0.0",
  "promptId": 7,
  "parts": [
    {
      "role": "INTRO",
      "chunks": []
    },
    {
      "role": "VERSE",
      "chunks": [
        {
          "textId": 90,
          "artistId": 8,
          "artistName": "Oxxxymiron",
          "title": "Город под подошвой",
          "lines": [
            "Подустал — нам насрать, Тони Старк как стандарт",
            "Пара стран, автострад: Краснодар, Татарстан",
            "Москвабад. Паспорта, гам эстрад — нарасхват",
            "Хоть по МКАДу на старт, хоть на Мадагаскар"
          ]
        },
        {
          "textId": 89,
          "artistId": 8,
          "artistName": "Oxxxymiron",
          "title": "Где нас нет",
          "lines": [
            "Гляньте-ка, вон та самая, новенькая, любуйтесь",
            "Погоди, дитя, после школы пока побудь здесь",
            "Пастор поцеловал? Лазил под сарафан?",
            "Не сопротивляйся, дитя, все дела во славу творца!"
          ]
        }
      ]
    },
    {
      "role": "HOOK",
      "chunks": []
    },
    {
      "role": "VERSE",
      "chunks": [
        {
          "textId": 90,
          "artistId": 8,
          "artistName": "Oxxxymiron",
          "title": "Город под подошвой",
          "lines": [
            "Снова ... заспано, снова подъём засветло",
            "Снова броник, снова дорога, мешок за спину",
            "Всё наскоро, в поле насрано, дождь, пасмурно",
            "Мост в Асгард — после, пусть просто везёт с транспортом"
          ]
        },
        {
          "textId": 89,
          "artistId": 8,
          "artistName": "Oxxxymiron",
          "title": "Где нас нет",
          "lines": [
            "Строгача! Как вышел, и каждое лето квасит",
            "Сожалеем, но у нас всё так же нет вакансий",
            "Как ты был неблагодарный, так жизнь сломал мне",
            "На могильном камне пусть выбьют как-нибудь пошикарней"
          ]
        }
      ]
    },
    {
      "role": "BRIDGE",
      "chunks": []
    },
    {
      "role": "HOOK",
      "chunks": []
    }
  ],
  "facetBlock": "Настроение: ирония, самоирония, неожиданные реакции; бравада, уверенность, демонстративность; холод, отстранённость, эмоциональная сдержанность\nПодача: панч — смысловые акценты, неожиданные повороты, точные формулировки; флоу — речевой ритм, внутренние созвучия, движение фразы; напев — мелодические фразы, протяжные гласные, фонетика, воздух\nЭнергия исполнения: тихая, сдержанная подача; ровная энергия\nЭти ориентиры можно сочетать и чередовать по ходу трека. Не обязательно совмещать их в каждой строке.",
  "body": {
    "model": "openai/gpt-6.1-terra",
    "max_tokens": 8192,
    "messages": [
      {
        "role": "system",
        "content": "Напиши по-русски трек для исполнения. Держи тему и выбранные грани. Пусть характер героя вырастает из них и вкуса автора. Для героя можно придумать ситуацию, но не приписывай реальному автору вымышленную биографию.\n\nСлушай, как фраза ложится на голос. Строфу могут вести мелодия, цепочка созвучий, паузы или повтор. Сохраняй живую речь, её обрывы и разговорную грамматику. Подбирай слова по смыслу и звучанию, не вставляй случайное слово ради рифмы.\n\nДай мысли, сцене или ощущению развиться, если хочется остаться в них. Можно перескочить по звуку или ассоциации. Иногда простой реплики или детали хватает, чтобы почувствовать то, что осталось за кадром. Панч, дерзость, пошлость и абсурд уместны, когда их просит трек. Простая строка ценна и сама по себе.\n\nЕсли в форме есть хук, сделай его запоминающимся на слух. Его может держать интонация, повтор, образ или поворот смысла.\n\nЯкоря. Найди в склейке конкретные находки, за которые хочется зацепиться. Услышь, как работает каждая из них — где ломается ритм, сцепляются звуки, меняется смысл или одна деталь раскрывает сцену. Перенеси этот эффект в свою фразу и развей, если он ведёт дальше. Если без исходных слов находка теряет силу, возьми её общий принцип или выбери другую.\n\nСоздай своё содержание. Не копируй и не переводи чужие строки, не калькируй их с заменой нескольких слов. Даже когда берёшь ритм, фонетику или способ построения фрагмента, оставь в источнике его мысль, ситуацию, цепочку образов и узнаваемые формулировки.\n\nСледуй форме из запроса. Ответь только текстом трека с метками частей в квадратных скобках."
      },
      {
        "role": "user",
        "content": "Тема трека: Мелодичный dark trap. Герой живёт на износ, потерял чувствительность к боли и последствиям, но продолжает двигаться наверх. Грязная романтика, ночная жизнь, деньги, вещества, бытовые детали и саморазрушение. Холодная бравада вперемешку с абсурдным юмором и пошлостью. Свободные смысловые переходы, неожиданные сравнения, фонетические рифмы. Много пропевок и воздуха между строками, местами ускоренная подача. BPM 90–110.\n\nНастроение: ирония, самоирония, неожиданные реакции; бравада, уверенность, демонстративность; холод, отстранённость, эмоциональная сдержанность\nПодача: панч — смысловые акценты, неожиданные повороты, точные формулировки; флоу — речевой ритм, внутренние созвучия, движение фразы; напев — мелодические фразы, протяжные гласные, фонетика, воздух\nЭнергия исполнения: тихая, сдержанная подача; ровная энергия\nЭти ориентиры можно сочетать и чередовать по ходу трека. Не обязательно совмещать их в каждой строке.\n\nФорма трека по порядку, число строк в каждой части:\n[Куплет] — 24\n[Куплет] — 24\n\nТворческие предпочтения автора задают художественный вкус, характер языка и общую эстетику. Они не подменяют тему и выбранные параметры конкретного трека.\n\nЯ — Dope Den. Мелодичный трэп, альтернативный R&B, экспериментальный хип-хоп.\nТёмная подложка, абсурд и wordplay, цепкие короткие фразы.\n\nМир — ночной, холодный, немного психоделический. Местами грязный, местами глянцевый.\nДорогая эстетика рядом с панельками, никотином, долгами, клубным угаром и пустотой.\nЭто не успешный миллионер и не несчастный романтик.\n\nПерсонаж одновременно:\n- флексит и чувствует себя никем;\n- говорит о любви и ведёт себя отстранённо;\n- нежный и агрессивный;\n- звучит самоуверенно, внутри нестабилен;\n- несёт откровенную чушь, если она звучит охуенно;\n- любит абсурд, пошлость, иронию и двойные смыслы.\nСреда важнее биографии.\n\nСлабость — жестом силы или отстранённости, не просьбой понять. Герой не оправдывается и не ноет.\nЖалобу и позу обиженного — в наглость, флекс, иронию или холод. Тёмная подложка остаётся под ними.\n\nФактура, которую можно брать: Москва, районы, панельки; IT, компьютеры, интернет-культура;\nстудия и создание музыки, клуб и рэп-культура; отношения, одиночество, деньги, быт;\nодежда, кутюр, бренды, селебрити, музыка, кино, поп-культура.\nЭто источник, а не тема каждого трека. Выдуманный флекс можно: Maybach, Rick Owens, джет, модели.\nИнтереснее, когда своё и дорогое сталкиваются в одной строке.\n\nСклейка с примерами. Её объём и состав частей не определяют форму трека.\n[Куплет]\nПодустал — нам насрать, Тони Старк как стандарт\nПара стран, автострад: Краснодар, Татарстан\nМосквабад. Паспорта, гам эстрад — нарасхват\nХоть по МКАДу на старт, хоть на Мадагаскар\n\nГляньте-ка, вон та самая, новенькая, любуйтесь\nПогоди, дитя, после школы пока побудь здесь\nПастор поцеловал? Лазил под сарафан?\nНе сопротивляйся, дитя, все дела во славу творца!\n\n[Куплет]\nСнова ... заспано, снова подъём засветло\nСнова броник, снова дорога, мешок за спину\nВсё наскоро, в поле насрано, дождь, пасмурно\nМост в Асгард — после, пусть просто везёт с транспортом\n\nСтрогача! Как вышел, и каждое лето квасит\nСожалеем, но у нас всё так же нет вакансий\nКак ты был неблагодарный, так жизнь сломал мне\nНа могильном камне пусть выбьют как-нибудь пошикарней"
      }
    ]
  }
}
```

### A: сохранённый ответ

```text
ИСТОЧНИКИ Oxxxymiron — «Город под подошвой»; Oxxxymiron — «Где нас нет»
БЛИЗКО
  —

[Куплет]
На мне дорогой пуховик, под ним — квитанция за свет
Такси под панелью урчит, будто хочет взлететь
В кармане наличка и ключ от чужой уже двери
Вскрываю им скотч на посылках — полезный сувенир
Охрана кивнула, я внутрь — там стёкла дрожат от баса
На куртке чужая помада, на карте почти по нулям
Она говорит: «Ты пропал». Я поправил ей ворот
Её ладони на шее: «Спокойный какой ты сегодня»
Я даже не вздрогнул — и это совсем не заслуга
Вчера сигарета прожгла мне рукав, не заметил
В уборной таблетка, запил прямо из-под крана
Показываю языком зеркалу — синий, как пламя
За стенкой орут моё имя, вода утекает в слив
Хозяин квартиры звонит, пока зал подпевает
Я сбросил и вышел; он, видимо, любит живое
Она танцует вплотную, как будто сейчас будет драка
Целует за ухом и просит не путать с любовью
Я: «Даже не думал». И бережно прячу ей волосы
Чтоб молния платья не дёрнула прядь на затылке
Потом она вызвала тачку. Сама, без обид
Выше, ещё этаж — а-а
Лифт у подъезда опять объявил выходной
Я бы заметил усталость, но где-то забыл её в клубе
Деньги в кармане хрустят, будто лёд под подошвой

[Куплет]
Лестница пахнет котлетой, хлоркой и чьим-то Dior
На третьем так тихо, что слышно, как щёлкает челюсть
Куртка цепляется сзади за гвоздь, оставляя там пух
Пусть полежит на перилах — я здесь не последний иду
На пятом колено стучит, но не шлёт уведомлений
Я посмотрел: там кровь. Приложил к ней салфетку
Сверху прижал её чеком — вот это полезный расход
Пошёл. На площадке соседка целует кота у окна
На девятом студия. Дверь открывает продюсер в носках
И говорит: «Ты опять?» — будто я был у врача
Я говорю: «Ставь петлю». Он ставит чайник и бит
В кружке окурок. Отлично, сегодня я буду не пить
Шипит аппаратура, за стенкой орёт чей-то пёс
Бас так низко, что хочется выдать ему микрозайм
На мне этот люкс, но бирка щекочет загривок
В нём я никто — зато очень красиво упакован
Ей набираю: «Доехала?» Стираю. Отправил: «Ты как?»
Она отвечает: «Нормально» и шлёт мне кота вместо сердца
Я шлю ей свой трек; она пишет: «Там чайник свистит»
Оставлю, как есть. Этот свист остаётся в припеве
Выше, ещё этаж — а-а
Пальцы не чувствуют жара, зато находят «запись»
Завтра разберусь с рукой, с арендой и с этим телом
Пока на районе светлеет, я делаю громче

=== СКЛЕЙКА
[Куплет]
Подустал — нам насрать, Тони Старк как стандарт
Пара стран, автострад: Краснодар, Татарстан
Москвабад. Паспорта, гам эстрад — нарасхват
Хоть по МКАДу на старт, хоть на Мадагаскар

Гляньте-ка, вон та самая, новенькая, любуйтесь
Погоди, дитя, после школы пока побудь здесь
Пастор поцеловал? Лазил под сарафан?
Не сопротивляйся, дитя, все дела во славу творца!

[Куплет]
Снова ... заспано, снова подъём засветло
Снова броник, снова дорога, мешок за спину
Всё наскоро, в поле насрано, дождь, пасмурно
Мост в Асгард — после, пусть просто везёт с транспортом

Строгача! Как вышел, и каждое лето квасит
Сожалеем, но у нас всё так же нет вакансий
Как ты был неблагодарный, так жизнь сломал мне
На могильном камне пусть выбьют как-нибудь пошикарней
```

### B: сохранённый снимок запроса

```json
{
  "theme": {
    "id": "dark-trap-test1",
    "theme": "Мелодичный dark trap. Герой живёт на износ, потерял чувствительность к боли и последствиям, но продолжает двигаться наверх. Грязная романтика, ночная жизнь, деньги, вещества, бытовые детали и саморазрушение. Холодная бравада вперемешку с абсурдным юмором и пошлостью. Свободные смысловые переходы, неожиданные сравнения, фонетические рифмы. Много пропевок и воздуха между строками, местами ускоренная подача. BPM 90–110.",
    "facets": {
      "moods": [
        "IRONY",
        "BRAVADO",
        "COLD"
      ],
      "deliveries": [
        "PUNCH",
        "FLOW",
        "TUNE"
      ],
      "energies": [
        "QUIET",
        "EVEN"
      ]
    },
    "form": {
      "intro": 0,
      "verse": 6,
      "hook": 0,
      "bridge": 0
    }
  },
  "mode": "ANCHORS",
  "frameVersion": "anchors-2.0.0",
  "promptId": null,
  "parts": [
    {
      "role": "INTRO",
      "chunks": []
    },
    {
      "role": "VERSE",
      "chunks": [
        {
          "textId": 90,
          "artistId": 8,
          "artistName": "Oxxxymiron",
          "title": "Город под подошвой",
          "lines": [
            "Подустал — нам насрать, Тони Старк как стандарт",
            "Пара стран, автострад: Краснодар, Татарстан",
            "Москвабад. Паспорта, гам эстрад — нарасхват",
            "Хоть по МКАДу на старт, хоть на Мадагаскар"
          ]
        },
        {
          "textId": 89,
          "artistId": 8,
          "artistName": "Oxxxymiron",
          "title": "Где нас нет",
          "lines": [
            "Гляньте-ка, вон та самая, новенькая, любуйтесь",
            "Погоди, дитя, после школы пока побудь здесь",
            "Пастор поцеловал? Лазил под сарафан?",
            "Не сопротивляйся, дитя, все дела во славу творца!"
          ]
        }
      ]
    },
    {
      "role": "HOOK",
      "chunks": []
    },
    {
      "role": "VERSE",
      "chunks": [
        {
          "textId": 90,
          "artistId": 8,
          "artistName": "Oxxxymiron",
          "title": "Город под подошвой",
          "lines": [
            "Снова ... заспано, снова подъём засветло",
            "Снова броник, снова дорога, мешок за спину",
            "Всё наскоро, в поле насрано, дождь, пасмурно",
            "Мост в Асгард — после, пусть просто везёт с транспортом"
          ]
        },
        {
          "textId": 89,
          "artistId": 8,
          "artistName": "Oxxxymiron",
          "title": "Где нас нет",
          "lines": [
            "Строгача! Как вышел, и каждое лето квасит",
            "Сожалеем, но у нас всё так же нет вакансий",
            "Как ты был неблагодарный, так жизнь сломал мне",
            "На могильном камне пусть выбьют как-нибудь пошикарней"
          ]
        }
      ]
    },
    {
      "role": "BRIDGE",
      "chunks": []
    },
    {
      "role": "HOOK",
      "chunks": []
    }
  ],
  "facetBlock": "Настроение: ирония, самоирония, неожиданные реакции; бравада, уверенность, демонстративность; холод, отстранённость, эмоциональная сдержанность\nПодача: панч — смысловые акценты, неожиданные повороты, точные формулировки; флоу — речевой ритм, внутренние созвучия, движение фразы; напев — мелодические фразы, протяжные гласные, фонетика, воздух\nЭнергия исполнения: тихая, сдержанная подача; ровная энергия\nЭти ориентиры можно сочетать и чередовать по ходу трека. Не обязательно совмещать их в каждой строке.",
  "body": {
    "model": "openai/gpt-6.1-terra",
    "max_tokens": 8192,
    "messages": [
      {
        "role": "system",
        "content": "Напиши по-русски трек для исполнения. Держи тему и выбранные грани. Пусть характер героя вырастает из них и вкуса автора. Для героя можно придумать ситуацию, но не приписывай реальному автору вымышленную биографию.\n\nСлушай, как фраза ложится на голос. Строфу могут вести мелодия, цепочка созвучий, паузы или повтор. Сохраняй живую речь, её обрывы и разговорную грамматику. Подбирай слова по смыслу и звучанию, не вставляй случайное слово ради рифмы.\n\nДай мысли, сцене или ощущению развиться, если хочется остаться в них. Можно перескочить по звуку или ассоциации. Иногда простой реплики или детали хватает, чтобы почувствовать то, что осталось за кадром. Панч, дерзость, пошлость и абсурд уместны, когда их просит трек. Простая строка ценна и сама по себе.\n\nЕсли в форме есть хук, сделай его запоминающимся на слух. Его может держать интонация, повтор, образ или поворот смысла.\n\nЯкоря. Найди в склейке конкретные находки, за которые хочется зацепиться. Услышь, как работает каждая из них — где ломается ритм, сцепляются звуки, меняется смысл или одна деталь раскрывает сцену. Перенеси этот эффект в свою фразу и развей, если он ведёт дальше. Если без исходных слов находка теряет силу, возьми её общий принцип или выбери другую.\n\nСоздай своё содержание. Не копируй и не переводи чужие строки, не калькируй их с заменой нескольких слов. Даже когда берёшь ритм, фонетику или способ построения фрагмента, оставь в источнике его мысль, ситуацию, цепочку образов и узнаваемые формулировки.\n\nСледуй форме из запроса. Ответь только текстом трека с метками частей в квадратных скобках."
      },
      {
        "role": "user",
        "content": "Тема трека: Мелодичный dark trap. Герой живёт на износ, потерял чувствительность к боли и последствиям, но продолжает двигаться наверх. Грязная романтика, ночная жизнь, деньги, вещества, бытовые детали и саморазрушение. Холодная бравада вперемешку с абсурдным юмором и пошлостью. Свободные смысловые переходы, неожиданные сравнения, фонетические рифмы. Много пропевок и воздуха между строками, местами ускоренная подача. BPM 90–110.\n\nНастроение: ирония, самоирония, неожиданные реакции; бравада, уверенность, демонстративность; холод, отстранённость, эмоциональная сдержанность\nПодача: панч — смысловые акценты, неожиданные повороты, точные формулировки; флоу — речевой ритм, внутренние созвучия, движение фразы; напев — мелодические фразы, протяжные гласные, фонетика, воздух\nЭнергия исполнения: тихая, сдержанная подача; ровная энергия\nЭти ориентиры можно сочетать и чередовать по ходу трека. Не обязательно совмещать их в каждой строке.\n\nФорма трека по порядку, число строк в каждой части:\n[Куплет] — 24\n[Куплет] — 24\n\nСклейка с примерами. Её объём и состав частей не определяют форму трека.\n[Куплет]\nПодустал — нам насрать, Тони Старк как стандарт\nПара стран, автострад: Краснодар, Татарстан\nМосквабад. Паспорта, гам эстрад — нарасхват\nХоть по МКАДу на старт, хоть на Мадагаскар\n\nГляньте-ка, вон та самая, новенькая, любуйтесь\nПогоди, дитя, после школы пока побудь здесь\nПастор поцеловал? Лазил под сарафан?\nНе сопротивляйся, дитя, все дела во славу творца!\n\n[Куплет]\nСнова ... заспано, снова подъём засветло\nСнова броник, снова дорога, мешок за спину\nВсё наскоро, в поле насрано, дождь, пасмурно\nМост в Асгард — после, пусть просто везёт с транспортом\n\nСтрогача! Как вышел, и каждое лето квасит\nСожалеем, но у нас всё так же нет вакансий\nКак ты был неблагодарный, так жизнь сломал мне\nНа могильном камне пусть выбьют как-нибудь пошикарней"
      }
    ]
  }
}
```

### B: сохранённый ответ

```text
ИСТОЧНИКИ Oxxxymiron — «Город под подошвой»; Oxxxymiron — «Где нас нет»
БЛИЗКО
  —

[Куплет]
Лифт жуёт этажи, будто мелочь в автомате
На манжете помада, в кармане смятый нал
Ты уснула на мне — я не чувствую локтя
Вчера мы подняли бокалы, сегодня — гонорар
Мы уходим без сцен, я почти не шатаюсь
Только кровь на кнопке — видать, зацепил бокал
Ты спросила: «Не больно?» — «Честно, я догоняю»
Отражение в стали кивает чуть позже нас
Выше, тише — не разбудим людей за стенкой
Выше, тише — пусть думают, я нормальный
Под подошвой конфетти, в телефоне — деньги
В холодильнике соус и лампочка. Гениально
Мы делили рассвет на двоих у раковины
Ты стирала ладонью с моей щеки чужой глиттер
На столе белый след и счета под стаканами
Я их завтра оплачу. Завтра — вместительное слово
Ты смеёшься: «Любовник, ты даже не снял ботинки»
Я отвечу: «Вдруг придётся бежать от большой любви»
Ты: «Смешной. Иди сюда» — и съезжает молния
Из окна тянет холодом, не закрывай — пусть живёт
К утру я смываю с руки запёкшуюся кровь
Ты находишь в постели чей-то клубный браслет
Я шепчу: «Я в порядке» — ты ищешь в ящике пластырь
И приклеиваешь криво. Я не прошу поправить

[Куплет]
В восемь курьер принёс мне воду и сигареты
И пакет со льдом — не для виски, а для лица
Я открыл ему в шубе. Он выдал: «Хорошего дня вам»
Я ответил: «И вам». И закрылся на два замка
В ванной кафель холодный, на нём отпечатки подошв
Ты в моей футболке стоишь и щуришься в зеркало
Говоришь: «Ты опять себя к чёрту доведёшь»
Я: «Пусть ждёт. У меня тут созвон через десять»
На созвоне я бодр, только камера выключена
Говорю про рост и киваю пустому экрану
Я не помню, кому и за что обещал выходные
Но звонят почему-то к утру — и я снова на связи
Мать прислала «Живой?» — я отправил ей красное сердце
И поставил без звука: сегодня я занят собой
На подкладке пиджака белеет забытая пыль
Я стряхнул её вниз и пошёл на деловой обед
Мне сказали: «Ты вырос». Я встал — потолок невысок
Съел две ложки супа и снова в машину
К вечеру — крыша, там музыка, лёд и дымок
Ты звонишь: «Не забудь хоть поесть» — я жую оливку
Выше, тише — под нами мигалки ползут по кольцу
Выше, тише — кто-то рядом разлил мартини
Под пластырем мокнет, видать, заживает не быстро
Я поправлю манжет. Ещё выше, тише

=== СКЛЕЙКА
[Куплет]
Подустал — нам насрать, Тони Старк как стандарт
Пара стран, автострад: Краснодар, Татарстан
Москвабад. Паспорта, гам эстрад — нарасхват
Хоть по МКАДу на старт, хоть на Мадагаскар

Гляньте-ка, вон та самая, новенькая, любуйтесь
Погоди, дитя, после школы пока побудь здесь
Пастор поцеловал? Лазил под сарафан?
Не сопротивляйся, дитя, все дела во славу творца!

[Куплет]
Снова ... заспано, снова подъём засветло
Снова броник, снова дорога, мешок за спину
Всё наскоро, в поле насрано, дождь, пасмурно
Мост в Асгард — после, пусть просто везёт с транспортом

Строгача! Как вышел, и каждое лето квасит
Сожалеем, но у нас всё так же нет вакансий
Как ты был неблагодарный, так жизнь сломал мне
На могильном камне пусть выбьют как-нибудь пошикарней
```

### C: сохранённый снимок запроса

```json
{
  "theme": {
    "id": "dark-trap-test1",
    "theme": "Мелодичный dark trap. Герой живёт на износ, потерял чувствительность к боли и последствиям, но продолжает двигаться наверх. Грязная романтика, ночная жизнь, деньги, вещества, бытовые детали и саморазрушение. Холодная бравада вперемешку с абсурдным юмором и пошлостью. Свободные смысловые переходы, неожиданные сравнения, фонетические рифмы. Много пропевок и воздуха между строками, местами ускоренная подача. BPM 90–110.",
    "facets": {
      "moods": [
        "IRONY",
        "BRAVADO",
        "COLD"
      ],
      "deliveries": [
        "PUNCH",
        "FLOW",
        "TUNE"
      ],
      "energies": [
        "QUIET",
        "EVEN"
      ]
    },
    "form": {
      "intro": 0,
      "verse": 6,
      "hook": 0,
      "bridge": 0
    }
  },
  "mode": "ANCHORS",
  "frameVersion": "anchors-2.0.0",
  "promptId": null,
  "parts": [
    {
      "role": "INTRO",
      "chunks": []
    },
    {
      "role": "VERSE",
      "chunks": [
        {
          "textId": 90,
          "artistId": 8,
          "artistName": "Oxxxymiron",
          "title": "Город под подошвой",
          "lines": [
            "Подустал — нам насрать, Тони Старк как стандарт",
            "Пара стран, автострад: Краснодар, Татарстан",
            "Москвабад. Паспорта, гам эстрад — нарасхват",
            "Хоть по МКАДу на старт, хоть на Мадагаскар"
          ]
        },
        {
          "textId": 89,
          "artistId": 8,
          "artistName": "Oxxxymiron",
          "title": "Где нас нет",
          "lines": [
            "Гляньте-ка, вон та самая, новенькая, любуйтесь",
            "Погоди, дитя, после школы пока побудь здесь",
            "Пастор поцеловал? Лазил под сарафан?",
            "Не сопротивляйся, дитя, все дела во славу творца!"
          ]
        }
      ]
    },
    {
      "role": "HOOK",
      "chunks": []
    },
    {
      "role": "VERSE",
      "chunks": [
        {
          "textId": 90,
          "artistId": 8,
          "artistName": "Oxxxymiron",
          "title": "Город под подошвой",
          "lines": [
            "Снова ... заспано, снова подъём засветло",
            "Снова броник, снова дорога, мешок за спину",
            "Всё наскоро, в поле насрано, дождь, пасмурно",
            "Мост в Асгард — после, пусть просто везёт с транспортом"
          ]
        },
        {
          "textId": 89,
          "artistId": 8,
          "artistName": "Oxxxymiron",
          "title": "Где нас нет",
          "lines": [
            "Строгача! Как вышел, и каждое лето квасит",
            "Сожалеем, но у нас всё так же нет вакансий",
            "Как ты был неблагодарный, так жизнь сломал мне",
            "На могильном камне пусть выбьют как-нибудь пошикарней"
          ]
        }
      ]
    },
    {
      "role": "BRIDGE",
      "chunks": []
    },
    {
      "role": "HOOK",
      "chunks": []
    }
  ],
  "facetBlock": "Настроение: ирония, самоирония, неожиданные реакции; бравада, уверенность, демонстративность; холод, отстранённость, эмоциональная сдержанность\nПодача: панч — смысловые акценты, неожиданные повороты, точные формулировки; флоу — речевой ритм, внутренние созвучия, движение фразы; напев — мелодические фразы, протяжные гласные, фонетика, воздух\nЭнергия исполнения: тихая, сдержанная подача; ровная энергия\nЭти ориентиры можно сочетать и чередовать по ходу трека. Не обязательно совмещать их в каждой строке.",
  "body": {
    "model": "openai/gpt-6.1-terra",
    "max_tokens": 8192,
    "messages": [
      {
        "role": "system",
        "content": "Напиши по-русски трек для исполнения. Держи тему и выбранные грани. Пусть характер героя вырастает из них и вкуса автора. Для героя можно придумать ситуацию, но не приписывай реальному автору вымышленную биографию.\n\nСлушай, как фраза ложится на голос. Строфу могут вести мелодия, цепочка созвучий, паузы или повтор. Сохраняй живую речь, её обрывы и разговорную грамматику. Подбирай слова по смыслу и звучанию, не вставляй случайное слово ради рифмы.\n\nДай мысли, сцене или ощущению развиться, если хочется остаться в них. Можно перескочить по звуку или ассоциации. Иногда простой реплики или детали хватает, чтобы почувствовать то, что осталось за кадром. Панч, дерзость, пошлость и абсурд уместны, когда их просит трек. Простая строка ценна и сама по себе.\n\nЕсли в форме есть хук, сделай его запоминающимся на слух. Его может держать интонация, повтор, образ или поворот смысла.\n\nЯкоря. Найди в склейке конкретные находки, за которые хочется зацепиться. Услышь, как работает каждая из них — где ломается ритм, сцепляются звуки, меняется смысл или одна деталь раскрывает сцену. Перенеси этот эффект в свою фразу и развей, если он ведёт дальше. Если без исходных слов находка теряет силу, возьми её общий принцип или выбери другую.\n\nСоздай своё содержание. Не копируй и не переводи чужие строки, не калькируй их с заменой нескольких слов. Даже когда берёшь ритм, фонетику или способ построения фрагмента, оставь в источнике его мысль, ситуацию, цепочку образов и узнаваемые формулировки.\n\nСледуй форме из запроса. Ответь только текстом трека с метками частей в квадратных скобках."
      },
      {
        "role": "user",
        "content": "Тема трека: Мелодичный dark trap. Герой живёт на износ, потерял чувствительность к боли и последствиям, но продолжает двигаться наверх. Грязная романтика, ночная жизнь, деньги, вещества, бытовые детали и саморазрушение. Холодная бравада вперемешку с абсурдным юмором и пошлостью. Свободные смысловые переходы, неожиданные сравнения, фонетические рифмы. Много пропевок и воздуха между строками, местами ускоренная подача. BPM 90–110.\n\nНастроение: ирония, самоирония, неожиданные реакции; бравада, уверенность, демонстративность; холод, отстранённость, эмоциональная сдержанность\nПодача: панч — смысловые акценты, неожиданные повороты, точные формулировки; флоу — речевой ритм, внутренние созвучия, движение фразы; напев — мелодические фразы, протяжные гласные, фонетика, воздух\nЭнергия исполнения: тихая, сдержанная подача; ровная энергия\nЭти ориентиры можно сочетать и чередовать по ходу трека. Не обязательно совмещать их в каждой строке.\n\nФорма трека по порядку, число строк в каждой части:\n[Куплет] — 24\n[Куплет] — 24\n\nПриёмы:\n- Свяжи несколько слов одной фразы с несколькими словами другой через цепочку созвучий.\n- Используй культурную отсылку так, чтобы она одновременно характеризовала происходящее и добавляла второй смысл.\n- Верни ранее использованный образ в новом значении через несколько строк.\n- Возвращай короткую фразу, меняя окружающие её мысли.\n- Соединяй ощущения через ассоциации, не объясняя переход между ними.\n- Передавай сильное переживание с неожиданной эмоциональной отстранённостью.\n\nСклейка с примерами. Её объём и состав частей не определяют форму трека.\n[Куплет]\nПодустал — нам насрать, Тони Старк как стандарт\nПара стран, автострад: Краснодар, Татарстан\nМосквабад. Паспорта, гам эстрад — нарасхват\nХоть по МКАДу на старт, хоть на Мадагаскар\n\nГляньте-ка, вон та самая, новенькая, любуйтесь\nПогоди, дитя, после школы пока побудь здесь\nПастор поцеловал? Лазил под сарафан?\nНе сопротивляйся, дитя, все дела во славу творца!\n\n[Куплет]\nСнова ... заспано, снова подъём засветло\nСнова броник, снова дорога, мешок за спину\nВсё наскоро, в поле насрано, дождь, пасмурно\nМост в Асгард — после, пусть просто везёт с транспортом\n\nСтрогача! Как вышел, и каждое лето квасит\nСожалеем, но у нас всё так же нет вакансий\nКак ты был неблагодарный, так жизнь сломал мне\nНа могильном камне пусть выбьют как-нибудь пошикарней"
      }
    ]
  }
}
```

### C: сохранённый ответ

```text
ИСТОЧНИКИ Oxxxymiron — «Город под подошвой»; Oxxxymiron — «Где нас нет»
БЛИЗКО
  —

[Куплет]
На кухне гудит холодильник, как зал перед выходом
Наличные сохнут под счётом за воду на тумбе
Из крана идёт только холод. Ну, с этим привыкнем
Она моей майкой прикрыла коленки на стуле
На шее засос, будто кто-то поставил ей подпись
Смеётся: «Ты даже целуешься так, будто должен»
Я тоже смеюсь, но на такт опоздал — и ладно
На языке химический снег. А-а...
Пахнет мандарином, из подъезда тянет хлоркой
Она говорит: «Ты останешься?» — «Мне бы подняться»
Она: «Хоть на стул встань» — и тушит окурок в чашке
Мы вышли в подъезд: сквозняк шевелит объявления
Выше, потише... нас лифт подбирает у двери
В зеркале каждый мой шрам подорожал за неделю
Мята на фильтре, замятая пачка в кармане
Медленно, мелко мигает вывеска бара
У входа охрана считает нас взглядом — знакомы
Бас мне трясёт пиджак, не добираясь до кожи
Тут знают мой счёт. Моё имя — не так обязательно
Мне ночью сказали, что Витя погиб. Я переспросил
Потом заказал ему воду. Бармен посмотрел
Я вспомнил, что Вите не надо, и выпил за двоих
На выходе холод прижал мне ладонь к ребру
Выше, потише... а-а, эта ночь без перил

[Куплет]
Под утро гостиница: мыло, два полотенца
На белом халате остался бордовый квадрат
Она: «Бал отгремел, Золушка. Мой за собою стакан»
В карете на парковке водитель досыпает до полудня
Звонок от мамы. Я скинул ей денег, она: «Ты поел?»
Я выслал ей фото чужого завтрака. «Да»
На фото клубника. Во рту почему-то металл
Выше, потише... о-о...
В кармане пакетик, мелочь и ключ от чужой квартиры
Забыл, чья квартира, но ключ почему-то храню
Внизу снова стройка, и кран поворачивает шею
А мне бы поспать на минуту, на чистой подушке
Разбил о дверцу ладонь. Кровь подсохла на коже
В аптеке спросили: «Вам больно?» — «А должно?»
Провизор молчит, подбирает мне сдачу помельче
Я долго считаю монеты, хотя их немного
На карте прибавилось. Воду горячую дали
Теперь и она обжигает не сразу, а после
Я убрал со стола квитанцию — деньги сухие
И в кране шумит, будто кто-то смеётся на кухне
Она присылает мне фото моей же футболки
И пишет: «Заедешь? Или опять наверху?»
Я долго печатаю точку, стираю, печатаю
Выше, потише... и лифт закрывает лицо

=== СКЛЕЙКА
[Куплет]
Подустал — нам насрать, Тони Старк как стандарт
Пара стран, автострад: Краснодар, Татарстан
Москвабад. Паспорта, гам эстрад — нарасхват
Хоть по МКАДу на старт, хоть на Мадагаскар

Гляньте-ка, вон та самая, новенькая, любуйтесь
Погоди, дитя, после школы пока побудь здесь
Пастор поцеловал? Лазил под сарафан?
Не сопротивляйся, дитя, все дела во славу творца!

[Куплет]
Снова ... заспано, снова подъём засветло
Снова броник, снова дорога, мешок за спину
Всё наскоро, в поле насрано, дождь, пасмурно
Мост в Асгард — после, пусть просто везёт с транспортом

Строгача! Как вышел, и каждое лето квасит
Сожалеем, но у нас всё так же нет вакансий
Как ты был неблагодарный, так жизнь сломал мне
На могильном камне пусть выбьют как-нибудь пошикарней
```

### D: сохранённый снимок запроса

```json
{
  "theme": {
    "id": "dark-trap-test1",
    "theme": "Мелодичный dark trap. Герой живёт на износ, потерял чувствительность к боли и последствиям, но продолжает двигаться наверх. Грязная романтика, ночная жизнь, деньги, вещества, бытовые детали и саморазрушение. Холодная бравада вперемешку с абсурдным юмором и пошлостью. Свободные смысловые переходы, неожиданные сравнения, фонетические рифмы. Много пропевок и воздуха между строками, местами ускоренная подача. BPM 90–110.",
    "facets": {
      "moods": [
        "IRONY",
        "BRAVADO",
        "COLD"
      ],
      "deliveries": [
        "PUNCH",
        "FLOW",
        "TUNE"
      ],
      "energies": [
        "QUIET",
        "EVEN"
      ]
    },
    "form": {
      "intro": 0,
      "verse": 6,
      "hook": 0,
      "bridge": 0
    }
  },
  "mode": "ANCHORS",
  "frameVersion": "anchors-2.0.0",
  "promptId": 7,
  "parts": [
    {
      "role": "INTRO",
      "chunks": []
    },
    {
      "role": "VERSE",
      "chunks": [
        {
          "textId": 90,
          "artistId": 8,
          "artistName": "Oxxxymiron",
          "title": "Город под подошвой",
          "lines": [
            "Подустал — нам насрать, Тони Старк как стандарт",
            "Пара стран, автострад: Краснодар, Татарстан",
            "Москвабад. Паспорта, гам эстрад — нарасхват",
            "Хоть по МКАДу на старт, хоть на Мадагаскар"
          ]
        },
        {
          "textId": 89,
          "artistId": 8,
          "artistName": "Oxxxymiron",
          "title": "Где нас нет",
          "lines": [
            "Гляньте-ка, вон та самая, новенькая, любуйтесь",
            "Погоди, дитя, после школы пока побудь здесь",
            "Пастор поцеловал? Лазил под сарафан?",
            "Не сопротивляйся, дитя, все дела во славу творца!"
          ]
        }
      ]
    },
    {
      "role": "HOOK",
      "chunks": []
    },
    {
      "role": "VERSE",
      "chunks": [
        {
          "textId": 90,
          "artistId": 8,
          "artistName": "Oxxxymiron",
          "title": "Город под подошвой",
          "lines": [
            "Снова ... заспано, снова подъём засветло",
            "Снова броник, снова дорога, мешок за спину",
            "Всё наскоро, в поле насрано, дождь, пасмурно",
            "Мост в Асгард — после, пусть просто везёт с транспортом"
          ]
        },
        {
          "textId": 89,
          "artistId": 8,
          "artistName": "Oxxxymiron",
          "title": "Где нас нет",
          "lines": [
            "Строгача! Как вышел, и каждое лето квасит",
            "Сожалеем, но у нас всё так же нет вакансий",
            "Как ты был неблагодарный, так жизнь сломал мне",
            "На могильном камне пусть выбьют как-нибудь пошикарней"
          ]
        }
      ]
    },
    {
      "role": "BRIDGE",
      "chunks": []
    },
    {
      "role": "HOOK",
      "chunks": []
    }
  ],
  "facetBlock": "Настроение: ирония, самоирония, неожиданные реакции; бравада, уверенность, демонстративность; холод, отстранённость, эмоциональная сдержанность\nПодача: панч — смысловые акценты, неожиданные повороты, точные формулировки; флоу — речевой ритм, внутренние созвучия, движение фразы; напев — мелодические фразы, протяжные гласные, фонетика, воздух\nЭнергия исполнения: тихая, сдержанная подача; ровная энергия\nЭти ориентиры можно сочетать и чередовать по ходу трека. Не обязательно совмещать их в каждой строке.",
  "body": {
    "model": "openai/gpt-6.1-terra",
    "max_tokens": 8192,
    "messages": [
      {
        "role": "system",
        "content": "Напиши по-русски трек для исполнения. Держи тему и выбранные грани. Пусть характер героя вырастает из них и вкуса автора. Для героя можно придумать ситуацию, но не приписывай реальному автору вымышленную биографию.\n\nСлушай, как фраза ложится на голос. Строфу могут вести мелодия, цепочка созвучий, паузы или повтор. Сохраняй живую речь, её обрывы и разговорную грамматику. Подбирай слова по смыслу и звучанию, не вставляй случайное слово ради рифмы.\n\nДай мысли, сцене или ощущению развиться, если хочется остаться в них. Можно перескочить по звуку или ассоциации. Иногда простой реплики или детали хватает, чтобы почувствовать то, что осталось за кадром. Панч, дерзость, пошлость и абсурд уместны, когда их просит трек. Простая строка ценна и сама по себе.\n\nЕсли в форме есть хук, сделай его запоминающимся на слух. Его может держать интонация, повтор, образ или поворот смысла.\n\nЯкоря. Найди в склейке конкретные находки, за которые хочется зацепиться. Услышь, как работает каждая из них — где ломается ритм, сцепляются звуки, меняется смысл или одна деталь раскрывает сцену. Перенеси этот эффект в свою фразу и развей, если он ведёт дальше. Если без исходных слов находка теряет силу, возьми её общий принцип или выбери другую.\n\nСоздай своё содержание. Не копируй и не переводи чужие строки, не калькируй их с заменой нескольких слов. Даже когда берёшь ритм, фонетику или способ построения фрагмента, оставь в источнике его мысль, ситуацию, цепочку образов и узнаваемые формулировки.\n\nСледуй форме из запроса. Ответь только текстом трека с метками частей в квадратных скобках."
      },
      {
        "role": "user",
        "content": "Тема трека: Мелодичный dark trap. Герой живёт на износ, потерял чувствительность к боли и последствиям, но продолжает двигаться наверх. Грязная романтика, ночная жизнь, деньги, вещества, бытовые детали и саморазрушение. Холодная бравада вперемешку с абсурдным юмором и пошлостью. Свободные смысловые переходы, неожиданные сравнения, фонетические рифмы. Много пропевок и воздуха между строками, местами ускоренная подача. BPM 90–110.\n\nНастроение: ирония, самоирония, неожиданные реакции; бравада, уверенность, демонстративность; холод, отстранённость, эмоциональная сдержанность\nПодача: панч — смысловые акценты, неожиданные повороты, точные формулировки; флоу — речевой ритм, внутренние созвучия, движение фразы; напев — мелодические фразы, протяжные гласные, фонетика, воздух\nЭнергия исполнения: тихая, сдержанная подача; ровная энергия\nЭти ориентиры можно сочетать и чередовать по ходу трека. Не обязательно совмещать их в каждой строке.\n\nФорма трека по порядку, число строк в каждой части:\n[Куплет] — 24\n[Куплет] — 24\n\nТворческие предпочтения автора задают художественный вкус, характер языка и общую эстетику. Они не подменяют тему и выбранные параметры конкретного трека.\n\nЯ — Dope Den. Мелодичный трэп, альтернативный R&B, экспериментальный хип-хоп.\nТёмная подложка, абсурд и wordplay, цепкие короткие фразы.\n\nМир — ночной, холодный, немного психоделический. Местами грязный, местами глянцевый.\nДорогая эстетика рядом с панельками, никотином, долгами, клубным угаром и пустотой.\nЭто не успешный миллионер и не несчастный романтик.\n\nПерсонаж одновременно:\n- флексит и чувствует себя никем;\n- говорит о любви и ведёт себя отстранённо;\n- нежный и агрессивный;\n- звучит самоуверенно, внутри нестабилен;\n- несёт откровенную чушь, если она звучит охуенно;\n- любит абсурд, пошлость, иронию и двойные смыслы.\nСреда важнее биографии.\n\nСлабость — жестом силы или отстранённости, не просьбой понять. Герой не оправдывается и не ноет.\nЖалобу и позу обиженного — в наглость, флекс, иронию или холод. Тёмная подложка остаётся под ними.\n\nФактура, которую можно брать: Москва, районы, панельки; IT, компьютеры, интернет-культура;\nстудия и создание музыки, клуб и рэп-культура; отношения, одиночество, деньги, быт;\nодежда, кутюр, бренды, селебрити, музыка, кино, поп-культура.\nЭто источник, а не тема каждого трека. Выдуманный флекс можно: Maybach, Rick Owens, джет, модели.\nИнтереснее, когда своё и дорогое сталкиваются в одной строке.\n\nПриёмы:\n- Свяжи несколько слов одной фразы с несколькими словами другой через цепочку созвучий.\n- Используй культурную отсылку так, чтобы она одновременно характеризовала происходящее и добавляла второй смысл.\n- Верни ранее использованный образ в новом значении через несколько строк.\n- Возвращай короткую фразу, меняя окружающие её мысли.\n- Соединяй ощущения через ассоциации, не объясняя переход между ними.\n- Передавай сильное переживание с неожиданной эмоциональной отстранённостью.\n\nСклейка с примерами. Её объём и состав частей не определяют форму трека.\n[Куплет]\nПодустал — нам насрать, Тони Старк как стандарт\nПара стран, автострад: Краснодар, Татарстан\nМосквабад. Паспорта, гам эстрад — нарасхват\nХоть по МКАДу на старт, хоть на Мадагаскар\n\nГляньте-ка, вон та самая, новенькая, любуйтесь\nПогоди, дитя, после школы пока побудь здесь\nПастор поцеловал? Лазил под сарафан?\nНе сопротивляйся, дитя, все дела во славу творца!\n\n[Куплет]\nСнова ... заспано, снова подъём засветло\nСнова броник, снова дорога, мешок за спину\nВсё наскоро, в поле насрано, дождь, пасмурно\nМост в Асгард — после, пусть просто везёт с транспортом\n\nСтрогача! Как вышел, и каждое лето квасит\nСожалеем, но у нас всё так же нет вакансий\nКак ты был неблагодарный, так жизнь сломал мне\nНа могильном камне пусть выбьют как-нибудь пошикарней"
      }
    ]
  }
}
```

### D: сохранённый ответ

```text
ИСТОЧНИКИ Oxxxymiron — «Город под подошвой»; Oxxxymiron — «Где нас нет»
БЛИЗКО
  —

[Куплет]
На чёрном кутюре — кефир из «Пятёрки»
Лифт снова сдох. Жму на кнопку из вежливости
Пешком наверх, и подошвы по плитке
Я не спешу, просто нечего взвешивать

Ты куришь в окно, укрываясь пальто
Целуешь мне шею: «Ты тёплый?» — «Пока что»
Я ставлю пакет, там вода и батон
И мятую пачку кладу на аванс

Ещё этаж-а-а... ещё этаж
Бас у соседей качает карниз
Я отстирывал кровь со своей простыни
Саму царапину так и не заметил

На кухне таблетка и чай с бергамотом
Чайник орёт, будто требует долю
Мне нравится ночь: она многим довольна
И редко задаст неприятный вопрос

Ты медленно лижешь мне палец. Без звука
Мигает мобила у края стола
Не надо про завтра — мы снимем его
По часовой, как квартиру в Москве

Ещё этаж-а-а... и тихий подъём
Деньги закину на старый кредит
Зеркало в лифте? Сегодня пешком
В клуб — пусть кефир на кутюре засохнет

[Куплет]
На входе не спрашивают паспорт — лицо
Уже запомнили камеры клуба
Бас в подреберье, на зубах леденеет
Вода из стакана. Я выгляжу бодро

Кинули гонорар — красивое слово
Банк тут же обнял меня за долги
Быстро: свёл, отослал, получил уведомленье
Сверил нули — и опять на нули

Мне кто-то на ухо: «Малыш, ты опасный»
Я просто не чувствую, где перебор
Она говорит: «Раздевай меня взглядом»
Я яркость убавил — поберёг глаза

Ты пишешь «люблю». Я ставлю сердечко
И авиарежим. Удобный язык
Кнопка с сердечком, как кнопка у лифта:
Горит, а внутри ничего не едет

Под утро такси, батарейка садится
В окне мои скулы отдельно плывут
Я выше, чем был, но подъезд тот же самый
И снова к нему привезли меня тут

Ещё этаж-а-а... ключ мимо скважины
Рука не моя, но манжета сидит
Ты спишь на диване, кефир на кутюре
Засох. Я целую тебя и молчу

=== СКЛЕЙКА
[Куплет]
Подустал — нам насрать, Тони Старк как стандарт
Пара стран, автострад: Краснодар, Татарстан
Москвабад. Паспорта, гам эстрад — нарасхват
Хоть по МКАДу на старт, хоть на Мадагаскар

Гляньте-ка, вон та самая, новенькая, любуйтесь
Погоди, дитя, после школы пока побудь здесь
Пастор поцеловал? Лазил под сарафан?
Не сопротивляйся, дитя, все дела во славу творца!

[Куплет]
Снова ... заспано, снова подъём засветло
Снова броник, снова дорога, мешок за спину
Всё наскоро, в поле насрано, дождь, пасмурно
Мост в Асгард — после, пусть просто везёт с транспортом

Строгача! Как вышел, и каждое лето квасит
Сожалеем, но у нас всё так же нет вакансий
Как ты был неблагодарный, так жизнь сломал мне
На могильном камне пусть выбьют как-нибудь пошикарней
```

### E: сохранённый снимок запроса

```json
{
  "theme": {
    "id": "dark-trap-test1",
    "theme": "Чувство превосходства",
    "facets": {
      "moods": [
        "IRONY",
        "BRAVADO",
        "COLD"
      ],
      "deliveries": [
        "PUNCH",
        "FLOW",
        "TUNE"
      ],
      "energies": [
        "QUIET",
        "EVEN"
      ]
    },
    "form": {
      "intro": 0,
      "verse": 6,
      "hook": 0,
      "bridge": 0
    }
  },
  "mode": "ANCHORS",
  "frameVersion": "anchors-2.0.0",
  "promptId": null,
  "parts": [
    {
      "role": "INTRO",
      "chunks": []
    },
    {
      "role": "VERSE",
      "chunks": [
        {
          "textId": 90,
          "artistId": 8,
          "artistName": "Oxxxymiron",
          "title": "Город под подошвой",
          "lines": [
            "Подустал — нам насрать, Тони Старк как стандарт",
            "Пара стран, автострад: Краснодар, Татарстан",
            "Москвабад. Паспорта, гам эстрад — нарасхват",
            "Хоть по МКАДу на старт, хоть на Мадагаскар"
          ]
        },
        {
          "textId": 89,
          "artistId": 8,
          "artistName": "Oxxxymiron",
          "title": "Где нас нет",
          "lines": [
            "Гляньте-ка, вон та самая, новенькая, любуйтесь",
            "Погоди, дитя, после школы пока побудь здесь",
            "Пастор поцеловал? Лазил под сарафан?",
            "Не сопротивляйся, дитя, все дела во славу творца!"
          ]
        }
      ]
    },
    {
      "role": "HOOK",
      "chunks": []
    },
    {
      "role": "VERSE",
      "chunks": [
        {
          "textId": 90,
          "artistId": 8,
          "artistName": "Oxxxymiron",
          "title": "Город под подошвой",
          "lines": [
            "Снова ... заспано, снова подъём засветло",
            "Снова броник, снова дорога, мешок за спину",
            "Всё наскоро, в поле насрано, дождь, пасмурно",
            "Мост в Асгард — после, пусть просто везёт с транспортом"
          ]
        },
        {
          "textId": 89,
          "artistId": 8,
          "artistName": "Oxxxymiron",
          "title": "Где нас нет",
          "lines": [
            "Строгача! Как вышел, и каждое лето квасит",
            "Сожалеем, но у нас всё так же нет вакансий",
            "Как ты был неблагодарный, так жизнь сломал мне",
            "На могильном камне пусть выбьют как-нибудь пошикарней"
          ]
        }
      ]
    },
    {
      "role": "BRIDGE",
      "chunks": []
    },
    {
      "role": "HOOK",
      "chunks": []
    }
  ],
  "facetBlock": "Настроение: ирония, самоирония, неожиданные реакции; бравада, уверенность, демонстративность; холод, отстранённость, эмоциональная сдержанность\nПодача: панч — смысловые акценты, неожиданные повороты, точные формулировки; флоу — речевой ритм, внутренние созвучия, движение фразы; напев — мелодические фразы, протяжные гласные, фонетика, воздух\nЭнергия исполнения: тихая, сдержанная подача; ровная энергия\nЭти ориентиры можно сочетать и чередовать по ходу трека. Не обязательно совмещать их в каждой строке.",
  "body": {
    "model": "openai/gpt-6.1-terra",
    "max_tokens": 8192,
    "messages": [
      {
        "role": "system",
        "content": "Напиши по-русски трек для исполнения. Держи тему и выбранные грани. Пусть характер героя вырастает из них и вкуса автора. Для героя можно придумать ситуацию, но не приписывай реальному автору вымышленную биографию.\n\nСлушай, как фраза ложится на голос. Строфу могут вести мелодия, цепочка созвучий, паузы или повтор. Сохраняй живую речь, её обрывы и разговорную грамматику. Подбирай слова по смыслу и звучанию, не вставляй случайное слово ради рифмы.\n\nДай мысли, сцене или ощущению развиться, если хочется остаться в них. Можно перескочить по звуку или ассоциации. Иногда простой реплики или детали хватает, чтобы почувствовать то, что осталось за кадром. Панч, дерзость, пошлость и абсурд уместны, когда их просит трек. Простая строка ценна и сама по себе.\n\nЕсли в форме есть хук, сделай его запоминающимся на слух. Его может держать интонация, повтор, образ или поворот смысла.\n\nЯкоря. Найди в склейке конкретные находки, за которые хочется зацепиться. Услышь, как работает каждая из них — где ломается ритм, сцепляются звуки, меняется смысл или одна деталь раскрывает сцену. Перенеси этот эффект в свою фразу и развей, если он ведёт дальше. Если без исходных слов находка теряет силу, возьми её общий принцип или выбери другую.\n\nСоздай своё содержание. Не копируй и не переводи чужие строки, не калькируй их с заменой нескольких слов. Даже когда берёшь ритм, фонетику или способ построения фрагмента, оставь в источнике его мысль, ситуацию, цепочку образов и узнаваемые формулировки.\n\nСледуй форме из запроса. Ответь только текстом трека с метками частей в квадратных скобках."
      },
      {
        "role": "user",
        "content": "Тема трека: Чувство превосходства\n\nНастроение: ирония, самоирония, неожиданные реакции; бравада, уверенность, демонстративность; холод, отстранённость, эмоциональная сдержанность\nПодача: панч — смысловые акценты, неожиданные повороты, точные формулировки; флоу — речевой ритм, внутренние созвучия, движение фразы; напев — мелодические фразы, протяжные гласные, фонетика, воздух\nЭнергия исполнения: тихая, сдержанная подача; ровная энергия\nЭти ориентиры можно сочетать и чередовать по ходу трека. Не обязательно совмещать их в каждой строке.\n\nФорма трека по порядку, число строк в каждой части:\n[Куплет] — 24\n[Куплет] — 24\n\nСклейка с примерами. Её объём и состав частей не определяют форму трека.\n[Куплет]\nПодустал — нам насрать, Тони Старк как стандарт\nПара стран, автострад: Краснодар, Татарстан\nМосквабад. Паспорта, гам эстрад — нарасхват\nХоть по МКАДу на старт, хоть на Мадагаскар\n\nГляньте-ка, вон та самая, новенькая, любуйтесь\nПогоди, дитя, после школы пока побудь здесь\nПастор поцеловал? Лазил под сарафан?\nНе сопротивляйся, дитя, все дела во славу творца!\n\n[Куплет]\nСнова ... заспано, снова подъём засветло\nСнова броник, снова дорога, мешок за спину\nВсё наскоро, в поле насрано, дождь, пасмурно\nМост в Асгард — после, пусть просто везёт с транспортом\n\nСтрогача! Как вышел, и каждое лето квасит\nСожалеем, но у нас всё так же нет вакансий\nКак ты был неблагодарный, так жизнь сломал мне\nНа могильном камне пусть выбьют как-нибудь пошикарней"
      }
    ]
  }
}
```

### E: сохранённый ответ

```text
ИСТОЧНИКИ Oxxxymiron — «Город под подошвой»; Oxxxymiron — «Где нас нет»
БЛИЗКО
  —

[Куплет]
В лифте два зеркала спорят, кто сделал меня.
Я между ними стою, не принимая ничью сторону.
На бейдже — имя, под именем — громкая должность.
Булавка держит их вместе. Спасибо, булавка.
На этаже мне кивают: «Какой у вас взгляд».
Я просто не выспался. Впрочем, не буду мешать им.
За столиком спорят, кто первым придумал успех.
Я молча придвинул к себе вазочку с орешками.
Мне говорят: «Вы надменны». Ну что вы, совсем.
Я просто до ваших восторгов добрался с задержкой.
Лёд в моём стакане стучит о стекло.
Я разрешаю ему проявлять эмоции.
Ведущий тянет фамилию, будто струну.
Я встал на полслога поздней — пусть привыкнут к паузам.
Мне вручили предмет, изображающий высоту.
Он был так тяжёл, что я попросил его подержать.
Сказали: «Ну, речь». Я оглядел этот зал:
«Вы отлично умеете ждать. И меня научили».
Кто-то засмеялся. Кто-то записал.
Я попросил прислать мне, что там получилось.
И снова тише, тише — я слышу бокалы.
И ткань на плечах у соседа едва шелестит.
Я уступаю микрофон, отхожу от трибуны.
Свою карточку с места кладу во внутренний карман.

[Куплет]
У гардероба она говорит: «Вы смешны».
Не «безупречны», не «точны» — именно «смешны».
Я говорю: «Благодарю». Поправляю манжеты,
чтоб ненароком не взяться исправить её.
Она получает пальто и уходит, смеясь.
Я называю фамилию вместо номера.
Гардеробщица смотрит: «И что?» Я: «Сейчас...»
В кармане чек, жвачка, чужая рекламная карточка.
Я выше всего, но жетон оказался важней.
Он маленький, синий, и я потерял его где-то.
«Пальто чёрное, длинное». — «Их здесь полсотни».
«Значит, сегодня я в чём-то такой же, как все».
Она без улыбки: «Постойте, я гляну в подсобке».
Вот это выдержка. Я бы уже засмеялся.
Пока её нет, я листаю свой выход на сцену.
Одиннадцать просмотров. Один, между прочим, мой.
На стоп-кадре я будто спокоен и мудр.
На самом деле считаю ступеньки до выхода.
Она возвращается с курткой. «Не то?» — «Не моё».
«А это?» — «Да. Спасибо». Мне даже не холодно.
На улице тише. Я выше, я выше — ну да.
Подошвы скользят, и я хватаюсь за поручень.
Поправлю лацкан — булавка впивается в палец.
Ну что ты, родная. Я понял. Держись за пиджак.

=== СКЛЕЙКА
[Куплет]
Подустал — нам насрать, Тони Старк как стандарт
Пара стран, автострад: Краснодар, Татарстан
Москвабад. Паспорта, гам эстрад — нарасхват
Хоть по МКАДу на старт, хоть на Мадагаскар

Гляньте-ка, вон та самая, новенькая, любуйтесь
Погоди, дитя, после школы пока побудь здесь
Пастор поцеловал? Лазил под сарафан?
Не сопротивляйся, дитя, все дела во славу творца!

[Куплет]
Снова ... заспано, снова подъём засветло
Снова броник, снова дорога, мешок за спину
Всё наскоро, в поле насрано, дождь, пасмурно
Мост в Асгард — после, пусть просто везёт с транспортом

Строгача! Как вышел, и каждое лето квасит
Сожалеем, но у нас всё так же нет вакансий
Как ты был неблагодарный, так жизнь сломал мне
На могильном камне пусть выбьют как-нибудь пошикарней
```

### F: сохранённый снимок запроса

```json
{
  "theme": {
    "id": "dark-trap-test1",
    "theme": "Мне хорошо рядом с ней",
    "facets": {
      "moods": [
        "IRONY",
        "BRAVADO",
        "COLD"
      ],
      "deliveries": [
        "PUNCH",
        "FLOW",
        "TUNE"
      ],
      "energies": [
        "QUIET",
        "EVEN"
      ]
    },
    "form": {
      "intro": 0,
      "verse": 6,
      "hook": 0,
      "bridge": 0
    }
  },
  "mode": "ANCHORS",
  "frameVersion": "anchors-2.0.0",
  "promptId": null,
  "parts": [
    {
      "role": "INTRO",
      "chunks": []
    },
    {
      "role": "VERSE",
      "chunks": [
        {
          "textId": 248,
          "artistId": 31,
          "artistName": "масло черного тмина",
          "title": "ayaz",
          "lines": [
            "Моя нищета растёт бесконечно",
            "Эта шлюха думает, что шлюха — какая-то женщина",
            "Ничего личного",
            "Вход строго в бахилах",
            "Будто остановилась земля"
          ]
        },
        {
          "textId": 166,
          "artistId": 31,
          "artistName": "масло черного тмина",
          "title": "без названия",
          "lines": [
            "Чьи это лица? Чё с пульсом?",
            "В чём моё гэнгста, в чём ультрас?",
            "Где ж моя память то куцая?",
            "Оставил попытки, оставил попытки, оставил попытки",
            "Да хуй с ними"
          ]
        }
      ]
    },
    {
      "role": "HOOK",
      "chunks": []
    },
    {
      "role": "VERSE",
      "chunks": [
        {
          "textId": 248,
          "artistId": 31,
          "artistName": "масло черного тмина",
          "title": "ayaz",
          "lines": [
            "Ayaz (ayaz, dala, dala)",
            "Dala ayaz (dala, dala)",
            "Ali ayaz (ali ayaz)",
            "Alystan ba?",
            "Esin ayusqan ba?",
            "Ayaz deymin (ayaz)"
          ]
        },
        {
          "textId": 166,
          "artistId": 31,
          "artistName": "масло черного тмина",
          "title": "без названия",
          "lines": [
            "Моменты-сидельцы, как чалятся",
            "Убита душа в этой музыке",
            "Я по старинке неровно дышу перед грузными темами, бьются в конвульсиях",
            "Связи в нейронах, а я и не в курсе"
          ]
        }
      ]
    },
    {
      "role": "BRIDGE",
      "chunks": []
    },
    {
      "role": "HOOK",
      "chunks": []
    }
  ],
  "facetBlock": "Настроение: ирония, самоирония, неожиданные реакции; бравада, уверенность, демонстративность; холод, отстранённость, эмоциональная сдержанность\nПодача: панч — смысловые акценты, неожиданные повороты, точные формулировки; флоу — речевой ритм, внутренние созвучия, движение фразы; напев — мелодические фразы, протяжные гласные, фонетика, воздух\nЭнергия исполнения: тихая, сдержанная подача; ровная энергия\nЭти ориентиры можно сочетать и чередовать по ходу трека. Не обязательно совмещать их в каждой строке.",
  "body": {
    "model": "openai/gpt-6.1-terra",
    "max_tokens": 8192,
    "messages": [
      {
        "role": "system",
        "content": "Напиши по-русски трек для исполнения. Держи тему и выбранные грани. Пусть характер героя вырастает из них и вкуса автора. Для героя можно придумать ситуацию, но не приписывай реальному автору вымышленную биографию.\n\nСлушай, как фраза ложится на голос. Строфу могут вести мелодия, цепочка созвучий, паузы или повтор. Сохраняй живую речь, её обрывы и разговорную грамматику. Подбирай слова по смыслу и звучанию, не вставляй случайное слово ради рифмы.\n\nДай мысли, сцене или ощущению развиться, если хочется остаться в них. Можно перескочить по звуку или ассоциации. Иногда простой реплики или детали хватает, чтобы почувствовать то, что осталось за кадром. Панч, дерзость, пошлость и абсурд уместны, когда их просит трек. Простая строка ценна и сама по себе.\n\nЕсли в форме есть хук, сделай его запоминающимся на слух. Его может держать интонация, повтор, образ или поворот смысла.\n\nЯкоря. Найди в склейке конкретные находки, за которые хочется зацепиться. Услышь, как работает каждая из них — где ломается ритм, сцепляются звуки, меняется смысл или одна деталь раскрывает сцену. Перенеси этот эффект в свою фразу и развей, если он ведёт дальше. Если без исходных слов находка теряет силу, возьми её общий принцип или выбери другую.\n\nСоздай своё содержание. Не копируй и не переводи чужие строки, не калькируй их с заменой нескольких слов. Даже когда берёшь ритм, фонетику или способ построения фрагмента, оставь в источнике его мысль, ситуацию, цепочку образов и узнаваемые формулировки.\n\nСледуй форме из запроса. Ответь только текстом трека с метками частей в квадратных скобках."
      },
      {
        "role": "user",
        "content": "Тема трека: Мне хорошо рядом с ней\n\nНастроение: ирония, самоирония, неожиданные реакции; бравада, уверенность, демонстративность; холод, отстранённость, эмоциональная сдержанность\nПодача: панч — смысловые акценты, неожиданные повороты, точные формулировки; флоу — речевой ритм, внутренние созвучия, движение фразы; напев — мелодические фразы, протяжные гласные, фонетика, воздух\nЭнергия исполнения: тихая, сдержанная подача; ровная энергия\nЭти ориентиры можно сочетать и чередовать по ходу трека. Не обязательно совмещать их в каждой строке.\n\nФорма трека по порядку, число строк в каждой части:\n[Куплет] — 24\n[Куплет] — 24\n\nСклейка с примерами. Её объём и состав частей не определяют форму трека.\n[Куплет]\nМоя нищета растёт бесконечно\nЭта шлюха думает, что шлюха — какая-то женщина\nНичего личного\nВход строго в бахилах\nБудто остановилась земля\n\nЧьи это лица? Чё с пульсом?\nВ чём моё гэнгста, в чём ультрас?\nГде ж моя память то куцая?\nОставил попытки, оставил попытки, оставил попытки\nДа хуй с ними\n\n[Куплет]\nAyaz (ayaz, dala, dala)\nDala ayaz (dala, dala)\nAli ayaz (ali ayaz)\nAlystan ba?\nEsin ayusqan ba?\nAyaz deymin (ayaz)\n\nМоменты-сидельцы, как чалятся\nУбита душа в этой музыке\nЯ по старинке неровно дышу перед грузными темами, бьются в конвульсиях\nСвязи в нейронах, а я и не в курсе"
      }
    ]
  }
}
```

### F: сохранённый ответ

```text
ИСТОЧНИКИ масло черного тмина — «ayaz»; масло черного тмина — «без названия»
БЛИЗКО
  —

[Куплет]
Я с видом босса дёрнул дверь на третьем этаже.
И ключ хрустнул. Суровый малый, да.
Она стоит с пакетами: «Ну что, уже?»
«Всё под контролем». Только я не знаю, как.
Звоню замочнику. Он говорит: «Я скоро».
У слова «скоро» гибкий позвоночник.
Сидим на лестнице, делим ещё тёплую булку.
Сметану ставлю на ботинок. Надо же.
Она смеётся: «Это ж надо быть таким».
Каким? Надёжным? Сметана в безопасности.
Сосед проходит, я киваю: «Добрый вечер».
Как будто я тут с ревизией сижу.
Она ладонью прикрывает улыбку.
Не выдаёт меня. Ценю.
Я, между прочим, человек закрытый.
Вон даже в дом попасть не смог.
Она плечом ко мне чуть-чуть придвинулась.
И я в ответ. Ну, просто холодно же, вот.
И тихо, тихо на площадке.
У батареи лёгкий стук.
Я тут спасаю мир от беспорядка,
Она кладёт ладонь в мою. И вдруг —
Мне с ней хорошо. Не надо громко.
И мастер пусть доедет не спеша.

[Куплет]
Замок сменили. Два ключа на связке.
Я заплатил и проводил его.
Она уже на кухне моет яблоко.
А я стою с ключами, как с наградой.
Она спросила: «Ты чего такой притих?»
Я по инерции сказал: «Нормально».
Она кивнула и не лезла дальше.
За это ей отдельное спасибо.
Пропущенный от мамы светится в углу.
Я с самого утра хотел ей набрать.
Устал. А маме слышно даже по «привет»,
И я весь день тренировался бодро врать.
Она мне яблоко подала без указаний,
Потом искала ложку в ящике не там.
Я написал: «Ма, я устал. Наберу завтра».
Приходит: «Спи. И не забудь поесть».
Смотрю на яблоко. Уже ем. Совпаденье.
Она опять смеётся, не спросив, о чём.
Мы ставим две тарелки на сушилку.
Вода стекает в раковину каплями.
На улице метель. Пусть заметает след.
Сегодня я никуда не опаздываю.
Мне с ней хорошо. Не надо громко.
И тишина не требует отчёта.

=== СКЛЕЙКА
[Куплет]
Моя нищета растёт бесконечно
Эта шлюха думает, что шлюха — какая-то женщина
Ничего личного
Вход строго в бахилах
Будто остановилась земля

Чьи это лица? Чё с пульсом?
В чём моё гэнгста, в чём ультрас?
Где ж моя память то куцая?
Оставил попытки, оставил попытки, оставил попытки
Да хуй с ними

[Куплет]
Ayaz (ayaz, dala, dala)
Dala ayaz (dala, dala)
Ali ayaz (ali ayaz)
Alystan ba?
Esin ayusqan ba?
Ayaz deymin (ayaz)

Моменты-сидельцы, как чалятся
Убита душа в этой музыке
Я по старинке неровно дышу перед грузными темами, бьются в конвульсиях
Связи в нейронах, а я и не в курсе
```

### G: сохранённый снимок запроса

```json
{
  "theme": {
    "id": "dark-trap-test1",
    "theme": "",
    "facets": {
      "moods": [
        "IRONY",
        "BRAVADO",
        "COLD"
      ],
      "deliveries": [
        "PUNCH",
        "FLOW",
        "TUNE"
      ],
      "energies": [
        "QUIET",
        "EVEN"
      ]
    },
    "form": {
      "intro": 0,
      "verse": 6,
      "hook": 0,
      "bridge": 0
    }
  },
  "mode": "ANCHORS",
  "frameVersion": "anchors-2.0.0",
  "promptId": null,
  "parts": [
    {
      "role": "INTRO",
      "chunks": []
    },
    {
      "role": "VERSE",
      "chunks": [
        {
          "textId": 90,
          "artistId": 8,
          "artistName": "Oxxxymiron",
          "title": "Город под подошвой",
          "lines": [
            "Подустал — нам насрать, Тони Старк как стандарт",
            "Пара стран, автострад: Краснодар, Татарстан",
            "Москвабад. Паспорта, гам эстрад — нарасхват",
            "Хоть по МКАДу на старт, хоть на Мадагаскар"
          ]
        },
        {
          "textId": 89,
          "artistId": 8,
          "artistName": "Oxxxymiron",
          "title": "Где нас нет",
          "lines": [
            "Гляньте-ка, вон та самая, новенькая, любуйтесь",
            "Погоди, дитя, после школы пока побудь здесь",
            "Пастор поцеловал? Лазил под сарафан?",
            "Не сопротивляйся, дитя, все дела во славу творца!"
          ]
        }
      ]
    },
    {
      "role": "HOOK",
      "chunks": []
    },
    {
      "role": "VERSE",
      "chunks": [
        {
          "textId": 90,
          "artistId": 8,
          "artistName": "Oxxxymiron",
          "title": "Город под подошвой",
          "lines": [
            "Снова ... заспано, снова подъём засветло",
            "Снова броник, снова дорога, мешок за спину",
            "Всё наскоро, в поле насрано, дождь, пасмурно",
            "Мост в Асгард — после, пусть просто везёт с транспортом"
          ]
        },
        {
          "textId": 89,
          "artistId": 8,
          "artistName": "Oxxxymiron",
          "title": "Где нас нет",
          "lines": [
            "Строгача! Как вышел, и каждое лето квасит",
            "Сожалеем, но у нас всё так же нет вакансий",
            "Как ты был неблагодарный, так жизнь сломал мне",
            "На могильном камне пусть выбьют как-нибудь пошикарней"
          ]
        }
      ]
    },
    {
      "role": "BRIDGE",
      "chunks": []
    },
    {
      "role": "HOOK",
      "chunks": []
    }
  ],
  "facetBlock": "Настроение: ирония, самоирония, неожиданные реакции; бравада, уверенность, демонстративность; холод, отстранённость, эмоциональная сдержанность\nПодача: панч — смысловые акценты, неожиданные повороты, точные формулировки; флоу — речевой ритм, внутренние созвучия, движение фразы; напев — мелодические фразы, протяжные гласные, фонетика, воздух\nЭнергия исполнения: тихая, сдержанная подача; ровная энергия\nЭти ориентиры можно сочетать и чередовать по ходу трека. Не обязательно совмещать их в каждой строке.",
  "body": {
    "model": "openai/gpt-6.1-terra",
    "max_tokens": 8192,
    "messages": [
      {
        "role": "system",
        "content": "Напиши по-русски трек для исполнения. Держи тему и выбранные грани. Пусть характер героя вырастает из них и вкуса автора. Для героя можно придумать ситуацию, но не приписывай реальному автору вымышленную биографию.\n\nСлушай, как фраза ложится на голос. Строфу могут вести мелодия, цепочка созвучий, паузы или повтор. Сохраняй живую речь, её обрывы и разговорную грамматику. Подбирай слова по смыслу и звучанию, не вставляй случайное слово ради рифмы.\n\nДай мысли, сцене или ощущению развиться, если хочется остаться в них. Можно перескочить по звуку или ассоциации. Иногда простой реплики или детали хватает, чтобы почувствовать то, что осталось за кадром. Панч, дерзость, пошлость и абсурд уместны, когда их просит трек. Простая строка ценна и сама по себе.\n\nЕсли в форме есть хук, сделай его запоминающимся на слух. Его может держать интонация, повтор, образ или поворот смысла.\n\nЯкоря. Найди в склейке конкретные находки, за которые хочется зацепиться. Услышь, как работает каждая из них — где ломается ритм, сцепляются звуки, меняется смысл или одна деталь раскрывает сцену. Перенеси этот эффект в свою фразу и развей, если он ведёт дальше. Если без исходных слов находка теряет силу, возьми её общий принцип или выбери другую.\n\nСоздай своё содержание. Не копируй и не переводи чужие строки, не калькируй их с заменой нескольких слов. Даже когда берёшь ритм, фонетику или способ построения фрагмента, оставь в источнике его мысль, ситуацию, цепочку образов и узнаваемые формулировки.\n\nСледуй форме из запроса. Ответь только текстом трека с метками частей в квадратных скобках."
      },
      {
        "role": "user",
        "content": "Настроение: ирония, самоирония, неожиданные реакции; бравада, уверенность, демонстративность; холод, отстранённость, эмоциональная сдержанность\nПодача: панч — смысловые акценты, неожиданные повороты, точные формулировки; флоу — речевой ритм, внутренние созвучия, движение фразы; напев — мелодические фразы, протяжные гласные, фонетика, воздух\nЭнергия исполнения: тихая, сдержанная подача; ровная энергия\nЭти ориентиры можно сочетать и чередовать по ходу трека. Не обязательно совмещать их в каждой строке.\n\nФорма трека по порядку, число строк в каждой части:\n[Куплет] — 24\n[Куплет] — 24\n\nСклейка с примерами. Её объём и состав частей не определяют форму трека.\n[Куплет]\nПодустал — нам насрать, Тони Старк как стандарт\nПара стран, автострад: Краснодар, Татарстан\nМосквабад. Паспорта, гам эстрад — нарасхват\nХоть по МКАДу на старт, хоть на Мадагаскар\n\nГляньте-ка, вон та самая, новенькая, любуйтесь\nПогоди, дитя, после школы пока побудь здесь\nПастор поцеловал? Лазил под сарафан?\nНе сопротивляйся, дитя, все дела во славу творца!\n\n[Куплет]\nСнова ... заспано, снова подъём засветло\nСнова броник, снова дорога, мешок за спину\nВсё наскоро, в поле насрано, дождь, пасмурно\nМост в Асгард — после, пусть просто везёт с транспортом\n\nСтрогача! Как вышел, и каждое лето квасит\nСожалеем, но у нас всё так же нет вакансий\nКак ты был неблагодарный, так жизнь сломал мне\nНа могильном камне пусть выбьют как-нибудь пошикарней"
      }
    ]
  }
}
```

### G: сохранённый ответ

```text
ИСТОЧНИКИ Oxxxymiron — «Город под подошвой»; Oxxxymiron — «Где нас нет»
БЛИЗКО
  —

[Куплет]
На входе считывают мой пригласительный код,
аппарат узнаёт меня раньше, чем тот, кто зовёт.
В гардеробе дают номерок на резинке —
вот и вся моя власть: пальто не перепутают.
Под потолком голубое, дежурное небо,
у бокалов на ножках дрожат имена.
Тут при встрече сперва изучают твой бейджик,
будто лица отменены с января.
Я пришёл за стеклянной наградой отдела,
сам собрал те таблицы, что выдали залу.
На одном листе — рост, на другом — недостача;
угадайте, какой из листов показали.
«Говори от души, только тезисы наши,
мы тебе написали, не надо труда».
Я прочёл: «Мы семья». Уточнил: «А на праздник
вы семейный бюджет принесли сюда?»
Кто-то кашлянул. Ладно, умею я шутки,
просто редко: их надо ловить на лету.
Я поправил пиджак; из кармана наружу
торчит ручка, которой подписывал счёт.
Свет погас. На экране моё выраженье,
словно я запретил себе отпуск на год.
«Наш герой!» — объявили. Я встал без смущенья:
если уж вы позвали, придётся терпеть.

[Куплет]
Мне в ладонь положили тяжёлое что-то,
я держу за ребро — не оставлю следов.
Микрофон чуть скрипнул. Я вспомнил про тезис,
посмотрел на бумажку, сказал: «Ну, готов.
Тут ещё три фамилии мелко внизу.
Это люди, не сноски. Включите им свет».
Свет включили во всём зале. Судя по лицам,
такого пункта в программе там нет.
У стены рассмеялась девчонка из сводки,
та, что знает, где в цифрах болит пустота.
Я назвал их по имени. Без позолоты.
Зал похлопал. Директор поправил манжет.
Он потом меня взял под локоть: «Зачем ты?»
«Вы же сами сказали — от сердца. Сказал».
Он хотел возразить, но увидел фотографа
и улыбку достал, как пропуск в зал.
На выходе девчонка сказала: «Спасибо.
Но ты мог нас предупредить». — «Мог. Виноват».
Мы помолчали, покуда спускался лифт;
я пытался в карман запихнуть свой приз.
«Ну и что ты с ним будешь?» — «Прижму им бумаги.
У меня на столе постоянно сквозит».
В гардеробе вернули пальто по номерку.
Хорошо, что хоть кто-то тут помнит, где чьё.

=== СКЛЕЙКА
[Куплет]
Подустал — нам насрать, Тони Старк как стандарт
Пара стран, автострад: Краснодар, Татарстан
Москвабад. Паспорта, гам эстрад — нарасхват
Хоть по МКАДу на старт, хоть на Мадагаскар

Гляньте-ка, вон та самая, новенькая, любуйтесь
Погоди, дитя, после школы пока побудь здесь
Пастор поцеловал? Лазил под сарафан?
Не сопротивляйся, дитя, все дела во славу творца!

[Куплет]
Снова ... заспано, снова подъём засветло
Снова броник, снова дорога, мешок за спину
Всё наскоро, в поле насрано, дождь, пасмурно
Мост в Асгард — после, пусть просто везёт с транспортом

Строгача! Как вышел, и каждое лето квасит
Сожалеем, но у нас всё так же нет вакансий
Как ты был неблагодарный, так жизнь сломал мне
На могильном камне пусть выбьют как-нибудь пошикарней
```

## Полный текст исходного аудита

Далее воспроизведён `generation-root-cause-audit.md`. Упомянутые в нём пути и ссылки относятся к исходному проекту и в другом чате недоступны; нужные сохранённые запросы и ответы A–G включены выше.

# «С нуля» — аудит художественного однообразия A–G

17 декабря 2026 · код `43b7873` · анализ сохранённых данных без новых генераций

## 1. Резюме

**Сюжет меняется сильнее, чем способ рассказывать.** При одной и той же склейке B ведёт героя из лифта на деловой обед и крышу, E — от трибуны к гардеробу, G — от гардероба к трибуне и обратно. F с другим материалом строит такую же последовательность вокруг сломанного замка. Общий ход — герой от первого лица, конкретное затруднение, чужая реплика, иронический ответ или жест. Клуб и студия для него необязательны.

**Самая полезная тройка — B/E/G.** В запросах менялась только строка темы. Прямые подсказки про деньги, боль и подъём объясняют часть сходства A–D. Для совпадения церемоний E/G прямой подсказки нет. Общая рамка и грани допускают несколько путей к одному типу сцены. Их вклад по этой серии разделить нельзя.

Уровни уверенности далее обозначены так. **Факт** проверен в коде, артефактах или БД. **Наблюдение** относится к этим текстам. **Гипотеза** обозначает возможную причину. **Неизвестно** означает нехватку данных.

## 2. Техническая проверка

**Факт.** Ошибки, которая подставила бы E вместо G, старую рамку или прошлый ответ, не обнаружено. Есть ограничения воспроизводимости и одно существенное различие с интерфейсом по времени ожидания.

1. [Страница](../../client/src/features/from-scratch/ui/from-scratch-page.tsx#L244) передаёт обрезанную по краям тему, режим, форму, грани и фильтр в [мутацию](../../client/src/features/from-scratch/lib/use-scratch-session.ts#L51) с [пятью аргументами](../../client/src/features/from-scratch/api/queries.ts#L25). Сохранённые в интерфейсе настройки могут пережить перезагрузку. Предыдущий ответ в аргументы не входит. [Резолвер](../../server/src/graphql/ai.resolvers.ts#L198) передаёт запрос пользователя сервису.
2. [Сервис](../../server/src/modules/ai/scratch/scratch.service.ts#L81) проверяет тему и форму, отбирает известные грани, по умолчанию использует ANCHORS. При обычном вызове он заново загружает [полку](../../server/src/modules/ai/artists/load.ts#L74) и [последний промпт по id](../../server/src/modules/ai/prompt/ai-prompt.service.ts#L3), выбирает куски и собирает [system](../../server/src/modules/ai/scratch/frame.ts#L31) и [user](../../server/src/modules/ai/scratch/request.ts#L144).
3. В A–G [replay](../../server/prisma/script/scratch-probe.ts#L192) читал готовые сообщения и части из JSON. Он сверяет пересобранное тело, но доверяет содержанию сообщений. Согласованность темы, частей, авторского блока и подписей с текстом проверена отдельно. Файлы `/private/tmp/dope-experiment-{a…g}.json` попарно совпали с выходными снимками по JSON. Все семь пар сообщений совпали с текстовыми выгрузками. Автор №7 в A/D совпал с текущей записью БД. Склейки совпали с исходными снимками [Oxxxymiron](artifacts/dark-trap-test1/user-test-oxxxymiron-1.request.json) и [МЧТ](artifacts/dark-trap-test1/user-test-reference-1.request.json). Все ответы совпали с [декабрьским документом](diagnostika-generacii-2026-12.md#L59).
4. [Запись снимка](../../server/prisma/script/scratch-probe.ts#L316) предшествует [вызову](../../server/prisma/script/scratch-probe.ts#L348). Одинаковая метка при неудачном повторе могла бы оставить старый файл ответа. В этой серии метки разные. Время изменения каждого ответа позже соответствующей записи `AiUsage` на 39–140 мс. Семь разных тел, семь разных текстов и семь успешных записей согласуются. Вход при добавлении портрета вырос на 433 токена и в паре B/A, и в C/D. Шесть инструкций добавили ровно 118 в обеих парах B/C и A/D. [Схема учёта](../../server/prisma/schema.prisma#L290) не хранит метку эксперимента или хеш тела, скрипт отбрасывает `usageId`. Привязка по времени сильная, но косвенная.
5. [Клиент](../../server/src/modules/ai/model/polza.client.ts#L118) отправляет JSON POST на `AI_BASE_URL/chat/completions` с Bearer и Content-Type application/json. По текущему окружению адрес — `https://polza.ai/api/v1/chat/completions`. [Разбор](../../server/src/modules/ai/model/polza.client.ts#L91) берёт первый текст, [callModel](../../server/src/modules/ai/model/model-call.ts#L43) отклоняет `finish_reason=length`, учитывает расход. [Очистка](../../server/src/modules/ai/rewrite/request.ts#L250) снимает внешние пробелы, кодовую ограду и отдельные вводные фразы. [Сверка близости](../../server/src/modules/ai/scratch/close.ts#L158) сравнивает со строкой или парой соседних строк одного куска. Стилистического редактирования, отбора из нескольких ответов, проверки ритма или исправления длины нет.

**Неизвестно.** Сохранились тела до отправки и обработанные ответы. Нет захвата HTTP, сырых ответов A–G, серверных идентификаторов Polza и сведений о маршрутизации, кеше или дополнительных инструкциях провайдера. В коде этого пути нет кеша ответов, истории чата и общего состояния выбора между вызовами. Присланный ранее JSON после тайм-аута относится к отдельному ответу вне A–G. Текст отличается от A при том же числе входных токенов. Его статистику нельзя приписать A.

## 3. Что получила модель

**Факт.** В каждом JSON только три поля внутри [body](artifacts/dark-trap-test1/experiment-g-1.request.json#L108) — `model=openai/gpt-6.1-terra`, `max_tokens=8192`, `messages=[system,user]`. Во всех семи случаях system совпал с текущим `buildScratchSystem('ANCHORS')`. Полный [system, строки 5–17](artifacts/dark-trap-test1/experiment-b.request.txt#L5) одинаков. В таблице буква открывает полный user до конца файла, соседняя ссылка — ответ. Заголовки FRAME и ИСТОЧНИКИ остаются в отчёте скрипта. O и М обозначают точные склейки из раздела 7.

| User | Ответ | Тема | Склейка | Портрет / 6 приёмов | AiUsage · вход / выход | Строк с кавычками / слов на строку |
|---|---|---|---|---|---|---|
| [A](artifacts/dark-trap-test1/experiment-a.request.txt#L20) | [текст](diagnostika-generacii-2026-12.md#L61) | dark trap | O | №7 / нет | 129 · 1512 / 3397 | 9 / 7,9 |
| [B](artifacts/dark-trap-test1/experiment-b.request.txt#L20) | [текст](diagnostika-generacii-2026-12.md#L117) | dark trap | O | нет / нет | 130 · 1079 / 3035 | 12 / 7,7 |
| [C](artifacts/dark-trap-test1/experiment-c.request.txt#L20) | [текст](diagnostika-generacii-2026-12.md#L173) | dark trap | O | нет / да | 131 · 1197 / 3328 | 8 / 7,3 |
| [D](artifacts/dark-trap-test1/experiment-d.request.txt#L20) | [текст](diagnostika-generacii-2026-12.md#L229) | dark trap | O | №7 / да | 132 · 1630 / 3195 | 5 / 5,9 |
| [E](artifacts/dark-trap-test1/experiment-e.request.txt#L20) | [текст](diagnostika-generacii-2026-12.md#L295) | Чувство превосходства | O | нет / нет | 133 · 961 / 3309 | 13 / 7,1 |
| [F](artifacts/dark-trap-test1/experiment-f.request.txt#L20) | [текст](diagnostika-generacii-2026-12.md#L351) | Мне хорошо рядом с ней | М | нет / нет | 134 · 918 / 3830 | 11 / 6,2 |
| [G](artifacts/dark-trap-test1/experiment-g.request.txt#L20) | [текст](diagnostika-generacii-2026-12.md#L407) | строка отсутствует | O | нет / нет | 135 · 949 / 3059 | 9 / 6,5 |

**Эквивалентность.** Проверил текущими функциями сборки на сохранённых частях. A воспроизводится штатно и повторяет тело предыдущего запроса Oxxxymiron. B/E/F воспроизводятся с пустым портретом. В обычном интерфейсе при активном №7 он добавился бы. В C/D перед склейкой вставлен одинаковый [список из шести строк](artifacts/dark-trap-test1/experiment-c.request.txt#L31) без имён, типов и меток карточек. Удаление списка даёт соответственно B/A. Это инструкции из эксперимента, ни одна из девяти текущих инструкций двух артистов в БД целиком в список не вошла. Штатный режим «Приёмы» не включался. G обходит [обязательность темы](../../server/src/modules/ai/scratch/scratch.service.ts#L63). Пустого заголовка или слов «Без темы» модель не видит. Идентификатор папки `dark-trap-test1` остался метаданными. Скрипт подготовки вариантов был разовой командой, в проекте сохранены её результаты.

**Форма и длина.** [Два слота VERSE](../../server/src/modules/lyrics/track-assemble.ts#L6) получают по 6 абзацев, [сборщик](../../server/src/modules/ai/scratch/request.ts#L132) умножает каждую квоту на 4. При остальных нулях все запросы требуют два куплета по 24 строки, без требования пустой строки после каждой четвёрки. Все семь дали 24 + 24, только D выделил четверостишия. В 336 строках всего 11 длиннее девяти слов, максимум 10. Считал группы букв с внутренним дефисом за слово, исключил заголовки и пустые строки. Считал строки с символом `«`, включая сообщения и названия. Это показатель цитирования, не число диалогов. В A–D пунктуация в конце строк непостоянна. Тезис о повсеместно длинных предложениях сомнителен. Эффект прозы слышен и в короткой цепочке действий [F](diagnostika-generacii-2026-12.md#L381).

**Параметры.** [Локальные запасные значения](../../server/src/config/env.ts#L70) — 2048 токенов и 60 с. В окружении сейчас 8192 и 120 с, для прогонов по журналу команд задано 180 с. F занял 121,446 с и мог бы не дождаться ответа при текущем тайм-ауте. Максимум учтённого выхода 3830 из 8192, признаков обрыва нет. Разбивка на текст и рассуждения не сохранена. [Код](../../server/src/modules/ai/model/polza.client.ts#L61) не передал temperature, top_p, seed, штрафы, reasoning_effort, stop, n, stream, инструменты или поиск. `--seed` задаёт [случайность подбора](../../server/prisma/script/scratch-probe.ts#L128), в снимках отсутствует. [Карточка Terra у Polza](https://polza.ai/models/openai/gpt-6.1-terra) указывает предел ответа 128K, не устанавливает фактические значения сэмплирования для этих вызовов. Объяснять сходство низкой температурой оснований нет.

## 4. Карта повторяющихся образов

**Наблюдения** по полным ответам из таблицы. Входом считаю только два сообщения. «Прямо» означает наличие подсказки, без утверждения о причинности. Ассоциации и возможное действие инструкции — **гипотезы**. «Источник неизвестен» означает, что прямой опоры в этих сообщениях не найдено.

| В ответах | Что было на входе и где проходит граница вывода |
|---|---|
| Лифт в A–E и G, лестница в A/F, этаж в A/B/D/E/F | Прямо в [теме A–D](artifacts/dark-trap-test1/experiment-b.request.txt#L20) есть «двигаться наверх». В O «подъём засветло» означает пробуждение в дороге. Пространственная высота — возможная ассоциация с успехом или превосходством. Лифт не назван нигде. В F на лестнице ждут мастера. |
| Кровь в A–D, отложенная реакция на боль, [пластырь B](diagnostika-generacii-2026-12.md#L143) | Прямо задана потеря чувствительности к боли. Кровь — способ сделать это видимым. Слова «порез» нет в самих A–G, оно есть в более раннем ответе. В E укол булавки завершает другой мотив. |
| Пиджак B/C/E/G, манжеты B/D/E/G, пальто D/E/G | [№7](artifacts/dark-trap-test1/experiment-a.request.txt#L36) прямо даёт одежду, кутюр и дорогую эстетику рядом с бытом. В O упомянут сарафан в ином контексте. Пиджак встречается как раз в четырёх вариантах без №7. У E/G он уместен на церемонии, его конкретный источник неизвестен. |
| Деньги A–D, чеки A/E, кредит D | Деньги прямо в теме, долги в №7. В O отказ в работе, в М нищета. Это слабые ассоциации с нехваткой денег. Чек E — содержимое кармана при поиске жетона. |
| Звонки, экран, сообщения, мама в C/F | IT и интернет в №7, но нет задания звонить матери. [Фильтр связи](../../server/src/modules/ai/scratch/pick.ts#L196) касается входных кусков, не ответа. Ни в O, ни в М нет телефонного разговора. В [C](diagnostika-generacii-2026-12.md#L207) и [F](diagnostika-generacii-2026-12.md#L389) герой скрывает от матери состояние через разговор о еде. Источник этой связки неизвестен. |
| Холодильник B/C, кухня C/D/F, еда и бытовая мелочь | Быт прямо в теме A–D. «Холод» описывает эмоцию, буквальное охлаждение только ассоциация. Кефир D сталкивается с кутюром по принципу последней строки №7. [Возврат образа](artifacts/dark-trap-test1/experiment-d.request.txt#L58) разрешён с изменением смысла. Три появления кефира не означают три изменения смысла. |
| Соседи, охрана A/C, бармен C, замочник F, гардеробщица E | Клубный контекст подкрепляет охрану и бар. Возможное действие рамки — дать герою собеседника ради реакции. Конкретные профессии не заданы. |
| Зал, выступление, награда, бейдж и гардероб E/G | «Гам эстрад» и «вакансий» в O дают слабые связи с публикой и работой. Церемония, бейдж, гардероб и награждение в сообщениях отсутствуют. Подробнее ниже. |
| Острота вслед за репликой, одушевление | В O вопросы и смена говорящих, в М серия вопросов. Ирония и панч поощряют неожиданный ответ. [Яркость D](diagnostika-generacii-2026-12.md#L276) буквально обыгрывает взгляд, [закрытый человек F](diagnostika-generacii-2026-12.md#L369) тут же объяснён дверью. Лифт «жуёт» в B, лёд получает разрешение на эмоции в E, у «скоро» позвоночник в F. Обязательного каламбура или олицетворения нет. |

## 5. Почему особенно похожи E и G

**Факт.** Удаление точного префикса `Тема трека: Чувство превосходства\n\n` из E даёт G целиком на уровне body. Такое же равенство с G получается после снятия темы B. Метаданные темы вне body различаются. Слова «тема» и «вкус автора» в общей рамке G остались. Токены входа E/G отличаются на 12, выхода — на 250. Локальный SHA-256 по `JSON.stringify(body)` начинается с `0c2fbfe4bb94` и `8e9e5d03cb3c` соответственно.

**Наблюдение.** Наиболее специфично совпадает способ обесценить статус. В [E](diagnostika-generacii-2026-12.md#L330) фамилия не заменяет жетон. В [G](diagnostika-generacii-2026-12.md#L413) власть сводится к тому, что пальто вернут владельцу. В обоих случаях бейдж заменяет личность, тяжёлый предмет становится призом, а поправленная одежда сопровождает неловкость. Но E высмеивает самого лауреата, G выводит на сцену вопрос о присвоении чужого труда. У E жетон потерян, у G он работает. Общих последовательностей из трёх слов между ответами нет при разбиении на группы букв без учёта регистра. Это сходство ситуаций и смысловых ходов.

**Гипотезы по убыванию опоры.** Бравада, самоирония и сдержанность совместимы с публичной проверкой статуса. Нужна публика для демонстрации, бытовая мелочь позволяет подорвать её, сохранив хладнокровие героя. В E тема дополнительно поддерживает этот ход. В G модель могла выбрать его по общим сигналам. В O порядок «гастроли → чужие голоса и власть → дорога → отказ в работе» допускает ассоциацию сцены с учреждением. Там нет цепочки «награда → гардероб», и порядок эпизодов в E и G разный. Возможен перенос способа резко менять голоса. Перенос конкретного сюжета из эталона не установлен. У B та же последовательность образцов без церемонии. Совпадение могло возникнуть и случайно, частота таких сцен неизвестна.

## 6. Рамка и грани

**Факты** в левом столбце относятся к [обоим режимам](../../server/src/modules/ai/scratch/frame.ts#L14), кроме строки о способе работы со склейкой. Справа — возможные чтения и конфликты, **гипотезы**.

| Инструкция и назначение | Буквальное чтение, дублирование и риск |
|---|---|
| Русский трек для исполнения, держать тему и грани | Тему можно принять за перечень сцен. В A–D объекты перечислены конкретно, BPM 90–110 есть только там. В E–G вместе с описанием исчезли жанр и BPM. G должен «держать» отсутствующую тему. |
| Характер из вкуса и граней, разрешена ситуация, не выдумывать биографию автора | Вымышленный эпизод от лица героя удобно развернуть в сюжет. №7 снова задаёт персонажа, в остальных запросах явного вкуса нет. Первое лицо не обязательно. |
| Ориентироваться на голос, мелодию, цепочки, паузы **или** повтор | Перекрывает флоу и напев. Один рефрен может формально выполнить ориентир, даже если остальные строки читаются как проза. Нет заданного музыкального рисунка. |
| Живая речь, обрывы, разговорная грамматика | Естественность легко показать прямой речью. Следующий абзац дополнительно выделяет реплику. Грань SPOKEN не выбрана. Разговорная интонация совместима с ритмом, но не гарантирует его. |
| Смысл и звучание, избегать случайного слова ради рифмы | Защищает смысл. Отказ от неудобного созвучия тоже удовлетворяет условию. Обязательной связи между соседними строками по звуку нет. |
| Дать мысли, сцене или ощущению развиться, можно перескочить по ассоциации | Развитие сформулировано как действие, скачок как возможность. Вкупе с двумя длинными куплетами это допускает последовательный рассказ. Многосценность не предписана. |
| Простой реплики или детали может хватить, ценность простой строки | Подтекст через действие, как фото завтрака C. При продолжении сцены возможна лишняя расшифровка, как [пояснение про Витю](diagnostika-generacii-2026-12.md#L196). В «Якорях» деталь, раскрывающая сцену, упомянута снова. |
| Панч, дерзость, пошлость, абсурд по уместности | Совпадает с темой A–D, отчасти с №7 и PUNCH. Условное разрешение легко прочитать как пожелание. Нормы шуток нет. |
| Хук запоминается интонацией, повтором, образом, поворотом | Условие не срабатывает при нулевом хуке. Повтор разрешён и в общем блоке, в C/D задан дополнительно. |
| ANCHORS ищет локальную находку, переносит эффект, при необходимости обобщает. SHELF слушает весь материал | В первом режиме раскрытие сцены равноценно ритму и фонетике. Во втором нет отбора отдельных строк. В остальном рамки совпадают. A–G не проверяли SHELF 4.0.0. |
| Оригинальность, оставить мысль и ситуацию источнику, исключить перевод и кальку | Сдерживает заимствование. Перенос общих речевых ходов проще проверить, чем сложную звуковую цепь на новых словах. Отказ от содержания не запрещает воспроизвести его форму. |
| Соблюсти форму и вывести только текст с метками | Легко проверить число строк, трудно судить о ритме. По ответу нельзя восстановить, какую находку модель выбрала якорем. |

[Расшифровка граней](../../server/src/modules/ai/scratch/request.ts#L75) и [их фактический порядок](artifacts/dark-trap-test1/experiment-e.request.txt#L22) одинаковы во всех вариантах.

- **IRONY** — «ирония, самоирония, неожиданные реакции». **PUNCH** — «смысловые акценты, неожиданные повороты, точные формулировки». Связка «реплика → неожиданный ответ» выполняет оба пожелания сразу. Каламбур не обязателен. Ту же функцию выполняет молчаливый жест с орешками в E.
- **BRAVADO** — «бравада, уверенность, демонстративность». **COLD** — «холод, отстранённость, эмоциональная сдержанность». **QUIET** — «тихая, сдержанная подача», **EVEN** — «ровная энергия». Дважды задана сдержанность. Возможны сухая ирония или тихое самодовольство на публике. Обязательного превосходства, профессии или сухой прозы нет.
- **FLOW** — «речевой ритм, внутренние созвучия, движение фразы». **TUNE** — «мелодические фразы, протяжные гласные, фонетика, воздух». Обе инструкции содержат слышимые ориентиры. Панч сам по себе не конкретнее. Отличие в том, что сцену, вопрос и поворот легко объединить в один эпизод. Для флоу и напева не определено, где и как долго вести фразу каждым способом. Явно разрешено чередование. В [C](diagnostika-generacii-2026-12.md#L191) есть «мята / замятая / медленно, мелко», в D — протяжное «этаж-а-а», в начале G — «код / зовёт». Музыкальность не исчезла. Эффект трёх подач по отдельности и реальное исполнение по этим данным неизвестны.

**История.** В Git `dbd2eba` (Explore 1.0.0) разделял мир темы и форму эталонов. Уже тогда [отмечали рассказ по порядку](from-scratch.md#L132). `4d36293` и `b881c81` (2.0.0 и 2.1.0) перешли к пересборке чужих строк и усилили запрет перевода. [Появлялись буквальные иллюстрации темы](from-scratch.md#L270). `6ab126a` разделил полку и якоря. У `9dc64ac` (3.1.0 / anchors-1.1.0, `frame.ts` строки 46, 67–68, 76–77, 94, 107) были нормы ударов и рифмы, ограничения на репортаж и случайных людей, 12–16 строк куплета. [Формула вопроса и ответа](from-scratch-anchors.md#L30) и [анекдоты с соседями](from-scratch.md#L321) встречались и до декабря. В `5d2bdcb` одновременно смягчили рамку, вынесли грани в user и стали задавать длину по форме. Гипотеза об усилении рассказа после снятия ограничений правдоподобна. Сравнения при неизменных user и длине нет. Утверждение, что рассказ появился только после этого, расходится с историей.

## 7. Что осталось от эталонов

**Факт.** Четыре полных текста в локальной выгрузке `artist-techniques.md` совпадают с БД посимвольно. Ниже указаны номера строк внутри поля `ReferenceText.text` с единицы, включая пустые. В скобках — строки выгрузки. Порядок соответствует сообщениям.

| Позиция | [O в A–E, G](artifacts/dark-trap-test1/experiment-g.request.txt#L29) | [М в F](artifacts/dark-trap-test1/experiment-f.request.txt#L31) |
|---|---|---|
| I.1 | №90 «Город под подошвой» 46–49 [9409](../../artist-techniques.md#L9409) | №248 «ayaz» 29–33 [19398](../../artist-techniques.md#L19398) |
| I.2 | №89 «Где нас нет» 68–71 [9323](../../artist-techniques.md#L9323) | №166 «без названия» 33–37 [19586](../../artist-techniques.md#L19586) |
| II.1 | №90 66–69 [9429](../../artist-techniques.md#L9429) | №248 8–13 или 43–48 [19377](../../artist-techniques.md#L19377) и [19412](../../artist-techniques.md#L19412) совпадают, индекс повтора не сохранён |
| II.2 | №89 39–42 [9294](../../artist-techniques.md#L9294) | №166 29–32 [19582](../../artist-techniques.md#L19582) |

- **Подбор.** [Явные тексты](../../server/src/modules/ai/artists/load.ts#L34) сужают полку своего артиста. [Сначала](../../server/src/modules/ai/scratch/pick.ts#L211) идёт по одному случайному доступному куску выбранных текстов в порядке пула, приоритет у материала без связи. Затем [оценка целого текста](../../server/src/modules/ai/artists/pick.ts#L139) даёт 2 за роль, по 2 за совпавшее настроение, 1 за энергию, по 1 за подачу. Равные баллы и куски перемешиваются. Для куплета №90/89 получили 6/5, №248/166 — 4/4. Тема участвует через проверку слов о связи. Оценки плотности рифм и законченности образа нет.
- **Скрытый предел объёма.** [Один текст нельзя повторить в той же части](../../server/src/modules/ai/scratch/pick.ts#L237). При фильтре максимум три куска на текст за трек, без него один на текст и два на артиста. Здесь с двумя выбранными песнями и двумя куплетами возможны лишь **4 из 12 мест**. №248 с единственной ролью HOOK попал под метку «Куплет», роль не служит запретом. У O передано 16 строк из 156 непустых, у М 20 из 80. Повтор O в шести запросах — результат replay. До выбора для №90/89/248/166 было 18/21/9/9 кусков, из них 18/20/9/9 без связи. По двум исходным выборкам частоту повторного выбора оценить нельзя.
- **Нарезка.** [Фильтр](../../server/src/modules/ai/scratch/pick.ts#L57) убирает метки, отдельные строки в скобках и чистые междометия из словаря. Внутри содержательной строки скобки остаются. [Абзацы](../../server/src/modules/ai/scratch/pick.ts#L89) делятся по четыре, хвост в одну-две строки присоединяется, короткий отдельный абзац пропадает. В №89 выпала финальная [одиночная строка](../../artist-techniques.md#L9356). Полностью совпадающие нормализованные куски не ставятся повторно. В М сохранились повторы внутри строки и четыре строки с ответами в скобках. В самом F скобочных адлибов нет.
- **Границы.** [Сериализация](../../server/src/modules/ai/scratch/request.ts#L32) сохраняет внутренние переносы и разделяет куски пустой строкой, убирая исходные роли, авторство, название, расстояние и границы песен. Имя «Ayaz» присутствует как слово песни. Название «Город под подошвой» в messages не передано, что существенно при оценке «под подошвой» в A/B. В М финал №166 предшествует своему контексту. В O эпизоды №89 также переставлены. Два разных голоса под одной меткой можно принять за один куплет.
- **Наблюдение.** O даёт сильный локальный пример — цепь «Старк / стандарт / стран / автострад», внутренние созвучия, повтор «снова», контраст Асгарда с транспортом, чужую речь и смену регистра. Но за первым куском в оригинале идёт [рефрен с Гулливером](../../artist-techniques.md#L9414), за отказом в работе — [возврат припева](../../artist-techniques.md#L9299). Этих связей модель не видит. Разрыва конкретной многосложной рифмы на границе выбранных четверостиший O не установлено. В четырёх кусках достаточно примеров техники внутри строки, мало материала для отсылки с отложенным раскрытием. Нельзя заключить, что содержание эталонов доминирует. В O нет ни одной строки с отдельным «я», в E их 24. Влияние артиста отдельно от темы для F не измерено.

## 8. Вероятные причины по приоритету

| Ранг и уровень | Вывод и уверенность |
|---|---|
| 1. Контекст темы | **Наблюдение.** Деньги и кровь собраны в A–D. Смена темы в B/E/G сопровождается сменой мира. Прямой список делает его воспроизведение вероятным, но не объясняет постоянство формы рассказа. |
| 2. Рамка и грани | **Гипотеза.** Герой, развитие сцены, реплика, неожиданная реакция и поворот поддерживают один удобный способ рассказать историю. Сильнее всего объясняет повтор структуры при смене предметов. |
| 3. Отбор и нарезка | **Факт** потери порядка и контекста. **Гипотеза** ослабления длинных фонетических и смысловых связей. Локальные примеры звука сохранены. |
| 4. Форма | **Факт** фиксированных 48 строк. **Гипотеза** растягивания одной ситуации на второй куплет. Короткого контроля нет. |
| 5. Портрет и дополнительные приёмы | **Наблюдение.** Могут усиливать отдельные контрасты, возвраты и созвучия. Их отсутствие совместимо с теми же проблемами. Предпочтение C для редакции — [оценка автора](diagnostika-generacii-2026-12.md#L24). |
| 6. Модель и API | **Неизвестно.** Возможна склонность модели к конкретному сценарию. Нет базы для вывода о детерминизме, слабости модели вообще или причинах выбора именно гардероба. |

**Методология.** Одна реализация на условие, одна модель, одна рамка и одна комбинация граней. F меняет две переменные. Визуальная аккуратность D, качество шуток, чрезмерность пояснений и слышимость напева требуют отдельной оценки. Выявленные пробелы в учёте ограничивают доказательность, сами по себе не порождают сюжет.

## 9. Минимальная следующая диагностика

Предлагаемые сравнения не запускались. В каждом сохранять остальное тело, включая модель, порядок сообщений и лимит. До раскрытия условий отмечать отдельно церемонию с гардеробом, непрерывную сцену, обмен репликами с остротой и цепочку созвучий на нескольких строках.

1. **Повторяемость.** По одному точному повтору E и G. Если оба уходят в другие ситуации, отложить объяснение именно церемонии. Если мотив устойчив, в G переставить только целые куски O внутри куплетов. При сохранении мотива сравнить с G на М. Так можно отдельно проверить порядок и затем чувствительность к материалу.
2. **Ирония и панч.** На G с неизменной склейкой сравнить три удаления из явных граней — только IRONY, только PUNCH, оба. Исходный G завершает схему 2 × 2. Оценивать, уходит ли конструкция «реплика → острота» при сохранении сюжета. Повторные упоминания в system остаются.
3. **Если рассказ сохраняется**, сравнить G с вариантом без предложения о развитии сцены, затем отдельно с двумя куплетами по 12 строк. Оценивать долю строк одной сцены и наличие нового поворота во втором куплете. Менять только экспериментальные копии сообщений. Единичные прогоны дают направление, подтверждать стоит лишь повторяемую разницу.

## 10. Последовательность работы

Сначала независимо разметить уже сохранённые B/E/G и F по этим признакам. Затем проверить устойчивость совпадения E/G и остановить эту ветку, если оно не повторяется. Для общего однообразия приоритет у сравнения граней на фиксированных примерах. После него решать, нужна ли изоляция рамки и длины. При последующей проверке музыкальности сравнивать подачи по одной на одинаковых кусках и читать вслух. Оснований возвращать весь ноябрьский набор запретов, менять параметры API или одновременно редактировать несколько блоков сейчас нет.

Локальные выгрузки `server/.ai-probe/` исключены из Git, `artist-techniques.md` и декабрьская диагностика на момент аудита не отслеживались. Ссылки на них относятся к текущей рабочей копии. Полные исходные запросы и песни здесь не дублируются.


## Полный исходный документ диагностики декабря

Включён для контекста и сохранения наблюдений и текстов, на которые ссылается аудит.

# Диагностика генерации «С нуля» — декабрь 2026

Цель исследования: понять, почему генератор сводит разные тексты к бытовым сценам из жизни музыканта, похожим образам и сконструированным шуткам, и что меняется при добавлении приёмов.

## Условия и границы

- Модель `openai/gpt-6.1-terra` через Polza; один ответ на конфигурацию. Оценивать устойчивость и причинность по одному ответу нельзя.
- В A–G общая системная рамка `anchors-2.0.0`: модель ищет находки в склейке, переносит их эффект и получает инструкцию не копировать содержание. Склейка присутствует во всех вариантах.
- Грани сохранены: ирония, бравада, холод; панч, флоу, напев; тихо, ровно. Общая рамка и грани уже включают отдельные ориентиры на созвучия, повторы, сцену и неожиданные реакции — даже в вариантах без добавленных карточек.
- Форма: два куплета по 24 строки. Значение «6 абзацев» применяется к каждому куплету отдельно, а в запрос передаётся как число строк. Это влияет на длину; модель не всегда визуально разделяет строфы.
- Текстовые эталоны не являются авторским промптом и не равны карточкам приёмов. Под «без карточек» ниже имеется в виду отсутствие шести дополнительно переданных инструкций, а не отсутствие склейки.
- Сохранённые ответы ниже — полный текст модели, без приложенной к файлам исходной склейки. Снимки запросов и отчёты прогона лежат в `docs/research/artifacts/dark-trap-test1/` с именами `experiment-a` … `experiment-g`; копия для сохранения вместе с исследованием.

## История и предыдущие наблюдения

Ранее исследование генератора и рамок, включая ограничения переноса эталонов, собрано в [from-scratch.md](from-scratch.md). Там отмечались буквальное иллюстрирование темы, повторение одной мысли, риск переноса чужих строк и потеря выразительности после запретов. В ноябрьских прогонах короткая конкретная тема давала более живые сцены, чем психологическое описание; это наблюдение относится к тем прогонам, а не универсальный закон. Там же зафиксировано, что примеры из инструкций могут попадать в тексты как материал.

В декабрьском тесте тема описывала мелодичный dark trap: жизнь на износ, потерю чувствительности, движение наверх, ночную жизнь, деньги, вещества, быт, иронию и браваду. Ранние прямые запросы без базы были неэквивалентны генератору: они не содержали его рамку, авторский промпт и склейку. Последующие запросы через генератор использовали эталоны; один запрос истёк по времени и не является полученным результатом.

## A–D: авторский промпт и приёмы

Одинаковая тема, модель, рамка, грани и склейка Oxxxymiron из «Города под подошвой» и «Где нас нет». В C и D дополнительно переданы шесть инструкций: цепочка созвучий, культурная отсылка с двойным смыслом, возвращение образа в новом значении, повтор короткой фразы, ассоциативное соединение ощущений и отстранённость при сильном переживании.

| Вариант | Авторский промпт | Шесть инструкций | Оценка автора |
| --- | --- | --- | --- |
| A | Да | Нет | Жизнь музыканта с периодическими шутками; «бас ... микрозайм» похож на карикатуру на wordplay. «В нём я никто — зато очень красиво упакован» содержит конфликт, но предсказуем. |
| B | Нет | Нет | Остались лифт, кровь, помада, вещества, холодильник, деньги, звонки и бытовые диалоги. Авторский промпт не является необходимым условием этой фактуры. |
| C | Нет | Да | Наиболее интересен автору как материал для редактирования: созвучия «мята / замятая / медленно, мелко», скрытый контекст в фото чужого завтрака и состояние, показанное через реакцию на смерть Вити. Последний эпизод тяжеловесен музыкально. |
| D | Да | Да | Строфы визуально удобнее, но текст цепляется за кефир на кутюре и лифт; острота про яркость воспринимается как специально сконструированная шутка. |

Интерпретация: тема сама перечисляла ночную жизнь, деньги, вещества, быт, саморазрушение и движение наверх. Грани и общая рамка добавляли иронию, панч, неожиданную реакцию, реплики и сцены. Авторский промпт в A и D дополнительно называл студию, рэп-культуру, бренды, долги и столкновение дорогого с бытовым. Эти факторы могли подкреплять друг друга; конкретную причину отдельной строки эксперимент не устанавливает. Инструкции на возвращение образа и фразы могли усилить повторы в D, но не требовали сделать один образ центром текста.

## E–G: более открытая тема и отсутствие темы

| Вариант | Тема | Склейка | Авторский промпт / дополнительные карточки |
| --- | --- | --- | --- |
| E | «Чувство превосходства» | Oxxxymiron: «Город под подошвой», «Где нас нет» | Нет / нет |
| F | «Мне хорошо рядом с ней» | масло черного тмина: «ayaz», «без названия» | Нет / нет |
| G | Отсутствует | В точности та же склейка, что в E | Нет / нет |

Для E и G программно проверено: одинаковы тело запроса после удаления строки темы, системная рамка, модель и склейка; для F совпадают рамка, модель, грани и форма, но меняются тема и склейка. Приложение обычно не принимает пустую тему; G выполнен повтором снимка запроса без строки темы, в обход проверки формы, а не через обычный пользовательский сценарий.

Наблюдения, требующие авторской оценки:

- **E:** вместо клубной жизни музыканта — церемония, награда, гардероб и потерянный жетон. Превосходство разыгрывается как социальная сцена, местами с прямыми ироническими репликами. Лифт и движение наверх сохраняются.
- **F:** вместо ночного клуба — сломанный ключ, ожидание мастера, кухня и отношения. Нежность появляется через бытовые действия, но текст превращается в последовательный рассказ; иронические реплики вроде «Сметана в безопасности» могут восприниматься как сконструированные шутки. Он напрямую повторяет формулировку темы. Изменились и тема, и эталоны, так что разделить их влияние нельзя.
- **G:** без темы модель выбрала церемонию с наградой и гардеробом, как и в E. Также есть бейдж, пиджак, лифт, реплики и ирония. Сходство заслуживает внимания, но на двух ответах нельзя установить, вызвано ли оно общей склейкой, рамкой, гранями, моделью или случайностью. В самой общей рамке даже при отсутствии темы остаются слова о теме, герое и вкусе автора.

Открытая тема меняет содержимое как минимум в этих примерах: E и F вышли за рамки привычного клуба и образа музыканта. Бытовая сценичность и диалоги при этом сохранились. Отсутствие авторского промпта и карточек не исключает ни сцену, ни шутку; вывод о том, что является главным источником, пока не установлен.

## Ограничения и дальнейшая работа

- По одному ответу на каждую конфигурацию; оценка музыкальности и художественной ценности остаётся за автором.
- Сравнение F с E/G меняет сразу и тему, и эталоны. A–D меняли наличие авторского промпта и дополнительных инструкций, но сама тема, грани, рамка и склейка оставались общими.
- Скрипт проверяет близость к строкам склейки; отметка «БЛИЗКО —» не доказывает оригинальность всего текста или отсутствие смыслового заимствования.
- Форма из 48 строк может усиливать растягивание и повторение; результат нельзя автоматически переносить на короткий куплет.
- По запросу автора дальнейшие диагностические генерации остановлены. Изменения кода и рамки в рамках этих прогонов не вносились.

## Полные ответы

### A — авторский промпт, без дополнительных приёмов

```text
[Куплет]
На мне дорогой пуховик, под ним — квитанция за свет
Такси под панелью урчит, будто хочет взлететь
В кармане наличка и ключ от чужой уже двери
Вскрываю им скотч на посылках — полезный сувенир
Охрана кивнула, я внутрь — там стёкла дрожат от баса
На куртке чужая помада, на карте почти по нулям
Она говорит: «Ты пропал». Я поправил ей ворот
Её ладони на шее: «Спокойный какой ты сегодня»
Я даже не вздрогнул — и это совсем не заслуга
Вчера сигарета прожгла мне рукав, не заметил
В уборной таблетка, запил прямо из-под крана
Показываю языком зеркалу — синий, как пламя
За стенкой орут моё имя, вода утекает в слив
Хозяин квартиры звонит, пока зал подпевает
Я сбросил и вышел; он, видимо, любит живое
Она танцует вплотную, как будто сейчас будет драка
Целует за ухом и просит не путать с любовью
Я: «Даже не думал». И бережно прячу ей волосы
Чтоб молния платья не дёрнула прядь на затылке
Потом она вызвала тачку. Сама, без обид
Выше, ещё этаж — а-а
Лифт у подъезда опять объявил выходной
Я бы заметил усталость, но где-то забыл её в клубе
Деньги в кармане хрустят, будто лёд под подошвой

[Куплет]
Лестница пахнет котлетой, хлоркой и чьим-то Dior
На третьем так тихо, что слышно, как щёлкает челюсть
Куртка цепляется сзади за гвоздь, оставляя там пух
Пусть полежит на перилах — я здесь не последний иду
На пятом колено стучит, но не шлёт уведомлений
Я посмотрел: там кровь. Приложил к ней салфетку
Сверху прижал её чеком — вот это полезный расход
Пошёл. На площадке соседка целует кота у окна
На девятом студия. Дверь открывает продюсер в носках
И говорит: «Ты опять?» — будто я был у врача
Я говорю: «Ставь петлю». Он ставит чайник и бит
В кружке окурок. Отлично, сегодня я буду не пить
Шипит аппаратура, за стенкой орёт чей-то пёс
Бас так низко, что хочется выдать ему микрозайм
На мне этот люкс, но бирка щекочет загривок
В нём я никто — зато очень красиво упакован
Ей набираю: «Доехала?» Стираю. Отправил: «Ты как?»
Она отвечает: «Нормально» и шлёт мне кота вместо сердца
Я шлю ей свой трек; она пишет: «Там чайник свистит»
Оставлю, как есть. Этот свист остаётся в припеве
Выше, ещё этаж — а-а
Пальцы не чувствуют жара, зато находят «запись»
Завтра разберусь с рукой, с арендой и с этим телом
Пока на районе светлеет, я делаю громче
```

### B — без авторского промпта и дополнительных приёмов

```text
[Куплет]
Лифт жуёт этажи, будто мелочь в автомате
На манжете помада, в кармане смятый нал
Ты уснула на мне — я не чувствую локтя
Вчера мы подняли бокалы, сегодня — гонорар
Мы уходим без сцен, я почти не шатаюсь
Только кровь на кнопке — видать, зацепил бокал
Ты спросила: «Не больно?» — «Честно, я догоняю»
Отражение в стали кивает чуть позже нас
Выше, тише — не разбудим людей за стенкой
Выше, тише — пусть думают, я нормальный
Под подошвой конфетти, в телефоне — деньги
В холодильнике соус и лампочка. Гениально
Мы делили рассвет на двоих у раковины
Ты стирала ладонью с моей щеки чужой глиттер
На столе белый след и счета под стаканами
Я их завтра оплачу. Завтра — вместительное слово
Ты смеёшься: «Любовник, ты даже не снял ботинки»
Я отвечу: «Вдруг придётся бежать от большой любви»
Ты: «Смешной. Иди сюда» — и съезжает молния
Из окна тянет холодом, не закрывай — пусть живёт
К утру я смываю с руки запёкшуюся кровь
Ты находишь в постели чей-то клубный браслет
Я шепчу: «Я в порядке» — ты ищешь в ящике пластырь
И приклеиваешь криво. Я не прошу поправить

[Куплет]
В восемь курьер принёс мне воду и сигареты
И пакет со льдом — не для виски, а для лица
Я открыл ему в шубе. Он выдал: «Хорошего дня вам»
Я ответил: «И вам». И закрылся на два замка
В ванной кафель холодный, на нём отпечатки подошв
Ты в моей футболке стоишь и щуришься в зеркало
Говоришь: «Ты опять себя к чёрту доведёшь»
Я: «Пусть ждёт. У меня тут созвон через десять»
На созвоне я бодр, только камера выключена
Говорю про рост и киваю пустому экрану
Я не помню, кому и за что обещал выходные
Но звонят почему-то к утру — и я снова на связи
Мать прислала «Живой?» — я отправил ей красное сердце
И поставил без звука: сегодня я занят собой
На подкладке пиджака белеет забытая пыль
Я стряхнул её вниз и пошёл на деловой обед
Мне сказали: «Ты вырос». Я встал — потолок невысок
Съел две ложки супа и снова в машину
К вечеру — крыша, там музыка, лёд и дымок
Ты звонишь: «Не забудь хоть поесть» — я жую оливку
Выше, тише — под нами мигалки ползут по кольцу
Выше, тише — кто-то рядом разлил мартини
Под пластырем мокнет, видать, заживает не быстро
Я поправлю манжет. Ещё выше, тише
```

### C — дополнительные приёмы, без авторского промпта

```text
[Куплет]
На кухне гудит холодильник, как зал перед выходом
Наличные сохнут под счётом за воду на тумбе
Из крана идёт только холод. Ну, с этим привыкнем
Она моей майкой прикрыла коленки на стуле
На шее засос, будто кто-то поставил ей подпись
Смеётся: «Ты даже целуешься так, будто должен»
Я тоже смеюсь, но на такт опоздал — и ладно
На языке химический снег. А-а...
Пахнет мандарином, из подъезда тянет хлоркой
Она говорит: «Ты останешься?» — «Мне бы подняться»
Она: «Хоть на стул встань» — и тушит окурок в чашке
Мы вышли в подъезд: сквозняк шевелит объявления
Выше, потише... нас лифт подбирает у двери
В зеркале каждый мой шрам подорожал за неделю
Мята на фильтре, замятая пачка в кармане
Медленно, мелко мигает вывеска бара
У входа охрана считает нас взглядом — знакомы
Бас мне трясёт пиджак, не добираясь до кожи
Тут знают мой счёт. Моё имя — не так обязательно
Мне ночью сказали, что Витя погиб. Я переспросил
Потом заказал ему воду. Бармен посмотрел
Я вспомнил, что Вите не надо, и выпил за двоих
На выходе холод прижал мне ладонь к ребру
Выше, потише... а-а, эта ночь без перил

[Куплет]
Под утро гостиница: мыло, два полотенца
На белом халате остался бордовый квадрат
Она: «Бал отгремел, Золушка. Мой за собою стакан»
В карете на парковке водитель досыпает до полудня
Звонок от мамы. Я скинул ей денег, она: «Ты поел?»
Я выслал ей фото чужого завтрака. «Да»
На фото клубника. Во рту почему-то металл
Выше, потише... о-о...
В кармане пакетик, мелочь и ключ от чужой квартиры
Забыл, чья квартира, но ключ почему-то храню
Внизу снова стройка, и кран поворачивает шею
А мне бы поспать на минуту, на чистой подушке
Разбил о дверцу ладонь. Кровь подсохла на коже
В аптеке спросили: «Вам больно?» — «А должно?»
Провизор молчит, подбирает мне сдачу помельче
Я долго считаю монеты, хотя их немного
На карте прибавилось. Воду горячую дали
Теперь и она обжигает не сразу, а после
Я убрал со стола квитанцию — деньги сухие
И в кране шумит, будто кто-то смеётся на кухне
Она присылает мне фото моей же футболки
И пишет: «Заедешь? Или опять наверху?»
Я долго печатаю точку, стираю, печатаю
Выше, потише... и лифт закрывает лицо
```

### D — авторский промпт и дополнительные приёмы

```text
[Куплет]
На чёрном кутюре — кефир из «Пятёрки»
Лифт снова сдох. Жму на кнопку из вежливости
Пешком наверх, и подошвы по плитке
Я не спешу, просто нечего взвешивать

Ты куришь в окно, укрываясь пальто
Целуешь мне шею: «Ты тёплый?» — «Пока что»
Я ставлю пакет, там вода и батон
И мятую пачку кладу на аванс

Ещё этаж-а-а... ещё этаж
Бас у соседей качает карниз
Я отстирывал кровь со своей простыни
Саму царапину так и не заметил

На кухне таблетка и чай с бергамотом
Чайник орёт, будто требует долю
Мне нравится ночь: она многим довольна
И редко задаст неприятный вопрос

Ты медленно лижешь мне палец. Без звука
Мигает мобила у края стола
Не надо про завтра — мы снимем его
По часовой, как квартиру в Москве

Ещё этаж-а-а... и тихий подъём
Деньги закину на старый кредит
Зеркало в лифте? Сегодня пешком
В клуб — пусть кефир на кутюре засохнет

[Куплет]
На входе не спрашивают паспорт — лицо
Уже запомнили камеры клуба
Бас в подреберье, на зубах леденеет
Вода из стакана. Я выгляжу бодро

Кинули гонорар — красивое слово
Банк тут же обнял меня за долги
Быстро: свёл, отослал, получил уведомленье
Сверил нули — и опять на нули

Мне кто-то на ухо: «Малыш, ты опасный»
Я просто не чувствую, где перебор
Она говорит: «Раздевай меня взглядом»
Я яркость убавил — поберёг глаза

Ты пишешь «люблю». Я ставлю сердечко
И авиарежим. Удобный язык
Кнопка с сердечком, как кнопка у лифта:
Горит, а внутри ничего не едет

Под утро такси, батарейка садится
В окне мои скулы отдельно плывут
Я выше, чем был, но подъезд тот же самый
И снова к нему привезли меня тут

Ещё этаж-а-а... ключ мимо скважины
Рука не моя, но манжета сидит
Ты спишь на диване, кефир на кутюре
Засох. Я целую тебя и молчу
```

### E — чувство превосходства

```text
[Куплет]
В лифте два зеркала спорят, кто сделал меня.
Я между ними стою, не принимая ничью сторону.
На бейдже — имя, под именем — громкая должность.
Булавка держит их вместе. Спасибо, булавка.
На этаже мне кивают: «Какой у вас взгляд».
Я просто не выспался. Впрочем, не буду мешать им.
За столиком спорят, кто первым придумал успех.
Я молча придвинул к себе вазочку с орешками.
Мне говорят: «Вы надменны». Ну что вы, совсем.
Я просто до ваших восторгов добрался с задержкой.
Лёд в моём стакане стучит о стекло.
Я разрешаю ему проявлять эмоции.
Ведущий тянет фамилию, будто струну.
Я встал на полслога поздней — пусть привыкнут к паузам.
Мне вручили предмет, изображающий высоту.
Он был так тяжёл, что я попросил его подержать.
Сказали: «Ну, речь». Я оглядел этот зал:
«Вы отлично умеете ждать. И меня научили».
Кто-то засмеялся. Кто-то записал.
Я попросил прислать мне, что там получилось.
И снова тише, тише — я слышу бокалы.
И ткань на плечах у соседа едва шелестит.
Я уступаю микрофон, отхожу от трибуны.
Свою карточку с места кладу во внутренний карман.

[Куплет]
У гардероба она говорит: «Вы смешны».
Не «безупречны», не «точны» — именно «смешны».
Я говорю: «Благодарю». Поправляю манжеты,
чтоб ненароком не взяться исправить её.
Она получает пальто и уходит, смеясь.
Я называю фамилию вместо номера.
Гардеробщица смотрит: «И что?» Я: «Сейчас...»
В кармане чек, жвачка, чужая рекламная карточка.
Я выше всего, но жетон оказался важней.
Он маленький, синий, и я потерял его где-то.
«Пальто чёрное, длинное». — «Их здесь полсотни».
«Значит, сегодня я в чём-то такой же, как все».
Она без улыбки: «Постойте, я гляну в подсобке».
Вот это выдержка. Я бы уже засмеялся.
Пока её нет, я листаю свой выход на сцену.
Одиннадцать просмотров. Один, между прочим, мой.
На стоп-кадре я будто спокоен и мудр.
На самом деле считаю ступеньки до выхода.
Она возвращается с курткой. «Не то?» — «Не моё».
«А это?» — «Да. Спасибо». Мне даже не холодно.
На улице тише. Я выше, я выше — ну да.
Подошвы скользят, и я хватаюсь за поручень.
Поправлю лацкан — булавка впивается в палец.
Ну что ты, родная. Я понял. Держись за пиджак.
```

### F — мне хорошо рядом с ней

```text
[Куплет]
Я с видом босса дёрнул дверь на третьем этаже.
И ключ хрустнул. Суровый малый, да.
Она стоит с пакетами: «Ну что, уже?»
«Всё под контролем». Только я не знаю, как.
Звоню замочнику. Он говорит: «Я скоро».
У слова «скоро» гибкий позвоночник.
Сидим на лестнице, делим ещё тёплую булку.
Сметану ставлю на ботинок. Надо же.
Она смеётся: «Это ж надо быть таким».
Каким? Надёжным? Сметана в безопасности.
Сосед проходит, я киваю: «Добрый вечер».
Как будто я тут с ревизией сижу.
Она ладонью прикрывает улыбку.
Не выдаёт меня. Ценю.
Я, между прочим, человек закрытый.
Вон даже в дом попасть не смог.
Она плечом ко мне чуть-чуть придвинулась.
И я в ответ. Ну, просто холодно же, вот.
И тихо, тихо на площадке.
У батареи лёгкий стук.
Я тут спасаю мир от беспорядка,
Она кладёт ладонь в мою. И вдруг —
Мне с ней хорошо. Не надо громко.
И мастер пусть доедет не спеша.

[Куплет]
Замок сменили. Два ключа на связке.
Я заплатил и проводил его.
Она уже на кухне моет яблоко.
А я стою с ключами, как с наградой.
Она спросила: «Ты чего такой притих?»
Я по инерции сказал: «Нормально».
Она кивнула и не лезла дальше.
За это ей отдельное спасибо.
Пропущенный от мамы светится в углу.
Я с самого утра хотел ей набрать.
Устал. А маме слышно даже по «привет»,
И я весь день тренировался бодро врать.
Она мне яблоко подала без указаний,
Потом искала ложку в ящике не там.
Я написал: «Ма, я устал. Наберу завтра».
Приходит: «Спи. И не забудь поесть».
Смотрю на яблоко. Уже ем. Совпаденье.
Она опять смеётся, не спросив, о чём.
Мы ставим две тарелки на сушилку.
Вода стекает в раковину каплями.
На улице метель. Пусть заметает след.
Сегодня я никуда не опаздываю.
Мне с ней хорошо. Не надо громко.
И тишина не требует отчёта.
```

### G — без темы

```text
[Куплет]
На входе считывают мой пригласительный код,
аппарат узнаёт меня раньше, чем тот, кто зовёт.
В гардеробе дают номерок на резинке —
вот и вся моя власть: пальто не перепутают.
Под потолком голубое, дежурное небо,
у бокалов на ножках дрожат имена.
Тут при встрече сперва изучают твой бейджик,
будто лица отменены с января.
Я пришёл за стеклянной наградой отдела,
сам собрал те таблицы, что выдали залу.
На одном листе — рост, на другом — недостача;
угадайте, какой из листов показали.
«Говори от души, только тезисы наши,
мы тебе написали, не надо труда».
Я прочёл: «Мы семья». Уточнил: «А на праздник
вы семейный бюджет принесли сюда?»
Кто-то кашлянул. Ладно, умею я шутки,
просто редко: их надо ловить на лету.
Я поправил пиджак; из кармана наружу
торчит ручка, которой подписывал счёт.
Свет погас. На экране моё выраженье,
словно я запретил себе отпуск на год.
«Наш герой!» — объявили. Я встал без смущенья:
если уж вы позвали, придётся терпеть.

[Куплет]
Мне в ладонь положили тяжёлое что-то,
я держу за ребро — не оставлю следов.
Микрофон чуть скрипнул. Я вспомнил про тезис,
посмотрел на бумажку, сказал: «Ну, готов.
Тут ещё три фамилии мелко внизу.
Это люди, не сноски. Включите им свет».
Свет включили во всём зале. Судя по лицам,
такого пункта в программе там нет.
У стены рассмеялась девчонка из сводки,
та, что знает, где в цифрах болит пустота.
Я назвал их по имени. Без позолоты.
Зал похлопал. Директор поправил манжет.
Он потом меня взял под локоть: «Зачем ты?»
«Вы же сами сказали — от сердца. Сказал».
Он хотел возразить, но увидел фотографа
и улыбку достал, как пропуск в зал.
На выходе девчонка сказала: «Спасибо.
Но ты мог нас предупредить». — «Мог. Виноват».
Мы помолчали, покуда спускался лифт;
я пытался в карман запихнуть свой приз.
«Ну и что ты с ним будешь?» — «Прижму им бумаги.
У меня на столе постоянно сквозит».
В гардеробе вернули пальто по номерку.
Хорошо, что хоть кто-то тут помнит, где чьё.
```



