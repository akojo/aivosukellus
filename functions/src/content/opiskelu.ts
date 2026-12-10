import type { Question } from "./types.js";

const NOTES = "Luentomuistiinpanot";
const DUNLOSKY =
  "Dunlosky, J., Rawson, K. A., Marsh, E. J., Nathan, M. J. & Willingham, D. T. (2013). Improving Students' Learning With Effective Learning Techniques: Promising Directions From Cognitive and Educational Psychology. Psychological Science in the Public Interest, 14(1), 4–58.";
const WEINSTEIN =
  "Weinstein, Y., Madan, C. R. & Sumeracki, M. A. (2018). Teaching the science of learning. Cognitive Research: Principles and Implications, 3, 2.";
const ROEDIGER =
  "Roediger, H. L. & Karpicke, J. D. (2006). Test-enhanced learning: Taking memory tests improves long-term retention. Psychological Science, 17(3), 249–255.";
const KARPICKE =
  "Karpicke, J. D., Butler, A. C. & Roediger, H. L. (2009). Metacognitive strategies in student learning: Do students practise retrieval when they study on their own? Memory, 17(4), 471–479.";
const KORNELL =
  "Kornell, N. & Bjork, R. A. (2008). Learning concepts and categories: Is spacing the ”enemy of induction”? Psychological Science, 19(6), 585–592.";

