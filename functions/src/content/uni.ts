import type { Question } from "./types.js";

const OPENSTAX_4_1 =
  "Spielman, R. M., Jenkins, W. J. & Lovett, M. D. (2020). Psychology 2e, luku 4.1: What Is Consciousness? OpenStax. https://openstax.org/books/psychology-2e/pages/4-1-what-is-consciousness";
const OPENSTAX_4_2 =
  "Spielman, R. M., Jenkins, W. J. & Lovett, M. D. (2020). Psychology 2e, luku 4.2: Sleep and Why We Sleep. OpenStax. https://openstax.org/books/psychology-2e/pages/4-2-sleep-and-why-we-sleep";
const OPENSTAX_4_3 =
  "Spielman, R. M., Jenkins, W. J. & Lovett, M. D. (2020). Psychology 2e, luku 4.3: Stages of Sleep. OpenStax. https://openstax.org/books/psychology-2e/pages/4-3-stages-of-sleep";
const OPENSTAX_4_4 =
  "Spielman, R. M., Jenkins, W. J. & Lovett, M. D. (2020). Psychology 2e, luku 4.4: Sleep Problems and Disorders. OpenStax. https://openstax.org/books/psychology-2e/pages/4-4-sleep-problems-and-disorders";
const LAUREYS =
  "Laureys, S. (2005). The neural correlate of (un)awareness: lessons from the vegetative state. Trends in Cognitive Sciences, 9(12), 556–559.";
const LI_2026 =
  "Li, J.-K., Wang, R.-Y., Meng, X.-Y. & Kang, J.-S. (2026). The sleep-wake cycle: molecular mechanisms, disorders, and therapeutic targets in the context of energy metabolism. Signal Transduction and Targeted Therapy, 11(1), 345.";
const DOHERTY =
  "Doherty, R., Madigan, S., Warrington, G. & Ellis, J. (2019). Sleep and nutrition interactions: implications for athletes. Nutrients, 11(4), 822.";
const SILBER =
  "Silber, M. H., Ancoli-Israel, S., Bonnet, M. H., Chokroverty, S., Grigg-Damberger, M. M., Hirshkowitz, M., Kapen, S., Keenan, S. A., Kryger, M. H., Penzel, T., Pressman, M. R. & Iber, C. (2007). The visual scoring of sleep in adults. Journal of Clinical Sleep Medicine, 3(2), 121–131.";
const PATEL =
  "Patel, A. K., Reddy, V., Shumway, K. R. & Araujo, J. F. (2024). Physiology, Sleep Stages. StatPearls. StatPearls Publishing. PMID 30252388.";
const WAGNER_BORN =
  "Wagner, U. & Born, J. (2008). Memory consolidation during sleep: interactive effects of sleep stages and HPA regulation. Stress, 11(1), 28–41.";
const BORBELY =
  "Borbély, A. A., Daan, S., Wirz-Justice, A. & Deboer, T. (2016). The two-process model of sleep regulation: a reappraisal. Journal of Sleep Research, 25(2), 131–143.";
const ACHERMANN =
  "Achermann, P. & Borbély, A. A. (2003). Mathematical models of sleep regulation. Frontiers in Bioscience, 8, s683–s693.";
const VAN_DONGEN =
  "Van Dongen, H. P. A., Maislin, G., Mullington, J. M. & Dinges, D. F. (2003). The cumulative cost of additional wakefulness: dose-response effects on neurobehavioral functions and sleep physiology from chronic sleep restriction and total sleep deprivation. Sleep, 26(2), 117–126.";
const DIEKELMANN_BORN =
  "Diekelmann, S. & Born, J. (2010). The memory function of sleep. Nature Reviews Neuroscience, 11(2), 114–126.";
const TONONI_CIRELLI =
  "Tononi, G. & Cirelli, C. (2012). Time to be SHY? Some comments on sleep and synaptic homeostasis. Neural Plasticity, 2012, 415250.";
const XIE =
  "Xie, L., Kang, H., Xu, Q., Chen, M. J., Liao, Y., Thiyagarajan, M., O'Donnell, J., Christensen, D. J., Nicholson, C., Iliff, J. J., Takano, T., Deane, R. & Nedergaard, M. (2013). Sleep drives metabolite clearance from the adult brain. Science, 342(6156), 373–377.";
const EISER =
  "Eiser, A. S. (2005). Physiology and psychology of dreams. Seminars in Neurology, 25(1), 97–105.";
const MANCIA =
  "Mancia, M. (2004). The dream between neuroscience and psychoanalysis. Archives Italiennes de Biologie, 142(4), 525–531.";
const HOBSON_2009 =
  "Hobson, J. A. (2009). REM sleep and dreaming: towards a theory of protoconsciousness. Nature Reviews Neuroscience, 10(11), 803–813.";
