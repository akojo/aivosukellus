import type { Question } from "./types.js";

const NOTES = "Luentomuistiinpanot";
const JONES =
  "Jones, B. E. (2005). From waking to sleeping: neuronal and chemical substrates. Trends in Pharmacological Sciences, 26(11), 578–586.";
const AVERY =
  "Avery, M. C. & Krichmar, J. L. (2017). Neuromodulatory systems and their interactions: a review of models, theories, and experiments. Frontiers in Neural Circuits, 11, 108.";
const ASTON_JONES =
  "Aston-Jones, G. & Cohen, J. D. (2005). Adaptive gain and the role of the locus coeruleus-norepinephrine system in optimal performance. Journal of Comparative Neurology, 493(1), 99–110.";
const SAPER_2001 =
  "Saper, C. B., Chou, T. C. & Scammell, T. E. (2001). The sleep switch: hypothalamic control of sleep and wakefulness. Trends in Neurosciences, 24(12), 726–731.";
const SAPER_2005 =
  "Saper, C. B., Scammell, T. E. & Lu, J. (2005). Hypothalamic regulation of sleep and circadian rhythms. Nature, 437(7063), 1257–1263.";
const BROWN =
  "Brown, R. E., Basheer, R., McKenna, J. T., Strecker, R. E. & McCarley, R. W. (2012). Control of sleep and wakefulness. Physiological Reviews, 92(3), 1087–1187.";
const THANNICKAL =
  "Thannickal, T. C., Moore, R. Y., Nienhuis, R., Ramanathan, L., Gulyani, S., Aldrich, M., Cornford, M. & Siegel, J. M. (2000). Reduced number of hypocretin neurons in human narcolepsy. Neuron, 27(3), 469–474.";
const SCHULTZ =
  "Schultz, W., Dayan, P. & Montague, P. R. (1997). A neural substrate of prediction and reward. Science, 275(5306), 1593–1599.";
const OPENSTAX_4_4 =
  "Spielman, R. M., Jenkins, W. J. & Lovett, M. D. (2020). Psychology 2e, luku 4.4: Sleep Problems and Disorders. OpenStax. https://openstax.org/books/psychology-2e/pages/4-4-sleep-problems-and-disorders";
const PARRINO =
  "Parrino, L., Halasz, P., Szucs, A., Thomas, R. J., Azzi, N., Rausa, F., Pizzarotti, S., Zilioli, A., Misirocchi, F. & Mutti, C. (2022). Sleep medicine: Practice, challenges and new frontiers. Frontiers in Neurology, 13, 966659.";