const questions: Question[] = [
  {
    id: "opiskelu-01",
    topic: "opiskelu",
    type: "mc",
    level: 1,
    ideas: ["itsensä testaaminen ja testausvaikutus"],
    prompt: "Mikä seuraavista on tehokas tapa parantaa pitkäkestoista muistia?",
    options: [
      "Kysyä itseltään luennon asioita ja vastata ulkomuistista",
      "Alleviivata luentokalvojen tärkeimmät kohdat kerran läpi",
      "Lukea sama teksti kolme kertaa peräkkäin saman illan aikana",
      "Kuunnella luennon tallenne uudelleen alusta loppuun",
    ],
    correct: 0,
    explanation:
      "Kysymyksiin vastaaminen katsomatta muistiinpanoja on itsensä testaamista, joka sai Dunloskyn ym. (2013) katsauksessa korkeimman hyödyllisyysarvion. Alleviivaus ja uudelleen lukeminen arvioitiin vähähyötyisiksi; tallenteen kuunteleminen uudelleen on samanlaista passiivista kertaamista, eikä saman tekstin lukeminen kolmesti samana iltana hajauta harjoittelua.",
    sources: [NOTES, DUNLOSKY],
  },
  {
    id: "opiskelu-02",
    topic: "opiskelu",
    type: "mc",
    level: 1,
    ideas: ["itsensä testaaminen ja testausvaikutus", "hajautettu harjoittelu"],
    prompt:
      "Mitkä kaksi opiskelutekniikkaa saivat Dunloskyn ym. (2013) katsauksessa korkeimman hyödyllisyysarvion?",
    options: [
      "Itsensä testaaminen ja hajautettu harjoittelu",
      "Uudelleen lukeminen ja alleviivaus",
      "Itselleen selittäminen ja lomitettu harjoittelu",
      "Tiivistäminen ja mielikuvien käyttö tekstin oppimisessa",
    ],
    correct: 0,
    explanation:
      "Itsensä testaaminen ja hajautettu harjoittelu hyödyttävät eri-ikäisiä ja -tasoisia oppijoita monenlaisissa tehtävissä ja myös oikeissa opetustilanteissa. Itselleen selittäminen ja lomitettu harjoittelu saivat keskitasoisen arvion, uudelleen lukeminen, alleviivaus, tiivistäminen ja mielikuvien käyttö matalan.",
    sources: [DUNLOSKY],
  },
  {
    id: "opiskelu-03",
    topic: "opiskelu",
    type: "tf",
    level: 1,
    ideas: ["vähähyötyiset opiskelutekniikat"],
    prompt:
      "Dunloskyn ym. (2013) katsauksessa uudelleen lukeminen ja alleviivaus arvioitiin vähähyötyisiksi tekniikoiksi.",
    answer: true,
    explanation:
      "Useimmat opiskelijat kertovat käyttävänsä näitä tekniikoita, mutta ne eivät paranna suoriutumista johdonmukaisesti. Kirjoittajat suosittelevat käyttämään niiden sijaan muita tekniikoita, esimerkiksi itsensä testaamista uudelleen lukemisen asemesta.",
    sources: [DUNLOSKY],
  },
  {
    id: "opiskelu-04",
    topic: "opiskelu",
    type: "mc",
    level: 1,
    ideas: ["lomitettu harjoittelu"],
    prompt:
      "Mikä seuraavista tekniikoista sai Dunloskyn ym. (2013) katsauksessa keskitasoisen hyödyllisyysarvion?",
    options: [
      "Lomitettu harjoittelu",
      "Hajautettu harjoittelu",
      "Avainsanamenetelmä (keyword mnemonic)",
      "Alleviivaus",
    ],
    correct: 0,
    explanation:
      "Keskitasoisen arvion saivat elaboratiivinen kysely, itselleen selittäminen ja lomitettu harjoittelu: niistä on lupaavaa näyttöä, mutta näyttö on vielä rajallista. Hajautettu harjoittelu sai korkean arvion, avainsanamenetelmä ja alleviivaus matalan.",
    sources: [DUNLOSKY],
  },
  {
    id: "opiskelu-05",
    topic: "opiskelu",
    type: "match",
    level: 2,
    ideas: ["hajautettu harjoittelu", "lomitettu harjoittelu", "itsensä testaaminen ja testausvaikutus", "ymmärtämiseen tähtäävä opiskelu"],
    prompt: "Yhdistä opiskelutekniikka ja sen kuvaus.",
    pairs: [
      ["Hajautettu harjoittelu", "Opiskelu jaetaan useille kerroille pidemmälle aikavälille"],
      ["Lomitettu harjoittelu", "Eri aiheita tai tehtävätyyppejä vuorotellaan samalla harjoituskerralla"],
      ["Itsensä testaaminen", "Asiat palautetaan mieleen muistista, esimerkiksi vastaamalla kysymyksiin ilman muistiinpanoja"],
      ["Elaboratiivinen kysely", "Opiskeltavasta asiasta kysytään itseltä ”miten?” ja ”miksi?”"],
    ],
    explanation:
      "Hajauttaminen koskee sitä, miten opiskelu jakautuu ajassa, lomittaminen sitä, sekoitetaanko eri aiheita vai harjoitellaanko yhtä kerrallaan. Itsensä testaaminen on mieleen palauttamista, ja elaboratiivinen kysely liittää uuden tiedon aiempaan miten- ja miksi-kysymysten avulla.",
    sources: [DUNLOSKY, WEINSTEIN],
  },
  {
    id: "opiskelu-06",
    topic: "opiskelu",
    type: "mc",
    level: 2,
    ideas: ["ymmärtämiseen tähtäävä opiskelu", "itsensä testaaminen ja testausvaikutus", "hajautettu harjoittelu"],
    prompt: "Kun luet tenttiin, mikä yhdistelmä kuvastaa parhaiten hyvää strategiaa ja tekniikkaa?",
    options: [
      "Strategia: ”Osaan selittää asiat omin sanoin.” Tekniikat: itsensä testaaminen ja hajautettu harjoittelu.",
      "Strategia: ”Luen kaiken mahdollisimman monta kertaa.” Tekniikat: uudelleen lukeminen ja tiivistäminen.",
      "Strategia: ”Teen kustakin luennosta siistit muistiinpanot.” Tekniikat: värikoodattu alleviivaus.",
      "Strategia: ”Opettelen ulkoa kalvojen sanamuodot.” Tekniikat: toistava lukeminen ja mielikuvat.",
    ],
    correct: 0,
    explanation:
      "Tavoite selittää asiat omin sanoin ohjaa ymmärtämiseen ja mieleen palauttamiseen, ja siihen sopivat tekniikat ovat juuri ne kaksi, jotka saivat korkeimman hyödyllisyysarvion. Muiden vaihtoehtojen tekniikat (uudelleen lukeminen, tiivistäminen, alleviivaus ja mielikuvat) arvioitiin vähähyötyisiksi.",
    sources: [NOTES, DUNLOSKY],
  },
  {
    id: "opiskelu-07",
    topic: "opiskelu",
    type: "mc",
    level: 2,
    ideas: ["metakognitiivinen harha", "hajautettu harjoittelu", "itsensä testaaminen ja testausvaikutus"],
    prompt:
      "Jos kuitenkin käytät uudelleen lukemista, miten voit käytännössä vähentää sen aiheuttamaa metakognitiivista harhaa?",
    options: [
      "Pitämällä taukoja lukukertojen välillä ja testaamalla itseäsi",
      "Lukemalla tekstin useita kertoja peräkkäin ilman taukoja",
      "Lisäämällä alleviivauksia ja värikoodeja jokaisella lukukerralla",
      "Lukemalla tekstin ääneen ja tavallista hitaammin",
    ],
    correct: 0,
    explanation:
      "Harha syntyy, kun juuri luettu teksti tuntuu tutulta ja sujuvalta ja tämä tunne tulkitaan osaamiseksi. Tauko lukukertojen välissä hajauttaa harjoittelua, ja itsensä testaaminen näyttää, mitä oikeasti pystyy palauttamaan mieleen.",
    sources: [NOTES, ROEDIGER, KARPICKE],
  },
  {
    id: "opiskelu-08",
    topic: "opiskelu",
    type: "tf",
    level: 2,
    ideas: ["itsensä testaaminen ja testausvaikutus"],
    prompt:
      "Roedigerin ja Karpicken (2006) tutkimuksessa toistuva lukeminen tuotti paremman muistamisen kuin toistuva testaaminen, kun loppukoe pidettiin viikon kuluttua.",
    answer: false,
    explanation:
      "Toistuva lukeminen oli parempi vain, kun loppukoe pidettiin viiden minuutin kuluttua. Kahden päivän ja viikon viiveellä testaaminen tuotti selvästi paremman muistamisen, vaikka toistuva lukeminen lisäsi opiskelijoiden luottamusta omaan muistiinsa.",
    sources: [ROEDIGER],
  },
  {
    id: "opiskelu-09",
    topic: "opiskelu",
    type: "open",
    level: 2,
    ideas: ["metakognitiivinen harha"],
    prompt:
      "Selitä, miksi uudelleen lukeminen ja tuttuuden tunne ovat metakognition kannalta ongelmallisia.",
    modelAnswer:
      "Kun tekstin lukee uudelleen, se tuntuu tutulta ja sujuvalta, ja tämä tuttuuden tunne tulkitaan helposti osaamiseksi. Tunne ei kuitenkaan kerro, pystyykö asian palauttamaan mieleen ilman tekstiä, joten opiskelija yliarvioi osaamisensa (osaamisen illuusio). Siksi hän myös valitsee helposti tehottomia tekniikoita ja jättää itsensä testaamisen vähälle.",
    keyPoints: [
      "Uudelleen luettu teksti tuntuu tutulta ja sujuvalta",
      "Tuttuuden tai sujuvuuden tunne tulkitaan virheellisesti osaamiseksi (osaamisen illuusio)",
      "Seurauksena oppija yliarvioi osaamisensa ja valitsee tehottomia tekniikoita, esimerkiksi lukee uudelleen eikä testaa itseään",
    ],
    explanation:
      "Metakognitio tarkoittaa oman oppimisen arviointia ja säätelyä. Karpicke ym. (2009) havaitsivat, että useimmat opiskelijat lukevat muistiinpanojaan toistuvasti mutta harvat testaavat itseään, ja selittivät tämän osaamisen illuusioilla.",
    sources: [NOTES, KARPICKE, ROEDIGER],
  },
  {
    id: "opiskelu-10",
    topic: "opiskelu",
    type: "mc",
    level: 3,
    ideas: ["metakognitiivinen harha"],
    prompt:
      "Opiskelija lukee kirjan luvun kolmesti peräkkäin ja tuntee osaavansa sen hyvin. Viikon päästä hän muistaa siitä vain vähän. Mikä selittää parhaiten hänen virhearvionsa?",
    options: [
      "Toisto teki tekstistä tutun tuntuisen, ja hän tulkitsi tuttuuden osaamiseksi",
      "Kolme lukukertaa ylitti työmuistin kapasiteetin, joten tieto ei tallentunut",
      "Uudelleen lukeminen kumosi sen, mitä hän oppi ensimmäisellä lukukerralla",
      "Hän luki liian vähän: sama luku olisi pitänyt lukea samana iltana vielä useammin",
    ],
    correct: 0,
    explanation:
      "Kyse on metakognitiivisesta harhasta: toistuva lukeminen lisää varmuuden tunnetta, vaikka viiveellä mitattu muistaminen jää heikommaksi kuin itsensä testaamisen jälkeen. Lisälukukerrat samana iltana eivät auttaisi, koska uudelleen lukemisen hyöty ensimmäisen lukukerran jälkeen on usein vähäinen.",
    sources: [ROEDIGER, KARPICKE],
  },
  {
    id: "opiskelu-11",
    topic: "opiskelu",
    type: "mc",
    level: 3,
    ideas: ["lomitettu harjoittelu", "metakognitiivinen harha"],
    prompt:
      "Kornellin ja Bjorkin (2008) tutkimuksessa osallistujat opettelivat tunnistamaan taiteilijoita maalauksista. Saman taiteilijan maalaukset esitettiin joko peräkkäin tai sekoitettuina muiden taiteilijoiden maalauksiin. Mitä tapahtui?",
    options: [
      "Sekoitettu esitys tuotti paremman tunnistuksen, mutta osallistujat pitivät peräkkäistä parempana",
      "Peräkkäinen esitys tuotti paremman tunnistuksen, ja osallistujat pitivät sitä oikein parempana",
      "Sekoitettu esitys tuotti paremman tunnistuksen, ja osallistujat pitivät sitä oikein parempana",
      "Esitystavat tuottivat yhtä hyvän tunnistuksen, ja osallistujat pitivät niitä yhtä hyvinä",
    ],
    correct: 0,
    explanation:
      "Peräkkäinen esitys tuntui sujuvalta, ja osallistujat pitivät sitä tehokkaampana vielä senkin jälkeen, kun heidän oma testituloksensa oli osoittanut päinvastaista. Tutkimus näyttää, että oppimisen tunne on huono mittari sille, mikä oikeasti tehostaa oppimista.",
    sources: [KORNELL, WEINSTEIN],
  },
  {
    id: "opiskelu-12",
    topic: "opiskelu",
    type: "open",
    level: 3,
    ideas: ["itsensä testaaminen ja testausvaikutus", "vähähyötyiset opiskelutekniikat", "metakognitiivinen harha"],
    prompt:
      "Selitä, miksi itsensä testaaminen parantaa pitkäkestoista muistamista enemmän kuin uudelleen lukeminen, vaikka uudelleen lukeminen voi tuntua tehokkaammalta.",
    modelAnswer:
      "Testi ei vain mittaa osaamista, vaan asian palauttaminen muistista itsessään vahvistaa sen myöhempää muistamista (testausvaikutus). Uudelleen lukemisen hyöty jää usein vähäiseksi ensimmäisen lukukerran jälkeen, ja vaikka se lisää varmuuden tunnetta, muistaminen on viiveellä mitattuna heikompaa kuin testaamisen jälkeen. Testaaminen myös paljastaa, mitä ei vielä osaa.",
    keyPoints: [
      "Asian palauttaminen mieleen muistista vahvistaa itsessään myöhempää muistamista (testausvaikutus)",
      "Uudelleen lukeminen tuo ensimmäisen lukukerran jälkeen vain vähän lisähyötyä",
      "Uudelleen lukeminen lisää varmuuden tunnetta, vaikka muistaminen on viiveellä mitattuna heikompaa",
      "Testaaminen paljastaa, mitä ei vielä osaa",
    ],
    explanation:
      "Roedigerin ja Karpicken (2006) kokeessa toistuva lukeminen voitti viiden minuutin viiveellä, mutta testaaminen voitti selvästi kahden päivän ja viikon viiveellä. Tunne osaamisesta ja todellinen muistaminen erkanivat toisistaan.",
    sources: [ROEDIGER, KARPICKE],
  },
  {
    id: "opiskelu-13",
    topic: "opiskelu",
    type: "open",
    level: 3,
    ideas: ["hajautettu harjoittelu", "itsensä testaaminen ja testausvaikutus", "vähähyötyiset opiskelutekniikat"],
    prompt:
      "Sinulla on kaksi viikkoa aikaa ennen tenttiä. Kuvaile Dunloskyn ym. (2013) tulosten pohjalta, miten järjestäisit lukemisen ja mitä tekniikoita käyttäisit. Perustele valintasi.",
    modelAnswer:
      "Jakaisin opiskelun useille lyhyemmille kerroille koko kahden viikon ajalle sen sijaan, että lukisin kaiken viimeisinä päivinä, ja käyttäisin joka kerralla itsensä testaamista, esimerkiksi vastaisin kysymyksiin ilman muistiinpanoja. Nämä kaksi tekniikkaa saivat katsauksessa korkeimman hyödyllisyysarvion. Uudelleen lukemista ja alleviivausta käyttäisin vähän, koska ne arvioitiin vähähyötyisiksi.",
    keyPoints: [
      "Opiskelu jaetaan useille kerroille koko jaksolle (hajautettu harjoittelu) eikä keskitetä viimeisiin päiviin",
      "Pääasiallisena tekniikkana itsensä testaaminen eli mieleen palauttaminen",
      "Perusteluna se, että nämä kaksi saivat korkeimman hyödyllisyysarvion",
      "Uudelleen lukemista ja alleviivausta vältetään tai niitä käytetään vähän, koska ne ovat vähähyötyisiä",
    ],
    explanation:
      "Hajautettu harjoittelu ja itsensä testaaminen ovat ainoat korkean arvion saaneet tekniikat, ja ne on helppo yhdistää: kun samaan aiheeseen palataan eri päivinä testaamalla itseään, käytössä ovat molemmat.",
    sources: [DUNLOSKY],
  },
  {
    id: "opiskelu-14",
    topic: "opiskelu",
    type: "mc",
    level: 2,
    ideas: ["vähähyötyiset opiskelutekniikat"],
    prompt:
      "Opiskelija valmistautuu tenttiin lukemalla muistiinpanonsa useaan kertaan ja alleviivaamalla niistä tärkeimmät kohdat. Miten Dunloskyn ym. (2013) katsaus arvioi hänen tekniikkansa?",
    options: [
      "Ne saivat matalan arvion, koska ne eivät paranna suoriutumista johdonmukaisesti",
      "Ne saivat korkean arvion, koska useimmat opiskelijat käyttävät niitä menestyksekkäästi",
      "Ne saivat keskitasoisen arvion: niistä on lupaavaa mutta vielä rajallista näyttöä",
      "Alleviivaus sai matalan arvion, mutta uudelleen lukeminen sai korkean arvion",
    ],
    correct: 0,
    explanation:
      "Uudelleen lukeminen ja alleviivaus arvioitiin vähähyötyisiksi: useimmat opiskelijat kertovat käyttävänsä niitä, mutta ne eivät paranna suoriutumista johdonmukaisesti. Kirjoittajat suosittelevat niiden sijaan muita tekniikoita, esimerkiksi itsensä testaamista uudelleen lukemisen asemesta.",
    sources: [DUNLOSKY],
  },
];

export default questions;
