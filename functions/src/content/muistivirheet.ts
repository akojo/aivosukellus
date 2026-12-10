import type { Question } from "./types.js";

const OPENSTAX_8_2 =
  "Spielman, R. M., Jenkins, W. J. & Lovett, M. D. (2020). Psychology 2e, luku 8.2: Parts of the Brain Involved with Memory. OpenStax. https://openstax.org/books/psychology-2e/pages/8-2-parts-of-the-brain-involved-with-memory";
const OPENSTAX_8_3 =
  "Spielman, R. M., Jenkins, W. J. & Lovett, M. D. (2020). Psychology 2e, luku 8.3: Problems with Memory. OpenStax. https://openstax.org/books/psychology-2e/pages/8-3-problems-with-memory";
const MURRE_DROS =
  "Murre, J. M. J. & Dros, J. (2015). Replication and analysis of Ebbinghaus' forgetting curve. PLoS ONE, 10(7), e0120644.";
const SCHACTER_1999 =
  "Schacter, D. L. (1999). The seven sins of memory: Insights from psychology and cognitive neuroscience. American Psychologist, 54(3), 182–203.";
const SQUIRE_2009 = "Squire, L. R. (2009). The legacy of patient H.M. for neuroscience. Neuron, 61(1), 6–9.";
const LOFTUS_2005 =
  "Loftus, E. F. (2005). Planting misinformation in the human mind: A 30-year investigation of the malleability of memory. Learning & Memory, 12(4), 361–366.";
const TALARICO_RUBIN =
  "Talarico, J. M. & Rubin, D. C. (2003). Confidence, not consistency, characterizes flashbulb memories. Psychological Science, 14(5), 455–461.";
const CRAWFORD =
  "Crawford, L., Zou, L. & Loprinzi, P. D. (2019). Oxygenation of the prefrontal cortex during memory interference. Journal of Clinical Medicine, 8(12), 2055.";
const WIXTED_2004 =
  "Wixted, J. T. (2004). The psychology and neuroscience of forgetting. Annual Review of Psychology, 55, 235–269.";
const WIXTED_WELLS =
  "Wixted, J. T. & Wells, G. L. (2017). The relationship between eyewitness confidence and identification accuracy: A new synthesis. Psychological Science in the Public Interest, 18(1), 10–65.";

