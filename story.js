window.STORY_TEXT = `
[meta]
title = "Вагон 4-Б"
projectId = vagon-4b-two-full-routes-v3
lang = ru
startScene = sc01_arrival
mode = debug
engine.gameSandbox = strict
transition = fade
transitionMs = 180
aboutEnabled = true
aboutTitle = "О новелле"
aboutText = "Две самостоятельные истории в одном Вуз-поезде: расследование Вита и техническая миссия Брока. Ветки идут параллельно до разных финалов. Доверие, репутация, ответственность и собранные улики влияют на доступность финальных решений."

[bg]
bgDorm file=assets/backgrounds/Vagon_4B_Kupe_pervokursnika.png
bgDining file=assets/backgrounds/Stolovaya_7_Temny_tunnel.png
bgLab file=assets/backgrounds/Bagazhny_vagon_laboratoriya.png
bgVestibule file=assets/backgrounds/Tambur_ploshchadka_mezhdu_vagonami.png
bgLocomotive file=assets/backgrounds/Parovoz_rektorat.png
bgTunnel file=assets/backgrounds/Tambur_ploshchadka_mezhdu_vagonami.png
# Отдельных фонов архива и кабинета нет: используем ближайшие по назначению интерьеры.
bgArchive file=assets/backgrounds/Bagazhny_vagon_laboratoriya.png
bgDean file=assets/backgrounds/Parovoz_rektorat.png

[char]
boris file=assets/characters/Boris_joy.png name="Борис" color=#D66A55
boris emotion=joy file=assets/characters/Boris_joy.png
boris emotion=sad file=assets/characters/Boris_sad.png
boris emotion=angry file=assets/characters/Boris_angry.png
brock file=assets/characters/Brock_Sad.png name="Брок" color=#D6A36A
brock emotion=sad file=assets/characters/Brock_Sad.png
brock emotion=joy file=assets/characters/Brock_Joy.png
brock emotion=angry file=assets/characters/Brock_angry_no_glow.png
vit file=assets/characters/Vit_Sad_clean.png name="Вит" color=#7DB6E8
vit emotion=sad file=assets/characters/Vit_Sad_clean.png
vit emotion=joy file=assets/characters/Vit_joy.png
vit emotion=angry file=assets/characters/Vit_angry.png
grym file=assets/characters/Grym_Joy.png name="Грым" color=#C6A2E0
grym emotion=joy file=assets/characters/Grym_Joy.png
grym emotion=sad file=assets/characters/Grym_sad.png
grym emotion=angry file=assets/characters/Grym_angry.png
rector file=assets/characters/Machinist_Rector_mysterious_clean.png name="Машинист-ректор" color=#E3C46D
rector emotion=thinking file=assets/characters/Machinist_Rector_mysterious_clean.png
rector emotion=joy file=assets/characters/Machinist_Rector_joy_clean.png
rector emotion=strict file=assets/characters/Machinist_Rector_strict_clean.png
curator file=assets/characters/Kurator_sad.png name="Старшекурсник-куратор" color=#C98C62
curator emotion=sad file=assets/characters/Kurator_sad.png
curator emotion=joy file=assets/characters/Kurator_joy.png
curator emotion=angry file=assets/characters/Kurator_angry.png
dean file=assets/characters/Dean_suspicious_clean.png name="Декан" color=#A6A6C8
dean emotion=thinking file=assets/characters/Dean_suspicious_clean.png
dean emotion=joy file=assets/characters/Dean_joy.png
dean emotion=angry file=assets/characters/Dean_angry.png
dedSoup file=assets/characters/Ded_Sup_suspicious_fixed.png name="Дед Суп" color=#D5A45A
dedSoup emotion=thinking file=assets/characters/Ded_Sup_suspicious_fixed.png
dedSoup emotion=joy file=assets/characters/Ded_Sup_joy_fixed.png
dedSoup emotion=angry file=assets/characters/Ded_Sup_angry_fixed.png
wildDwarf file=assets/characters/Wild_Dwarf_mysterious.png name="Дикий гном" color=#8FAE83
wildDwarf emotion=thinking file=assets/characters/Wild_Dwarf_mysterious.png
wildDwarf emotion=joy file=assets/characters/Wild_Dwarf_joy.png
wildDwarf emotion=excited file=assets/characters/Wild_Dwarf_excited.png

[var]
loyalty = 0
responsibility = 0
reputation = 0
vitTrust = 0
brockTrust = 0
archiveProof = 0
labProof = 0
curatorProof = 0
wildHelp = 0

[scene]
# ОБЩЕЕ ВСТУПЛЕНИЕ: после него игрок выбирает одну из двух полноценных историй.
scene sc01_arrival
bg bgDorm focusx=0.40 scale=1.04
show boris sad left
"Борис, семнадцатилетний первокурсник-гном, впервые входит в вагон 4-Б. Чемодан не помещается под койку, дверь купе заедает, а единственная розетка уже занята. Вуз-поезд уходит всё глубже в Подгорье."
"В купе живут трое: педантичный Вит, подозрительный изобретатель Брок и вечно голодный Грым."
menu
"Представиться и предложить помощь" -> sc02_intro_kind
"Сначала осмотреть купе" -> sc02_intro_quiet
"Попросить объяснить правила вагона" -> sc02_intro_rules

scene sc02_intro_kind
set loyalty = loyalty + 2
set reputation = reputation + 1
bg bgDorm focusx=0.40 scale=1.04
show boris joy left
boris: "Привет! Могу помочь разобрать вещи."
bg bgDorm focusx=0.60 scale=1.04
show grym joy right
grym: "Новый сосед? Отлично. А ты случайно не привёз что-нибудь съедобное?"
goto sc03_conflict

scene sc02_intro_quiet
set responsibility = responsibility + 1
bg bgDorm focusx=0.40 scale=1.04
show boris joy left
"Ты осматриваешь полки, дверь и странный металлический ящик под столом. На ящике выцарапан номер 4-Б."
goto sc03_conflict

scene sc02_intro_rules
set vitTrust = vitTrust + 1
bg bgDorm focusx=0.40 scale=1.04
show boris joy left
boris: "С чего здесь лучше начать?"
bg bgDorm focusx=0.60 scale=1.04
show vit joy right
vit: "Итак, согласно пункту 4.2, сначала регистрация, затем размещение вещей, после чего допускается знакомство."
goto sc03_conflict

scene sc03_conflict
bg bgDorm focusx=0.40 scale=1.04
show boris sad left
boris: "Что это за ящик под столом?"
bg bgDorm focusx=0.60 scale=1.04
show brock angry right
brock: "Не трогайте ящик! В нём может быть датчик. Или передатчик. Или датчик-передатчик."
bg bgDorm focusx=0.40 scale=1.04
show boris sad left
boris: "Вит, а по правилам его можно открыть?"
bg bgDorm focusx=0.60 scale=1.04
show vit angry right
vit: "Это имущество вагона. Вскрывать его без акта запрещено."
bg bgDorm focusx=0.40 scale=1.04
show boris sad left
boris: "Похоже, у нас три разных мнения."
bg bgDorm focusx=0.60 scale=1.04
show grym joy right
grym: "А если там еда, акт можно оформить после обеда?"
menu
"Поддержать Вита и оформить осмотр" -> sc04_box_vit
"Помочь Броку проверить ящик" -> sc04_box_brock
"Отвлечь всех и открыть ящик самому" -> sc04_box_boris

scene sc04_box_vit
set vitTrust = vitTrust + 2
set responsibility = responsibility + 1
bg bgDorm focusx=0.40 scale=1.04
show boris joy left
"Вит составляет акт. Под крышкой оказывается старое расписание с вырванной страницей о судьбе вагона 4-Б."
goto sc05_curator

scene sc04_box_brock
set brockTrust = brockTrust + 2
bg bgDorm focusx=0.40 scale=1.04
show boris joy left
"Брок осторожно вскрывает замок. Внутри — провод с тремя контактами и обрывок схемы регулятора."
goto sc05_curator

scene sc04_box_boris
set reputation = reputation - 1
set responsibility = responsibility - 1
set brockTrust = brockTrust + 1
bg bgDorm focusx=0.40 scale=1.04
show boris sad left
"Ты открываешь ящик. Внутри лежат расписание и обрывок схемы, но замок ломается. Вит недоволен, Брок восхищён смелостью."
goto sc05_curator

scene sc05_curator
bg bgDorm focusx=0.40 scale=1.04
show boris sad left
"Ночью в дверь стучат три раза. На пороге — старшекурсник-куратор с линейкой-тростью и значком из консервной банки."
boris: "Что вам нужно?"
bg bgDorm focusx=0.60 scale=1.04
show curator angry right
curator: "Взнос за спокойную жизнь. Неофициальный, зато очень обязательный."
menu
"Отказаться и позвать соседей" -> sc06_unite
"Заплатить, чтобы выиграть время" -> sc06_pay
"Спросить, кто поручил ему собирать деньги" -> sc06_question

scene sc06_unite
set loyalty = loyalty + 3
set reputation = reputation + 1
set curatorProof = curatorProof + 1
bg bgDorm focusx=0.40 scale=1.04
show boris angry left
"Соседи выходят вместе. Куратор отступает, но роняет квитанцию с печатью деканата."
goto sc07_split

scene sc06_pay
set reputation = reputation - 1
set curatorProof = curatorProof + 1
bg bgDorm focusx=0.40 scale=1.04
show boris sad left
"Ты отдаёшь деньги. Куратор уходит, оставив на полу квитанцию с печатью деканата."
goto sc07_split

scene sc06_question
set responsibility = responsibility + 2
set curatorProof = curatorProof + 1
bg bgDorm focusx=0.40 scale=1.04
show boris joy left
"Куратор путается в объяснениях и случайно проговаривается: деньги нужны, чтобы 4-Б не попал в список на списание."
goto sc07_split

scene sc07_split
bg bgDining focusx=0.60 scale=1.04
show dedSoup thinking right
dedSoup: "Суп стынет. А у вас, похоже, неприятности горячие. Вит ищет пропавшую страницу, Брок — источник сигнала."
bg bgDining focusx=0.40 scale=1.04
show boris sad left
"Выясняется, что вагон 4-Б могут расформировать после ближайшей контрольной станции. Но причины скрыты в двух разных местах: в документах и в механизме поезда."
"От прежних решений зависит, кто поможет тебе и какие доказательства удастся собрать. Доверие, ответственность и верность пригодятся в финале; репутация влияет на готовность свидетелей сотрудничать."
menu
"Начать расследование Вита — архивы и правила" -> v01_archive
"Начать расследование Брока — лаборатория и регулятор" -> b01_lab

# =============================================================
# ПОЛНОЦЕННАЯ ВЕТКА ВИТА. Все основные переходы остаются внутри неё.
# Кроссоверы дают информацию Брока, но возвращают игрока в линию Вита.
scene v01_archive
bg bgArchive focusx=0.60 scale=1.04
show vit joy right
vit: "Итак, согласно пункту 4.2, любой приказ о списании должен иметь три подписи и регистрационный номер. В найденной копии нет ни того, ни другого."
"Вит ведёт тебя в архивный вагон. На полках — ведомости прошлых лет, журналы маршрутов и коробки с печатями."
menu
"Искать оригинал приказа" -> v02_original
"Сверить журнал движения поездов" -> v02_journal
"Попросить Деда Супа вспомнить, кто носил документы" -> v02_soup

scene v02_original
set archiveProof = archiveProof + 1
bg bgArchive focusx=0.40 scale=1.04
show boris sad left
"В папке обнаруживается приказ о списании 4-Б. Подпись декана выглядит настоящей, но дата регистрации поставлена позже даты отправления."
bg bgArchive focusx=0.60 scale=1.04
show vit angry right
vit: "Это невозможно по регламенту. Документ оформлен задним числом."
menu
"Проверить подпись вместе с Витом" -> v03_signature
"Передать номер приказа Броку для проверки сигнала" -> vx01_vit_to_brock

scene v02_journal
set archiveProof = archiveProof + 1
bg bgArchive focusx=0.40 scale=1.04
show boris joy left
"В журнале движения обнаруживаются остановки, которых нет на официальной карте. Все они совпадают с контрольными проверками вагона 4-Б."
menu
"Сопоставить остановки с расписанием" -> v03_timetable
"Попросить Брока проверить время импульсов" -> vx01_vit_to_brock

scene v02_soup
bg bgDining focusx=0.60 scale=1.04
show dedSoup thinking right
dedSoup: "Суп стынет. Конверты не стынут. Куратор брал у меня чай и каждый раз уходил через служебную дверь."
set curatorProof = curatorProof + 1
menu
"Проследить за служебной дверью" -> v03_service
"Уточнить у Вита, как оформить показания свидетеля" -> v03_timetable

scene v03_signature
bg bgDean focusx=0.60 scale=1.04
show dean thinking right
dean: "В рамках сложившейся ситуации подписи могли быть перенесены для ускорения процедуры. Это не обязательно означает нарушение."
"Декан не отрицает подделку, но утверждает, что приказ пришёл из ректората."
menu
"Потребовать оригинал с печатью" -> v04_dean_original
"Сделать копию и проследить за деканом" -> v04_follow_dean

scene v03_timetable
bg bgArchive focusx=0.40 scale=1.04
show boris joy left
"Вит раскладывает расписания по датам. В каждой версии меняется один и тот же номер: контрольный вагон указан как 4-Б, хотя по старой схеме это должен быть технический вагон."
set archiveProof = archiveProof + 1
menu
"Спросить у Вита, кому выгодна подмена" -> v04_motive
"Проверить номер вместе с Броком" -> vx02_vit_to_brock

scene v03_service
bg bgVestibule focusx=0.40 scale=1.04
show boris sad left
"За служебной дверью ты находишь квитанции с печатью деканата и список конвертов. Внизу стоит подпись куратора."
set curatorProof = curatorProof + 1
menu
"Сфотографировать документы и вернуться к Виту" -> v04_motive
"Передать копию Броку, чтобы он проверил техническую часть" -> vx02_vit_to_brock

scene v04_dean_original
set archiveProof = archiveProof + 1
bg bgDean focusx=0.40 scale=1.04
show boris joy left
"На оригинале виден след второй подписи, стёртой ластиком. Под ней проступает фамилия куратора."
menu
"Продолжить расследование официально" -> v05_hearing
"Сначала поговорить с куратором без декана" -> v05_curator

scene v04_follow_dean
set curatorProof = curatorProof + 1
bg bgVestibule focusx=0.40 scale=1.04
show boris sad left
"Декан передаёт куратору конверт. Ты успеваешь записать номер документа и замечаешь на нём тот же штамп, что и на квитанции."
menu
"Показать запись Виту" -> v05_hearing
"Самому перехватить конверт" -> v05_curator

scene v04_motive
bg bgArchive focusx=0.60 scale=1.04
show vit joy right
vit: "Если вагон списать, освободится место для нового технического состава. Но это лишь мотив, а не доказательство."
menu
"Найти доказательство подлога" -> v05_hearing
"Сверить мотив с данными Брока" -> vx02_vit_to_brock

scene v05_curator
bg bgVestibule focusx=0.60 scale=1.04
show curator angry right
curator: "Я всего лишь выполнял поручение. В приказе сказано, что 4-Б опасен. Я не обязан проверять каждую бумажку!"
menu
"Показать ему квитанцию и потребовать имя заказчика" -> v06_confession
"Предложить защиту в обмен на показания" -> v06_witness

scene v05_hearing
bg bgArchive focusx=0.60 scale=1.04
show vit joy right
vit: "У нас есть несоответствие дат, поддельная регистрация и цепочка передачи документов. Осталось получить показания исполнителя."
menu
"Вызвать куратора на официальный разбор" -> v06_witness
"Попросить Декана подтвердить происхождение приказа" -> v06_dean

scene v06_confession
if curatorProof >= 2 -> v06_confession_confirmed
goto v06_confession_limited

scene v06_confession_confirmed
set curatorProof = curatorProof + 2
bg bgVestibule focusx=0.60 scale=1.04
show curator sad right
curator: "У вас уже есть несколько улик против меня. Ладно, расскажу всё, что знаю."
bg bgVestibule focusx=0.60 scale=1.04
show curator sad right
"Куратор признаётся, что передавал конверты, но утверждает, что не знал о настоящей цели. Он называет кабинет, где хранится второй экземпляр приказа."
goto v07_archive_final

scene v06_confession_limited
set curatorProof = curatorProof + 1
bg bgVestibule focusx=0.60 scale=1.04
show curator sad right
curator: "Одной улики недостаточно. Назову кабинет, но остальное доказывайте сами."
bg bgVestibule focusx=0.60 scale=1.04
show curator sad right
"Куратор признаётся, что передавал конверты, но утверждает, что не знал о настоящей цели. Он называет кабинет, где хранится второй экземпляр приказа."
goto v07_archive_final


scene v06_witness
set curatorProof = curatorProof + 1
set vitTrust = vitTrust + 1
if loyalty >= 3 && reputation >= 0 -> v06_witness_confirmed
goto v06_witness_limited

scene v06_witness_confirmed
set curatorProof = curatorProof + 1
bg bgArchive focusx=0.60 scale=1.04
show curator sad right
curator: "Я видел, что ты не бросаешь соседей. Дам ещё и письменные показания."
bg bgArchive focusx=0.60 scale=1.04
show curator sad right
"Куратор соглашается дать показания, если его не сделают единственным виновным. Вит обещает записать всё без искажений."
goto v07_archive_final

scene v06_witness_limited
bg bgArchive focusx=0.60 scale=1.04
show curator sad right
"Куратор соглашается дать показания, если его не сделают единственным виновным. Вит обещает записать всё без искажений."
goto v07_archive_final


scene v06_dean
bg bgDean focusx=0.60 scale=1.04
show dean thinking right
dean: "Я могу подтвердить регистрацию документа. Но не могу отвечать за то, кто воспользовался моей печатью."
set archiveProof = archiveProof + 1
goto v07_archive_final

scene v07_archive_final
bg bgArchive focusx=0.40 scale=1.04
show boris joy left
"Второй экземпляр приказа подтверждает: вагон 4-Б списывают незаконно, а проверку назначили специально, чтобы уничтожить старые записи. Вит собирает доказательства в единое дело."
menu
"Отнести дело Машинисту-ректору" -> v08_ending_choice
"Опубликовать документы среди пассажиров" -> v08_public_choice

scene v08_ending_choice
bg bgLocomotive focusx=0.60 scale=1.04
show rector thinking right
rector: "Бумага может удержать поезд на рельсах. А может стать тяжёлым грузом. Что ты принесёшь мне, первокурсник?"
bg bgLocomotive focusx=0.40 scale=1.04
show boris sad left
"В деле: архивные улики — {archiveProof}, показания и улики куратора — {curatorProof}, технические улики — {labProof}. Доверие Вита — {vitTrust}, ответственность — {responsibility}, верность — {loyalty}."
if (archiveProof >= 2 && curatorProof >= 2 || archiveProof >= 2 && labProof >= 1 && curatorProof >= 1) && (vitTrust >= 2 || responsibility >= 3 || loyalty >= 3) -> v08_ending_choice_confirmed
goto v08_ending_choice_limited

scene v08_ending_choice_confirmed
bg bgLocomotive focusx=0.40 scale=1.04
show boris sad left
menu
"Предъявить все доказательства и потребовать отмены списания" -> v_ending_truth
"Попросить Вита возглавить новую комиссию" -> v_ending_order

scene v08_ending_choice_limited
bg bgLocomotive focusx=0.40 scale=1.04
show boris sad left
"Для полного разоблачения нужны две архивные улики и две улики против куратора (либо одна и техническое подтверждение). Нужна и поддержка: доверие Вита от 2, ответственность или верность от 3. Пока остаётся новый порядок контроля."
menu
"Попросить Вита возглавить новую комиссию" -> v_ending_order


scene v08_public_choice
bg bgDining focusx=0.40 scale=1.04
show boris angry left
"Ты вывешиваешь копии приказа на доске объявлений. Пассажиры требуют объяснений, а декану приходится открыть проверку."
"В деле: архивные улики — {archiveProof}, показания и улики куратора — {curatorProof}, технические улики — {labProof}. Доверие Вита — {vitTrust}, ответственность — {responsibility}, верность — {loyalty}."
if (archiveProof >= 2 && curatorProof >= 2 || archiveProof >= 2 && labProof >= 1 && curatorProof >= 1) && (vitTrust >= 2 || responsibility >= 3 || loyalty >= 3) -> v08_public_choice_confirmed
goto v08_public_choice_limited

scene v08_public_choice_confirmed
bg bgDining focusx=0.40 scale=1.04
show boris angry left
menu
"Добиваться открытого суда над виновными" -> v_ending_truth
"Сохранить вагон, предложив новые правила контроля" -> v_ending_order

scene v08_public_choice_limited
bg bgDining focusx=0.40 scale=1.04
show boris angry left
"Для полного разоблачения нужны две архивные улики и две улики против куратора (либо одна и техническое подтверждение). Нужна и поддержка: доверие Вита от 2, ответственность или верность от 3. Пока остаётся новый порядок контроля."
menu
"Сохранить вагон, предложив новые правила контроля" -> v_ending_order


scene v_ending_truth
bg bgLocomotive focusx=0.40 scale=1.04
show boris joy left
"Машинист-ректор отменяет приказ. Подделка раскрыта, куратор даёт показания, а Вит становится хранителем архивного журнала. Борис понимает: порядок нужен не ради печатей, а ради тех, кого он защищает."
bg bgLocomotive focusx=0.60 scale=1.04
show vit joy right
"КОНЦОВКА ВЕТКИ ВИТА: ПРАВДА В АРХИВЕ."

scene v_ending_order
bg bgLocomotive focusx=0.40 scale=1.04
show boris joy left
"Вагон 4-Б сохраняют, а Вит получает право проверять все решения о распределении. Он заводит журнал, в котором впервые есть место не только правилам, но и человеческим историям."
bg bgLocomotive focusx=0.60 scale=1.04
show vit joy right
"КОНЦОВКА ВЕТКИ ВИТА: НОВЫЙ РЕГЛАМЕНТ."

# Кроссоверы ВИТ -> БРОК: отдельные сцены-передачи улик с возвратом в линию Вита.
scene vx01_vit_to_brock
bg bgLab focusx=0.60 scale=1.04
show brock joy right
brock: "Номер приказа совпадает с частотой импульса! Это не просто бумажная махинация — кто-то подключил команду списания к регулятору."
set labProof = labProof + 1
"Брок отдаёт тебе распечатку сигнала. Ты возвращаешься к Виту с техническим подтверждением."
goto v03_signature

scene vx02_vit_to_brock
bg bgLab focusx=0.60 scale=1.04
show brock joy right
brock: "Смотри на схему! Технический канал открывается только после ввода номера приказа. Значит, архивный ключ запускает механизм."
set labProof = labProof + 1
bg bgLab focusx=0.40 scale=1.04
show boris joy left
"Ты забираешь копию схемы и возвращаешься к расследованию Вита."
goto v05_hearing

# =============================================================
# ПОЛНОЦЕННАЯ ВЕТКА БРОКА. Все основные переходы остаются внутри неё.
# Кроссоверы дают архивную информацию Вита, но возвращают игрока в линию Брока.
scene b01_lab
bg bgLab focusx=0.60 scale=1.04
show brock angry right
brock: "Три коротких импульса, пауза, ещё три. Это не вибрация колёс. Кто-то разговаривает с регулятором!"
bg bgLab focusx=0.40 scale=1.04
show boris joy left
"В лаборатории пахнет мазутом и горячей медью. На крышке клапана выцарапан номер 4-Б."
menu
"Разобрать клапан вместе с Броком" -> b02_valve
"Сначала проверить питание и провода" -> b02_wires
"Позвать Грыма — он слышал шум ночью" -> b02_grym

scene b02_valve
set brockTrust = brockTrust + 2
bg bgLab focusx=0.40 scale=1.04
show boris sad left
"Под крышкой обнаруживается свежая металлическая стружка. Её оставили намеренно: она блокирует клапан после каждого третьего импульса."
menu
"Собрать измеритель сигнала" -> b03_measure
"Попросить Вита сверить номер 4-Б с архивами" -> bx01_brock_to_vit

scene b02_wires
bg bgLab focusx=0.40 scale=1.04
show boris joy left
"Проводка уходит под пол лаборатории. Один кабель новый, другой — старый, с маркировкой технического вагона."
set labProof = labProof + 1
menu
"Проследить кабель до тамбура" -> b03_cable
"Спросить Вита, кому принадлежит старый номер" -> bx01_brock_to_vit

scene b02_grym
bg bgDining focusx=0.60 scale=1.04
show grym joy right
grym: "Я слышал три щелчка после полуночи. А потом кто-то унёс из столовой две булки и ящик инструментов. Булки я бы заметил!"
menu
"Проверить служебный проход" -> b03_cable
"Вернуться в лабораторию и собрать измеритель" -> b03_measure

scene b03_measure
bg bgLab focusx=0.40 scale=1.04
show boris joy left
"Брок собирает измеритель из старого звонка, катушки и ложки Грыма. Прибор показывает, что импульс приходит перед каждой контрольной станцией."
set labProof = labProof + 1
bg bgLab focusx=0.60 scale=1.04
show brock angry right
brock: "Кто-то хочет, чтобы регулятор заглох ровно во время проверки. Это саботаж!"
menu
"Проверить прототип на малой мощности" -> b04_test
"Сверить импульсы с архивным расписанием Вита" -> bx02_brock_to_vit

scene b03_cable
bg bgVestibule focusx=0.40 scale=1.04
show boris sad left
"Кабель проходит за панелью служебного тамбура и заканчивается у старого реле. На нём — свежая печать деканата."
set labProof = labProof + 1
menu
"Снять реле и изучить его в лаборатории" -> b04_test
"Попросить Вита проверить печать" -> bx02_brock_to_vit

scene b04_test
bg bgLab focusx=0.40 scale=1.04
show boris angry left
"Измеритель вспыхивает. На экране появляется скрытый канал управления. Брок признаётся, что когда-то сам добавил в регулятор экспериментальный контакт, но чертёж пропал."
menu
"Не обвинять Брока и продолжить вместе" -> b05_trust
"Потребовать, чтобы он рассказал всё Виту" -> b05_confess

scene b05_trust
set brockTrust = brockTrust + 2
set loyalty = loyalty + 1
bg bgLab focusx=0.60 scale=1.04
show brock sad right
brock: "Спасибо. Я иногда путаю осторожность с паникой. Но сейчас я точно знаю: кто-то использует мой старый контакт."
goto b06_hidden_channel

scene b05_confess
set responsibility = responsibility + 2
bg bgLab focusx=0.60 scale=1.04
show vit angry right
vit: "Признание зафиксировано. Теперь нам необходимо установить, кто получил доступ к чертежу."
goto b06_hidden_channel

scene b06_hidden_channel
bg bgLab focusx=0.40 scale=1.04
show boris joy left
"Внутри реле обнаруживается жетон куратора. На обороте — номер кабинета декана и схема обходного контура."
set labProof = labProof + 1
menu
"Проверить кабинет декана" -> b07_dean_room
"Отключить канал немедленно" -> b07_shutdown
"Спросить Дикого гнома о старом контуре" -> b07_wild

scene b07_dean_room
bg bgDean focusx=0.60 scale=1.04
show dean thinking right
dean: "В рамках сложившейся ситуации чертежи могли быть переданы на техническую экспертизу. Кто именно их получил, мне неизвестно."
bg bgDean focusx=0.40 scale=1.04
show boris sad left
"В кабинете остаётся копоть от паяльника и пустой футляр для схем."
menu
"Вернуться и собрать обходной контур" -> b08_repair
"Попросить Вита проверить документы на передачу чертежа" -> bx03_brock_to_vit

scene b07_shutdown
bg bgVestibule focusx=0.40 scale=1.04
show boris angry left
"Ты и Брок отключаете реле. На несколько секунд поезд теряет тягу, но скрытый сигнал исчезает. Теперь нужен безопасный обходной контур."
set responsibility = responsibility + 1
menu
"Собрать новый контур" -> b08_repair
"Проверить, кто активировал реле, с помощью Вита" -> bx03_brock_to_vit

scene b07_wild
bg bgTunnel focusx=0.60 scale=1.04
show wildDwarf thinking right
wildDwarf: "Старый контур? Под полом, за третьей заклёпкой. Только не трогай красный провод — он кусается."
set wildHelp = wildHelp + 1
menu
"Попросить показать безопасный путь" -> b08_repair
"Проверить его слова по архивной схеме Вита" -> bx03_brock_to_vit

scene b08_repair
bg bgLab focusx=0.40 scale=1.04
show boris joy left
"Брок собирает обходной контур. Для настройки нужен точный порядок переключений. На старой схеме видны пометки неизвестного инженера."
menu
"Настроить по слуху и опыту Брока" -> b09_calibrate
"Попросить Вита рассчитать последовательность" -> bx04_brock_to_vit

scene b09_calibrate
bg bgLab focusx=0.40 scale=1.04
show boris sad left
"Контур запускается, но регулятор перегревается. Брок понимает, что скрытый канал связан с системой торможения поезда."
set labProof = labProof + 1
menu
"Сбросить давление вручную" -> b10_pressure
"Использовать помощь Дикого гнома" -> b10_wild_help

scene b10_pressure
bg bgVestibule focusx=0.40 scale=1.04
show boris sad left
"Ты удерживаешь рычаг, пока Брок меняет клапан. Пар обжигает перчатки, но давление стабилизируется."
set responsibility = responsibility + 2
goto b11_final_lab

scene b10_wild_help
bg bgTunnel focusx=0.60 scale=1.04
show wildDwarf excited right
wildDwarf: "У каждой машины есть сердце. Не бей по нему молотком. Слушай, когда оно стучит."
if wildHelp >= 1 -> b10_wild_help_confirmed
goto b10_wild_help_limited

scene b10_wild_help_confirmed
set labProof = labProof + 1
bg bgTunnel focusx=0.60 scale=1.04
show wildDwarf excited right
wildDwarf: "Ты уже приходил ко мне. Вот мои старые замеры — сверяй с ними."
set wildHelp = wildHelp + 1
bg bgTunnel focusx=0.60 scale=1.04
show wildDwarf joy right
"Отшельник показывает безопасный режим запуска. Регулятор перестаёт перегреваться."
goto b11_final_lab

scene b10_wild_help_limited
set wildHelp = wildHelp + 1
bg bgTunnel focusx=0.60 scale=1.04
show wildDwarf joy right
"Отшельник показывает безопасный режим запуска. Регулятор перестаёт перегреваться."
goto b11_final_lab


scene b11_final_lab
bg bgLab focusx=0.40 scale=1.04
show boris joy left
"Брок собирает все измерения и понимает, что саботаж был устроен не ради поломки. Остановка должна была заставить администрацию списать вагон и уничтожить старый регулятор."
menu
"Передать схему Машинисту-ректору" -> b12_ending_choice
"Оставить схему у себя и завершить эксперимент" -> b12_experiment_choice

scene b12_ending_choice
bg bgLocomotive focusx=0.60 scale=1.04
show rector strict right
rector: "Механизм можно починить. Но кто поручится, что завтра его снова не сломают?"
bg bgLocomotive focusx=0.40 scale=1.04
show boris joy left
"Технические улики — {labProof}, архивные — {archiveProof}. Доверие Брока — {brockTrust}, ответственность — {responsibility}, помощь Дикого гнома — {wildHelp}."
if (labProof >= 4 || (labProof >= 3 && archiveProof >= 1)) && (brockTrust >= 3 || responsibility >= 3 || wildHelp >= 2) -> b12_ending_choice_confirmed
goto b12_ending_choice_limited

scene b12_ending_choice_confirmed
bg bgLocomotive focusx=0.40 scale=1.04
show boris joy left
menu
"Передать все улики и попросить защитить вагон" -> b_ending_heart
"Предложить Броку стать главным инженером 4-Б" -> b_ending_engineer

scene b12_ending_choice_limited
bg bgLocomotive focusx=0.40 scale=1.04
show boris joy left
"Для защиты вагона нужны четыре технические улики (либо три и одна архивная), а также доверие Брока от 3, ответственность от 3 или помощь Дикого гнома от 2. Пока безопаснее открыть мастерскую."
menu
"Предложить Броку стать главным инженером 4-Б" -> b_ending_engineer


scene b12_experiment_choice
bg bgLab focusx=0.40 scale=1.04
show boris joy left
"Брок предлагает оставить обходной контур в лаборатории и превратить его в учебный стенд. Так студенты смогут изучать устройство поезда и замечать саботаж раньше."
"Технические улики — {labProof}, архивные — {archiveProof}. Доверие Брока — {brockTrust}, ответственность — {responsibility}, помощь Дикого гнома — {wildHelp}."
if (labProof >= 4 || (labProof >= 3 && archiveProof >= 1)) && (brockTrust >= 3 || responsibility >= 3 || wildHelp >= 2) -> b12_experiment_choice_confirmed
goto b12_experiment_choice_limited

scene b12_experiment_choice_confirmed
bg bgLab focusx=0.40 scale=1.04
show boris joy left
menu
"Передать работающий механизм Машинисту" -> b_ending_heart
"Запустить учебный стенд" -> b_ending_engineer

scene b12_experiment_choice_limited
bg bgLab focusx=0.40 scale=1.04
show boris joy left
"Для защиты вагона нужны четыре технические улики (либо три и одна архивная), а также доверие Брока от 3, ответственность от 3 или помощь Дикого гнома от 2. Пока безопаснее открыть мастерскую."
menu
"Запустить учебный стенд" -> b_ending_engineer


scene b_ending_heart
bg bgLocomotive focusx=0.40 scale=1.04
show boris joy left
"Брок передаёт Машинисту-ректору схему скрытого канала и доказательства саботажа. Регулятор восстановлен, вагон 4-Б получает защиту от повторного вмешательства. Брок впервые доверяет кому-то свою работу."
bg bgLocomotive focusx=0.60 scale=1.04
show rector joy right
"КОНЦОВКА ВЕТКИ БРОКА: СЕРДЦЕ ПОЕЗДА."

scene b_ending_engineer
bg bgLab focusx=0.40 scale=1.04
show boris joy left
"Лабораторию превращают в мастерскую по ремонту и исследованию Вуз-поезда. Брок становится её руководителем, а Борис — первым учеником. Теперь у 4-Б есть собственное техническое будущее."
bg bgLab focusx=0.60 scale=1.04
show brock joy right
"КОНЦОВКА ВЕТКИ БРОКА: НОВЫЙ ИНЖЕНЕР."

# Кроссоверы БРОК -> ВИТ: архивная справка и возврат в техническую линию.
scene bx01_brock_to_vit
bg bgArchive focusx=0.60 scale=1.04
show vit joy right
vit: "Номер 4-Б действительно относится к старому техническому вагону. В журнале есть отметка о передаче регулятора на экспертизу."
set archiveProof = archiveProof + 1
"Вит отдаёт тебе выписку. Ты возвращаешься к Броку с подтверждением."
goto b03_measure

scene bx02_brock_to_vit
bg bgArchive focusx=0.60 scale=1.04
show vit joy right
vit: "Время импульсов совпадает с изменённым расписанием. Кто-то заранее знал, когда пройдёт проверка."
set archiveProof = archiveProof + 1
"Вит заверяет копию расписания. Ты возвращаешься в лабораторию."
goto b04_test

scene bx03_brock_to_vit
bg bgArchive focusx=0.60 scale=1.04
show vit angry right
vit: "Передача чертежа не зарегистрирована. Это прямое нарушение. Я внесу запись в журнал и отдам тебе копию."
set archiveProof = archiveProof + 1
bg bgArchive focusx=0.40 scale=1.04
show boris sad left
"С копией Вита ты возвращаешься к техническому расследованию."
goto b08_repair

scene bx04_brock_to_vit
bg bgArchive focusx=0.60 scale=1.04
show vit joy right
vit: "Последовательность переключений указана в приложении к старому регламенту. Я могу прочитать её, если ты перестанешь крутить этот клапан."
set vitTrust = vitTrust + 1
"Вит диктует порядок запуска, и ты возвращаешься к калибровке."
goto b09_calibrate
`;