const PARRINO =
  "Parrino, L., Halasz, P., Szucs, A., Thomas, R. J., Azzi, N., Rausa, F., Pizzarotti, S., Zilioli, A., Misirocchi, F. & Mutti, C. (2022). Sleep medicine: Practice, challenges and new frontiers. Frontiers in Neurology, 13, 966659.";
const SZELENBERGER =
  "Szelenberger, W., Niemcewicz, S. & Dabrowska, A. J. (2005). Sleepwalking and night terrors: psychopathological and psychophysiological correlates. International Review of Psychiatry, 17(4), 263–270.";
const DAUVILLIERS =
  "Dauvilliers, Y., Schenck, C. H., Postuma, R. B., Iranzo, A., Luppi, P.-H., Plazzi, G., Montplaisir, J. & Boeve, B. (2018). REM sleep behaviour disorder. Nature Reviews Disease Primers, 4(1), 19.";

const questions: Question[] = [
  {
    id: "uni-01",
    topic: "uni",
    type: "mc",
    level: 1,
    ideas: ["valveillaolo ja tietoisuus sisällöistä"],
    prompt: "Tietoisuudella on kaksi pääkomponenttia. Mitkä ne ovat?",
    options: [
      "Valveillaolo ja tietoisuus sisällöistä",
      "Unen kaksi päätyyppiä, NREM- ja REM-uni",
      "Lyhytkestoinen ja pitkäkestoinen muisti",
      "Aistiminen ja motorinen toiminta",
    ],
    correct: 0,
    explanation:
      "Valveillaolo (wakefulness) ja tietoisuus sisällöistä (awareness) voivat erota toisistaan: vegetatiivisessa tilassa potilas on valveilla mutta ilman tietoisuutta. Kipuärsyke aktivoi hänen primaarit aistialueensa, mutta ne ovat toiminnallisesti irti tietoisuuteen tarvittavista ylemmän tason assosiaatioalueista.",
    sources: [LAUREYS],
  },
  {
    id: "uni-02",
    topic: "uni",
    type: "mc",
    level: 1,
    ideas: ["unen säätely: vuorokausirytmi ja unipaine"],
    prompt: "Missä sijaitsee elimistön keskeinen biologinen kello, ja mikä ensisijaisesti tahdistaa sen vuorokauden kiertoon?",
    options: [
      "Hypotalamuksen suprakiasmaattisessa tumakkeessa; tahdistajana valo",
      "Käpyrauhasessa; tahdistajana kehon lämpötilan vuorokausivaihtelu",
      "Aivorungon verkkoaivoissa; tahdistajana edellisen yön REM-unen määrä",
      "Pikkuaivoissa; tahdistajana päivän ruokailuajat ja liikunta",
    ],
    correct: 0,
    explanation:
      "Keskeinen vuorokausikello on hypotalamuksen suprakiasmaattinen tumake, joka tahdistuu valon ja pimeän vaihteluun verkkokalvolta tulevan valotiedon avulla. Käpyrauhanen erittää melatoniinia, mutta se on kellon ohjaama eikä itse kello. Elimistössä on lisäksi toissijaisia kelloja.",
    sources: [OPENSTAX_4_1, LI_2026, DOHERTY],
  },
  {
    id: "uni-03",
    topic: "uni",
    type: "tf",
    level: 1,
    ideas: ["unen säätely: vuorokausirytmi ja unipaine"],
    prompt: "Valo lisää käpyrauhasen melatoniinin eritystä, ja pimeys vähentää sitä.",
    answer: false,
    explanation:
      "Asia on päinvastoin: melatoniinipitoisuus nousee valon vähentyessä ja on korkeimmillaan pimeällä, mikä edistää unta. Valolle altistuminen laskee melatoniinia ja edistää valveillaoloa. Valotieto kulkee verkkokalvolta suprakiasmaattisen tumakkeen kautta käpyrauhaseen.",
    sources: [OPENSTAX_4_1, LI_2026, DOHERTY],
  },
  {
    id: "uni-04",
    topic: "uni",
    type: "match",
    level: 1,
    ideas: ["univaiheet ja unisykli"],
    prompt: "Yhdistä univaihe tai siirtymä sille tyypilliseen EEG:n tai kehon piirteeseen.",
    pairs: [
      ["Nukahtaminen (siirtymä N1:een)", "Alfarytmi vaimenee"],
      ["N2", "Unisukkulat ja K-kompleksit"],
      ["N3 (hidasaaltouni)", "Suurijännitteiset, matalataajuiset hitaat aallot"],
      ["REM-uni", "Valveen kaltainen EEG ja lihasatonia"],
    ],
    explanation:
      "NREM-uni jaetaan vaiheisiin N1–N3, ja unen syventyessä EEG muuttuu yhä suurijännitteisemmäksi ja hitaammaksi; hidasaaltounta ei enää jaeta kahteen vaiheeseen. Alfarytmin vaimeneminen on paras merkki nukahtamisesta. REM-unessa EEG on aktivoitunut kuin valveilla, lihakset ovat lamaantuneet (atonia) ja silmät liikkuvat nopeasti.",
    sources: [OPENSTAX_4_3, DOHERTY, SILBER],
  },
  {
    id: "uni-05",
    topic: "uni",
    type: "mc",
    level: 2,
    ideas: ["unen säätely: vuorokausirytmi ja unipaine"],
    prompt: "Mitä Borbélyn kaksiprosessimalli (two-process model) sanoo unen säätelystä?",
    options: [
      "Homeostaattinen unipaine (S) ja vuorokausirytmi (C) säätelevät unta yhdessä",
      "Uni syntyy kahden vuorottelevan vaiheen, NREM- ja REM-unen, keskinäisestä säätelystä",
      "Unta säätelevät melatoniinin (prosessi S) ja kortisolin (prosessi C) pitoisuudet",
      "Prosessi S on vuorokausirytmi ja prosessi C valveen aikana kertyvä unipaine",
    ],
    correct: 0,
    explanation:
      "Mallissa homeostaattinen prosessi S ja vuorokausiprosessi C vuorovaikuttavat ja määräävät unen ajoituksen ja syvyyden. Prosessi S on homeostaattinen: hidasaaltoaktiivisuuden määrä NREM-unessa riippuu siitä, kuinka kauan on oltu valveilla ja nukuttu, ja se toimii unipaineen merkkinä. Prosessi C on suprakiasmaattisen tumakkeen ohjaama vuorokausirytmi. Malli ennustaa onnistuneesti unen ajoituksen ja voimakkuuden.",
    sources: [BORBELY, ACHERMANN],
  },
  {
    id: "uni-06",
    topic: "uni",
    type: "tf",
    level: 2,
    ideas: ["univaiheet ja unisykli"],
    prompt:
      "Yön aikana käydään läpi noin 4–6 unisykliä, joista kukin kestää keskimäärin noin 90 minuuttia, ja yön alkupuolella on eniten hidasaaltounta, loppupuolella eniten REM-unta.",
    answer: true,
    explanation:
      "Uni etenee NREM-vaiheiden ja REM-unen vuorotteluna noin 90 minuutin sykleissä, joita on yössä noin 4–6. Syklien sisältö muuttuu yön mittaan: alkuyötä hallitsee hidasaaltouni, loppuyötä REM-uni.",
    sources: [PATEL, WAGNER_BORN],
  },
  {
    id: "uni-07",
    topic: "uni",
    type: "mc",
    level: 2,
    ideas: ["unen säätely: vuorokausirytmi ja unipaine"],
    prompt:
      "Van Dongen ym. (2003) rajoittivat terveiden aikuisten unen 6 tai 4 tuntiin yössä 14 vuorokauden ajaksi. Mitä univelasta havaittiin?",
    options: [
      "Suoritus heikkeni kumulatiivisesti, mutta koehenkilöt eivät juuri huomanneet sitä",
      "Suoritus heikkeni ensimmäisinä öinä, mutta palautui elimistön sopeuduttua",
      "Neljän tunnin uni heikensi suoritusta, mutta kuuden tunnin uni ei heikentänyt",
      "Koettu uneliaisuus kasvoi joka päivä samaa tahtia kuin suorituksen heikkeneminen",
    ],
    correct: 0,
    explanation:
      "Univaje kasautui: 6 tuntia tai vähemmän yössä tuotti suoritusvajeen, joka vastasi jopa kahta täysin valvottua yötä. Koettu uneliaisuus nousi vain alussa eikä juuri erottanut 6 ja 4 tunnin ryhmiä, joten ihmiset eivät huomaa univelan haittoja. Tarkkaavaisuuden katkokset seurasivat suoraan kertynyttä ylimääräistä valveillaoloa.",
    sources: [VAN_DONGEN],
  },
  {
    id: "uni-08",
    topic: "uni",
    type: "mc",
    level: 2,
    ideas: ["aktivaatio–synteesiteoria"],
    prompt: "Mitä aktivaatio–synteesiteoria (activation-synthesis) alkuperäisessä muodossaan väitti unista?",
    options: [
      "Unet ovat aivokuoren tulkintaa REM-unen aikaisesta aivorungon aktivaatiosta",
      "Unet ovat tiedostamattoman mielen tukahdutettujen toiveiden naamioitua täyttymistä",
      "Unien symbolit heijastavat kollektiivisen tiedostamattoman yhteisiä arkkityyppejä",
      "Unet ennustavat tulevia tapahtumia, kun niiden symbolit tulkitaan oikein",
    ],
    correct: 0,
    explanation:
      "Hobsonin ja McCarleyn teoria johti näkemyksensä unista suoraan REM-unen neurofysiologiasta: unet syntyvät REM-unessa itsestään aktivoituvien aivojen, erityisesti aivorungon, toiminnasta, eivätkä ne ole pohjimmiltaan merkityksellisiä viestejä. Toinen vaihtoehto kuvaa psykoanalyyttista näkemystä, jonka mukaan unet ovat tiedostamattoman ilmaisua, ja arkkityypit ovat Jungin käsite. Myöhemmin Hobson on esittänyt, että REM-uni voisi olla esitietoisuuden (protoconsciousness) tila, joka tarjoaa maailmasta virtuaalitodellisuusmallin valvetietoisuuden tueksi.",
    sources: [OPENSTAX_4_3, EISER, MANCIA, HOBSON_2009],
  },
  {
    id: "uni-09",
    topic: "uni",
    type: "open",
    level: 2,
    ideas: ["muistin konsolidaatio", "unen tehtävät"],
    prompt: "Esittele kaksi tutkimukseen perustuvaa selitystä sille, miksi nukumme. Mitä kumpikin väittää unen aikana tapahtuvan?",
    modelAnswer:
      "Muistin vahvistumisen (konsolidaation) mukaan uni optimoi juuri opitun tiedon vahvistumisen: hidasaaltounessa hitaat oskillaatiot, unisukkulat ja hippokampuksen ripplet koordinoivat hippokampuksesta riippuvien muistojen uudelleenaktivointia ja siirtoa aivokuorelle. Synaptisen homeostaasin hypoteesin (SHY) mukaan valveilla oppiminen vahvistaa synapseja yhä enemmän, ja uni palauttaa synaptisen tasapainon. Kolmannen selityksen mukaan uni puhdistaa aivoja: hiirillä solujen välitila kasvoi unessa noin 60 %, ja esimerkiksi beeta-amyloidi poistui nopeammin.",
    keyPoints: [
      "Muistin konsolidaatio: hidasaaltounessa hippokampuksesta riippuvat muistot aktivoituvat uudelleen ja siirtyvät aivokuorelle",
      "Synaptinen homeostaasi: uni palauttaa valveen oppimisen kasvattaman synaptisen voimakkuuden tasapainoon",
      "Kuona-aineiden poisto: unessa solujen välitila kasvaa ja haitallisten aineiden (esim. beeta-amyloidin) poisto tehostuu",
      "Täysiin pisteisiin riittää kaksi selitystä kuvattuna oikein",
    ],
    explanation:
      "Selitykset eivät sulje toisiaan pois: uni voi palvella sekä muistia, synapsien säätelyä että aivojen aineenvaihduntaa.",
    sources: [OPENSTAX_4_2, DIEKELMANN_BORN, TONONI_CIRELLI, XIE],
  },
  {
    id: "uni-10",
    topic: "uni",
    type: "open",
    level: 2,
    ideas: ["uniapnea"],
    prompt: "Mitä uniapnea on? Selitä obstruktiivisen ja sentraalisen uniapnean ero ja kerro, miten CPAP-laite auttaa.",
    modelAnswer:
      "Uniapneassa nukkujan hengitys katkeaa toistuvasti 10–20 sekunniksi tai pidemmäksi aikaa, mikä aiheuttaa lyhyitä heräämisiä ja päiväaikaista väsymystä, vaikka ihminen ei itse yleensä huomaa katkoksia. Obstruktiivisessa uniapneassa ylähengitystiet tukkeutuvat osittain tai kokonaan unen aikana, sentraalisessa taas aivoista hengitystä säätelevät signaalit häiriintyvät. CPAP-laite puhaltaa maskin kautta ilmaa hengitysteihin ja pitää ne auki.",
    keyPoints: [
      "Hengitys katkeaa unen aikana toistuvasti (n. 10–20 s tai pidempään), mikä katkoo unta ja aiheuttaa väsymystä",
      "Obstruktiivinen: ylähengitystiet tukkeutuvat",
      "Sentraalinen: aivojen hengitystä säätelevät signaalit häiriintyvät",
      "CPAP pitää hengitystiet auki ilmanpaineen avulla",
    ],
    explanation:
      "Uniapnea on yleisempi ylipainoisilla, koska rasvan kertyminen pehmytkudoksiin voi edistää ylähengitysteiden painumista kasaan, ja siihen liittyy usein kova kuorsaus. Usein vasta puoliso huomaa hengityskatkokset.",
    sources: [OPENSTAX_4_4, PARRINO],
  },
  {
    id: "uni-11",
    topic: "uni",
    type: "tf",
    level: 3,
    ideas: ["unissakävely"],
    prompt: "Unissakävely tapahtuu tyypillisesti REM-unen aikana, kun nukkuja toteuttaa unensa sisältöä.",
    answer: false,
    explanation:
      "Unissakävely ja yökauhut ovat NREM-unesta äkillisesti heräämiseen liittyviä parasomnioita, ja ne ilmenevät todennäköisimmin ensimmäisen hidasaaltounijakson aikana. REM-unessa lihasatonia normaalisti estää unien toteuttamisen liikkeinä; unien toteuttaminen REM-unessa on REM-unen käyttäytymishäiriön tunnusmerkki.",
    sources: [OPENSTAX_4_4, SZELENBERGER, PARRINO, DAUVILLIERS],
  },
  {
    id: "uni-12",
    topic: "uni",
    type: "mc",
    level: 3,
    ideas: ["REM-unen lihasatonia ja sen häiriö"],
    prompt:
      "Iäkäs mies potkii, lyö ja huutaa unissaan ja on vahingossa satuttanut puolisoaan. Unilaboratoriossa hänen lihaksensa ovat aktiivisia REM-unen aikana. Mistä on todennäköisimmin kyse?",
    options: [
      "REM-unen käyttäytymishäiriöstä, jossa REM-unen lihasatonia puuttuu",
      "Unissakävelystä, joka ilmenee alkuyön hidasaaltounen aikana",
      "Obstruktiivisesta uniapneasta, jossa ylähengitystiet tukkeutuvat",
      "Kroonisesta unettomuudesta, johon liittyy levoton ja katkonainen yöuni",
    ],
    correct: 0,
    explanation:
      "REM-unen käyttäytymishäiriössä (REM sleep behaviour disorder, RBD) REM-unen lihasatonia puuttuu, ja potilas toteuttaa uniaan, mikä voi aiheuttaa vammoja. Häiriö liittyy erityisesti alfasynukleinopatioihin, kuten Parkinsonin tautiin, ja useimmille iäkkäille, joilla on idiopaattinen RBD, kehittyy myöhemmin hermostoa rappeuttava sairaus.",
    sources: [OPENSTAX_4_4, DAUVILLIERS],
  },
  {
    id: "uni-13",
    topic: "uni",
    type: "mc",
    level: 3,
    ideas: ["narkolepsia", "REM-unen lihasatonia ja sen häiriö"],
    prompt:
      "Narkolepsiaa sairastavan lihakset lamaantuvat yhtäkkiä kesken päivän, mutta hän pysyy koko ajan tietoisena. Miten tämä katapleksia selittyy?",
    options: [
      "REM-unen lihasatonia käynnistyy virheellisesti valveilla",
      "Potilas vaipuu hetkeksi syvään hidasaaltouneen ja menettää tajuntansa",
      "Selkäytimen motoriset hermosolut rappeutuvat vähitellen ja pysyvästi",
      "Kyse on epileptisestä kohtauksesta, joka alkaa aivokuoren liikealueelta",
    ],
    correct: 0,
    explanation:
      "Katapleksian ajatellaan syntyvän, kun REM-unen atoniaa tuottava verkko aktivoituu valveilla: lihakset lamaantuvat, mutta tietoisuus säilyy. Myös narkolepsiaan joskus liittyvät elävät, unenkaltaiset hallusinaatiot ovat REM-unen piirre. Säätelyn pettämisen taustalla on hypokretiini- eli oreksiinihermosolujen puute, jota käsitellään neuromodulaatiota koskevassa aiheessa.",
    sources: [OPENSTAX_4_4, PARRINO],
  },
  {
    id: "uni-14",
    topic: "uni",
    type: "open",
    level: 3,
    ideas: ["unettomuus ja CBT-I"],
    prompt: "Miksi unettomuus (insomnia) voi ylläpitää itseään? Mikä on kroonisen unettomuuden ensisijainen hoito aikuisilla, mitä siihen kuuluu, ja milloin lääkehoitoa harkitaan?",
    modelAnswer:
      "Unettomuudessa huoli nukahtamisesta lisää ahdistusta ja kiihtymystä, mikä vaikeuttaa nukahtamista entisestään, joten syntyy itseään ylläpitävä kierre. Kroonisen unettomuuden ensisijainen hoito on unettomuuden kognitiivis-behavioraalinen terapia (CBT-I). Siinä yhdistetään esimerkiksi rentoutusta, tietoa unesta ja kognitiivisia menetelmiä, joilla korjataan uneen liittyviä virheellisiä uskomuksia ja toimimattomia ajatuksia. Hoidon jälkeen nukahtaminen nopeutuu, unta kertyy enemmän ja yöllisiä heräämisiä on vähemmän. Lääkehoitoa harkitaan, kun CBT-I ei auta riittävästi tai sitä ei ole saatavilla.",
    keyPoints: [
      "Kierre: huoli nukahtamisesta lisää ahdistusta ja kiihtymystä, mikä vaikeuttaa nukahtamista",
      "Ensisijainen hoito on kognitiivis-behavioraalinen terapia (CBT-I)",
      "Sisältää esimerkiksi rentoutusta, tietoa unesta ja uneen liittyvien virheellisten uskomusten ja ajatusten korjaamista",
      "Lääkehoitoa harkitaan, jos CBT-I ei tehoa riittävästi tai sitä ei ole saatavilla",
    ],
    explanation:
      "CBT-I on turvallinen ja tehokas myös silloin, kun unettomuuden rinnalla on muita sairauksia. Sen heikkouksia ovat riippuvuus potilaan sitoutumisesta, työläys ja huono saatavuus.",
    sources: [OPENSTAX_4_4, PARRINO],
  },
  {
    id: "uni-15",
    topic: "uni",
    type: "open",
    level: 2,
    ideas: ["valveillaolo ja tietoisuus sisällöistä"],
    prompt:
      "Mitkä ovat tietoisuuden kaksi pääkomponenttia? Selitä vegetatiivisen tilan avulla, miten ne voivat erota toisistaan, ja mitä kipuärsyke tällaisen potilaan aivoissa aktivoi.",
    modelAnswer:
      "Tietoisuuden pääkomponentit ovat valveillaolo (wakefulness) ja tietoisuus sisällöistä (awareness). Vegetatiivisessa tilassa potilas on valveilla mutta ilman tietoisuutta sisällöistä. Kipuärsyke aktivoi hänen primaarit aistialueensa, mutta ne ovat toiminnallisesti irti ylemmän tason assosiaatioalueista, joita tietoisuus edellyttää.",
    keyPoints: [
      "Pääkomponentit: valveillaolo ja tietoisuus sisällöistä",
      "Vegetatiivisessa tilassa potilas on valveilla mutta ei tietoinen sisällöistä",
      "Kipuärsyke aktivoi primaarit aistialueet, mutta ne ovat toiminnallisesti irti tietoisuuteen tarvittavista ylemmän tason assosiaatioalueista",
    ],
    explanation:
      "Vegetatiivinen tila osoittaa, että valveillaolo ei yksin riitä tietoisuuteen: aistitieto voi saavuttaa primaarit alueet tulematta tietoiseksi.",
    sources: [LAUREYS],
  },
  {
    id: "uni-16",
    topic: "uni",
    type: "match",
    level: 2,
    ideas: ["unen säätely: vuorokausirytmi ja unipaine"],
    prompt: "Yhdistä unen säätelyyn liittyvä käsite ja sen kuvaus.",
    pairs: [
      ["Suprakiasmaattinen tumake", "Hypotalamuksen keskeinen biologinen kello, jonka valo tahdistaa"],
      ["Melatoniini", "Käpyrauhasen hormoni, jonka pitoisuus on korkeimmillaan pimeällä"],
      ["Prosessi S", "Kaksiprosessimallin homeostaattinen unipaine"],
      ["Prosessi C", "Kaksiprosessimallin vuorokausirytmi"],
      ["Univelka", "Kasautuva suoritusvaje, jota ihminen ei itse juuri huomaa"],
    ],
    explanation:
      "Suprakiasmaattinen tumake tahdistuu verkkokalvolta tulevan valotiedon avulla ja ohjaa käpyrauhasen melatoniinin eritystä. Borbélyn kaksiprosessimallissa homeostaattinen unipaine (S) ja vuorokausirytmi (C) säätelevät unta yhdessä. Van Dongenin ym. (2003) kokeessa rajoitettu uni heikensi suoritusta kumulatiivisesti, vaikka koettu uneliaisuus nousi vain alussa.",
    sources: [OPENSTAX_4_1, LI_2026, DOHERTY, BORBELY, ACHERMANN, VAN_DONGEN],
  },
  {
    id: "uni-17",
    topic: "uni",
    type: "order",
    level: 2,
    ideas: ["univaiheet ja unisykli"],
    prompt:
      "Järjestä muutokset siihen järjestykseen, jossa ne ilmenevät ensimmäisen unisyklin aikana nukahtamisesta alkaen.",
    items: [
      "Alfarytmi vaimenee",
      "EEG:hen ilmaantuu unisukkuloita ja K-komplekseja",
      "Suurijännitteiset, matalataajuiset hitaat aallot hallitsevat EEG:tä",
      "EEG aktivoituu valveen kaltaiseksi, lihakset lamaantuvat ja silmät liikkuvat nopeasti",
    ],
    explanation:
      "Alfarytmin vaimeneminen on paras merkki nukahtamisesta. NREM-uni syvenee vaiheista N1 ja N2 (unisukkulat ja K-kompleksit) hidasaaltouneen (N3), ja EEG muuttuu yhä suurijännitteisemmäksi ja hitaammaksi. NREM-unta seuraa REM-uni, jossa EEG on aktivoitunut kuin valveilla ja lihakset ovat lamaantuneet.",
    sources: [OPENSTAX_4_3, DOHERTY, SILBER, PATEL],
  },
  {
    id: "uni-18",
    topic: "uni",
    type: "open",
    level: 3,
    ideas: ["aktivaatio–synteesiteoria"],
    prompt:
      "Mistä unet syntyvät aktivaatio–synteesiteorian mukaan, ja miten teoria eroaa psykoanalyyttisesta näkemyksestä unista? Miten Hobson on myöhemmin kehittänyt ajatusta REM-unen merkityksestä?",
    modelAnswer:
      "Hobsonin ja McCarleyn aktivaatio–synteesiteorian mukaan aivot, erityisesti aivorunko, aktivoituvat REM-unessa itsestään, ja uni syntyy, kun aivokuori tulkitsee tätä aktivaatiota. Teoria johtaa unet REM-unen neurofysiologiasta eikä pidä niitä pohjimmiltaan merkityksellisinä viesteinä, toisin kuin psykoanalyyttinen näkemys, jonka mukaan unet ovat tiedostamattoman ilmaisua. Myöhemmin Hobson on esittänyt, että REM-uni voisi olla esitietoisuuden (protoconsciousness) tila, joka tarjoaa maailmasta virtuaalitodellisuusmallin valvetietoisuuden tueksi.",
    keyPoints: [
      "REM-unen aikana aivorunko aktivoituu itsestään",
      "Aivokuori tulkitsee (syntetisoi) aktivaation uneksi",
      "Unet eivät ole pohjimmiltaan merkityksellisiä viestejä, toisin kuin psykoanalyysissa, jossa ne ilmaisevat tiedostamatonta",
      "Myöhemmin Hobson: REM-uni esitietoisuuden tilana, joka tarjoaa virtuaalitodellisuusmallin maailmasta",
    ],
    explanation:
      "Aktivaatio–synteesiteoria selittää unet neurofysiologialla eikä tiedostamattomilla toiveilla. Hobsonin myöhempi esitietoisuusajatus antaa REM-unelle tehtävän valvetietoisuuden tukena.",
    sources: [OPENSTAX_4_3, EISER, MANCIA, HOBSON_2009],
  },
  {
    id: "uni-19",
    topic: "uni",
    type: "match",
    level: 2,
    ideas: ["unen tehtävät", "muistin konsolidaatio"],
    prompt: "Yhdistä selitys unen tehtävälle ja sitä kuvaava väite tai havainto.",
    pairs: [
      ["Muistin konsolidaatio", "Hidasaaltounessa hippokampuksesta riippuvat muistot aktivoituvat uudelleen ja siirtyvät aivokuorelle"],
      ["Synaptisen homeostaasin hypoteesi (SHY)", "Valveilla oppiminen vahvistaa synapseja yhä enemmän, ja uni palauttaa synaptisen tasapainon"],
      ["Kuona-aineiden poisto", "Hiirillä solujen välitila kasvoi unessa noin 60 %, ja beeta-amyloidi poistui nopeammin"],
    ],
    explanation:
      "Selitykset eivät sulje toisiaan pois: uni voi palvella sekä muistia, synapsien säätelyä että aivojen aineenvaihduntaa.",
    sources: [OPENSTAX_4_2, DIEKELMANN_BORN, TONONI_CIRELLI, XIE],
  },
  {
    id: "uni-20",
    topic: "uni",
    type: "match",
    level: 2,
    ideas: ["unissakävely", "REM-unen lihasatonia ja sen häiriö", "narkolepsia", "uniapnea", "unettomuus ja CBT-I"],
    prompt: "Yhdistä unihäiriö tai -ilmiö ja sen mekanismi.",
    pairs: [
      ["Unissakävely", "Äkillinen herääminen NREM-unesta"],
      ["REM-unen käyttäytymishäiriö", "REM-unen lihasatonia puuttuu, ja nukkuja toteuttaa uniaan"],
      ["Katapleksia", "REM-unen lihasatonia käynnistyy valveilla, ja tietoisuus säilyy"],
      ["Obstruktiivinen uniapnea", "Ylähengitystiet tukkeutuvat unen aikana toistuvasti"],
      ["Unettomuus", "Huoli nukahtamisesta lisää kiihtymystä, mikä vaikeuttaa nukahtamista"],
    ],
    explanation:
      "Unissakävely on NREM-unen parasomnia, kun taas REM-unen käyttäytymishäiriö ja katapleksia ovat REM-unen lihasatonian säätelyn häiriöitä: atonia puuttuu REM-unesta tai käynnistyy valveilla. Obstruktiivisessa uniapneassa hengitys katkeaa ylähengitysteiden tukkeutuessa, ja unettomuus voi ylläpitää itseään huolen ja kiihtymyksen kierteenä.",
    sources: [OPENSTAX_4_4, SZELENBERGER, PARRINO, DAUVILLIERS],
  },
  {
    id: "uni-21",
    topic: "uni",
    type: "mc",
    level: 2,
    ideas: ["unissakävely"],
    prompt: "Missä vaiheessa yötä unissakävely todennäköisimmin alkaa?",
    options: [
      "Alkuyöstä, ensimmäisen hidasaaltounijakson aikana",
      "Loppuyöstä, jolloin unessa on eniten REM-unta",
      "Heti nukahtaessa, kun alfarytmi vaimenee ja N1 alkaa",
      "REM-unen aikana, kun lihasatonia hetkeksi pettää",
    ],
    correct: 0,
    explanation:
      "Unissakävely on NREM-unesta äkillisesti heräämiseen liittyvä parasomnia, ja se ilmenee todennäköisimmin ensimmäisen hidasaaltounijakson aikana; hidasaaltounta on eniten alkuyöstä. REM-unessa lihasatonia normaalisti estää unien toteuttamisen liikkeinä, ja unien toteuttaminen REM-unessa on REM-unen käyttäytymishäiriön merkki.",
    sources: [OPENSTAX_4_4, SZELENBERGER, PARRINO, DAUVILLIERS, PATEL, WAGNER_BORN],
  },
  {
    id: "uni-22",
    topic: "uni",
    type: "mc",
    level: 2,
    ideas: ["uniapnea"],
    prompt:
      "Kahden potilaan hengitys katkeaa unen aikana toistuvasti. Potilaalla A ylähengitystiet tukkeutuvat unen aikana, potilaalla B aivoista hengitystä säätelevät signaalit häiriintyvät. Mitkä diagnoosit sopivat?",
    options: [
      "A: obstruktiivinen uniapnea, B: sentraalinen uniapnea",
      "A: sentraalinen uniapnea, B: obstruktiivinen uniapnea",
      "A: obstruktiivinen uniapnea, B: narkolepsia",
      "A: REM-unen käyttäytymishäiriö, B: sentraalinen uniapnea",
    ],
    correct: 0,
    explanation:
      "Obstruktiivisessa uniapneassa ylähengitystiet tukkeutuvat osittain tai kokonaan unen aikana, sentraalisessa taas aivoista hengitystä säätelevät signaalit häiriintyvät. Narkolepsia ja REM-unen käyttäytymishäiriö eivät ole hengityksen häiriöitä.",
    sources: [OPENSTAX_4_4, PARRINO],
  },
  {
    id: "uni-23",
    topic: "uni",
    type: "mc",
    level: 2,
    ideas: ["unettomuus ja CBT-I"],
    prompt:
      "Aikuinen, joka on kärsinyt pitkään unettomuudesta, aloittaa sen ensisijaisen hoidon, kognitiivis-behavioraalisen terapian (CBT-I). Mitä hoitoon kuuluu?",
    options: [
      "Rentoutumisharjoituksia, unta koskevaa tietoa ja virheellisten unikäsitysten oikaisemista",
      "Unilääke heti hoidon alussa, koska terapia tehoaa vain lääkkeen rinnalla",
      "CPAP-laite, joka puhaltaa ilmaa hengitysteihin ja pitää ne auki unen aikana",
      "Unien tulkintaa tiedostamattoman ilmaisuna, jotta unettomuuden syy paljastuu",
    ],
    correct: 0,
    explanation:
      "CBT-I yhdistää esimerkiksi rentoutusta, tietoa unesta ja kognitiivisia menetelmiä, joilla korjataan uneen liittyviä virheellisiä uskomuksia ja toimimattomia ajatuksia. Lääkehoitoa harkitaan vasta, kun CBT-I ei auta riittävästi tai sitä ei ole saatavilla. CPAP on uniapnean hoito, ja unien tulkinta tiedostamattoman ilmaisuna kuuluu psykoanalyyttiseen näkemykseen.",
    sources: [OPENSTAX_4_4, PARRINO],
  },
];

export default questions;
