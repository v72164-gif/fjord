// Course content: levels → units → words & sentences. Format per line: target(no)|ru|uk|en
window.LEVELS = [
{id:"A1",ru:"Начальный",uk:"Початковий",en:"Beginner",units:[
{no:"Hilsener",ru:"Приветствия",uk:"Привітання",en:"Greetings",g:"a1g1",
tip:{ru:"«Ha det» — сокращение от «ha det bra» (всего хорошего). «Vær så god» говорят, когда что-то даёте или зовёте к столу.",uk:"«Ha det» — скорочення від «ha det bra» (усього доброго). «Vær så god» кажуть, коли щось даєте або кличете до столу.",en:"“Ha det” is short for “ha det bra” (all the best). “Vær så god” is said when handing something over or inviting people to the table."},
w:`hei|привет|привіт|hi
god morgen|доброе утро|добрий ранок|good morning
god kveld|добрый вечер|добрий вечір|good evening
ha det|пока|бувай|bye
takk|спасибо|дякую|thanks
tusen takk|большое спасибо|щиро дякую|thank you very much
vær så god|пожалуйста (вот, держите)|будь ласка (ось, прошу)|here you go
unnskyld|извините|вибачте|excuse me
ja|да|так|yes
nei|нет|ні|no
hva heter du?|как тебя зовут?|як тебе звати?|what is your name?
jeg heter|меня зовут|мене звати|my name is
hyggelig å møte deg|приятно познакомиться|приємно познайомитися|nice to meet you
hvordan har du det?|как дела?|як справи?|how are you?`,
s:`Hei! Jeg heter Anna.|Привет! Меня зовут Анна.|Привіт! Мене звати Анна.|Hi! My name is Anna.
Hvordan har du det? Bra, takk.|Как дела? Хорошо, спасибо.|Як справи? Добре, дякую.|How are you? Fine, thanks.
Jeg kommer fra Ukraina.|Я из Украины.|Я з України.|I come from Ukraine.`},
{no:"Familie",ru:"Семья",uk:"Родина",en:"Family",g:"a1g2",
tip:{ru:"У норвежских существительных три рода: en (мужской), ei (женский), et (средний). В букмоле вместо ei можно всегда сказать en.",uk:"Норвезькі іменники мають три роди: en (чоловічий), ei (жіночий), et (середній). У букмолі замість ei завжди можна сказати en.",en:"Norwegian nouns have three genders: en (masculine), ei (feminine), et (neuter). In Bokmål you can always use en instead of ei."},
w:`en mor|мама, мать|мама, мати|mother
en far|папа, отец|тато, батько|father
en bror|брат|брат|brother
ei søster|сестра|сестра|sister
et barn|ребёнок|дитина|child
en sønn|сын|син|son
ei datter|дочь|донька|daughter
foreldre|родители|батьки|parents
besteforeldre|бабушка и дедушка|бабуся й дідусь|grandparents
en mann|мужчина; муж|чоловік|man; husband
ei kone|жена|дружина|wife
en familie|семья|родина|family
en venn|друг|друг|friend
gift|женат / замужем|одружений / заміжня|married`,
s:`Jeg har en bror og ei søster.|У меня есть брат и сестра.|У мене є брат і сестра.|I have a brother and a sister.
Barna mine heter Ola og Kari.|Моих детей зовут Ула и Кари.|Моїх дітей звати Ула і Карі.|My children are called Ola and Kari.
Er du gift?|Ты женат (замужем)?|Ти одружений (заміжня)?|Are you married?`},
{no:"Tall",ru:"Числа",uk:"Числа",en:"Numbers",g:"a1g3",
tip:{ru:"21 говорят двумя способами: «tjueen» (современно) и «en og tjue» (по-старому). 7 — «sju», в старых текстах «syv».",uk:"21 кажуть двома способами: «tjueen» (сучасно) та «en og tjue» (по-старому). 7 — «sju», у старих текстах «syv».",en:"21 can be “tjueen” (modern) or “en og tjue” (old style). 7 is “sju”, in older texts “syv”."},
w:`null|ноль|нуль|zero
en|один|один|one
to|два|два|two
tre|три|три|three
fire|четыре|чотири|four
fem|пять|п'ять|five
seks|шесть|шість|six
sju|семь|сім|seven
åtte|восемь|вісім|eight
ni|девять|дев'ять|nine
ti|десять|десять|ten
tjue|двадцать|двадцять|twenty
hundre|сто|сто|hundred
hvor gammel er du?|сколько тебе лет?|скільки тобі років?|how old are you?`,
s:`Jeg er tretti år gammel.|Мне тридцать лет.|Мені тридцять років.|I am thirty years old.
Hun har to barn.|У неё двое детей.|У неї двоє дітей.|She has two children.
Det koster femti kroner.|Это стоит пятьдесят крон.|Це коштує п'ятдесят крон.|It costs fifty kroner.`},
{no:"Mat og drikke",ru:"Еда и напитки",uk:"Їжа та напої",en:"Food and drink",g:"a1g3",
tip:{ru:"«Middag» — главная горячая еда дня, норвежцы едят её около 16–17 часов. Неисчисляемые слова (melk, vann, kaffe) обычно без артикля.",uk:"«Middag» — головна гаряча їжа дня, норвежці їдять її близько 16–17 години. Незлічувані слова (melk, vann, kaffe) зазвичай без артикля.",en:"“Middag” is the main hot meal, eaten around 4–5 pm. Uncountable nouns (melk, vann, kaffe) usually take no article."},
w:`et brød|хлеб|хліб|bread
en ost|сыр|сир|cheese
melk|молоко|молоко|milk
vann|вода|вода|water
kaffe|кофе|кава|coffee
te|чай|чай|tea
et egg|яйцо|яйце|egg
et eple|яблоко|яблуко|apple
fisk|рыба|риба|fish
kjøtt|мясо|м'ясо|meat
frokost|завтрак|сніданок|breakfast
middag|обед (главная еда дня)|обід (головна їжа дня)|dinner
å spise|есть, кушать|їсти|to eat
å drikke|пить|пити|to drink
sulten|голодный|голодний|hungry`,
s:`Jeg spiser brød med ost til frokost.|Я ем хлеб с сыром на завтрак.|Я їм хліб із сиром на сніданок.|I eat bread with cheese for breakfast.
Vil du ha kaffe eller te?|Хочешь кофе или чай?|Хочеш кави чи чаю?|Do you want coffee or tea?
Vi spiser middag klokka fem.|Мы обедаем в пять часов.|Ми обідаємо о п'ятій.|We eat dinner at five o'clock.`},
{no:"Hjemme",ru:"Дом",uk:"Дім",en:"At home",g:"a1g2",
tip:{ru:"Определённость выражается окончанием: et hus → huset (дом → этот дом), en leilighet → leiligheten, ei seng → senga.",uk:"Означеність передається закінченням: et hus → huset (будинок → цей будинок), en leilighet → leiligheten, ei seng → senga.",en:"Definiteness is an ending: et hus → huset (a house → the house), en leilighet → leiligheten, ei seng → senga."},
w:`et hus|дом|будинок|house
en leilighet|квартира|квартира|apartment
et rom|комната|кімната|room
et kjøkken|кухня|кухня|kitchen
et bad|ванная|ванна кімната|bathroom
et soverom|спальня|спальня|bedroom
ei seng|кровать|ліжко|bed
et bord|стол|стіл|table
en stol|стул|стілець|chair
en dør|дверь|двері|door
et vindu|окно|вікно|window
å bo|жить (проживать)|жити (мешкати)|to live
en nøkkel|ключ|ключ|key
stor|большой|великий|big
liten|маленький|маленький|small`,
s:`Jeg bor i en liten leilighet i Oslo.|Я живу в маленькой квартире в Осло.|Я живу в маленькій квартирі в Осло.|I live in a small apartment in Oslo.
Kjøkkenet er stort og lyst.|Кухня большая и светлая.|Кухня велика й світла.|The kitchen is big and bright.
Hvor er nøkkelen?|Где ключ?|Де ключ?|Where is the key?`},
{no:"Dager og tid",ru:"Дни и время",uk:"Дні та час",en:"Days and time",g:"a1g3",
tip:{ru:"Дни недели пишутся с маленькой буквы. «Halv tre» = 2:30 (половина третьего — как по-русски!). Если предложение начинается с «I dag», глагол встаёт вторым: I dag er det…",uk:"Дні тижня пишуться з малої літери. «Halv tre» = 2:30 (пів на третю — як українською!). Якщо речення починається з «I dag», дієслово стає другим: I dag er det…",en:"Days are lowercase. “Halv tre” = 2:30 (half to three). If a sentence starts with “I dag”, the verb comes second: I dag er det…"},
w:`mandag|понедельник|понеділок|Monday
tirsdag|вторник|вівторок|Tuesday
onsdag|среда|середа|Wednesday
torsdag|четверг|четвер|Thursday
fredag|пятница|п'ятниця|Friday
lørdag|суббота|субота|Saturday
søndag|воскресенье|неділя|Sunday
i dag|сегодня|сьогодні|today
i morgen|завтра|завтра|tomorrow
i går|вчера|учора|yesterday
ei uke|неделя|тиждень|week
en time|час|година|hour
hva er klokka?|который час?|котра година?|what time is it?
halv tre|половина третьего (2:30)|пів на третю (2:30)|half past two`,
s:`I dag er det fredag.|Сегодня пятница.|Сьогодні п'ятниця.|Today is Friday.
Klokka er halv tre.|Сейчас половина третьего.|Зараз пів на третю.|It is half past two.
På lørdag går vi på kino.|В субботу мы идём в кино.|У суботу ми йдемо в кіно.|On Saturday we are going to the cinema.`}
]},
{id:"A2",ru:"Элементарный",uk:"Елементарний",en:"Elementary",units:[
{no:"Jobb og studier",ru:"Работа и учёба",uk:"Робота й навчання",en:"Work and study",g:"a2g1",
tip:{ru:"Прошедшее время слабых глаголов: søke → søkte, jobbe → jobbet. «På jobb» — на работе, «på jobben» — на этой (моей) работе.",uk:"Минулий час слабких дієслів: søke → søkte, jobbe → jobbet. «På jobb» — на роботі, «på jobben» — на цій (моїй) роботі.",en:"Past tense of weak verbs: søke → søkte, jobbe → jobbet. “På jobb” = at work."},
w:`en jobb|работа|робота|job
å jobbe|работать|працювати|to work
en kollega|коллега|колега|colleague
en sjef|начальник|начальник|boss
et kontor|офис|офіс|office
en lønn|зарплата|зарплата|salary
et møte|встреча, совещание|зустріч, нарада|meeting
å søke på jobb|подавать заявку на работу|подаватися на роботу|to apply for a job
en søknad|заявление, заявка|заява|application
en CV|резюме|резюме|CV
heltid|полный рабочий день|повний робочий день|full-time
deltid|неполный рабочий день|неповний робочий день|part-time
å studere|учиться (в вузе)|навчатися (у виші)|to study
et kurs|курс|курс|course`,
s:`Jeg jobber deltid på et hotell.|Я работаю на полставки в отеле.|Я працюю неповний день у готелі.|I work part-time at a hotel.
Hun søkte på jobben i går.|Она подала заявку на эту работу вчера.|Вона подалася на цю роботу вчора.|She applied for the job yesterday.
Vi har møte klokka ni.|У нас совещание в девять.|У нас нарада о дев'ятій.|We have a meeting at nine.`},
{no:"By og transport",ru:"Город и транспорт",uk:"Місто й транспорт",en:"City and transport",g:"a2g1",
tip:{ru:"«Å gå» — идти пешком, «å kjøre» — ехать на транспорте или за рулём. «Å ta bussen» — поехать на автобусе.",uk:"«Å gå» — іти пішки, «å kjøre» — їхати транспортом або за кермом. «Å ta bussen» — поїхати автобусом.",en:"“Å gå” = to walk, “å kjøre” = to drive/ride. “Å ta bussen” = to take the bus."},
w:`en buss|автобус|автобус|bus
et tog|поезд|потяг|train
en trikk|трамвай|трамвай|tram
en T-bane|метро|метро|metro
en stasjon|станция|станція|station
en billett|билет|квиток|ticket
en flyplass|аэропорт|аеропорт|airport
å kjøre|ехать; водить машину|їхати; водити машину|to drive
å gå|идти|іти|to walk, go
å reise|путешествовать, ехать|подорожувати, їхати|to travel
til venstre|налево|ліворуч|to the left
til høyre|направо|праворуч|to the right
rett fram|прямо|прямо|straight ahead
langt|далеко|далеко|far
i nærheten|рядом|поблизу|nearby`,
s:`Unnskyld, hvor er stasjonen?|Извините, где станция?|Вибачте, де станція?|Excuse me, where is the station?
Gå rett fram og ta til venstre.|Идите прямо и поверните налево.|Ідіть прямо й поверніть ліворуч.|Go straight ahead and turn left.
Jeg tok bussen til jobben.|Я поехал на работу на автобусе.|Я поїхав на роботу автобусом.|I took the bus to work.`},
{no:"I butikken",ru:"В магазине",uk:"У магазині",en:"Shopping",g:"a2g2",
tip:{ru:"Прилагательное согласуется с существительным: en dyr jakke, et dyrt skjerf, dyre sko. «Denne» (этот) — для en/ei, «dette» — для et, «disse» — мн. число.",uk:"Прикметник узгоджується з іменником: en dyr jakke, et dyrt skjerf, dyre sko. «Denne» (цей) — для en/ei, «dette» — для et, «disse» — множина.",en:"Adjectives agree: en dyr jakke, et dyrt skjerf, dyre sko. “Denne” (this) for en/ei, “dette” for et, “disse” plural."},
w:`en butikk|магазин|магазин|shop
å kjøpe|покупать|купувати|to buy
å betale|платить|платити|to pay
hvor mye koster det?|сколько это стоит?|скільки це коштує?|how much does it cost?
billig|дешёвый|дешевий|cheap
dyr|дорогой|дорогий|expensive
ei jakke|куртка|куртка|jacket
en genser|свитер|светр|sweater
en bukse|брюки|штани|trousers
sko|обувь, ботинки|взуття, черевики|shoes
en størrelse|размер|розмір|size
å prøve|примерять, пробовать|приміряти, пробувати|to try
et tilbud|скидка, спецпредложение|знижка, пропозиція|offer, sale
kassen|касса|каса|checkout`,
s:`Kan jeg prøve denne genseren?|Можно примерить этот свитер?|Можна приміряти цей светр?|Can I try on this sweater?
Jakka er for dyr.|Куртка слишком дорогая.|Куртка надто дорога.|The jacket is too expensive.
Jeg betaler med kort.|Я заплачу картой.|Я заплачу карткою.|I'll pay by card.`},
{no:"Helse og kropp",ru:"Здоровье и тело",uk:"Здоров'я і тіло",en:"Health and body",g:"a2g3",
tip:{ru:"Боль: «Jeg har vondt i + часть тела» (у меня болит…). После модальных глаголов (må, kan, skal) инфинитив без «å»: Du må gå.",uk:"Біль: «Jeg har vondt i + частина тіла» (у мене болить…). Після модальних дієслів (må, kan, skal) інфінітив без «å»: Du må gå.",en:"Pain: “Jeg har vondt i + body part”. After modal verbs (må, kan, skal) the infinitive has no “å”: Du må gå."},
w:`et hode|голова|голова|head
en mage|живот|живіт|stomach
en rygg|спина|спина|back
en arm|рука|рука|arm
et bein|нога|нога|leg
en hals|горло|горло|throat
syk|больной|хворий|ill
frisk|здоровый|здоровий|healthy
å ha vondt i|болит (что-то)|болить (щось)|to have a pain in
en lege|врач|лікар|doctor
et apotek|аптека|аптека|pharmacy
feber|температура|температура|fever
en tablett|таблетка|таблетка|pill
å hvile|отдыхать|відпочивати|to rest`,
s:`Jeg har vondt i hodet.|У меня болит голова.|У мене болить голова.|I have a headache.
Hun er syk og blir hjemme i dag.|Она болеет и сегодня остаётся дома.|Вона хворіє й сьогодні залишається вдома.|She is ill and stays home today.
Du må gå til legen.|Тебе нужно сходить к врачу.|Тобі треба піти до лікаря.|You must go to the doctor.`},
{no:"Fritid og vær",ru:"Досуг и погода",uk:"Дозвілля й погода",en:"Free time and weather",g:"a2g1",
tip:{ru:"Погода описывается через «det»: det regner, det snør, det er kaldt. Норвежская мудрость: «Det finnes ikke dårlig vær, bare dårlige klær» — нет плохой погоды, есть плохая одежда.",uk:"Погоду описують через «det»: det regner, det snør, det er kaldt. Норвезька мудрість: «Det finnes ikke dårlig vær, bare dårlige klær» — немає поганої погоди, є поганий одяг.",en:"Weather uses “det”: det regner, det snør, det er kaldt. Saying: “There's no bad weather, only bad clothes.”"},
w:`å gå på tur|гулять, ходить в поход|гуляти, ходити в похід|to go for a hike
å gå på ski|кататься на лыжах|кататися на лижах|to ski
et fjell|гора|гора|mountain
ei helg|выходные|вихідні|weekend
sol|солнце|сонце|sun
regn|дождь|дощ|rain
snø|снег|сніг|snow
vind|ветер|вітер|wind
kaldt|холодно|холодно|cold
varmt|тепло, жарко|тепло, спекотно|warm
det regner|идёт дождь|іде дощ|it is raining
å lese|читать|читати|to read
å trene|тренироваться|тренуватися|to work out
en hobby|хобби|хобі|hobby`,
s:`I helgen gikk vi på tur i fjellet.|На выходных мы ходили в поход в горы.|На вихідних ми ходили в похід у гори.|At the weekend we went hiking in the mountains.
Det snør og er kaldt ute.|Идёт снег, на улице холодно.|Іде сніг, надворі холодно.|It's snowing and cold outside.
Hva liker du å gjøre på fritiden?|Что ты любишь делать в свободное время?|Що ти любиш робити у вільний час?|What do you like to do in your free time?`},
{no:"Følelser",ru:"Чувства",uk:"Почуття",en:"Feelings",g:"a2g2",
tip:{ru:"«Flink til å …» — хорошо уметь что-то: Hun er flink til å lage mat. Во множественном числе прилагательные получают -e: glade barn.",uk:"«Flink til å …» — добре вміти щось: Hun er flink til å lage mat. У множині прикметники отримують -e: glade barn.",en:"“Flink til å …” = good at doing something. Plural adjectives take -e: glade barn."},
w:`glad|радостный, довольный|радісний, задоволений|happy
trist|грустный|сумний|sad
sliten|усталый|втомлений|tired
redd|испуганный|наляканий|afraid
sint|злой, сердитый|злий, сердитий|angry
nervøs|нервный|знервований|nervous
lei seg|расстроенный|засмучений|upset, sorry
flink|способный, молодец|здібний, молодець|clever, good at
morsom|смешной, весёлый|смішний, веселий|funny
snill|добрый|добрий|kind
kjedelig|скучный|нудний|boring
spennende|захватывающий|захопливий|exciting
fornøyd|довольный|задоволений|satisfied
overrasket|удивлённый|здивований|surprised`,
s:`Jeg er sliten etter jobben.|Я устал после работы.|Я втомився після роботи.|I am tired after work.
Hun er veldig flink til å lage mat.|Она очень хорошо готовит.|Вона дуже добре готує.|She is very good at cooking.
Filmen var kjedelig, men boka var spennende.|Фильм был скучным, а книга — захватывающей.|Фільм був нудний, а книжка — захоплива.|The film was boring, but the book was exciting.`}
]},
{id:"B1",ru:"Средний",uk:"Середній",en:"Intermediate",units:[
{no:"Arbeidsliv",ru:"Трудовая жизнь",uk:"Трудове життя",en:"Working life",g:"b1g1",
tip:{ru:"Норвежский любит сложные слова: arbeid + s + giver = arbeidsgiver. Род определяется последней частью: et arbeidsmiljø (потому что et miljø).",uk:"Норвезька любить складні слова: arbeid + s + giver = arbeidsgiver. Рід визначає остання частина: et arbeidsmiljø (бо et miljø).",en:"Norwegian loves compounds: arbeid + s + giver = arbeidsgiver. The last part decides gender: et arbeidsmiljø (because et miljø)."},
w:`en arbeidsgiver|работодатель|роботодавець|employer
en arbeidstaker|работник|працівник|employee
en stilling|должность|посада|position
en arbeidskontrakt|трудовой договор|трудовий договір|employment contract
overtid|сверхурочные|понаднормова робота|overtime
ferie|отпуск|відпустка|holiday
en sykmelding|больничный лист|лікарняний|sick note
å si opp|уволиться; уволить|звільнитися; звільнити|to resign; to dismiss
en oppsigelsestid|срок уведомления об увольнении|строк попередження про звільнення|notice period
en fagforening|профсоюз|профспілка|trade union
erfaring|опыт|досвід|experience
en prøvetid|испытательный срок|випробувальний термін|probation period
å ansette|нанимать|наймати|to hire
et arbeidsmiljø|рабочая атмосфера|робоча атмосфера|working environment`,
s:`Jeg har tre måneders oppsigelsestid.|У меня срок уведомления — три месяца.|У мене строк попередження — три місяці.|I have a three-month notice period.
Hun ble ansatt fordi hun hadde mye erfaring.|Её наняли, потому что у неё был большой опыт.|Її найняли, бо вона мала великий досвід.|She was hired because she had a lot of experience.
Arbeidsmiljøet her er veldig godt.|Рабочая атмосфера здесь очень хорошая.|Робоча атмосфера тут дуже добра.|The working environment here is very good.`},
{no:"Bolig",ru:"Жильё",uk:"Житло",en:"Housing",g:"b1g1",
tip:{ru:"Если предложение начинается с придаточного (Hvis…), в главной части глагол идёт сразу: Hvis du vil, KAN du komme.",uk:"Якщо речення починається з підрядного (Hvis…), у головній частині дієслово йде одразу: Hvis du vil, KAN du komme.",en:"If a sentence starts with a subordinate clause (Hvis…), the main verb comes right after: Hvis du vil, KAN du komme."},
w:`å leie|снимать (жильё)|орендувати|to rent
husleie|квартплата|орендна плата|rent
et depositum|залог|застава|deposit
en utleier|арендодатель|орендодавець|landlord
en leietaker|арендатор|орендар|tenant
strøm|электричество|електрика|electricity
å flytte|переезжать|переїжджати|to move
en nabo|сосед|сусід|neighbour
en eiendomsmegler|риелтор|рієлтор|estate agent
et boliglån|ипотека|іпотека|mortgage
å pusse opp|делать ремонт|робити ремонт|to renovate
en visning|показ квартиры|показ житла|viewing
møblert|меблированный|мебльований|furnished
en boligannonse|объявление о жилье|оголошення про житло|housing ad`,
s:`Husleia er tolv tusen kroner i måneden, inkludert strøm.|Квартплата — двенадцать тысяч крон в месяц, включая электричество.|Орендна плата — дванадцять тисяч крон на місяць, включно з електрикою.|The rent is twelve thousand kroner a month, including electricity.
Vi skal flytte neste måned.|Мы переезжаем в следующем месяце.|Ми переїжджаємо наступного місяця.|We are moving next month.
Hvis du vil se leiligheten, kan du komme på visning.|Если хотите посмотреть квартиру, приходите на показ.|Якщо хочете подивитися квартиру, приходьте на показ.|If you want to see the apartment, you can come to the viewing.`},
{no:"Samfunn",ru:"Общество",uk:"Суспільство",en:"Society",g:"b1g2",
tip:{ru:"«Dugnad» — норвежская традиция: соседи вместе бесплатно убирают двор или ремонтируют что-то. Отказываться не принято!",uk:"«Dugnad» — норвезька традиція: сусіди разом безкоштовно прибирають двір чи щось ремонтують. Відмовлятися не прийнято!",en:"“Dugnad” is a Norwegian tradition: neighbours do unpaid shared work together. Skipping it is frowned upon!"},
w:`en kommune|муниципалитет, коммуна|муніципалітет, комуна|municipality
et fylke|губерния, область|фюльке, область|county
skatt|налог|податок|tax
et valg|выборы; выбор|вибори; вибір|election; choice
å stemme|голосовать|голосувати|to vote
en rettighet|право|право|right
en plikt|обязанность|обов'язок|duty
offentlig|государственный, общественный|державний, громадський|public
frivillig|добровольный|добровільний|voluntary
en dugnad|субботник, совместная работа|толока, спільна праця|community work day
et personnummer|персональный номер|персональний номер|national ID number
en søknad om|заявление на|заява на|an application for
likestilling|равноправие|рівноправність|equality
et borettslag|жилищный кооператив|житловий кооператив|housing cooperative`,
s:`Alle som bor i Norge, må betale skatt.|Все, кто живёт в Норвегии, должны платить налоги.|Усі, хто живе в Норвегії, мусять платити податки.|Everyone who lives in Norway must pay tax.
På lørdag er det dugnad i borettslaget.|В субботу в жилищном кооперативе субботник.|У суботу в житловому кооперативі толока.|On Saturday there's a community work day in the housing cooperative.
Jeg har rett til å stemme ved kommunevalget.|Я имею право голосовать на муниципальных выборах.|Я маю право голосувати на муніципальних виборах.|I have the right to vote in the local election.`},
{no:"Natur og miljø",ru:"Природа и экология",uk:"Природа й довкілля",en:"Nature and environment",g:"b1g3",
tip:{ru:"«Allemannsretten» позволяет любому гулять и ставить палатку на природе, даже на частной земле (вдали от домов).",uk:"«Allemannsretten» дозволяє будь-кому гуляти й ставити намет на природі, навіть на приватній землі (подалі від будинків).",en:"“Allemannsretten” lets anyone walk and camp in nature, even on private land (away from houses)."},
w:`miljø|окружающая среда|довкілля|environment
klima|климат|клімат|climate
forurensning|загрязнение|забруднення|pollution
å kildesortere|сортировать мусор|сортувати сміття|to sort waste
å gjenvinne|перерабатывать|переробляти|to recycle
fornybar energi|возобновляемая энергия|відновлювана енергія|renewable energy
et utslipp|выброс|викид|emission
bærekraftig|устойчивый, экологичный|сталий|sustainable
en fjord|фьорд|фіорд|fjord
en skog|лес|ліс|forest
allemannsretten|право свободного доступа к природе|право вільного доступу до природи|right to roam
å verne|охранять|охороняти|to protect
en nasjonalpark|национальный парк|національний парк|national park
matavfall|пищевые отходы|харчові відходи|food waste`,
s:`I Norge kildesorterer vi plast, papir og matavfall.|В Норвегии мы сортируем пластик, бумагу и пищевые отходы.|У Норвегії ми сортуємо пластик, папір і харчові відходи.|In Norway we sort plastic, paper and food waste.
Allemannsretten gir alle rett til å gå fritt i naturen.|Право свободного доступа даёт всем право свободно ходить по природе.|Право вільного доступу дає всім право вільно ходити природою.|The right to roam gives everyone the right to walk freely in nature.
Vi må redusere utslippene.|Нам нужно сократить выбросы.|Нам треба скоротити викиди.|We must reduce emissions.`},
{no:"Meninger",ru:"Мнения и спор",uk:"Думки й дискусія",en:"Opinions",g:"b1g1",
tip:{ru:"Слова-связки в начале предложения (Derfor, Likevel, Dessuten) двигают глагол на второе место: Derfor BØR vi vente.",uk:"Слова-зв'язки на початку речення (Derfor, Likevel, Dessuten) ставлять дієслово на друге місце: Derfor BØR vi vente.",en:"Linking adverbs at the start (Derfor, Likevel, Dessuten) push the verb into second place: Derfor BØR vi vente."},
w:`en mening|мнение|думка|opinion
å være enig|соглашаться|погоджуватися|to agree
å være uenig|не соглашаться|не погоджуватися|to disagree
å foreslå|предлагать|пропонувати|to suggest
et forslag|предложение|пропозиція|proposal
å forklare|объяснять|пояснювати|to explain
å diskutere|обсуждать|обговорювати|to discuss
egentlig|вообще-то, на самом деле|насправді|actually
dessuten|кроме того|крім того|besides
derfor|поэтому|тому|therefore
likevel|всё же, тем не менее|усе ж, проте|nevertheless
å bestemme seg|принимать решение|ухвалювати рішення|to decide
etter min mening|по моему мнению|на мою думку|in my opinion
kanskje|может быть|можливо|maybe`,
s:`Etter min mening bør vi vente.|По-моему, нам стоит подождать.|На мою думку, нам варто почекати.|In my opinion we should wait.
Jeg er ikke enig med deg, men jeg forstår hva du mener.|Я не согласен с тобой, но понимаю, что ты имеешь в виду.|Я не згоден із тобою, але розумію, що ти маєш на увазі.|I don't agree with you, but I understand what you mean.
Det regnet, men vi gikk likevel på tur.|Шёл дождь, но мы всё же пошли гулять.|Ішов дощ, але ми все ж пішли гуляти.|It was raining, but we went for a walk anyway.`},
{no:"Helsevesen",ru:"Здравоохранение",uk:"Охорона здоров'я",en:"Healthcare",g:"b1g2",
tip:{ru:"Ложный друг: «en time» — это и «час», и «запись к врачу». 113 — скорая при угрозе жизни, 116 117 — дежурная клиника (legevakt).",uk:"Хибний друг: «en time» — це і «година», і «запис до лікаря». 113 — швидка при загрозі життю, 116 117 — чергова клініка (legevakt).",en:"False friend: “en time” means both “hour” and “appointment”. 113 is the ambulance; 116 117 is the out-of-hours clinic (legevakt)."},
w:`en fastlege|семейный врач|сімейний лікар|regular GP
en legetime|приём у врача|прийом у лікаря|doctor's appointment
å bestille time|записаться на приём|записатися на прийом|to book an appointment
en henvisning|направление|направлення|referral
en resept|рецепт|рецепт|prescription
et sykehus|больница|лікарня|hospital
legevakten|дежурная клиника|чергова клініка|out-of-hours clinic
en behandling|лечение|лікування|treatment
et symptom|симптом|симптом|symptom
en egenandel|доплата (своя доля)|доплата (власна частка)|co-payment
en tannlege|стоматолог|стоматолог|dentist
en vaksine|вакцина|вакцина|vaccine
å undersøke|обследовать|обстежувати|to examine
en sykepleier|медсестра, медбрат|медсестра, медбрат|nurse`,
s:`Jeg vil gjerne bestille time hos fastlegen.|Я хотел бы записаться на приём к семейному врачу.|Я хотів би записатися на прийом до сімейного лікаря.|I'd like to book an appointment with my GP.
Legen ga meg en henvisning til sykehuset.|Врач дал мне направление в больницу.|Лікар дав мені направлення до лікарні.|The doctor gave me a referral to the hospital.
Ring legevakten hvis det er akutt.|Звоните в дежурную клинику, если это срочно.|Телефонуйте до чергової клініки, якщо це терміново.|Call the out-of-hours clinic if it's urgent.`}
]},
{id:"B2",ru:"Выше среднего",uk:"Вище середнього",en:"Upper intermediate",units:[
{no:"Medier",ru:"СМИ и новости",uk:"ЗМІ та новини",en:"Media and news",g:"b2g1",
tip:{ru:"«Man» — обобщённое «ты/люди»: Man bør sjekke kilden (стоит проверять источник). Пассив с bli: saken ble framstilt (дело было представлено).",uk:"«Man» — узагальнене «ти/люди»: Man bør sjekke kilden (варто перевіряти джерело). Пасив із bli: saken ble framstilt (справу було подано).",en:"“Man” is the generic “one/you”. Bli-passive: saken ble framstilt (the case was portrayed)."},
w:`en kilde|источник|джерело|source
en overskrift|заголовок|заголовок|headline
en påstand|утверждение|твердження|claim
troverdig|достоверный|достовірний|credible
å påvirke|влиять|впливати|to influence
ytringsfrihet|свобода слова|свобода слова|freedom of speech
en debatt|дебаты|дебати|debate
et innlegg|колонка, пост|допис, колонка|op-ed, post
å avsløre|разоблачать|викривати|to expose
en kritiker|критик|критик|critic
å framstille|изображать, представлять|зображати, подавати|to portray
objektiv|объективный|об'єктивний|objective
feilinformasjon|дезинформация|дезінформація|misinformation
pressen|пресса|преса|the press`,
s:`Det er viktig å sjekke kilden før man deler en nyhet.|Важно проверить источник, прежде чем делиться новостью.|Важливо перевірити джерело, перш ніж ділитися новиною.|It's important to check the source before sharing news.
Saken ble framstilt på en ensidig måte.|Дело было представлено однобоко.|Справу було подано однобоко.|The case was portrayed in a one-sided way.
Ytringsfrihet er en grunnleggende rettighet.|Свобода слова — основное право.|Свобода слова — основоположне право.|Freedom of speech is a fundamental right.`},
{no:"Økonomi",ru:"Экономика",uk:"Економіка",en:"Economy",g:"b2g1",
tip:{ru:"S-пассив часто в официальных текстах: finansieres (финансируется), betales (оплачивается). «Sette opp renten» — поднять ставку, «sette ned» — снизить.",uk:"S-пасив часто в офіційних текстах: finansieres (фінансується), betales (оплачується). «Sette opp renten» — підвищити ставку, «sette ned» — знизити.",en:"The s-passive is common in formal texts: finansieres, betales. “Sette opp renten” = raise the rate, “sette ned” = lower it."},
w:`inflasjon|инфляция|інфляція|inflation
en rente|процентная ставка|відсоткова ставка|interest rate
et budsjett|бюджет|бюджет|budget
å investere|инвестировать|інвестувати|to invest
en aksje|акция|акція|share
arbeidsledighet|безработица|безробіття|unemployment
velferdsstaten|государство благосостояния|держава добробуту|the welfare state
en avgift|сбор, пошлина|збір, мито|fee, duty
gjeld|долг|борг|debt
lønnsom|прибыльный|прибутковий|profitable
å øke|расти, увеличивать|зростати, збільшувати|to increase
å synke|снижаться|знижуватися|to decrease
en vekst|рост|зростання|growth
kostnader|расходы|витрати|costs`,
s:`Norges Bank har satt opp renten igjen.|Норвежский банк снова повысил ставку.|Норвезький банк знову підвищив ставку.|Norges Bank has raised the interest rate again.
Prisene har økt mer enn lønningene.|Цены выросли сильнее, чем зарплаты.|Ціни зросли більше, ніж зарплати.|Prices have increased more than wages.
Velferdsstaten finansieres gjennom skatter og avgifter.|Государство благосостояния финансируется за счёт налогов и сборов.|Державу добробуту фінансують за рахунок податків і зборів.|The welfare state is financed through taxes and duties.`},
{no:"Utdanning og karriere",ru:"Образование и карьера",uk:"Освіта та кар'єра",en:"Education and career",g:"b2g1",
tip:{ru:"Модальный глагол + пассивный инфинитив: må godkjennes (должно быть одобрено), kan søkes (можно подать).",uk:"Модальне дієслово + пасивний інфінітив: må godkjennes (має бути схвалено), kan søkes (можна подати).",en:"Modal + passive infinitive: må godkjennes (must be approved), kan søkes (can be applied for)."},
w:`høyere utdanning|высшее образование|вища освіта|higher education
en grad|степень|ступінь|degree
et fagbrev|свидетельство о профессии|свідоцтво про фах|trade certificate
kompetanse|компетенция|компетентність|competence
en utfordring|вызов, трудность|виклик, складність|challenge
å oppnå|достигать|досягати|to achieve
ansvar|ответственность|відповідальність|responsibility
et jobbintervju|собеседование|співбесіда|job interview
å godkjenne|признавать, одобрять|визнавати, схвалювати|to approve
en veileder|наставник|наставник|supervisor
å videreutdanne seg|повышать квалификацию|підвищувати кваліфікацію|to get further education
en arbeidsoppgave|рабочая задача|робоче завдання|work task
selvstendig|самостоятельный|самостійний|independent
å ta initiativ|проявлять инициативу|виявляти ініціативу|to take initiative`,
s:`Utdanningen min må godkjennes i Norge.|Моё образование должно быть признано в Норвегии.|Мою освіту мають визнати в Норвегії.|My education must be recognised in Norway.
Hun liker å jobbe selvstendig og ta initiativ.|Ей нравится работать самостоятельно и проявлять инициативу.|Їй подобається працювати самостійно й виявляти ініціативу.|She likes working independently and taking initiative.
Den største utfordringen var språket.|Самой большой трудностью был язык.|Найбільшою складністю була мова.|The biggest challenge was the language.`},
{no:"Kultur og identitet",ru:"Культура и идентичность",uk:"Культура й ідентичність",en:"Culture and identity",g:"b2g3",
tip:{ru:"«Janteloven» — неписаное правило скромности: не выделяйся и не хвастайся. Понимание этого помогает в общении с норвежцами.",uk:"«Janteloven» — неписане правило скромності: не вирізняйся й не хвалися. Розуміння цього допомагає в спілкуванні з норвежцями.",en:"“Janteloven” is an unwritten rule of modesty: don't stand out or boast. Knowing it helps with Norwegians."},
w:`en tradisjon|традиция|традиція|tradition
kulturarv|культурное наследие|культурна спадщина|cultural heritage
en innvandrer|иммигрант|іммігрант|immigrant
integrering|интеграция|інтеграція|integration
mangfold|разнообразие|розмаїття|diversity
tilhørighet|чувство принадлежности|почуття належності|belonging
fordommer|предрассудки|упередження|prejudices
å tilpasse seg|приспосабливаться|пристосовуватися|to adapt
verdier|ценности|цінності|values
en høytid|праздник|свято|festival
nasjonaldagen|национальный день (17 мая)|національний день (17 травня)|national day
en skikk|обычай|звичай|custom
å bevare|сохранять|зберігати|to preserve
janteloven|закон Янте|закон Янте|the Law of Jante`,
s:`Mange innvandrere føler tilhørighet både til Norge og hjemlandet.|Многие иммигранты чувствуют связь и с Норвегией, и с родиной.|Багато іммігрантів відчувають зв'язок і з Норвегією, і з батьківщиною.|Many immigrants feel they belong both to Norway and to their home country.
Det tok tid å tilpasse seg det norske samfunnet.|Потребовалось время, чтобы привыкнуть к норвежскому обществу.|Знадобився час, щоб пристосуватися до норвезького суспільства.|It took time to adapt to Norwegian society.
Janteloven sier at du ikke skal tro at du er noe.|Закон Янте гласит: не думай, что ты что-то особенное.|Закон Янте каже: не думай, що ти щось особливе.|The Law of Jante says you shouldn't think you are anything special.`},
{no:"Argumentasjon",ru:"Аргументация",uk:"Аргументація",en:"Argumentation",g:"b2g2",
tip:{ru:"«Sin/si/sitt/sine» — «свой», когда владелец — подлежащее: Han ringte broren sin (своему брату). «Hans» — чужой брат.",uk:"«Sin/si/sitt/sine» — «свій», коли власник — підмет: Han ringte broren sin (своєму братові). «Hans» — чужий брат.",en:"“Sin/si/sitt/sine” = his/her own (refers to the subject). “Hans” = someone else's."},
w:`å anta|предполагать|припускати|to assume
å vurdere|оценивать, рассматривать|оцінювати, розглядати|to assess
å konkludere|делать вывод|робити висновок|to conclude
en hensikt|цель, намерение|мета, намір|purpose
en konsekvens|последствие|наслідок|consequence
en årsak|причина|причина|cause
vesentlig|существенный|суттєвий|significant
tilsynelatende|по-видимому|на перший погляд|apparently
i stor grad|в значительной степени|значною мірою|to a large extent
på den ene siden|с одной стороны|з одного боку|on the one hand
på den andre siden|с другой стороны|з іншого боку|on the other hand
i motsetning til|в отличие от|на відміну від|in contrast to
å begrunne|обосновывать|обґрунтовувати|to justify
et argument|аргумент|аргумент|argument`,
s:`På den ene siden er det dyrt, på den andre siden sparer vi tid.|С одной стороны, это дорого, с другой — мы экономим время.|З одного боку, це дорого, з іншого — ми заощаджуємо час.|On the one hand it's expensive, on the other we save time.
I motsetning til broren sin er han veldig rolig.|В отличие от своего брата, он очень спокойный.|На відміну від свого брата, він дуже спокійний.|Unlike his brother, he is very calm.
Hva er årsaken til problemet?|В чём причина проблемы?|Яка причина проблеми?|What is the cause of the problem?`},
{no:"Teknologi",ru:"Технологии",uk:"Технології",en:"Technology",g:"b2g1",
tip:{ru:"«Laste ned» — скачать, «laste opp» — загрузить. Частица меняет смысл глагола целиком (как в английском down/up).",uk:"«Laste ned» — завантажити (собі), «laste opp» — вивантажити (на сервер). Частка змінює зміст дієслова повністю.",en:"“Laste ned” = download, “laste opp” = upload. The particle changes the whole meaning."},
w:`kunstig intelligens|искусственный интеллект|штучний інтелект|artificial intelligence
personvern|защита персональных данных|захист персональних даних|privacy
en enhet|устройство|пристрій|device
programvare|программное обеспечение|програмне забезпечення|software
å laste ned|скачивать|завантажувати|to download
å laste opp|загружать на сервер|вивантажувати на сервер|to upload
digitalisering|цифровизация|цифровізація|digitalisation
sikkerhet|безопасность|безпека|security
en algoritme|алгоритм|алгоритм|algorithm
å utvikle|разрабатывать, развивать|розробляти, розвивати|to develop
en innovasjon|инновация|інновація|innovation
et passord|пароль|пароль|password
å logge inn|входить в систему|входити в систему|to log in
en skjerm|экран|екран|screen`,
s:`Du kan logge inn med BankID.|Вы можете войти через BankID.|Ви можете увійти через BankID.|You can log in with BankID.
Kunstig intelligens utvikles svært raskt.|Искусственный интеллект развивается очень быстро.|Штучний інтелект розвивається дуже швидко.|Artificial intelligence is developing very fast.
Personvern er viktig når man laster opp bilder.|Защита данных важна, когда загружаешь фотографии.|Захист даних важливий, коли вивантажуєш фото.|Privacy is important when you upload photos.`}
]},
{id:"C1",ru:"Продвинутый",uk:"Просунутий",en:"Advanced",units:[
{no:"Akademisk språk",ru:"Академический язык",uk:"Академічна мова",en:"Academic language",g:"c1g1",
tip:{ru:"В эссе ценится номинализация: «å drøfte» → «drøftingen», «å vurdere» → «vurderingen». Текст звучит формальнее.",uk:"В есе цінується номіналізація: «å drøfte» → «drøftingen», «å vurdere» → «vurderingen». Текст звучить формальніше.",en:"Essays favour nominalisation: “å drøfte” → “drøftingen”. It sounds more formal."},
w:`å drøfte|рассматривать, обсуждать (в тексте)|розглядати, обговорювати (у тексті)|to discuss (in writing)
å redegjøre for|излагать, объяснять|викладати, пояснювати|to account for
en problemstilling|постановка проблемы|постановка проблеми|research question
en hypotese|гипотеза|гіпотеза|hypothesis
et funn|результат исследования|результат дослідження|finding
å belyse|освещать (тему)|висвітлювати|to shed light on
ifølge|согласно|згідно з|according to
følgelig|следовательно|отже|consequently
derimot|напротив|натомість|however, by contrast
en forutsetning|предпосылка, условие|передумова|prerequisite
å underbygge|подкреплять|підкріплювати|to substantiate
en kildehenvisning|ссылка на источник|посилання на джерело|citation
empirisk|эмпирический|емпіричний|empirical
entydig|однозначный|однозначний|unambiguous`,
s:`I denne oppgaven vil jeg drøfte hvordan språk påvirker identitet.|В этой работе я рассмотрю, как язык влияет на идентичность.|У цій роботі я розгляну, як мова впливає на ідентичність.|In this paper I will discuss how language affects identity.
Ifølge forskningen er funnene ikke entydige.|Согласно исследованиям, результаты неоднозначны.|Згідно з дослідженнями, результати неоднозначні.|According to the research, the findings are not clear-cut.
Byen vokser raskt; bygdene, derimot, opplever fraflytting.|Город быстро растёт, а сёла, напротив, пустеют.|Місто швидко зростає, а села, натомість, порожніють.|The city is growing fast; rural areas, however, are losing people.`},
{no:"Jus og politikk",ru:"Право и политика",uk:"Право й політика",en:"Law and politics",g:"c1g2",
tip:{ru:"В официальных новостях часто перфект пассива: er vedtatt, har blitt endret. Стортинг принимает законы (vedta), правительство (regjeringen) их исполняет.",uk:"В офіційних новинах часто перфект пасиву: er vedtatt, har blitt endret. Стортинг ухвалює закони (vedta), уряд (regjeringen) їх виконує.",en:"Official news uses perfect passive: er vedtatt, har blitt endret. The Storting passes laws; the government carries them out."},
w:`Stortinget|Стортинг (парламент)|Стортинг (парламент)|the Storting (parliament)
et lovforslag|законопроект|законопроєкт|bill
å vedta|принимать (закон, решение)|ухвалювати|to pass, adopt
et vedtak|решение, постановление|рішення, ухвала|decision
en domstol|суд|суд|court
en høring|общественное обсуждение|громадське обговорення|public consultation
flertall|большинство|більшість|majority
mindretall|меньшинство|меншість|minority
regjeringen|правительство|уряд|the government
en forskrift|регламент, постановление|положення, регламент|regulation
maktfordeling|разделение властей|поділ влади|separation of powers
å klage på|обжаловать|оскаржувати|to appeal against
grunnloven|конституция|конституція|the constitution
lovlig|законный|законний|legal`,
s:`Lovforslaget ble vedtatt med knapt flertall.|Законопроект был принят незначительным большинством.|Законопроєкт ухвалили незначною більшістю.|The bill was passed by a narrow majority.
Du kan klage på vedtaket innen tre uker.|Вы можете обжаловать решение в течение трёх недель.|Ви можете оскаржити рішення протягом трьох тижнів.|You can appeal the decision within three weeks.
Grunnloven ble undertegnet på Eidsvoll i 1814.|Конституция была подписана в Эйдсволле в 1814 году.|Конституцію підписали в Ейдсволлі 1814 року.|The constitution was signed at Eidsvoll in 1814.`},
{no:"Idiomer",ru:"Идиомы",uk:"Ідіоми",en:"Idioms",g:"c1g3",
tip:{ru:"Идиомы не переводят дословно: «is i magen» (лёд в животе) = хладнокровие. Запоминайте их как картинку — так легче.",uk:"Ідіоми не перекладають дослівно: «is i magen» (лід у животі) = холоднокровність. Запам'ятовуйте їх як картинку — так легше.",en:"Don't translate idioms literally: “is i magen” (ice in the stomach) = staying calm. Remember them as a picture."},
w:`å ha is i magen|сохранять хладнокровие|зберігати холоднокровність|to keep a cool head
å slå to fluer i én smekk|убить двух зайцев|убити двох зайців|to kill two birds with one stone
å ta beina på nakken|бежать со всех ног|тікати щодуху|to run for it
å snakke rett fra levra|говорить прямо|говорити прямо|to speak frankly
å passe som hånd i hanske|подходить идеально|пасувати ідеально|to fit like a glove
å ha bein i nesa|быть с характером|мати характер|to be assertive
å være på bærtur|быть совсем не в теме|бути геть не в темі|to be way off track
å skjære alle over én kam|стричь всех под одну гребёнку|рівняти всіх під один гребінець|to lump everyone together
det er ugler i mosen|тут что-то нечисто|тут щось нечисто|something fishy is going on
å få kalde føtter|струсить в последний момент|злякатися в останню мить|to get cold feet
å ha mange baller i lufta|заниматься многим сразу|займатися багатьма справами одразу|to juggle many things
å legge seg flat|признать вину|визнати провину|to admit fault humbly
hipp som happ|без разницы|без різниці|all the same
å koke suppe på en spiker|делать много из ничего|робити багато з нічого|to make a lot out of very little`,
s:`Hun hadde is i magen under hele intervjuet.|Она сохраняла хладнокровие на протяжении всего собеседования.|Вона зберігала холоднокровність протягом усієї співбесіди.|She kept a cool head throughout the interview.
Ved å sykle til jobben slår jeg to fluer i én smekk.|Езжу на работу на велосипеде — и убиваю двух зайцев.|Їжджу на роботу велосипедом — і вбиваю двох зайців.|By cycling to work I kill two birds with one stone.
Det er ugler i mosen her.|Здесь что-то нечисто.|Тут щось нечисто.|Something fishy is going on here.`},
{no:"Nyanserte verb",ru:"Глаголы с нюансами",uk:"Дієслова з нюансами",en:"Nuanced verbs",g:"c1g1",
tip:{ru:"Глаголы речи передают позицию автора: «hevde» (утверждать — с сомнением), «påpeke» (указать — нейтрально), «innrømme» (признать — неохотно).",uk:"Дієслова мовлення передають позицію автора: «hevde» (стверджувати — із сумнівом), «påpeke» (указати — нейтрально), «innrømme» (визнати — неохоче).",en:"Reporting verbs show stance: “hevde” (claim — doubtful), “påpeke” (point out — neutral), “innrømme” (admit — reluctant)."},
w:`å understreke|подчёркивать|підкреслювати|to emphasise
å bagatellisere|преуменьшать|применшувати|to downplay
å antyde|намекать|натякати|to imply
å hevde|утверждать|стверджувати|to claim
å fremheve|выделять|виокремлювати|to highlight
å innrømme|признавать|визнавати|to admit
å avvise|отклонять, отвергать|відхиляти, відкидати|to reject
å påpeke|указывать (на)|вказувати (на)|to point out
å etterlyse|призывать к, требовать|закликати до, вимагати|to call for
tvetydig|двусмысленный|двозначний|ambiguous
omfattende|обширный|масштабний|comprehensive
betenkelig|сомнительный, тревожный|сумнівний, тривожний|worrying
å forkaste|отвергать|відкидати|to discard
å nyansere|вносить нюансы|нюансувати|to nuance`,
s:`Statsministeren avviste påstanden.|Премьер-министр отверг это утверждение.|Прем'єр-міністр відкинув це твердження.|The prime minister rejected the claim.
Forskeren påpekte at utvalget var lite.|Исследователь указал, что выборка была маленькой.|Дослідник указав, що вибірка була малою.|The researcher pointed out that the sample was small.
Han bagatelliserte problemet.|Он преуменьшил проблему.|Він применшив проблему.|He downplayed the problem.`},
{no:"Ledelse",ru:"Управление и проекты",uk:"Управління й проєкти",en:"Management",g:"c1g1",
tip:{ru:"Деловой норвежский прямой, но вежливый: вместо приказа — «Kan du …?» или «Det hadde vært fint om …» (было бы хорошо, если бы…).",uk:"Ділова норвезька пряма, але ввічлива: замість наказу — «Kan du …?» або «Det hadde vært fint om …» (було б добре, якби…).",en:"Business Norwegian is direct but polite: instead of orders use “Kan du …?” or “Det hadde vært fint om …”."},
w:`å forhandle|вести переговоры|вести переговори|to negotiate
å delegere|делегировать|делегувати|to delegate
å prioritere|расставлять приоритеты|визначати пріоритети|to prioritise
en tidsfrist|срок, дедлайн|термін, дедлайн|deadline
å gjennomføre|осуществлять|здійснювати|to carry out
et tiltak|мера|захід|measure
å evaluere|оценивать|оцінювати|to evaluate
en interessent|заинтересованная сторона|зацікавлена сторона|stakeholder
en målsetting|постановка цели|визначення мети|objective
ressurser|ресурсы|ресурси|resources
et avvik|отклонение|відхилення|deviation
å iverksette|вводить в действие|запроваджувати|to implement
et ansvarsområde|зона ответственности|зона відповідальності|area of responsibility
en tilbakemelding|обратная связь|зворотний зв'язок|feedback`,
s:`Vi må iverksette tiltakene før fristen.|Нам нужно ввести меры в действие до срока.|Нам треба запровадити заходи до терміну.|We must implement the measures before the deadline.
Lederen er flink til å delegere oppgaver.|Руководитель хорошо умеет делегировать задачи.|Керівник добре вміє делегувати завдання.|The manager is good at delegating tasks.
Takk for en konstruktiv tilbakemelding.|Спасибо за конструктивную обратную связь.|Дякую за конструктивний зворотний зв'язок.|Thanks for the constructive feedback.`},
{no:"Bindeord",ru:"Связки и логика",uk:"Зв'язки й логіка",en:"Connectors",g:"c1g2",
tip:{ru:"Подчинительные связки (ettersom, med mindre, forutsatt at) запускают придаточное: там «ikke» стоит ПЕРЕД глаголом. Наречия-связки (imidlertid, dermed) дают инверсию.",uk:"Підрядні сполучники (ettersom, med mindre, forutsatt at) відкривають підрядне речення: там «ikke» стоїть ПЕРЕД дієсловом. Прислівники-зв'язки (imidlertid, dermed) дають інверсію.",en:"Subordinators (ettersom, med mindre, forutsatt at) start a clause where “ikke” comes BEFORE the verb. Adverbial connectors (imidlertid, dermed) trigger inversion."},
w:`imidlertid|однако|однак|however
ettersom|поскольку|оскільки|since, as
til tross for|несмотря на|попри|despite
forutsatt at|при условии, что|за умови, що|provided that
med mindre|если только не|якщо тільки не|unless
hva angår|что касается|що стосується|as regards
nemlig|а именно, ведь|а саме, адже|namely
altså|то есть, итак|тобто, отже|so, that is
dermed|тем самым|тим самим|thereby
for så vidt|в некотором смысле|певною мірою|to some extent
i den grad|в той мере|тією мірою|to the extent
idet|в тот момент, когда|в ту мить, коли|as, just as
skjønt|хотя|хоча|although
samtidig|в то же время|водночас|at the same time`,
s:`Til tross for regnet var det mange folk ute.|Несмотря на дождь, на улице было много людей.|Попри дощ, надворі було багато людей.|Despite the rain, there were many people outside.
Vi drar i morgen, med mindre det blir storm.|Мы уезжаем завтра, если только не будет шторма.|Ми їдемо завтра, якщо тільки не буде шторму.|We leave tomorrow, unless there is a storm.
Ettersom bussen var forsinket, kom jeg for sent.|Поскольку автобус задержался, я опоздал.|Оскільки автобус затримався, я спізнився.|As the bus was late, I was late.`}
]},
{id:"C2",ru:"Владение в совершенстве",uk:"Досконале володіння",en:"Mastery",units:[
{no:"Litteratur",ru:"Литература",uk:"Література",en:"Literature",g:"c2g2",
tip:{ru:"Анализируя текст, говорят в настоящем времени: «Forfatteren skildrer…», даже если рассказ в прошедшем.",uk:"Аналізуючи текст, говорять у теперішньому часі: «Forfatteren skildrer…», навіть якщо оповідь у минулому.",en:"When analysing a text, use the present tense: “Forfatteren skildrer…”, even if the story is in the past."},
w:`en skildring|описание|опис|depiction
et virkemiddel|выразительное средство|художній засіб|literary device
en metafor|метафора|метафора|metaphor
ironi|ирония|іронія|irony
en undertone|подтекст, оттенок|підтекст, відтінок|undertone
å fremkalle|вызывать (чувство)|викликати|to evoke
en stemning|настроение, атмосфера|настрій, атмосфера|mood
en forteller|рассказчик|оповідач|narrator
symbolikk|символика|символіка|symbolism
en tolkning|интерпретация|інтерпретація|interpretation
et motiv|мотив|мотив|motif
et tilbakeblikk|флешбэк|ретроспекція|flashback
å skildre|описывать|змальовувати|to depict
vemodig|печальный, ностальгический|тужливий|wistful`,
s:`Forfatteren bruker naturen som et symbol på ensomhet.|Автор использует природу как символ одиночества.|Автор використовує природу як символ самотності.|The author uses nature as a symbol of loneliness.
Novellen har en vemodig undertone.|У рассказа печальный подтекст.|Новела має тужливий підтекст.|The short story has a wistful undertone.
Tilbakeblikkene fremkaller en drømmeaktig stemning.|Флешбэки создают мечтательную атмосферу.|Ретроспекції створюють мрійливу атмосферу.|The flashbacks evoke a dreamlike mood.`},
{no:"Nynorsk",ru:"Нюнорск",uk:"Нюношк",en:"Nynorsk",g:"c2g1",
tip:{ru:"Нюнорск — вторая письменная норма, ей пишут ~10% норвежцев, особенно на западе. Для C2 важно его понимать: в газетах, на ТВ (NRK) и в госдокументах.",uk:"Нюношк — друга писемна норма, нею пишуть ~10% норвежців, особливо на заході. Для C2 важливо його розуміти: у газетах, на ТБ (NRK) і в держдокументах.",en:"Nynorsk is the second written standard, used by ~10% of Norwegians, mostly in the west. At C2 you need to read it: in news, NRK and official documents."},
w:`eg|я (= jeg)|я (= jeg)|I (= jeg)
ikkje|не (= ikke)|не (= ikke)|not (= ikke)
kva|что (= hva)|що (= hva)|what (= hva)
korleis|как (= hvordan)|як (= hvordan)|how (= hvordan)
kvifor|почему (= hvorfor)|чому (= hvorfor)|why (= hvorfor)
kven|кто (= hvem)|хто (= hvem)|who (= hvem)
noko|что-то (= noe)|щось (= noe)|something (= noe)
berre|только (= bare)|лише (= bare)|only (= bare)
mykje|много (= mye)|багато (= mye)|much (= mye)
heim|домой (= hjem)|додому (= hjem)|home (= hjem)
no|сейчас (= nå)|зараз (= nå)|now (= nå)
òg|тоже (= også)|теж (= også)|also (= også)
ho|она (= hun)|вона (= hun)|she (= hun)
veke|неделя (= uke)|тиждень (= uke)|week (= uke)`,
s:`Eg veit ikkje kva du meiner.|Я не знаю, что ты имеешь в виду.|Я не знаю, що ти маєш на увазі.|I don't know what you mean.
Ho kjem heim no.|Она сейчас идёт домой.|Вона зараз іде додому.|She is coming home now.
Kvifor er det så mykje snø?|Почему так много снега?|Чому так багато снігу?|Why is there so much snow?`},
{no:"Byråkratisk språk",ru:"Канцелярский язык",uk:"Канцелярська мова",en:"Bureaucratic language",g:"c2g2",
tip:{ru:"Письма от NAV, UDI или Skatteetaten полны формул: «herved», «i henhold til», «jf.». Ищите главное: innvilget (одобрено) или avslått (отказано) и срок обжалования (klagefrist).",uk:"Листи від NAV, UDI чи Skatteetaten повні формул: «herved», «i henhold til», «jf.». Шукайте головне: innvilget (схвалено) чи avslått (відмовлено) та строк оскарження (klagefrist).",en:"Letters from NAV, UDI or the tax office are full of set phrases. Look for the key: innvilget (granted) or avslått (rejected) and the appeal deadline (klagefrist)."},
w:`herved|настоящим|цим|hereby
vedrørende|касательно|щодо|regarding
i henhold til|в соответствии с|відповідно до|in accordance with
jf.|ср. (сравни)|пор. (порівняй)|cf.
saksbehandling|рассмотрение дела|розгляд справи|case processing
et vedlegg|приложение|додаток|attachment
innvilget|удовлетворено|задоволено|granted
avslått|отклонено|відхилено|rejected
å påklage|обжаловать|оскаржити|to appeal
gjeldende|действующий|чинний|applicable, current
en saksbehandler|сотрудник, ведущий дело|працівник, що веде справу|caseworker
et saksnummer|номер дела|номер справи|case number
en fullmakt|доверенность|довіреність|power of attorney
omgående|незамедлительно|негайно|immediately`,
s:`Søknaden din er herved innvilget.|Настоящим ваше заявление удовлетворено.|Цим вашу заяву задоволено.|Your application is hereby granted.
Vedtaket kan påklages i henhold til forvaltningsloven.|Решение может быть обжаловано в соответствии с законом об управлении.|Рішення можна оскаржити відповідно до закону про управління.|The decision can be appealed in accordance with the Public Administration Act.
Vennligst oppgi saksnummer ved henvendelse.|Пожалуйста, указывайте номер дела при обращении.|Будь ласка, зазначайте номер справи у зверненні.|Please state the case number when contacting us.`},
{no:"Ordtak",ru:"Пословицы",uk:"Прислів'я",en:"Proverbs",g:"c2g2",
tip:{ru:"Пословицы часто сохраняют старую грамматику: «intet» вместо «ingenting», «man skal ikke» — так звучит народная мудрость.",uk:"Прислів'я часто зберігають стару граматику: «intet» замість «ingenting», «man skal ikke» — так звучить народна мудрість.",en:"Proverbs keep old grammar: “intet” instead of “ingenting”, “man skal ikke” — the voice of folk wisdom."},
w:`borte bra, men hjemme best|в гостях хорошо, а дома лучше|у гостях добре, а вдома краще|east, west, home's best
den som intet våger, intet vinner|кто не рискует, тот не пьёт шампанского|хто не ризикує, той не п'є шампанського|nothing ventured, nothing gained
ingen roser uten torner|нет розы без шипов|нема троянди без колючок|no rose without thorns
liten tue kan velte stort lass|из мелочи вырастают большие последствия|з дрібниці виростають великі наслідки|small things can have big consequences
når katten er borte, danser musene på bordet|без кота мышам раздолье|коли кота нема, миші танцюють|when the cat's away, the mice will play
morgenstund har gull i munn|кто рано встаёт, тому Бог подаёт|хто рано встає, тому Бог дає|the early bird catches the worm
smi mens jernet er varmt|куй железо, пока горячо|куй залізо, поки гаряче|strike while the iron is hot
bedre føre var enn etter snar|лучше перестраховаться|краще перестрахуватися|better safe than sorry
ut av asken, inn i ilden|из огня да в полымя|з вогню та в полум'я|out of the frying pan, into the fire
man skal ikke skue hunden på hårene|не суди по внешности|не судіть за зовнішністю|don't judge a book by its cover
enden på visa|итог, конец истории|підсумок, кінець історії|the end of the story
det er lett å være etterpåklok|задним умом все крепки|усі розумні заднім числом|hindsight is 20/20
hastverk er lastverk|поспешишь — людей насмешишь|поспішиш — людей насмішиш|haste makes waste
øvelse gjør mester|повторение — мать учения|повторення — мати навчання|practice makes perfect`,
s:`Jeg tok sjansen – den som intet våger, intet vinner.|Я рискнул — кто не рискует, тот не пьёт шампанского.|Я ризикнув — хто не ризикує, той не п'є шампанського.|I took the chance — nothing ventured, nothing gained.
Øvelse gjør mester, så fortsett å trene.|Повторение — мать учения, так что продолжай тренироваться.|Повторення — мати навчання, тож продовжуй тренуватися.|Practice makes perfect, so keep practising.
Hastverk er lastverk.|Поспешишь — людей насмешишь.|Поспішиш — людей насмішиш.|Haste makes waste.`},
{no:"Filosofi",ru:"Философия",uk:"Філософія",en:"Philosophy",g:"c2g3",
tip:{ru:"Абстрактные существительные часто без артикля (frihet, rettferdighet), но с определённой формой, когда речь о конкретном понятии: «tilværelsens forgjengelighet».",uk:"Абстрактні іменники часто без артикля (frihet, rettferdighet), але з означеною формою, коли йдеться про конкретне поняття: «tilværelsens forgjengelighet».",en:"Abstract nouns often take no article (frihet), but the definite form when specific: “tilværelsens forgjengelighet”."},
w:`tilværelsen|бытие, существование|буття|existence
bevissthet|сознание|свідомість|consciousness
etikk|этика|етика|ethics
et dilemma|дилемма|дилема|dilemma
rettferdighet|справедливость|справедливість|justice
frihet|свобода|свобода|freedom
erkjennelse|осознание, познание|усвідомлення, пізнання|realisation
å reflektere over|размышлять о|розмірковувати над|to reflect on
et paradoks|парадокс|парадокс|paradox
tidsånden|дух времени|дух часу|zeitgeist
menneskeverd|человеческое достоинство|людська гідність|human dignity
et livssyn|мировоззрение|світогляд|world view
meningsløs|бессмысленный|безглуздий|meaningless
forgjengelighet|бренность|минущість|transience`,
s:`Romanen reflekterer over tilværelsens forgjengelighet.|Роман размышляет о бренности бытия.|Роман розмірковує над минущістю буття.|The novel reflects on the transience of existence.
Det er et paradoks at mer frihet kan gi mindre lykke.|Парадоксально, что больше свободы может дать меньше счастья.|Парадоксально, що більше свободи може дати менше щастя.|It is a paradox that more freedom can bring less happiness.
Menneskeverdet er ukrenkelig.|Человеческое достоинство неприкосновенно.|Людська гідність недоторканна.|Human dignity is inviolable.`},
{no:"Presisjon",ru:"Точность выражения",uk:"Точність висловлювання",en:"Precision",g:"c2g3",
tip:{ru:"«Angivelig» (якобы) — сигнал, что автор не подтверждает факт. Журналисты используют его постоянно — отличный маркер для критического чтения.",uk:"«Angivelig» (нібито) — сигнал, що автор не підтверджує факт. Журналісти вживають його постійно — чудовий маркер для критичного читання.",en:"“Angivelig” (allegedly) signals the writer doesn't vouch for a fact — a great marker for critical reading."},
w:`henholdsvis|соответственно|відповідно|respectively
angivelig|якобы|нібито|allegedly
utelukkende|исключительно|виключно|exclusively
ytterst|крайне|вкрай|extremely
å forbeholde seg|оставлять за собой (право)|залишати за собою (право)|to reserve (the right)
å tilskrive|приписывать|приписувати|to attribute
å forveksle|путать|плутати|to mix up
å gjenspeile|отражать|відображати|to reflect
uomtvistelig|неоспоримый|незаперечний|indisputable
en nyanse|нюанс|нюанс|nuance
å presisere|уточнять|уточнювати|to specify
i realiteten|в действительности|насправді|in reality
å bero på|объясняться чем-то|пояснюватися чимось|to be due to
nærmest|практически, почти|практично, майже|virtually`,
s:`De er henholdsvis 30 og 35 år.|Им соответственно 30 и 35 лет.|Їм відповідно 30 і 35 років.|They are 30 and 35 respectively.
Vi forbeholder oss retten til å endre prisene.|Мы оставляем за собой право изменять цены.|Ми залишаємо за собою право змінювати ціни.|We reserve the right to change prices.
Misforståelsen beror på en feil i oversettelsen.|Недоразумение объясняется ошибкой в переводе.|Непорозуміння пояснюється помилкою в перекладі.|The misunderstanding is due to an error in the translation.`}
]}
];
