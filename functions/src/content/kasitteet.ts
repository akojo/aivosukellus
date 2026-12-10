import type { Question } from "./types.js";

const OPENSTAX_7_1 =
  "Spielman, R. M., Jenkins, W. J. & Lovett, M. D. (2020). Psychology 2e, luku 7.1: What Is Cognition? OpenStax. https://openstax.org/books/psychology-2e/pages/7-1-what-is-cognition";

const questions: Question[] = [
  {
    id: "kasitteet-01",
    topic: "kasitteet",
    type: "mc",
    level: 1,
    ideas: ["kognitio"],
    prompt: "Mitä kognitio tarkoittaa?",
    options: [
      "Ajattelua: havaitsemisen, ongelmanratkaisun, kielen ja muistin prosesseja",
      "Tietoista, kielellistä päättelyä, jonka ihminen pystyy kuvailemaan sanoin",
      "Aistinelinten kykyä muuntaa ympäristön ärsykkeet hermoimpulsseiksi",
      "Tunteiden säätelyä ja niiden ilmaisemista sosiaalisissa tilanteissa",
    ],
    correct: 0,
    explanation:
      "Kognitio on yksinkertaisesti ajattelua, ja se kattaa havaitsemisen, tiedon, ongelmanratkaisun, arvioinnin, kielen ja muistin prosessit. Kaikkea kognitiota ei koeta tietoisesti, joten vain tietoiseen päättelyyn rajattu määritelmä on liian kapea.",
    sources: [OPENSTAX_7_1],
  },
  {
    id: "kasitteet-02",
    topic: "kasitteet",
    type: "mc",
    level: 1,
    ideas: ["käsite"],
    prompt: "Mikä käsite (concept) on kognitiivisessa psykologiassa?",
    options: [
      "Luokka, johon kootaan tietoa, mielikuvia, ideoita tai muistoja",
      "Luokan paras ja tyypillisin esimerkki, johon uusia tapauksia verrataan",
      "Rutiininomainen toimintasarja, joka etenee automaattisesti samassa järjestyksessä",
      "Yksittäinen muisto tietystä tapahtumasta tiettynä päivänä",
    ],
    correct: 0,
    explanation:
      "Käsitteet ovat mielen ”arkistokaapin kansioita”: luokkia, joiden avulla nähdään kokemusten osien väliset suhteet ja pidetään tieto järjestyksessä ja saatavilla. Luokan paras esimerkki on prototyyppi ja rutiininomainen toimintasarja on tapahtumaskeema eli skripti.",
    sources: [OPENSTAX_7_1],
  },
  {
    id: "kasitteet-03",
    topic: "kasitteet",
    type: "mc",
    level: 1,
    ideas: ["prototyyppi"],
    prompt:
      "Kun ajattelet koiraa, mieleesi tulee ensimmäisenä kultainennoutaja, koska lapsuutesi lemmikki oli sellainen. Mitä kultainennoutaja tässä edustaa?",
    options: ["Prototyyppiä", "Keinotekoista käsitettä", "Rooliskeemaa", "Tapahtumaskeemaa"],
    correct: 0,
    explanation:
      "Prototyyppi on käsitteen paras esimerkki tai edustaja, ja varhaiset kokemukset muovaavat sitä usein. Rooliskeema koskee oletuksia tietyssä roolissa olevista ihmisistä ja tapahtumaskeema rutiininomaisia toimintasarjoja.",
    sources: [OPENSTAX_7_1],
  },
  {
    id: "kasitteet-04",
    topic: "kasitteet",
    type: "match",
    level: 1,
    ideas: ["luonnolliset ja keinotekoiset käsitteet", "prototyyppi", "skeemat"],
    prompt: "Yhdistä termi ja sitä kuvaava esimerkki.",
    pairs: [
      ["Luonnollinen käsite (natural concept)", "Lumi"],
      ["Keinotekoinen käsite (artificial concept)", "Neliö: neljä yhtä pitkää sivua ja suoraa kulmaa"],
      ["Prototyyppi", "Ensimmäinen lemmikkikoirasi koirien edustajana"],
      ["Rooliskeema (role schema)", "Oletus, että palomies on rohkea"],
      ["Tapahtumaskeema eli skripti (event schema)", "Hississä käännytään kohti ovea"],
    ],
    explanation:
      "Luonnolliset käsitteet syntyvät kokemuksen kautta, keinotekoiset määritellään kiinteillä ominaisuuksilla. Prototyyppi on käsitteen paras esimerkki, rooliskeema oletus roolin edustajasta ja tapahtumaskeema rutiininomainen toimintasarja.",
    sources: [OPENSTAX_7_1],
  },
  {
    id: "kasitteet-05",
    topic: "kasitteet",
    type: "mc",
    level: 2,
    ideas: ["luonnolliset ja keinotekoiset käsitteet"],
    prompt: "Mikä erottaa keinotekoisen käsitteen (artificial concept) luonnollisesta käsitteestä (natural concept)?",
    options: [
      "Keinotekoinen määritellään kiinteillä piirteillä, luonnollinen muodostuu kokemuksesta",
      "Keinotekoinen opitaan omasta kokemuksesta, luonnollinen kirjojen ja elokuvien kautta",
      "Keinotekoinen on henkilökohtainen, luonnollinen yhteisesti sovittu ja määritelty",
      "Keinotekoinen on käsitteen paras esimerkki, luonnollinen sen harvinaisin ja epätyypillisin jäsen",
    ],
    correct: 0,
    explanation:
      "Keinotekoinen käsite määritellään ominaisuuksilla, jotka pätevät aina. Esimerkiksi kolmiolla on aina kolme kulmaa ja kolme sivua, ja pinta-alan kaava on aina sama; nämä ovat keinotekoisia käsitteitä, jotka voivat myös rakentua toistensa varaan. Luonnollinen käsite, kuten lumi, muodostuu kokemuksista, jotka voivat olla suoria tai epäsuoria.",
    sources: [OPENSTAX_7_1],
  },
  {
    id: "kasitteet-06",
    topic: "kasitteet",
    type: "tf",
    level: 2,
    ideas: ["luonnolliset ja keinotekoiset käsitteet"],
    prompt:
      "Lumi on luonnollinen käsite myös ihmiselle, joka ei ole koskaan nähnyt lunta vaan tuntee sen vain kuvista ja elokuvista.",
    answer: true,
    explanation:
      "Luonnollinen käsite voi syntyä sekä suorasta että epäsuorasta kokemuksesta. Karibialla asuva, joka tuntee lumen vain kuvista ja elokuvista, muodostaa siitä silti luonnollisen käsitteen.",
    sources: [OPENSTAX_7_1],
  },
  {
    id: "kasitteet-07",
    topic: "kasitteet",
    type: "mc",
    level: 2,
    ideas: ["skeemat"],
    prompt: "Mikä skeema on, ja mitä se tekee tiedonkäsittelylle?",
    options: [
      "Toisiinsa liittyvien käsitteiden kokonaisuus, joka tuottaa nopeita oletuksia",
      "Yksittäinen käsite, joka on määritelty niin tarkasti, ettei se voi johtaa virheisiin",
      "Kielen sääntöjärjestelmä, jonka mukaan sanat järjestetään merkityksellisiksi lauseiksi",
      "Käsitteen paras ja tyypillisin esimerkki, johon uusia tapauksia verrataan luokiteltaessa",
    ],
    correct: 0,
    explanation:
      "Skeema on toisiinsa liittyvien käsitteiden ryhmä (Bartlett, 1932). Se tehostaa käsittelyä, koska aivot tekevät heti oletuksia havaitusta henkilöstä tai esineestä ja täyttävät tiedon aukkoja, mutta samoista oletuksista voi seurata virheitä.",
    sources: [OPENSTAX_7_1],
  },
  {
    id: "kasitteet-08",
    topic: "kasitteet",
    type: "tf",
    level: 2,
    ideas: ["skeemat"],
    prompt: "Skeemat voivat johtaa virheellisiin oletuksiin vain silloin, kun skeema itsessään on epätarkka.",
    answer: false,
    explanation:
      "Skeemoista voi seurata ongelmia riippumatta siitä, ovatko ne yleisesti ottaen tarkkoja. Palomiesskeema olettaa palomiehen rohkeaksi, mutta juuri tämä palomies voi tehdä työtä vain laskujen maksamiseksi.",
    sources: [OPENSTAX_7_1],
  },
  {
    id: "kasitteet-09",
    topic: "kasitteet",
    type: "open",
    level: 2,
    ideas: ["käsite", "prototyyppi", "skeemat"],
    prompt: "Selitä omin sanoin käsitteen, prototyypin ja skeeman ero.",
    modelAnswer:
      "Käsite on tiedon luokka, esimerkiksi ”koira”, jonka avulla kokemuksia ja tietoa jäsennetään. Prototyyppi on käsitteen paras tai tyypillisin edustaja, esimerkiksi oma ensimmäinen lemmikkikoira. Skeema on laajempi rakenne: toisiinsa liittyvien käsitteiden kokonaisuus, joka aktivoituessaan tuottaa oletuksia ja täydentää puuttuvaa tietoa.",
    keyPoints: [
      "Käsite on tiedon luokka tai ryhmittely, joka jäsentää tietoa",
      "Prototyyppi on käsitteen paras tai tyypillisin esimerkki",
      "Skeema on usean toisiinsa liittyvän käsitteen kokonaisuus",
      "Skeema tuottaa oletuksia ja täydentää puuttuvaa tietoa",
    ],
    explanation:
      "Käsitteet ovat rakennuspalikoita, prototyyppi on yhden käsitteen paras edustaja ja skeema kokoaa useita käsitteitä yhteen.",
    sources: [OPENSTAX_7_1],
  },
  {
    id: "kasitteet-10",
    topic: "kasitteet",
    type: "mc",
    level: 3,
    ideas: ["skeemat"],
    prompt:
      "Moni tarttuu ajaessaan puhelimeensa heti, kun se piippaa, vaikka tietää sen vaaralliseksi. Miten skeemojen näkökulmasta selitetään, miksi tavan katkaiseminen on niin vaikeaa?",
    options: [
      "Tarkistamisesta on tullut automaattinen tapahtumaskeema, jota on vaikea muuttaa",
      "Kuljettaja ei ole muodostanut puhelimesta keinotekoista käsitettä eikä tunnista laitetta",
      "Kuljettajan prototyyppi autosta sisältää puhelimen, joten hän pitää käyttöä turvallisena",
      "Rooliskeema saa kuljettajan olettamaan, että muut tienkäyttäjät väistävät häntä",
    ],
    correct: 0,
    explanation:
      "Tapahtumaskeemat ovat automaattisia, minkä vuoksi niitä on vaikea muuttaa. Tutkimusten mukaan juuri tapa tarkistaa puhelin monissa eri tilanteissa tekee siitä pidättäytymisen ajaessa erityisen vaikeaa.",
    sources: [OPENSTAX_7_1],
  },
  {
    id: "kasitteet-11",
    topic: "kasitteet",
    type: "open",
    level: 3,
    ideas: ["skeemat"],
    prompt:
      "Kuvaa rooliskeema (role schema) ja tapahtumaskeema eli skripti (event schema, cognitive script) esimerkein. Miten kumpikin voi johtaa harhaan?",
    modelAnswer:
      "Rooliskeema sisältää oletuksia siitä, miten tietyssä roolissa oleva ihminen käyttäytyy: palomieheksi esittäytyvää pidetään heti rohkeana ja epäitsekkäänä, vaikka emme tunne häntä, ja oletus voi olla väärä. Tapahtumaskeema on rutiininomainen toimintasarja, kuten se, että hissiin astutaan ja käännytään kohti ovea. Koska skriptit ovat automaattisia, niitä on vaikea muuttaa silloinkin, kun ne ovat haitallisia (puhelimeen tarttuminen ajaessa), ja ne vaihtelevat kulttuureittain, esimerkiksi tervehtimisessä.",
    keyPoints: [
      "Rooliskeema: oletukset tietyssä roolissa olevan ihmisen käytöksestä (esim. palomies on rohkea)",
      "Rooliskeema voi johtaa vääriin arvioihin yksilöstä, jota ei tunneta",
      "Tapahtumaskeema: rutiininomainen, automaattinen toimintasarja (esim. hississä käännytään ovea kohti)",
      "Automaattisuuden vuoksi tapahtumaskeemaa on vaikea muuttaa silloinkin, kun se on haitallinen (esim. puhelin ajaessa)",
    ],
    explanation:
      "Skeemat tehostavat tiedonkäsittelyä, mutta samat nopeat oletukset ja automaattiset rutiinit voivat johtaa virheisiin. Tapahtumaskeemat myös vaihtelevat kulttuureittain: tervehdys voi olla kädenpuristus, kielen näyttäminen tai nyrkkien yhteen lyöminen.",
    sources: [OPENSTAX_7_1],
  },
  {
    id: "kasitteet-12",
    topic: "kasitteet",
    type: "open",
    level: 2,
    ideas: ["kognitio"],
    prompt:
      "Opiskelutoverisi väittää, että kognitio tarkoittaa vain tietoista, sanoin kuvailtavaa päättelyä. Miten oikaisisit häntä?",
    modelAnswer:
      "Kognitio on yksinkertaisesti ajattelua, ja se on paljon laajempi kuin tietoinen päättely: se kattaa havaitsemisen, tiedon, ongelmanratkaisun, arvioinnin, kielen ja muistin prosessit. Lisäksi kaikkea kognitiota ei koeta tietoisesti, joten tietoiseen päättelyyn rajattu määritelmä on liian kapea.",
    keyPoints: [
      "Kognitio on ajattelua laajasti",
      "Se kattaa esimerkiksi havaitsemisen, ongelmanratkaisun, kielen ja muistin prosessit",
      "Kaikki kognitio ei ole tietoista",
    ],
    explanation:
      "Kognitio kattaa havaitsemisen, ongelmanratkaisun, kielen ja muistin prosessit, ja suuri osa niistä etenee ilman, että koemme niitä tietoisesti.",
    sources: [OPENSTAX_7_1],
  },
];

export default questions;