const questions: Question[] = [
  {
    id: "neuromodulaatio-01",
    topic: "neuromodulaatio",
    type: "mc",
    level: 1,
    ideas: ["neuromodulatoriset tumakkeet ja niiden välittäjäaineet"],
    prompt: "Mikä rooli on aivorungon noradrenaliinijärjestelmällä (esim. locus coeruleus)?",
    options: [
      "Se säätelee vireystilaa laajasti eri aivoalueilla",
      "Se välittää tarkkaa näkötietoa verkkokalvolta V1-alueelle",
      "Se tuottaa aivo-selkäydinnestettä aivokammioihin",
      "Se tuottaa yksittäisiä tahdonalaisia liikeimpulsseja raajojen lihaksiin",
    ],
    correct: 0,
    explanation:
      "Locus coeruleus vapauttaa noradrenaliinia ja lähettää projektioita koko aivokuorelle, joten se säätelee vireyttä, valppautta ja reagointivalmiutta monella alueella yhtä aikaa. Tarkka näkötieto kulkee omaa rataansa (verkkokalvo – LGN – V1), aivo-selkäydinnestettä tuottavat aivokammioiden suonipunokset, eikä neuromodulatorinen järjestelmä välitä yksittäisiä liikekäskyjä.",
    sources: [NOTES, AVERY, ASTON_JONES],
  },
  {
    id: "neuromodulaatio-02",
    topic: "neuromodulaatio",
    type: "match",
    level: 1,
    ideas: ["neuromodulatoriset tumakkeet ja niiden välittäjäaineet"],
    prompt: "Yhdistä tumake tai aivoalue välittäjäaineeseen, jota sen neuromodulatoriset hermosolut käyttävät.",
    pairs: [
      ["Locus coeruleus (LC)", "Noradrenaliini"],
      ["Rafeetumakkeet (raphe)", "Serotoniini"],
      ["Tuberomamillaarinen tumake (TMN)", "Histamiini"],
      ["Ventraalinen tegmentaalialue (VTA)", "Dopamiini"],
      ["Etuaivojen tyviosa (basal forebrain)", "Asetyylikoliini"],
    ],
    explanation:
      "Jokainen diffuusi neuromodulatorinen järjestelmä lähtee omasta tumakkeestaan ja käyttää omaa välittäjäainettaan. Esimerkiksi rafeetumakkeiden serotoniiniprojektiot ulottuvat lähes kaikkiin etuaivojen alueisiin, ja etuaivojen tyviosan kolinergiset hermosolut projisoivat laajasti aivokuorelle.",
    sources: [NOTES, AVERY, BROWN],
  },
  {
    id: "neuromodulaatio-03",
    topic: "neuromodulaatio",
    type: "tf",
    level: 1,
    ideas: ["diffuusit neuromodulatoriset järjestelmät"],
    prompt:
      "Uni–valverytmin sekä mielialan, tunnetilan ja vireystilan vaihtelut välittyvät diffuusien neuromodulatoristen järjestelmien kautta.",
    answer: true,
    explanation:
      "Aivojen toimintatila vaihtelee eri aikaskaaloilla (vuorokauden uni–valverytmistä nopeampiin vireyden ja mielialan vaihteluihin), ja nämä tilavaihtelut välittyvät diffuusien neuromodulatoristen järjestelmien välittäjäaineiden kautta.",
    sources: [NOTES],
  },
  {
    id: "neuromodulaatio-04",
    topic: "neuromodulaatio",
    type: "mc",
    level: 1,
    ideas: ["diffuusit neuromodulatoriset järjestelmät"],
    prompt: "Mikä kuvaa parhaiten diffuusien neuromodulatoristen järjestelmien rakennetta?",
    options: [
      "Muutamasta tumakkeesta lähtevät säikeet haarautuvat laajalle aivoihin",
      "Yksi reseptorialue on kytketty pisteestä pisteeseen yhteen aivokuoren alueeseen",
      "Ne koostuvat selkäytimestä lihaksiin kulkevista motorisista hermoista",
      "Ne ovat aivokuoren sisäisiä yhteyksiä saman sarakkeen solujen välillä",
    ],
    correct: 0,
    explanation:
      "Neuromodulatoriset hermosolut sijaitsevat muutamissa aivorungon, hypotalamuksen tai etuaivojen tyviosan tumakkeissa, mutta niiden hermopäätteet ovat levittäytyneet laajalle, joten välittäjäaine vapautuu samanaikaisesti monille alueille. Pisteestä pisteeseen kulkeva järjestäytynyt yhteys on puolestaan sensoristen ratojen tunnusmerkki.",
    sources: [NOTES, JONES, AVERY],
  },
  {
    id: "neuromodulaatio-05",
    topic: "neuromodulaatio",
    type: "mc",
    level: 2,
    ideas: ["uni–valvekytkin"],
    prompt: "Mikä on hypotalamuksen ventrolateraalisen preoptisen tumakkeen (VLPO) tehtävä?",
    options: [
      "Se edistää unta estämällä vireyttä ylläpitäviä järjestelmiä",
      "Se tuottaa oreksiinia, joka pitää ihmisen valveilla päivän aikana",
      "Se vapauttaa noradrenaliinia koko aivokuorelle ja lisää valppautta",
      "Se välittää näkötietoa verkkokalvolta LGN:ään",
    ],
    correct: 0,
    explanation:
      "VLPO on unta edistävä alue: sen estävät GABA- ja galaniinihermosolut hiljentävät vireysjärjestelmiä, ja ne ovat välttämättömiä normaalille unelle. Oreksiinia tuottavat lateraalisen hypotalamuksen hermosolut, ja ne edistävät päinvastoin valveillaoloa.",
    sources: [NOTES, SAPER_2001, BROWN],
  },
  {
    id: "neuromodulaatio-06",
    topic: "neuromodulaatio",
    type: "mc",
    level: 2,
    ideas: ["palkkion ennustevirhe"],
    prompt: "Mitä dopamiinihermosolujen vaihtelevan aktiivisuuden on havaittu viestivän?",
    options: [
      "Virheitä palkkioita koskevissa ennusteissa",
      "Valon voimakkuutta verkkokalvon eri kohdissa",
      "Äänen taajuutta simpukan eri osissa",
      "Lihasten venytystä ja raajojen asentoa",
    ],
    correct: 0,
    explanation:
      "Schultz ym. (1997) kuvasivat dopamiinihermosoluja, joiden aktiivisuus näyttää viestivän palkkioennusteiden muutoksista tai virheistä; dopamiini lähtee VTA:sta tai mustatumakkeesta. Aistipiirteitä, kuten valon voimakkuutta tai äänen taajuutta, välittävät sensoriset radat.",
    sources: [SCHULTZ, AVERY],
  },
  {
    id: "neuromodulaatio-07",
    topic: "neuromodulaatio",
    type: "open",
    level: 2,
    ideas: ["neuromodulatoriset tumakkeet ja niiden välittäjäaineet", "diffuusit neuromodulatoriset järjestelmät"],
    prompt:
      "Kuvaile locus coeruleus -noradrenaliinijärjestelmä: missä se sijaitsee, mihin se projisoi ja mitä se säätelee?",
    modelAnswer:
      "Locus coeruleus on aivorungossa sijaitseva tumake, jonka hermosolut vapauttavat noradrenaliinia. Sen projektiot ulottuvat laajasti koko aivokuorelle ja myös muihin aivoalueisiin. Järjestelmä säätelee vireystilaa, valppautta ja tarkkaavaisuutta sekä osallistuu stressireaktioon.",
    keyPoints: [
      "Sijaitsee aivorungossa",
      "Välittäjäaine on noradrenaliini",
      "Projisoi laaja-alaisesti koko aivokuorelle (ei yhteen kohteeseen)",
      "Säätelee vireyttä, valppautta/tarkkaavaisuutta tai stressireaktiota",
    ],
    explanation:
      "Locus coeruleus on tyypillinen diffuusi neuromodulatorinen järjestelmä: pieni aivorungon tumake, jonka noradrenaliiniprojektiot kattavat koko aivokuoren ja säätelevät vireyttä ja tarkkaavaisuutta.",
    sources: [NOTES, AVERY, ASTON_JONES],
  },
  {
    id: "neuromodulaatio-08",
    topic: "neuromodulaatio",
    type: "open",
    level: 2,
    ideas: ["diffuusit neuromodulatoriset järjestelmät"],
    prompt:
      "Miten diffuusit neuromodulatoriset järjestelmät eroavat ”tavallisista” sensorisista radoista? Vastaa omin sanoin: mitä ne säätelevät, miten laaja-alaisesti ne projisoivat ja miksi niihin vaikuttava lääke muuttaa koko hermoston tilaa?",
    modelAnswer:
      "Sensorinen rata välittää tarkkaa aistitietoa järjestäytyneesti reseptoreilta talamuksen kautta tietylle primaarille aivokuoren alueelle. Diffuusit neuromodulatoriset järjestelmät eivät välitä aistisisältöä, vaan säätelevät vireystilaa, uni–valverytmiä, tarkkaavaisuutta ja mielialaa. Ne lähtevät muutamasta tumakkeesta, mutta niiden säikeet haarautuvat hyvin laajalle lukuisiin aivoalueisiin. Siksi niihin vaikuttava lääke muuttaa monen aivoalueen toimintaa yhtä aikaa.",
    keyPoints: [
      "Säätelevät aivojen toimintatilaa (vireys, uni–valve, tarkkaavaisuus, mieliala) eivätkä välitä tarkkaa aistitietoa",
      "Lähtevät muutamasta tumakkeesta ja projisoivat hyvin laajalle moniin aivoalueisiin",
      "Sensorinen rata on paikkatarkka ja kulkee järjestäytyneesti tietylle aivokuoren alueelle",
      "Laajojen projektioiden vuoksi niihin vaikuttava lääke muuttaa monen aivoalueen toimintaa samanaikaisesti",
    ],
    explanation:
      "Ero on sekä tehtävässä (tilan säätely vs. aistisisällön välitys) että rakenteessa (laaja haarautuminen vs. pisteestä pisteeseen kulkeva yhteys). Monet piristävät ja unilääkkeet vaikuttavat juuri näiden järjestelmien toimintaan.",
    sources: [NOTES, JONES, AVERY],
  },
  {
    id: "neuromodulaatio-09",
    topic: "neuromodulaatio",
    type: "mc",
    level: 3,
    ideas: ["uni–valvekytkin", "narkolepsia"],
    prompt:
      "Potilaalta on tuhoutunut suurin osa lateraalisen hypotalamuksen oreksiini- eli hypokretiinihermosoluista. Mitä häiriötä tämä vastaa?",
    options: ["Narkolepsiaa", "Parkinsonin tautia", "Kortikaalista sokeutta", "Optista ataksiaa"],
    correct: 0,
    explanation:
      "Oreksiinihermosolut aktivoivat valveillaoloa ylläpitäviä verkostoja ja vakauttavat valveen ja unen välistä ”kytkintä”; ihmisen narkolepsiassa oreksiinihermosoluja on 85–95 % vähemmän. Ilman niitä vireystila vaihtelee epävakaasti, ja ihminen voi nukahtaa kesken päivän.",
    sources: [NOTES, SAPER_2001, THANNICKAL, BROWN],
  },
  {
    id: "neuromodulaatio-10",
    topic: "neuromodulaatio",
    type: "tf",
    level: 3,
    ideas: ["neuromodulatoriset tumakkeet ja niiden välittäjäaineet"],
    prompt:
      "Aivoihin pääsevien ensimmäisen polven antihistamiinien väsyttävä sivuvaikutus selittyy sillä, että histamiinia käyttävät hermosolut edistävät valveillaoloa.",
    answer: true,
    explanation:
      "Tuberomamillaarisen tumakkeen histamiinihermosolut ovat aktiivisia valveilla ja hiljaisia REM-unessa. Kun antihistamiini estää histamiinin vaikutuksen aivoissa, tämä vireyttä ylläpitävä järjestelmä heikkenee ja seurauksena on väsymys.",
    sources: [BROWN, JONES],
  },
  {
    id: "neuromodulaatio-11",
    topic: "neuromodulaatio",
    type: "mc",
    level: 3,
    ideas: ["uni–valvekytkin"],
    prompt:
      "Valveillaoloa edistävät ja unta edistävät hermosoluryhmät estävät toisiaan. Mikä on tämän järjestelyn seuraus?",
    options: [
      "Valve ja uni ovat vakaita tiloja, ja siirtymä niiden välillä on nopea",
      "Valve ja uni ovat jatkuvasti yhtä aikaa käynnissä samassa suhteessa",
      "Uni syntyy, kun aivokuoren hermosolut lakkaavat tuottamasta aktiopotentiaaleja",
      "Vireystila vaihtelee liukuvasti ilman selviä siirtymiä tilasta toiseen",
    ],
    correct: 0,
    explanation:
      "Kun kumpikin puoli estää toista, järjestelmä asettuu jompaankumpaan tilaan kuin kytkin, mikä tekee valveesta ja unesta vakaita ja siirtymästä nopean. Jos valvetta tai unta edistävä rata vaurioituu (esimerkiksi oreksiinin puute), tila muuttuu epävakaaksi ja alkaa vaihdella.",
    sources: [SAPER_2001, SAPER_2005],
  },
  {
    id: "neuromodulaatio-12",
    topic: "neuromodulaatio",
    type: "open",
    level: 3,
    ideas: ["uni–valvekytkin"],
    prompt: "Selitä, miten aivot siirtyvät valveesta uneen. Mitkä järjestelmät ylläpitävät valvetta ja miten uni saa ne hiljenemään?",
    modelAnswer:
      "Valvetta ylläpitävät useat aivorungon, hypotalamuksen ja etuaivojen tyviosan järjestelmät (esim. noradrenaliini, histamiini, asetyylikoliini ja oreksiini), jotka aktivoivat talamusta ja aivokuorta. Unta edistävät hypotalamuksen preoptisen alueen (VLPO) GABA- ja galaniinihermosolut, jotka estävät näitä vireysjärjestelmiä. Koska valve- ja unijärjestelmät estävät toisiaan, siirtymä tapahtuu kytkimen tavoin ja tila pysyy vakaana; oreksiinihermosolut vakauttavat kytkintä.",
    keyPoints: [
      "Valvetta ylläpitävät useat neuromodulatoriset järjestelmät (esim. noradrenaliini, histamiini, asetyylikoliini, oreksiini), jotka aktivoivat talamusta ja aivokuorta",
      "Unta edistävät hypotalamuksen (VLPO:n) GABA- ja galaniinihermosolut estävät näitä järjestelmiä",
      "Järjestelmät estävät toisiaan, joten tila vaihtuu kytkimen tavoin ja pysyy vakaana",
    ],
    explanation:
      "Uni ei ole pelkkää aktiivisuuden hiipumista, vaan unta edistävät hermosolut hiljentävät valvejärjestelmät aktiivisesti. Vastavuoroinen esto selittää, miksi vireystila on yleensä selvästi joko valve tai uni.",
    sources: [NOTES, SAPER_2001, SAPER_2005, BROWN],
  },
  {
    id: "neuromodulaatio-13",
    topic: "neuromodulaatio",
    type: "match",
    level: 2,
    ideas: ["palkkion ennustevirhe", "narkolepsia", "uni–valvekytkin", "neuromodulatoriset tumakkeet ja niiden välittäjäaineet"],
    prompt: "Yhdistä tehtävä ja välittäjäaine (tumake), jonka hermosolut sitä hoitavat.",
    pairs: [
      ["Ilmaisee, milloin odotus tulevasta palkkiosta menee pieleen", "Dopamiini (VTA)"],
      ["Säätelee vireyttä ja valppautta laajasti koko aivokuorella", "Noradrenaliini (locus coeruleus)"],
      ["Vakauttaa uni–valvekytkintä; tuottajasoluja on narkolepsiassa selvästi vähemmän", "Oreksiini (lateraalinen hypotalamus)"],
      ["Hiljentää vireysjärjestelmiä ja on välttämätön normaalille unelle", "GABA ja galaniini (VLPO)"],
    ],
    explanation:
      "Dopamiini lähtee VTA:sta tai mustatumakkeesta, ja Schultz ym. (1997) havaitsivat dopamiinihermosolujen aktiivisuuden viestivän palkkioennusteiden virheistä. Locus coeruleuksen noradrenaliini ja lateraalisen hypotalamuksen oreksiini ylläpitävät valvetta, kun taas VLPO:n GABA- ja galaniinihermosolut hiljentävät vireysjärjestelmiä; ihmisen narkolepsiassa oreksiinihermosoluja on 85–95 % vähemmän.",
    sources: [NOTES, SCHULTZ, AVERY, ASTON_JONES, SAPER_2001, THANNICKAL, BROWN],
  },
  {
    id: "neuromodulaatio-14",
    topic: "neuromodulaatio",
    type: "open",
    level: 3,
    ideas: ["narkolepsia", "uni–valvekytkin", "REM-unen lihasatonia ja sen häiriö"],
    prompt:
      "Mikä on narkolepsian taustalla, ja miten se selittää kaksi oiretta: nukahtelun kesken päivän ja katapleksian, jossa lihakset lamaantuvat mutta tietoisuus säilyy?",
    modelAnswer:
      "Narkolepsiassa lateraalisen hypotalamuksen oreksiini- eli hypokretiinihermosoluja on selvästi vähemmän kuin tavallisesti. Oreksiini aktivoi valvetta ylläpitäviä verkostoja ja vakauttaa uni–valvekytkintä, joten ilman sitä vireystila vaihtelee epävakaasti ja ihminen voi nukahtaa kesken päivän. Katapleksiassa REM-unen lihasatoniaa tuottava verkko aktivoituu virheellisesti valveilla, joten lihakset lamaantuvat mutta tietoisuus säilyy.",
    keyPoints: [
      "Taustalla on lateraalisen hypotalamuksen oreksiini- eli hypokretiinihermosolujen puute",
      "Ilman oreksiinia uni–valvekytkin on epävakaa, joten vireystila vaihtelee ja ihminen nukahtelee päivällä",
      "Katapleksiassa REM-unen lihasatonia käynnistyy valveilla, joten lihakset lamaantuvat tietoisuuden säilyessä",
    ],
    explanation:
      "Valve- ja unijärjestelmät estävät toisiaan kuin kytkin, ja oreksiinihermosolut vakauttavat sitä; ihmisen narkolepsiassa niitä on 85–95 % vähemmän. Myös narkolepsiaan joskus liittyvät elävät, unenkaltaiset hallusinaatiot ovat REM-unen piirre.",
    sources: [NOTES, SAPER_2001, THANNICKAL, BROWN, OPENSTAX_4_4, PARRINO],
  },
  {
    id: "neuromodulaatio-15",
    topic: "neuromodulaatio",
    type: "open",
    level: 2,
    ideas: ["palkkion ennustevirhe"],
    prompt:
      "Mitä dopamiinihermosolujen vaihteleva aktiivisuus näyttää Schultzin ym. (1997) mukaan viestivän, ja miksi juuri tällainen signaali sopii oppimisen pohjaksi?",
    modelAnswer:
      "Dopamiinihermosolujen aktiivisuus näyttää viestivän muutoksista tai virheistä tulevia palkkioita koskevissa ennusteissa eli palkkion ennustevirheestä. Käyttäytymiskokeiden mukaan oppimista ohjaavat juuri muutokset odotuksissa tulevista palkkioista ja rangaistuksista, joten ennusteiden virheistä kertova signaali kertoo, milloin odotuksia on päivitettävä.",
    keyPoints: [
      "Dopamiinihermosolujen aktiivisuus viestii palkkioennusteiden muutoksista tai virheistä (palkkion ennustevirhe)",
      "Oppimista ohjaavat muutokset odotuksissa tulevista palkkioista ja rangaistuksista",
    ],
    explanation:
      "Schultz ym. (1997) yhdistivät kaksi havaintoa: käyttäytymiskokeiden mukaan oppiminen perustuu odotusten muutoksiin, ja dopamiinihermosolujen aktiivisuus näyttää viestivän juuri palkkioennusteiden muutoksista tai virheistä.",
    sources: [SCHULTZ],
  },
];

export default questions;
