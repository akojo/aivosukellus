import type { Question } from "./types.js";

const NOTES = "Luentomuistiinpanot";
const OPENSTAX_8_1 =
  "Spielman, R. M., Jenkins, W. J. & Lovett, M. D. (2020). Psychology 2e, luku 8.1: How Memory Functions. OpenStax. https://openstax.org/books/psychology-2e/pages/8-1-how-memory-functions";
const OPENSTAX_8_3 =
  "Spielman, R. M., Jenkins, W. J. & Lovett, M. D. (2020). Psychology 2e, luku 8.3: Problems with Memory. OpenStax. https://openstax.org/books/psychology-2e/pages/8-3-problems-with-memory";
const MOSCOVITCH =
  "Moscovitch, M., Cabeza, R., Winocur, G. & Nadel, L. (2016). Episodic memory and beyond: The hippocampus and neocortex in transformation. Annual Review of Psychology, 67, 105–134.";
const BUZSAKI =
  "Buzsáki, G. (2015). Hippocampal sharp wave-ripple: A cognitive biomarker for episodic memory and planning. Hippocampus, 25(10), 1073–1188.";
const OKEEFE_RECCE =
  "O'Keefe, J. & Recce, M. L. (1993). Phase relationship between hippocampal place units and the EEG theta rhythm. Hippocampus, 3(3), 317–330.";
const STAUDIGL_HANSLMAYR =
  "Staudigl, T. & Hanslmayr, S. (2019). Reactivation of neural patterns during memory reinstatement supports encoding specificity. Cognitive Neuroscience, 10(4), 175–185.";
const JUNG =
  "Jung, J. H., Wang, Y., Mocle, A. J., Zhang, T., Köhler, S., Frankland, P. W. & Josselyn, S. A. (2023). Examining the engram encoding specificity hypothesis in mice. Neuron, 111(11), 1830–1845.";
const LOFTUS_2017 = "Loftus, E. F. (2017). Eavesdropping on memory. Annual Review of Psychology, 68, 1–18.";
const PATIHIS =
  "Patihis, L., Frenda, S. J., LePort, A. K. R., Petersen, N., Nichols, R. M., Stark, C. E. L., McGaugh, J. L. & Loftus, E. F. (2013). False memories in highly superior autobiographical memory individuals. PNAS, 110(52), 20947–20952.";
const SQUIRE_2004 =
  "Squire, L. R. (2004). Memory systems of the brain: a brief history and current perspective. Neurobiology of Learning and Memory, 82(3), 171–177.";
const SQUIRE_2009 = "Squire, L. R. (2009). The legacy of patient H.M. for neuroscience. Neuron, 61(1), 6–9.";
const OPENSTAX_10_4 =
  "Spielman, R. M., Jenkins, W. J. & Lovett, M. D. (2020). Psychology 2e, luku 10.4: Emotion. OpenStax. https://openstax.org/books/psychology-2e/pages/10-4-emotion";
const CORKIN =
  "Corkin, S., Amaral, D. G., González, R. G., Johnson, K. A. & Hyman, B. T. (1997). H. M.'s medial temporal lobe lesion: findings from magnetic resonance imaging. Journal of Neuroscience, 17(10), 3964–3979.";

