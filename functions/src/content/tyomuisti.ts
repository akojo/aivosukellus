import type { Question } from "./types.js";

const NOTES = "Luentomuistiinpanot";
const OPENSTAX_8_1 =
  "Spielman, R. M., Jenkins, W. J. & Lovett, M. D. (2020). Psychology 2e, luku 8.1: How Memory Functions. OpenStax. https://openstax.org/books/psychology-2e/pages/8-1-how-memory-functions";
const OPENSTAX_8_4 =
  "Spielman, R. M., Jenkins, W. J. & Lovett, M. D. (2020). Psychology 2e, luku 8.4: Ways to Enhance Memory. OpenStax. https://openstax.org/books/psychology-2e/pages/8-4-ways-to-enhance-memory";
const BADDELEY_1992 = "Baddeley, A. (1992). Working memory. Science, 255(5044), 556–559.";
const BADDELEY_1998 =
  "Baddeley, A., Gathercole, S. & Papagno, C. (1998). The phonological loop as a language learning device. Psychological Review, 105(1), 158–173.";
const BADDELEY_2000 =
  "Baddeley, A. (2000). The episodic buffer: a new component of working memory? Trends in Cognitive Sciences, 4(11), 417–423.";
const COWAN_2001 =
  "Cowan, N. (2001). The magical number 4 in short-term memory: a reconsideration of mental storage capacity. Behavioral and Brain Sciences, 24(1), 87–114.";
const COWAN_2010 =
  "Cowan, N. (2010). The magical mystery four: How is working memory capacity limited, and why? Current Directions in Psychological Science, 19(1), 51–57.";
const MELBY_LERVAG_HULME =
  "Melby-Lervåg, M. & Hulme, C. (2013). Is working memory training effective? A meta-analytic review. Developmental Psychology, 49(2), 270–291.";
const ERIKSSON =
  "Eriksson, J., Vogel, E. K., Lansner, A., Bergström, F. & Nyberg, L. (2015). Neurocognitive architecture of working memory. Neuron, 88(1), 33–46.";

