import type { Question } from "./types.js";

const NOTES = "Luentomuistiinpanot";
const OPENSTAX_PNS =
  "Betts, J. G., Young, K. A., Wise, J. A. ym. (2022). Anatomy and Physiology 2e, luku 13.4: The Peripheral Nervous System. OpenStax, Rice University.";
const OPENSTAX_ANS =
  "Betts, J. G., Young, K. A., Wise, J. A. ym. (2022). Anatomy and Physiology 2e, luku 15.1: Divisions of the Autonomic Nervous System. OpenStax, Rice University.";

const questions: Question[] = [
  {
    id: "aarihermosto-01",
    topic: "aarihermosto",
    type: "mc",
    level: 1,
    ideas: ["hermoston jaottelu"],
    prompt: "Mitkä ovat ääreishermoston kaksi pääosaa?",
    options: [
      "Somaattinen ja autonominen hermosto",
      "Sympaattinen ja parasympaattinen hermosto",
      "Aivot ja selkäydin",
      "Sensorinen hermosto ja välihermosto",
    ],
    correct: 0,
    explanation:
      "Ääreishermosto jaetaan somaattiseen ja autonomiseen hermostoon. Sympaattinen ja parasympaattinen hermosto ovat autonomisen hermoston osia, ja aivot ja selkäydin muodostavat keskushermoston.",
    sources: [NOTES],
  },
  {
    id: "aarihermosto-02",
    topic: "aarihermosto",
    type: "mc",
    level: 1,
    ideas: ["aivohermot", "selkäydinhermot ja dermatomit"],
    prompt: "Kuinka monta aivohermoparia ja selkäydinhermoparia ihmisellä on?",
    options: [
      "12 aivohermoparia ja 31 selkäydinhermoparia",
      "31 aivohermoparia ja 12 selkäydinhermoparia",
      "12 aivohermoparia ja 24 selkäydinhermoparia",
      "10 aivohermoparia ja 31 selkäydinhermoparia",
    ],
    correct: 0,
    explanation:
      "Aivohermoja on 12 paria. Selkäydinhermoja on 31 paria: 8 kaulahermoa (C1–C8), 12 rintahermoa (T1–T12), 5 lannehermoa (L1–L5), 5 ristihermoa (S1–S5) ja yksi häntähermo (Co).",
    sources: [NOTES, OPENSTAX_PNS],
  },
  {
    id: "aarihermosto-03",
    topic: "aarihermosto",
    type: "tf",
    level: 1,
    ideas: ["hermosolujen toiminnalliset tyypit"],
    prompt:
      "Somaattisen hermoston afferentit hermot vievät toimintakäskyjä keskushermostosta lihaksiin.",
    answer: false,
    explanation:
      "Afferentit eli sensoriset hermot tuovat aistitietoa aistielimistä keskushermostoon. Toimintakäskyjä lihaksiin vievät efferentit eli motoriset hermot.",
    sources: [NOTES],
  },
  {
    id: "aarihermosto-04",
    topic: "aarihermosto",
    type: "mc",
    level: 1,
    ideas: ["selkäydinhermot ja dermatomit"],
    prompt: "Mitä dermatomi tarkoittaa?",
    options: [
      "Ihoaluetta, jolta tietty selkäydinhermo tuo aistitietoa",
      "Selkärangan nikamaa, jonka kohdalta selkäydinhermo lähtee",
      "Lihasta, jota tietty aivohermo liikuttaa",
      "Selkäytimen osaa, jossa motoristen hermosolujen soomat sijaitsevat",
    ],
    correct: 0,
    explanation:
      "Kullakin selkäydinhermolla on oma ihoalueensa eli dermatomi, jolta se tuo aistitietoa. Siksi tuntopuutoksen sijainnista iholla voi päätellä, minkä selkäydinhermon alueella vaurio on.",
    sources: [NOTES],
  },
  {
    id: "aarihermosto-05",
    topic: "aarihermosto",
    type: "match",
    level: 2,
    ideas: ["aivohermot"],
    prompt: "Yhdistä aivohermo ja sen tehtävä.",
    pairs: [
      ["I hajuhermo", "Haju"],
      ["III silmän liikehermo", "Silmien liikkeet ja pupillin supistuminen"],
      ["VIII kuulo-tasapainohermo", "Kuulo ja tasapaino"],
      ["X kiertäjähermo", "Sydämen ja sisäelinten parasympaattinen säätely"],
      ["XII kielen liikehermo", "Kielen liikkeet"],
    ],
    explanation:
      "Aivohermot numeroidaan roomalaisin numeroin I–XII. Kiertäjähermo (vagus) on aivohermoista se, joka vie parasympaattista säätelyä rintaontelon ja ylävatsan elimiin.",
    sources: [NOTES, OPENSTAX_PNS],
  },
  {
    id: "aarihermosto-06",
    topic: "aarihermosto",
    type: "mc",
    level: 2,
    ideas: ["aivohermot"],
    prompt: "Mitkä kolme aivohermoa ovat puhtaasti sensorisia?",
    options: [
      "I hajuhermo, II näköhermo ja VIII kuulo-tasapainohermo",
      "III silmän liikehermo, IV telahermo ja VI loitontajahermo",
      "V kolmoishermo, VII kasvohermo ja IX kieli-kitahermo",
      "X kiertäjähermo, XI lisähermo ja XII kielen liikehermo",
    ],
    correct: 0,
    explanation:
      "Haju-, näkö- ja kuulo-tasapainohermo tuovat aivoihin pelkkää aistitietoa eivätkä ohjaa lihaksia. Esimerkiksi kolmois-, kasvo-, kieli-kita- ja kiertäjähermossa on sekä sensorisia että motorisia säikeitä.",
    sources: [NOTES, OPENSTAX_PNS],
  },
  {
    id: "aarihermosto-07",
    topic: "aarihermosto",
    type: "mc",
    level: 2,
    ideas: ["sympaattinen ja parasympaattinen hermosto"],
    prompt: "Mikä seuraavista on sympaattisen hermoston aktivoitumisen tyypillinen vaikutus?",
    options: [
      "Syke kiihtyy, ja ruoansulatuskanavan verenkierto vähenee",
      "Syke hidastuu, ja ruoansulatuskanavan toiminta tehostuu",
      "Pupillit supistuvat, ja syljeneritys lisääntyy runsaasti",
      "Tahdonalaiset luurankolihakset supistuvat aivojen käskystä",
    ],
    correct: 0,
    explanation:
      "Sympaattinen hermosto valmistaa elimistöä taisteluun tai pakoon: syke ja hengitys kiihtyvät, luurankolihasten verenkierto lisääntyy ja ruoansulatuskanavan vähenee. Sykkeen hidastuminen, ruoansulatus, pupillien supistuminen ja syljeneritys kuuluvat parasympaattiselle puolelle, ja tahdonalaiset liikkeet somaattiselle hermostolle.",
    sources: [NOTES, OPENSTAX_ANS, OPENSTAX_PNS],
  },
  {
    id: "aarihermosto-08",
    topic: "aarihermosto",
    type: "tf",
    level: 2,
    ideas: ["hermoston jaottelu"],
    prompt: "Autonominen hermosto koostuu pelkästään efferenteistä eli sisäelimiin käskyjä vievistä hermoista.",
    answer: false,
    explanation:
      "Autonomisessa hermostossa on sekä efferenttejä hermoja, jotka säätelevät tahdosta riippumatta sisäelinten toimintaa, että afferentteja hermoja, jotka tuovat tietoa sisäelinten toiminnasta.",
    sources: [NOTES],
  },
  {
    id: "aarihermosto-09",
    topic: "aarihermosto",
    type: "open",
    level: 2,
    ideas: ["hermoston jaottelu"],
    prompt:
      "Vertaa somaattista ja autonomista hermostoa: mitä kumpikin säätelee, ja ovatko niiden toiminnot tahdonalaisia?",
    modelAnswer:
      "Somaattinen hermosto tuo aistitietoa aistielimistä keskushermostoon ja vie toimintakäskyjä luurankolihaksiin; sen toiminnot ovat pääosin tahdonalaisia, ja siihen kuuluvat aivohermot ja selkäydinhermot. Autonominen eli vegetatiivinen hermosto säätelee sisäelinten toimintaa tahdosta riippumatta ja tuo tietoa niiden tilasta. Se jakautuu vastakkaisvaikutuksiseen sympaattiseen ja parasympaattiseen hermostoon.",
    keyPoints: [
      "Somaattinen hermosto välittää aistitietoa aistielimistä ja käskyjä luurankolihaksiin",
      "Somaattisen hermoston toiminnot ovat pääosin tahdonalaisia",
      "Autonominen hermosto säätelee sisäelinten toimintaa tahdosta riippumatta",
      "Autonominen hermosto jakautuu sympaattiseen ja parasympaattiseen osaan",
    ],
    explanation:
      "Ero näkyy arjessa: voit päättää nostaa kätesi (somaattinen), mutta et voi päättää hidastaa ruoansulatustasi (autonominen).",
    sources: [NOTES],
  },
  {
    id: "aarihermosto-10",
    topic: "aarihermosto",
    type: "open",
    level: 2,
    ideas: ["sympaattinen ja parasympaattinen hermosto"],
    prompt:
      "Mitä tarkoittaa, että sympaattinen ja parasympaattinen hermosto ovat vastakkaisvaikutuksisia? Anna esimerkki.",
    modelAnswer:
      "Ne vaikuttavat samoihin sisäelimiin vastakkaisiin suuntiin. Sympaattinen hermosto liittyy taistele tai pakene -reaktioon ja esimerkiksi kiihdyttää sykettä ja hengitystä, kun taas parasympaattinen hermosto (lepää ja sulattele) hidastaa sykettä ja edistää ruoansulatusta. Elimistön tasapaino eli homeostaasi syntyy näiden kahden välisestä tasapainosta.",
    keyPoints: [
      "Ne vaikuttavat samoihin elimiin vastakkaisiin suuntiin",
      "Sympaattinen = taistele tai pakene, esim. syke kiihtyy",
      "Parasympaattinen = lepää ja sulattele, esim. syke hidastuu tai ruoansulatus tehostuu",
      "Homeostaasi on näiden kahden välinen tasapaino",
    ],
    explanation:
      "Sama elin, esimerkiksi sydän, saa säätelyä kummastakin osasta, ja sen tila riippuu siitä, kumman vaikutus on kulloinkin vallitseva.",
    sources: [NOTES, OPENSTAX_ANS],
  },
  {
    id: "aarihermosto-11",
    topic: "aarihermosto",
    type: "mc",
    level: 3,
    ideas: ["aivohermot"],
    prompt:
      "Potilaan poskessa on tunnoton ihoalue, mutta hän pystyy liikuttamaan kasvojaan ja ilmehtimään normaalisti. Mikä aivohermo on todennäköisimmin vaurioitunut?",
    options: [
      "V kolmoishermo",
      "VII kasvohermo",
      "XI lisähermo",
      "XII kielen liikehermo",
    ],
    correct: 0,
    explanation:
      "Kolmoishermo tuo tuntotiedon kasvojen iholta ja ohjaa puremalihaksia. Kasvohermo ohjaa ilmelihaksia ja välittää makua, mutta kasvojen ihon tunto ei kulje sitä kautta; lisäksi ilmeet ovat tässä tallella.",
    sources: [NOTES, OPENSTAX_PNS],
  },
  {
    id: "aarihermosto-12",
    topic: "aarihermosto",
    type: "mc",
    level: 3,
    ideas: ["sympaattinen ja parasympaattinen hermosto"],
    prompt:
      "Säikähdät, sydämesi hakkaa ja kämmenesi hikoavat. Kun vaara on ohi, syke palautuu lepotasolle. Mitkä hermoston osat ovat pääosassa näissä kahdessa vaiheessa?",
    options: [
      "Ensin sympaattinen, sitten parasympaattinen hermosto",
      "Ensin parasympaattinen, sitten sympaattinen hermosto",
      "Ensin somaattinen, sitten autonominen hermosto",
      "Molemmissa vaiheissa somaattinen hermosto",
    ],
    correct: 0,
    explanation:
      "Sympaattinen hermosto tuottaa taistele tai pakene -reaktion (syke kiihtyy, hikoilu lisääntyy), ja parasympaattinen hermosto (lepää ja sulattele) palauttaa elimistön lepotilaan. Molemmat ovat autonomista, tahdosta riippumatonta säätelyä, joten somaattinen hermosto ei ole pääosassa kummassakaan vaiheessa.",
    sources: [NOTES, OPENSTAX_ANS],
  },
  {
    id: "aarihermosto-13",
    topic: "aarihermosto",
    type: "open",
    level: 3,
    ideas: ["selkäydinhermot ja dermatomit"],
    prompt:
      "Selkäydinhermot sisältävät sekä sensorisia että motorisia aksoneita. Mitä seuraa, jos yksi selkäydinhermo katkeaa? Perustele.",
    modelAnswer:
      "Koska hermossa kulkee sekä sensorisia että motorisia aksoneita, katkeaminen aiheuttaa sekä tunnottomuutta että lihasheikkoutta. Tunto heikkenee tai häviää sen hermon dermatomin eli ihoalueen alueelta, jolta hermo tuo aistitietoa, ja hermon ohjaamat lihakset heikkenevät tai halvaantuvat. Oireet rajoittuvat tämän yhden hermon alueelle.",
    keyPoints: [
      "Sensoristen aksonien katkeaminen aiheuttaa tunnottomuutta",
      "Tuntopuutos sijoittuu kyseisen hermon dermatomin alueelle",
      "Motoristen aksonien katkeaminen aiheuttaa hermon ohjaamien lihasten heikkoutta tai halvauksen",
    ],
    explanation:
      "Selkäydinhermon sensoriset aksonit tulevat selkäytimeen takajuuren kautta ja motoriset lähtevät etujuuren kautta, mutta selkäytimen ulkopuolella ne kulkevat samassa hermossa.",
    sources: [NOTES, OPENSTAX_PNS],
  },
];

export default questions;
