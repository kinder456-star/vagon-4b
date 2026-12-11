// «Вагон 4-Б» — авторский сценарий для vn-vertical-engine
// Создан на основе story-example.js. Портреты и фоны демо используются как временные заглушки;
// позже их можно заменить иллюстрациями по твоему описанию.
window.STORY_TEXT = `

[meta]
title = "Вагон 4-Б"
projectId = vagon-4b
lang = ru
startScene = sc01_arrival
mode = debug
engine.gameSandbox = strict
transition = fade
transitionMs = 180
aboutEnabled = true
aboutTitle = "О новелле"
aboutText = "Вагон 4-Б — история о первокурснике, трёх соседях и поезде-университете."

[bg]
bgDorm file=assets/backgrounds/bg-library-evening.jpg
bgDining file=assets/backgrounds/bg-campus-cafe2-wide.webp scroll
bgLab file=assets/backgrounds/bg-it-lab-wide.jpg
bgVestibule file=assets/backgrounds/bg-uni-yard-night.jpg
bgLocomotive file=assets/backgrounds/bg-campus-hall.jpg
bgTunnel file=assets/backgrounds/bg-library-evening-wide.webp scroll

[char]
brock file=assets/characters/ch-igor-thinking.png name="Брок" color=#D6A36A
brock emotion=calm file=assets/characters/ch-igor-calm.png
brock emotion=thinking file=assets/characters/ch-igor-thinking.png
brock emotion=excited file=assets/characters/ch-igor-excited.png
vit file=assets/characters/ch-anna-explain.png name="Вит" color=#7DB6E8
vit emotion=calm file=assets/characters/ch-anna-calm.png
vit emotion=thinking file=assets/characters/ch-anna-thinking.png
grym file=assets/characters/ch-igor-laugh.png name="Грым" color=#C6A2E0
grym emotion=calm file=assets/characters/ch-igor-laugh.png
grym emotion=thinking file=assets/characters/ch-igor-support.png
rector file=assets/characters/ch-anna-neutral-smallresolution.png name="Машинист-ректор" color=#E3C46D

[var]
loyalty = 0
diplomacy = 0
responsibility = 0
reputation = 0
examPassed = 0
sessionPassed = 0
stopChoice = 0
brockTrust = 0
vitAlly = 0
grymAlly = 0
loopExam = 0
loopExpulsion = 0
loopSession = 0
thirdPath = 0
finalChoice = 0

[scene]

scene sc01_arrival
bg bgDorm
"Поезд-университет грохочет в глубине тоннеля. Ты поднимаешься в вагон 4-Б с чемоданом и бумажкой, на которой указана твоя койка. Дверь купе не закрывается до конца, третья полка подозрительно прогибается, а розетка уже занята чьим-то проводом."
menu
"Представиться официально" -> sc01_official
"Поздороваться по-простому" -> sc01_casual
"Промолчать и осмотреться" -> sc01_silent

scene sc01_official
set loyalty = loyalty + 5
vit: "Фамилия, имя, направление? Хорошо. Люблю людей, которые умеют представляться по форме."
goto sc02_neighbors

scene sc01_casual
set loyalty = loyalty + 10
set diplomacy = diplomacy + 2
brock: "О, живой человек. Уже лучше, чем прошлый сосед."
goto sc02_neighbors

scene sc01_silent
set responsibility = responsibility + 2
"Ты молча осматриваешь купе. Три пары глаз следят за тобой с подозрением, любопытством и голодом."
goto sc02_neighbors

scene sc02_neighbors
bg bgDorm
show brock thinking
brock: "Стой. Прежде чем открывать чемодан, ответь: внутри нет взрывчатки, шпионских жуков или кафедральных маячков?"
show vit thinking
vit: "Согласно распорядку, багаж проверяется после заселения, а не до. И вообще, представь документы."
show grym calm
grym: "А у тебя там еда есть? Если есть — я могу провести проверку на съедобность."
menu
"Защитить чемодан и потребовать объяснений" -> sc02_case
"Отдать Грыму часть припасов" -> sc02_food
"Предложить всем договориться" -> sc02_compromise

scene sc02_case
set loyalty = loyalty + 5
set brockTrust = brockTrust + 1
"Ты придерживаешь чемодан и просишь объяснить, на каком основании его проверяют. Брок уважительно кивает, а Вит записывает инцидент в воображаемый журнал."
goto sc03_socket

scene sc02_food
set loyalty = loyalty + 8
set diplomacy = diplomacy + 2
grym: "Вот это я понимаю — гостеприимство! С этого момента ты мой любимый сосед. Пока не закончится еда."
goto sc03_socket

scene sc02_compromise
set diplomacy = diplomacy + 8
set loyalty = loyalty + 3
vit: "Предлагаю установить порядок проверки багажа и отдельный график выдачи припасов."
goto sc03_socket

scene sc03_socket
"Через десять минут выясняется, что розетка одна, а желающих зарядить приборы четверо. У Брока мигает самодельный датчик, у Вита разряжается планшет с расписанием, а Грым пытается подключить подогреватель супа."
menu
"Уступить розетку соседу" -> sc03_yield
"Отстоять своё право зарядить прибор" -> sc03_claim
"Составить график дежурств" -> sc03_schedule

scene sc03_yield
set diplomacy = diplomacy + 5
set loyalty = loyalty + 3
"Ты уступаешь розетку. Спор на минуту стихает, но твой прибор остаётся разряженным."
goto sc04_knock

scene sc03_claim
set responsibility = responsibility + 2
"Ты спокойно объясняешь, что тоже имеешь право пользоваться розеткой. Вит одобряет аргументы, Грым — только если очередь не затронет время ужина."
goto sc04_knock

scene sc03_schedule
set diplomacy = diplomacy + 10
set vitAlly = vitAlly + 1
vit: "Наконец-то рациональное решение. Я составлю таблицу."
goto sc04_knock

scene sc04_knock
bg bgDorm
"Ночью в дверь стучат три раза. За дверью — старшекурсник-куратор в форменной куртке."
"Куратор: "Взнос за спокойную жизнь. Неофициальный, поэтому квитанций не будет.""
menu
"Заплатить, чтобы избежать конфликта" -> sc04_pay
"Отказаться" -> sc04_refuse
"Позвать соседей на помощь" -> sc04_together

scene sc04_pay
set loyalty = loyalty - 5
set reputation = reputation - 1
"Ты отдаёшь часть денег. Куратор улыбается так, будто эта встреча повторится."
goto sc05_departments

scene sc04_refuse
set responsibility = responsibility + 7
"Ты отказываешься платить. Куратор обещает, что ты ещё вспомнишь этот разговор."
goto sc05_departments

scene sc04_together
set diplomacy = diplomacy + 5
set loyalty = loyalty + 8
show brock excited
brock: "Я так и знал, что ночью кто-нибудь придёт. У меня даже датчик на дверь есть!"
goto sc05_departments

scene sc05_departments
bg bgDining
"Утром по громкоговорителю объявляют: через три перегона первокурсников распределят по кафедрам-вагонам. Кто-то получит доступ к мастерским, кто-то — к архивам, а кто-то останется там, куда его определят результаты сессии."
menu
"Пойти на разведку в вагон-факультет" -> sc05_scout
"Остаться и готовиться к экзаменам" -> sc05_study
"Поговорить с соседями о планах" -> sc05_talk

scene sc05_scout
set reputation = reputation + 2
"Ты осматриваешь указатели вагонов и замечаешь, что двери кафедр закрываются только после проверки пропуска. На одной табличке выцарапано: «Не верь расписанию после полуночи»."
goto sc06_quarrel

scene sc05_study
set responsibility = responsibility + 5
"Ты остаёшься с конспектами. За стеной кто-то спорит о правилах термодинамики, а поезд будто нарочно меняет ритм на самых сложных формулах."
goto sc06_quarrel

scene sc05_talk
set loyalty = loyalty + 5
set diplomacy = diplomacy + 3
grym: "Я выбираю кафедру, где кормят. Если такой нет — организуем свою."
goto sc06_quarrel

scene sc06_quarrel
bg bgDorm
show brock thinking
brock: "Вит украл деталь из моей коробки. Без неё регулятор не должен работать!"
show vit thinking
vit: "Я ничего не крал. Я переместил деталь в безопасное место, потому что ты оставил её рядом с кипящим клапаном."
show grym calm
grym: "Я, возможно, пролил суп на чертёж. Но это был несчастный случай и очень вкусный суп."
menu
"Попытаться помирить всех" -> sc06_peacemaker
"Встать на сторону Брока" -> sc06_brock
"Уйти в тамбур, не вмешиваясь" -> sc06_leave

scene sc06_peacemaker
set diplomacy = diplomacy + 10
set loyalty = loyalty + 4
"Ты предлагаешь сначала проверить факты, потом обвинять. Вит убирает блокнот, Брок перестаёт искать шпионов под матрасом."
goto sc07_exam

scene sc06_brock
set brockTrust = brockTrust + 2
set loyalty = loyalty + 3
"Ты поддерживаешь Брока, хотя доказательств пока нет. Вит делает пометку: «Склонен к поспешным выводам»."
goto sc07_exam

scene sc06_leave
set responsibility = responsibility - 1
"Ты выходишь в тамбур. За дверью спор продолжается, но уже тише. Кажется, никто не умеет ссориться шёпотом в движущемся поезде."
goto sc07_exam

scene sc07_exam
bg bgDining
"Полевой экзамен начинается прямо в вагоне-ресторане. Нужно отвечать на вопросы до прибытия на следующую станцию. Вит знает материал, но объясняет так, будто читает устав. Грым отвлекается на пирожки."
menu
"Отвечать самому" -> sc07_self
"Подсказывать Виту, чтобы он объяснил решение понятнее" -> sc07_helpvit
"Тянуть время и надеяться на сигнал станции" -> sc07_delay

scene sc07_self
set responsibility = responsibility + 5
set examPassed = 1
"Ты отвечаешь самостоятельно. Несколько ответов звучат неуверенно, но экзаменатор отмечает твою настойчивость."
goto sc09_lab

scene sc07_helpvit
set diplomacy = diplomacy + 5
set vitAlly = vitAlly + 1
set examPassed = 1
vit: "Если объяснить по шагам, это действительно не так сложно. Благодарю за подсказку."
goto sc09_lab

scene sc07_delay
set loopExam = loopExam + 1
set examPassed = 0
"Сигнал станции не приходит. Экзаменатор ставит неудовлетворительно и отправляет тебя обратно в купе на разбор ошибок."
goto sc08_exam_return

scene sc08_exam_return
bg bgDorm
"Ты возвращаешься в вагон 4-Б. Соседи уже знают о провале, но теперь разговор начинается иначе: они спрашивают не только, что случилось, но и почему ты решил тянуть время."
if loopExam == 1
  "Это первая пересдача. Повторить прежнюю попытку тем же способом не получится: придётся выбрать другой подход."
else
  "Ты уже проходил через эту неудачу. На этот раз можно продолжить или вернуться к подготовке."
end
menu
"Признать ошибку и попросить Вита помочь подготовиться" -> sc08_recover
"Самостоятельно разобрать вопросы" -> sc08_study
"Принять последствия и продолжить" -> sc09_lab

scene sc08_recover
set loyalty = loyalty + 5
set diplomacy = diplomacy + 4
set examPassed = 1
vit: "Разберём ошибки по пунктам. И, пожалуйста, больше никаких попыток выиграть у расписания."
goto sc09_lab

scene sc08_study
set responsibility = responsibility + 6
set examPassed = 1
"Ты разбираешь вопросы самостоятельно и готовишься к следующей проверке."
goto sc09_lab

scene sc09_lab
bg bgLab
show brock thinking
brock: "Регулятор барахлит. Это не износ. Кто-то вмешался в систему, я уверен!"
"В мастерской пахнет горячим металлом. На стенах — схемы, на полу — шестерни, а из клапана вырывается короткий паровой свист."
menu
"Помочь Броку проверить и починить регулятор" -> sc09_repair
"Попытаться успокоить его и проверить факты" -> sc09_calm
"Доложить декану" -> sc09_report

scene sc09_repair
set loyalty = loyalty + 6
set brockTrust = brockTrust + 2
set responsibility = responsibility + 3
"Вы проверяете соединения. Одна гайка действительно ослаблена, но следов намеренного вмешательства пока нет."
goto sc10_rumor

scene sc09_calm
set diplomacy = diplomacy + 7
set brockTrust = brockTrust + 1
brock: "Допустим, я проверю факты. Но если это саботаж, я первым узнаю."
goto sc10_rumor

scene sc09_report
set responsibility = responsibility + 2
set reputation = reputation + 1
"Декан благодарит за сообщение и обещает прислать проверяющего. Брок считает это предательством, хотя и не может объяснить почему."
goto sc10_rumor

scene sc10_rumor
bg bgDining
grym: "Слышал? Если 4-Б провалит сессию, вагон расформируют. Нас раскидают по чужим составам, как потерянные носки."
menu
"Скрыть слух, чтобы не сеять панику" -> sc10_hide
"Рассказать всем соседям" -> sc10_tell
"Попробовать выяснить правду у декана" -> sc10_check

scene sc10_hide
set loyalty = loyalty - 2
"Ты решаешь пока не тревожить соседей. Но молчание быстро начинает казаться отдельной проблемой."
goto sc11_night

scene sc10_tell
set loyalty = loyalty + 7
set diplomacy = diplomacy + 3
"Ты рассказываешь всё как есть. Грым перестаёт шутить, а Вит впервые закрывает расписание."
goto sc11_night

scene sc10_check
set responsibility = responsibility + 5
"Ты отправляешь запрос декану. Ответ короткий: «Состояние вагона зависит от успеваемости пассажиров»."
goto sc11_night

scene sc11_night
bg bgVestibule
"Ночью ты выходишь в тамбур. Поезд гремит на стыках, и один из соседей присоединяется к тебе."
if diplomacy >= 12
  show vit thinking
  vit: "Я всё время пытаюсь составить правильный план. Иногда боюсь, что без плана мы просто развалимся."
elif brockTrust >= 2
  show brock thinking
  brock: "Если я перестану искать угрозы, вдруг пропущу настоящую? Я не уверен, что умею отличать одно от другого."
else
  show grym thinking
  grym: "Я шучу про еду, потому что иначе придётся признать: я боюсь, что нас всех раскидают."
end
menu
"Сказать Виту, что ему не обязательно всё контролировать" -> sc11_vit
"Попросить его научить тебя готовиться" -> sc11_study
"Выслушать Брока без насмешек" -> sc11_brock
"Сказать, что он сам создаёт проблемы" -> sc11_harsh
"Поддержать Грыма и поговорить серьёзно" -> sc11_grym
"Перевести разговор на что-нибудь весёлое" -> sc11_joke

scene sc11_vit
set diplomacy = diplomacy + 5
set loyalty = loyalty + 3
goto sc12_provocation

scene sc11_study
set responsibility = responsibility + 4
set vitAlly = vitAlly + 1
goto sc12_provocation

scene sc11_brock
set loyalty = loyalty + 5
set brockTrust = brockTrust + 1
goto sc12_provocation

scene sc11_harsh
set diplomacy = diplomacy - 3
set brockTrust = brockTrust - 1
goto sc12_provocation

scene sc11_grym
set loyalty = loyalty + 5
set grymAlly = grymAlly + 1
goto sc12_provocation

scene sc11_joke
set diplomacy = diplomacy + 2
set grymAlly = grymAlly + 1
goto sc12_provocation

scene sc12_provocation
bg bgDorm
"На следующий день куратор подбрасывает в купе деталь из лаборатории и намекает, что Брок украл её для саботажа регулятора."
menu
"Поверить куратору" -> sc12_believe
"Защитить Брока" -> sc12_defend
"Провести собственное расследование" -> sc12_investigate

scene sc12_believe
set loyalty = loyalty - 8
set brockTrust = brockTrust - 2
"Ты принимаешь слова куратора за правду. Брок замолкает и больше не смотрит тебе в глаза."
goto sc13_brake

scene sc12_defend
set loyalty = loyalty + 8
set brockTrust = brockTrust + 2
"Ты просишь предъявить доказательства. Куратор отступает, но обещает вернуться с чем-то убедительнее."
goto sc13_brake

scene sc12_investigate
set responsibility = responsibility + 6
"Ты сравниваешь маркировку детали с журналом лаборатории и замечаешь несоответствие. Улика выглядит подброшенной."
set loyalty = loyalty + 4
set brockTrust = brockTrust + 1
goto sc13_brake

scene sc13_brake
bg bgVestibule
"Спор о подброшенной детали становится громче. В какой-то момент кто-то дёргает аварийный стоп-кран. Поезд резко замедляется, свет мигает, а громкоговоритель объявляет: «Всем пассажирам предоставлен академический отпуск неопределённой длительности»."
menu
"Взять вину на себя" -> sc13_own
"Обвинить куратора" -> sc13_blame
"Промолчать" -> sc13_silent

scene sc13_own
set responsibility = responsibility + 10
set reputation = reputation + 1
"Ты признаёшь, что не остановил спор вовремя, хотя не утверждаешь, что сам дёрнул рычаг. Машинист-ректор отмечает твою готовность отвечать за последствия."
goto sc14_missed

scene sc13_blame
set responsibility = responsibility - 2
"Ты указываешь на куратора. Он отрицает всё, но его нервная реакция вызывает подозрения."
goto sc14_missed

scene sc13_silent
set responsibility = responsibility - 3
"Ты молчишь. Каждый смотрит на другого, и никто не хочет первым признать, что произошло."
goto sc14_missed

scene sc14_missed
bg bgTunnel
"Пока поезд стоит, состав пропускает станцию «Экзаменационная». Чтобы получить зачёт, нужно решить, как добраться до служебного пункта до следующего перегона."
menu
"Попытаться пройти по тоннелю" -> sc14_tunnel
"Ждать, пока поезд снова тронется" -> sc14_wait
"Искать обход через служебный вагон" -> sc14_service

scene sc14_tunnel
set responsibility = responsibility + 2
"Ты выходишь в тоннель по аварийному маршруту. Впереди слышится странное постукивание, будто кто-то отбивает ритм по рельсам."
goto sc15_wilddwarf

scene sc14_wait
"Ты остаёшься в вагоне. Время тянется, и поезд наконец трогается, но станция уже далеко позади."
goto sc16_expulsion

scene sc14_service
set responsibility = responsibility + 4
"Ты находишь служебный проход между вагонами и добираешься до технической платформы. Дверь заперта, но на ней есть старый знак машинистов."
goto sc15_wilddwarf

scene sc15_wilddwarf
bg bgTunnel
"За поворотом тоннеля сидит гном-отшельник в старом форменном пальто. Он знает устройство поезда лучше многих преподавателей."
menu
"Выслушать его историю" -> sc15_listen
"Прогнать его и идти дальше" -> sc15_drive
"Предложить обмен: помощь в обмен на сведения" -> sc15_trade

scene sc15_listen
set responsibility = responsibility + 5
"Отшельник рассказывает, что поезд движется не только на пару: его удерживает система взаимных обязательств между вагонами. Если все перестанут доверять друг другу, регулятор не выдержит."
goto sc16_expulsion

scene sc15_drive
set diplomacy = diplomacy - 2
"Отшельник пожимает плечами и исчезает за технической дверью. Ты возвращаешься к составу почти без ответов."
goto sc16_expulsion

scene sc15_trade
set loyalty = loyalty + 4
set responsibility = responsibility + 3
"Ты помогаешь отшельнику донести инструменты. Он отдаёт тебе старую схему регулятора и просит не показывать её куратору."
goto sc16_expulsion

scene sc16_expulsion
bg bgDorm
"Из-за пропущенной станции твой зачёт под угрозой. Декан объявляет: если восстановить допуск не удастся, тебя переведут в вагон-изолятор."
menu
"Оспорить решение и попросить повторную проверку" -> sc16_appeal
"Смириться с решением" -> sc16_accept

scene sc16_appeal
set loopExpulsion = loopExpulsion + 1
set responsibility = responsibility + 5
"Ты предъявляешь свои записи и добиваешься условного восстановления. В расписании появляется пометка о сниженной репутации."
set reputation = reputation - 2
goto sc17_meeting

scene sc16_accept
set loopExpulsion = loopExpulsion + 1
set reputation = reputation - 5
"Тебя временно переводят в вагон-изолятор. Через несколько часов решение пересматривают, но теперь тебе придётся заново доказывать, что ты достоин места в 4-Б."
goto sc05_departments

scene sc17_meeting
bg bgDorm
"Соседи собираются на совет. До конца сессии остаётся мало времени. Вит предлагает строгий график подготовки, Брок — автономную систему ремонта и взаимопомощи, Грым — сначала поесть, а потом уже спасать мир."
menu
"Поддержать план Вита" -> sc17_vitplan
"Поддержать план Брока" -> sc17_brockplan
"Поддержать план Грыма" -> sc17_grymplan

scene sc17_vitplan
set vitAlly = vitAlly + 2
set responsibility = responsibility + 4
set diplomacy = diplomacy + 2
goto sc18_deal

scene sc17_brockplan
set brockTrust = brockTrust + 2
set loyalty = loyalty + 4
set responsibility = responsibility + 1
goto sc18_deal

scene sc17_grymplan
set grymAlly = grymAlly + 2
set loyalty = loyalty + 5
set diplomacy = diplomacy + 3
goto sc18_deal

scene sc18_deal
bg bgDining
"Декан вызывает тебя отдельно. Он готов закрыть глаза на часть провалов, если ты сообщишь, кто из соседей нарушал правила."
menu
"Согласиться на сделку" -> sc18_accept
"Отказаться предавать соседей" -> sc18_refuse
"Попросить время на размышление" -> sc18_time

scene sc18_accept
set loyalty = loyalty - 10
set responsibility = responsibility - 4
set reputation = reputation + 3
"Декан принимает твоё согласие и просит назвать имена позже. Теперь у тебя есть преимущество, но и секрет, который может разрушить доверие."
goto sc19_breakdown

scene sc18_refuse
set loyalty = loyalty + 8
set responsibility = responsibility + 6
"Ты отказываешься. Декан не повышает голос, только закрывает папку: «Тогда результат будет зависеть от ваших собственных сил»."
goto sc19_breakdown

scene sc18_time
set responsibility = responsibility + 2
"Ты просишь время. Декан соглашается до конца смены, но предупреждает, что отсрочка не отменяет решения."
goto sc19_breakdown

scene sc19_breakdown
bg bgLab
show brock thinking
brock: "Это я вмешался в регулятор. Я хотел доказать, что за нами следят. Я думал, система выдержит. Я ошибся."
"Паровой регулятор окончательно выходит из строя. Скорость состава падает, и впереди снова сгущается тьма тоннеля."
menu
"Простить Брока и вместе искать решение" -> sc19_forgive
"Выгнать Брока из команды" -> sc19_expel
"Скрыть правду от остальных" -> sc19_hide

scene sc19_forgive
set loyalty = loyalty + 10
set brockTrust = brockTrust + 3
set diplomacy = diplomacy + 4
"Брок не оправдывается. Он просто протягивает тебе свои чертежи и просит помочь исправить то, что он сломал."
goto sc20_race

scene sc19_expel
set loyalty = loyalty - 5
set brockTrust = brockTrust - 5
set responsibility = responsibility + 2
"Ты требуешь, чтобы Брок больше не участвовал в ремонте. Он уходит, оставив чертежи на столе."
goto sc20_race

scene sc19_hide
set loyalty = loyalty - 3
set responsibility = responsibility - 5
"Ты скрываешь признание Брока. На короткое время в купе становится спокойнее, но теперь ремонт строится на неполной информации."
goto sc20_race

scene sc20_race
bg bgDining
"Пока поезд еле ползёт, нужно сдать три зачёта подряд. Экзаменаторы идут по вагонам, а времени на подготовку почти нет."
menu
"Сдавать честно, даже если будет трудно" -> sc20_honest
"Списать ответы" -> sc20_cheat
"Помочь соседу списать, рискуя собственным результатом" -> sc20_help

scene sc20_honest
set responsibility = responsibility + 8
if responsibility >= 15
  set sessionPassed = 1
  "Ты отвечаешь честно и используешь знания, накопленные по дороге. Экзаменатор ставит зачёт."
  goto sc22_rector
else
  set sessionPassed = 0
  "Ты стараешься ответить честно, но пробелы в подготовке дают о себе знать. Тебе назначают пересдачу всей сессии."
  goto sc21_resit
end

scene sc20_cheat
set responsibility = responsibility - 6
set loyalty = loyalty - 2
if reputation >= 1
  set sessionPassed = 1
  "Тебе удаётся воспользоваться шпаргалкой, но наблюдатель замечает подозрительное движение. Результат засчитывают условно."
  goto sc22_rector
else
  set sessionPassed = 0
  "Попытка списать проваливается. Экзаменатор отправляет тебя на пересдачу всей сессии."
  goto sc21_resit
end

scene sc20_help
set loyalty = loyalty + 7
set diplomacy = diplomacy + 4
if loyalty >= 12
  set sessionPassed = 1
  "Ты помогаешь соседу, а он успевает поддержать тебя на следующем вопросе. Оба получаете зачёт."
  goto sc22_rector
else
  set sessionPassed = 0
  "Ты тратишь время на помощь, но взаимной поддержки не хватает. Тебя отправляют на пересдачу."
  goto sc21_resit
end

scene sc21_resit
bg bgDorm
"Вся сессия начинается заново — почти. Соседи помнят прежние решения и уже не готовы доверять тебе безоговорочно."
set loopSession = loopSession + 1
if loopSession == 1
  "Это первая пересдача. Команда ещё готова дать тебе второй шанс."
else
  "Повторная пересдача не может повторяться бесконечно. Декан оставляет за тобой право завершить историю, но доверие вагона заметно снижено."
end
menu
"Признать ошибки и попросить команду о втором шансе" -> sc21_secondchance
"Объявить, что справишься один" -> sc21_alone
"Продолжить и принять последствия" -> sc22_rector
"Попробовать объединить соседей" -> sc21_secondchance

scene sc21_secondchance
set loyalty = loyalty + 6
set diplomacy = diplomacy + 5
set sessionPassed = 1
"Ты признаёшь ошибки и предлагаешь каждому внести вклад. На этот раз соседи соглашаются попробовать ещё раз."
goto sc22_rector

scene sc21_alone
set loyalty = loyalty - 5
set responsibility = responsibility + 2
set sessionPassed = 0
"Ты уходишь готовиться в одиночестве. Сил хватает на часть вопросов, но общий результат остаётся под угрозой."
goto sc22_rector

scene sc22_rector
bg bgVestibule
show rector thinking
rector: "Ты много раз выбирал между удобством и ответственностью. Скажи, чего ты на самом деле хочешь от этого поезда?"
menu
"Признаться, что боюсь потерять всех" -> sc22_honest
"Соврать, что мне всё равно" -> sc22_lie
"Промолчать и попросить время" -> sc22_silent

scene sc22_honest
set responsibility = responsibility + 8
set loyalty = loyalty + 4
"Машинист-ректор внимательно слушает. Впервые он выглядит не как преподаватель, а как человек, который тоже когда-то боялся потерять свой вагон."
goto sc23_results

scene sc22_lie
set responsibility = responsibility - 5
"Ректор не спорит, но отмечает ответ в журнале. Похоже, он не поверил ни одному слову."
goto sc23_results

scene sc22_silent
set responsibility = responsibility + 1
"Ты не находишь ответа. Ректор кивает: иногда молчание честнее заранее подготовленной речи."
goto sc23_results

scene sc23_results
bg bgDining
if sessionPassed == 1
  "По громкоговорителю объявляют: вагон 4-Б условно сдал сессию. Теперь его будущее зависит от распределения и состояния регулятора."
  goto sc24_department
else
  "Результаты неоднозначны. Вагон пока не расформирован, но декан оставляет за собой право перевести студентов в другие составы."
  goto sc24_department
end

scene sc24_department
bg bgDorm
"Пришло время выбрать кафедру-вагон. Вит зовёт тебя туда, где порядок важнее импровизации. Брок предлагает рискованную кафедру изобретателей. Грым знает место, где никто не остаётся голодным. Можно и остаться в 4-Б."
menu
"Выбрать кафедру Вита — порядок" -> sc24_vit
"Выбрать кафедру Брока — риск и изобретения" -> sc24_brock
"Выбрать кафедру Грыма — быт и взаимопомощь" -> sc24_grym
"Остаться в вагоне 4-Б" -> sc24_stay

scene sc24_vit
set vitAlly = vitAlly + 2
set finalChoice = 1
"Вит вручает тебе расписание на новый семестр. В нём предусмотрено время даже на непредвиденные обстоятельства. Почти."
goto sc25_lastconflict

scene sc24_brock
set brockTrust = brockTrust + 2
set finalChoice = 2
"Брок показывает тебе мастерскую и обещает больше не проверять чемоданы без разрешения. Он не обещает перестать проверять вентиляцию."
goto sc25_lastconflict

scene sc24_grym
set grymAlly = grymAlly + 2
set finalChoice = 3
"Грым проводит тебя к вагону, где на двери висит меню. Это самый убедительный аргумент, который ты видел за весь семестр."
goto sc25_lastconflict

scene sc24_stay
set loyalty = loyalty + 8
set diplomacy = diplomacy + 4
set finalChoice = 4
"Ты решаешь остаться в 4-Б. Впервые купе кажется не временным пристанищем, а местом, которое вы построили вместе."
goto sc25_lastconflict

scene sc25_lastconflict
bg bgVestibule
"Перед расставанием соседи снова спорят. Никто не хочет первым признаться, что за эти недели они стали друг другу близкими."
menu
"Попытаться удержать всех вместе" -> sc25_hold
"Отпустить соседей и пожелать им удачи" -> sc25_release
"Уйти самому, не дожидаясь прощания" -> sc25_leave

scene sc25_hold
set loyalty = loyalty + 8
set diplomacy = diplomacy + 6
set thirdPath = 1
"Ты предлагаешь не выбирать между свободой и дружбой: пусть каждый учится на своей кафедре, но 4-Б остаётся общим домом."
goto sc26_locomotive

scene sc25_release
set diplomacy = diplomacy + 3
"Ты не удерживаешь их силой. Каждый должен выбрать собственный путь, даже если это больно."
goto sc26_locomotive

scene sc25_leave
set loyalty = loyalty - 8
set responsibility = responsibility - 2
"Ты уходишь первым. За спиной ещё долго слышны голоса соседей, но никто не зовёт тебя обратно."
goto sc26_locomotive

scene sc26_locomotive
bg bgLocomotive
show rector thinking
rector: "Поезд подошёл к последней развилке. Можно остановить его, продолжить путь, изменить правила или остаться в кабине и научиться управлять составом. Какое решение ты примешь?"
menu
"Остановить поезд навсегда" -> sc26_stop
"Ехать дальше по старым правилам" -> sc26_go
"Изменить правила вместе с соседями" -> sc26_third
"Остаться учеником машиниста" -> sc26_engineer

scene sc26_stop
set finalChoice = 1
set stopChoice = 1
"Ты тянешь рычаг остановки. Грохот колёс стихает, и поезд замирает в тоннеле."
if sessionPassed == 0 && loyalty < 5
  goto sc27_bad
end
goto sc27_neutral

scene sc26_go
set finalChoice = 2
"Ты выбираешь движение по старым правилам. Поезд снова набирает ход, но многое в нём останется прежним."
goto sc27_neutral

scene sc26_third
set finalChoice = 3
set thirdPath = 1
set loyalty = loyalty + 5
set diplomacy = diplomacy + 5
set responsibility = responsibility + 3
"Ты предлагаешь изменить правила распределения и сделать ремонт общим делом. Ректор соглашается выслушать твой план."
if sessionPassed == 1 && loyalty >= 20 && diplomacy >= 20
  goto sc27_good
end
goto sc27_neutral

scene sc26_engineer
set finalChoice = 4
set responsibility = responsibility + 10
"Ты просишь остаться в паровозе учеником машиниста. Ректор отвечает: «Докажи, что способен отвечать за весь состав»."
if responsibility >= 20 && loopExam >= 1 && loopExpulsion >= 1 && loopSession >= 1
  goto sc27_secret
end
goto sc27_neutral

scene sc27_bad
bg bgTunnel
"ПЛОХАЯ КОНЦОВКА — «СПИСАНИЕ». Состав замирает в тоннеле. Студентов распределяют по чужим вагонам, а ты остаёшься в пустом 4-Б. Впервые за долгое время вокруг не слышно привычного грохота колёс."
goto scCredits

scene sc27_neutral
bg bgLocomotive
"НЕЙТРАЛЬНАЯ КОНЦОВКА — «ПЕРЕГОН». Поезд продолжает путь. Ты принимаешь последствия своего решения, выбираешь собственное направление, а соседи постепенно разъезжаются по разным вагонам."
goto scCredits

scene sc27_good
bg bgDorm
show vit calm
show brock calm
show grym calm
"ХОРОШАЯ КОНЦОВКА — «СВОЙ ВАГОН». Твой план принимают. Вагон 4-Б становится общим домом: каждый учится на своей кафедре, но решения о будущем вы принимаете вместе. Тебя выбирают старостой."
goto scCredits

scene sc27_secret
bg bgLocomotive
show rector thinking
rector: "Ты прошёл через все возвраты и не отказался от ответственности. С этого дня ты мой ученик."
"СКРЫТАЯ КОНЦОВКА — «МАШИНИСТ». Ты становишься хранителем поезда. Соседи остаются в 4-Б, а впереди тебя ждёт кабина, полный контроль и ответственность за весь состав."
goto scCredits

scene scCredits
bg bgDorm
"Конец первой истории. Но поезд продолжает путь."
menu
"Начать заново" -> sc01_arrival
"Остаться в тишине купе" -> scCredits

`;