const questions: Question[] = [
  {
    id: "muistivirheet-01",
    topic: "muistivirheet",
    type: "mc",
    level: 1,
    ideas: ["Ebbinghausin unohtamiskäyrä"],
    prompt: "Miten Hermann Ebbinghaus tutki unohtamista?",
    options: [
      "Hän opetteli itse merkityksettömiä tavuja ja mittasi uudelleenoppimista",
      "Hän näytti silminnäkijöille onnettomuusfilmejä ja kysyi niistä eri viiveillä",
      "Hän vertasi aivovammapotilaiden muistamista ennen vammaa ja sen jälkeen",
      "Hän kysyi suurelta joukolta, mitä he muistivat merkittävästä uutistapahtumasta",
    ],
    correct: 0,
    explanation:
      "Ebbinghaus oli kokeidensa ainoa koehenkilö: hän opetteli tavulistoja ja mittasi eri viiveiden jälkeen, kuinka paljon nopeammin hän oppi ne uudelleen. Hän käytti merkityksettömiä tavuja, koska ne olivat tasalaatuisempia kuin oikeat sanat, ja mittasi muistamista säästömenetelmällä (savings): kuinka suuri osa alkuperäisestä opetteluajasta säästyi, kun lista opeteltiin uudelleen.",
    sources: [OPENSTAX_8_3, MURRE_DROS],
  },
  {
    id: "muistivirheet-02",
    topic: "muistivirheet",
    type: "tf",
    level: 1,
    ideas: ["Ebbinghausin unohtamiskäyrä"],
    prompt:
      "Ebbinghausin unohtamiskäyrän mukaan uusi tieto unohtuu nopeimmin pian oppimisen jälkeen, minkä jälkeen unohtaminen hidastuu ja käyrä tasaantuu.",
    answer: true,
    explanation:
      "Unohtaminen on nopeaa heti oppimisen jälkeen ja hidastuu sitten. Murre ja Dros (2015) toistivat Ebbinghausin kokeen säästömenetelmällä viiveillä 20 minuutista 31 päivään, ja tulokset muistuttivat alkuperäisiä.",
    sources: [OPENSTAX_8_3, MURRE_DROS],
  },
  {
    id: "muistivirheet-03",
    topic: "muistivirheet",
    type: "mc",
    level: 1,
    ideas: ["amnesia ja potilas H.M."],
    prompt:
      "Päävamman saanut henkilö muistaa elämänsä ennen vammaa, mutta ei pysty muodostamaan uusia pysyviä muistoja. Millainen muistihäiriö hänellä on?",
    options: [
      "Anterogradinen amnesia",
      "Retrogradinen amnesia",
      "Proaktiivinen interferenssi",
      "Hajamielisyys (absentmindedness)",
    ],
    correct: 0,
    explanation:
      "Anterogradisessa amnesiassa uusien muistojen muodostaminen vaikeutuu vamman jälkeen, ja yleensä hippokampus on vaurioitunut. Retrogradisessa amnesiassa menetetään vammaa edeltäneitä muistoja. Esimerkiksi potilas H.M. unohti päivittäiset tapahtumat lähes yhtä nopeasti kuin ne tapahtuivat.",
    sources: [OPENSTAX_8_3, SQUIRE_2009],
  },
  {
    id: "muistivirheet-04",
    topic: "muistivirheet",
    type: "tf",
    level: 1,
    ideas: ["salamavalomuisti"],
    prompt:
      "Salamavalomuistot (flashbulb memories) pysyvät ajan kuluessa yhdenmukaisempina kuin arkiset muistot, joten niihin voi luottaa.",
    answer: false,
    explanation:
      "Talarico ja Rubin (2003) kirjasivat opiskelijoiden muistot syyskuun 11. päivän iskuista ja arkisesta tapahtumasta seuraavana päivänä. Molempien muistojen yhdenmukaisuus heikkeni ajan myötä yhtä paljon, mutta vain salamavalomuistoissa eloisuus ja usko muiston paikkansapitävyyteen säilyivät. Salamavalomuistoille on siis ominaista varmuus, ei tarkkuus.",
    sources: [OPENSTAX_8_2, TALARICO_RUBIN],
  },
  {
    id: "muistivirheet-05",
    topic: "muistivirheet",
    type: "match",
    level: 2,
    ideas: ["muistin seitsemän syntiä"],
    prompt: "Yhdistä Schacterin muistin ”seitsemästä synnistä” viisi esimerkkiinsä.",
    pairs: [
      ["Ohimenevyys (transience)", "Kauan sitten luetun kirjan juoni on haalistunut"],
      ["Hajamielisyys (absentmindedness)", "Et muista, minne laitoit puhelimesi"],
      ["Salpautuminen (blocking)", "Tuttu nimi on kielen päällä, mutta ei tule mieleen"],
      ["Väärä attribuutio (misattribution)", "Muistat unessa tapahtuneen asian todellisena"],
      ["Pysyvyys (persistence)", "Nähty onnettomuus palaa mieleen tahtomattasi"],
    ],
    explanation:
      "Schacter jakaa synnit kolmeen ryhmään: unohtaminen (ohimenevyys, hajamielisyys, salpautuminen), vääristymät (väärä attribuutio, johdateltavuus, vinouma) ja tunkeutuvat muistot (pysyvyys). Hänen mukaansa synnit ovat muuten hyödyllisten muistin ominaisuuksien sivutuotteita.",
    sources: [OPENSTAX_8_3, SCHACTER_1999],
  },
  {
    id: "muistivirheet-06",
    topic: "muistivirheet",
    type: "mc",
    level: 2,
    ideas: ["muistin rekonstruktiivisuus ja jälkitieto"],
    prompt:
      "Loftusin ja Palmerin (1974) kokeessa osallistujat katsoivat filmin auto-onnettomuudesta. Osalta kysyttiin, kuinka kovaa autot ajoivat, kun ne ”rysähtivät” (smashed) toisiinsa, osalta verbillä ”osuivat” (hit). Viikkoa myöhemmin kysyttiin, näkivätkö he rikkoutunutta lasia. Mitä tapahtui?",
    options: [
      "”Rysähtivät”-ryhmä arvioi nopeuden suuremmaksi ja muisti useammin olemattomia lasinsiruja",
      "Verbi vaikutti nopeusarvioihin heti, mutta viikkoa myöhemmin ryhmien muistikuvat olivat samanlaiset",
      "Verbi ei vaikuttanut nopeusarvioihin, koska osallistujat olivat nähneet filmin itse",
      "”Osuivat”-ryhmä muisti useammin lasinsiruja, koska neutraali verbi ohjasi huomion yksityiskohtiin",
    ],
    correct: 0,
    explanation:
      "Johdatteleva kysymys muutti sekä nopeusarviota että myöhempää muistikuvaa: ”rysähtivät”-ryhmä ilmoitti viikkoa myöhemmin yli kaksi kertaa todennäköisemmin nähneensä lasinsiruja, vaikka filmissä niitä ei ollut. Tämä on harhaanjohtavan jälkitiedon vaikutus (misinformation effect): tapahtuman jälkeen saatu harhaanjohtava tieto heikentää muistia alkuperäisestä tapahtumasta.",
    sources: [OPENSTAX_8_3, LOFTUS_2005],
  },
  {
    id: "muistivirheet-07",
    topic: "muistivirheet",
    type: "mc",
    level: 2,
    ideas: ["muistin seitsemän syntiä"],
    prompt:
      "Australialainen silminnäkijätutkija Donald Thomson esiintyi suorassa tv-lähetyksessä. Raiskauksen uhri tunnisti hänet myöhemmin tekijäksi, vaikka rikos tapahtui juuri lähetyksen aikana: uhri oli katsonut ohjelmaa hyökkäyksen hetkellä. Mikä Schacterin muistivirheistä on kyseessä?",
    options: [
      "Väärä attribuutio (misattribution): uhri sekoitti, mistä kasvot olivat tuttuja",
      "Johdateltavuus (suggestibility): poliisi johdatteli uhria kysymyksillään",
      "Salpautuminen (blocking): tekijän kasvot olivat tilapäisesti saavuttamattomissa",
      "Ohimenevyys (transience): muisto tekijän kasvoista haalistui ajan myötä",
    ],
    correct: 0,
    explanation:
      "Väärässä attribuutiossa ihminen sekoittaa muistonsa lähteen ja luo väärän muiston itse: uhri liitti tv:ssä näkemänsä kasvot tekijään. Johdateltavuudessa väärä muisto syntyy ulkopuolisen lähteen, kuten johdattelevien kysymysten, vaikutuksesta; Thomsonin tapauksessa sekaannus syntyi uhrin omassa muistissa.",
    sources: [OPENSTAX_8_3, SCHACTER_1999],
  },
  {
    id: "muistivirheet-08",
    topic: "muistivirheet",
    type: "open",
    level: 2,
    ideas: ["amnesia ja potilas H.M."],
    prompt:
      "Mitä eroa on anterogradisella ja retrogradisella amnesialla? Millainen retrogradinen amnesia potilas H.M.:llä oli?",
    modelAnswer:
      "Anterogradisessa amnesiassa uusien muistojen muodostaminen vaikeutuu vamman tai leikkauksen jälkeen, kun taas retrogradisessa amnesiassa menetetään sitä edeltäneitä muistoja. H.M.:n amnesia oli ennen kaikkea anterogradinen. Hänen retrogradinen amnesiansa ulottui muutamiin, myöhempien arvioiden mukaan noin 11 vuoteen ennen leikkausta, mutta kaukaiset muistot, kuten kouluvuosien tapahtumat, säilyivät, ja hän tunnisti ennen leikkausta julkisuudessa olleiden ihmisten kasvot yhtä hyvin kuin verrokit.",
    keyPoints: [
      "Anterogradinen amnesia: uusia muistoja ei pysty muodostamaan vamman jälkeen",
      "Retrogradinen amnesia: vammaa edeltäneet muistot menetetään",
      "H.M.:llä vaikea anterogradinen amnesia",
      "H.M.:n retrogradinen amnesia koski leikkausta edeltäneitä vuosia, kaukaiset muistot säilyivät",
    ],
    explanation:
      "H.M.:n retrogradista amnesiaa arvioitiin aluksi noin kolmen vuoden mittaiseksi ja myöhemmin noin 11 vuoden mittaiseksi. Se, että kaukaiset muistot säilyivät paremmin kuin leikkausta lähellä olleet, viittaa siihen, että ohimolohkon sisäosia tarvitaan muistijäljen vakiintumiseen, mutta ei pysyvästi vanhojen muistojen säilyttämiseen.",
    sources: [OPENSTAX_8_3, SQUIRE_2009],
  },
  {
    id: "muistivirheet-09",
    topic: "muistivirheet",
    type: "mc",
    level: 3,
    ideas: ["retroaktiivinen interferenssi"],
    prompt:
      "Opiskelet tällä viikolla Ebbinghausin unohtamiskäyrää. Ensi viikolla opiskelet Eriksonin kehitysteoriaa, ja sen jälkeen Ebbinghausin työn mieleen palauttaminen vaikeutuu. Mistä on kyse?",
    options: [
      "Retroaktiivisesta interferenssistä: uusi tieto häiritsee vanhan muistamista",
      "Proaktiivisesta interferenssistä: vanha tieto häiritsee uuden muistamista",
      "Koodausvirheestä: Ebbinghausin työ ei alun perinkään tallentunut muistiin",
      "Anterogradisesta amnesiasta: uusien muistojen muodostuminen on heikentynyt",
    ],
    correct: 0,
    explanation:
      "Retroaktiivisessa interferenssissä uusi tieto häiritsee vanhan tiedon muistamista. Proaktiivinen interferenssi toimii toiseen suuntaan: esimerkiksi vanha puhelinnumero tulee mieleen uuden sijaan, tai vuoden vaihduttua kirjoitat vahingossa edellisen vuosiluvun.",
    sources: [OPENSTAX_8_3, CRAWFORD],
  },
  {
    id: "muistivirheet-10",
    topic: "muistivirheet",
    type: "mc",
    level: 3,
    ideas: ["muistin konsolidaatio", "retroaktiivinen interferenssi"],
    prompt:
      "Opettelet sanalistan ja menet heti sen jälkeen nukkumaan. Seuraavana päivänä muistat listan paremmin kuin jos olisit valvonut. Miten Wixted (2004) selittää tämän?",
    options: [
      "Uni suojaa vakiintumattomia muistijälkiä uuden muistinmuodostuksen häiriöltä",
      "Unen aikana unohdetut sanat palautuvat muistiin, koska ohimenevyys pysähtyy",
      "Uni lisää proaktiivista interferenssiä, mikä vahvistaa ennen nukahtamista opittua",
      "Unen aikana sanalista siirtyy sensorisesta muistista lyhytkestoiseen muistiin",
    ],
    correct: 0,
    explanation:
      "Wixtedin mukaan arkista unohtamista selittää paljolti se, että myöhempi henkinen toiminta ja muistinmuodostus häiritsevät vasta muodostuneiden muistojen konsolidaatiota, vaikka häiritsevä toiminta ei muistuttaisi opittua. Tämä selittää, miksi uni (samoin kuin alkoholi ja bentsodiatsepiinit) parantaa juuri opitun listan muistamista.",
    sources: [WIXTED_2004],
  },
  {
    id: "muistivirheet-11",
    topic: "muistivirheet",
    type: "mc",
    level: 3,
    ideas: ["silminnäkijän varmuus"],
    prompt:
      "Raiskauksen uhri Jennifer Thompson valitsi kuvista Ronald Cottonin aluksi epäröiden (”luulen, että tämä on hän”). Poliisi kertoi hänen onnistuneen hyvin, ja oikeudessa hän oli täysin varma. DNA-näyttö osoitti myöhemmin Cottonin syyttömäksi. Mikä johtopäätös on perustelluin?",
    options: [
      "Epävarma ensitunnistus oli varoitusmerkki; myöhempi varmuus kasvoi palautteen myötä",
      "Silminnäkijän varmuus oikeudessa on luotettavin mittari tunnistuksen oikeellisuudesta",
      "Silminnäkijän varmuus ei kerro tunnistuksen oikeellisuudesta ensitunnistuksessakaan",
      "Virhe johtui siitä, että Thompson ei yrittänyt painaa tekijän kasvoja mieleensä",
    ],
    correct: 0,
    explanation:
      "Wixtedin ja Wellsin (2017) mukaan ensimmäinen, saastumaton tunnistus reilussa rivistössä ja ilman tunnistuksen järjestäjän vaikutusta on informatiivinen: varmat ensitunnistukset ovat yllättävän tarkkoja, ja epävarmat ovat virhealttiita. Myöhemmin vahvistavan palautteen myötä kasvanut varmuus ei kerro tarkkuudesta. Siksi suositellaan sokkoutettua tunnistusta, jossa järjestäjä ei tiedä, kuka on epäilty.",
    sources: [OPENSTAX_8_3, WIXTED_WELLS],
  },
  {
    id: "muistivirheet-12",
    topic: "muistivirheet",
    type: "open",
    level: 3,
    ideas: ["muistin seitsemän syntiä"],
    prompt:
      "Miksi salpautuminen (blocking) on eri asia kuin koodausvirhe (encoding failure)? Anna kummastakin esimerkki.",
    modelAnswer:
      "Koodausvirheessä tieto ei ole koskaan tallentunut muistiin, joten sitä ei voi palauttaa mieleen; esimerkiksi useimmat eivät tunnista oikeaa kuvaa tutusta kolikosta, koska kolikon yksityiskohtia ei ole koskaan koodattu, vain sen verran, että sen erottaa muista kolikoista. Salpautumisessa tieto on tallessa, mutta tilapäisesti saavuttamattomissa, kuten silloin, kun tutun näyttelijän nimi on kielen päällä. Salpautunut tieto voi palautua myöhemmin, koodaamatonta tietoa ei.",
    keyPoints: [
      "Koodausvirhe: tietoa ei koskaan tallennettu muistiin",
      "Salpautuminen: tieto on tallessa, mutta tilapäisesti saavuttamattomissa",
      "Esimerkit: kolikon yksityiskohdat (koodausvirhe) ja kielen päällä -ilmiö (salpautuminen)",
    ],
    explanation:
      "Schacter luokittelee salpautumisen unohtamisen muodoksi. Koodausvirhe taas ei ole unohtamista: mitä ei ole koodattu, sitä ei ole koskaan ollut pitkäkestoisessa muistissa.",
    sources: [OPENSTAX_8_3, SCHACTER_1999],
  },
  {
    id: "muistivirheet-13",
    topic: "muistivirheet",
    type: "open",
    level: 2,
    ideas: ["Ebbinghausin unohtamiskäyrä"],
    prompt:
      "Millainen on Ebbinghausin unohtamiskäyrän muoto, ja mitä säästömenetelmällä (savings) mitataan?",
    modelAnswer:
      "Unohtaminen on nopeinta heti oppimisen jälkeen, minkä jälkeen se hidastuu ja käyrä tasaantuu. Säästömenetelmässä lista opetellaan viiveen jälkeen uudelleen, ja muistamista mitataan sillä, kuinka suuri osa alkuperäisestä opetteluajasta säästyy eli kuinka paljon nopeammin lista opitaan toisella kerralla.",
    keyPoints: [
      "Unohtaminen on nopeinta pian oppimisen jälkeen",
      "Sen jälkeen unohtaminen hidastuu ja käyrä tasaantuu",
      "Säästömenetelmä mittaa, kuinka paljon nopeammin aiemmin opittu opitaan uudelleen (säästynyt osuus opetteluajasta)",
    ],
    explanation:
      "Ebbinghaus opetteli itse merkityksettömiä tavulistoja ja mittasi säästöä eri viiveiden jälkeen. Murre ja Dros (2015) toistivat kokeen viiveillä 20 minuutista 31 päivään, ja käyrä muistutti alkuperäistä.",
    sources: [OPENSTAX_8_3, MURRE_DROS],
  },
  {
    id: "muistivirheet-14",
    topic: "muistivirheet",
    type: "mc",
    level: 2,
    ideas: ["salamavalomuisti"],
    prompt:
      "Talarico ja Rubin (2003) kirjasivat opiskelijoiden muistot syyskuun 11. päivän iskuista ja arkisesta tapahtumasta seuraavana päivänä ja kysyivät niistä uudelleen myöhemmin. Mitä he havaitsivat?",
    options: [
      "Kummankin muiston yhdenmukaisuus heikkeni yhtä paljon, mutta vain iskujen muistossa varmuus säilyi",
      "Iskujen muisto säilyi yhdenmukaisena, kun taas arkisen tapahtuman muisto muuttui ajan myötä selvästi",
      "Kummankin muiston yhdenmukaisuus, eloisuus ja usko muiston paikkansapitävyyteen heikkenivät yhtä paljon",
      "Iskujen muisto muuttui nopeammin kuin arkinen muisto, koska voimakas tunne häiritsi koodausta",
    ],
    correct: 0,
    explanation:
      "Yhdenmukaisuus heikkeni molemmissa muistoissa yhtä paljon, mutta vain salamavalomuistoissa eloisuus ja usko muiston paikkansapitävyyteen säilyivät. Salamavalomuistolle on siis ominaista varmuus, ei arkimuistoja parempi tarkkuus.",
    sources: [OPENSTAX_8_2, TALARICO_RUBIN],
  },
  {
    id: "muistivirheet-15",
    topic: "muistivirheet",
    type: "open",
    level: 3,
    ideas: ["salamavalomuisti"],
    prompt:
      "Ystäväsi kertoo muistavansa elävästi, missä hän oli ja mitä teki kuullessaan järkyttävän uutisen vuosia sitten, ja on muistostaan täysin varma. Miksi muistoon ei voi luottaa sen eloisuuden ja varmuuden perusteella?",
    modelAnswer:
      "Kyse on salamavalomuistosta, elävästä muistosta järisyttävästä tapahtumasta. Talaricon ja Rubinin (2003) tutkimuksessa tällaiset muistot muuttuivat ajan myötä yhtä paljon kuin arkiset muistot, mutta niiden eloisuus ja usko niiden paikkansapitävyyteen säilyivät. Salamavalomuistolle on siis ominaista varmuus eikä tarkkuus, joten varmuus ei kerro, pitääkö muisto paikkansa.",
    keyPoints: [
      "Kyseessä on salamavalomuisto: elävä muisto järisyttävästä tapahtumasta",
      "Salamavalomuistot muuttuvat ajan myötä yhtä paljon kuin arkiset muistot",
      "Eloisuus ja varmuus säilyvät, vaikka tarkkuus heikkenee, joten varmuus ei kerro tarkkuudesta",
    ],
    explanation:
      "Salamavalomuistoa erottaa arkimuistosta se, miltä se tuntuu, ei se, kuinka hyvin se pitää paikkansa. Siksi oma varmuus ei ole hyvä mittari tällaisen muiston oikeellisuudelle.",
    sources: [OPENSTAX_8_2, TALARICO_RUBIN],
  },
  {
    id: "muistivirheet-16",
    topic: "muistivirheet",
    type: "match",
    level: 2,
    ideas: ["retroaktiivinen interferenssi", "muistin seitsemän syntiä"],
    prompt: "Yhdistä tilanne ja muistin ilmiö, joka sen selittää.",
    pairs: [
      ["Muutettuasi uuteen osoitteeseen et enää muista vanhaa osoitettasi", "Retroaktiivinen interferenssi"],
      ["Vuoden vaihduttua kirjoitat vahingossa edellisen vuosiluvun", "Proaktiivinen interferenssi"],
      ["Tunnistat tuttavasi, mutta hänen nimensä ei juuri nyt tule mieleesi", "Salpautuminen (blocking)"],
      ["Et tunnista oikeaa kuvaa kolikosta, jota käytät päivittäin", "Koodausvirhe (encoding failure)"],
    ],
    explanation:
      "Retroaktiivisessa interferenssissä uusi tieto häiritsee vanhan muistamista, proaktiivisessa vanha tieto uuden. Salpautumisessa tieto on tallessa mutta tilapäisesti saavuttamattomissa, koodausvirheessä sitä ei ole koskaan tallennettu.",
    sources: [OPENSTAX_8_3, CRAWFORD, SCHACTER_1999],
  },
  {
    id: "muistivirheet-17",
    topic: "muistivirheet",
    type: "open",
    level: 3,
    ideas: ["silminnäkijän varmuus"],
    prompt:
      "Milloin silminnäkijän varmuus kertoo tunnistuksen tarkkuudesta ja milloin ei? Miten tunnistus kannattaa tämän vuoksi järjestää?",
    modelAnswer:
      "Wixtedin ja Wellsin (2017) mukaan ensimmäinen, saastumaton tunnistus, joka tehdään reilussa rivistössä ilman tunnistuksen järjestäjän vaikutusta, on informatiivinen: varmat ensitunnistukset ovat yllättävän tarkkoja ja epävarmat virhealttiita. Myöhemmin esimerkiksi vahvistavan palautteen myötä kasvanut varmuus ei kerro tarkkuudesta. Siksi suositellaan sokkoutettua tunnistusta, jossa järjestäjä ei tiedä, kuka rivistössä on epäilty.",
    keyPoints: [
      "Ensimmäisen, saastumattoman tunnistuksen varmuus kertoo tarkkuudesta: varma on yleensä tarkka, epävarma virhealtis",
      "Myöhemmin, esimerkiksi palautteen myötä, kasvanut varmuus ei kerro tarkkuudesta",
      "Tunnistus järjestetään reilussa rivistössä ilman järjestäjän vaikutusta, esim. sokkoutettuna",
    ],
    explanation:
      "Jennifer Thompsonin tapauksessa epävarma ensitunnistus muuttui poliisin palautteen myötä oikeudessa täydeksi varmuudeksi, vaikka tunnistus oli väärä. Ratkaisevaa on siis varmuus ensimmäisellä kerralla, ei myöhemmin.",
    sources: [OPENSTAX_8_3, WIXTED_WELLS],
  },
];

export default questions;
