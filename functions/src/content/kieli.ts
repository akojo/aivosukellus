import type { Question } from "./types.js";

const OPENSTAX_7_2 =
  "Spielman, R. M., Jenkins, W. J. & Lovett, M. D. (2020). Psychology 2e, luku 7.2: Language. OpenStax. https://openstax.org/books/psychology-2e/pages/7-2-language";
const OPENSTAX_3_4 =
  "Spielman, R. M., Jenkins, W. J. & Lovett, M. D. (2020). Psychology 2e, luku 3.4: The Brain and Spinal Cord. OpenStax. https://openstax.org/books/psychology-2e/pages/3-4-the-brain-and-spinal-cord";
const LE_LUI_2024 =
  "Le, H., Lui, F. & Lui, M. Y. (2024). Aphasia. Teoksessa StatPearls. StatPearls Publishing. PMID: 32644741.";
const LUI_WROTEN_2025 =
  "Lui, F. & Wroten, M. (2025). Wernicke Aphasia. Teoksessa StatPearls. StatPearls Publishing. PMID: 28722980.";

const questions: Question[] = [
  {
    id: "kieli-01",
    topic: "kieli",
    type: "mc",
    level: 1,
    ideas: ["kielen tunnusmerkit"],
    prompt: "Mikä erottaa kielen muusta viestinnästä?",
    options: [
      "Sanat ja niiden järjestämistä ohjaavat systemaattiset säännöt",
      "Asentojen, liikkeiden ja hajujen käyttö merkityksen välittämiseen",
      "Puhuttu muoto: viittomat ja kirjoitus ovat muuta viestintää",
      "Äänten käyttö: muiden lajien viestintä on äänetöntä",
    ],
    correct: 0,
    explanation:
      "Kieli on viestinnän muoto, mutta kaikki viestintä ei ole kieltä: monet lajit viestivät asennoilla, liikkeillä, hajuilla tai äänillä. Kielessä on sekä sanasto (leksikko) että kielioppi, ja se voi olla puhuttua, viitottua tai kirjoitettua.",
    sources: [OPENSTAX_7_2],
  },
  {
    id: "kieli-02",
    topic: "kieli",
    type: "match",
    level: 1,
    ideas: ["kielen rakenneyksiköt"],
    prompt: "Yhdistä kielen rakenneosa ja sen kuvaus.",
    pairs: [
      ["Leksikko", "Kielen sanasto"],
      ["Foneemi", "Kielen äänteellinen perusyksikkö"],
      ["Morfeemi", "Pienin merkitystä kantava yksikkö"],
      ["Semantiikka", "Merkityksen johtaminen morfeemeista ja sanoista"],
      ["Syntaksi", "Sanojen järjestäminen lauseiksi"],
    ],
    explanation:
      "Foneemeista muodostuu morfeemeja ja niistä sanoja; sanojen kokonaisuus on leksikko. Semantiikka ja syntaksi kuuluvat kielioppiin, eli sääntöihin, joilla leksikon avulla välitetään merkityksiä.",
    sources: [OPENSTAX_7_2],
  },
  {
    id: "kieli-03",
    topic: "kieli",
    type: "tf",
    level: 1,
    ideas: ["kielen kehitys"],
    prompt:
      "Vauvat erottavat aluksi kaikkien ihmiskielten äänteitä, mutta noin vuoden iässä he erottavat enää lähinnä ympäristönsä kielissä käytettyjä foneemeja.",
    answer: true,
    explanation:
      "Varhain vauvat erottavat myös sellaisia äänteitä, joita heidän ympäristönsä kielissä ei ole. Noin yksivuotiaina he erottelevat enää niitä foneemeja, joita ympäristön kielessä tai kielissä käytetään.",
    sources: [OPENSTAX_7_2],
  },
  {
    id: "kieli-04",
    topic: "kieli",
    type: "mc",
    level: 1,
    ideas: ["kielen aivoalueet ja afasiat"],
    prompt: "Missä Brocan alue sijaitsee, ja mihin se liittyy?",
    options: [
      "Otsalohkossa; se on keskeinen puheen tuottamisessa",
      "Ohimolohkossa; se on keskeinen puheen ymmärtämisessä",
      "Takaraivolohkossa; se tulkitsee kirjoitettua tekstiä",
      "Päälakilohkossa; se käsittelee kosketusta huulilta ja kieleltä",
    ],
    correct: 0,
    explanation:
      "Brocan alue on otsalohkossa (alemmassa otsapoimussa), ja sen vaurio vaikeuttaa kielen tuottamista. Ohimolohkossa sijaitseva puheen ymmärtämisen alue on Wernicken alue.",
    sources: [OPENSTAX_3_4, LUI_WROTEN_2025],
  },
  {
    id: "kieli-05",
    topic: "kieli",
    type: "mc",
    level: 2,
    ideas: ["kielen kehitys"],
    prompt: "Mikä havainto viittaa siihen, että jokeltelu (babbling) ei ole vauvalle ensisijaisesti yritys viestiä?",
    options: [
      "Vauvat jokeltelevat yksin yhtä paljon kuin hoitajan seurassa",
      "Vauvat lopettavat jokeltelun heti, kun hoitaja poistuu huoneesta",
      "Jokeltelussa vauvat tuottavat valmiita sanoja, joilla he pyytävät asioita",
      "Viittomakieliympäristössä kasvavat vauvat eivät jokeltele",
    ],
    correct: 0,
    explanation:
      "Jokeltelu alkaa muutaman elinkuukauden jälkeen: vauva toistaa yksittäisiä tavuja, joihin tulee vähitellen vaihtelua. Koska vauva jokeltelee yksin ollessaan yhtä todennäköisesti kuin hoitajansa seurassa, jokeltelu ei näytä olevan viestintää. Viittomakielisessä ympäristössä vauvat jokeltelevat myös käsillään.",
    sources: [OPENSTAX_7_2],
  },
  {
    id: "kieli-06",
    topic: "kieli",
    type: "mc",
    level: 2,
    ideas: ["kielen kehitys"],
    prompt:
      "Englantia oppiva lapsi sanoo ”three mouses” (oikea muoto mice) ja ”two gooses” (oikea muoto geese). Mitä tällainen ylisäännöllistäminen (overgeneralization) kertoo lapsen kielitaidosta?",
    options: [
      "Lapsi on omaksunut monikon -s-säännön ja laajentaa sen poikkeuksiin",
      "Lapsi toistaa sanoja sellaisinaan kuin on kuullut aikuisten käyttävän niitä",
      "Lapsi ei ole vielä omaksunut kielensä taivutussääntöjä",
      "Lapsi ei pysty erottamaan äidinkielensä foneemeja toisistaan",
    ],
    correct: 0,
    explanation:
      "Virheet osoittavat, että lapsi ymmärtää kielen säännön, vaikka sen poikkeukset ovat vielä oppimatta. Muotoja ”mouses” ja ”gooses” lapsi tuskin on kuullut aikuisilta, joten pelkkä jäljittely ei selitä niitä.",
    sources: [OPENSTAX_7_2],
  },
  {
    id: "kieli-07",
    topic: "kieli",
    type: "mc",
    level: 2,
    ideas: ["Chomskyn kielen omaksumisen teoria"],
    prompt:
      "Skinnerin (1957) mukaan kieli opitaan vahvistamisen avulla, Chomskyn (1965) mukaan kielen omaksumisen mekanismit ovat biologisesti määräytyneitä. Mikä havainto tukee Chomskyn näkemystä?",
    options: [
      "Kieli kehittyy ilman opetusta samaa kaavaa eri kulttuureissa",
      "Lapset oppivat uusia sanoja nopeammin, kun heitä palkitaan oikeasta sanasta",
      "Aikuiset oppivat uuden kielen kieliopin yhtä helposti kuin pienet lapset",
      "Lapsen sanavarasto riippuu siitä, kuinka paljon hänen kanssaan puhutaan",
    ],
    correct: 0,
    explanation:
      "Se, että kieli kehittyy ilman opetusta ja samaa kaavaa noudattaen eri kulttuureissa, viittaa synnynnäiseen biologiseen valmiuteen. Palkkion vaikutus sopisi Skinnerin vahvistamisajatukseen, ja aikuisten oletettu helppo kielenoppiminen on ristiriidassa kriittisen kauden kanssa.",
    sources: [OPENSTAX_7_2],
  },
  {
    id: "kieli-08",
    topic: "kieli",
    type: "open",
    level: 2,
    ideas: ["kriittinen kausi ja Genien tapaus"],
    prompt:
      "Mitä kielen omaksumisen kriittinen kausi (critical period) tarkoittaa? Miten Genien tapaus liittyy siihen?",
    modelAnswer:
      "Kriittisellä kaudella tarkoitetaan sitä, että kielen omaksumiskyky on suurimmillaan varhain elämässä ja uuden kielen oppiminen vaikeutuu iän myötä. Genie eli lähes vailla sosiaalista kontaktia ja kieltä noin 13-vuotiaaksi. Pelastamisen jälkeen hän oppi nopeasti laajan sanaston, mutta kielioppia hän ei koskaan oppinut hallitsemaan, mikä voi johtua siitä, että kielelle altistuminen jäi kriittisen kauden ulkopuolelle.",
    keyPoints: [
      "Kielen omaksumiskyky on suurimmillaan varhain, ja kielen oppiminen vaikeutuu iän myötä",
      "Genie eli eristettynä ilman kieltä noin 13-vuotiaaksi",
      "Genie oppi laajan sanaston mutta ei koskaan hallinnut kielioppia",
      "Tapaus tulkitaan viitteeksi siitä, että kriittisen kauden ohittaminen estää täyden kielitaidon kehittymisen",
    ],
    explanation:
      "Genie on yksittäinen tapaus, jonka kehitykseen vaikutti myös vakava laiminlyönti, joten se on viite eikä todiste kriittisestä kaudesta. Se sopii kuitenkin ajatukseen, että erityisesti kieliopin omaksuminen edellyttää kielelle altistumista varhain.",
    sources: [OPENSTAX_7_2],
  },
  {
    id: "kieli-09",
    topic: "kieli",
    type: "tf",
    level: 2,
    ideas: ["kielellinen determinismi"],
    prompt:
      "Papua-Uuden-Guinean danikansan kielessä on vain kaksi värisanaa (vaalea ja tumma), ja siksi he erottavat värejä selvästi huonommin kuin englanninpuhujat.",
    answer: false,
    explanation:
      "Danit erottivat värejä yhtä hyvin kuin englanninpuhujat, vaikka heillä on vain kaksi värisanaa. Tulos on ristiriidassa Sapirin ja Whorfin väitteen kanssa, jonka mukaan kieli määrää ajattelun.",
    sources: [OPENSTAX_7_2],
  },
  {
    id: "kieli-10",
    topic: "kieli",
    type: "mc",
    level: 3,
    ideas: ["kielellinen determinismi"],
    prompt:
      "Mikä seuraavista tuloksista tukee ajatusta, että kieli vaikuttaa ajatteluun (kielellinen determinismi, linguistic determinism)?",
    options: [
      "Mandariinikiinan puhujat hahmottivat kuukausien suhteet nopeammin pystysuuntaisen esivihjeen jälkeen",
      "Danikansan jäsenet erottivat värejä yhtä hyvin kuin englanninpuhujat kahdesta värisanasta huolimatta",
      "Eri kulttuureissa kasvavat lapset käyvät läpi samankaltaiset kielen kehityksen vaiheet",
      "Vastasyntyneet suosivat äitinsä ääntä ja erottavat äitinsä kielen muista kielistä",
    ],
    correct: 0,
    explanation:
      "Mandariinikiinassa aikaa kuvataan myös pystysuunnassa, ja sen puhujat tunnistivat kuukausien ajallisia suhteita nopeammin pystysuuntaisen esivihjeen (priming) jälkeen. Boroditskyn (2001) mukaan tulos viittaa siihen, että kielelliset tottumukset muokkaavat ajattelutottumuksia. Dani-tulos puhuu kielen vaikutusta vastaan, ja kaksi muuta vaihtoehtoa koskevat kielen kehitystä eivätkä kielen ja ajattelun suhdetta. Sapirin ja Whorfin väitettä, että kieli määrää ajattelun, pidetään nykyään liian ehdottomana.",
    sources: [OPENSTAX_7_2],
  },
  {
    id: "kieli-11",
    topic: "kieli",
    type: "mc",
    level: 3,
    ideas: ["kielen aivoalueet ja afasiat"],
    prompt:
      "Aivoinfarktin jälkeen potilaan puhe on sujuvaa ja rytmiltään normaalia mutta sisällöltään merkityksetöntä. Hän ei ymmärrä puhetta eikä huomaa omia virheitään. Mikä alue on todennäköisimmin vaurioitunut?",
    options: [
      "Wernicken alue ohimolohkossa",
      "Brocan alue otsalohkossa",
      "Primaarinen näköaivokuori takaraivolohkossa",
      "Aivokurkiainen (corpus callosum)",
    ],
    correct: 0,
    explanation:
      "Wernicken alue sijaitsee ylemmän ohimopoimun takaosassa, Brocan alue alemmassa otsapoimussa. Wernicken afasiassa puhe on sujuvaa mutta merkityksetöntä, ymmärtäminen on heikentynyt, eikä potilas siksi tunnista virheitään. Brocan alueen vaurio aiheuttaa sujumattoman, työläästi tuotetun puheen, mutta puheen ymmärtäminen säilyy klassisen mallin mukaan.",
    sources: [OPENSTAX_3_4, LUI_WROTEN_2025, LE_LUI_2024],
  },
  {
    id: "kieli-12",
    topic: "kieli",
    type: "open",
    level: 3,
    ideas: ["kielen aivoalueet ja afasiat"],
    prompt:
      "Vertaa Brocan ja Wernicken afasiaa klassisen afasiamallin mukaan: missä vaurio on, millaista puhe on ja miten puheen ymmärtäminen säilyy?",
    modelAnswer:
      "Brocan afasia johtuu otsalohkon alaosan (Brocan alueen) vauriosta. Puhe on sujumatonta, työlästä ja sähkösanomamaista, mutta puheen ymmärtäminen on klassisen mallin mukaan säilynyt. Wernicken afasia johtuu ohimolohkon (ylemmän ohimopoimun takaosan) vauriosta: puhe on sujuvaa mutta merkityksetöntä ja täynnä parafasioita eli sana- ja äännevirheitä, puheen ymmärtäminen on heikentynyt, eikä potilas huomaa virheitään. Molemmat alueet ovat useimmilla vasemmassa aivopuoliskossa.",
    keyPoints: [
      "Brocan afasia: otsalohkon vaurio, sujumaton ja työläs puhe",
      "Brocan afasiassa puheen ymmärtäminen on pääosin säilynyt",
      "Wernicken afasia: ohimolohkon vaurio, sujuva mutta merkityksetön puhe",
      "Wernicken afasiassa ymmärtäminen on heikentynyt, eikä potilas huomaa virheitään",
    ],
    explanation:
      "Klassisessa mallissa Wernicken alue vastaa ymmärtämisestä ja Brocan alue tuottamisesta, ja niitä yhdistää kaarikimppu (arcuate fasciculus). Nykyinen kahden radan malli (dual-stream model) perustuu kuvantamistutkimuksiin, mutta klassinen malli on edelleen pohja afasian oireiden ymmärtämiselle.",
    sources: [OPENSTAX_3_4, LE_LUI_2024, LUI_WROTEN_2025],
  },
  {
    id: "kieli-13",
    topic: "kieli",
    type: "open",
    level: 2,
    ideas: ["kielen tunnusmerkit"],
    prompt:
      "Kieli on viestinnän muoto, mutta kaikki viestintä ei ole kieltä. Mikä erottaa kielen muusta viestinnästä, ja voiko kieli olla muuta kuin puhuttua?",
    modelAnswer:
      "Monet lajit viestivät asennoilla, liikkeillä, hajuilla tai äänillä, mutta tämä ei ole kieltä. Kielessä on sanasto (leksikko) ja kielioppi eli systemaattiset säännöt, joiden mukaan sanoja käytetään ja järjestetään merkitysten välittämiseksi. Kieli voi olla puhuttua, viitottua tai kirjoitettua.",
    keyPoints: [
      "Kielessä on sanasto (leksikko)",
      "Kielessä on kielioppi: systemaattiset säännöt sanojen käyttämiseen ja järjestämiseen",
      "Kieli voi olla myös viitottua tai kirjoitettua, ei vain puhuttua",
    ],
    explanation:
      "Kielen tunnusmerkki ei ole viestintäkanava, kuten ääni, vaan sanaston ja sääntöjärjestelmän yhdistelmä. Siksi viittomakieli on kieltä, mutta esimerkiksi eläinten hajuviestintä ei ole.",
    sources: [OPENSTAX_7_2],
  },
  {
    id: "kieli-14",
    topic: "kieli",
    type: "order",
    level: 2,
    ideas: ["kielen rakenneyksiköt"],
    prompt: "Järjestä kielen yksiköt pienimmästä suurimpaan sen mukaan, miten ne rakentuvat toisistaan.",
    items: ["Foneemi", "Morfeemi", "Sana", "Leksikko"],
    explanation:
      "Foneemi on kielen äänteellinen perusyksikkö. Foneemeista muodostuu morfeemeja, kielen pienimpiä merkitystä kantavia yksiköitä, ja niistä sanoja; kielen kaikkien sanojen kokonaisuus on leksikko.",
    sources: [OPENSTAX_7_2],
  },
  {
    id: "kieli-15",
    topic: "kieli",
    type: "order",
    level: 2,
    ideas: ["kielen kehitys"],
    prompt: "Järjestä kielen kehityksen vaiheet siihen järjestykseen, jossa ne ilmenevät lapsella.",
    items: [
      "Suosii äitinsä ääntä ja erottaa äitinsä kielen muista kielistä",
      "Jokeltelee: toistaa yksittäisiä tavuja, joihin tulee vähitellen vaihtelua",
      "Erottaa enää lähinnä ympäristönsä kielissä käytettyjä foneemeja",
      "Puhuu kahden sanan lauseita",
      "Puhuu vähintään kolmen sanan lauseita",
    ],
    explanation:
      "Vastasyntynyt suosii jo äitinsä ääntä. Jokeltelu alkaa muutaman elinkuukauden jälkeen, ja noin vuoden iässä foneemien erottelu on kaventunut ympäristön kieliin. Kahden sanan lauseet ilmenevät tyypillisesti 18–24 kuukauden iässä ja vähintään kolmen sanan lauseet 2–3-vuotiaana.",
    sources: [OPENSTAX_7_2],
  },
  {
    id: "kieli-16",
    topic: "kieli",
    type: "open",
    level: 3,
    ideas: ["Chomskyn kielen omaksumisen teoria"],
    prompt:
      "Kuvitellaan, että lasten kielen havaittaisiin kehittyvän eri kulttuureissa hyvin eri tahtiin ja eri järjestyksessä sen mukaan, kuinka järjestelmällisesti vanhemmat palkitsevat lasta oikeista sanoista. Mitä tällainen havainto merkitsisi Chomskyn näkemykselle kielen omaksumisesta, ja kenen näkemystä se tukisi?",
    modelAnswer:
      "Havainto olisi ristiriidassa Chomskyn näkemyksen kanssa. Chomskyn (1965) mukaan kielen omaksumisen mekanismit ovat biologisesti määräytyneitä, ja tätä tukee juuri se, että kieli kehittyy ilman opetusta samaa kaavaa noudattaen eri kulttuureissa. Palkkioiden mukaan vaihteleva kehitys tukisi sen sijaan Skinnerin (1957) näkemystä, jonka mukaan kieli opitaan vahvistamisen avulla.",
    keyPoints: [
      "Havainto olisi ristiriidassa Chomskyn näkemyksen kanssa",
      "Chomskyn mukaan kielen omaksumisen mekanismit ovat biologisesti määräytyneitä, mitä tukee kehityksen samankaltaisuus eri kulttuureissa ilman opetusta",
      "Havainto tukisi Skinnerin näkemystä: kieli opitaan vahvistamisen avulla",
    ],
    explanation:
      "Chomskyn näkemys ennustaa, että kieli kehittyy samaa kaavaa eri kulttuureissa opetuksesta riippumatta, koska omaksumisen mekanismit ovat synnynnäisiä. Palkkioiden mukaan vaihteleva kehitys sopisi sen sijaan vahvistamiseen perustuvaan oppimiseen.",
    sources: [OPENSTAX_7_2],
  },
  {
    id: "kieli-17",
    topic: "kieli",
    type: "mc",
    level: 2,
    ideas: ["kriittinen kausi ja Genien tapaus"],
    prompt:
      "Genie eli lähes vailla sosiaalista kontaktia ja kieltä noin 13-vuotiaaksi. Mitä hänen kielestään havaittiin pelastamisen jälkeen?",
    options: [
      "Hän oppi laajan sanaston, mutta ei koskaan hallinnut kielioppia",
      "Hän oppi kieliopin nopeasti, mutta hänen sanastonsa jäi hyvin suppeaksi",
      "Hän ei oppinut yhtään sanaa, koska kielelle altistuminen alkoi liian myöhään",
      "Hän saavutti ikätovereidensa kielitaidon muutamassa vuodessa ilman opetusta",
    ],
    correct: 0,
    explanation:
      "Genie oppi nopeasti laajan sanaston, mutta kielioppia hän ei koskaan oppinut hallitsemaan. Tämä sopii ajatukseen kriittisestä kaudesta: kielen omaksumiskyky on suurimmillaan varhain, ja erityisesti kieliopin omaksuminen näyttää edellyttävän kielelle altistumista varhain.",
    sources: [OPENSTAX_7_2],
  },
  {
    id: "kieli-18",
    topic: "kieli",
    type: "open",
    level: 3,
    ideas: ["kielellinen determinismi"],
    prompt:
      "Mitä Sapirin ja Whorfin kielellinen determinismi (linguistic determinism) väittää? Miten danikansan väritutkimus ja Boroditskyn tutkimus mandariinikiinan puhujista suhtautuvat siihen?",
    modelAnswer:
      "Kielellisen determinismin mukaan kieli määrää ajattelun. Danikansan kielessä on vain kaksi värisanaa, mutta he erottivat värejä yhtä hyvin kuin englanninpuhujat, mikä puhuu sitä vastaan, että kieli määräisi ajattelun. Boroditskyn (2001) tutkimuksessa mandariinikiinan puhujat, joiden kielessä aikaa kuvataan myös pystysuunnassa, hahmottivat kuukausien ajallisia suhteita nopeammin pystysuuntaisen esivihjeen jälkeen, mikä viittaa siihen, että kielelliset tottumukset muokkaavat ajattelutottumuksia. Käsitys, että kieli määrää ajattelun, on siis liian ehdoton, mutta kieli voi muokata ajattelutottumuksia.",
    keyPoints: [
      "Kielellinen determinismi: kieli määrää tai muokkaa ajattelua",
      "Danit erottivat värejä yhtä hyvin kahdesta värisanasta huolimatta, mikä puhuu sitä vastaan, että kieli määrää ajattelun",
      "Mandariinikiinan puhujat hahmottivat ajan suhteita nopeammin pystysuuntaisen vihjeen jälkeen: kieli muokkaa ajattelutottumuksia",
      "Käsitys, että kieli määrää ajattelun, on liian ehdoton; kieli voi kuitenkin muokata ajattelutottumuksia",
    ],
    explanation:
      "Tutkimukset eivät ole ristiriidassa keskenään: kieli ei määrää, mitä pystymme havaitsemaan, mutta se voi muokata tottumuksia, joilla ajattelemme.",
    sources: [OPENSTAX_7_2],
  },
];

export default questions;
