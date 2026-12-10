import type { Question } from "./types.js";

const NOTES = "Luentomuistiinpanot";
const CURCIO_PHOTO =
  "Curcio, C. A., Sloan, K. R., Kalina, R. E. & Hendrickson, A. E. (1990). Human photoreceptor topography. Journal of Comparative Neurology, 292(4), 497–523.";
const CURCIO_GANGLION =
  "Curcio, C. A. & Allen, K. A. (1990). Topography of ganglion cells in human retina. Journal of Comparative Neurology, 300(1), 5–25.";
const LIVINGSTONE =
  "Livingstone, M. & Hubel, D. (1988). Segregation of form, color, movement, and depth: anatomy, physiology, and perception. Science, 240(4853), 740–749.";

const questions: Question[] = [
  {
    id: "nako-radat-01",
    topic: "nako-radat",
    type: "order",
    level: 1,
    ideas: ["näkörata"],
    prompt: "Järjestä tietoisen näkemisen päärata valon vastaanotosta primääriseen näköaivokuoreen.",
    items: [
      "Tapit ja sauvat (reseptorisolut)",
      "Bipolaarisolut",
      "Gangliosolut",
      "Näköhermo",
      "Näköhermoristeys (optinen kiasma)",
      "Talamuksen LGN (ulompi polvitumake)",
      "V1 (primääri näköaivokuori, takaraivolohko)",
    ],
    explanation:
      "Reseptorit välittävät tiedon bipolaarisolujen kautta gangliosoluille, joiden aksonit muodostavat näköhermon. Kiasman jälkeen rata jatkuu talamuksen LGN:ään ja sieltä V1:een (muistisääntö R–LGN–V1).",
    sources: [NOTES],
  },
  {
    id: "nako-radat-02",
    topic: "nako-radat",
    type: "mc",
    level: 1,
    ideas: ["verkkokalvon rakenne"],
    prompt: "Mikä on sauvasolujen tärkein tehtävä tappisoluihin verrattuna?",
    options: [
      "Näkeminen hämärässä ja pimeässä",
      "Värien näkeminen",
      "Tarkkojen yksityiskohtien erottaminen",
      "Näköhermon muodostaminen",
    ],
    correct: 0,
    explanation:
      "Sauvat ovat herkkiä ja vastaavat hämärä- ja pimeänäöstä, kun taas tapit vastaavat yksityiskohtien ja värien näkemisestä. Näköhermon muodostavat gangliosolujen aksonit, eivät reseptorit.",
    sources: [NOTES],
  },
  {
    id: "nako-radat-03",
    topic: "nako-radat",
    type: "mc",
    level: 1,
    ideas: ["verkkokalvon rakenne"],
    prompt:
      "Valo osuu ON-keskus/OFF-ympärys-tyyppisen gangliosolun reseptiivisen kentän reunaosaan, mutta ei sen keskelle. Mitä solulle tapahtuu?",
    options: [
      "Solun toiminta estyy (inhibitio)",
      "Solun aktiopotentiaalien taajuus kasvaa voimakkaasti",
      "Solu muuttuu OFF-keskustyyppiseksi",
      "Solu ei reagoi, koska reunaosa ei kuulu reseptiiviseen kenttään",
    ],
    correct: 0,
    explanation:
      "Gangliosolujen reseptiiviset kentät ovat pyöreitä: ON-keskussolussa valo keskellä kiihdyttää solua ja valo reunalla estää sitä. OFF-keskussolussa vaikutus on päinvastainen.",
    sources: [NOTES],
  },
  {
    id: "nako-radat-04",
    topic: "nako-radat",
    type: "tf",
    level: 1,
    ideas: ["näkörata"],
    prompt: "Verkkokalvon nenänpuoleisista osista lähtevät säikeet risteävät optisessa kiasmassa vastakkaiselle puolelle.",
    answer: true,
    explanation:
      "Nenänpuoleinen osa projisoituu kontralateraalisesti ja risteäminen tapahtuu kiasmassa, kun taas ohimonpuoleinen osa jatkaa samalle puolelle (ipsilateraalisesti). Näin kumpikin aivopuolisko saa tiedon vastakkaisesta näkökentästä.",
    sources: [NOTES],
  },
  {
    id: "nako-radat-05",
    topic: "nako-radat",
    type: "mc",
    level: 2,
    ideas: ["konvergenssi", "verkkokalvon rakenne"],
    prompt: "Miksi fovean ulkopuolella näöntarkkuus on heikompi, vaikka siellä on paljon reseptoreita?",
    options: [
      "Periferiassa useiden reseptorien tieto kootaan samaan gangliosoluun",
      "Periferian reseptorien tieto ohjautuu pikkuaivoihin eikä näköaivokuorelle",
      "Fovean ulkopuolella ei ole gangliosoluja, joten tieto kulkee suoraan näköhermoon",
      "Valoa ei pääse periferiassa verkkokalvolle, koska värikalvo varjostaa sen",
    ],
    correct: 0,
    explanation:
      "Foveassa on paljon tappeja ja vähän konvergenssia: yksi gangliosolu saa syötettä hyvin harvoilta reseptoreilta, joten reseptiivinen kenttä on pieni ja näkö tarkka. Periferiassa monen reseptorin tieto yhdistyy yhteen gangliosoluun, jolloin reseptiiviset kentät ovat suurempia; tämä heikentää tarkkuutta mutta parantaa herkkyyttä hämärässä.",
    sources: [NOTES, CURCIO_GANGLION],
  },
  {
    id: "nako-radat-06",
    topic: "nako-radat",
    type: "mc",
    level: 2,
    ideas: ["M- ja P-reitit"],
    prompt: "Mikä kuvaus sopii M-gangliosoluihin (magnosellulaariset)?",
    options: [
      "Suuri reseptiivinen kenttä ja nopea vaste; koodaa liikettä ja karkeaa rakennetta",
      "Pieni reseptiivinen kenttä, hitaampi ja tarkka; koodaa yksityiskohtia ja värejä",
      "Toimii reseptorina, joka muuntaa valon sähköiseksi signaaliksi",
      "Integroi tietoa lateraalisesti verkkokalvon sisällä lähettämättä sitä aivoihin",
    ],
    correct: 0,
    explanation:
      "M-solut ovat nopeita, suurikenttäisiä ja herkkiä muutoksille ja kontrasteille, ja ne liittyvät myöhemmin dorsaaliseen ”missä/miten”-reittiin (muistisääntö M = motion). Toinen vaihtoehto kuvaa P-soluja, ja lateraalinen integrointi on amakriini- ja horisontaalisolujen tehtävä.",
    sources: [NOTES, LIVINGSTONE],
  },
  {
    id: "nako-radat-07",
    topic: "nako-radat",
    type: "tf",
    level: 2,
    ideas: ["verkkokalvon rakenne"],
    prompt: "Fovean keskeltä puuttuvat sauvasolut kokonaan.",
    answer: true,
    explanation:
      "Fovean keskellä on sauvaton alue, jossa tappien tiheys on suurimmillaan; tappien tiheys laskee jyrkästi foveasta poispäin. Sauvoja on verkkokalvolla kaikkiaan noin 92 miljoonaa ja tappeja noin 4,6 miljoonaa, mutta ne sijaitsevat fovean ulkopuolella.",
    sources: [CURCIO_PHOTO],
  },
  {
    id: "nako-radat-08",
    topic: "nako-radat",
    type: "open",
    level: 2,
    ideas: ["M- ja P-reitit"],
    prompt:
      "Mikä ero on P- ja M-gangliosoluilla? Kerro reseptiivisen kentän koko, mitä ne koodaavat ja mihin näköjärjestelmän reittiin ne myöhemmin liittyvät.",
    modelAnswer:
      "P-soluilla (parvosellulaarisilla) on pieni reseptiivinen kenttä; ne ovat hitaampia mutta tarkkoja ja koodaavat yksityiskohtia ja värejä, ja ne liittyvät myöhemmin ventraaliseen ”mitä/mikä”-reittiin. M-soluilla (magnosellulaarisilla) on suuri reseptiivinen kenttä; ne ovat nopeita ja herkkiä muutoksille ja koodaavat liikettä, karkeaa rakennetta ja kontrasteja, ja ne liittyvät dorsaaliseen ”missä/miten”-reittiin. Radat pysyvät erillään LGN:ssä ja jatkuvat V1:een.",
    keyPoints: [
      "P-solut: pieni reseptiivinen kenttä, tarkka; yksityiskohdat ja värit",
      "M-solut: suuri reseptiivinen kenttä, nopea; liike ja kontrastit",
      "P liittyy ventraaliseen (mitä/mikä) ja M dorsaaliseen (missä/miten) reittiin",
    ],
    explanation:
      "Muistisääntö: P = pikselit ja pigmentit, M = motion. P- ja M-radat säilyvät erillisinä LGN:ssä, mikä on esimerkki näköjärjestelmän rinnakkaisesta käsittelystä.",
    sources: [NOTES, LIVINGSTONE],
  },
  {
    id: "nako-radat-09",
    topic: "nako-radat",
    type: "mc",
    level: 3,
    ideas: ["näkörata"],
    prompt: "Katsot suoraan eteenpäin, ja vasemmalla näkökentässäsi liikkuu lintu. Mihin linnun näkötieto päätyy?",
    options: [
      "Oikean aivopuoliskon V1:een molemmista silmistä",
      "Vasemman aivopuoliskon V1:een molemmista silmistä",
      "Oikeaan aivopuoliskoon vain vasemmasta silmästä",
      "Molempiin aivopuoliskoihin yhtä paljon kummastakin silmästä",
    ],
    correct: 0,
    explanation:
      "Aivopuoliskot jakavat työn näkökentän eivätkä silmien mukaan: kummankin silmän verkkokalvon oikeanpuoleinen osa näkee vasemman näkökentän ja projisoituu oikeaan aivopuoliskoon. Vasemmasta silmästä tieto kulkee kiasmassa risteäen, oikeasta silmästä samalla puolella pysyen.",
    sources: [NOTES],
  },
  {
    id: "nako-radat-10",
    topic: "nako-radat",
    type: "mc",
    level: 3,
    ideas: ["näkörata"],
    prompt: "Potilaalla on laaja vaurio oikean aivopuoliskon V1-alueella. Mikä näkömuutos on todennäköisin?",
    options: [
      "Vasemman näkökentän puoliskon sokeus (hemianopia)",
      "Oikean silmän sokeus, vasen silmä näkee normaalisti",
      "Täydellinen kortikaalinen sokeus koko näkökentässä",
      "Värinäön menetys, mutta muuten normaali näkö",
    ],
    correct: 0,
    explanation:
      "Oikea V1 käsittelee vasemman näkökentän molemmista silmistä, joten yksipuolinen vaurio aiheuttaa vastakkaisen näkökentän puoliskon sokeuden kummassakin silmässä. Kortikaalinen sokeus koko näkökentässä edellyttää molemminpuolista V1-vauriota.",
    sources: [NOTES],
  },
  {
    id: "nako-radat-11",
    topic: "nako-radat",
    type: "open",
    level: 3,
    ideas: ["näkörata", "kortikaalinen sokeus"],
    prompt: "Miksi yksipuolinen V1-vaurio ei tee ihmisestä täysin sokeaa, mutta molemminpuolinen V1-vaurio tekee?",
    modelAnswer:
      "Kumpikin V1 käsittelee vastakkaista näkökentän puoliskoa molemmista silmistä, koska nenänpuoleiset säikeet risteävät kiasmassa. Yksipuolinen vaurio vie siis vain vastakkaisen näkökentän puoliskon (hemianopia), ja toinen puolisko näkyy edelleen. V1 on portti tietoiseen näköhavaintoon: jos molemmat V1-alueet tuhoutuvat, ylemmät näköalueet eivät saa perussignaalia, ja seurauksena on kortikaalinen sokeus koko näkökentässä.",
    keyPoints: [
      "Kumpikin V1 vastaa vastakkaisesta näkökentän puoliskosta (molemmista silmistä)",
      "Yksipuolinen vaurio → vastakkaisen näkökentän puoliskon sokeus (hemianopia), toinen puolisko säilyy",
      "Molemminpuolinen vaurio → kortikaalinen sokeus, koska V1 on portti tietoiseen näkemiseen eivätkä ylemmät alueet saa signaalia",
    ],
    explanation:
      "Avainasia on, että aivopuoliskot jakavat näkökentän eivätkä silmiä, ja että tietoinen näkeminen kulkee V1:n kautta.",
    sources: [NOTES],
  },
  {
    id: "nako-radat-12",
    topic: "nako-radat",
    type: "open",
    level: 3,
    ideas: ["näkörata"],
    prompt:
      "Vertaa geniculostriataalista ja tektopulvinaarista rataa: mitä kautta kumpikin kulkee ja mihin tehtäviin ne liittyvät?",
    modelAnswer:
      "Geniculostriataalinen rata kulkee verkkokalvolta talamuksen LGN:n kautta V1:een ja edelleen V2:een, V3:een jne.; se vastaa tietoisesta näkemisestä ja tunnistamisesta. Tektopulvinaarinen rata kulkee verkkokalvolta keskiaivojen ylempään nelikukkulaan (superiorinen colliculus) ja talamuksen pulvinariin ja sieltä päälaki- ja ohimolohkon näköalueille; se liittyy näköärsykkeiden paikantamiseen, silmänliikkeiden säätelyyn ja kasvojen havaitsemiseen jo vastasyntyneillä.",
    keyPoints: [
      "Geniculostriataalinen: verkkokalvo → LGN → V1 (→ V2, V3...)",
      "Geniculostriataalinen: tietoinen näkeminen ja tunnistaminen",
      "Tektopulvinaarinen: verkkokalvo → superiorinen colliculus → pulvinar → parietaali-/temporaaliset näköalueet",
      "Tektopulvinaarinen: ärsykkeiden paikantaminen ja silmänliikkeiden säätely",
    ],
    explanation:
      "Näköinformaatio jaetaan jo aivokuoren alapuolella kahteen pääväylään, mikä on esimerkki aivojen rinnakkaisesta tiedonkäsittelystä.",
    sources: [NOTES],
  },
  {
    id: "nako-radat-13",
    topic: "nako-radat",
    type: "match",
    level: 1,
    ideas: ["verkkokalvon rakenne"],
    prompt: "Yhdistä verkkokalvon solutyyppi ja sen tehtävä.",
    pairs: [
      ["Sauvasolut", "Näkeminen hämärässä ja pimeässä"],
      ["Tappisolut", "Yksityiskohtien ja värien näkeminen"],
      ["Bipolaarisolut", "Välittävät reseptorien tiedon gangliosoluille"],
      ["Amakriini- ja horisontaalisolut", "Integroivat tietoa lateraalisesti verkkokalvon sisällä"],
      ["Gangliosolut", "Niiden aksonit muodostavat näköhermon"],
    ],
    explanation:
      "Reseptorien fotopigmentti absorboi fotoneja, mikä muuttaa reseptorisolun kalvopotentiaalia. Bipolaarisolut ottavat tiedon vastaan reseptoreilta ja lähettävät sen gangliosoluille, amakriini- ja horisontaalisolut yhdistelevät tietoa sivusuunnassa, ja gangliosolujen aksonit vievät sen näköhermona aivoihin.",
    sources: [NOTES],
  },
  {
    id: "nako-radat-14",
    topic: "nako-radat",
    type: "mc",
    level: 2,
    ideas: ["kortikaalinen sokeus"],
    prompt:
      "Potilaan molemmat V1-alueet ovat tuhoutuneet, mutta hänen silmänsä, näköhermonsa ja LGN:nsä ovat terveet. Mikä on todennäköisin seuraus?",
    options: [
      "Ei tietoista näköä missään näkökentässä, koska V1 on portti tietoiseen näköön",
      "Vain vasemman näkökentän sokeus, koska oikea V1 käsittelee vasenta näkökenttää",
      "Tietoinen näkö säilyy, koska LGN välittää verkkokalvon tiedon suoraan ylemmille näköalueille",
      "Sokeus vain toisessa silmässä, koska kumpikin V1 vastaa yhdestä silmästä",
    ],
    correct: 0,
    explanation:
      "Molemminpuolinen V1-vaurio aiheuttaa kortikaalisen sokeuden: V1 on portti tietoiseen näköhavaintoon, ja kun molemmat puolet tuhoutuvat, ylemmät näköalueet eivät saa perussignaalia, vaikka silmät toimivat. Yksipuolinen vaurio veisi vain vastakkaisen näkökentän puoliskon (hemianopia), koska aivopuoliskot jakavat näkökentän eivätkä silmiä.",
    sources: [NOTES],
  },
];

export default questions;
