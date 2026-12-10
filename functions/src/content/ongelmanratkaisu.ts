import type { Question } from "./types.js";

const OPENSTAX_7_3 =
  "Spielman, R. M., Jenkins, W. J. & Lovett, M. D. (2020). Psychology 2e, luku 7.3: Problem Solving. OpenStax. https://openstax.org/books/psychology-2e/pages/7-3-problem-solving";
const TVERSKY_KAHNEMAN =
  "Tversky, A. & Kahneman, D. (1974). Judgment under uncertainty: Heuristics and biases. Science, 185(4157), 1124–1131. https://doi.org/10.1126/science.185.4157.1124";

const questions: Question[] = [
  {
    id: "ongelmanratkaisu-01",
    topic: "ongelmanratkaisu",
    type: "mc",
    level: 1,
    ideas: ["algoritmi ja heuristiikka"],
    prompt: "Mikä on algoritmi ongelmanratkaisussa?",
    options: [
      "Vaiheittainen ratkaisukaava, joka johtaa varmasti oikeaan lopputulokseen",
      "Nyrkkisääntö, joka säästää aikaa mutta ei takaa parasta ratkaisua",
      "Eri ratkaisujen kokeileminen yksi kerrallaan, kunnes jokin toimii",
      "Ongelman ratkaiseminen aloittamalla halutusta lopputuloksesta",
    ],
    correct: 0,
    explanation:
      "Algoritmia voi verrata hyvin yksityiskohtaiseen reseptiin; esimerkiksi hakukoneet järjestävät tulokset algoritmien avulla. Nyrkkisääntö on heuristiikka, kokeileminen on yritys ja erehdys (trial and error), ja lopputuloksesta aloittaminen on taaksepäin työskentelyn heuristiikka.",
    sources: [OPENSTAX_7_3],
  },
  {
    id: "ongelmanratkaisu-02",
    topic: "ongelmanratkaisu",
    type: "tf",
    level: 1,
    ideas: ["algoritmi ja heuristiikka"],
    prompt:
      "Heuristiikka on mentaalinen oikotie, joka säästää aikaa ja vaivaa, mutta toisin kuin tarkasti noudatettu algoritmi se ei takaa oikeaa tai parasta ratkaisua.",
    answer: true,
    explanation:
      "Heuristiikka on yleinen ongelmanratkaisun kehys tai nyrkkisääntö. Se on taloudellinen ja yleensä toimiva, mutta se ei aina ole paras tapa tehdä rationaalinen päätös ja voi johtaa systemaattisiin virheisiin.",
    sources: [OPENSTAX_7_3, TVERSKY_KAHNEMAN],
  },
  {
    id: "ongelmanratkaisu-03",
    topic: "ongelmanratkaisu",
    type: "match",
    level: 1,
    ideas: ["saatavuus-, edustavuus- ja ankkurointiheuristiikka", "vahvistus- ja jälkiviisausvinouma"],
    prompt: "Yhdistä päätöksenteon vinouma tai heuristiikka ja sen kuvaus.",
    pairs: [
      ["Ankkurointi (anchoring)", "Takertuminen yhteen tietoon, esim. lukuun"],
      ["Vahvistusvinouma (confirmation bias)", "Uskomuksia tukevan tiedon suosiminen"],
      ["Jälkiviisausvinouma (hindsight bias)", "”Tiesin koko ajan, että näin käy”"],
      ["Edustavuusheuristiikka (representativeness)", "Arvio sen mukaan, kuinka tapaus muistuttaa stereotypiaa"],
      ["Saatavuusheuristiikka (availability)", "Arvio helposti mieleen tulevien esimerkkien mukaan"],
    ],
    explanation:
      "Ankkurointi, edustavuus ja saatavuus ovat Tverskyn ja Kahnemanin (1974) kuvaamia arviointiheuristiikkoja; vahvistus- ja jälkiviisausvinouma ovat muita tunnettuja päätöksenteon vinoumia. Vinoumilla on taipumus säilyttää se, mikä on jo olemassa: aiemmat tiedot, uskomukset, asenteet ja hypoteesit.",
    sources: [OPENSTAX_7_3, TVERSKY_KAHNEMAN],
  },
  {
    id: "ongelmanratkaisu-04",
    topic: "ongelmanratkaisu",
    type: "mc",
    level: 2,
    ideas: ["taaksepäin työskentely"],
    prompt:
      "Haluat olla häissä klo 15.30, ja ajomatka kestää ilman ruuhkaa 2,5 tuntia. Lasket lähtöajan tavoitteesta käsin ja lisäät varaa ruuhkalle. Mitä ongelmanratkaisun strategiaa käytät?",
    options: [
      "Taaksepäin työskentelyä (working backwards)",
      "Yritystä ja erehdystä (trial and error)",
      "Saatavuusheuristiikkaa (availability heuristic)",
      "Funktionaalista kiintymistä (functional fixedness)",
    ],
    correct: 0,
    explanation:
      "Taaksepäin työskentely on heuristiikka, jossa ratkaiseminen aloitetaan lopputuloksesta. Yritys ja erehdys tarkoittaisi eri lähtöaikojen kokeilemista, saatavuusheuristiikka on arviointiharha, ja funktionaalinen kiintyminen on ongelmanratkaisun este eikä strategia.",
    sources: [OPENSTAX_7_3],
  },
  {
    id: "ongelmanratkaisu-05",
    topic: "ongelmanratkaisu",
    type: "mc",
    level: 2,
    ideas: ["ajattelun lukkiutuminen ja funktionaalinen kiintyminen"],
    prompt:
      "Huoneessa on neljä ovea. Ovi, josta olet aina kulkenut, on nyt lukossa, mutta yrität sitkeästi avata juuri sitä, vaikka kolme muuta ovea on auki. Mikä ongelmanratkaisun este on kyseessä?",
    options: [
      "Ajattelun lukkiutuminen (mental set): pitäydyt ennen toimineessa tavassa",
      "Vahvistusvinouma: etsit tietoa, joka tukee uskomustasi juuri tästä ovesta",
      "Jälkiviisausvinouma: uskot jälkikäteen tienneesi, että ovi on lukossa",
      "Edustavuusheuristiikka: arvioit ovea sen perusteella, miltä tavallinen ovi näyttää",
    ],
    correct: 0,
    explanation:
      "Ajattelun lukkiutuminen (mental set) tarkoittaa pitäytymistä aiemmin toimineessa lähestymistavassa silloinkin, kun se ei selvästikään enää toimi. Funktionaalinen kiintyminen on sen erityistapaus, jossa esinettä ei osata nähdä muussa kuin sen tavanomaisessa käytössä.",
    sources: [OPENSTAX_7_3],
  },
  {
    id: "ongelmanratkaisu-06",
    topic: "ongelmanratkaisu",
    type: "mc",
    level: 2,
    ideas: ["ajattelun lukkiutuminen ja funktionaalinen kiintyminen"],
    prompt:
      "Dunckerin (1945) kynttiläongelmassa kynttilä piti kiinnittää seinään pöydällä olevien tulitikkujen ja nastarasian avulla niin, ettei vahaa valu pöydälle. Mikä on ratkaisu, ja mikä sen löytämistä vaikeuttaa?",
    options: [
      "Tyhjä nastarasia nastataan seinään alustaksi; esteenä on funktionaalinen kiintyminen",
      "Kynttilä kiinnitetään nastoilla suoraan seinään kyljestä; esteenä on vahvistusvinouma",
      "Kynttilän pohja sulatetaan tulitikuilla kiinni seinään; esteenä on ankkurointi",
      "Tulitikkuja kokeillaan yksi kerrallaan, kunnes kynttilä pysyy; esteenä on saatavuusheuristiikka",
    ],
    correct: 0,
    explanation:
      "Nastarasia tyhjennetään ja kiinnitetään nastalla seinään, ja kynttilä asetetaan sen päälle. Funktionaalinen kiintyminen (functional fixedness) tarkoittaa, ettei esinettä osata nähdä muussa kuin sen tavanomaisessa käyttötarkoituksessa: rasia nähdään vain nastojen säilytysastiana eikä mahdollisena hyllynä.",
    sources: [OPENSTAX_7_3],
  },
  {
    id: "ongelmanratkaisu-07",
    topic: "ongelmanratkaisu",
    type: "tf",
    level: 2,
    ideas: ["ajattelun lukkiutuminen ja funktionaalinen kiintyminen"],
    prompt:
      "Funktionaalista kiintymistä esiintyy vain teollistuneissa kulttuureissa, joissa ihmiset ovat tottuneet erikoistuneisiin työvälineisiin.",
    answer: false,
    explanation:
      "Germanin ja Barrettin (2005) tutkimuksessa Ecuadorin shuar-kansan jäsenet valitsivat lusikan tarinan joen ylittäväksi sillaksi hitaammin, jos lusikka esitettiin tavanomaisessa käyttötarkoituksessaan. Funktionaalista kiintymistä esiintyy siis sekä teollistuneissa että ei-teollistuneissa kulttuureissa.",
    sources: [OPENSTAX_7_3],
  },
  {
    id: "ongelmanratkaisu-08",
    topic: "ongelmanratkaisu",
    type: "open",
    level: 2,
    ideas: ["algoritmi ja heuristiikka"],
    prompt:
      "Selitä algoritmin ja heuristiikan ero. Mitä hyötyä ja haittaa heuristiikoista on? Anna kummastakin esimerkki.",
    modelAnswer:
      "Algoritmi on vaiheittainen ratkaisukaava, joka tarkasti noudatettuna tuottaa aina saman, oikean tuloksen, esimerkiksi ohjelman asennusohje tai hakukoneen järjestysalgoritmi. Heuristiikka on yleinen ratkaisukehys tai nyrkkisääntö, kuten taaksepäin työskentely tai suuren tehtävän pilkkominen osiin. Heuristiikat säästävät aikaa ja vaivaa ja toimivat yleensä hyvin, mutta ne eivät takaa parasta ratkaisua ja voivat johtaa systemaattisiin virheisiin.",
    keyPoints: [
      "Algoritmi: vaiheittainen kaava, joka tarkasti noudatettuna tuottaa aina saman tuloksen",
      "Heuristiikka: mentaalinen oikotie tai nyrkkisääntö",
      "Heuristiikka säästää aikaa ja vaivaa mutta ei takaa parasta ratkaisua",
      "Esimerkki kummastakin (esim. asennusohje; taaksepäin työskentely tai tehtävän pilkkominen)",
    ],
    explanation:
      "Ihminen turvautuu heuristiikkaan esimerkiksi silloin, kun tietoa on liikaa tai liian vähän, aikaa on vähän tai päätös on vähäpätöinen.",
    sources: [OPENSTAX_7_3, TVERSKY_KAHNEMAN],
  },
  {
    id: "ongelmanratkaisu-09",
    topic: "ongelmanratkaisu",
    type: "mc",
    level: 3,
    ideas: ["saatavuus-, edustavuus- ja ankkurointiheuristiikka"],
    prompt:
      "Yhdeltä ryhmältä kysytään ensin, onko erään kaupungin asukasluku yli vai alle 900 000, toiselta, onko se yli vai alle 90 000. Sen jälkeen kaikki antavat oman arvionsa, ja ensimmäisen ryhmän arviot ovat selvästi suurempia. Mikä ilmiö selittää eron?",
    options: [
      "Ankkurointi: arvio lähtee annetusta luvusta ja jää liian lähelle sitä",
      "Saatavuusheuristiikka: suuret luvut tulevat helpommin mieleen kuin pienet",
      "Jälkiviisausvinouma: koehenkilöt uskovat tienneensä oikean vastauksen alusta asti",
      "Funktionaalinen kiintyminen: koehenkilöt eivät osaa käyttää lukua muuhun kuin vertailuun",
    ],
    correct: 0,
    explanation:
      "Tversky ja Kahneman (1974) kuvasivat ankkuroinnin ja säätämisen (adjustment from an anchor) heuristiikan, jota käytetään numeerisissa arvioissa, kun jokin relevantilta näyttävä luku on tarjolla. Ankkurointivinoumassa päätös takertuu yhteen tietoon.",
    sources: [OPENSTAX_7_3, TVERSKY_KAHNEMAN],
  },
  {
    id: "ongelmanratkaisu-10",
    topic: "ongelmanratkaisu",
    type: "mc",
    level: 3,
    ideas: ["saatavuus-, edustavuus- ja ankkurointiheuristiikka"],
    prompt:
      "Arvioit, kumpi kuolinsyy on yleisempi, sen perusteella, kuinka helposti mieleesi tulee esimerkkejä kummastakin. Mitä heuristiikkaa käytät, ja mikä on sen riski?",
    options: [
      "Saatavuusheuristiikkaa: helposti mieleen tulevat esimerkit voivat vääristää arviota",
      "Edustavuusheuristiikkaa: arvioit kuolinsyitä sen mukaan, kuinka paljon ne muistuttavat stereotypiaa",
      "Ankkurointia: takerrut ensimmäiseen kuulemaasi tilastolukuun ja säädät arviota liian vähän",
      "Algoritmia: menettely takaa oikean tuloksen, kunhan muistat esimerkit tarkasti",
    ],
    correct: 0,
    explanation:
      "Saatavuusheuristiikkaa käytetään usein, kun arvioidaan jonkin luokan yleisyyttä tai jonkin kehityskulun uskottavuutta. Helposti mieleen tulevat esimerkit tai tuore kokemus eivät kuitenkaan välttämättä edusta todellisia yleisyyksiä, joten ne eivät aina ole paras peruste päätökselle.",
    sources: [OPENSTAX_7_3, TVERSKY_KAHNEMAN],
  },
  {
    id: "ongelmanratkaisu-11",
    topic: "ongelmanratkaisu",
    type: "mc",
    level: 3,
    ideas: ["saatavuus-, edustavuus- ja ankkurointiheuristiikka"],
    prompt:
      "Päivystyksen hoitaja tunnistaa sydänkohtauksen tehokkaammin miespotilaalta kuin naispotilaalta, koska hänen tiedostamaton mielikuvansa sydänkohtauspotilaasta on mies. Mikä harha tässä toimii?",
    options: [
      "Edustavuusheuristiikka: arvio perustuu samankaltaisuuteen stereotypian kanssa",
      "Ankkurointi: hoitaja takertuu potilaan ensimmäiseksi mainitsemaan oireeseen",
      "Jälkiviisausvinouma: hoitaja uskoo jälkikäteen ennustaneensa kohtauksen",
      "Ajattelun lukkiutuminen (mental set): hoitaja toistaa edellisessä tapauksessa toiminutta ratkaisua",
    ],
    correct: 0,
    explanation:
      "Edustavuusheuristiikassa todennäköisyyttä, että tapaus kuuluu johonkin luokkaan, arvioidaan sen perusteella, kuinka paljon tapaus muistuttaa luokan stereotypiaa. OpenStax kutsuu tätä nimellä representative bias.",
    sources: [OPENSTAX_7_3, TVERSKY_KAHNEMAN],
  },
  {
    id: "ongelmanratkaisu-12",
    topic: "ongelmanratkaisu",
    type: "open",
    level: 3,
    ideas: ["vahvistus- ja jälkiviisausvinouma"],
    prompt:
      "Selitä vahvistusvinouma (confirmation bias) ja jälkiviisausvinouma (hindsight bias) esimerkein. Mitä yhteistä niillä on?",
    modelAnswer:
      "Vahvistusvinoumassa kiinnitetään huomiota tietoon, joka tukee omia uskomuksia, ja sivuutetaan niitä vastaan puhuva tieto: jos pidät opettajaa epäystävällisenä, huomaat hänen tylyt hetkensä mutta et lukuisia ystävällisiä. Jälkiviisausvinoumassa tapahtuma tuntuu jälkikäteen ennustettavalta, vaikka se ei ollut: ”tiesin koko ajan, että näin käy”. Molemmat säilyttävät jo olemassa olevia uskomuksia ja tietoja sen sijaan, että päivittäisivät niitä.",
    keyPoints: [
      "Vahvistusvinouma: uskomuksia tukevan tiedon huomaaminen ja suosiminen, vastaisen sivuuttaminen",
      "Jälkiviisausvinouma: tapahtuma tuntuu jälkikäteen ennustettavalta, vaikka se ei ollut",
      "Toimiva esimerkki vähintään toisesta",
      "Yhteistä: vinoumat säilyttävät olemassa olevia uskomuksia ja käsityksiä",
    ],
    explanation:
      "Vinoumilla on taipumus säilyttää se, mikä on jo olemassa: aiemmat tiedot, uskomukset, asenteet ja hypoteesit (Aronson, 1995; Kahneman, 2011).",
    sources: [OPENSTAX_7_3],
  },
  {
    id: "ongelmanratkaisu-13",
    topic: "ongelmanratkaisu",
    type: "open",
    level: 3,
    ideas: ["saatavuus-, edustavuus- ja ankkurointiheuristiikka", "algoritmi ja heuristiikka"],
    prompt:
      "Tversky ja Kahneman (1974) kuvasivat kolme epävarmuuden vallitessa käytettyä arviointiheuristiikkaa. Nimeä ne ja selitä, miksi heuristiikat ovat samanaikaisesti hyödyllisiä ja virhealttiita.",
    modelAnswer:
      "Heuristiikat ovat edustavuus (arvioidaan, kuuluuko tapaus luokkaan sen perusteella, kuinka paljon se muistuttaa luokkaa), saatavuus (yleisyyttä arvioidaan sen mukaan, kuinka helposti esimerkit tulevat mieleen) sekä ankkurointi ja säätäminen (numeerinen arvio lähtee tarjolla olevasta luvusta). Ne ovat taloudellisia ja yleensä toimivia, koska ne säästävät aikaa ja vaivaa. Samalla ne johtavat systemaattisiin ja ennustettaviin virheisiin eli vinoumiin.",
    keyPoints: [
      "Edustavuusheuristiikka nimettynä ja selitettynä",
      "Saatavuusheuristiikka nimettynä ja selitettynä",
      "Ankkurointi ja säätäminen nimettynä ja selitettynä",
      "Heuristiikat ovat taloudellisia ja yleensä toimivia, mutta tuottavat systemaattisia, ennustettavia virheitä",
    ],
    explanation:
      "Tverskyn ja Kahnemanin mukaan heuristiikkojen ja niiden aiheuttamien vinoumien parempi ymmärtäminen voisi parantaa arviointia ja päätöksentekoa epävarmoissa tilanteissa.",
    sources: [TVERSKY_KAHNEMAN, OPENSTAX_7_3],
  },
  {
    id: "ongelmanratkaisu-14",
    topic: "ongelmanratkaisu",
    type: "match",
    level: 2,
    ideas: ["taaksepäin työskentely", "algoritmi ja heuristiikka"],
    prompt: "Yhdistä ongelmanratkaisun strategia ja esimerkki sen käytöstä.",
    pairs: [
      ["Algoritmi", "Asennat ohjelman noudattamalla ohjetta tarkasti vaihe vaiheelta"],
      ["Yritys ja erehdys (trial and error)", "Kokeilet avaimia yksi kerrallaan, kunnes jokin sopii lukkoon"],
      ["Taaksepäin työskentely (working backwards)", "Päättelet herätysajan siitä, mihin aikaan sinun pitää olla töissä"],
      ["Suuren tehtävän pilkkominen osiin", "Siivoat sotkuisen asunnon yksi huone kerrallaan"],
    ],
    explanation:
      "Algoritmi on vaiheittainen kaava, joka tarkasti noudatettuna tuottaa aina saman tuloksen, ja yrityksessä ja erehdyksessä ratkaisuja kokeillaan yksi kerrallaan, kunnes jokin toimii. Taaksepäin työskentely ja suuren tehtävän pilkkominen osiin ovat heuristiikkoja; taaksepäin työskentelyssä ratkaiseminen aloitetaan halutusta lopputuloksesta.",
    sources: [OPENSTAX_7_3],
  },
  {
    id: "ongelmanratkaisu-15",
    topic: "ongelmanratkaisu",
    type: "open",
    level: 2,
    ideas: ["ajattelun lukkiutuminen ja funktionaalinen kiintyminen"],
    prompt:
      "Mitä tarkoittavat ajattelun lukkiutuminen (mental set) ja funktionaalinen kiintyminen (functional fixedness), ja miten ne liittyvät toisiinsa? Anna esimerkki funktionaalisesta kiintymisestä. Missä kulttuureissa funktionaalista kiintymistä on havaittu?",
    modelAnswer:
      "Ajattelun lukkiutumisessa pitäydytään aiemmin toimineessa lähestymistavassa silloinkin, kun se ei selvästikään enää toimi. Funktionaalinen kiintyminen on sen erityistapaus: esinettä ei osata nähdä muussa kuin sen tavanomaisessa käyttötarkoituksessa, kuten Dunckerin kynttiläongelmassa, jossa nastarasia nähdään vain nastojen säilytysastiana eikä kynttilän alustana. Ilmiötä esiintyy myös ei-teollistuneissa kulttuureissa: Ecuadorin shuar-kansan jäsenet valitsivat lusikan sillaksi hitaammin, jos lusikka esitettiin tavanomaisessa käytössään.",
    keyPoints: [
      "Ajattelun lukkiutuminen: pitäytyminen aiemmin toimineessa tavassa, vaikka se ei enää toimi",
      "Funktionaalinen kiintyminen: esinettä ei nähdä muussa kuin sen tavanomaisessa käytössä, ja se on ajattelun lukkiutumisen erityistapaus",
      "Toimiva esimerkki funktionaalisesta kiintymisestä (esim. kynttiläongelman nastarasia)",
      "Ilmiötä esiintyy myös ei-teollistuneissa kulttuureissa (esim. shuar-kansa)",
    ],
    explanation:
      "Molemmat ovat ongelmanratkaisun esteitä: aiempi kokemus ohjaa ajattelua niin, ettei uutta ratkaisua tai esineen uutta käyttöä huomata.",
    sources: [OPENSTAX_7_3],
  },
];

export default questions;
