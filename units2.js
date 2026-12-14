// 24 new units (4 per level). Word lines: no|ru|uk|en|emoji. Dialogue lines: A|no|ru|uk|en (A = other person, B = you)
window.NEW_UNITS = {
A1:[
{no:"Farger",ru:"Цвета",uk:"Кольори",en:"Colours",g:"a1g2",
tip:{ru:"Цвет согласуется с существительным: en rød bil, et rødt hus, røde biler. Слова на -a/-e (lilla, rosa, oransje) не меняются.",uk:"Колір узгоджується з іменником: en rød bil, et rødt hus, røde biler. Слова на -a/-e (lilla, rosa, oransje) не змінюються.",en:"Colours agree with the noun: en rød bil, et rødt hus, røde biler. Words ending in -a/-e (lilla, rosa, oransje) never change."},
f:{ru:"Красный, белый и синий на флаге Норвегии выбрали в 1821 году как «цвета свободы» — как у Франции, США и Великобритании.",uk:"Червоний, білий і синій на прапорі Норвегії обрали 1821 року як «кольори свободи» — як у Франції, США та Великої Британії.",en:"The red, white and blue of Norway's flag were chosen in 1821 as “colours of freedom”, like those of France, the USA and Britain."},
w:`rød|красный|червоний|red|🔴
blå|синий|синій|blue|🔵
grønn|зелёный|зелений|green|🟢
gul|жёлтый|жовтий|yellow|🟡
svart|чёрный|чорний|black|⚫
hvit|белый|білий|white|⚪
brun|коричневый|коричневий|brown|🟤
oransje|оранжевый|помаранчевий|orange|🟠
lilla|фиолетовый|фіолетовий|purple|🟣
rosa|розовый|рожевий|pink|🌸
grå|серый|сірий|grey|🩶
hvilken farge?|какой цвет?|який колір?|which colour?|🎨`,
s:`Flagget er rødt, hvitt og blått.|Флаг красно-бело-синий.|Прапор червоно-біло-синій.|The flag is red, white and blue.
Bilen min er grønn.|Моя машина зелёная.|Моя машина зелена.|My car is green.`,
d:`A|Hvilken farge liker du best?|Какой цвет тебе нравится больше всего?|Який колір тобі подобається найбільше?|Which colour do you like best?
B|Jeg liker blått best.|Мне больше всего нравится синий.|Мені найбільше подобається синій.|I like blue best.
A|Se, denne genseren er blå!|Смотри, этот свитер синий!|Дивись, цей светр синій!|Look, this sweater is blue!
B|Den er fin! Har dere den i grått også?|Он красивый! А серый у вас есть?|Він гарний! А сірий у вас є?|It's nice! Do you have it in grey too?
A|Ja, i grått og svart.|Да, серый и чёрный.|Так, сірий і чорний.|Yes, in grey and black.
B|Da tar jeg den svarte.|Тогда я возьму чёрный.|Тоді я візьму чорний.|Then I'll take the black one.`},
{no:"Dyr",ru:"Животные",uk:"Тварини",en:"Animals",g:"a1g2",
tip:{ru:"Животные тоже «говорят» по-норвежски: собака — «voff», кошка — «mjau», корова — «mø».",uk:"Тварини теж «говорять» норвезькою: собака — «voff», кіт — «mjau», корова — «mø».",en:"Animals speak Norwegian too: a dog says “voff”, a cat “mjau”, a cow “mø”."},
f:{ru:"В Норвегии одна из самых больших популяций лосей в Европе — жёлтые знаки «elgfare» (осторожно, лоси) стоят повсюду.",uk:"У Норвегії одна з найбільших популяцій лосів у Європі — жовті знаки «elgfare» (обережно, лосі) стоять усюди.",en:"Norway has one of Europe's largest moose populations — yellow “elgfare” (moose warning) signs are everywhere."},
w:`en hund|собака|собака|dog|🐕
en katt|кошка|кіт|cat|🐈
en hest|лошадь|кінь|horse|🐎
ei ku|корова|корова|cow|🐄
en sau|овца|вівця|sheep|🐑
en gris|свинья|свиня|pig|🐖
en fugl|птица|птах|bird|🐦
en fisk|рыба|риба|fish|🐟
en elg|лось|лось|moose|🫎
en bjørn|медведь|ведмідь|bear|🐻
en ulv|волк|вовк|wolf|🐺
et reinsdyr|северный олень|північний олень|reindeer|🦌`,
s:`Vi har en hund og to katter.|У нас есть собака и две кошки.|У нас є собака й двоє котів.|We have a dog and two cats.
Elgen står i skogen.|Лось стоит в лесу.|Лось стоїть у лісі.|The moose is standing in the forest.`,
d:`A|Har du noen dyr?|У тебя есть животные?|У тебе є тварини?|Do you have any pets?
B|Ja, jeg har en katt.|Да, у меня есть кошка.|Так, у мене є кіт.|Yes, I have a cat.
A|Hva heter katten?|Как зовут кошку?|Як звати кота?|What's the cat's name?
B|Den heter Pus. Har du en hund?|Её зовут Пус. А у тебя есть собака?|Його звати Пус. А в тебе є собака?|It's called Pus. Do you have a dog?
A|Nei, men jeg så en elg i går!|Нет, но я вчера видел лося!|Ні, але я вчора бачив лося!|No, but I saw a moose yesterday!
B|Wow! Var den stor?|Вау! Он был большой?|Вау! Він був великий?|Wow! Was it big?`},
{no:"På kafeen",ru:"В кафе",uk:"У кафе",en:"At the café",g:"a2g3",
tip:{ru:"«Jeg vil gjerne ha…» — самый вежливый способ заказать. «Gjerne» смягчает просьбу, как «пожалуйста».",uk:"«Jeg vil gjerne ha…» — найввічливіший спосіб замовити. «Gjerne» пом'якшує прохання, як «будь ласка».",en:"“Jeg vil gjerne ha…” is the polite way to order — “gjerne” softens it like “please”."},
f:{ru:"Норвежцы — одни из главных любителей кофе в мире: многие пьют по 3–4 чашки в день.",uk:"Норвежці — одні з найбільших любителів кави у світі: багато хто п'є по 3–4 чашки на день.",en:"Norwegians are among the world's biggest coffee drinkers — many have 3–4 cups a day."},
w:`en kafé|кафе|кафе|café|☕
en meny|меню|меню|menu|📋
en kopp|чашка|чашка|cup|🍵
et glass|стакан|склянка|glass|🥛
ei kake|торт, пирожное|торт, тістечко|cake|🍰
en vaffel|вафля|вафля|waffle|🧇
en bolle|булочка|булочка|bun|🥯
et smørbrød|бутерброд|бутерброд|open sandwich|🥪
jeg vil gjerne ha|я бы хотел|я б хотів|I would like|🙋
regningen|счёт|рахунок|the bill|🧾
å bestille|заказывать|замовляти|to order|📝
deilig|вкусный|смачний|delicious|😋`,
s:`Jeg vil gjerne ha en kopp kaffe.|Я бы хотел чашку кофе.|Я б хотів чашку кави.|I'd like a cup of coffee.
Kan vi få regningen?|Можно счёт?|Можна рахунок?|Can we have the bill?`,
d:`A|Hei! Hva vil du ha?|Привет! Что желаете?|Привіт! Що бажаєте?|Hi! What would you like?
B|Jeg vil gjerne ha en kaffe og en vaffel.|Я бы хотел кофе и вафлю.|Я б хотів каву й вафлю.|I'd like a coffee and a waffle.
A|Med syltetøy og rømme?|С вареньем и сметаной?|З варенням і сметаною?|With jam and sour cream?
B|Ja, takk! Hvor mye koster det?|Да, спасибо! Сколько это стоит?|Так, дякую! Скільки це коштує?|Yes, please! How much is it?
A|Det blir åtti kroner.|С вас восемьдесят крон.|З вас вісімдесят крон.|That'll be eighty kroner.
B|Vær så god. Den ser deilig ut!|Пожалуйста. Выглядит вкусно!|Прошу. Виглядає смачно!|Here you go. It looks delicious!`},
{no:"Vanlige verb",ru:"Частые глаголы",uk:"Поширені дієслова",en:"Common verbs",g:"a1g3",
tip:{ru:"Настоящее время = инфинитив + r: snakke → snakker. Исключения: være → er, si → sier, gjøre → gjør, vite → vet.",uk:"Теперішній час = інфінітив + r: snakke → snakker. Винятки: være → er, si → sier, gjøre → gjør, vite → vet.",en:"Present tense = infinitive + r: snakke → snakker. Irregular: være → er, si → sier, gjøre → gjør, vite → vet."},
f:{ru:"Норвежский глагол не меняется по лицам: jeg snakker, du snakker, vi snakker. Поэтому норвежский считают одним из самых лёгких языков для англоговорящих.",uk:"Норвезьке дієслово не змінюється за особами: jeg snakker, du snakker, vi snakker. Тому норвезьку вважають однією з найлегших мов для англомовних.",en:"Norwegian verbs don't change with the person: jeg snakker, du snakker, vi snakker — one reason it's called one of the easiest languages for English speakers."},
w:`å være|быть|бути|to be|✨
å ha|иметь|мати|to have|🤲
å gjøre|делать|робити|to do|🛠️
å komme|приходить|приходити|to come|🏃
å se|видеть|бачити|to see|👀
å si|сказать|сказати|to say|💬
å snakke|говорить|говорити|to speak|🗣️
å lese|читать|читати|to read|📖
å skrive|писать|писати|to write|✍️
å sove|спать|спати|to sleep|😴
å like|нравиться|подобатися|to like|❤️
å lære|учить, учиться|вчити, вчитися|to learn|🎓`,
s:`Hva gjør du nå?|Что ты сейчас делаешь?|Що ти зараз робиш?|What are you doing now?
Jeg leser ei bok og drikker te.|Я читаю книгу и пью чай.|Я читаю книжку й п'ю чай.|I'm reading a book and drinking tea.`,
d:`A|Snakker du norsk?|Ты говоришь по-норвежски?|Ти говориш норвезькою?|Do you speak Norwegian?
B|Ja, litt. Jeg lærer norsk nå.|Да, немного. Я сейчас учу норвежский.|Так, трохи. Я зараз вивчаю норвезьку.|Yes, a little. I'm learning Norwegian now.
A|Så flink du er! Leser du mye?|Какой ты молодец! Ты много читаешь?|Який ти молодець! Ти багато читаєш?|How clever you are! Do you read a lot?
B|Ja, og jeg skriver ord hver dag.|Да, и я каждый день пишу слова.|Так, і я щодня пишу слова.|Yes, and I write words every day.
A|Liker du språket?|Тебе нравится язык?|Тобі подобається мова?|Do you like the language?
B|Ja, jeg liker det veldig godt!|Да, очень нравится!|Так, дуже подобається!|Yes, I like it very much!`}
],
A2:[
{no:"Reise og hotell",ru:"Путешествия и отель",uk:"Подорожі й готель",en:"Travel and hotels",g:"a2g1",
tip:{ru:"О законченной поездке говорят в preteritum: I fjor reiste vi til Tromsø (В прошлом году мы ездили в Тромсё).",uk:"Про завершену поїздку говорять у preteritum: I fjor reiste vi til Tromsø (Торік ми їздили до Тромсе).",en:"For a finished trip use the preteritum: I fjor reiste vi til Tromsø (Last year we went to Tromsø)."},
f:{ru:"Корабль Hurtigruten ходит вдоль побережья от Бергена до Киркенеса с 1893 года и заходит в 34 порта.",uk:"Корабель Hurtigruten ходить уздовж узбережжя від Бергена до Кіркенеса з 1893 року й заходить у 34 порти.",en:"The Hurtigruten coastal ship has sailed from Bergen to Kirkenes since 1893, calling at 34 ports."},
w:`et hotell|гостиница|готель|hotel|🏨
et enkeltrom|одноместный номер|одномісний номер|single room|🛏️
en reservasjon|бронь|бронювання|reservation|📅
å sjekke inn|заселиться|заселитися|to check in|🔑
et pass|паспорт|паспорт|passport|🛂
en koffert|чемодан|валіза|suitcase|🧳
et fly|самолёт|літак|plane|✈️
ei ferje|паром|пором|ferry|⛴️
en strand|пляж|пляж|beach|🏖️
en tur|поездка|поїздка|trip|🗺️
frokost inkludert|завтрак включён|сніданок включено|breakfast included|🍳
en utsikt|вид|краєвид|view|🏔️`,
s:`Vi har en reservasjon for to netter.|У нас бронь на две ночи.|У нас бронювання на дві ночі.|We have a reservation for two nights.
Rommet har utsikt over fjorden.|Из номера видно фьорд.|З номера видно фіорд.|The room has a view of the fjord.`,
d:`A|Velkommen! Har du en reservasjon?|Добро пожаловать! У вас есть бронь?|Ласкаво просимо! У вас є бронювання?|Welcome! Do you have a reservation?
B|Ja, på navnet Kovalenko.|Да, на фамилию Коваленко.|Так, на прізвище Коваленко.|Yes, under the name Kovalenko.
A|Et enkeltrom for to netter. Kan jeg se passet ditt?|Одноместный номер на две ночи. Можно ваш паспорт?|Одномісний номер на дві ночі. Можна ваш паспорт?|A single room for two nights. Can I see your passport?
B|Vær så god. Er frokost inkludert?|Пожалуйста. Завтрак включён?|Прошу. Сніданок включено?|Here you go. Is breakfast included?
A|Ja, fra klokka sju til ti.|Да, с семи до десяти.|Так, із сьомої до десятої.|Yes, from seven to ten.
B|Perfekt. Tusen takk!|Отлично. Большое спасибо!|Чудово. Щиро дякую!|Perfect. Thanks a lot!`},
{no:"Høytider",ru:"Праздники",uk:"Свята",en:"Holidays",g:"a2g1",
tip:{ru:"Главный день Рождества в Норвегии — 24 декабря (julaften): вечером праздничный ужин и подарки.",uk:"Головний день Різдва в Норвегії — 24 грудня (julaften): увечері святкова вечеря й подарунки.",en:"The main Christmas day in Norway is 24 December (julaften): dinner and presents in the evening."},
f:{ru:"С 1947 года Осло каждый год дарит Лондону ёлку для Трафальгарской площади — в благодарность за помощь во Второй мировой войне.",uk:"З 1947 року Осло щороку дарує Лондону ялинку для Трафальгарської площі — на знак подяки за допомогу в Другій світовій війні.",en:"Since 1947 Oslo has given London a Christmas tree for Trafalgar Square every year, as thanks for help in WWII."},
w:`jul|Рождество|Різдво|Christmas|🎄
julaften|сочельник|Святвечір|Christmas Eve|🌟
påske|Пасха|Великдень|Easter|🐣
nyttår|Новый год|Новий рік|New Year|🎆
en gave|подарок|подарунок|present|🎁
en bursdag|день рождения|день народження|birthday|🎂
et flagg|флаг|прапор|flag|🚩
å feire|праздновать|святкувати|to celebrate|🎉
gratulerer med dagen|с днём рождения!|з днем народження!|happy birthday|🥳
god jul|счастливого Рождества|веселого Різдва|merry Christmas|🎅
et lys|свеча|свічка|candle|🕯️
en bunad|бунад (нац. костюм)|бунад (нац. костюм)|bunad (national costume)|👗`,
s:`Vi feirer jul hos besteforeldrene.|Мы празднуем Рождество у бабушки с дедушкой.|Ми святкуємо Різдво в бабусі з дідусем.|We celebrate Christmas at our grandparents'.
Gratulerer med dagen!|С днём рождения!|З днем народження!|Happy birthday!`,
d:`A|Hva gjorde du i julen?|Что ты делал на Рождество?|Що ти робив на Різдво?|What did you do at Christmas?
B|Vi feiret julaften hos familien min.|Мы отмечали сочельник у моей семьи.|Ми святкували Святвечір у моїй родині.|We celebrated Christmas Eve with my family.
A|Fikk du mange gaver?|Ты получил много подарков?|Ти отримав багато подарунків?|Did you get many presents?
B|Ja, og jeg spiste ribbe for første gang!|Да, и я впервые ел риббе!|Так, і я вперше їв ріббе!|Yes, and I ate ribbe for the first time!
A|Likte du det?|Тебе понравилось?|Тобі сподобалося?|Did you like it?
B|Ja, det var veldig godt!|Да, было очень вкусно!|Так, було дуже смачно!|Yes, it was very good!`},
{no:"Husarbeid",ru:"Домашние дела",uk:"Домашні справи",en:"Housework",g:"a2g3",
tip:{ru:"Просьбы с модальными глаголами: Kan du ta oppvasken? Du må rydde rommet ditt. После kan/må — без «å».",uk:"Прохання з модальними дієсловами: Kan du ta oppvasken? Du må rydde rommet ditt. Після kan/må — без «å».",en:"Requests with modals: Kan du ta oppvasken? Du må rydde rommet ditt. No “å” after kan/må."},
f:{ru:"Во многих норвежских домах есть общая прачечная (vaskerom) со списком записи — и после себя её обязательно нужно убрать!",uk:"У багатьох норвезьких будинках є спільна пральня (vaskerom) зі списком запису — і після себе її обов'язково треба прибрати!",en:"Many Norwegian buildings have a shared laundry room (vaskerom) with a booking list — and you must clean it after you!"},
w:`å vaske|мыть|мити|to wash|🧽
å rydde|убирать|прибирати|to tidy|🧹
å lage mat|готовить еду|готувати їжу|to cook|🍳
å handle|делать покупки|робити покупки|to shop|🛒
å støvsuge|пылесосить|пилососити|to vacuum|🌀
oppvasken|мытьё посуды|миття посуду|the dishes|🍽️
et vaskemiddel|моющее средство|мийний засіб|detergent|🧴
søppel|мусор|сміття|rubbish|🗑️
å henge opp klær|развешивать бельё|розвішувати білизну|to hang up laundry|👕
en vaskemaskin|стиральная машина|пральна машина|washing machine|🫧
ren|чистый|чистий|clean|✨
skitten|грязный|брудний|dirty|🟫`,
s:`Kan du ta oppvasken i kveld?|Можешь помыть посуду сегодня вечером?|Можеш помити посуд сьогодні ввечері?|Can you do the dishes tonight?
Jeg må støvsuge stua.|Мне нужно пропылесосить гостиную.|Мені треба пропилососити вітальню.|I have to vacuum the living room.`,
d:`A|Kan du hjelpe meg med å rydde?|Можешь помочь мне убраться?|Можеш допомогти мені прибрати?|Can you help me tidy up?
B|Ja, hva skal jeg gjøre?|Да, что мне делать?|Так, що мені робити?|Yes, what should I do?
A|Kan du støvsuge og ta ut søppelet?|Можешь пропылесосить и вынести мусор?|Можеш пропилососити й винести сміття?|Can you vacuum and take out the rubbish?
B|Greit. Og hvem tar oppvasken?|Хорошо. А кто моет посуду?|Гаразд. А хто миє посуд?|Okay. And who does the dishes?
A|Det gjør jeg. Så lager vi mat sammen.|Я. А потом вместе приготовим еду.|Я. А потім разом приготуємо їжу.|I will. Then we'll cook together.
B|Avtale!|Договорились!|Домовилися!|Deal!`},
{no:"Avtaler",ru:"Звонки и встречи",uk:"Дзвінки й зустрічі",en:"Calls and appointments",g:"a2g3",
tip:{ru:"Вежливо спросить: «Passer det for deg på tirsdag?» — Тебе подходит вторник?",uk:"Ввічливо запитати: «Passer det for deg på tirsdag?» — Тобі підходить вівторок?",en:"Polite question: “Passer det for deg på tirsdag?” — Does Tuesday suit you?"},
f:{ru:"Норвежцы планируют заранее: кофе с другом часто назначают за неделю-две, а опаздывать не принято.",uk:"Норвежці планують заздалегідь: каву з другом часто призначають за тиждень-два, а запізнюватися не прийнято.",en:"Norwegians plan ahead: a coffee with a friend is often booked a week or two in advance, and being late is frowned upon."},
w:`å ringe|звонить|дзвонити|to call|📞
en melding|сообщение|повідомлення|message|💬
å sende|отправлять|надсилати|to send|📤
en avtale|договорённость, встреча|домовленість, зустріч|appointment|🤝
å passe|подходить|підходити|to suit|✅
å avlyse|отменять|скасовувати|to cancel|❌
å utsette|откладывать|відкладати|to postpone|⏳
ledig|свободный|вільний|available|🟢
opptatt|занятой|зайнятий|busy|🔴
snart|скоро|скоро|soon|⏰
senere|позже|пізніше|later|🕓
å svare|отвечать|відповідати|to answer|↩️`,
s:`Passer det for deg på tirsdag?|Тебе подходит вторник?|Тобі підходить вівторок?|Does Tuesday suit you?
Jeg må dessverre avlyse avtalen.|К сожалению, мне нужно отменить встречу.|На жаль, мені треба скасувати зустріч.|Unfortunately I have to cancel the appointment.`,
d:`A|Hei! Har du tid til en kaffe denne uka?|Привет! Есть время на кофе на этой неделе?|Привіт! Маєш час на каву цього тижня?|Hi! Do you have time for a coffee this week?
B|Gjerne! Passer det på torsdag?|С удовольствием! Четверг подходит?|Залюбки! Четвер підходить?|Gladly! Does Thursday suit you?
A|Nei, da er jeg opptatt. Hva med fredag?|Нет, тогда я занят. А пятница?|Ні, тоді я зайнятий. А п'ятниця?|No, I'm busy then. What about Friday?
B|Fredag passer fint. Klokka fire?|Пятница подходит. В четыре?|П'ятниця підходить. О четвертій?|Friday's fine. At four?
A|Perfekt. Jeg sender deg en melding.|Отлично. Я тебе напишу.|Чудово. Я тобі напишу.|Perfect. I'll send you a message.
B|Bra, vi snakkes!|Хорошо, до связи!|Добре, на зв'язку!|Great, talk soon!`}
],
B1:[
{no:"Skole og barnehage",ru:"Школа и детский сад",uk:"Школа й дитсадок",en:"School and kindergarten",g:"b1g1",
tip:{ru:"Придаточные с når/hvis: Når jeg henter barna, er de ofte slitne. В главной части после запятой — сразу глагол.",uk:"Підрядні з når/hvis: Når jeg henter barna, er de ofte slitne. У головній частині після коми — одразу дієслово.",en:"Clauses with når/hvis: Når jeg henter barna, er de ofte slitne. After the comma the verb comes first."},
f:{ru:"Норвежские дети не получают оценок до 8-го класса, а в садике много часов проводят на улице — даже зимой.",uk:"Норвезькі діти не отримують оцінок до 8-го класу, а в садочку багато годин проводять надворі — навіть узимку.",en:"Norwegian children get no grades until 8th grade, and kindergarten kids spend hours outdoors — even in winter."},
w:`en barnehage|детский сад|дитячий садок|kindergarten|🧸
en skole|школа|школа|school|🏫
en lærer|учитель|учитель|teacher|👩‍🏫
en elev|ученик|учень|pupil|🎒
et foreldremøte|родительское собрание|батьківські збори|parents' meeting|👥
lekser|домашнее задание|домашнє завдання|homework|📚
et fag|предмет|предмет|subject|📐
en karakter|оценка|оцінка|grade|🅰️
et friminutt|перемена|перерва|break|⚽
ungdomsskolen|средняя школа (8–10 кл.)|середня школа (8–10 кл.)|lower secondary school|🏛️
videregående|старшая школа|старша школа|upper secondary school|🎓
å hente|забирать|забирати|to pick up|🚸`,
s:`Jeg henter sønnen min i barnehagen klokka fire.|Я забираю сына из садика в четыре.|Я забираю сина із садочка о четвертій.|I pick up my son from kindergarten at four.
Har du gjort leksene dine?|Ты сделал домашнее задание?|Ти зробив домашнє завдання?|Have you done your homework?`,
d:`A|Hvordan går det med Mila på skolen?|Как дела у Милы в школе?|Як справи в Міли в школі?|How is Mila doing at school?
B|Bra, men hun synes matte er vanskelig.|Хорошо, но математика ей даётся трудно.|Добре, але математика їй дається важко.|Good, but she finds maths difficult.
A|Vi kan snakke om det på foreldremøtet.|Можем обсудить это на родительском собрании.|Можемо обговорити це на батьківських зборах.|We can talk about it at the parents' meeting.
B|Når er det?|Когда оно?|Коли вони?|When is it?
A|Neste tirsdag klokka seks.|В следующий вторник в шесть.|Наступного вівторка о шостій.|Next Tuesday at six.
B|Fint, jeg kommer.|Хорошо, я приду.|Добре, я прийду.|Fine, I'll come.`},
{no:"Bank og penger",ru:"Банк и деньги",uk:"Банк і гроші",en:"Bank and money",g:"b1g3",
tip:{ru:"Планы — через «skal»: Jeg skal betale regningen i morgen. «Vippse» — новый глагол от приложения Vipps!",uk:"Плани — через «skal»: Jeg skal betale regningen i morgen. «Vippse» — нове дієслово від застосунку Vipps!",en:"Plans use “skal”: Jeg skal betale regningen i morgen. “Vippse” is a new verb from the Vipps app!"},
f:{ru:"В Норвегии счета приходят как «eFaktura» прямо в интернет-банк — их нужно только подтвердить.",uk:"У Норвегії рахунки приходять як «eFaktura» прямо в інтернет-банк — їх треба лише підтвердити.",en:"In Norway bills arrive as “eFaktura” straight in your online bank — you just approve them."},
w:`en bank|банк|банк|bank|🏦
en konto|счёт|рахунок|account|📒
et bankkort|банковская карта|банківська картка|bank card|💳
en regning|счёт к оплате|рахунок до сплати|bill|🧾
å overføre|переводить (деньги)|переказувати (гроші)|to transfer|🔁
å spare|копить|заощаджувати|to save|🐷
et lån|кредит|кредит|loan|💰
renter|проценты|відсотки|interest|📈
en kvittering|чек|чек|receipt|🗒️
Vipps|Vipps (приложение для оплаты)|Vipps (застосунок для оплати)|Vipps (payment app)|📱
kontanter|наличные|готівка|cash|💵
forfallsdato|срок оплаты|термін оплати|due date|📆`,
s:`Kan du vippse meg hundre kroner?|Можешь перевести мне сто крон через Vipps?|Можеш переказати мені сто крон через Vipps?|Can you Vipps me a hundred kroner?
Regningen må betales før forfallsdatoen.|Счёт нужно оплатить до срока.|Рахунок треба сплатити до терміну.|The bill must be paid before the due date.`,
d:`A|Hei, hva kan jeg hjelpe deg med?|Здравствуйте, чем могу помочь?|Добрий день, чим можу допомогти?|Hello, how can I help you?
B|Jeg vil gjerne åpne en konto.|Я хотел бы открыть счёт.|Я хотів би відкрити рахунок.|I'd like to open an account.
A|Har du norsk personnummer?|У вас есть норвежский персональный номер?|У вас є норвезький персональний номер?|Do you have a Norwegian ID number?
B|Ja, her er det. Får jeg også bankkort?|Да, вот он. А банковскую карту я получу?|Так, ось він. А банківську картку я отримаю?|Yes, here it is. Will I also get a bank card?
A|Ja, det kommer i posten om en uke.|Да, она придёт по почте через неделю.|Так, вона прийде поштою за тиждень.|Yes, it comes in the post in a week.
B|Supert, takk for hjelpen!|Супер, спасибо за помощь!|Супер, дякую за допомогу!|Great, thanks for the help!`},
{no:"Matlaging",ru:"Готовка",uk:"Кулінарія",en:"Cooking",g:"b1g2",
tip:{ru:"В рецептах — повелительное наклонение: это просто основа глагола: skjær, stek, kok (режь, жарь, вари).",uk:"У рецептах — наказовий спосіб: це просто основа дієслова: skjær, stek, kok (ріж, смаж, вари).",en:"Recipes use the imperative — just the verb stem: skjær, stek, kok (cut, fry, boil)."},
f:{ru:"Национальное блюдо Норвегии — «fårikål», баранина с капустой, которую тушат часами. У него даже есть свой праздник в сентябре.",uk:"Національна страва Норвегії — «fårikål», баранина з капустою, яку тушкують годинами. У неї навіть є своє свято у вересні.",en:"Norway's national dish is “fårikål” — lamb and cabbage stewed for hours. It even has its own day in September."},
w:`ei oppskrift|рецепт|рецепт|recipe|📜
å skjære|резать|різати|to cut|🔪
å steke|жарить|смажити|to fry|🍳
å koke|варить|варити|to boil|♨️
å bake|печь|пекти|to bake|🥖
ei gryte|кастрюля|каструля|pot|🍲
ei stekepanne|сковорода|сковорода|frying pan|🥘
en ovn|духовка|духовка|oven|🔥
salt|соль|сіль|salt|🧂
pepper|перец|перець|pepper|🌶️
en løk|лук|цибуля|onion|🧅
poteter|картофель|картопля|potatoes|🥔`,
s:`Stek løken i fem minutter.|Обжарьте лук пять минут.|Обсмажте цибулю п'ять хвилин.|Fry the onion for five minutes.
Potetene skal kokes i saltvann.|Картофель нужно варить в солёной воде.|Картоплю треба варити в солоній воді.|The potatoes should be boiled in salted water.`,
d:`A|Hva lager du? Det lukter godt!|Что ты готовишь? Вкусно пахнет!|Що ти готуєш? Смачно пахне!|What are you making? It smells good!
B|Fårikål. Jeg fant oppskriften på nett.|Форикол. Я нашёл рецепт в интернете.|Форікол. Я знайшов рецепт в інтернеті.|Fårikål. I found the recipe online.
A|Hvor lenge må den koke?|Сколько он должен вариться?|Скільки він має варитися?|How long does it need to cook?
B|Minst to timer i gryta.|Минимум два часа в кастрюле.|Щонайменше дві години в каструлі.|At least two hours in the pot.
A|Kan jeg hjelpe deg med noe?|Могу чем-то помочь?|Можу чимось допомогти?|Can I help you with anything?
B|Ja, du kan skjære potetene.|Да, можешь порезать картошку.|Так, можеш порізати картоплю.|Yes, you can cut the potatoes.`},
{no:"Sport og friluftsliv",ru:"Спорт и природа",uk:"Спорт і природа",en:"Sport and outdoor life",g:"b1g3",
tip:{ru:"Мечты — через ville + инфинитив: Jeg ville gått på ski hver dag hvis jeg kunne (Я бы ходил на лыжах каждый день, если бы мог).",uk:"Мрії — через ville + інфінітив: Jeg ville gått på ski hver dag hvis jeg kunne (Я б ходив на лижах щодня, якби міг).",en:"Dreams use ville + infinitive: Jeg ville gått på ski hver dag hvis jeg kunne."},
f:{ru:"Норвегия выиграла больше медалей зимних Олимпийских игр, чем любая другая страна в истории.",uk:"Норвегія виграла більше медалей зимових Олімпійських ігор, ніж будь-яка інша країна в історії.",en:"Norway has won more Winter Olympic medals than any other country in history."},
w:`friluftsliv|отдых на природе|відпочинок на природі|outdoor life|🏕️
langrenn|беговые лыжи|бігові лижі|cross-country skiing|⛷️
ei hytte|домик в горах|будиночок у горах|cabin|🛖
et telt|палатка|намет|tent|⛺
en sekk|рюкзак|рюкзак|backpack|🎒
ei løype|лыжня, трасса|лижня, траса|trail|🗺️
å sykle|кататься на велосипеде|кататися на велосипеді|to cycle|🚴
å svømme|плавать|плавати|to swim|🏊
å fiske|рыбачить|рибалити|to fish|🎣
en kamp|матч|матч|match|⚽
å vinne|выигрывать|вигравати|to win|🏆
å tape|проигрывать|програвати|to lose|😞`,
s:`I helgen skal vi sove i telt.|На выходных мы будем спать в палатке.|На вихідних ми спатимемо в наметі.|At the weekend we'll sleep in a tent.
Norge vant kampen tre–null.|Норвегия выиграла матч три–ноль.|Норвегія виграла матч три–нуль.|Norway won the match three–nil.`,
d:`A|Skal vi dra på hytta i vinterferien?|Поедем в домик на зимних каникулах?|Поїдемо в будиночок на зимових канікулах?|Shall we go to the cabin in the winter holiday?
B|Ja! Jeg vil gå langrenn hver dag.|Да! Хочу кататься на лыжах каждый день.|Так! Хочу бігати на лижах щодня.|Yes! I want to go cross-country skiing every day.
A|Det er fine løyper der.|Там хорошие лыжни.|Там гарні лижні.|There are good trails there.
B|Husk å pakke sekken med kakao og appelsiner!|Не забудь положить в рюкзак какао и апельсины!|Не забудь покласти в рюкзак какао й апельсини!|Remember to pack cocoa and oranges in the backpack!
A|Selvfølgelig, og Kvikk Lunsj!|Конечно, и Kvikk Lunsj!|Звісно, і Kvikk Lunsj!|Of course, and Kvikk Lunsj!
B|Da blir det en perfekt tur.|Тогда поездка будет идеальной.|Тоді поїздка буде ідеальною.|Then it'll be a perfect trip.`}
],
B2:[
{no:"Relasjoner",ru:"Отношения",uk:"Стосунки",en:"Relationships",g:"b2g2",
tip:{ru:"Относительные предложения: Kjæresten som jeg møtte i fjor, bor i Bergen. «Som» здесь можно опустить, потому что это дополнение.",uk:"Відносні речення: Kjæresten som jeg møtte i fjor, bor i Bergen. «Som» тут можна пропустити, бо це додаток.",en:"Relative clauses: Kjæresten som jeg møtte i fjor, bor i Bergen. “Som” can be dropped here because it's the object."},
f:{ru:"В Норвегии очень распространено жить вместе без брака («samboer») — так растут многие дети.",uk:"У Норвегії дуже поширено жити разом без шлюбу («samboer») — так ростуть багато дітей.",en:"Living together unmarried (“samboer”) is very common in Norway — many children grow up that way."},
w:`et forhold|отношения|стосунки|relationship|💞
en samboer|партнёр (живём вместе)|партнер (живемо разом)|cohabiting partner|🏠
å bli forelsket|влюбиться|закохатися|to fall in love|😍
å gifte seg|пожениться|одружитися|to get married|💍
en kjæreste|парень / девушка|хлопець / дівчина|boyfriend / girlfriend|❤️
å krangle|ссориться|сваритися|to argue|😠
å gjøre det slutt|расстаться|розійтися|to break up|💔
tillit|доверие|довіра|trust|🤝
ei venninne|подруга|подруга|female friend|👭
å savne|скучать|сумувати|to miss|🥺
ensom|одинокий|самотній|lonely|🌧️
å støtte|поддерживать|підтримувати|to support|🫂`,
s:`De har vært samboere i fem år.|Они живут вместе пять лет.|Вони живуть разом п'ять років.|They have lived together for five years.
Jeg savner familien min i Ukraina.|Я скучаю по семье в Украине.|Я сумую за родиною в Україні.|I miss my family in Ukraine.`,
d:`A|Du virker litt nedfor. Er alt i orden?|Ты кажешься немного грустным. Всё в порядке?|Ти здаєшся трохи сумним. Усе гаразд?|You seem a bit down. Is everything okay?
B|Jeg savner vennene mine hjemme.|Я скучаю по друзьям дома.|Я сумую за друзями вдома.|I miss my friends back home.
A|Det er forståelig. Det tar tid å bygge nye relasjoner.|Это понятно. Новые связи строятся не сразу.|Це зрозуміло. Нові стосунки будуються не одразу.|That's understandable. It takes time to build new relationships.
B|Ja, nordmenn virker litt reserverte.|Да, норвежцы кажутся немного сдержанными.|Так, норвежці здаються трохи стриманими.|Yes, Norwegians seem a bit reserved.
A|Prøv et kor eller et idrettslag – der blir man kjent.|Попробуй хор или спортклуб — там легко познакомиться.|Спробуй хор чи спортклуб — там легко познайомитися.|Try a choir or a sports club – that's where you get to know people.
B|God idé! Takk for at du støtter meg.|Хорошая идея! Спасибо, что поддерживаешь.|Гарна ідея! Дякую, що підтримуєш.|Good idea! Thanks for supporting me.`},
{no:"Turisme",ru:"Туризм",uk:"Туризм",en:"Tourism",g:"b2g1",
tip:{ru:"В туристической информации много пассива: Turen kan bestilles på nett. Billetter selges ved inngangen.",uk:"У туристичній інформації багато пасиву: Turen kan bestilles på nett. Billetter selges ved inngangen.",en:"Tourist info is full of passives: Turen kan bestilles på nett. Billetter selges ved inngangen."},
f:{ru:"В Тромсё солнце не заходит примерно с 20 мая по 22 июля, а зимой там видно северное сияние.",uk:"У Тромсе сонце не заходить приблизно з 20 травня до 22 липня, а взимку там видно північне сяйво.",en:"In Tromsø the sun doesn't set from about 20 May to 22 July, and in winter you can see the northern lights."},
w:`en turist|турист|турист|tourist|📸
en severdighet|достопримечательность|пам'ятка|sight|🏛️
en guide|гид|гід|guide|🧭
en utflukt|экскурсия|екскурсія|excursion|🚌
nordlys|северное сияние|північне сяйво|northern lights|🌌
midnattssol|полуночное солнце|опівнічне сонце|midnight sun|🌞
en bre|ледник|льодовик|glacier|🧊
en foss|водопад|водоспад|waterfall|💦
overfylt|переполненный|переповнений|overcrowded|👥
bærekraftig turisme|устойчивый туризм|сталий туризм|sustainable tourism|♻️
et cruiseskip|круизный лайнер|круїзний лайнер|cruise ship|🛳️
å anbefale|рекомендовать|рекомендувати|to recommend|👍`,
s:`Nordlyset sees best fra september til mars.|Северное сияние лучше всего видно с сентября по март.|Північне сяйво найкраще видно з вересня до березня.|The northern lights are best seen from September to March.
Kan du anbefale en utflukt?|Можете порекомендовать экскурсию?|Можете порекомендувати екскурсію?|Can you recommend an excursion?`,
d:`A|Turistinformasjonen, hva kan jeg hjelpe med?|Туристическая информация, чем могу помочь?|Туристична інформація, чим можу допомогти?|Tourist information, how can I help?
B|Kan du anbefale en utflukt i morgen?|Можете порекомендовать экскурсию на завтра?|Можете порекомендувати екскурсію на завтра?|Can you recommend an excursion for tomorrow?
A|Fjordcruiset til Flåm er veldig populært.|Круиз по фьорду во Флом очень популярен.|Круїз фіордом до Флома дуже популярний.|The fjord cruise to Flåm is very popular.
B|Er det ikke veldig overfylt?|А там не слишком многолюдно?|А там не надто людно?|Isn't it very crowded?
A|Om morgenen er det roligere. Billetten kan kjøpes på nett.|Утром спокойнее. Билет можно купить онлайн.|Уранці спокійніше. Квиток можна купити онлайн.|It's quieter in the morning. The ticket can be bought online.
B|Flott, da bestiller jeg nå.|Отлично, тогда закажу сейчас.|Чудово, тоді замовлю зараз.|Great, then I'll book now.`},
{no:"Livsstil",ru:"Образ жизни",uk:"Спосіб життя",en:"Lifestyle",g:"b2g3",
tip:{ru:"Косвенная речь: Legen sa at jeg burde sove mer. Время «сдвигается»: bør → burde.",uk:"Непряма мова: Legen sa at jeg burde sove mer. Час «зсувається»: bør → burde.",en:"Indirect speech: Legen sa at jeg burde sove mer. The tense shifts: bør → burde."},
f:{ru:"Средняя продолжительность жизни в Норвегии — больше 83 лет, одна из самых высоких в мире.",uk:"Середня тривалість життя в Норвегії — понад 83 роки, одна з найвищих у світі.",en:"Life expectancy in Norway is over 83 years — one of the highest in the world."},
w:`et kosthold|питание|харчування|diet|🥗
mosjon|физическая активность|фізична активність|exercise|🏃
søvn|сон|сон|sleep|😴
stress|стресс|стрес|stress|😵
å forebygge|предотвращать|запобігати|to prevent|🛡️
en vane|привычка|звичка|habit|🔁
balanse|баланс|баланс|balance|⚖️
å slappe av|расслабляться|розслаблятися|to relax|🛀
skjermtid|экранное время|екранний час|screen time|📱
å gå en tur|прогуляться|прогулятися|to go for a walk|🚶
et råd|совет|порада|advice|💡
sunn|здоровый|здоровий|healthy|💚`,
s:`Legen sa at jeg burde sove mer.|Врач сказал, что мне стоит больше спать.|Лікар сказав, що мені варто більше спати.|The doctor said I should sleep more.
Gode vaner forebygger stress.|Хорошие привычки предотвращают стресс.|Добрі звички запобігають стресу.|Good habits prevent stress.`,
d:`A|Du ser sliten ut. Sover du nok?|Ты выглядишь уставшим. Ты высыпаешься?|Ти виглядаєш втомленим. Ти висипаєшся?|You look tired. Are you getting enough sleep?
B|Ikke egentlig. Jeg har mye stress på jobben.|Не совсем. У меня много стресса на работе.|Не зовсім. У мене багато стресу на роботі.|Not really. I have a lot of stress at work.
A|Har du prøvd å gå en tur etter jobb?|Ты пробовал гулять после работы?|Ти пробував гуляти після роботи?|Have you tried going for a walk after work?
B|Nei, men legen sa at jeg burde mosjonere mer.|Нет, но врач сказал, что мне стоит больше двигаться.|Ні, але лікар сказав, що мені варто більше рухатися.|No, but the doctor said I should exercise more.
A|Og kanskje redusere skjermtiden om kvelden?|И, может, меньше сидеть в телефоне вечером?|І, може, менше сидіти в телефоні ввечері?|And maybe reduce screen time in the evening?
B|Godt råd. Jeg skal prøve å finne bedre balanse.|Хороший совет. Постараюсь найти баланс.|Слушна порада. Спробую знайти баланс.|Good advice. I'll try to find a better balance.`},
{no:"Kunst og design",ru:"Искусство и дизайн",uk:"Мистецтво й дизайн",en:"Art and design",g:"b2g1",
tip:{ru:"Пассив с «bli» для событий в прошлом: Bildet ble malt i 1893 (Картина была написана в 1893).",uk:"Пасив із «bli» для подій у минулому: Bildet ble malt i 1893 (Картину написали 1893 року).",en:"Bli-passive for past events: Bildet ble malt i 1893 (The picture was painted in 1893)."},
f:{ru:"У «Крика» Эдварда Мунка несколько версий — их можно увидеть в Осло, в Музее Мунка и Национальном музее.",uk:"«Крик» Едварда Мунка має кілька версій — їх можна побачити в Осло, у Музеї Мунка й Національному музеї.",en:"Edvard Munch's “The Scream” exists in several versions — you can see them in Oslo at the Munch Museum and the National Museum."},
w:`ei utstilling|выставка|виставка|exhibition|🖼️
et maleri|картина|картина|painting|🎨
en kunstner|художник|митець|artist|👩‍🎨
en skulptur|скульптура|скульптура|sculpture|🗿
et museum|музей|музей|museum|🏛️
arkitektur|архитектура|архітектура|architecture|🏗️
skandinavisk design|скандинавский дизайн|скандинавський дизайн|Scandinavian design|🪑
enkel|простой|простий|simple|➖
et uttrykk|выражение|вираз|expression|🎭
å inspirere|вдохновлять|надихати|to inspire|💡
en konsert|концерт|концерт|concert|🎻
et verk|произведение|твір|work (of art)|📜`,
s:`«Skrik» ble malt av Edvard Munch i 1893.|«Крик» написал Эдвард Мунк в 1893 году.|«Крик» написав Едвард Мунк 1893 року.|“The Scream” was painted by Edvard Munch in 1893.
Operaen i Oslo er kjent for sin arkitektur.|Оперный театр в Осло известен своей архитектурой.|Оперний театр в Осло відомий своєю архітектурою.|The Oslo Opera House is known for its architecture.`,
d:`A|Har du vært på det nye Munchmuseet?|Ты был в новом музее Мунка?|Ти був у новому музеї Мунка?|Have you been to the new Munch Museum?
B|Ja, utstillingen var fantastisk.|Да, выставка была потрясающая.|Так, виставка була приголомшлива.|Yes, the exhibition was fantastic.
A|Hvilket verk likte du best?|Какое произведение понравилось больше всего?|Який твір сподобався найбільше?|Which work did you like best?
B|«Skrik», selvfølgelig. Uttrykket er så sterkt.|«Крик», конечно. Такое сильное выражение.|«Крик», звісно. Такий сильний вираз.|“The Scream”, of course. The expression is so strong.
A|Hva syntes du om bygningen?|А как тебе само здание?|А як тобі сама будівля?|What did you think of the building?
B|Den deler meningene, men jeg ble inspirert.|О нём спорят, но меня оно вдохновило.|Про неї сперечаються, але мене вона надихнула.|It divides opinions, but it inspired me.`}
],
C1:[
{no:"Vitenskap",ru:"Наука",uk:"Наука",en:"Science",g:"c1g1",
tip:{ru:"Научный стиль любит номинализацию: å forske → forskningen, å påvise → påvisningen.",uk:"Науковий стиль любить номіналізацію: å forske → forskningen, å påvise → påvisningen.",en:"Scientific style loves nominalisation: å forske → forskningen, å påvise → påvisningen."},
f:{ru:"Нобелевскую премию мира вручают в Осло, а лауреата выбирает комитет, назначенный норвежским парламентом.",uk:"Нобелівську премію миру вручають в Осло, а лауреата обирає комітет, призначений норвезьким парламентом.",en:"The Nobel Peace Prize is awarded in Oslo, chosen by a committee appointed by the Norwegian parliament."},
w:`forskning|исследования|дослідження|research|🔬
et eksperiment|эксперимент|експеримент|experiment|🧪
en teori|теория|теорія|theory|📐
å påvise|доказать, выявить|довести, виявити|to demonstrate|🔎
en sammenheng|связь, корреляция|зв'язок, кореляція|correlation|🔗
en årsakssammenheng|причинно-следственная связь|причинно-наслідковий зв'язок|causal relationship|➡️
et utvalg|выборка|вибірка|sample|👥
pålitelig|надёжный|надійний|reliable|✅
å etterprøve|перепроверять|перевіряти повторно|to verify|🔁
fagfellevurdert|рецензируемый|рецензований|peer-reviewed|📑
et gjennombrudd|прорыв|прорив|breakthrough|💥
usikkerhet|неопределённость|невизначеність|uncertainty|❓`,
s:`Studien påviser ingen årsakssammenheng.|Исследование не выявляет причинно-следственной связи.|Дослідження не виявляє причинно-наслідкового зв'язку.|The study demonstrates no causal relationship.
Resultatene må etterprøves av andre forskere.|Результаты должны перепроверить другие исследователи.|Результати мають перевірити інші дослідники.|The results must be verified by other researchers.`,
d:`A|Har du lest den nye studien om kaffe og helse?|Ты читал новое исследование о кофе и здоровье?|Ти читав нове дослідження про каву та здоров'я?|Have you read the new study on coffee and health?
B|Ja, men utvalget var ganske lite.|Да, но выборка была довольно маленькой.|Так, але вибірка була досить малою.|Yes, but the sample was quite small.
A|De påstår likevel at det finnes en sammenheng.|Тем не менее они утверждают, что связь есть.|Проте вони стверджують, що зв'язок існує.|They still claim there's a correlation.
B|En sammenheng er ikke det samme som en årsakssammenheng.|Корреляция — не то же самое, что причинно-следственная связь.|Кореляція — не те саме, що причинно-наслідковий зв'язок.|A correlation isn't the same as a causal relationship.
A|Godt poeng. Er den i det minste fagfellevurdert?|Справедливо. Она хотя бы рецензируемая?|Слушно. Воно хоча б рецензоване?|Good point. Is it at least peer-reviewed?
B|Ja, men funnene bør etterprøves før vi trekker konklusjoner.|Да, но результаты стоит перепроверить, прежде чем делать выводы.|Так, але результати варто перевірити, перш ніж робити висновки.|Yes, but the findings should be verified before we draw conclusions.`},
{no:"Retorikk",ru:"Риторика",uk:"Риторика",en:"Rhetoric",g:"c1g3",
tip:{ru:"Выделение делает аргумент острее: Det er nettopp dette som er problemet (Именно в этом и проблема).",uk:"Виділення робить аргумент гострішим: Det er nettopp dette som er problemet (Саме в цьому й проблема).",en:"Cleft sentences sharpen an argument: Det er nettopp dette som er problemet (That's exactly the problem)."},
f:{ru:"Норвежский социальный психолог Берит Ос в 1970-х описала пять «приёмов подавления» (hersketeknikker) — например, высмеивание или игнорирование.",uk:"Норвезька соціальна психологиня Беріт Ос у 1970-х описала п'ять «прийомів домінування» (hersketeknikker) — наприклад, висміювання чи ігнорування.",en:"In the 1970s Norwegian social psychologist Berit Ås described five “master suppression techniques” — like ridiculing or ignoring someone."},
w:`retorikk|риторика|риторика|rhetoric|🎤
et motargument|контраргумент|контраргумент|counterargument|↩️
å overbevise|убеждать|переконувати|to convince|🧲
troverdighet|доверие (этос)|довіра (етос)|credibility (ethos)|🧑‍⚖️
følelser|эмоции (пафос)|емоції (пафос)|emotions (pathos)|😢
logikk|логика (логос)|логіка (логос)|logic (logos)|🧠
å tilbakevise|опровергать|спростовувати|to refute|🛑
en hersketeknikk|приём подавления|прийом домінування|master suppression technique|🎭
å avbryte|перебивать|перебивати|to interrupt|✋
ei innvending|возражение|заперечення|objection|⚠️
saklig|по существу|по суті|matter-of-fact|📏
usaklig|не по существу|не по суті|unfair, irrelevant|🙃`,
s:`Det er nettopp dette argumentet som er svakt.|Именно этот аргумент слабый.|Саме цей аргумент слабкий.|It's precisely this argument that is weak.
Hun tilbakeviste innvendingen på en saklig måte.|Она опровергла возражение по существу.|Вона спростувала заперечення по суті.|She refuted the objection in a matter-of-fact way.`,
d:`A|Så du debatten på NRK i går?|Ты видел вчерашние дебаты на NRK?|Ти бачив учорашні дебати на NRK?|Did you see the debate on NRK yesterday?
B|Ja, den ene politikeren avbrøt hele tiden.|Да, один политик всё время перебивал.|Так, один політик увесь час перебивав.|Yes, one politician kept interrupting.
A|En klassisk hersketeknikk.|Классический приём подавления.|Класичний прийом домінування.|A classic master suppression technique.
B|Og argumentene hans var ganske usaklige.|И его аргументы были довольно не по существу.|І його аргументи були досить не по суті.|And his arguments were rather unfair.
A|Hvem var mest overbevisende, synes du?|Кто, по-твоему, был убедительнее?|Хто, на твою думку, був переконливішим?|Who was most convincing, in your view?
B|Det var hun som brukte fakta, ikke følelser.|Та, что опиралась на факты, а не на эмоции.|Та, що спиралася на факти, а не на емоції.|It was she who used facts, not emotions.`},
{no:"Næringsliv",ru:"Бизнес",uk:"Бізнес",en:"Business",g:"c1g1",
tip:{ru:"Причастия как прилагательные: et voksende marked (растущий рынок), en etablert konkurrent (известный конкурент).",uk:"Дієприкметники як прикметники: et voksende marked (зростаючий ринок), en etablert konkurrent (відомий конкурент).",en:"Participles as adjectives: et voksende marked (a growing market), en etablert konkurrent (an established competitor)."},
f:{ru:"Зарегистрировать ИП (enkeltpersonforetak) в Норвегии можно за несколько минут онлайн в Altinn, и регистрация бесплатная.",uk:"Зареєструвати ФОП (enkeltpersonforetak) у Норвегії можна за кілька хвилин онлайн в Altinn, і реєстрація безкоштовна.",en:"You can register a sole proprietorship (enkeltpersonforetak) in Norway online in Altinn in minutes, free of charge."},
w:`en gründer|основатель стартапа|засновник стартапу|founder|🚀
et selskap|компания|компанія|company|🏢
en investor|инвестор|інвестор|investor|💼
omsetning|оборот|оборот|turnover|📊
et overskudd|прибыль|прибуток|profit|📈
et underskudd|убыток|збиток|loss|📉
en konkurrent|конкурент|конкурент|competitor|🥊
markedsandel|доля рынка|частка ринку|market share|🥧
å lansere|запускать (продукт)|запускати (продукт)|to launch|📣
en kunde|клиент|клієнт|customer|🧑‍💼
et styre|правление|правління|board|🪑
et enkeltpersonforetak|ИП|ФОП|sole proprietorship|👤`,
s:`Selskapet økte omsetningen med tjue prosent.|Компания увеличила оборот на двадцать процентов.|Компанія збільшила оборот на двадцять відсотків.|The company increased its turnover by twenty percent.
Vi lanserer appen neste måned.|Мы запускаем приложение в следующем месяце.|Ми запускаємо застосунок наступного місяця.|We're launching the app next month.`,
d:`A|Fortell om gründerideen din.|Расскажи о своей идее стартапа.|Розкажи про свою ідею стартапу.|Tell me about your startup idea.
B|Jeg vil lage en app som hjelper innvandrere å lære norsk.|Я хочу сделать приложение, которое помогает иммигрантам учить норвежский.|Я хочу зробити застосунок, що допомагає іммігрантам вивчати норвезьку.|I want to make an app that helps immigrants learn Norwegian.
A|Hvem er konkurrentene dine?|Кто твои конкуренты?|Хто твої конкуренти?|Who are your competitors?
B|Noen store selskaper, men de er dyre og upersonlige.|Несколько крупных компаний, но они дорогие и безликие.|Кілька великих компаній, але вони дорогі й безособові.|Some big companies, but they're expensive and impersonal.
A|Har du tenkt på å finne en investor?|Ты думал найти инвестора?|Ти думав знайти інвестора?|Have you thought about finding an investor?
B|Først vil jeg vise at det går med overskudd.|Сначала хочу показать, что это приносит прибыль.|Спершу хочу показати, що це приносить прибуток.|First I want to show that it makes a profit.`},
{no:"Klima og politikk",ru:"Климат и политика",uk:"Клімат і політика",en:"Climate and politics",g:"c1g2",
tip:{ru:"Нереальное условие в споре: Hadde vi startet tidligere, ville overgangen vært lettere (Начни мы раньше, переход был бы легче).",uk:"Нереальна умова в дискусії: Hadde vi startet tidligere, ville overgangen vært lettere (Якби ми почали раніше, перехід був би легшим).",en:"Counterfactual in debate: Hadde vi startet tidligere, ville overgangen vært lettere."},
f:{ru:"Норвегия планирует сократить выбросы минимум на 55% к 2030 году по сравнению с 1990-м — оставаясь при этом крупным экспортёром нефти и газа.",uk:"Норвегія планує скоротити викиди щонайменше на 55% до 2030 року порівняно з 1990-м — залишаючись при цьому великим експортером нафти й газу.",en:"Norway aims to cut emissions by at least 55% by 2030 compared with 1990 — while remaining a major oil and gas exporter."},
w:`klimaendringer|изменение климата|зміна клімату|climate change|🌡️
et klimamål|климатическая цель|кліматична ціль|climate target|🎯
karbonfangst|улавливание углерода|уловлювання вуглецю|carbon capture|🏭
oljenæringen|нефтяная отрасль|нафтова галузь|the oil industry|🛢️
en klimaavgift|климатический налог|кліматичний податок|climate tax|💸
en elbil|электромобиль|електромобіль|electric car|🔌
en målkonflikt|конфликт целей|конфлікт цілей|conflicting goals|⚔️
å fase ut|постепенно отказываться|поступово відмовлятися|to phase out|⏬
en overgang|переход|перехід|transition|🔄
ekstremvær|экстремальная погода|екстремальна погода|extreme weather|🌪️
en kvote|квота|квота|quota|📜
havvind|морская ветроэнергетика|офшорна вітроенергетика|offshore wind|🌬️`,
s:`Oljenæringen bør fases ut gradvis.|От нефтяной отрасли нужно отказываться постепенно.|Від нафтової галузі слід відмовлятися поступово.|The oil industry should be phased out gradually.
Hadde vi startet tidligere, ville overgangen vært lettere.|Начни мы раньше, переход был бы легче.|Якби ми почали раніше, перехід був би легшим.|Had we started earlier, the transition would have been easier.`,
d:`A|Bør Norge slutte å lete etter mer olje?|Должна ли Норвегия перестать искать новую нефть?|Чи має Норвегія припинити шукати нову нафту?|Should Norway stop looking for more oil?
B|Det er en klar målkonflikt mellom klima og arbeidsplasser.|Это явный конфликт между климатом и рабочими местами.|Це явний конфлікт між кліматом і робочими місцями.|There's a clear conflict between climate and jobs.
A|Men ekstremværet blir jo verre for hvert år.|Но ведь экстремальная погода с каждым годом хуже.|Але ж екстремальна погода щороку гіршає.|But extreme weather is getting worse every year.
B|Derfor mener jeg at næringen bør fases ut gradvis.|Поэтому я считаю, что отрасль надо сворачивать постепенно.|Тому я вважаю, що галузь слід згортати поступово.|That's why I think the industry should be phased out gradually.
A|Og hva skal erstatte inntektene?|А чем заменить доходы?|А чим замінити доходи?|And what will replace the income?
B|Havvind og karbonfangst kan bli viktige næringer.|Морской ветер и улавливание углерода могут стать важными отраслями.|Офшорний вітер і уловлювання вуглецю можуть стати важливими галузями.|Offshore wind and carbon capture could become important industries.`}
],
C2:[
{no:"Humor",ru:"Юмор",uk:"Гумор",en:"Humour",g:"c2g2",
tip:{ru:"Частицы создают иронию: «Det var jo hyggelig» с нужной интонацией может значить ровно противоположное.",uk:"Частки створюють іронію: «Det var jo hyggelig» з потрібною інтонацією може означати якраз протилежне.",en:"Particles create irony: “Det var jo hyggelig” with the right tone can mean the exact opposite."},
f:{ru:"Норвежцы и шведы обожают шутить друг о друге — классический анекдот начинается словами «En nordmann, en svenske og en danske…».",uk:"Норвежці й шведи обожнюють жартувати одне про одного — класичний анекдот починається словами «En nordmann, en svenske og en danske…».",en:"Norwegians and Swedes love joking about each other — the classic joke begins “En nordmann, en svenske og en danske…”."},
w:`et ordspill|игра слов|гра слів|pun|🤹
selvironi|самоирония|самоіронія|self-irony|🙃
tørrvittig|с сухим юмором|із сухим гумором|dry-witted|😐
en vits|анекдот, шутка|анекдот, жарт|joke|😂
poenget|соль, суть шутки|суть жарту|the punchline|💡
å tulle|шутить, дурачиться|жартувати, дуріти|to joke around|🤪
å erte|дразнить|дражнити|to tease|😜
fleip|шутка, прикол|жарт, прикол|banter|😏
underfundig|тонкий, лукавый|тонкий, лукавий|subtle, sly|🧐
å ta noe bokstavelig|понимать буквально|розуміти буквально|to take something literally|📏
en svenskevits|анекдот про шведов|анекдот про шведів|a joke about Swedes|🇸🇪
satire|сатира|сатира|satire|📰`,
s:`Det var bare fleip, ikke ta det så bokstavelig!|Это просто шутка, не понимай так буквально!|Це просто жарт, не сприймай так буквально!|It was just banter, don't take it so literally!
Han har en tørrvittig og underfundig humor.|У него сухой и тонкий юмор.|У нього сухий і тонкий гумор.|He has a dry and subtle sense of humour.`,
d:`A|Nordmenn har en ganske tørrvittig humor, synes du ikke?|У норвежцев довольно сухой юмор, не находишь?|У норвежців досить сухий гумор, не вважаєш?|Norwegians have quite a dry humour, don't you think?
B|Jo, det tok meg tid å skjønne når de tullet.|Да, мне понадобилось время, чтобы понять, когда они шутят.|Так, мені знадобився час, щоб зрозуміти, коли вони жартують.|Yes, it took me a while to understand when they were joking.
A|Selvironi er nok nøkkelen.|Самоирония — вот ключ, наверное.|Самоіронія — мабуть, ключ.|Self-irony is probably the key.
B|Ja, og man må ikke ta alt så bokstavelig.|Да, и не надо всё понимать буквально.|Так, і не треба все розуміти буквально.|Yes, and you mustn't take everything so literally.
A|Akkurat. Og svenskevitser er obligatoriske!|Именно. А шутки про шведов — обязательны!|Саме так. А жарти про шведів — обов'язкові!|Exactly. And jokes about Swedes are mandatory!
B|Da må jeg lære meg noen før julebordet.|Тогда надо выучить парочку до корпоратива.|Тоді треба вивчити кілька до корпоративу.|Then I need to learn a few before the Christmas party.`},
{no:"Dialekter og slang",ru:"Диалекты и сленг",uk:"Діалекти й сленг",en:"Dialects and slang",g:"c2g1",
tip:{ru:"В Норвегии нет «стандартного» устного языка: люди говорят на своём диалекте везде — на ТВ, на работе и даже в парламенте.",uk:"У Норвегії немає «стандартної» усної мови: люди говорять своїм діалектом усюди — на ТБ, на роботі й навіть у парламенті.",en:"There's no “standard” spoken Norwegian: people use their dialect everywhere — on TV, at work, even in parliament."},
f:{ru:"Трёнделагское «itj» и северное «æ» так узнаваемы, что по одному слову норвежцы понимают, откуда ты.",uk:"Тренделагське «itj» і північне «æ» такі впізнавані, що з одного слова норвежці розуміють, звідки ти.",en:"Trøndelag's “itj” and northern “æ” are so recognisable that one word tells Norwegians where you're from."},
w:`æ|я (= jeg, север)|я (= jeg, північ)|I (= jeg, north)|🗣️
mæ|меня (= meg)|мене (= meg)|me (= meg)|🙋
itj|не (= ikke, Трёнделаг)|не (= ikke, Тренделаг)|not (= ikke, Trøndelag)|🚫
kor|где; как (= hvor, hvordan)|де; як (= hvor, hvordan)|where; how|📍
døm|они (= de)|вони (= de)|they (= de)|👥
ka|что (= hva)|що (= hva)|what (= hva)|❓
åssen|как (= hvordan, Осло)|як (= hvordan, Осло)|how (= hvordan, Oslo)|🤔
digg|вкусно, классно|смачно, класно|yummy, great|😋
å chille|расслабляться|розслаблятися|to chill|😎
kjipt|отстой, жаль|відстій, шкода|lame, too bad|😒
sykt|очень, жутко|дуже, страшенно|crazy (very)|🤯
gidder ikke|неохота|ліньки|can't be bothered|😩`,
s:`Æ veit itj kor døm bor.|Я не знаю, где они живут.|Я не знаю, де вони живуть.|I don't know where they live.
Pizzaen var sykt digg!|Пицца была жутко вкусная!|Піца була страшенно смачна!|The pizza was crazy good!`,
d:`A|Ka du driv med i helga?|Что ты делаешь на выходных?|Що ти робиш на вихідних?|What are you up to at the weekend?
B|Æ ska bare chille, æ gidd itj å gjør nåkka.|Просто отдохну, ничего делать неохота.|Просто відпочину, нічого робити не хочеться.|I'm just going to chill, can't be bothered to do anything.
A|Kjipt! Døm har konsert i byen.|Жаль! У них концерт в городе.|Шкода! У них концерт у місті.|Too bad! They have a concert in town.
B|Seriøst? Er det gratis?|Серьёзно? Бесплатный?|Серйозно? Безкоштовний?|Seriously? Is it free?
A|Ja, og det blir sykt bra!|Да, и будет жутко круто!|Так, і буде страшенно круто!|Yes, and it's going to be crazy good!
B|Ok, da bli æ med likevel.|Ладно, тогда всё-таки пойду.|Гаразд, тоді таки піду.|Okay, then I'll come along after all.`},
{no:"Historie",ru:"История",uk:"Історія",en:"History",g:"c2g3",
tip:{ru:"Исторические тексты любят пассив и плюсквамперфект: Landet hadde vært i union med Danmark i over 400 år.",uk:"Історичні тексти люблять пасив і плюсквамперфект: Landet hadde vært i union med Danmark i over 400 år.",en:"History texts love passives and the pluperfect: Landet hadde vært i union med Danmark i over 400 år."},
f:{ru:"Полностью независимой Норвегия стала только в 1905 году, когда мирно распалась уния со Швецией.",uk:"Повністю незалежною Норвегія стала лише 1905 року, коли мирно розпалася унія зі Швецією.",en:"Norway only became fully independent in 1905, when the union with Sweden was peacefully dissolved."},
w:`vikingtiden|эпоха викингов|доба вікінгів|the Viking Age|⚔️
en rune|руна|руна|rune|🪨
unionen med Danmark|уния с Данией|унія з Данією|the union with Denmark|🇩🇰
selvstendighet|независимость|незалежність|independence|🗽
okkupasjonen|оккупация|окупація|the occupation|🪖
motstandsbevegelsen|движение Сопротивления|рух опору|the resistance movement|✊
en konge|король|король|king|👑
en utvandrer|эмигрант|емігрант|emigrant|🚢
oljefunnet|открытие нефти|відкриття нафти|the oil discovery|🛢️
en epoke|эпоха|епоха|era|⏳
å erobre|завоёвывать|завойовувати|to conquer|🏰
ei saga|сага|сага|saga|📜`,
s:`Norge ble selvstendig i 1905.|Норвегия стала независимой в 1905 году.|Норвегія стала незалежною 1905 року.|Norway became independent in 1905.
Oljefunnet i 1969 forandret landet for alltid.|Открытие нефти в 1969 году навсегда изменило страну.|Відкриття нафти 1969 року назавжди змінило країну.|The oil discovery in 1969 changed the country forever.`,
d:`A|Visste du at Norge var i union med Danmark i over 400 år?|Ты знал, что Норвегия была в унии с Данией больше 400 лет?|Ти знав, що Норвегія була в унії з Данією понад 400 років?|Did you know Norway was in a union with Denmark for over 400 years?
B|Ja, og deretter med Sverige fram til 1905.|Да, а потом со Швецией до 1905 года.|Так, а потім зі Швецією до 1905 року.|Yes, and then with Sweden until 1905.
A|Mange utvandret til Amerika på 1800-tallet også.|Многие ещё и эмигрировали в Америку в XIX веке.|Багато хто ще й емігрував до Америки в XIX столітті.|Many also emigrated to America in the 1800s.
B|Det var et fattig land før oljefunnet.|До открытия нефти это была бедная страна.|До відкриття нафти це була бідна країна.|It was a poor country before the oil discovery.
A|Og under okkupasjonen var motstandsbevegelsen sterk.|А во время оккупации было сильное Сопротивление.|А під час окупації був сильний рух опору.|And during the occupation the resistance movement was strong.
B|Historien forklarer mye av dagens identitet.|История объясняет многое в сегодняшней идентичности.|Історія пояснює багато в сьогоднішній ідентичності.|History explains much of today's identity.`},
{no:"Poetisk språk",ru:"Поэтический язык",uk:"Поетична мова",en:"Poetic language",g:"c2g2",
tip:{ru:"Поэзия часто выносит образ вперёд (топикализация): «I skumringen hvisket havet» — глагол всё равно на втором месте!",uk:"Поезія часто виносить образ уперед (топікалізація): «I skumringen hvisket havet» — дієслово все одно на другому місці!",en:"Poetry often fronts the image: “I skumringen hvisket havet” — the verb still comes second!"},
f:{ru:"Один из самых любимых поэтов Норвегии, Улав Х. Хауге, всю жизнь был садоводом в Хардангере и писал короткие тихие стихи на нюнорске.",uk:"Один із найулюбленіших поетів Норвегії, Олав Г. Гауге, усе життя був садівником у Гардангері й писав короткі тихі вірші нюношком.",en:"One of Norway's best-loved poets, Olav H. Hauge, was a fruit farmer in Hardanger all his life and wrote short, quiet poems in Nynorsk."},
w:`skumring|сумерки|сутінки|dusk|🌆
demring|рассвет|світанок|dawn|🌅
en lengsel|тоска, томление|туга, жага|longing|💭
stillhet|тишина|тиша|silence|🤫
et blikk|взгляд|погляд|gaze|👁️
flyktig|мимолётный|швидкоплинний|fleeting|🍃
å gløde|светиться, тлеть|жевріти|to glow|✨
dønning|мёртвая зыбь|мертва брижа|swell|🌊
et minne|воспоминание|спогад|memory|🖼️
å hviske|шептать|шепотіти|to whisper|🗨️
evighet|вечность|вічність|eternity|♾️
ei lysning|просвет|просвіт|gleam, clearing|🌤️`,
s:`I skumringen hvisket havet om evighet.|В сумерках море шептало о вечности.|У сутінках море шепотіло про вічність.|At dusk the sea whispered of eternity.
Lykken er flyktig som en drøm.|Счастье мимолётно, как сон.|Щастя швидкоплинне, як сон.|Happiness is fleeting like a dream.`,
d:`A|Hvorfor liker du dikt?|Почему ты любишь стихи?|Чому ти любиш вірші?|Why do you like poems?
B|Fordi de sier mye med få ord.|Потому что они говорят многое немногими словами.|Бо вони кажуть багато небагатьма словами.|Because they say a lot with few words.
A|Har du et favorittdikt?|У тебя есть любимое стихотворение?|У тебе є улюблений вірш?|Do you have a favourite poem?
B|Et av Olav H. Hauge, om stillhet og lengsel.|Одно у Улава Х. Хауге, о тишине и тоске.|Один в Олава Г. Гауге, про тишу й тугу.|One by Olav H. Hauge, about silence and longing.
A|Det minner meg om skumringen ved fjorden.|Это напоминает мне сумерки у фьорда.|Це нагадує мені сутінки біля фіорду.|That reminds me of dusk by the fjord.
B|Nettopp. Et flyktig øyeblikk som varer evig.|Именно. Мимолётный миг, который длится вечно.|Саме так. Швидкоплинна мить, що триває вічно.|Exactly. A fleeting moment that lasts forever.`}
]};