const questions: Question[] = [
  {
    id: "tyomuisti-01",
    topic: "tyomuisti",
    type: "match",
    level: 1,
    ideas: ["Baddeleyn työmuistimalli"],
    prompt: "Yhdistä Baddeleyn työmuistimallin osa ja sen tehtävä.",
    pairs: [
      ["Fonologinen silmukka (phonological loop)", "Säilyttää ja kertaa puhemuotoista tietoa"],
      ["Visuospatiaalinen lehtiö (visuospatial sketchpad)", "Käsittelee visuaalisia mielikuvia"],
      ["Keskusyksikkö (central executive)", "Suuntaa huomiota ja estää häiriöitä (inhibitio)"],
      ["Episodinen puskuri (episodic buffer)", "Yhdistelee tietoa yhtenäiseksi kokonaisuudeksi"],
    ],
    explanation:
      "Fonologinen silmukka ja visuospatiaalinen lehtiö ovat keskusyksikön alaisia apujärjestelmiä. Keskusyksikkö suuntaa huomiota ja hoitaa inhibition. Episodinen puskuri, joka lisättiin malliin vuonna 2000, sitoo tietoa apujärjestelmistä ja pitkäkestoisesta muistista yhtenäiseksi episodiseksi esitykseksi.",
    sources: [NOTES, BADDELEY_1992, BADDELEY_2000],
  },
  {
    id: "tyomuisti-02",
    topic: "tyomuisti",
    type: "mc",
    level: 1,
    ideas: ["työmuistikapasiteetti, suoriutuminen ja harjoittelu"],
    prompt: "Mitä työmuistin kapasiteetin on todettu ennustavan?",
    options: [
      "Älykkyyttä, luetun ymmärtämistä ja ongelmanratkaisua",
      "Lähinnä aistivaikutelman säilymisaikaa sensorisessa muistissa",
      "Pitkäkestoisen muistin kokonaiskapasiteettia suoraan verrannollisesti",
      "Lähinnä motoristen taitojen oppimisen nopeutta",
    ],
    correct: 0,
    explanation:
      "Työmuistin kapasiteetti on yhteydessä moniin vaativiin kognitiivisiin suorituksiin: älykkyyteen, luetun ymmärtämiseen, ongelmanratkaisuun ja oppimiseen. Työmuistia tarvitaan, koska vaativat tehtävät edellyttävät tiedon pitämistä mielessä samalla, kun sitä käsitellään.",
    sources: [NOTES, COWAN_2010],
  },
  {
    id: "tyomuisti-03",
    topic: "tyomuisti",
    type: "tf",
    level: 1,
    ideas: ["työmuistin heikentyminen häiriöissä"],
    prompt:
      "Työmuistin toiminta voi heikentyä aivovaurioiden lisäksi myös kehityksellisissä häiriöissä (esim. ADHD), neurodegeneratiivisissa sairauksissa (esim. Parkinsonin tauti) ja psyykkisissä häiriöissä (esim. masennus).",
    answer: true,
    explanation:
      "Työmuisti on herkkä monenlaisille häiriöille: aivovauriot, kehitykselliset häiriöt (ADHD, oppimisvaikeudet, autismi), neurodegeneratiiviset sairaudet (Parkinsonin tauti, Alzheimerin tauti, MS-tauti) ja psyykkiset häiriöt (skitsofrenia, masennus, ahdistus) voivat kaikki heikentää sitä.",
    sources: [NOTES],
  },
  {
    id: "tyomuisti-04",
    topic: "tyomuisti",
    type: "mc",
    level: 1,
    ideas: ["lyhytkestoisen muistin kapasiteetti"],
    prompt:
      "Miller (1956) arvioi, että lyhytkestoiseen muistiin mahtuu noin seitsemän yksikköä. Mikä on Cowanin (2001) mukaan todellisempi arvio kapasiteetin rajasta?",
    options: [
      "Noin neljä yksikköä (chunks), tyypillisesti 3–5",
      "Noin 12 yksikköä, jos ärsykkeet ovat tuttuja",
      "Noin 20 yksikköä, kun tietoa saa kerrata ääneti",
      "Seitsemän plus tai miinus kaksi, kuten Miller esitti",
    ],
    correct: 0,
    explanation:
      "Cowanin mukaan Millerin seitsemän oli lähinnä karkea arvio, ja varsinainen kapasiteetin raja on keskimäärin noin neljä yksikköä (3–5). Raja näkyy puhtaimmin, kun kertaamista ja pitkäkestoista muistia ei voi käyttää ärsykkeiden yhdistämiseen isommiksi yksiköiksi.",
    sources: [OPENSTAX_8_1, COWAN_2001, COWAN_2010],
  },
  {
    id: "tyomuisti-05",
    topic: "tyomuisti",
    type: "mc",
    level: 2,
    ideas: ["Baddeleyn työmuistimalli"],
    prompt: "Mikä on artikulatorisen kontrollin (articulatory control) tehtävä fonologisessa silmukassa?",
    options: [
      "Se kertaa puhemuotoista tietoa, jottei se häviä",
      "Se pitää yllä tilallista tietoa esineiden sijainneista",
      "Se valitsee, mihin työmuistin osaan huomio suunnataan",
      "Se siirtää tiedon pitkäkestoiseen muistiin ilman kertausta",
    ],
    correct: 0,
    explanation:
      "Fonologinen silmukka sekä säilyttää että kertaa puhemuotoista tietoa, ja kertaamisesta huolehtii artikulatorinen kontrolli: kertaus pitää tiedon silmukassa, jottei se häviä. Tilallinen tieto kuuluu visuospatiaaliselle lehtiölle ja huomion suuntaaminen keskusyksikölle.",
    sources: [NOTES, BADDELEY_1992],
  },
  {
    id: "tyomuisti-06",
    topic: "tyomuisti",
    type: "mc",
    level: 2,
    ideas: ["lyhytkestoisen muistin kapasiteetti"],
    prompt:
      "Puhelinnumero 0405550467 on helpompi pitää mielessä muodossa 040 555 0467. Mikä selittää tämän?",
    options: [
      "Ryhmittely (chunking): raja koskee yksiköitä eikä yksittäisiä numeroita",
      "Ryhmittely pidentää tiedon säilymisaikaa työmuistissa useisiin tunteihin",
      "Ryhmitellyt numerot tallentuvat suoraan pitkäkestoiseen muistiin ohi työmuistin",
      "Välilyönnit kasvattavat työmuistin kapasiteetin noin kaksinkertaiseksi",
    ],
    correct: 0,
    explanation:
      "Lyhytkestoisen muistin kapasiteettiraja ilmaistaan yksikköinä (chunks), ja ryhmittelyssä kymmenen numeroa yhdistyy kolmeksi isommaksi yksiköksi. Kun kertaamista ja pitkäkestoisen muistin tietoa käytetään yhdistämään ärsykkeitä isommiksi yksiköiksi, samaan rajaan mahtuu enemmän yksittäisiä ärsykkeitä.",
    sources: [OPENSTAX_8_4, COWAN_2001],
  },
  {
    id: "tyomuisti-07",
    topic: "tyomuisti",
    type: "tf",
    level: 2,
    ideas: ["työmuistikapasiteetti, suoriutuminen ja harjoittelu"],
    prompt: "Työmuistin harjoittelun on osoitettu nostavan älykkyyttä.",
    answer: false,
    explanation:
      "Sitä ei ole todettu. Melby-Lervågin ja Hulmen (2013) meta-analyysissä harjoittelu paransi lyhytaikaisesti harjoiteltuja työmuistitehtäviä, mutta ei ollut vakuuttavaa näyttöä siitä, että vaikutus yleistyisi muihin taitoihin, kuten sanalliseen ja ei-sanalliseen päättelykykyyn.",
    sources: [NOTES, MELBY_LERVAG_HULME],
  },
  {
    id: "tyomuisti-08",
    topic: "tyomuisti",
    type: "open",
    level: 2,
    ideas: ["Baddeleyn työmuistimalli"],
    prompt: "Mikä on episodinen puskuri (episodic buffer), ja miksi Baddeley (2000) lisäsi sen työmuistimalliin?",
    modelAnswer:
      "Episodinen puskuri on Baddeleyn vuonna 2000 lisäämä työmuistin neljäs osa. Se on rajallisen kapasiteetin tilapäinen varasto, joka säilyttää tietoa monimuotoisessa (multimodaalisessa) koodissa ja yhdistelee tietoa apujärjestelmistä ja pitkäkestoisesta muistista yhtenäiseksi episodiseksi esitykseksi. Se lisättiin, koska alkuperäinen kolmiosainen malli ei selittänyt kaikkia ilmiöitä, ja se siirsi mallin painopisteen erillisistä osista tiedon yhdistämiseen.",
    keyPoints: [
      "Neljäs osa, joka lisättiin Baddeleyn ja Hitchin alkuperäiseen kolmiosaiseen malliin",
      "Rajallisen kapasiteetin tilapäinen varasto, joka käyttää monimuotoista koodia",
      "Yhdistelee tietoa apujärjestelmistä ja pitkäkestoisesta muistista yhtenäiseksi episodiseksi esitykseksi",
      "Lisättiin, koska alkuperäinen malli ei selittänyt kaikkia ilmiöitä",
    ],
    explanation:
      "Baddeleyn (2000) mukaan uudistettu malli eroaa vanhasta ennen kaikkea siinä, että se korostaa tiedon yhdistämistä eikä alajärjestelmien erillisyyttä. Puskurin sisältöön päästään ensisijaisesti tietoisuuden kautta.",
    sources: [NOTES, BADDELEY_2000],
  },
  {
    id: "tyomuisti-09",
    topic: "tyomuisti",
    type: "open",
    level: 2,
    ideas: ["Baddeleyn työmuistimalli"],
    prompt: "Miten työmuistin käsite eroaa ajatuksesta, että lyhytkestoinen muisti on yksi yhtenäinen varasto?",
    modelAnswer:
      "Työmuistin käsite kehittyi yhtenäisen lyhytkestoisen muistin ajatuksesta. Työmuisti ei ole pelkkä varasto: se sekä säilyttää että käsittelee tietoa tilapäisesti, ja sitä tarvitaan vaativissa tehtävissä, kuten kielen ymmärtämisessä, oppimisessa ja päättelyssä. Lisäksi se jakautuu osiin: huomiota ohjaavaan keskusyksikköön ja sen alaisiin apujärjestelmiin, fonologiseen silmukkaan ja visuospatiaaliseen lehtiöön.",
    keyPoints: [
      "Työmuisti sekä säilyttää että käsittelee tietoa samanaikaisesti",
      "Sitä tarvitaan vaativissa tehtävissä, kuten kielen ymmärtämisessä, oppimisessa ja päättelyssä",
      "Se jakautuu osiin: keskusyksikkö ja sen alaiset apujärjestelmät (fonologinen silmukka, visuospatiaalinen lehtiö)",
    ],
    explanation:
      "Baddeleyn (1992) mukaan työmuistin määritelmä on kehittynyt yhtenäisen lyhytkestoisen muistin käsitteestä. Ero on sekä toiminnallinen (säilytys ja käsittely) että rakenteellinen (useita osia).",
    sources: [BADDELEY_1992],
  },
  {
    id: "tyomuisti-10",
    topic: "tyomuisti",
    type: "mc",
    level: 3,
    ideas: ["Baddeleyn työmuistimalli"],
    prompt:
      "Lasket päässäsi monivaiheista laskua, kun vieressä joku puhuu puhelimessa. Mikä työmuistin osa vastaa siitä, että huomio pysyy laskussa eikä puhe vie sitä?",
    options: [
      "Keskusyksikkö, joka suuntaa huomiota ja estää häiriöitä",
      "Fonologinen silmukka, joka suodattaa ympäristön puheen pois",
      "Visuospatiaalinen lehtiö, joka pitää välitulokset mielikuvina",
      "Episodinen puskuri, joka tallentaa laskun pitkäkestoiseen muistiin",
    ],
    correct: 0,
    explanation:
      "Keskusyksikkö on tarkkaavaisuutta ohjaava järjestelmä: se suuntaa huomiota ja estää (inhiboi) häiritsevää tietoa. Fonologinen silmukka säilyttää ja kertaa puhemuotoista tietoa, mutta ei päätä huomion suuntaamisesta.",
    sources: [NOTES, BADDELEY_1992],
  },
  {
    id: "tyomuisti-11",
    topic: "tyomuisti",
    type: "mc",
    level: 3,
    ideas: ["Baddeleyn työmuistimalli"],
    prompt:
      "Opettelet vieraan kielen uutta sanaa, jonka äänneasu on sinulle täysin vieras. Mikä työmuistin osa on Baddeleyn ja kollegoiden (1998) mukaan tässä keskeisin?",
    options: [
      "Fonologinen silmukka, joka pitää vierasta äänneasua yllä",
      "Visuospatiaalinen lehtiö, joka muuttaa äänteet mielikuvaksi",
      "Keskusyksikkö, joka varastoi uuden sanaston pysyvästi",
      "Episodinen puskuri, joka siirtää sanan pitkäkestoiseen muistiin",
    ],
    correct: 0,
    explanation:
      "Fonologinen silmukka on tarpeen sekä äidinkielen että vieraan kielen sanaston oppimisessa. Baddeleyn ym. (1998) mukaan sen ensisijainen tehtävä on säilyttää tuntemattomia äännejonoja sillä aikaa, kun pysyvämpiä muistijälkiä muodostetaan. Keskusyksikkö ohjaa tarkkaavaisuutta eikä ole pysyvä varasto.",
    sources: [NOTES, BADDELEY_1992, BADDELEY_1998],
  },
  {
    id: "tyomuisti-12",
    topic: "tyomuisti",
    type: "open",
    level: 3,
    ideas: ["työmuistikapasiteetti, suoriutuminen ja harjoittelu"],
    prompt:
      "Työmuistin kapasiteetti ennustaa älykkyyttä, mutta työmuistin harjoittelun ei ole todettu parantavan älykkyyttä. Miten nämä havainnot sopivat yhteen?",
    modelAnswer:
      "Yhteys kapasiteetin ja älykkyyden välillä on korrelaatio, eikä se osoita, että kapasiteetin kasvattaminen harjoittelemalla nostaisi älykkyyttä. Harjoittelu parantaa lähinnä juuri harjoiteltuja työmuistitehtäviä ja usein vain lyhytaikaisesti, eikä vaikutus siirry vakuuttavasti muihin taitoihin, kuten päättelykykyyn. Siirtovaikutus on rajallinen.",
    keyPoints: [
      "Kapasiteetin ja älykkyyden yhteys on korrelaatio, ei osoitus syy-seuraussuhteesta",
      "Harjoittelu parantaa lähinnä harjoiteltuja työmuistitehtäviä ja usein vain lyhytaikaisesti",
      "Vaikutus ei siirry (yleisty) vakuuttavasti muihin taitoihin, kuten älykkyyteen tai päättelyyn",
    ],
    explanation:
      "Melby-Lervågin ja Hulmen (2013) meta-analyysin mukaan työmuistiharjoittelu tuottaa lyhytaikaisia, tehtäväspesifejä vaikutuksia, jotka eivät yleisty. Erikssonin ym. (2015) mukaan työmuistin neurokognitiivinen rakenne voi selittää myös harjoittelun rajallisen siirtovaikutuksen.",
    sources: [NOTES, MELBY_LERVAG_HULME, ERIKSSON],
  },
  {
    id: "tyomuisti-13",
    topic: "tyomuisti",
    type: "order",
    level: 1,
    ideas: ["monivarastomalli"],
    prompt:
      "Atkinsonin ja Shiffrinin (1968) monivarastomallissa (multi-store model) tieto kulkee kolmen muistivaraston kautta. Järjestä varastot siihen järjestykseen, jossa tieto kulkee niiden läpi.",
    items: [
      "Sensorinen muisti: aistitiedon hyvin lyhyt säilytys",
      "Lyhytkestoinen muisti: tilapäinen varasto, jossa tieto säilyy noin 15–30 sekuntia",
      "Pitkäkestoinen muisti: pysyvä varasto, jonka kapasiteettia pidetään rajattomana",
    ],
    explanation:
      "Mallissa ympäristön ärsykkeet käsitellään ensin sensorisessa muistissa. Merkitykselliseksi arvioitu tieto siirtyy lyhytkestoiseen muistiin, ja sieltä kertaamisen avulla pitkäkestoiseen muistiin. Baddeleyn ja Hitchin työmuistimalli on tälle vaihtoehtoinen tapa kuvata lyhytkestoista muistia.",
    sources: [OPENSTAX_8_1],
  },
  {
    id: "tyomuisti-14",
    topic: "tyomuisti",
    type: "mc",
    level: 1,
    ideas: ["monivarastomalli"],
    prompt:
      "Mitä sensoriseen muistiin (sensory memory) tulevalle tiedolle Atkinsonin ja Shiffrinin mallissa pääosin tapahtuu?",
    options: [
      "Se säilyy pari sekuntia, ja suurin osa siitä hylätään",
      "Se säilyy noin 15–30 sekuntia ja siirtyy sitten pitkäkestoiseen muistiin",
      "Se tallentuu suoraan pitkäkestoiseen muistiin ohittaen lyhytkestoisen",
      "Se säilyy niin kauan kuin sitä kerrataan äänettömästi mielessä",
    ],
    correct: 0,
    explanation:
      "Sensorinen muisti säilyttää lyhyitä aistitapahtumia, kuten näkö- ja kuulovaikutelmia, enintään pari sekuntia. Aistitietoa tulee jatkuvasti niin paljon, ettei sitä voi käsitellä kokonaan, joten tarpeettomana pidetty tieto hylätään, ja vain merkitykselliseksi arvioitu tieto siirtyy lyhytkestoiseen muistiin. 15–30 sekuntia on lyhytkestoisen muistin kesto.",
    sources: [OPENSTAX_8_1],
  },
  {
    id: "tyomuisti-15",
    topic: "tyomuisti",
    type: "match",
    level: 1,
    ideas: ["työmuistin heikentyminen häiriöissä"],
    prompt: "Työmuisti voi heikentyä monenlaisissa häiriöissä. Yhdistä häiriöryhmä ja siihen kuuluva esimerkki.",
    pairs: [
      ["Kehityksellinen häiriö", "Oppimisvaikeudet"],
      ["Neurodegeneratiivinen sairaus", "MS-tauti"],
      ["Psyykkinen häiriö", "Skitsofrenia"],
    ],
    explanation:
      "Työmuisti voi heikentyä aivovaurioiden lisäksi kehityksellisissä häiriöissä (ADHD, oppimisvaikeudet, autismi), neurodegeneratiivisissa sairauksissa (Parkinsonin tauti, Alzheimerin tauti, MS-tauti) ja psyykkisissä häiriöissä (skitsofrenia, masennus, ahdistus).",
    sources: [NOTES],
  },
  {
    id: "tyomuisti-16",
    topic: "tyomuisti",
    type: "open",
    level: 2,
    ideas: ["työmuistin heikentyminen häiriöissä"],
    prompt:
      "Työmuistin heikentyminen ei rajoitu aivovaurioihin. Millaisten muiden häiriöiden ryhmissä työmuisti voi heikentyä? Anna kustakin ryhmästä esimerkki.",
    modelAnswer:
      "Aivovaurioiden lisäksi työmuisti voi heikentyä kehityksellisissä häiriöissä, kuten ADHD:ssa, oppimisvaikeuksissa tai autismissa, neurodegeneratiivisissa sairauksissa, kuten Parkinsonin tai Alzheimerin taudissa tai MS-taudissa, sekä psyykkisissä häiriöissä, kuten skitsofreniassa, masennuksessa tai ahdistuksessa.",
    keyPoints: [
      "Kehitykselliset häiriöt, esimerkkinä ADHD, oppimisvaikeudet tai autismi",
      "Neurodegeneratiiviset sairaudet, esimerkkinä Parkinsonin tauti, Alzheimerin tauti tai MS-tauti",
      "Psyykkiset häiriöt, esimerkkinä skitsofrenia, masennus tai ahdistus",
    ],
    explanation:
      "Työmuistin heikentyminen on yhteinen piirre hyvin erilaisille häiriöille aivovaurioista psyykkisiin häiriöihin.",
    sources: [NOTES],
  },
  {
    id: "tyomuisti-17",
    topic: "tyomuisti",
    type: "open",
    level: 3,
    ideas: ["lyhytkestoisen muistin kapasiteetti"],
    prompt:
      "Cowanin (2001) mukaan lyhytkestoisen muistin kapasiteetin raja näkyy puhtaimmin, kun kertaaminen ja pitkäkestoisen muistin käyttö on estetty. Mikä raja silloin on, ja miksi sen mittaaminen edellyttää näiden estämistä?",
    modelAnswer:
      "Raja on noin neljä yksikköä (chunks), tyypillisesti 3–5 (luennolla n. 2–5). Millerin seitsemän oli lähinnä karkea arvio. Raja koskee yksiköitä eikä yksittäisiä ärsykkeitä. Kun kertaamista ja pitkäkestoisen muistin tietoa saa käyttää, ärsykkeitä voi ryhmitellä isommiksi yksiköiksi, jolloin samaan rajaan mahtuu enemmän yksittäisiä ärsykkeitä ja raja peittyy.",
    keyPoints: [
      "Raja on noin neljä yksikköä (chunks), tyypillisesti 3–5 (luennolla n. 2–5)",
      "Raja koskee yksiköitä (chunks), ei yksittäisiä ärsykkeitä",
      "Kertaamisen ja pitkäkestoisen muistin avulla ärsykkeitä voi ryhmitellä isommiksi yksiköiksi, jolloin mieleen mahtuu enemmän ärsykkeitä",
    ],
    explanation:
      "Kapasiteetti ilmaistaan yksikköinä, ja ryhmittely kasvattaa sitä, mitä yhteen yksikköön mahtuu. Siksi rajan mittaaminen vaatii, että ärsykkeiden yhdistäminen isommiksi yksiköiksi estetään.",
    sources: [COWAN_2001, COWAN_2010, NOTES],
  },
];

export default questions;
