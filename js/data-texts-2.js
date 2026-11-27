/* Тексти, частина 2: проза та збірки афоризмів.
   form: "prose" — фрагмент прози; "list" — окремі висловлювання, кожен має третій елемент — джерело. */
window.LATIN_TEXTS = window.LATIN_TEXTS || [];
window.LATIN_TEXTS.push(
  {
    id: "caesar-bg-1", cat: "prose", era: "antique",
    title: "Gallia est omnis divisa",
    author: "Юлій Цезар", work: "«Записки про Галльську війну», кн. 1, розд. 1", date: "58–50 рр. до н. е.",
    form: "prose",
    note: "Найвідоміше перше речення латинської прози й традиційний початок шкільного читання. Цезар описує землі, які збирається підкорити.",
    lines: [
      ["Gallia est omnis divisa in partes tres,", "Уся Галлія поділена на три частини,"],
      ["quarum unam incolunt Belgae, aliam Aquitani,", "з яких одну населяють бельги, другу — аквітани,"],
      ["tertiam qui ipsorum lingua Celtae, nostra Galli appellantur.", "а третю — ті, кого їхньою мовою називають кельтами, а нашою — галлами."],
      ["Hi omnes lingua, institutis, legibus inter se differunt.", "Усі вони різняться між собою мовою, звичаями, законами."],
      ["Gallos ab Aquitanis Garumna flumen, a Belgis Matrona et Sequana dividit.", "Галлів від аквітанів відокремлює ріка Гарумна, від бельгів — Матрона й Сікуана."],
      ["Horum omnium fortissimi sunt Belgae, propterea quod a cultu atque humanitate provinciae longissime absunt.", "З усіх них найхоробріші бельги, бо вони найдалі від освіченості й вишуканості Провінції."]
    ]
  },
  {
    id: "cicero-catilina", cat: "prose", era: "antique",
    title: "Quo usque tandem",
    author: "Цицерон", work: "«Перша промова проти Катіліни», 1.1–2", date: "63 р. до н. е.",
    form: "prose",
    note: "Консул Цицерон викриває змовника Катіліну прямо в сенаті. Класичний зразок риторичних запитань і вигуку «O tempora, o mores!».",
    lines: [
      ["Quo usque tandem abutere, Catilina, patientia nostra?", "Доки ж, Катіліно, ти зловживатимеш нашим терпінням?"],
      ["Quam diu etiam furor iste tuus nos eludet?", "Як довго ще ця твоя несамовитість глумитиметься з нас?"],
      ["Quem ad finem sese effrenata iactabit audacia?", "До якої межі буде хизуватися твоя нестримна зухвалість?"],
      ["Nihilne te nocturnum praesidium Palati, nihil urbis vigiliae,", "Невже ні нічна варта на Палатині, ні міські стражі,"],
      ["nihil timor populi, nihil concursus bonorum omnium,", "ні страх народу, ні збіговисько всіх чесних людей,"],
      ["nihil hic munitissimus habendi senatus locus,", "ні це найміцніше захищене місце для зборів сенату,"],
      ["nihil horum ora vultusque moverunt?", "ні обличчя й погляди присутніх тут не зворушили тебе?"],
      ["O tempora, o mores!", "О часи, о звичаї!"],
      ["Senatus haec intellegit, consul videt; hic tamen vivit.", "Сенат це розуміє, консул бачить; а він усе ж таки живе."]
    ]
  },
  {
    id: "sallust-1", cat: "prose", era: "antique",
    title: "Omnes homines",
    author: "Саллюстій", work: "«Змова Катіліни», 1.1", date: "бл. 42 р. до н. е.",
    form: "prose",
    note: "Перше речення історичної монографії: людина відрізняється від тварин розумом, тому не повинна прожити життя без сліду.",
    lines: [
      ["Omnes homines, qui sese student praestare ceteris animalibus,", "Усі люди, що прагнуть вирізнятися серед інших живих істот,"],
      ["summa ope niti decet, ne vitam silentio transeant", "повинні докладати всіх зусиль, щоб не прожити життя в мовчанні,"],
      ["veluti pecora, quae natura prona atque ventri oboedientia finxit.", "як худоба, яку природа створила пригнутою до землі й покірною череву."]
    ]
  },
  {
    id: "tacitus-annales", cat: "prose", era: "antique",
    title: "Urbem Romam a principio",
    author: "Тацит", work: "«Аннали», кн. 1, розд. 1", date: "бл. 116 р. н. е.",
    form: "prose",
    note: "Стислий, стриманий і гіркий погляд на історію Рима від царів до Августа. Фраза sine ira et studio («без гніву й упередженості») походить зі вступу до тієї ж книги.",
    lines: [
      ["Urbem Romam a principio reges habuere;", "Місто Рим споконвіку мали царі;"],
      ["libertatem et consulatum L. Brutus instituit.", "свободу й консульство запровадив Луцій Брут."],
      ["dictaturae ad tempus sumebantur;", "Диктатури обирали на певний час;"],
      ["neque decemviralis potestas ultra biennium,", "ані влада децемвірів не тривала довше двох років,"],
      ["neque tribunorum militum consulare ius diu valuit.", "ані консульська влада військових трибунів не мала довгої сили."],
      ["non Cinnae, non Sullae longa dominatio;", "Недовгим було панування Цінни, недовгим — Сулли;"],
      ["et Pompei Crassique potentia cito in Caesarem,", "і могуття Помпея та Красса швидко перейшло до Цезаря,"],
      ["Lepidi atque Antonii arma in Augustum cessere,", "а зброя Лепіда й Антонія — до Августа,"],
      ["qui cuncta discordiis civilibus fessa nomine principis sub imperium accepit.", "який узяв під свою владу все, виснажене міжусобицями, під ім’ям принцепса."]
    ]
  },
  {
    id: "tacitus-agricola", cat: "prose", era: "antique",
    title: "Ubi solitudinem faciunt",
    author: "Тацит", work: "«Агрікола», розд. 30", date: "98 р. н. е.",
    form: "prose",
    note: "Промова британського вождя Калгака перед битвою з римлянами — у переказі самого Тацита. Вічна фраза про «мир», що є пустелею.",
    lines: [
      ["Auferre, trucidare, rapere falsis nominibus imperium,", "Грабувати, різати, захоплювати вони під хибними назвами називають владою,"],
      ["atque ubi solitudinem faciunt, pacem appellant.", "і де створюють пустку, там називають це миром."]
    ]
  },
  {
    id: "seneca-ep-1", cat: "prose", era: "antique",
    title: "Vindica te tibi",
    author: "Сенека", work: "«Листи до Луцілія», 1.1 і 1.3", date: "бл. 62–65 рр. н. е.",
    form: "prose",
    note: "Перший лист збірки: час — єдине справжнє багатство, і його легко втратити непомітно.",
    lines: [
      ["Ita fac, mi Lucili: vindica te tibi,", "Так і роби, мій Луцілію: поверни себе собі,"],
      ["et tempus, quod adhuc aut auferebatur aut subripiebatur aut excidebat,", "а час, що досі або відбирали, або крали, або він сам вислизав,"],
      ["collige et serva.", "збери й збережи."],
      ["Omnia, Lucili, aliena sunt, tempus tantum nostrum est.", "Усе, Луцілію, чуже; лише час наш."]
    ]
  },
  {
    id: "seneca-brev", cat: "prose", era: "antique",
    title: "De brevitate vitae",
    author: "Сенека", work: "«Про короткість життя» (De brevitate vitae), 1.1 і 1.3", date: "бл. 49 р. н. е.",
    form: "prose",
    note: "Сенека не погоджується, що життя коротке: ми самі марнуємо його. Це філософська відповідь на «vita brevis» Гіппократа.",
    lines: [
      ["Maior pars mortalium, Pauline, de naturae malignitate conqueritur,", "Більшість смертних, Павліне, скаржиться на скупість природи,"],
      ["quod in exiguum aevi gignimur,", "що ми народжуємося на короткий вік,"],
      ["quod haec tam velociter, tam rapide dati nobis temporis spatia decurrant.", "що відведені нам проміжки часу збігають так швидко, так стрімко."],
      ["Non exiguum temporis habemus, sed multum perdidimus.", "Часу в нас не мало, але ми його багато втратили."]
    ]
  },
  {
    id: "res-gestae", cat: "prose", era: "antique",
    title: "Rerum gestarum divi Augusti",
    author: "Август", work: "«Діяння божественного Августа» (Res Gestae), вступ", date: "14 р. н. е.",
    form: "prose",
    note: "Політичний заповіт першого імператора, вирізаний на бронзових стовпах біля його мавзолею. Збереглися копії, зокрема в Анкарі (Туреччина), з грецьким перекладом.",
    lines: [
      ["Rerum gestarum divi Augusti,", "Список діянь божественного Августа,"],
      ["quibus orbem terrarum imperio populi Romani subiecit,", "якими він підпорядкував земний круг владі римського народу,"],
      ["et impensarum, quas in rem publicam populumque Romanum fecit,", "і витрат, що їх він зробив на державу й римський народ,"],
      ["incisarum in duabus aheneis pilis, quae sunt Romae positae,", "вирізаних на двох мідних стовпах, що стоять у Римі,"],
      ["exemplar subiectum.", "нижче подано копію."]
    ]
  },
  {
    id: "augustine", cat: "prose", era: "late",
    title: "Fecisti nos ad te",
    author: "Августин", work: "«Сповідь», кн. 1, розд. 1", date: "бл. 397–400 рр.",
    form: "prose",
    note: "Перші сторінки першої в європейській літературі духовної автобіографії. Августин — єпископ з Гіппона в Північній Африці.",
    lines: [
      ["Magnus es, Domine, et laudabilis valde:", "Великий ти, Господи, і гідний великої хвали:"],
      ["magna virtus tua, et sapientiae tuae non est numerus.", "велика твоя сила, і мудрості твоєї немає числа."],
      ["fecisti nos ad te, et inquietum est cor nostrum, donec requiescat in te.", "Ти створив нас для себе, і неспокійне наше серце, поки не спочине в тобі."]
    ]
  },

  /* ——— Збірки афоризмів ——— */
  {
    id: "sayings-caesar", cat: "sayings", era: "antique",
    title: "Слова Цезаря й Августа",
    author: "Светоній та ін.", work: "про Цезаря й Августа", date: "I ст. до н. е.",
    form: "list",
    note: "Ці вислови приписані історичним особам переказами, тож форма в різних авторів дещо відрізняється. Фраза «Et tu, Brute?» у такій латинській формі відома зі Шекспіра; Светоній пише про слова грецькою.",
    lines: [
      ["Veni, vidi, vici.", "Прийшов, побачив, переміг.", "Цезар про перемогу під Зелою, 47 р. до н. е.; Светоній, «Божественний Юлій» 37"],
      ["Alea iacta est.", "Жереб кинуто.", "Цезар при переправі через Рубікон, 49 р. до н. е.; Светоній, «Божественний Юлій» 32"],
      ["Festina lente.", "Поспішай повільно.", "улюблений вислів Августа; Светоній, «Божественний Август» 25"],
      ["Et tu, Brute?", "І ти, Бруте?","Шекспір, «Юлій Цезар»; у Светонія — грецькою"]
    ]
  },
  {
    id: "sayings-cicero", cat: "sayings", era: "antique",
    title: "Афоризми Цицерона",
    author: "Цицерон", work: "промови й трактати", date: "I ст. до н. е.",
    form: "list",
    note: "Цицерон зробив латину мовою філософії й права. Багато його оборотів уживають і досі.",
    lines: [
      ["Cui bono?", "Кому вигідно?", "«За Росція Амерійського» 84 (Цицерон цитує суддю Кассія)"],
      ["Salus populi suprema lex esto.", "Добро народу нехай буде найвищим законом.", "«Про закони» 3.8"],
      ["Historia magistra vitae.", "Історія — учителька життя.", "«Про оратора» 2.36"],
      ["Otium cum dignitate.", "Дозвілля з гідністю.", "«Про оратора» 1.1; «За Сестія» 98"],
      ["Summum ius, summa iniuria.", "Найвище право — найвища несправедливість.", "«Про обов’язки» 1.33"],
      ["Silent enim leges inter arma.", "Бо закони мовчать серед зброї.", "«За Мілона» 11"],
      ["Pro aris et focis.", "За вівтарі й домашні вогнища.", "«Про природу богів» 3.94"]
    ]
  },
  {
    id: "sayings-horace", cat: "sayings", era: "antique",
    title: "Афоризми Горація",
    author: "Горацій", work: "«Оди», «Послання», «Сатири», «Наука поезії»", date: "I ст. до н. е.",
    form: "list",
    note: "Горацій — найцитованіший римський поет після Вергілія. Його вислови часто мають шкільну або моральну інтонацію.",
    lines: [
      ["Dulce et decorum est pro patria mori.", "Солодко й почесно вмерти за батьківщину.", "«Оди» 3.2.13"],
      ["Sapere aude.", "Наважся мати розум (самому розмірковувати).", "«Послання» 1.2.40"],
      ["Aurea mediocritas.", "Золота середина.", "«Оди» 2.10.5"],
      ["Nil admirari.", "Ні з чого не дивуватися.", "«Послання» 1.6.1"],
      ["In medias res.", "Просто в середину подій.", "«Наука поезії» 148"],
      ["Est modus in rebus.", "У речах є міра.", "«Сатири» 1.1.106"],
      ["Integer vitae scelerisque purus.", "Чесний у житті й чистий від злочину.", "«Оди» 1.22.1"],
      ["Nunc est bibendum.", "Тепер слід пити (час бенкету).", "«Оди» 1.37.1"],
      ["Parturient montes, nascetur ridiculus mus.", "Гори в муках, а народиться смішна миша.", "«Наука поезії» 139"],
      ["Odi profanum vulgus et arceo.", "Не люблю неосвічений натовп і тримаюся осторонь.", "«Оди» 3.1.1"],
      ["Naturam expellas furca, tamen usque recurret.", "Хоч виганяй природу вилами, вона все одно повернеться.", "«Послання» 1.10.24"]
    ]
  },
  {
    id: "sayings-vergil", cat: "sayings", era: "antique",
    title: "Афоризми Вергілія",
    author: "Вергілій", work: "«Енеїда», «Еклоги», «Георгіки»", date: "I ст. до н. е.",
    form: "list",
    note: "Вергілій став для римлян і для середньовічної Європи «поетом усіх часів»; Данте обрав його провідником у «Пеклі».",
    lines: [
      ["Omnia vincit Amor; et nos cedamus Amori.", "Усе перемагає Любов; і ми скоримося Любові.", "«Еклоги» 10.69"],
      ["Labor omnia vicit improbus.", "Невтомна праця все перемогла.", "«Георгіки» 1.145–146"],
      ["Timeo Danaos et dona ferentes.", "Боюся данайців, навіть коли вони приносять дари.", "«Енеїда» 2.49"],
      ["Forsan et haec olim meminisse iuvabit.", "Може, колись і про це приємно буде згадати.", "«Енеїда» 1.203"],
      ["Sunt lacrimae rerum et mentem mortalia tangunt.", "Є сльози над речами, і смертне зворушує душу.", "«Енеїда» 1.462"],
      ["Facilis descensus Averno.", "Спуск в Аверн (підземний світ) легкий.", "«Енеїда» 6.126"],
      ["Fugit inreparabile tempus.", "Невпинно втікає час, який не повернути.", "«Георгіки» 3.284"],
      ["Audentes fortuna iuvat.", "Сміливим доля допомагає.", "«Енеїда» 10.284"]
    ]
  },
  {
    id: "sayings-seneca", cat: "sayings", era: "antique",
    title: "Афоризми Сенеки",
    author: "Сенека", work: "«Листи до Луцілія», трагедії", date: "I ст. н. е.",
    form: "list",
    note: "Сенека — стоїк і вихователь Нерона. Цитується через відточену форму й моральну прямоту.",
    lines: [
      ["Non vitae, sed scholae discimus.", "Ми вчимося не для життя, а для школи.", "«Листи» 106.12 (так Сенека докоряє освіті)"],
      ["Homines dum docent discunt.", "Люди, навчаючи, самі навчаються.", "«Листи» 7.8"],
      ["Ducunt volentem fata, nolentem trahunt.", "Охочого доля веде, неохочого тягне.", "«Листи» 107.11"],
      ["Vivere, Lucili, militare est.", "Жити, Луцілію, — значить воювати.", "«Листи» 96.5"],
      ["Non est ad astra mollis e terris via.", "Немає м’якого шляху від землі до зірок.", "«Несамовитий Геракл» 437 (звідси пізніше per aspera ad astra)"]
    ]
  },
  {
    id: "sayings-pliny", cat: "sayings", era: "antique",
    title: "Пліній Старший",
    author: "Пліній Старший", work: "«Природнича історія»", date: "бл. 77 р. н. е.",
    form: "list",
    note: "Енциклопедія в 37 книгах. Сам автор загинув під час виверження Везувію 79 року, коли їхав рятувати людей.",
    lines: [
      ["Nulla dies sine linea.", "Жодного дня без лінії (штриха).", "35.84, про художника Апеллеса"],
      ["In vino veritas.", "Істина у вині.", "14.141: «істина вже, як кажуть, приписана вину»"],
      ["Ex Africa semper aliquid novi.", "З Африки завжди щось нове.", "8.42, за Аристотелем"]
    ]
  },
  {
    id: "sayings-comedy", cat: "sayings", era: "antique",
    title: "Плавт і Теренцій",
    author: "Плавт і Теренцій", work: "комедії", date: "III–II ст. до н. е.",
    form: "list",
    note: "Двоє найвідоміших римських комедіографів. Фраза Теренція «Homo sum…» стала девізом гуманізму.",
    lines: [
      ["Lupus est homo homini, non homo, quom qualis sit non novit.", "Людина людині вовк, а не людина, поки не знає, хто перед нею.", "Плавт, «Ослиці» 495"],
      ["Homo sum: humani nihil a me alienum puto.", "Я людина: нічого людського мені не чуже.", "Теренцій, «Heautontimorumenos» 77"],
      ["Quot homines, tot sententiae.", "Скільки людей, стільки й думок.", "Теренцій, «Форміон» 454"],
      ["Fortes fortuna adiuvat.", "Сміливим доля допомагає.", "Теренцій, «Форміон» 203"],
      ["Amantium irae amoris integratio est.", "Сварки закоханих — це поновлення кохання.", "Теренцій, «Andria» 555"],
      ["Sine Cerere et Libero friget Venus.", "Без Цереріс і Лібера (хліба й вина) Венера мерзне.", "Теренцій, «Євнух» 732"]
    ]
  },
  {
    id: "sayings-history", cat: "sayings", era: "antique",
    title: "Історики, воїни й оратори",
    author: "Катон, Лівій, Вегецій", work: "історичні й військові тексти", date: "II ст. до н. е. – IV ст. н. е.",
    form: "list",
    note: "Короткі вислови про війну, перемогу й обов’язок; кожен з них пов’язаний із конкретною подією.",
    lines: [
      ["Ceterum censeo Carthaginem esse delendam.", "А втім, я вважаю, що Карфаген має бути зруйнований.", "Катон Старший, за Плутархом і Плінієм; традиційна форма"],
      ["Vae victis!", "Горе переможеним!", "Лівій, «Від заснування міста» 5.48.9 — слова Бренна, вождя галлів"],
      ["Igitur qui desiderat pacem, praeparet bellum.", "Хто прагне миру, хай готується до війни.", "Вегецій, «Огляд військової справи» 3, вступ (звідси si vis pacem, para bellum)"],
      ["Rem tene, verba sequentur.", "Тримайся справи, а слова прийдуть.", "приписують Катону Старшому"]
    ]
  },
  {
    id: "sayings-law", cat: "prof", era: "antique",
    title: "Право: максими римських юристів",
    author: "Ульпіан, Цельс, Сенека та ін.", work: "«Дигести» Юстиніана, пізніші юридичні формули", date: "II–VI ст. н. е. та пізніші",
    form: "list",
    note: "Римське право лежить в основі європейської правової системи. Частину формул склали пізніше, у середньовіччі й Новий час, але вони записані латиною.",
    lines: [
      ["Iuris praecepta sunt haec: honeste vivere, alterum non laedere, suum cuique tribuere.", "Приписи права такі: жити чесно, не шкодити іншому, віддавати кожному своє.", "Ульпіан, «Дигести» 1.1.10.1"],
      ["Iustitia est constans et perpetua voluntas ius suum cuique tribuendi.", "Справедливість — тверда й постійна воля віддавати кожному його право.", "Ульпіан, «Дигести» 1.1.10 пр."],
      ["Ius est ars boni et aequi.", "Право — мистецтво доброго й справедливого.", "Цельс, «Дигести» 1.1.1 пр."],
      ["Audiatur et altera pars.", "Нехай буде вислухана й інша сторона.", "за Сенекою, «Медея» 199–200"],
      ["Pacta sunt servanda.", "Договори слід дотримувати.", "основний принцип договірного права"],
      ["Nemo iudex in causa sua.", "Ніхто не суддя у власній справі.", "правова максима"],
      ["In dubio pro reo.", "У разі сумніву — на користь обвинуваченого.", "правова максима"],
      ["Lex retro non agit.", "Закон не має зворотної сили.", "правова максима"],
      ["Dura lex, sed lex.", "Закон суворий, але це закон.", "юридичний афоризм"]
    ]
  },
  {
    id: "sayings-medicine", cat: "prof", era: "antique",
    title: "Медицина: лікарські афоризми",
    author: "Гіппократ, Гален, Вульгата", work: "античні й пізніші тексти", date: "V ст. до н. е. – Новий час",
    form: "list",
    note: "Латина — мова медичної термінології: назви органів, діагнозів і препаратів. Багато афоризмів — переклади з грецької.",
    lines: [
      ["Ars longa, vita brevis.", "Мистецтво довге, життя коротке.", "Гіппократ, «Афоризми» 1.1 (латинський переклад)"],
      ["Primum non nocere.", "Передусім не зашкодь.", "принцип медичної етики; приписують Гіппократу"],
      ["Medice, cura te ipsum.", "Лікарю, зціли самого себе.", "Вульгата, Євангеліє від Луки 4:23"],
      ["Contraria contrariis curantur.", "Протилежне лікують протилежним.", "давня медична максима"],
      ["Vis medicatrix naturae.", "Цілюща сила природи.", "античне вчення, пов’язане з Гіппократом"],
      ["Mens sana in corpore sano.", "Здоровий дух у здоровому тілі.", "Ювенал, «Сатири» 10.356"],
      ["Salus aegroti suprema lex.", "Здоров’я хворого — найвищий закон.", "лікарська максима"]
    ]
  }
);
