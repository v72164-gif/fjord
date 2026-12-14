// Grammar drills data + extra topics
window.VERBS=`være|er|var|har vært|быть|бути|to be
ha|har|hadde|har hatt|иметь|мати|to have
gjøre|gjør|gjorde|har gjort|делать|робити|to do
si|sier|sa|har sagt|сказать|сказати|to say
gå|går|gikk|har gått|идти|іти|to go
komme|kommer|kom|har kommet|приходить|приходити|to come
se|ser|så|har sett|видеть|бачити|to see
få|får|fikk|har fått|получать|отримувати|to get
ta|tar|tok|har tatt|брать|брати|to take
gi|gir|ga|har gitt|давать|давати|to give
vite|vet|visste|har visst|знать|знати|to know
spise|spiser|spiste|har spist|есть|їсти|to eat
drikke|drikker|drakk|har drukket|пить|пити|to drink
sove|sover|sov|har sovet|спать|спати|to sleep
skrive|skriver|skrev|har skrevet|писать|писати|to write
lese|leser|leste|har lest|читать|читати|to read
snakke|snakker|snakket|har snakket|говорить|говорити|to speak
jobbe|jobber|jobbet|har jobbet|работать|працювати|to work
bo|bor|bodde|har bodd|жить|жити|to live
kjøpe|kjøper|kjøpte|har kjøpt|покупать|купувати|to buy
selge|selger|solgte|har solgt|продавать|продавати|to sell
lære|lærer|lærte|har lært|учить|вчити|to learn
reise|reiser|reiste|har reist|путешествовать|подорожувати|to travel
kjøre|kjører|kjørte|har kjørt|водить, ехать|водити, їхати|to drive
synge|synger|sang|har sunget|петь|співати|to sing
finne|finner|fant|har funnet|находить|знаходити|to find
sitte|sitter|satt|har sittet|сидеть|сидіти|to sit
ligge|ligger|lå|har ligget|лежать|лежати|to lie
stå|står|sto/stod|har stått|стоять|стояти|to stand
legge|legger|la|har lagt|класть|класти|to lay, put
sette|setter|satte|har satt|ставить|ставити|to set, put
spørre|spør|spurte|har spurt|спрашивать|питати|to ask
svare|svarer|svarte|har svart|отвечать|відповідати|to answer
vinne|vinner|vant|har vunnet|выигрывать|вигравати|to win
hjelpe|hjelper|hjalp|har hjulpet|помогать|допомагати|to help
bli|blir|ble|har blitt|становиться|ставати|to become
dra|drar|dro|har dratt|уезжать|їхати|to leave, go
løpe|løper|løp|har løpt|бегать|бігати|to run
glemme|glemmer|glemte|har glemt|забывать|забувати|to forget
huske|husker|husket|har husket|помнить|пам'ятати|to remember
like|liker|likte|har likt|нравиться|подобатися|to like
tenke|tenker|tenkte|har tenkt|думать|думати|to think
bruke|bruker|brukte|har brukt|использовать|використовувати|to use
prøve|prøver|prøvde|har prøvd|пробовать|пробувати|to try
bygge|bygger|bygde/bygget|har bygd/har bygget|строить|будувати|to build
fly|flyr|fløy|har fløyet/har flydd|летать|літати|to fly
gråte|gråter|gråt|har grått|плакать|плакати|to cry
le|ler|lo|har ledd|смеяться|сміятися|to laugh
treffe|treffer|traff|har truffet|встречать|зустрічати|to meet
velge|velger|valgte|har valgt|выбирать|обирати|to choose`;
// gender|indef|def|pl|def pl|ru|uk|en
window.NOUNS=`m|en bil|bilen|biler|bilene|машина|машина|car
m|en gutt|gutten|gutter|guttene|мальчик|хлопчик|boy
f|ei jente/en jente|jenta/jenten|jenter|jentene|девочка|дівчинка|girl
n|et hus|huset|hus|husene|дом|будинок|house
n|et eple|eplet|epler|eplene|яблоко|яблуко|apple
m|en stol|stolen|stoler|stolene|стул|стілець|chair
f|ei bok/en bok|boka/boken|bøker|bøkene|книга|книжка|book
m|en mann|mannen|menn|mennene|мужчина|чоловік|man
f|ei kvinne/en kvinne|kvinna/kvinnen|kvinner|kvinnene|женщина|жінка|woman
n|et barn|barnet|barn|barna|ребёнок|дитина|child
m|en venn|vennen|venner|vennene|друг|друг|friend
n|et bord|bordet|bord|bordene|стол|стіл|table
m|en sko|skoen|sko|skoene|ботинок|черевик|shoe
f|ei hånd/en hånd|hånda/hånden|hender|hendene|рука (кисть)|рука (кисть)|hand
m|en fot|foten|føtter|føttene|ступня|стопа|foot
n|et øye|øyet|øyne|øynene|глаз|око|eye
m|en lærer|læreren|lærere|lærerne|учитель|учитель|teacher
m|en dag|dagen|dager|dagene|день|день|day
f|ei uke/en uke|uka/uken|uker|ukene|неделя|тиждень|week
n|et år|året|år|årene|год|рік|year
n|et rom|rommet|rom|rommene|комната|кімната|room
m|en by|byen|byer|byene|город|місто|city
n|et land|landet|land|landene|страна|країна|country
m|en bror|broren|brødre|brødrene|брат|брат|brother
f|ei søster/en søster|søstera/søsteren|søstre|søstrene|сестра|сестра|sister
m|en far|faren|fedre|fedrene|отец|батько|father
f|ei mor/en mor|mora/moren|mødre|mødrene|мать|мати|mother
n|et vindu|vinduet|vinduer|vinduene|окно|вікно|window
m|en nøkkel|nøkkelen|nøkler|nøklene|ключ|ключ|key
n|et språk|språket|språk|språkene|язык|мова|language
m|en time|timen|timer|timene|час; урок|година; урок|hour; lesson
f|ei dør/en dør|døra/døren|dører|dørene|дверь|двері|door
n|et kne|kneet|knær|knærne|колено|коліно|knee
m|en sommer|sommeren|somrer|somrene|лето|літо|summer
n|et tre|treet|trær|trærne|дерево|дерево|tree
m|en ting|tingen|ting|tingene|вещь|річ|thing
f|ei seng/en seng|senga/sengen|senger|sengene|кровать|ліжко|bed
n|et glass|glasset|glass|glassene|стакан|склянка|glass
m|en kopp|koppen|kopper|koppene|чашка|чашка|cup
n|et ord|ordet|ord|ordene|слово|слово|word`;
// base|neuter|plural/definite|comparative|superlative|ru|uk|en
window.ADJS=`stor|stort|store|større|størst|большой|великий|big
liten|lite|små|mindre|minst|маленький|маленький|small
god|godt|gode|bedre|best|хороший|добрий|good
gammel|gammelt|gamle|eldre|eldst|старый|старий|old
ung|ungt|unge|yngre|yngst|молодой|молодий|young
lang|langt|lange|lengre|lengst|длинный|довгий|long
dårlig|dårlig|dårlige|verre/dårligere|verst/dårligst|плохой|поганий|bad
fin|fint|fine|finere|finest|красивый, хороший|гарний|nice
pen|pent|pene|penere|penest|красивый|гарний|pretty
dyr|dyrt|dyre|dyrere|dyrest|дорогой|дорогий|expensive
billig|billig|billige|billigere|billigst|дешёвый|дешевий|cheap
varm|varmt|varme|varmere|varmest|тёплый|теплий|warm
kald|kaldt|kalde|kaldere|kaldest|холодный|холодний|cold
rask|raskt|raske|raskere|raskest|быстрый|швидкий|fast
tung|tungt|tunge|tyngre|tyngst|тяжёлый|важкий|heavy
lett|lett|lette|lettere|lettest|лёгкий|легкий|light, easy
ny|nytt|nye|nyere|nyest|новый|новий|new
blå|blått|blå|blåere|blåest|синий|синій|blue
interessant|interessant|interessante|mer interessant|mest interessant|интересный|цікавий|interesting
vanskelig|vanskelig|vanskelige|vanskeligere|vanskeligst|трудный|складний|difficult
glad|glad|glade|gladere|gladest|радостный|радісний|happy
høy|høyt|høye|høyere|høyest|высокий|високий|tall, high
lav|lavt|lave|lavere|lavest|низкий|низький|low
sterk|sterkt|sterke|sterkere|sterkest|сильный|сильний|strong`;
// English irregular verbs: base|past|participle|ru|uk
window.ENVERBS=`be|was/were|been|быть|бути
have|had|had|иметь|мати
do|did|done|делать|робити
go|went|gone|идти|іти
see|saw|seen|видеть|бачити
take|took|taken|брать|брати
give|gave|given|давать|давати
come|came|come|приходить|приходити
eat|ate|eaten|есть|їсти
drink|drank|drunk|пить|пити
write|wrote|written|писать|писати
speak|spoke|spoken|говорить|говорити
break|broke|broken|ломать|ламати
buy|bought|bought|покупать|купувати
bring|brought|brought|приносить|приносити
think|thought|thought|думать|думати
teach|taught|taught|учить|навчати
catch|caught|caught|ловить|ловити
find|found|found|находить|знаходити
make|made|made|делать|робити
know|knew|known|знать|знати
begin|began|begun|начинать|починати
swim|swam|swum|плавать|плавати
sing|sang|sung|петь|співати
run|ran|run|бегать|бігати
sleep|slept|slept|спать|спати
feel|felt|felt|чувствовать|відчувати
leave|left|left|уходить|іти геть
meet|met|met|встречать|зустрічати
pay|paid|paid|платить|платити
say|said|said|сказать|сказати
tell|told|told|рассказывать|розповідати
sell|sold|sold|продавать|продавати
read|read|read|читать|читати
put|put|put|класть|класти
choose|chose|chosen|выбирать|обирати
forget|forgot|forgotten|забывать|забувати
get|got|got/gotten|получать|отримувати
fly|flew|flown|летать|літати
fall|fell|fallen|падать|падати`;
// word-order sentences (no|ru|uk|en)
window.WORDORDER=`I morgen skal jeg jobbe hjemme.|Завтра я буду работать из дома.|Завтра я працюватиму вдома.|Tomorrow I'm going to work from home.
Hver dag drikker hun kaffe.|Каждый день она пьёт кофе.|Щодня вона п'є каву.|Every day she drinks coffee.
Nå bor vi i Bergen.|Сейчас мы живём в Бергене.|Зараз ми живемо в Бергені.|Now we live in Bergen.
Hvorfor kommer du ikke?|Почему ты не придёшь?|Чому ти не прийдеш?|Why aren't you coming?
Jeg vet at han ikke liker fisk.|Я знаю, что он не любит рыбу.|Я знаю, що він не любить рибу.|I know he doesn't like fish.
Hun sier at hun aldri har vært i Tromsø.|Она говорит, что никогда не была в Тромсё.|Вона каже, що ніколи не була в Тромсе.|She says she has never been to Tromsø.
Når jeg kommer hjem, lager jeg middag.|Когда я прихожу домой, я готовлю ужин.|Коли я приходжу додому, я готую вечерю.|When I get home, I make dinner.
Hvis det regner, blir vi inne.|Если пойдёт дождь, мы останемся дома.|Якщо піде дощ, ми залишимося вдома.|If it rains, we'll stay inside.
Fordi jeg var syk, kom jeg ikke.|Так как я болел, я не пришёл.|Оскільки я хворів, я не прийшов.|Because I was ill, I didn't come.
Har du noen gang sett nordlys?|Ты когда-нибудь видел северное сияние?|Ти колись бачив північне сяйво?|Have you ever seen the northern lights?
Derfor må vi begynne tidlig.|Поэтому нам нужно начать рано.|Тому нам треба почати рано.|That's why we have to start early.
Han spurte om jeg ville bli med.|Он спросил, хочу ли я пойти с ними.|Він запитав, чи хочу я піти з ними.|He asked if I wanted to come along.
Boka som jeg leser, er spennende.|Книга, которую я читаю, захватывающая.|Книжка, яку я читаю, захоплива.|The book I'm reading is exciting.
I fjor reiste vi til Spania.|В прошлом году мы ездили в Испанию.|Торік ми їздили до Іспанії.|Last year we travelled to Spain.
Etter jobben går jeg ofte på tur.|После работы я часто гуляю.|Після роботи я часто гуляю.|After work I often go for a walk.
Jeg tror ikke at det blir snø.|Я не думаю, что будет снег.|Я не думаю, що буде сніг.|I don't think it'll snow.
Selv om det var kaldt, badet vi.|Хотя было холодно, мы купались.|Хоча було холодно, ми купалися.|Even though it was cold, we went swimming.
Hva gjorde du i helgen?|Что ты делал на выходных?|Що ти робив на вихідних?|What did you do at the weekend?`;