const questions: Question[] = [
  {
    id: "pitkakestoinen-muisti-01",
    topic: "pitkakestoinen-muisti",
    type: "mc",
    level: 1,
    ideas: ["muistin hajautuneisuus ja assosiatiivisuus", "muistin rekonstruktiivisuus ja jälkitieto"],
    prompt: "Mitkä kaksi ominaispiirrettä kuvaavat pitkäkestoista muistia?",
    options: [
      "Se on assosiatiivinen ja rekonstruktiivinen",
      "Se on kapasiteetiltaan rajattu ja nopeasti haihtuva",
      "Se on tarkka ja muuttumaton kuin videotallenne",
      "Se on aistisidonnainen ja hetkellinen",
    ],
    correct: 0,
    explanation:
      "Pitkäkestoinen muisti on assosiatiivinen, eli asiat tallentuvat ja palautuvat mieleen toisiinsa liittyneinä, ja rekonstruktiivinen, eli muisto kootaan mieleen palautettaessa uudelleen eikä toisteta valmiina tallenteena. Rajattu kapasiteetti ja nopea haihtuminen kuvaavat työmuistia, aistisidonnaisuus ja hetkellisyys sensorista muistia.",
    sources: [NOTES],
  },
  {
    id: "pitkakestoinen-muisti-02",
    topic: "pitkakestoinen-muisti",
    type: "tf",
    level: 1,
    ideas: ["muistin hajautuneisuus ja assosiatiivisuus"],
    prompt: "Muistijälki tallentuu yhteen tarkasti rajattuun kohtaan aivokuorella.",
    answer: false,
    explanation:
      "Muistijälki tallentuu hajautettuihin hermoverkkoihin. Episodinen muistijälki on hippokampuksen ja aivokuoren hermosolujen toisiinsa sitoutunut kokonaisuus, ja hippokampuksen ja aivokuoren värähtelyt tukevat sen muodostumista.",
    sources: [NOTES, MOSCOVITCH],
  },
  {
    id: "pitkakestoinen-muisti-03",
    topic: "pitkakestoinen-muisti",
    type: "mc",
    level: 1,
    ideas: ["pitkäkestoisen muistin järjestelmät"],
    prompt: "Mikä seuraavista on episodinen muistijälki?",
    options: [
      "Muisto omien ylioppilasjuhliesi tapahtumista",
      "Tieto siitä, mikä on lämpötilan mittayksikkö",
      "Taito ajaa polkupyörällä ilman käsiä",
      "Tieto siitä, että Helsinki on Suomen pääkaupunki",
    ],
    correct: 0,
    explanation:
      "Episodisen muistijäljen sisältö on sidottu siihen aikaan ja paikkaan, jossa se muodostui, ja se sisältää eri aistien välittämää tietoa sekä ulkoisista että sisäisistä tapahtumista. Lämpötilan mittayksikön kaltaisessa tiedossa ajalla ja paikalla ei ole väliä.",
    sources: [NOTES],
  },
  {
    id: "pitkakestoinen-muisti-04",
    topic: "pitkakestoinen-muisti",
    type: "match",
    level: 1,
    ideas: ["hippokampuksen osaprosessimalli", "paikkasolut ja vaiheprekessio"],
    prompt: "Yhdistä rakenne tai solutyyppi ja sen tehtävä episodisessa muistissa.",
    pairs: [
      ["Entorinaalinen aivokuori", "Välittää syötteen aivokuorelta hippokampukseen"],
      ["Pykäläpoimu (gyrus dentatus)", "Harva koodaus: kuhunkin muistijälkeen vain harvat solut"],
      ["Paikkasolut", "Laukeavat, kun yksilö on tietyssä paikassa"],
      ["Hippokampus osaprosessimallissa", "Hakemisto aivokuoren hajautettuun muistijälkeen"],
    ],
    explanation:
      "Entorinaalinen aivokuori on hippokampuksen pääasiallinen syöteportti: hippokampuksen sisällä trisynaptinen silmukka kulkee siitä pykäläpoimuun, CA3-alueelle ja edelleen CA1-alueelle. Hippokampuksen tuottamaa tietoa vastaanottavat muun muassa etuotsalohkon keskiosat. Pykäläpoimun harva koodaus erottaa samankaltaiset tapahtumat toisistaan, ja hippokampuksen edustus osoittaa aivokuorelle hajautettuihin muistijäljen osiin.",
    sources: [NOTES, MOSCOVITCH, OKEEFE_RECCE],
  },
  {
    id: "pitkakestoinen-muisti-05",
    topic: "pitkakestoinen-muisti",
    type: "mc",
    level: 1,
    ideas: ["pitkäkestoisen muistin järjestelmät"],
    prompt:
      "Mikä on keskeinen ero deklaratiivisen (eksplisiittisen) ja nondeklaratiivisen (implisiittisen) muistin välillä?",
    options: [
      "Deklaratiivinen muisti on tietoisesti mieleen palautettavissa, nondeklaratiivinen ei",
      "Deklaratiivinen muisti on lyhytkestoista, nondeklaratiivinen pitkäkestoista",
      "Deklaratiivinen muisti koskee taitoja, nondeklaratiivinen faktoja ja tapahtumia",
      "Deklaratiivinen muisti on pikkuaivoissa, nondeklaratiivinen hippokampuksessa",
    ],
    correct: 0,
    explanation:
      "Deklaratiivinen muisti on tietoista tietoa faktoista ja tapahtumista. Nondeklaratiivinen muisti on kattotermi järjestelmille, jotka tukevat esimerkiksi taitojen ja tapojen oppimista, yksinkertaista ehdollistumista, tunneoppimista ja virittämistä (priming). Deklaratiivinen muisti nojaa hippokampukseen ja sen lähirakenteisiin, kun taas esimerkiksi pikkuaivot ja mantelitumake tukevat muita muistijärjestelmiä.",
    sources: [SQUIRE_2004, SQUIRE_2009, OPENSTAX_8_1],
  },
  {
    id: "pitkakestoinen-muisti-06",
    topic: "pitkakestoinen-muisti",
    type: "mc",
    level: 2,
    ideas: ["koodausspesifisyyden periaate"],
    prompt:
      "Opettelet sanalistan kuuntelemalla sen. Mitä koodausspesifisyyden periaate (encoding specificity principle) ennustaa muistamisesta?",
    options: [
      "Muistat parhaiten, kun sanat esitetään testissä myös kuultuina",
      "Muistat parhaiten, kun testitilanne poikkeaa oppimistilanteesta paljon",
      "Oppimis- ja testitilanteen samankaltaisuus ei vaikuta muistamiseen",
      "Muistat parhaiten, kun sanat esitetään testissä kirjoitettuina",
    ],
    correct: 0,
    explanation:
      "Periaatteen mukaan muisti palautuu parhaiten vihjeillä, jotka ovat päällekkäisiä oppimistilanteen kanssa. Staudiglin ja Hanslmayrin (2019) kokeessa muistaminen oli parempaa, kun koodaus ja mieleenpalautus tapahtuivat samassa aistimodaliteetissa; hermostotasolla vihje aktivoi uudelleen koodauksen aikaisia aktivaatiomalleja.",
    sources: [NOTES, STAUDIGL_HANSLMAYR, JUNG],
  },
  {
    id: "pitkakestoinen-muisti-07",
    topic: "pitkakestoinen-muisti",
    type: "mc",
    level: 2,
    ideas: ["paikkasolut ja vaiheprekessio"],
    prompt:
      "Rotan hippokampuksen paikkasolu laukeaa, kun rotta kulkee solun reviirin (paikkakentän) läpi. Miten laukeamisen ajoitus suhteessa theta-rytmiin muuttuu matkan aikana?",
    options: [
      "Laukeaminen siirtyy yhä aiempaan theta-vaiheeseen reviirillä edetessä",
      "Laukeaminen siirtyy yhä myöhäisempään theta-vaiheeseen reviirillä edetessä",
      "Laukeaminen pysyy samassa theta-jakson vaiheessa",
      "Laukeaminen vaihtelee satunnaisesti theta-vaiheesta riippumatta",
    ],
    correct: 0,
    explanation:
      "Tätä kutsutaan vaiheprekessioksi (phase precession). O'Keefen ja Reccen (1993) mukaan laukeaminen alkaa tietyssä vaiheessa, kun rotta tulee reviirille, ja siirtyy sitten järjestelmällisesti aiemmaksi jokaisella theta-jaksolla. Vaihe kertoo paikasta, joten se tarkentaa paikan koodausta laukaisutiheyden lisäksi.",
    sources: [NOTES, OKEEFE_RECCE],
  },
  {
    id: "pitkakestoinen-muisti-08",
    topic: "pitkakestoinen-muisti",
    type: "open",
    level: 2,
    ideas: ["muistin rekonstruktiivisuus ja jälkitieto"],
    prompt:
      "Mitä tarkoittaa, että pitkäkestoinen muisti on rekonstruktiivinen? Mitä Elizabeth Loftusin tutkimukset kertovat tästä?",
    modelAnswer:
      "Muistoa ei toisteta valmiina tallenteena, vaan se kootaan uudelleen joka kerta, kun se palautetaan mieleen. Loftusin tutkimusten mukaan tapahtumasta jälkikäteen saatu tai ehdotettu tieto voi sulautua muistoon niin, että todellinen tapahtuma ja siitä myöhemmin kuultu kietoutuvat yhteen; tämä voi vääristää muistoa, lisätä siihen yksityiskohtia tai tuottaa kokonaan keksityn muiston. Siksi yksityiskohtainen, varma ja tunnepitoinen muisto ei välttämättä ole totta.",
    keyPoints: [
      "Muisto kootaan mieleenpalautuksessa uudelleen, sitä ei toisteta muuttumattomana",
      "Jälkikäteen saatu tai ehdotettu tieto voi sulautua muistoon",
      "Seurauksena voi olla vääristynyt tai kokonaan keksitty muisto",
      "Yksityiskohtaisuus, varmuus tai tunnepitoisuus ei takaa muiston paikkansapitävyyttä",
    ],
    explanation:
      "Loftusin (2017) mukaan ehdotettu tieto voi kietoutua tapahtuman muistoon erottamattomasti. Patihis ym. (2013) havaitsivat, että poikkeuksellisen hyvän omaelämäkerrallisen muistin omaavatkin ihmiset tuottavat vääriä muistoja, mikä viittaa siihen, että rekonstruktio on episodisen muistamisen perusominaisuus.",
    sources: [NOTES, LOFTUS_2017, PATIHIS],
  },
  {
    id: "pitkakestoinen-muisti-09",
    topic: "pitkakestoinen-muisti",
    type: "open",
    level: 2,
    ideas: ["muistin konsolidaatio"],
    prompt: "Miten hippokampuksen toiminta levon ja unen aikana voi tukea uusien muistijälkien vakiintumista?",
    modelAnswer:
      "Levossa ja NREM-unessa hippokampuksessa esiintyy voimakkaita, synkronisia aktivaatiopurskeita (sharp-wave ripples). Niiden aikana valveilla syntyneet hermosolujen laukeamissarjat toistuvat tiivistetyssä muodossa. Purskeet vaikuttavat laajalti myös aivokuorella ja siirtävät hippokampuksen tiivistämää edustusta hajautettuihin verkkoihin, mikä tukee konsolidaatiota; purskeiden valikoiva häiritseminen heikentää muistia.",
    keyPoints: [
      "Levossa ja NREM-unessa esiintyy hippokampuksen aktivaatiopurskeita (sharp-wave ripples)",
      "Valveilla syntyneet solujen laukeamissarjat toistuvat niiden aikana tiivistetyssä muodossa",
      "Purskeet vaikuttavat myös aivokuorella ja tukevat muistijäljen siirtymistä hajautettuihin verkkoihin (konsolidaatio)",
      "Purskeiden häiritseminen heikentää muistia",
    ],
    explanation:
      "Buzsákin (2015) mukaan nämä purskeet ovat nisäkkäiden aivojen synkronisin populaatiotoiminta, ja niiden aikana tapahtuva toisto tukee muistin konsolidaatiota. Kertaus on siis osaltaan käynnissä silloinkin, kun lepäämme.",
    sources: [NOTES, BUZSAKI],
  },
  {
    id: "pitkakestoinen-muisti-10",
    topic: "pitkakestoinen-muisti",
    type: "mc",
    level: 3,
    ideas: ["hippokampuksen osaprosessimalli"],
    prompt:
      "Kävit samassa kahvilassa kahtena päivänä peräkkäin ja muistat silti erikseen, mitä kumpanakin päivänä tapahtui. Mikä selittää tämän osaprosessimallin mukaan?",
    options: [
      "Pykäläpoimun harva koodaus, joka erottaa samankaltaiset tapahtumat",
      "Hahmon täydentyminen, jossa osittainen vihje aktivoi koko muistijäljen",
      "Yksi hippokampuksen solu, joka tallentaa käynnit aikajärjestyksessä",
      "Pikkuaivot, jotka tallentavat käynnit proseduraalisina muistoina",
    ],
    correct: 0,
    explanation:
      "Pykäläpoimussa kuhunkin muistijälkeen osallistuu vain harvoja soluja. Tämä harva koodaus tuottaa erilliset muistijäljet tapahtumille, joilla on paljon yhteisiä piirteitä (hahmojen erottelu, pattern separation). Hahmon täydentyminen (pattern completion) on päinvastainen prosessi: se palauttaa koko muistijäljen osittaisesta vihjeestä.",
    sources: [NOTES, MOSCOVITCH],
  },
  {
    id: "pitkakestoinen-muisti-11",
    topic: "pitkakestoinen-muisti",
    type: "mc",
    level: 3,
    ideas: ["hippokampuksen osaprosessimalli"],
    prompt:
      "Kuulet kappaleen, joka soi ensitreffeilläsi, ja koko ilta palaa mieleen yksityiskohtineen. Miten osaprosessimalli selittää tämän?",
    options: [
      "Vihje aktivoi hippokampuksen hakemiston ja sen kautta koko muistijäljen",
      "Koko muisto oli tallessa yhdessä hippokampuksen solussa, joka laukesi vihjeestä",
      "Kappale aktivoi pykäläpoimun harvan koodauksen, joka erottaa illan muista",
      "Muisto oli säilynyt työmuistissa ja nousi kappaleen myötä tietoisuuteen",
    ],
    correct: 0,
    explanation:
      "Mallin mukaan muistijäljen sisältö on hajautettu aivokuorelle, ja hippokampuksen edustus toimii hakemistona, joka osoittaa sen osiin. Osittainen vihje aktivoi hakemiston, ja se puolestaan aktivoi uudelleen aivokuoren muistijäljet, jolloin koko muisto palautuu.",
    sources: [NOTES, MOSCOVITCH],
  },
  {
    id: "pitkakestoinen-muisti-12",
    topic: "pitkakestoinen-muisti",
    type: "mc",
    level: 3,
    ideas: ["amnesia ja potilas H.M.", "pitkäkestoisen muistin järjestelmät"],
    prompt:
      "Potilas H.M.:ltä poistettiin epilepsian hoitamiseksi molempien ohimolohkojen sisäosia, mukaan lukien osia hippokampuksista. Mikä seuraavista onnistui häneltä leikkauksen jälkeen?",
    options: [
      "Hän oppi piirtämään peilin kautta ja säilytti taidon päivien ajan",
      "Hän muisti päivän tapahtumat yhtä hyvin kuin terveet verrokit",
      "Hän tunnisti leikkauksen jälkeen julkisuuteen nousseiden kasvot normaalisti",
      "Hän oppi uusia, tietoisesti mieleen palautettavia faktoja normaalisti",
    ],
    correct: 0,
    explanation:
      "H.M. unohti päivittäiset tapahtumat lähes yhtä nopeasti kuin ne tapahtuivat, ja leikkauksen jälkeisten julkisuuden henkilöiden kasvojen tunnistaminen oli vakavasti heikentynyt. Peilipiirtämisen taito kuitenkin opittiin ja säilyi, mikä osoitti, että muistia on useampaa lajia: taidot eivät riipu ohimolohkon sisäosista samalla tavalla kuin deklaratiivinen muisti.",
    sources: [SQUIRE_2009, CORKIN, OPENSTAX_8_3],
  },
  {
    id: "pitkakestoinen-muisti-13",
    topic: "pitkakestoinen-muisti",
    type: "open",
    level: 3,
    ideas: ["hippokampuksen osaprosessimalli", "hippokampus", "amnesia ja potilas H.M."],
    prompt:
      "Osaprosessimallin mukaan episodinen muistijälki koostuu hippokampuksen osasta ja aivokuorelle hajautetusta verkostosta. Miksi laaja molemminpuolinen hippokampusvaurio heikentää erityisesti episodisia muistoja?",
    modelAnswer:
      "Muistijäljen sisältö, kuten havainnon ja tunteiden yksityiskohdat, on hajautettu aivokuorelle, ja hippokampuksen harvoin koodattu edustus sitoo nämä osat yhteen ja osoittaa niihin kuin hakemisto. Mieleen palautettaessa vihje aktivoi hippokampuksen edustuksen, joka aktivoi aivokuoren osat. Jos hippokampus on laajasti vaurioitunut, uusia episodisia muistijälkiä ei voi sitoa eikä palauttaa yhtenäisinä, joten seurauksena on laaja anterogradinen amnesia. Eniten kärsivät tapahtumien yksityiskohdat, kun taas yleinen ja semanttinen tieto säilyy suhteellisesti paremmin, varsinkin rajatummissa vaurioissa.",
    keyPoints: [
      "Muistijäljen sisältö on hajautettu aivokuorelle; hippokampus sitoo osat yhteen ja toimii hakemistona",
      "Mieleenpalautuksessa hippokampuksen edustus aktivoi aivokuoren osat uudelleen",
      "Laaja hippokampusvaurio aiheuttaa anterogradisen amnesian episodisille muistoille",
      "Yksityiskohdat kärsivät eniten, yleinen ja semanttinen tieto säilyy suhteellisesti paremmin",
    ],
    explanation:
      "Aivokuoren ja hippokampuksen vaurioilla on erilaiset vaikutukset. Osaprosessimallissa (Moscovitch ym., 2016) aivokuoren osat edustavat muiston sisältöä, ja hippokampus sitoo ne yhteen ja osoittaa niihin.",
    sources: [NOTES, MOSCOVITCH],
  },
  {
    id: "pitkakestoinen-muisti-14",
    topic: "pitkakestoinen-muisti",
    type: "mc",
    level: 2,
    ideas: ["käsittelyn tasot"],
    prompt:
      "Craikin ja Tulvingin (1975) kokeissa sanoja käsiteltiin kysymysten avulla eri tavoin: kysyttiin kirjasintyypistä, riimistä tai merkityksestä. Mitkä sanat muistettiin odottamattomassa muistitestissä parhaiten?",
    options: [
      "Sanat, joiden merkitystä oli pohdittu (semanttinen koodaus)",
      "Sanat, joiden riimiä oli pohdittu (akustinen koodaus)",
      "Sanat, joiden kirjasintyyppiä oli tarkasteltu (visuaalinen koodaus)",
      "Ryhmien välillä ei ollut eroa, koska jokainen sana esitettiin kerran",
    ],
    correct: 0,
    explanation:
      "Semanttinen koodaus on syvempää käsittelyä kuin pinnallinen visuaalinen tai akustinen koodaus. Tulos tukee Craikin ja Lockhartin (1972) käsittelyn tasojen (levels of processing) ajatusta: mitä syvällisemmin asiaa käsittelee, sitä paremmin sen muistaa. Erityisen hyvin muistetaan itseen liittyvä tieto (itseen viittaamisen vaikutus, self-reference effect).",
    sources: [OPENSTAX_8_1],
  },
  {
    id: "pitkakestoinen-muisti-15",
    topic: "pitkakestoinen-muisti",
    type: "match",
    level: 1,
    ideas: [
      "muistin hajautuneisuus ja assosiatiivisuus",
      "muistin rekonstruktiivisuus ja jälkitieto",
      "pitkäkestoisen muistin järjestelmät",
    ],
    prompt: "Yhdistä pitkäkestoista muistia ja muistijälkeä kuvaava käsite ja sen merkitys.",
    pairs: [
      ["Assosiatiivisuus", "Asiat tallentuvat ja palautuvat mieleen toisiinsa liittyneinä"],
      ["Rekonstruktiivisuus", "Muisto kootaan uudelleen joka kerta, kun se palautetaan mieleen"],
      ["Hajautuneisuus", "Muistijälki tallentuu laajoihin hermoverkkoihin eikä yhteen kohtaan"],
      ["Episodinen muistijälki", "Muistijälki, jonka sisältö on sidottu aikaan ja paikkaan, jossa se muodostui"],
    ],
    explanation:
      "Pitkäkestoisen muistin kaksi ominaispiirrettä ovat assosiatiivisuus ja rekonstruktiivisuus. Muistijälki tallentuu hajautettuihin hermoverkkoihin. Episodisen muistijäljen sisältö on sidottu aikaan ja paikkaan, jossa se muodostui; esimerkiksi tiedossa lämpötilan mittayksiköstä ajalla ja paikalla ei ole väliä.",
    sources: [NOTES],
  },
  {
    id: "pitkakestoinen-muisti-16",
    topic: "pitkakestoinen-muisti",
    type: "open",
    level: 2,
    ideas: ["pitkäkestoisen muistin järjestelmät"],
    prompt:
      "Mitä eroa on deklaratiivisella (eksplisiittisellä) ja nondeklaratiivisella (implisiittisellä) muistilla? Anna kummastakin esimerkki.",
    modelAnswer:
      "Deklaratiivinen muisti on tietoisesti mieleen palautettavaa tietoa faktoista ja tapahtumista, esimerkiksi tieto siitä, että Helsinki on Suomen pääkaupunki, tai muisto omista ylioppilasjuhlista. Nondeklaratiivinen muisti ei ole tietoisesti mieleen palautettavissa; se on kattotermi järjestelmille, jotka tukevat esimerkiksi taitojen ja tapojen oppimista, yksinkertaista ehdollistumista, tunneoppimista ja virittämistä (priming), kuten pyöräilytaitoa. Deklaratiivinen muisti nojaa hippokampukseen ja sen lähirakenteisiin.",
    keyPoints: [
      "Deklaratiivinen muisti on tietoisesti mieleen palautettavaa tietoa faktoista ja tapahtumista",
      "Nondeklaratiivinen muisti ei ole tietoisesti palautettavissa; se kattaa esim. taidot ja tavat, ehdollistumisen, tunneoppimisen ja virittämisen",
      "Oikeat esimerkit kummastakin (esim. fakta tai tapahtuma vs. pyöräilytaito)",
    ],
    explanation:
      "Jaon tueksi H.M. oppi peilipiirtämisen taidon, vaikka ei muistanut päivän tapahtumia: taidot eivät riipu ohimolohkon sisäosista samalla tavalla kuin deklaratiivinen muisti.",
    sources: [SQUIRE_2004, SQUIRE_2009, OPENSTAX_8_1],
  },
  {
    id: "pitkakestoinen-muisti-17",
    topic: "pitkakestoinen-muisti",
    type: "open",
    level: 2,
    ideas: ["koodausspesifisyyden periaate"],
    prompt:
      "Mitä koodausspesifisyyden periaate (encoding specificity principle) tarkoittaa? Mitä hermostossa tapahtuu, kun mieleenpalautuksen vihje vastaa oppimistilannetta?",
    modelAnswer:
      "Periaatteen mukaan muisti palautuu parhaiten vihjeillä, jotka ovat päällekkäisiä oppimistilanteen kanssa. Esimerkiksi Staudiglin ja Hanslmayrin (2019) kokeessa muistaminen oli parempaa, kun koodaus ja mieleenpalautus tapahtuivat samassa aistimodaliteetissa. Hermostotasolla oppimistilannetta vastaava vihje aktivoi uudelleen koodauksen aikaisia aktivaatiomalleja.",
    keyPoints: [
      "Muisti palautuu parhaiten vihjeillä, jotka vastaavat oppimistilannetta",
      "Esimerkiksi sama aistimodaliteetti oppimisessa ja mieleenpalautuksessa parantaa muistamista",
      "Vihje aktivoi uudelleen koodauksen aikaisia hermoston aktivaatiomalleja",
    ],
    explanation:
      "Koodaus ja mieleenpalautus eivät ole toisistaan riippumattomia: palautus onnistuu sitä paremmin, mitä enemmän sen aikainen aktivaatio muistuttaa oppimisen aikaista.",
    sources: [NOTES, STAUDIGL_HANSLMAYR],
  },
  {
    id: "pitkakestoinen-muisti-18",
    topic: "pitkakestoinen-muisti",
    type: "mc",
    level: 1,
    ideas: ["hippokampus"],
    prompt:
      "Mikä aivorakenne on erityisen tärkeä episodisten muistijälkien muodostumiselle?",
    options: ["Hippokampus", "Mantelitumake", "Hypotalamus", "Talamus"],
    correct: 0,
    explanation:
      "Hippokampus sitoo aivokuorelle hajautetun episodisen muistijäljen osat yhteen. Mantelitumake käsittelee tunnetietoa, erityisesti pelkoa, hypotalamus käynnistää tunnereaktion sympaattisen aktivaation ja talamus välittää aistitietoa.",
    sources: [NOTES, MOSCOVITCH, OPENSTAX_10_4],
  },
  {
    id: "pitkakestoinen-muisti-19",
    topic: "pitkakestoinen-muisti",
    type: "open",
    level: 3,
    ideas: ["käsittelyn tasot"],
    prompt:
      "Kaksi opiskelijaa käy läpi saman sanalistan. Toinen tarkistaa jokaisesta sanasta, onko se kirjoitettu isoin vai pienin kirjaimin; toinen pohtii jokaisen sanan merkitystä ja sitä, liittyykö se hänen omaan elämäänsä. Kumpi muistaa listan paremmin odottamattomassa muistitestissä, ja miksi?",
    modelAnswer:
      "Merkitystä pohtinut opiskelija muistaa listan paremmin. Craikin ja Lockhartin käsittelyn tasojen ajatuksen mukaan syvällisesti eli semanttisesti käsitelty tieto muistetaan paremmin kuin pinnallisesti käsitelty, ja kirjasintyypin tarkistaminen on pinnallista visuaalista koodausta. Lisäksi itseen liittyvä tieto muistetaan erityisen hyvin (itseen viittaamisen vaikutus).",
    keyPoints: [
      "Merkitystä pohtinut opiskelija muistaa paremmin",
      "Merkityksen pohtiminen on syvää (semanttista) käsittelyä, kirjasintyypin tarkistaminen pinnallista (visuaalista)",
      "Käsittelyn tasot: mitä syvällisemmin asiaa käsitellään, sitä paremmin se muistetaan",
      "Itseen liittyvä tieto muistetaan erityisen hyvin (itseen viittaamisen vaikutus)",
    ],
    explanation:
      "Craikin ja Tulvingin (1975) kokeissa merkitystä pohtien käsitellyt sanat muistettiin paremmin kuin kirjasintyypin tai riimin perusteella käsitellyt. Muistamiseen ei siis vaikuta pelkkä se, että sana on nähty, vaan se, miten sitä on käsitelty.",
    sources: [OPENSTAX_8_1],
  },
];

export default questions;
