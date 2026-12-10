import type { Question } from "./types.js";

const NOTES = "Luentomuistiinpanot";
const WAGEMANS =
  "Wagemans, J., Elder, J. H., Kubovy, M., Palmer, S. E., Peterson, M. A., Singh, M. & von der Heydt, R. (2012). A century of Gestalt psychology in visual perception: I. Perceptual grouping and figure-ground organization. Psychological Bulletin, 138(6), 1172–1217.";
const GOODALE_MILNER =
  "Goodale, M. A. & Milner, A. D. (1992). Separate visual pathways for perception and action. Trends in Neurosciences, 15(1), 20–25.";
const OLSHAUSEN =
  "Olshausen, B. A. & Field, D. J. (2004). Sparse coding of sensory inputs. Current Opinion in Neurobiology, 14(4), 481–487.";
const QUIROGA =
  "Quiroga, R. Q., Reddy, L., Kreiman, G., Koch, C. & Fried, I. (2005). Invariant visual representation by single neurons in the human brain. Nature, 435(7045), 1102–1107.";

const questions: Question[] = [
  {
    id: "havainto-01",
    topic: "havainto",
    type: "mc",
    level: 1,
    ideas: ["aistimisen ja havaitsemisen ero"],
    prompt: "Mikä erottaa havainnon aistimisesta?",
    options: [
      "Havainto on aistitiedon tulkintaa, aistiminen ärsykkeen rekisteröintiä",
      "Havainto tapahtuu silmän reseptoreissa, aistiminen aivokuorella",
      "Aistiminen ja havainto ovat saman asian eri nimiä eri tutkimusperinteissä",
      "Havainto on tiedostamatonta, kun taas aistiminen on tietoista",
    ],
    correct: 0,
    explanation:
      "Aistimisessa reseptorit rekisteröivät ulkoisen ärsykkeen ja muuntavat sen sähkökemialliseksi hermosignaaliksi. Havainto syntyy, kun tätä aistitietoa tulkitaan, tunnistetaan ja jäsennetään.",
    sources: [NOTES],
  },
  {
    id: "havainto-02",
    topic: "havainto",
    type: "match",
    level: 1,
    ideas: ["Helmholtzin konstruktivismi", "Marrin komputationaalinen teoria", "Gibsonin ekologinen teoria", "Neisserin havaintokehä", "ventraalinen ja dorsaalinen näköreitti"],
    prompt: "Yhdistä havaintoteoria ja sen esittäjä.",
    pairs: [
      ["Konstruktivismi: havainto on epäsuoraa ja perustuu päättelyyn", "Helmholtz"],
      ["Komputationaalinen teoria: raakavedos, 2,5-ulotteinen luonnos, 3-ulotteinen kuvaus", "Marr"],
      ["Ekologinen suoran havaitsemisen teoria ja affordanssit", "Gibson"],
      ["Havaintokehä: skeemat ohjaavat havaitsemista", "Neisser"],
      ["Kahden visuaalisen järjestelmän teoria", "Milner ja Goodale"],
    ],
    explanation:
      "Helmholtz (1800-luku) korosti päättelyä, Marr (1982) vaiheittaista laskennallista käsittelyä, Gibson (1966, 1979) suoraa havaitsemista, Neisser (1976) skeemojen ja ympäristön vuorovaikutusta. Milnerin ja Goodalen teoria sovittaa Helmholtzin ja Gibsonin näkemykset yhteen.",
    sources: [NOTES],
  },
  {
    id: "havainto-03",
    topic: "havainto",
    type: "order",
    level: 1,
    ideas: ["Marrin komputationaalinen teoria"],
    prompt: "Järjestä Marrin komputationaalisen teorian tietoesitykset siihen järjestykseen, jossa ne syntyvät havaintoprosessissa.",
    items: [
      "Raakavedos: 2-ulotteinen esitys syötteen voimakkuudesta ja ääriviivoista",
      "2,5-ulotteinen luonnos: pintojen etäisyydet katsojan näkökulmasta",
      "3-ulotteinen, katsojasta riippumaton kuvaus ympäröivästä maailmasta",
    ],
    explanation:
      "Marrin mukaan objektin tietoesitys tarkentuu asteittain: kaksiulotteisesta aistimuksesta kehittyy vaiheittain kolmiulotteinen havainto. Vasta viimeinen vaihe on riippumaton katsojan näkökulmasta.",
    sources: [NOTES],
  },
  {
    id: "havainto-04",
    topic: "havainto",
    type: "tf",
    level: 1,
    ideas: ["Gibsonin ekologinen teoria", "Helmholtzin konstruktivismi"],
    prompt: "Gibsonin mukaan havainto on epäsuoraa ja perustuu päättelyyn puutteellisesta aistitiedosta.",
    answer: false,
    explanation:
      "Tämä on Helmholtzin konstruktivismin näkemys. Gibsonin ekologisen teorian mukaan havainnon muodostamiseen tarvittava tieto on suoraan havaittavissa ympäristöstä ilman päättelyä.",
    sources: [NOTES],
  },
  {
    id: "havainto-05",
    topic: "havainto",
    type: "mc",
    level: 2,
    ideas: ["Gibsonin ekologinen teoria"],
    prompt: "Mitä affordanssi tarkoittaa Gibsonin teoriassa?",
    options: [
      "Toimintamahdollisuutta, jonka esine suoraan tarjoaa havaitsijalle",
      "Muistiin tallennettua mallia, johon havaittua ärsykettä verrataan",
      "Havainnon 2,5-ulotteista luonnosta pintojen syvyyksineen",
      "Päättelyketjua, jolla etäisyys lasketaan useista vihjeistä",
    ],
    correct: 0,
    explanation:
      "Gibsonin mukaan havainnon tarkoitus on edesauttaa yksilön toimintaa ympäristössään, ja esineet ”tarjoavat” suoraan toimintoja, kuten oven kahva avaamista. Mallien vertailu kuuluu malliteoriaan, 2,5-ulotteinen luonnos Marrille ja vihjeistä päättely Helmholtzille.",
    sources: [NOTES],
  },
  {
    id: "havainto-06",
    topic: "havainto",
    type: "mc",
    level: 2,
    ideas: ["Helmholtzin konstruktivismi"],
    prompt: "Miksi havainto Helmholtzin konstruktivismin mukaan edellyttää päättelyä?",
    options: [
      "Aistitieto on vajaata, joten esimerkiksi etäisyys on pääteltävä vihjeistä",
      "Ärsyke sisältää tarvittavan tiedon, ja päättely nopeuttaa havaintoa",
      "Havaitsija liikkuu, ja optinen virtaus kertoo etäisyyden suoraan",
      "Havainto on enemmän kuin osiensa summa, joten osat on yhdistettävä",
    ],
    correct: 0,
    explanation:
      "Helmholtzin mukaan aistitieto on vajaata, joten havainto muodostuu aivojen prosessoinnin ja päättelyn tuloksena. Optinen virtaus ja suora havaitseminen kuuluvat Gibsonin teoriaan, ja ”enemmän kuin osiensa summa” on Gestalt-psykologian ajatus.",
    sources: [NOTES],
  },
  {
    id: "havainto-07",
    topic: "havainto",
    type: "mc",
    level: 2,
    ideas: ["Gestalt-psykologia"],
    prompt: "Näet rivin pisteitä, joiden välit vaihtelevat, ja lähekkäin olevat pisteet näyttävät muodostavan pareja. Mikä Gestalt-psykologian ryhmittelyperiaate tässä toimii?",
    options: ["Läheisyys", "Samankaltaisuus", "Yhteinen kohtalo", "Sulkeutuminen"],
    correct: 0,
    explanation:
      "Läheisyyden periaatteen mukaan lähellä toisiaan olevat osat havaitaan yhteen kuuluviksi. Samankaltaisuus ryhmittelee esimerkiksi samanväriset osat, yhteinen kohtalo samaan suuntaan liikkuvat osat ja sulkeutuminen täydentää vajaan ääriviivan kokonaiseksi muodoksi.",
    sources: [NOTES, WAGEMANS],
  },
  {
    id: "havainto-08",
    topic: "havainto",
    type: "tf",
    level: 2,
    ideas: ["ventraalinen ja dorsaalinen näköreitti"],
    prompt: "Milnerin ja Goodalen mukaan dorsaalinen rata tuottaa tietoisen, katsojan näkökulmasta riippumattoman havainnon kohteen tunnistamista varten.",
    answer: false,
    explanation:
      "Tietoinen, näkökulmasta riippumaton havainto ja kohteiden tunnistus ovat ventraalisen ”mitä”-radan tehtäviä (lähellä Helmholtzin näkemystä). Dorsaalinen rata on ei-tietoinen ja katsojakeskeinen ja ohjaa motorista toimintaa visuaalisen tiedon pohjalta (lähellä Gibsonin näkemystä).",
    sources: [NOTES, GOODALE_MILNER],
  },
  {
    id: "havainto-09",
    topic: "havainto",
    type: "open",
    level: 2,
    ideas: ["Neisserin havaintokehä"],
    prompt: "Kuvaile Neisserin havaintokehä (1976). Miten odotukset ja ympäristö vaikuttavat siinä havaitsemiseen?",
    modelAnswer:
      "Neisserin mukaan havaitseminen on vuorovaikutusta sisäisten mallien ja ympäristön välillä. Havaitsijan skeemat eli odotusten ja kokemusten pohjalta syntyneet sisäiset mallit ohjaavat toimintaa ja ympäristön tutkimista (skeemat → motoriikka → ulkomaailma), joten havainto muodostuu aktiivisesti ylhäältä alas (top-down). Toisaalta ympäristö voi myös itse aktivoida sisäisiä malleja, esimerkiksi toisen ihmisen hymy.",
    keyPoints: [
      "Havaitseminen on kehä tai vuorovaikutus sisäisten prosessien ja ympäristön välillä",
      "Skeemat (odotukset, kokemus) ohjaavat havaitsijan toimintaa ja ympäristön tutkimista: top-down-prosessointi",
      "Ympäristö voi myös aktivoida sisäisiä malleja (esim. hymy)",
    ],
    explanation:
      "Havaintokehässä havaitsija ei ole passiivinen vastaanottaja, vaan odotukset ja kokemus ohjaavat sitä, mitä ympäristöstä etsitään ja huomataan.",
    sources: [NOTES],
  },
  {
    id: "havainto-10",
    topic: "havainto",
    type: "mc",
    level: 3,
    ideas: ["hahmontunnistuksen teoriat"],
    prompt: "Mikä on malliteorian keskeinen ongelma, ja miten rakennepiirreteoria lähestyy tunnistamista toisin?",
    options: [
      "Malliteoria vaatisi äärettömästi malleja; piirreteorian mukaan tunnistetaan ensin peruspiirteitä",
      "Malliteoria ei hyödynnä muistia; piirreteorian mukaan tunnistus perustuu esineiden affordansseihin",
      "Malliteoria olettaa havainnon suoraksi; piirreteorian mukaan tunnistus on tiedostamatonta päättelyä",
      "Malliteoria toimii vain kasvoille; piirreteorian mukaan esineet tunnistetaan niiden käytön kautta",
    ],
    correct: 0,
    explanation:
      "Malliteoriassa ärsykettä verrataan muistiin tallennettuihin malleihin, mutta esineitä ja niiden muotoja on lukemattomia, joten malleja tarvittaisiin ääretön määrä. Rakennepiirreteorian mukaan objektit koostuvat joukosta elementaarisia rakennepiirteitä, jotka tunnistetaan ensin ja joiden yhdistelmät aktivoivat ylemmän tason muistiedustuksia.",
    sources: [NOTES],
  },
  {
    id: "havainto-11",
    topic: "havainto",
    type: "mc",
    level: 3,
    ideas: ["Jennifer Aniston -solut"],
    prompt:
      "Quiroga ym. (2005) löysivät ihmisen ohimolohkon sisäosista hermosoluja, jotka aktivoituivat valikoivasti saman henkilön hyvin erilaisista kuvista ja joskus jopa hänen kirjoitetusta nimestään. Mihin tämä luennolla mainittu ”Jennifer Aniston -solu” -löydös viittaa?",
    options: [
      "Ylimmillä tasoilla tieto voi olla koodattu harvoihin soluihin kuvasta riippumatta",
      "Jokaisen kuvan jokainen pikseli tallennetaan muistiin omaan hermosoluunsa",
      "Kasvot tunnistetaan jo verkkokalvon gangliosoluissa ennen aivokuorta",
      "Ohimolohkon solut reagoivat yksinkertaisiin viivoihin ja reunoihin",
    ],
    correct: 0,
    explanation:
      "Koska solu reagoi samaan henkilöön kuvasta ja jopa nimestä riippumatta, se edustaa kohdetta abstraktisti ja muuttumattomasti eikä yksittäistä kuvaa, ja tunnistamisen ylimmillä tasoilla tieto voi siis olla koodattu harvoihin soluihin. Luennolla ”Jennifer Aniston -solu” esitettiin malliteorian yhteydessä: se havainnollistaa, millainen ylimmän tason muistiedustus voisi olla.",
    sources: [NOTES, QUIROGA],
  },
  {
    id: "havainto-12",
    topic: "havainto",
    type: "open",
    level: 3,
    ideas: ["Helmholtzin konstruktivismi", "Gibsonin ekologinen teoria", "ventraalinen ja dorsaalinen näköreitti"],
    prompt:
      "Vertaa Helmholtzin ja Gibsonin näkemyksiä havainnosta. Miten Milnerin ja Goodalen kahden visuaalisen järjestelmän teoria sovittaa ne yhteen?",
    modelAnswer:
      "Helmholtzin konstruktivismin mukaan ärsykkeen tieto on puutteellista, joten havainto on epäsuoraa ja perustuu aivojen päättelyyn useista vihjeistä. Gibsonin ekologisen teorian mukaan tarvittava tieto on suoraan ympäristössä (esim. pintarakenteen muutokset ja optinen virtaus liikkuessa), ja havainto palvelee toimintaa affordanssien kautta. Milnerin ja Goodalen mukaan molemmat ovat oikeassa eri radoista: ventraalinen ”mitä”-rata tuottaa tietoisen, näkökulmasta riippumattoman havainnon tunnistamista varten (Helmholtz), dorsaalinen ”missä/kuinka”-rata ei-tietoista, katsojakeskeistä tietoa toiminnan ohjaukseen (Gibson).",
    keyPoints: [
      "Helmholtz: aistitieto puutteellista, havainto epäsuoraa ja päättelyyn perustuvaa",
      "Gibson: tieto suoraan ympäristössä ilman prosessointia; havainto palvelee toimintaa (affordanssit)",
      "Ventraalinen rata vastaa Helmholtzin kuvaamaa tietoista tunnistavaa havaintoa",
      "Dorsaalinen rata vastaa Gibsonin kuvaamaa toimintaa ohjaavaa, ei-tietoista havaintoa",
    ],
    explanation:
      "Ristiriitaiset teoriat voivat molemmat pitää paikkansa, koska ne kuvaavat eri näköjärjestelmiä: tunnistamista ja näön ohjaamaa toimintaa.",
    sources: [NOTES, GOODALE_MILNER],
  },
  {
    id: "havainto-13",
    topic: "havainto",
    type: "open",
    level: 3,
    ideas: ["Gestalt-psykologia"],
    prompt:
      "Mitä Gestalt-psykologiassa tarkoitetaan sillä, että havainto on enemmän kuin osiensa summa? Anna esimerkki jostakin ryhmittelyperiaatteesta.",
    modelAnswer:
      "Gestalt-psykologian mukaan havainnossa tapahtuu emergenssiä: kokonaisuudella on ominaisuuksia, joita sen osilla ei yksinään ole, eikä havaintoa siksi voi jakaa erillisiin atomeihin. Aivot ryhmittelevät osia kokonaisuuksiksi tiettyjen periaatteiden mukaan; esimerkiksi läheisyyden periaatteen mukaan lähekkäin olevat osat nähdään yhteen kuuluvina.",
    keyPoints: [
      "Emergenssi: kokonaisuudella on ominaisuuksia, joita osilla ei ole",
      "Havaintoa ei voi jakaa atomeihin eli erillisiin osiin",
      "Yksi ryhmittelyperiaate nimettynä ja selitettynä (esim. läheisyys, samankaltaisuus, yhteinen kohtalo, hyvä jatkuvuus, sulkeutuminen)",
    ],
    explanation:
      "Ryhmittelyperiaatteet, kuten läheisyys, samankaltaisuus, yhteinen kohtalo, hyvä jatkuvuus ja sulkeutuminen, kuvaavat, miten osista muodostuu havaittu kokonaisuus.",
    sources: [NOTES, WAGEMANS],
  },
  {
    id: "havainto-14",
    topic: "havainto",
    type: "open",
    level: 1,
    ideas: ["aistimisen ja havaitsemisen ero"],
    prompt:
      "Kun katsot ystäväsi kasvoja, silmäsi reseptorit reagoivat valoon ja sinä tunnistat, kenet näet. Mikä osa tästä on aistimista ja mikä havaitsemista? Määrittele molemmat.",
    modelAnswer:
      "Aistimista on se, että silmän reseptorit rekisteröivät tiedon ulkoisesta ärsykkeestä, tässä valosta, ja muuttavat sen sähkökemialliseksi hermosignaaliksi. Havaitsemista on se, että tätä aistitietoa tulkitaan, tunnistetaan ja jäsennetään, niin että tunnistat ystäväsi kasvot.",
    keyPoints: [
      "Aistiminen: reseptorit rekisteröivät ulkoisen ärsykkeen (tässä valon)",
      "Aistimisessa ärsyke muutetaan sähkökemialliseksi hermosignaaliksi",
      "Havaitseminen: aistitiedon tulkinta, tunnistus ja jäsennys (tässä kasvojen tunnistaminen)",
    ],
    explanation:
      "Aistiminen tuottaa hermosignaalin, mutta vasta havainnossa aistitieto tulkitaan: kasvojen tunnistaminen on havaitsemista, ei aistimista.",
    sources: [NOTES],
  },
  {
    id: "havainto-15",
    topic: "havainto",
    type: "open",
    level: 3,
    ideas: ["hahmontunnistuksen teoriat"],
    prompt:
      "Tunnistat kirjaimen A, vaikka se on kirjoitettu fontilla, jota et ole ennen nähnyt. Miten malliteoria ja rakennepiirreteoria selittäisivät tunnistamisen, ja mikä malliteorian ongelma tässä tulee esiin?",
    modelAnswer:
      "Malliteorian mukaan ärsykettä verrataan muistiin tallennettuihin malleihin, ja kohde tunnistetaan, jos yhteensopivuus löytyy; uusi kirjainmuoto vaatisi siis oman mallinsa, ja koska esineitä ja muotoja on lukemattomia, malleja tarvittaisiin ääretön määrä. Rakennepiirreteorian mukaan objektit koostuvat elementaarisista rakennepiirteistä, jotka tunnistetaan ensin ja joiden yhdistelmä aktivoi ylemmän tason muistiedustuksen, joten kirjain voidaan tunnistaa sen piirteistä.",
    keyPoints: [
      "Malliteoria: ärsykettä verrataan muistiin tallennettuihin malleihin, ja kohde tunnistetaan, jos yhteensopiva malli löytyy",
      "Malliteorian ongelma: jokainen uusi muoto vaatisi oman mallinsa, joten malleja tarvittaisiin ääretön määrä",
      "Rakennepiirreteoria: uusikin kirjainmuoto tunnistuu, koska sen elementaariset rakennepiirteet aktivoivat ylemmän tason muistiedustuksen",
    ],
    explanation:
      "Malliteoria tarvitsee valmiin mallin jokaiselle muodolle, kun taas rakennepiirreteoriassa tunnistus etenee piirteistä ylemmän tason muistiedustuksiin.",
    sources: [NOTES],
  },
  {
    id: "havainto-16",
    topic: "havainto",
    type: "open",
    level: 3,
    ideas: ["Jennifer Aniston -solut", "populaatio- ja harva koodaus"],
    prompt:
      "Jos tieto olisi koodattu hajautetusti, millaista hermosolujen aktiivisuutta odottaisit henkilön tunnistamisessa, ja miten Quirogan ym. (2005) löydös poikkeaa siitä?",
    modelAnswer:
      "Hajautetussa koodauksessa tieto on koko solupopulaation aktivaatiokuviossa, joten henkilön tunnistaminen näkyisi monen solun yhteisenä aktivaatiokuviona eikä yksittäisen solun valikoivana vasteena. Quiroga ym. löysivät kuitenkin ohimolohkon sisäosista yksittäisiä soluja, jotka aktivoituivat valikoivasti saman henkilön hyvin erilaisista kuvista ja joskus jopa hänen kirjoitetusta nimestään. Löydös sopii paremmin harvaan koodaukseen, jossa tieto on harvojen, äärimmillään yksittäisten solujen aktiivisuudessa.",
    keyPoints: [
      "Hajautettu koodaus: henkilö olisi edustettuna monen solun yhteisessä aktivaatiokuviossa eikä yksittäisessä solussa",
      "Quiroga ym.: yksittäiset ohimolohkon solut aktivoituivat valikoivasti saman henkilön eri kuvista, joskus nimestäkin",
      "Löydös sopii harvaan koodaukseen: tieto voi olla harvojen, äärimmillään yksittäisten solujen aktiivisuudessa",
    ],
    explanation:
      "Hajautetussa koodauksessa sama tieto on jakautunut monen solun yhteiseen toimintaan, joten yksittäinen solu ei edustaisi henkilöä. Solu, joka reagoi samaan henkilöön kuvasta ja nimestä riippumatta, on siksi harvan koodauksen mukainen löydös: ylimmillä tasoilla tieto voi olla koodattu harvoihin soluihin.",
    sources: [NOTES, QUIROGA, OLSHAUSEN],
  },
];

export default questions;