window.GRAMMAR.no.push(
{id:"a1g4",lv:"A1",t:{ru:"Притяжательные: min, din, vår…",uk:"Присвійні: min, din, vår…",en:"Possessives: min, din, vår…"},
x:{ru:"Притяжательное местоимение обычно стоит <b>после</b> существительного в определённой форме: bil<b>en min</b> (моя машина), hus<b>et mitt</b>, bok<b>a mi</b>, barn<b>a mine</b>. Оно согласуется с родом:<table><tr><th></th><th>en</th><th>ei</th><th>et</th><th>мн.</th></tr><tr><td>мой</td><td>min</td><td>mi</td><td>mitt</td><td>mine</td></tr><tr><td>твой</td><td>din</td><td>di</td><td>ditt</td><td>dine</td></tr><tr><td>наш</td><td>vår</td><td>vår</td><td>vårt</td><td>våre</td></tr></table><b>hans</b> (его), <b>hennes</b> (её), <b>deres</b> (ваш, их) не меняются.",
uk:"Присвійний займенник зазвичай стоїть <b>після</b> іменника в означеній формі: bil<b>en min</b> (моя машина), hus<b>et mitt</b>, bok<b>a mi</b>, barn<b>a mine</b>. Він узгоджується з родом:<table><tr><th></th><th>en</th><th>ei</th><th>et</th><th>мн.</th></tr><tr><td>мій</td><td>min</td><td>mi</td><td>mitt</td><td>mine</td></tr><tr><td>твій</td><td>din</td><td>di</td><td>ditt</td><td>dine</td></tr><tr><td>наш</td><td>vår</td><td>vår</td><td>vårt</td><td>våre</td></tr></table><b>hans</b> (його), <b>hennes</b> (її), <b>deres</b> (ваш, їхній) не змінюються.",
en:"The possessive usually comes <b>after</b> the noun in its definite form: bil<b>en min</b> (my car), hus<b>et mitt</b>, bok<b>a mi</b>, barn<b>a mine</b>. It agrees with gender:<table><tr><th></th><th>en</th><th>ei</th><th>et</th><th>pl.</th></tr><tr><td>my</td><td>min</td><td>mi</td><td>mitt</td><td>mine</td></tr><tr><td>your</td><td>din</td><td>di</td><td>ditt</td><td>dine</td></tr><tr><td>our</td><td>vår</td><td>vår</td><td>vårt</td><td>våre</td></tr></table><b>hans</b> (his), <b>hennes</b> (her), <b>deres</b> (your pl., their) never change."},
sch:[[["X","bilen"],["Y","min"]],[["X","huset"],["Y","mitt"]],[["X","barna"],["Y","mine"]]],
ex:["Dette er bilen min.|Это моя машина.|Це моя машина.|This is my car.","Hvor er nøklene dine?|Где твои ключи?|Де твої ключі?|Where are your keys?","Huset vårt er gammelt.|Наш дом старый.|Наш будинок старий.|Our house is old."],
q:[["Huset ___ er stort. (мой)","mitt|min|mine",0],["Barna ___ heter Mia og Leo. (мои)","mine|min|mitt",0],["Boka ___ er spennende. (её)","hennes|henne|hun",0],["Hvor er jakka ___? (твоя)","di|ditt|dine",0]]},
{id:"a1g5",lv:"A1",t:{ru:"Вопросительные слова",uk:"Питальні слова",en:"Question words"},
x:{ru:"<table><tr><td>hva</td><td>что</td><td>hvem</td><td>кто</td></tr><tr><td>hvor</td><td>где, куда</td><td>når</td><td>когда</td></tr><tr><td>hvorfor</td><td>почему</td><td>hvordan</td><td>как</td></tr><tr><td>hvilken / hvilket / hvilke</td><td>какой</td><td>hvor mye / mange</td><td>сколько</td></tr></table>После вопросительного слова <b>сразу идёт глагол</b>, потом подлежащее: Hvor <b>bor</b> du? Hva <b>heter</b> hun? «Hvor mye» — для неисчисляемого (penger), «hvor mange» — для исчисляемого (barn).",
uk:"<table><tr><td>hva</td><td>що</td><td>hvem</td><td>хто</td></tr><tr><td>hvor</td><td>де, куди</td><td>når</td><td>коли</td></tr><tr><td>hvorfor</td><td>чому</td><td>hvordan</td><td>як</td></tr><tr><td>hvilken / hvilket / hvilke</td><td>який</td><td>hvor mye / mange</td><td>скільки</td></tr></table>Після питального слова <b>одразу йде дієслово</b>, потім підмет: Hvor <b>bor</b> du? Hva <b>heter</b> hun? «Hvor mye» — для незлічуваного (penger), «hvor mange» — для злічуваного (barn).",
en:"<table><tr><td>hva</td><td>what</td><td>hvem</td><td>who</td></tr><tr><td>hvor</td><td>where</td><td>når</td><td>when</td></tr><tr><td>hvorfor</td><td>why</td><td>hvordan</td><td>how</td></tr><tr><td>hvilken / hvilket / hvilke</td><td>which</td><td>hvor mye / mange</td><td>how much / many</td></tr></table>The <b>verb comes right after</b> the question word: Hvor <b>bor</b> du? “Hvor mye” for uncountables (penger), “hvor mange” for countables (barn)."},
sch:[[["C","Hvor"],["V","bor"],["S","du?"]],[["C","Når"],["V","begynner"],["S","kurset?"]]],
ex:["Når begynner kurset?|Когда начинается курс?|Коли починається курс?|When does the course start?","Hvem er det?|Кто это?|Хто це?|Who is it?","Hvor mange barn har du?|Сколько у тебя детей?|Скільки в тебе дітей?|How many children do you have?"],
q:[["___ bor du? (где)","Hvor|Hva|Hvem",0],["___ kommer du? (когда)","Når|Hvordan|Hvorfor",0],["Hvor ___ koster det?","mye|mange|når",0],["Hvor ___ søsken har du?","mange|mye|hvilke",0]]},
{id:"a2g4",lv:"A2",t:{ru:"Степени сравнения",uk:"Ступені порівняння",en:"Comparison of adjectives"},
x:{ru:"Обычно: <b>-ere</b> и <b>-est</b>: billig – billig<b>ere</b> – billig<b>st</b>. «Чем» = <b>enn</b>: Oslo er større <b>enn</b> Bergen. Неправильные: god – bedre – best, stor – større – størst, liten – mindre – minst, gammel – eldre – eldst, ung – yngre – yngst, mange – flere – flest, mye – mer – mest. Длинные слова: <b>mer / mest</b> interessant. Превосходная в определённой форме получает -e: den stør<b>ste</b> byen.",
uk:"Зазвичай: <b>-ere</b> і <b>-est</b>: billig – billig<b>ere</b> – billig<b>st</b>. «Ніж» = <b>enn</b>: Oslo er større <b>enn</b> Bergen. Неправильні: god – bedre – best, stor – større – størst, liten – mindre – minst, gammel – eldre – eldst, ung – yngre – yngst, mange – flere – flest, mye – mer – mest. Довгі слова: <b>mer / mest</b> interessant. Найвищий ступінь в означеній формі отримує -e: den stør<b>ste</b> byen.",
en:"Usually <b>-ere</b> and <b>-est</b>: billig – billig<b>ere</b> – billig<b>st</b>. “Than” = <b>enn</b>. Irregular: god – bedre – best, stor – større – størst, liten – mindre – minst, gammel – eldre – eldst, ung – yngre – yngst, mange – flere – flest, mye – mer – mest. Long words: <b>mer / mest</b> interessant. Definite superlatives add -e: den stør<b>ste</b> byen."},
sch:[[["X","billig"],["Z","→"],["Y","billigere"],["Z","→"],["Y","billigst"]],[["S","Oslo"],["V","er"],["O","større"],["C","enn"],["O","Bergen"]]],
ex:["Bergen er mindre enn Oslo.|Берген меньше Осло.|Берген менший за Осло.|Bergen is smaller than Oslo.","Dette er den beste kafeen i byen.|Это лучшее кафе в городе.|Це найкраще кафе в місті.|This is the best café in town.","Norsk er lettere enn jeg trodde.|Норвежский легче, чем я думал.|Норвезька легша, ніж я думав.|Norwegian is easier than I thought."],
q:[["Oslo er ___ enn Bergen. (stor)","større|storere|mer stor",0],["Hun er ___ i klassen. (god)","best|godest|bedre",0],["Han er eldre ___ meg.","enn|som|av",0],["Denne boka er ___ enn den. (interessant)","mer interessant|interessantere|mest interessant",0]]},
{id:"a2g5",lv:"A2",t:{ru:"Предлоги i, på, til, fra",uk:"Прийменники i, på, til, fra",en:"Prepositions i, på, til, fra"},
x:{ru:"<b>i</b> — «в» внутри: i Norge, i Oslo, i stua, i bilen. <b>på</b> — «на», а ещё многие места и занятия: på jobb, på skolen, på kino, på butikken, på kjøkkenet, på badet. <b>til</b> — куда: til Bergen, til legen. <b>fra</b> — откуда: fra Ukraina. Время: i dag, i morgen, i fjor, i 2020, på mandag, om morgenen, om sommeren.",
uk:"<b>i</b> — «в» усередині: i Norge, i Oslo, i stua, i bilen. <b>på</b> — «на», а ще багато місць і занять: på jobb, på skolen, på kino, på butikken, på kjøkkenet, på badet. <b>til</b> — куди: til Bergen, til legen. <b>fra</b> — звідки: fra Ukraina. Час: i dag, i morgen, i fjor, i 2020, på mandag, om morgenen, om sommeren.",
en:"<b>i</b> = in (inside): i Norge, i Oslo, i stua. <b>på</b> = on, plus many places and activities: på jobb, på skolen, på kino, på butikken, på kjøkkenet. <b>til</b> = to: til Bergen, til legen. <b>fra</b> = from. Time: i dag, i morgen, i fjor, på mandag, om morgenen, om sommeren."},
sch:[[["S","Jeg"],["V","bor"],["A","i Oslo"]],[["S","Jeg"],["V","er"],["A","på jobb"]],[["S","Vi"],["V","reiser"],["A","til Bergen"]]],
ex:["Hun jobber på et sykehus i Bergen.|Она работает в больнице в Бергене.|Вона працює в лікарні в Бергені.|She works at a hospital in Bergen.","Vi går på kino på lørdag.|Мы идём в кино в субботу.|Ми йдемо в кіно в суботу.|We're going to the cinema on Saturday.","Jeg kommer fra Ukraina.|Я из Украины.|Я з України.|I come from Ukraine."],
q:[["Jeg bor ___ Norge.","i|på|til",0],["Han er ___ jobb nå.","på|i|til",0],["Vi skal ___ legen i morgen.","til|på|fra",0],["Barna er ___ skolen.","på|i|fra",0]]},
{id:"a2g6",lv:"A2",t:{ru:"Повелительное наклонение",uk:"Наказовий спосіб",en:"The imperative"},
x:{ru:"Повелительное = инфинитив <b>без конечного -e</b>: spise → <b>spis!</b>, komme → <b>kom!</b>, vente → <b>vent!</b> Короткие глаголы не меняются: gå → gå!, se → se! Отрицание: <b>Ikke</b> glem! Вежливо: «Vær så snill og …», «Kan du …?».",
uk:"Наказовий = інфінітив <b>без кінцевого -e</b>: spise → <b>spis!</b>, komme → <b>kom!</b>, vente → <b>vent!</b> Короткі дієслова не змінюються: gå → gå!, se → se! Заперечення: <b>Ikke</b> glem! Ввічливо: «Vær så snill og …», «Kan du …?».",
en:"Imperative = infinitive <b>without the final -e</b>: spise → <b>spis!</b>, komme → <b>kom!</b>, vente → <b>vent!</b> Short verbs don't change: gå → gå! Negative: <b>Ikke</b> glem! Polite: “Vær så snill og …”, “Kan du …?”."},
sch:[[["Y","Kom"],["A","hit!"]],[["N","Ikke"],["Y","glem"],["O","nøkkelen!"]]],
ex:["Vent litt!|Подожди немного!|Зачекай трохи!|Wait a moment!","Ikke glem passet!|Не забудь паспорт!|Не забудь паспорт!|Don't forget your passport!","Ta bussen, det er raskere.|Садись на автобус, так быстрее.|Сідай на автобус, так швидше.|Take the bus, it's faster."],
q:[["___ hit! (komme)","Kom|Komme|Kommer",0],["___ døra, er du snill. (lukke)","Lukk|Lukke|Lukker",0],["Ikke ___ så fort! (kjøre)","kjør|kjøre|kjører",0]]},
{id:"b1g4",lv:"B1",t:{ru:"noen, ingen, alle, hver",uk:"noen, ingen, alle, hver",en:"noen, ingen, alle, hver"},
x:{ru:"<b>noen</b> — кто-то, какие-то; <b>noe</b> — что-то (и для ср. рода/неисчисляемого). <b>ingen</b> — никто, никакой; <b>ingenting</b> — ничего. <b>alle</b> — все; <b>hver / hvert</b> — каждый (hver dag, hvert år). Важно: в перфекте и с модальными «ingen» заменяют на <b>ikke … noen</b>: Jeg har <b>ikke</b> sett <b>noen</b> (а не «har sett ingen»).",
uk:"<b>noen</b> — хтось, якісь; <b>noe</b> — щось (і для сер. роду/незлічуваного). <b>ingen</b> — ніхто, жоден; <b>ingenting</b> — нічого. <b>alle</b> — усі; <b>hver / hvert</b> — кожен (hver dag, hvert år). Важливо: у перфекті й з модальними «ingen» замінюють на <b>ikke … noen</b>: Jeg har <b>ikke</b> sett <b>noen</b>.",
en:"<b>noen</b> — someone, some; <b>noe</b> — something. <b>ingen</b> — nobody, no; <b>ingenting</b> — nothing. <b>alle</b> — everyone; <b>hver / hvert</b> — each (hver dag, hvert år). In the perfect and with modals use <b>ikke … noen</b> instead of “ingen”: Jeg har <b>ikke</b> sett <b>noen</b>."},
sch:[[["S","Jeg"],["V","har"],["N","ingen"],["O","penger"]],[["S","Jeg"],["M","har"],["N","ikke"],["P","sett"],["O","noen"]]],
ex:["Er det noen hjemme?|Есть кто-нибудь дома?|Є хтось удома?|Is anyone home?","Hun trener hver dag.|Она тренируется каждый день.|Вона тренується щодня.|She trains every day.","Alle var enige.|Все были согласны.|Усі були згодні.|Everyone agreed."],
q:[["Jeg har ___ sett noen.","ikke|ingen|ingenting",0],["Har du ___ spørsmål?","noen|noe|ingen",0],["Vi reiser til Spania ___ år.","hvert|hver|alle",0],["Det er ___ i kjøleskapet. (ничего)","ingenting|ingen|noen",0]]},
{id:"b2g4",lv:"B2",t:{ru:"for å, uten å, ved å и -ende",uk:"for å, uten å, ved å і -ende",en:"for å, uten å, ved å and -ende"},
x:{ru:"<b>for å</b> — чтобы: Jeg lærer norsk <b>for å</b> få jobb. <b>uten å</b> — не делая: Han gikk <b>uten å</b> si noe. <b>ved å</b> — тем, что / путём: Du lærer <b>ved å</b> snakke. Причастие на <b>-ende</b> — «делающий»: en smil<b>ende</b> jente, et voks<b>ende</b> problem; и как наречие: Hun kom løp<b>ende</b> (прибежала).",
uk:"<b>for å</b> — щоб: Jeg lærer norsk <b>for å</b> få jobb. <b>uten å</b> — не роблячи: Han gikk <b>uten å</b> si noe. <b>ved å</b> — тим, що / шляхом: Du lærer <b>ved å</b> snakke. Дієприкметник на <b>-ende</b> — «який робить»: en smil<b>ende</b> jente, et voks<b>ende</b> problem; і як прислівник: Hun kom løp<b>ende</b> (прибігла).",
en:"<b>for å</b> — in order to; <b>uten å</b> — without doing; <b>ved å</b> — by doing. The <b>-ende</b> participle: en smil<b>ende</b> jente (a smiling girl), et voks<b>ende</b> problem; also adverbial: Hun kom løp<b>ende</b> (she came running)."},
sch:[[["S","Jeg"],["V","lærer"],["O","norsk"],["C","for å"],["P","få jobb"]],[["S","Han"],["V","gikk"],["C","uten å"],["P","si noe"]]],
ex:["Hun gikk uten å si ha det.|Она ушла, не попрощавшись.|Вона пішла, не попрощавшись.|She left without saying goodbye.","Vi sparer penger ved å sykle.|Мы экономим, катаясь на велосипеде.|Ми заощаджуємо, їздячи на велосипеді.|We save money by cycling.","Det er et økende problem.|Это растущая проблема.|Це дедалі більша проблема.|It's a growing problem."],
q:[["Jeg lærer norsk ___ å få jobb.","for|uten|ved",0],["Han gikk ___ å betale!","uten|for|ved",0],["Du blir bedre ___ å øve hver dag.","ved|for|uten",0],["en ___ befolkning (vokse)","voksende|voksen|vokst",0]]},
{id:"c1g4",lv:"C1",t:{ru:"Глагол skulle",uk:"Дієслово skulle",en:"The verb skulle"},
x:{ru:"<b>skulle</b> умеет многое: 1) будущее в прошлом: Hun sa at hun <b>skulle</b> komme (сказала, что придёт). 2) «говорят, якобы» (с skal + ha): Han <b>skal ha</b> vunnet (он якобы выиграл). 3) вежливое желание: Jeg <b>skulle gjerne</b> hatt en kaffe. 4) упрёк или «если бы»: Du <b>skulle</b> sett ansiktet hans! (Видел бы ты его лицо!)",
uk:"<b>skulle</b> вміє багато: 1) майбутнє в минулому: Hun sa at hun <b>skulle</b> komme (сказала, що прийде). 2) «кажуть, нібито» (зі skal + ha): Han <b>skal ha</b> vunnet (він нібито виграв). 3) ввічливе бажання: Jeg <b>skulle gjerne</b> hatt en kaffe. 4) докір чи «якби»: Du <b>skulle</b> sett ansiktet hans! (Бачив би ти його обличчя!)",
en:"<b>skulle</b> does a lot: 1) future in the past: Hun sa at hun <b>skulle</b> komme. 2) hearsay with skal + ha: Han <b>skal ha</b> vunnet (he is said to have won). 3) polite wish: Jeg <b>skulle gjerne</b> hatt en kaffe. 4) “you should have…”: Du <b>skulle</b> sett ansiktet hans!"},
sch:[[["S","Hun"],["V","sa"],["C","at"],["S","hun"],["M","skulle"],["P","komme"]],[["S","Han"],["M","skal"],["P","ha vunnet"],["O","i Lotto"]]],
ex:["Vi skulle egentlig reise i går.|Вообще-то мы собирались уехать вчера.|Взагалі-то ми збиралися поїхати вчора.|We were actually supposed to leave yesterday.","Statsministeren skal ha sagt nei.|Премьер-министр якобы сказал «нет».|Прем'єр-міністр нібито сказав «ні».|The prime minister is said to have said no.","Du skulle sett utsikten!|Видел бы ты этот вид!|Бачив би ти цей краєвид!|You should have seen the view!"],
q:[["Han sa at han ___ ringe i morgen.","skulle|skal|ville ha",0],["Hun ___ ha flyttet til Bergen. (говорят)","skal|skulle|vil",0],["Jeg ___ gjerne hatt et glass vann.","skulle|skal|må",0]]}
);
