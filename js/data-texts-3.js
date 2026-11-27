/* Тексти, частина 3: Біблія й молитви, гімни та пісні, середньовічна й нова латина, написи. */
window.LATIN_TEXTS = window.LATIN_TEXTS || [];
window.LATIN_TEXTS.push(
  {
    id: "pater-noster", cat: "sacred", era: "late",
    title: "Pater noster",
    author: "Вульгата, Євангеліє від Матвія", work: "Мт 6:9–13", date: "IV ст. (переклад Ієроніма)",
    form: "verse",
    note: "Головна християнська молитва в латинському тексті Вульгати. Мова молитов — найпоширеніша форма живої латини після античності.",
    lines: [
      ["Pater noster, qui es in caelis,", "Отче наш, що єси на небесах,"],
      ["sanctificetur nomen tuum;", "нехай святиться ім’я Твоє;"],
      ["adveniat regnum tuum;", "нехай прийде Царство Твоє;"],
      ["fiat voluntas tua,", "нехай буде воля Твоя,"],
      ["sicut in caelo et in terra.", "як на небі, так і на землі."],
      ["Panem nostrum quotidianum da nobis hodie;", "Хліб наш насущний дай нам сьогодні;"],
      ["et dimitte nobis debita nostra,", "і прости нам провини наші,"],
      ["sicut et nos dimittimus debitoribus nostris;", "як і ми прощаємо винуватцям нашим;"],
      ["et ne nos inducas in tentationem;", "і не введи нас у спокусу;"],
      ["sed libera nos a malo. Amen.", "але визволи нас від лукавого. Амінь."]
    ]
  },
  {
    id: "ave-maria", cat: "sacred", era: "medieval",
    title: "Ave Maria",
    author: "Молитва", work: "Лк 1:28, 1:42 + пізніше доповнення", date: "XI–XVI ст.",
    form: "verse",
    note: "Перша частина складається з євангельських слів ангела й Єлисавети; друга частина (Sancta Maria…) додана в середньовіччі.",
    lines: [
      ["Ave Maria, gratia plena,", "Радій, Маріє, благодаті повна,"],
      ["Dominus tecum;", "Господь з тобою;"],
      ["benedicta tu in mulieribus,", "благословенна ти між жінками,"],
      ["et benedictus fructus ventris tui, Iesus.", "і благословенний плід лона твого, Ісус."],
      ["Sancta Maria, Mater Dei,", "Свята Маріє, Мати Божа,"],
      ["ora pro nobis peccatoribus,", "молись за нас, грішних,"],
      ["nunc et in hora mortis nostrae. Amen.", "нині й в годину смерті нашої. Амінь."]
    ]
  },
  {
    id: "credo", cat: "sacred", era: "late",
    title: "Credo (Символ віри)",
    author: "Апостольський символ віри", work: "латинська форма", date: "IV–VIII ст.",
    form: "prose",
    note: "Стисле викладення основ християнської віри. Слово credo («вірую») дало українське «кредо».",
    lines: [
      ["Credo in Deum Patrem omnipotentem,", "Вірую в Бога Отця Всемогутнього,"],
      ["Creatorem caeli et terrae,", "Творця неба й землі,"],
      ["et in Iesum Christum, Filium eius unicum, Dominum nostrum,", "і в Ісуса Христа, Сина Його єдиного, Господа нашого,"],
      ["qui conceptus est de Spiritu Sancto, natus ex Maria Virgine,", "що був зачатий від Духа Святого, народжений від Діви Марії,"],
      ["passus sub Pontio Pilato, crucifixus, mortuus, et sepultus,", "постраждав за Понтія Пилата, був розіп’ятий, помер і похований,"],
      ["descendit ad inferos, tertia die resurrexit a mortuis,", "зійшов до пекла, третього дня воскрес із мертвих,"],
      ["ascendit ad caelos, sedet ad dexteram Dei Patris omnipotentis,", "вознісся на небеса, сидить праворуч Бога Отця Всемогутнього,"],
      ["inde venturus est iudicare vivos et mortuos.", "звідти прийде судити живих і мертвих."],
      ["Credo in Spiritum Sanctum,", "Вірую в Духа Святого,"],
      ["sanctam Ecclesiam catholicam, sanctorum communionem,", "святу Церкву католицьку, спільність святих,"],
      ["remissionem peccatorum, carnis resurrectionem,", "відпущення гріхів, воскресіння тіла"],
      ["vitam aeternam. Amen.", "і життя вічне. Амінь."]
    ]
  },
  {
    id: "gloria-patri", cat: "sacred", era: "late",
    title: "Gloria Patri",
    author: "Літургійна формула", work: "мала доксологія", date: "IV ст.",
    form: "verse",
    note: "Коротка формула хвали, якою закінчують псалми й молитви. Вона всюди звучить у католицькому богослужінні.",
    lines: [
      ["Gloria Patri, et Filio, et Spiritui Sancto.", "Слава Отцю, і Сину, і Святому Духові."],
      ["Sicut erat in principio, et nunc, et semper,", "Як було споконвіку, і нині, і повсякчас,"],
      ["et in saecula saeculorum. Amen.", "і на віки вічні. Амінь."]
    ]
  },
  {
    id: "salve-regina", cat: "sacred", era: "medieval",
    title: "Salve, Regina",
    author: "Антифон до Богородиці", work: "західна традиція", date: "XI ст.",
    form: "verse",
    note: "Один з чотирьох головних маріанських антифонів. Автор невідомий; традиція приписує його Герману Каліці або Адемару Пюїзькому.",
    lines: [
      ["Salve, Regina, mater misericordiae,", "Вітаю тебе, Царице, Мати милосердя,"],
      ["vita, dulcedo et spes nostra, salve.", "життя, солодосте й надіє наша, вітаю."],
      ["Ad te clamamus, exsules filii Hevae.", "До тебе волаємо, вигнані діти Єви."],
      ["Ad te suspiramus, gementes et flentes", "До тебе зітхаємо, стогнучи й плачучи"],
      ["in hac lacrimarum valle.", "у цій долині сліз."],
      ["Eia ergo, advocata nostra,", "Тож, заступнице наша,"],
      ["illos tuos misericordes oculos ad nos converte.", "оберни до нас свої милосердні очі."],
      ["Et Iesum, benedictum fructum ventris tui,", "І Ісуса, благословенний плід лона твого,"],
      ["nobis post hoc exsilium ostende.", "по цьому вигнанні покажи нам."],
      ["O clemens, o pia, o dulcis Virgo Maria.", "О лагідна, о свята, о солодка Діво Маріє."]
    ]
  },
  {
    id: "mass", cat: "sacred", era: "late",
    title: "З латинської меси",
    author: "Літургія", work: "Agnus Dei, Sanctus, Gloria, Requiem", date: "VII ст. та пізніше",
    form: "list",
    note: "Фрази латинської меси знають багато хто з концертів: «Реквієм» Моцарта, «Меса сі мінор» Баха.",
    lines: [
      ["Agnus Dei, qui tollis peccata mundi, miserere nobis.", "Агнче Божий, що береш гріхи світу, помилуй нас.", "Agnus Dei"],
      ["Agnus Dei, qui tollis peccata mundi, dona nobis pacem.", "Агнче Божий, що береш гріхи світу, даруй нам мир.", "Agnus Dei"],
      ["Sanctus, Sanctus, Sanctus Dominus Deus Sabaoth.", "Святий, Святий, Святий Господь Бог Саваот.", "Sanctus"],
      ["Gloria in excelsis Deo et in terra pax hominibus bonae voluntatis.", "Слава на висотах Богові, і на землі мир людям доброї волі.", "Gloria"],
      ["Dominus vobiscum. — Et cum spiritu tuo.", "Господь з вами. — І з духом твоїм.", "вітання"],
      ["Requiem aeternam dona eis, Domine, et lux perpetua luceat eis.", "Вічний спокій даруй їм, Господи, і хай світить їм вічне світло.", "Requiem"],
      ["Requiescant in pace. Amen.", "Хай спочивають у мирі. Амінь.", "Requiem"]
    ]
  },
  {
    id: "genesis-1", cat: "sacred", era: "late",
    title: "In principio creavit Deus",
    author: "Вульгата", work: "Буття 1:1–5", date: "IV ст. (Ієронім)",
    form: "prose",
    note: "Початок Біблії в латинському перекладі Ієроніма Стридонського. Вульгата була основною Біблією Західної Європи понад тисячу років.",
    lines: [
      ["In principio creavit Deus caelum et terram.", "На початку створив Бог небо й землю."],
      ["Terra autem erat inanis et vacua,", "Земля ж була пуста й безлюдна,"],
      ["et tenebrae super faciem abyssi:", "і темрява була над безоднею:"],
      ["et spiritus Dei ferebatur super aquas.", "і дух Божий ширяв над водами."],
      ["Dixitque Deus: Fiat lux. Et facta est lux.", "І сказав Бог: «Хай буде світло». І стало світло."],
      ["Et vidit Deus lucem quod esset bona:", "І побачив Бог, що світло добре:"],
      ["et divisit lucem a tenebris.", "і відділив світло від темряви."],
      ["Appellavitque lucem Diem, et tenebras Noctem:", "І назвав світло днем, а темряву — ніччю:"],
      ["factumque est vespere et mane, dies unus.", "і був вечір, і був ранок: день один."]
    ]
  },
  {
    id: "psalm-22", cat: "sacred", era: "late",
    title: "Dominus regit me",
    author: "Вульгата", work: "Псалом 22 (23 у єврейській нумерації), 1–4", date: "IV ст.",
    form: "verse",
    note: "«Господь — мій пастир» — найвідоміший псалом. У Вульгаті він має номер 22, бо нумерація псалмів у латинській і єврейській традиціях різниться.",
    lines: [
      ["Dominus regit me, et nihil mihi deerit:", "Господь веде мене, і нічого мені не забракне:"],
      ["in loco pascuae ibi me collocavit.", "на пасовиську там мене оселив."],
      ["Super aquam refectionis educavit me:", "Біля вод спочинку він мене вигодував:"],
      ["animam meam convertit.", "душу мою оживив."],
      ["Deduxit me super semitas iustitiae,", "Провів мене стежками справедливості"],
      ["propter nomen suum.", "заради імені свого."],
      ["Nam et si ambulavero in medio umbrae mortis,", "Бо хоч би я й ішов серед тіні смерті,"],
      ["non timebo mala: quoniam tu mecum es.", "не боятимусь лиха: адже ти зі мною."],
      ["Virga tua, et baculus tuus:", "Жезл твій і ціпок твій:"],
      ["ipsa me consolata sunt.", "вони мене втішили."]
    ]
  },
  {
    id: "john-1", cat: "sacred", era: "late",
    title: "In principio erat Verbum",
    author: "Вульгата", work: "Євангеліє від Івана 1:1–5", date: "IV ст.",
    form: "prose",
    note: "Пролог Євангелія від Івана. Латинське verbum («слово») переклало грецьке logos.",
    lines: [
      ["In principio erat Verbum,", "На початку було Слово,"],
      ["et Verbum erat apud Deum,", "і Слово було в Бога,"],
      ["et Deus erat Verbum.", "і Слово було Бог."],
      ["Hoc erat in principio apud Deum.", "Воно було споконвіку в Бога."],
      ["Omnia per ipsum facta sunt:", "Усе через Нього постало,"],
      ["et sine ipso factum est nihil, quod factum est.", "і без Нього ніщо не постало з того, що постало."],
      ["In ipso vita erat, et vita erat lux hominum:", "У Ньому було життя, і життя було світлом людей:"],
      ["et lux in tenebris lucet,", "і світло в темряві світить,"],
      ["et tenebrae eam non comprehenderunt.", "і темрява його не обняла."]
    ]
  },
  {
    id: "sayings-vulgate", cat: "sayings", era: "late",
    title: "Вислови з Вульгати",
    author: "Вульгата", work: "Старий і Новий Заповіт", date: "IV ст.",
    form: "list",
    note: "Цитати з латинської Біблії давно стали загальними висловами європейських мов.",
    lines: [
      ["Vanitas vanitatum, et omnia vanitas.", "Марнота марнот, і все — марнота.", "Екклезіаст 1:2"],
      ["Nunc autem manent fides, spes, caritas, tria haec: maior autem horum est caritas.", "А нині залишаються віра, надія, любов — ці три; найбільша ж із них — любов.", "1 Кор 13:13"],
      ["Beati pauperes spiritu, quoniam ipsorum est regnum caelorum.", "Блаженні вбогі духом, бо їхнє Царство Небесне.", "Мт 5:3"],
      ["Verbum caro factum est.", "І Слово стало тілом.", "Ін 1:14"],
      ["Ecce homo.", "Ось Людина.", "Ін 19:5"],
      ["Quo vadis, Domine?", "Куди йдеш, Господи?", "Ін 13:36 і переказ про Петра"],
      ["Memento, homo, quia pulvis es, et in pulverem reverteris.", "Пам’ятай, людино, що ти порох і в порох повернешся.", "Бут 3:19 (в літургії Попелястої середи)"]
    ]
  },
  {
    id: "te-deum", cat: "sacred", era: "late",
    title: "Te Deum",
    author: "Гімн", work: "початок", date: "IV–V ст.",
    form: "verse",
    note: "Давній подячний гімн; традиційно звучить на найурочистіші події. Його приписували Амвросію Міланському й Августину, але автор невідомий.",
    lines: [
      ["Te Deum laudamus: te Dominum confitemur.", "Тебе, Боже, хвалимо: Тебе, Господи, визнаємо."],
      ["Te aeternum Patrem omnis terra veneratur.", "Тебе, вічного Отця, вся земля шанує."],
      ["Tibi omnes angeli, tibi caeli et universae potestates;", "Тобі всі ангели, Тобі небеса й усі сили;"],
      ["tibi cherubim et seraphim incessabili voce proclamant:", "Тобі херувими й серафими невпинним голосом вигукують:"],
      ["Sanctus, Sanctus, Sanctus Dominus Deus Sabaoth.", "Святий, Святий, Святий Господь Бог Саваот."]
    ]
  },
  {
    id: "veni-creator", cat: "hymns", era: "medieval",
    title: "Veni, Creator Spiritus",
    author: "Гімн", work: "перша строфа", date: "IX ст.",
    form: "verse", meter: "ямбічний димер",
    note: "Гімн до Святого Духа, який співають на коронаціях, висвяченнях і інавгураціях. Традиційно приписується Рабану Мавру.",
    lines: [
      ["Veni, Creator Spiritus,", "Прийди, Душе-Творче,"],
      ["mentes tuorum visita,", "відвідай уми твоїх,"],
      ["imple superna gratia", "сповни небесною благодаттю"],
      ["quae tu creasti pectora.", "серця, що ти створив."]
    ]
  },
  {
    id: "stabat-mater", cat: "hymns", era: "medieval",
    title: "Stabat Mater",
    author: "Секвенція", work: "перші дві строфи", date: "XIII ст.",
    form: "verse", meter: "тристрічкова строфа",
    note: "Середньовічна секвенція про Марію під хрестом. Її авторству приписують Якопоне да Тоді або Бонавентуру. Поклали на музику Перголезі, Россіні, Дворжак.",
    lines: [
      ["Stabat mater dolorosa", "Стояла Мати скорботна"],
      ["iuxta crucem lacrimosa,", "біля хреста, вся в сльозах,"],
      ["dum pendebat Filius.", "коли висів Син."],
      ["Cuius animam gementem,", "Її душу, що стогнала,"],
      ["contristatam et dolentem", "засмучену й болючу"],
      ["pertransivit gladius.", "пронизав меч."]
    ]
  },
  {
    id: "dies-irae", cat: "hymns", era: "medieval",
    title: "Dies irae",
    author: "Секвенція", work: "перші три строфи", date: "XIII ст.",
    form: "verse", meter: "тристрічкова строфа",
    note: "Секвенція про Страшний суд, частина латинської заупокійної меси. Її мотив цитували Берліоз, Ліст, Рахманінов.",
    lines: [
      ["Dies irae, dies illa", "День гніву, той день"],
      ["solvet saeclum in favilla,", "розсиплє світ на попіл,"],
      ["teste David cum Sibylla.", "як свідчать Давид і Сивілла."],
      ["Quantus tremor est futurus,", "Який жах настане,"],
      ["quando iudex est venturus,", "коли прийде суддя,"],
      ["cuncta stricte discussurus!", "щоб суворо розібрати все!"],
      ["Tuba mirum spargens sonum", "Сурма, розносячи дивний звук"],
      ["per sepulcra regionum,", "по гробницях усіх країв,"],
      ["coget omnes ante thronum.", "зажене всіх перед престол."]
    ]
  },
  {
    id: "gaudeamus", cat: "hymns", era: "medieval",
    title: "Gaudeamus igitur",
    author: "Студентська пісня", work: "перші строфи", date: "XIII–XVIII ст.",
    form: "verse",
    note: "Міжнародний гімн студентів. Найвідоміший варіант тексту з’явився 1781 року на основі давнішої студентської пісні. Її співають і в українських університетах.",
    lines: [
      ["Gaudeamus igitur,", "Тож радіймо,"],
      ["iuvenes dum sumus.", "поки ми молоді."],
      ["Post iucundam iuventutem,", "Після приємної юності,"],
      ["post molestam senectutem", "після прикрої старості"],
      ["nos habebit humus.", "нас прийме земля."],
      ["Vita nostra brevis est,", "Життя наше коротке,"],
      ["brevi finietur.", "скоро закінчиться."],
      ["Venit mors velociter,", "Смерть приходить швидко,"],
      ["rapit nos atrociter,", "хапає нас жорстоко,"],
      ["nemini parcetur.", "нікого не пощадить."],
      ["Vivat academia,", "Хай живе академія,"],
      ["vivant professores,", "хай живуть професори,"],
      ["vivat membrum quodlibet,", "хай живе кожен її член,"],
      ["vivant membra quaelibet,", "хай живуть усі члени,"],
      ["semper sint in flore.", "хай завжди цвітуть."]
    ]
  },
  {
    id: "o-fortuna", cat: "hymns", era: "medieval",
    title: "O Fortuna",
    author: "«Кармина Бурана»", work: "початок", date: "XIII ст.",
    form: "verse",
    note: "Збірка студентських і мандрівних віршів із бенедиктинського монастиря Бенедиктбойрен у Баварії. У 1936 році Карл Орф створив на її основі кантату — і «O Fortuna» стала відомою на весь світ.",
    lines: [
      ["O Fortuna,", "О Фортуно,"],
      ["velut luna", "подібна до місяця"],
      ["statu variabilis,", "змінна у стані,"],
      ["semper crescis", "ти завжди зростаєш"],
      ["aut decrescis;", "або меншаєш;"],
      ["vita detestabilis", "бридке життя"],
      ["nunc obdurat", "то твердне,"],
      ["et tunc curat", "то знову дбає"],
      ["ludo mentis aciem,", "про гру, що гострить розум,"],
      ["egestatem,", "бідність,"],
      ["potestatem", "владу —"],
      ["dissolvit ut glaciem.", "розтоплює, як лід."]
    ]
  },
  {
    id: "sayings-modern", cat: "sayings", era: "modern",
    title: "Філософи й вчені Нового часу",
    author: "Декарт, Ньютон, Бекон, Спіноза, Лінней", work: "наукова латина", date: "XVI–XVIII ст.",
    form: "list",
    note: "До XVIII ст. європейська наука писала латиною: Ньютон, Декарт, Лінней. Біологічна, хімічна й медична номенклатура латинська й досі.",
    lines: [
      ["Cogito, ergo sum.", "Мислю, отже існую.", "Декарт, «Начала філософії» 1.7, 1644"],
      ["Hypotheses non fingo.", "Гіпотез не вигадую.", "Ньютон, «Математичні начала натуральної філософії», 1713"],
      ["Scientia potentia est.", "Знання — це сила.", "Френсіс Бекон, «Священні роздуми», 1597"],
      ["Sub specie aeternitatis.", "З погляду вічності.", "Спіноза, «Етика»"],
      ["Natura non facit saltus.", "Природа не робить стрибків.", "Лінней, «Філософія ботаніки», 1751; Лейбніц"],
      ["Homo sapiens.", "Людина розумна.", "Лінней, «Система природи», 1758"],
      ["Tabula rasa.", "Чиста дощечка (стерта таблиця).", "схоластика, Лок; образ — воскова табличка, з якої стерли письмо"]
    ]
  },
  {
    id: "sayings-inscriptions", cat: "sayings", era: "antique",
    title: "Написи й побутові фрази",
    author: "Помпеї, Рим та інші", work: "мозаїки, надгробки, літературні свідчення", date: "I ст. до н. е. – I ст. н. е. та пізніше",
    form: "list",
    note: "Латину писали не лише поети: у Помпеях збереглися тисячі написів на стінах. Дещо тут — пізніші формули, які вживають латиною й досі.",
    lines: [
      ["Cave canem.", "Бережись собаки.", "мозаїка біля входу в будинок у Помпеях; Петроній, «Сатирикон» 29"],
      ["Salve, lucrum!", "Вітаю, прибутку!", "мозаїка в Помпеях"],
      ["Hic habitat felicitas.", "Тут мешкає щастя.", "напис у Помпеях"],
      ["Have, imperator, morituri te salutant.", "Вітаємо тебе, імператоре, ті, що йдуть на смерть, вітають тебе.", "Светоній, «Клавдій» 21"],
      ["Pecunia non olet.", "Гроші не пахнуть.", "Светоній, «Веспасіан» 23"],
      ["Sit tibi terra levis.", "Хай земля тобі буде пухом.", "надгробна формула (S.T.T.L.)"],
      ["Memento mori.", "Пам’ятай про смерть.", "середньовічна формула"],
      ["SPQR — Senatus Populusque Romanus.", "Сенат і народ Риму.", "офіційна формула Римської республіки й імперії"]
    ]
  }
);
