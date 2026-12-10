import type { Question } from "./types.js";

const NOTES = "Luentomuistiinpanot";
const SIMONS_CHABRIS =
  "Simons, D. J. & Chabris, C. F. (1999). Gorillas in our midst: sustained inattentional blindness for dynamic events. Perception, 28(9), 1059–1074.";
const WOOD_COWAN =
  "Wood, N. & Cowan, N. (1995). The cocktail party phenomenon revisited: how frequent are attention shifts to one's name in an irrelevant auditory channel? Journal of Experimental Psychology: Learning, Memory, and Cognition, 21(1), 255–260.";
const CONWAY =
  "Conway, A. R. A., Cowan, N. & Bunting, M. F. (2001). The cocktail party phenomenon revisited: the importance of working memory capacity. Psychonomic Bulletin & Review, 8(2), 331–335.";
const WOLFE_2011 =
  "Wolfe, J. M., Võ, M. L.-H., Evans, K. K. & Greene, M. R. (2011). Visual search in scenes involves selective and nonselective pathways. Trends in Cognitive Sciences, 15(2), 77–84.";
const TREISMAN_GELADE =
  "Treisman, A. M. & Gelade, G. (1980). A feature-integration theory of attention. Cognitive Psychology, 12(1), 97–136.";
const TREISMAN_SCHMIDT =
  "Treisman, A. & Schmidt, H. (1982). Illusory conjunctions in the perception of objects. Cognitive Psychology, 14(1), 107–141.";
const WOLFE_2020 =
  "Wolfe, J. M. (2020). Forty years after feature integration theory: An introduction to the special issue in honor of the contributions of Anne Treisman. Attention, Perception, & Psychophysics, 82(1), 1–6.";
const BUTLER =
  "Butler, B. E., Mewhort, D. J. & Browse, R. A. (1991). When do letter features migrate? A boundary condition for feature-integration theory. Perception & Psychophysics, 49(1), 91–99.";
const MACLEOD_DUNBAR =
  "MacLeod, C. M. & Dunbar, K. (1988). Training and Stroop-like interference: evidence for a continuum of automaticity. Journal of Experimental Psychology: Learning, Memory, and Cognition, 14(1), 126–135.";
const SCARPINA =
  "Scarpina, F. & Tagini, S. (2017). The Stroop Color and Word Test. Frontiers in Psychology, 8, 557.";
const MOORS =
  "Moors, A. & De Houwer, J. (2006). Automaticity: a theoretical and conceptual analysis. Psychological Bulletin, 132(2), 297–326.";
const STRAYER =
  "Strayer, D. L. & Johnston, W. A. (2001). Driven to distraction: dual-task studies of simulated driving and conversing on a cellular telephone. Psychological Science, 12(6), 462–466.";
const RUBINSTEIN =
  "Rubinstein, J. S., Meyer, D. E. & Evans, J. E. (2001). Executive control of cognitive processes in task switching. Journal of Experimental Psychology: Human Perception and Performance, 27(4), 763–797.";

const questions: Question[] = [
  {
    id: "tarkkaavaisuus-01",
    topic: "tarkkaavaisuus",
    type: "mc",
    level: 1,
    ideas: ["tarkkaavaisuuden neljä osa-aluetta"],
    prompt:
      "Tarkkaavaisuuden tutkimus jaetaan neljään kysymykseen: kohteiden valikointi, keskittyminen valittuihin kohteisiin, tarkkaavaisuuden jakaminen useiden tehtävien kesken ja… mikä?",
    options: [
      "Tarkkaavaisuuden ylläpito",
      "Tarkkaavaisuuden periytyvyys",
      "Tarkkaavaisuuden mittaaminen aivokuvantamisella",
      "Tarkkaavaisuuden kehittyminen lapsuudessa",
    ],
    correct: 0,
    explanation:
      "Neljäs kysymys on, miten tarkkaavaisuutta pidetään yllä. Keskittymiseen kuuluu sekä keskittyminen hälyn keskellä että tarkkaavaisuuden suuntautuminen yllättävään, huomiota vaativaan ärsykkeeseen.",
    sources: [NOTES],
  },
  {
    id: "tarkkaavaisuus-02",
    topic: "tarkkaavaisuus",
    type: "mc",
    level: 1,
    ideas: ["dikoottinen kuuntelu ja cocktailkutsuilmiö"],
    prompt: "Mitä cocktailkutsuilmiö (cocktail party effect) kuvaa?",
    options: [
      "Kykyä keskittyä yhteen puhujaan hälyn keskellä muiden äänten jäädessä taustalle",
      "Kykyä kuunnella kahta keskustelua yhtä aikaa ja muistaa molemmat yhtä hyvin",
      "Taipumusta olla huomaamatta täysin näkyvää kohdetta, kun tarkkaavaisuus on muualla",
      "Taipumusta muistaa ei-seuratusta keskustelusta parhaiten sen merkitys",
    ],
    correct: 0,
    explanation:
      "Cocktailkutsuilmiö on valikoivan tarkkaavaisuuden esimerkki: huomio kohdistuu tiettyihin ärsykkeisiin ja vetäytyy muista. Silti hyvin merkitykselliset ärsykkeet, kuten oma nimi, voivat tulla läpi. Näkyvän kohteen huomaamatta jääminen tarkkaavaisuuden ollessa muualla on puolestaan tarkkaamattomuussokeutta.",
    sources: [NOTES, CONWAY],
  },
  {
    id: "tarkkaavaisuus-03",
    topic: "tarkkaavaisuus",
    type: "tf",
    level: 1,
    ideas: ["dikoottinen kuuntelu ja cocktailkutsuilmiö"],
    prompt:
      "Cherryn (1953) dikoottisen kuuntelun kokeissa koehenkilöt muistivat ei-seuratusta viestistä sen merkityksen, mutta eivät puhujan äänen fyysisiä piirteitä.",
    answer: false,
    explanation:
      "Asia oli päinvastoin. Dikoottisessa kuuntelussa kumpaankin korvaan soitetaan eri viesti, ja koehenkilö seuraa vain toista. Ei-seuratusta viestistä muistettiin fyysisiä piirteitä, mutta ei merkitystä, kielen vaihtumista eikä yksittäisiä toistettuja sanoja.",
    sources: [NOTES],
  },
  {
    id: "tarkkaavaisuus-04",
    topic: "tarkkaavaisuus",
    type: "match",
    level: 1,
    ideas: ["valikoivan tarkkaavaisuuden mallit"],
    prompt: "Yhdistä kuulotarkkaavaisuuden malli sen keskeiseen ajatukseen.",
    pairs: [
      ["Broadbentin suodatinmalli (1958)", "Varhainen valinta fyysisten piirteiden perusteella"],
      ["Treismanin vaimennusmalli (1964)", "Muut viestit vaimenevat, mutta voivat ylittää kynnyksen"],
      ["Deutschin ja Deutschin myöhäisen valinnan malli", "Kaikki analysoidaan; valinta vasta reaktiota valittaessa"],
    ],
    explanation:
      "Mallit eroavat siinä, missä vaiheessa valinta tapahtuu. Broadbentin suodatin valitsee heti aistimuistin jälkeen fyysisten piirteiden perusteella, Treismanin malli vaimentaa muita viestejä suodattamatta niitä kokonaan pois, ja Deutschin ja Deutschin mukaan kaikki ärsykkeet analysoidaan loppuun asti.",
    sources: [NOTES],
  },
  {
    id: "tarkkaavaisuus-05",
    topic: "tarkkaavaisuus",
    type: "tf",
    level: 2,
    ideas: ["valikoivan tarkkaavaisuuden mallit"],
    prompt:
      "Broadbentin suodatinmallin mukaan viestin merkitys vaikuttaa siihen, mikä viesti valitaan tarkkaavaisuuden kohteeksi.",
    answer: false,
    explanation:
      "Broadbentin mallissa valinta perustuu fyysisiin piirteisiin, kuten äänen korkeuteen ja voimakkuuteen, eikä merkitys vaikuta valintaan. Juuri tämä oli mallin ongelma: oma nimi ja tunteita herättävät sanat tulivat ei-seuratusta viestistä läpi ja muistettiin.",
    sources: [NOTES],
  },
  {
    id: "tarkkaavaisuus-06",
    topic: "tarkkaavaisuus",
    type: "mc",
    level: 2,
    ideas: ["valikoivan tarkkaavaisuuden mallit"],
    prompt:
      "Treismanin vaimennusmallissa vaimennettu viesti pääsee läpi, jos sen aktivaatio ylittää kynnyksen. Mikä vaikuttaa kynnykseen?",
    options: [
      "Asian tärkeys ja vaimennuksen aste",
      "Viestin pituus ja puhenopeus",
      "Kokeen kesto ja taukojen määrä",
      "Kuulijan ikä ja kuulokyky",
    ],
    correct: 0,
    explanation:
      "Kynnykseen vaikuttavat muun muassa asian tärkeys ja se, kuinka voimakkaasti viestiä vaimennetaan. Siksi tärkeä sana, kuten oma nimi, voi ylittää kynnyksen heikommallakin signaalilla kuin merkityksetön sana.",
    sources: [NOTES],
  },
  {
    id: "tarkkaavaisuus-07",
    topic: "tarkkaavaisuus",
    type: "mc",
    level: 2,
    ideas: ["visuaalisen tietoisuuden valikoiva ja ei-valikoiva reitti"],
    prompt:
      "Visuaalinen tietoisuus muodostuu kahden reitin kautta. Mitä ei-valikoiva reitti tuottaa?",
    options: [
      "Karkean yleisvaikutelman koko näkymästä (ensemble, ”gist”)",
      "Muutaman yksittäisen kohteen tarkan tunnistuksen",
      "Tietoisen havainnon niistä kohteista, joihin katse kohdistuu",
      "Liikkeen ohjauksen ilman tietoista havaintoa",
    ],
    correct: 0,
    explanation:
      "Valikoivaa reittiä pitkin prosessoidaan tarkasti vain muutama kohde, jotka on valittava yksitellen tunnistettaviksi. Ei-valikoiva reitti tuottaa koko näkymästä yleisvaikutelman globaalin tai tilastollisen tiedon perusteella, ilman että kohteita valitaan yksitellen.",
    sources: [NOTES, WOLFE_2011],
  },
  {
    id: "tarkkaavaisuus-08",
    topic: "tarkkaavaisuus",
    type: "mc",
    level: 2,
    ideas: ["tarkkaamattomuussokeus"],
    prompt:
      "Simons ja Chabris (1999) tutkivat tarkkaamattomuussokeutta (inattentional blindness) videoilla, joissa koehenkilöt tarkkailivat tapahtumia ja joissa odottamaton kohde, kuten gorilla, kulki näkymän läpi. Mikä tulosten mukaan vaikutti siihen, huomattiinko odottamaton kohde?",
    options: [
      "Kohteen samankaltaisuus näytön muihin kohteisiin ja tarkkailutehtävän vaikeus",
      "Kohteen etäisyys tarkkailtuun paikkaan: lähellä kulkenut kohde huomattiin useammin",
      "Koehenkilön näöntarkkuus ja ikä",
      "Se, kuinka monta kertaa koehenkilö oli aiemmin nähnyt gorillan",
    ],
    correct: 0,
    explanation:
      "Huomaaminen riippui siitä, kuinka paljon odottamaton kohde muistutti näytön muita kohteita ja kuinka vaikea tarkkailutehtävä oli. Kohteen läheisyys tarkkailtuun paikkaan ei vaikuttanut, mikä viittaa siihen, että tarkkaavaisuus kohdistuu kohteisiin ja tapahtumiin eikä paikkoihin. Ilman tarkkaavaisuutta näkyvääkään kohdetta ei välttämättä havaita lainkaan.",
    sources: [NOTES, SIMONS_CHABRIS],
  },
  {
    id: "tarkkaavaisuus-09",
    topic: "tarkkaavaisuus",
    type: "mc",
    level: 3,
    ideas: ["valikoivan tarkkaavaisuuden mallit", "dikoottinen kuuntelu ja cocktailkutsuilmiö"],
    prompt:
      "Juhlissa keskityt ystäväsi puheeseen etkä tiedä, mistä viereinen porukka puhuu, mutta kun joku siellä sanoo nimesi, huomaat sen heti. Mikä malli selittää tämän parhaiten, ja miksi?",
    options: [
      "Treismanin vaimennusmalli: viereinen puhe vaimennetaan, mutta oman nimen kynnys on niin matala, että se ylittyy",
      "Broadbentin suodatinmalli: ei-seurattu viesti suodatetaan fyysisten piirteiden perusteella pois ennen merkityksen analyysiä",
      "Deutschin ja Deutschin malli: koska kaikki analysoidaan loppuun asti, muistat viereisen keskustelun yhtä hyvin kuin ystäväsi puheen",
      "Piirteiden yhdistämisteoria: nimi ponnahtaa esiin jo esitarkkaavaisessa vaiheessa ilman keskittynyttä tarkkaavaisuutta",
    ],
    correct: 0,
    explanation:
      "Treismanin vaimennusmalli sopii parhaiten cocktailkutsuilmiöön: tarkkailematon puhe vaimenee, joten sen sisältö jää huomaamatta, mutta tärkeä ärsyke voi silti ylittää kynnyksen. Broadbentin malli ei selitä oman nimen läpipääsyä, koska siinä merkitys ei vaikuta valintaan, ja piirteiden yhdistämisteoria koskee näönvaraista hakua eikä kuulotarkkaavaisuutta. Wood ja Cowan (1995) havaitsivat, että noin kolmannes koehenkilöistä muisti kuulleensa nimensä viestissä, jota heidän piti olla seuraamatta.",
    sources: [NOTES, WOOD_COWAN],
  },
  {
    id: "tarkkaavaisuus-10",
    topic: "tarkkaavaisuus",
    type: "open",
    level: 3,
    ideas: ["valikoivan tarkkaavaisuuden mallit"],
    prompt:
      "Vertaa Broadbentin suodatinmallia, Treismanin vaimennusmallia ja Deutschin ja Deutschin myöhäisen valinnan mallia: missä vaiheessa valinta kussakin tapahtuu, ja mikä on kunkin mallin heikkous tai vahvuus?",
    modelAnswer:
      "Broadbentin suodatinmallissa valinta tapahtuu varhain, heti aistimuistin jälkeen, fyysisten piirteiden kuten äänen korkeuden ja voimakkuuden perusteella, eikä merkitys vaikuta valintaan; malli ei selitä, miksi oma nimi ja tunteita herättävät sanat tulevat läpi. Treismanin vaimennusmallissa muut viestit vaimennetaan eikä suodateta kokonaan, ja vaimennettu viesti pääsee merkityksen analyysiin, jos sen aktivaatio ylittää kynnyksen, johon vaikuttavat asian tärkeys ja vaimennuksen aste; siksi se sopii parhaiten cocktailkutsuilmiöön. Deutschin ja Deutschin mallissa kaikki ärsykkeet analysoidaan loppuun asti ja valinta tapahtuu vasta reaktiota valittaessa, mahdollisesti merkityksen perusteella, mutta kaiken informaation käsittely vaatii paljon resursseja.",
    keyPoints: [
      "Broadbent: varhainen valinta fyysisten piirteiden perusteella; ongelmana oma nimi ja tunnesanat, jotka tulevat läpi",
      "Treisman: ei-seurattu viesti vaimenee mutta voi ylittää kynnyksen (tärkeys, vaimennuksen aste); sopii cocktailkutsuilmiöön",
      "Deutsch ja Deutsch: kaikki analysoidaan loppuun, valinta vasta reaktiovaiheessa; vaatii paljon resursseja",
    ],
    explanation:
      "Mallit voi asettaa janalle sen mukaan, kuinka varhain valinta tapahtuu: Broadbent heti aistimuistin jälkeen, Treisman joustavasti kynnyksen mukaan ja Deutsch ja Deutsch vasta lopussa reaktiota valittaessa.",
    sources: [NOTES],
  },
  {
    id: "tarkkaavaisuus-11",
    topic: "tarkkaavaisuus",
    type: "open",
    level: 3,
    ideas: ["jaettu tarkkaavaisuus"],
    prompt:
      "Onko jaettu tarkkaavaisuus rinnakkaista prosessointia vai kohteesta toiseen hyppimistä? Pohdi kysymystä tehtävänvaihdon ja autolla ajon aikana puhelimessa puhumisen tutkimusten valossa.",
    modelAnswer:
      "Kun tehtävät vaativat tarkkaavaisuutta, ne eivät useinkaan suju täysin rinnakkain: tehtävästä toiseen vaihtaminen maksaa aikaa, ja vaihtokustannus kasvaa sääntöjen monimutkaistuessa (Rubinstein ym. 2001). Strayerin ja Johnstonin (2001) ajosimulaattorikokeissa radion tai äänikirjan kuuntelu ei haitannut ajamista, mutta vapaa puhelinkeskustelu, myös handsfree-laitteella, kaksinkertaisti simuloitujen liikennevalojen huomaamatta jäämisen ja hidasti reaktioita. Haitta ei siis johdu puhelimen pitelemisestä vaan siitä, että keskustelu vie tarkkaavaisuutta ajamiselta.",
    keyPoints: [
      "Tarkkaavaisuutta vaativat tehtävät eivät suju täysin rinnakkain; vaihtaminen tehtävien välillä maksaa aikaa (vaihtokustannus)",
      "Puhelinkeskustelu ajaessa kaksinkertaisti huomaamatta jääneet liikennevalot ja hidasti reaktioita, myös handsfree-laitteella",
      "Pelkkä kuuntelu (radio, äänikirja) ei haitannut, joten haitta johtuu tarkkaavaisuuden siirtymisestä keskusteluun eikä käsien käytöstä",
    ],
    explanation:
      "Luennolla kysymys jätettiin avoimeksi. Tutkimusten perusteella aktiivinen, tarkkaavaisuutta vaativa toinen tehtävä heikentää suoritusta, vaikka passiivinen kuuntelu ei sitä tee.",
    sources: [NOTES, STRAYER, RUBINSTEIN],
  },
  {
    id: "tarkkaavaisuus-12",
    topic: "tarkkaavaisuus",
    type: "tf",
    level: 2,
    ideas: ["piirteiden yhdistämisteoria"],
    prompt:
      "Piirteiden yhdistämisteorian (feature integration theory) mukaan esineen piirteet voivat yhdistyä väärin, kun tarkkaavaisuus on muualla, jolloin syntyy virheellisiä yhdistelmiä (illusory conjunctions).",
    answer: true,
    explanation:
      "Treismanille piirteiden väärät yhdistelmät olivat tärkeä todiste siitä, että piirteet, kuten väri ja muoto, käsitellään erikseen ja ne on liitettävä yhteen valikoivan tarkkaavaisuuden avulla. Jos tarkkaavaisuus herpaantuu, piirteet voivat yhdistyä väärin.",
    sources: [TREISMAN_SCHMIDT, WOLFE_2020, BUTLER],
  },
  {
    id: "tarkkaavaisuus-13",
    topic: "tarkkaavaisuus",
    type: "open",
    level: 3,
    ideas: ["piirteiden yhdistämisteoria"],
    prompt:
      "Selitä Treismanin ja Geladen (1980) piirteiden yhdistämisteorian kaksi vaihetta. Miksi punainen kohde löytyy vihreiden joukosta lähes heti, mutta punaisen pystyviivan etsiminen punaisten vaakaviivojen ja vihreiden pystyviivojen joukosta on hitaampaa?",
    modelAnswer:
      "Ensimmäinen, esitarkkaavainen (preattentive) vaihe rekisteröi perusominaisuudet, kuten värin, koon, asennon ja liikkeen, rinnakkain koko näkökentästä. Jos kohteella on ainutlaatuinen piirre, se ”ponnahtaa esiin” (pop-out) ja löytyy nopeasti riippumatta häiriökohteiden määrästä. Piirteiden sitominen yhdeksi esineeksi vaatii toisen vaiheen, keskittyneen tarkkaavaisuuden. Punaista pystyviivaa ei erota yksikään yksittäinen piirre, joten alkuperäisen teorian mukaan kohteet on käytävä läpi yksi kerrallaan, ja haku hidastuu häiriökohteiden lisääntyessä.",
    keyPoints: [
      "Esitarkkaavainen vaihe: perusominaisuudet (esim. väri, asento, koko) rekisteröidään rinnakkain koko näkökentästä",
      "Ainutlaatuisen piirteen kohde ponnahtaa esiin nopeasti riippumatta häiriökohteiden määrästä",
      "Piirteiden yhdistelmän (konjunktion) tunnistaminen vaatii keskittynyttä tarkkaavaisuutta, joka sitoo piirteet yhteen",
      "Konjunktiohaku on alkuperäisen teorian mukaan sarjallista, kohde kerrallaan, joten se hidastuu kohteiden lisääntyessä",
    ],
    explanation:
      "Teorian ydin on, että tarkkaavaisuus sitoo erikseen käsitellyt piirteet yhdeksi esineeksi. Myöhemmin on havaittu, että konjunktiohaku voi olla tehokkaampaa kuin teoria ennusti, ja Wolfen ohjatun haun malli (Guided Search) muokkasi teoriaa tämän pohjalta.",
    sources: [TREISMAN_GELADE, WOLFE_2020],
  },
  {
    id: "tarkkaavaisuus-14",
    topic: "tarkkaavaisuus",
    type: "mc",
    level: 3,
    ideas: ["automatisoituminen"],
    prompt:
      "Stroop-tehtävässä sinun pitää sanoa ääneen musteen väri. Sana ”PUNAINEN” on painettu vihreällä, ja vastaat selvästi hitaammin kuin pelkän väriläiskän kohdalla. Mikä selittää tämän?",
    options: [
      "Lukeminen on automatisoitunut: sana luetaan tahattomasti, ja se häiritsee värin nimeämistä",
      "Värin nimeäminen on automaattisempaa kuin lukeminen, joten sana jää käsittelemättä",
      "Väri ja sana käsitellään eri aivopuoliskoissa, ja tieto kulkee hitaasti aivokurkiaisen yli",
      "Värit havaitaan vasta, kun tarkkaavaisuus on kohdistettu sanan jokaiseen kirjaimeen erikseen",
    ],
    correct: 0,
    explanation:
      "Stroop-ilmiössä yhden piirteen (sanan) käsittely häiritsee toisen (värin) käsittelyä, koska lukeminen on pitkälle harjoiteltua ja automatisoitunutta: tahatonta, nopeaa ja vaikeasti kontrolloitavaa, joten se on aktiivisesti estettävä. Automaattisuus syntyy harjoittelusta: kun MacLeod ja Dunbar (1988) harjoittivat koehenkilöitä nimeämään uusia muotoja värien nimillä 20 tuntia, häiriön suunta kääntyi.",
    sources: [SCARPINA, MACLEOD_DUNBAR, MOORS],
  },
  {
    id: "tarkkaavaisuus-15",
    topic: "tarkkaavaisuus",
    type: "match",
    level: 2,
    ideas: ["dikoottinen kuuntelu ja cocktailkutsuilmiö", "tarkkaamattomuussokeus", "jaettu tarkkaavaisuus", "automatisoituminen"],
    prompt: "Yhdistä tutkimus ja sen keskeinen havainto.",
    pairs: [
      ["Cherry (1953)", "Ei-seuratusta viestistä muistettiin fyysiset piirteet mutta ei merkitystä"],
      ["Wood ja Cowan (1995)", "Noin kolmannes muisti kuulleensa nimensä viestissä, jota ei seurannut"],
      ["Simons ja Chabris (1999)", "Täysin näkyvä odottamaton kohde saattoi jäädä huomaamatta tarkkailutehtävän aikana"],
      ["Strayer ja Johnston (2001)", "Puhelinkeskustelu, myös handsfree, kaksinkertaisti huomaamatta jääneet liikennevalot"],
      ["MacLeod ja Dunbar (1988)", "20 tunnin harjoittelu käänsi Stroop-tyyppisen häiriön suunnan"],
    ],
    explanation:
      "Cherryn dikoottisen kuuntelun kokeet osoittivat, että tarkkailematon viesti jää merkitykseltään käsittelemättä, mutta Wood ja Cowan näyttivät, että oma nimi voi silti tulla läpi (cocktailkutsuilmiö). Simonsin ja Chabrisin gorillakoe on tarkkaamattomuussokeuden klassikko, Strayerin ja Johnstonin ajosimulaattorikokeet osoittivat tarkkaavaisuuden jakamisen hinnan, ja MacLeodin ja Dunbarin koe sen, että automaattisuus syntyy harjoittelusta.",
    sources: [NOTES, WOOD_COWAN, SIMONS_CHABRIS, STRAYER, MACLEOD_DUNBAR],
  },
  {
    id: "tarkkaavaisuus-16",
    topic: "tarkkaavaisuus",
    type: "open",
    level: 1,
    ideas: ["tarkkaavaisuuden neljä osa-aluetta"],
    prompt: "Tarkkaavaisuuden tutkimus jäsennetään neljän kysymyksen kautta. Mitkä ne ovat, ja mitä keskittymiseen kuuluu?",
    modelAnswer:
      "Tarkkaavaisuuden tutkimuksen kysymykset ovat kohteiden valikointi eli miten valitaan ärsyke, johon tarkkaavaisuus kohdistuu; keskittyminen valittuihin kohteisiin; tarkkaavaisuuden jakaminen useiden tehtävien kesken; ja tarkkaavaisuuden ylläpito. Keskittymiseen kuuluu sekä keskittyminen hälyn keskellä että tarkkaavaisuuden suuntautuminen yllättävään, huomiota vaativaan ärsykkeeseen.",
    keyPoints: [
      "Kohteiden valikointi: mihin ärsykkeeseen tarkkaavaisuus kohdistuu",
      "Keskittyminen valittuihin kohteisiin: sekä hälyn keskellä että suuntautuminen yllättävään, huomiota vaativaan ärsykkeeseen",
      "Tarkkaavaisuuden jakaminen useiden tehtävien kesken",
      "Tarkkaavaisuuden ylläpito",
    ],
    explanation:
      "Neljä kysymystä jäsentävät tarkkaavaisuuden tutkimuksen: esimerkiksi cocktailkutsuilmiö ja suodatinmallit kuuluvat valikointiin ja puhelimessa puhuminen ajaessa jakamiseen.",
    sources: [NOTES],
  },
  {
    id: "tarkkaavaisuus-17",
    topic: "tarkkaavaisuus",
    type: "open",
    level: 2,
    ideas: ["visuaalisen tietoisuuden valikoiva ja ei-valikoiva reitti"],
    prompt:
      "Visuaalinen tietoisuus muodostuu kahden reitin kautta. Vertaa valikoivaa ja ei-valikoivaa reittiä: mitä kumpikin tuottaa ja miten?",
    modelAnswer:
      "Valikoivaa reittiä pitkin prosessoidaan tarkasti vain muutama kohde, ja kohteet on valittava yksitellen tunnistettaviksi. Ei-valikoiva reitti tuottaa koko näkymästä karkean yleisanalyysin tai yleisvaikutelman (ensemble, ”gist”) globaalin tai tilastollisen tiedon perusteella, ilman että kohteita valitaan yksitellen.",
    keyPoints: [
      "Valikoiva reitti: muutaman kohteen tarkka prosessointi ja tunnistus",
      "Valikoivan reitin kohteet on valittava yksitellen",
      "Ei-valikoiva reitti: karkea yleisvaikutelma (gist, ensemble) koko näkymästä",
      "Ei-valikoiva reitti perustuu globaaliin tai tilastolliseen tietoon ilman kohteiden yksittäistä valintaa",
    ],
    explanation:
      "Reitit täydentävät toisiaan: koko näkymästä syntyy yleisvaikutelma ilman kohteiden valintaa, mutta yksittäisen kohteen tarkka tunnistus vaatii valikoivaa reittiä.",
    sources: [NOTES, WOLFE_2011],
  },
  {
    id: "tarkkaavaisuus-18",
    topic: "tarkkaavaisuus",
    type: "mc",
    level: 2,
    ideas: ["piirteiden yhdistämisteoria"],
    prompt:
      "Miksi virheelliset piirreyhdistelmät (illusory conjunctions) olivat Treismanille tärkeä todiste piirteiden yhdistämisteorian puolesta?",
    options: [
      "Ne osoittavat, että piirteet käsitellään erikseen ja sidotaan yhteen tarkkaavaisuudella",
      "Ne osoittavat, että esine havaitaan kokonaisuutena ennen kuin sen piirteitä käsitellään lainkaan",
      "Ne osoittavat, että konjunktiohaku on yhtä nopeaa kuin yksittäisen piirteen haku",
      "Ne osoittavat, että väri ja muoto rekisteröidään vasta keskittyneen tarkkaavaisuuden vaiheessa",
    ],
    correct: 0,
    explanation:
      "Kun tarkkaavaisuus on muualla, piirteet, kuten väri ja muoto, voivat yhdistyä väärin. Tämä viittaa siihen, että ne rekisteröidään erikseen esitarkkaavaisessa vaiheessa ja sidotaan yhdeksi esineeksi vasta keskittyneen tarkkaavaisuuden avulla.",
    sources: [TREISMAN_SCHMIDT, TREISMAN_GELADE, WOLFE_2020],
  },
  {
    id: "tarkkaavaisuus-19",
    topic: "tarkkaavaisuus",
    type: "open",
    level: 2,
    ideas: ["automatisoituminen"],
    prompt:
      "Mitä tarkoittaa, että jokin toiminto on automatisoitunut, ja miten automaattisuus syntyy? Perustele jollakin tutkimuksella.",
    modelAnswer:
      "Automatisoitunut toiminto on tahaton, nopea ja vaikeasti kontrolloitava: se käynnistyy aikomatta, ja jos se haittaa tehtävää, se on estettävä aktiivisesti, kuten lukeminen Stroop-tehtävässä. Automaattisuus syntyy harjoittelusta: MacLeodin ja Dunbarin (1988) kokeessa koehenkilöt opettelivat nimeämään uusia muotoja värien nimillä, ja 20 tunnin harjoittelun jälkeen muotojen nimeäminen häiritsi värien nimeämistä eikä enää päinvastoin.",
    keyPoints: [
      "Automatisoitunut toiminto on tahaton: se käynnistyy ilman aikomusta",
      "Se on nopea ja vaikeasti kontrolloitava, joten tehtävää haittaavaa automaattista toimintoa on estettävä aktiivisesti",
      "Automaattisuus syntyy harjoittelusta, esimerkiksi riittävä harjoittelu käänsi Stroop-tyyppisen häiriön suunnan",
    ],
    explanation:
      "Lukeminen häiritsee värin nimeämistä Stroop-tehtävässä, koska se on pitkälle harjoiteltua. MacLeodin ja Dunbarin koe näytti, että automaattisuus syntyy harjoittelusta: kun uutta tehtävää harjoiteltiin tarpeeksi, se alkoi häiritä tehtävää, joka oli aiemmin häirinnyt sitä.",
    sources: [SCARPINA, MACLEOD_DUNBAR, MOORS],
  },
  {
    id: "tarkkaavaisuus-20",
    topic: "tarkkaavaisuus",
    type: "mc",
    level: 3,
    ideas: ["jaettu tarkkaavaisuus"],
    prompt:
      "Ajosimulaattorikokeessa yksi kuljettaja kuuntelee radiota ja toinen käy vapaata keskustelua handsfree-puhelimella. Mitä Strayerin ja Johnstonin (2001) tulosten mukaan tapahtuu, ja miksi?",
    options: [
      "Keskustelija jättää liikennevaloja useammin huomaamatta, koska keskustelu vie tarkkaavaisuutta ajamiselta",
      "Kumpikaan ei aja huonommin, koska handsfree-laitteella keskustelijankin kädet ovat vapaina ohjaamiseen",
      "Radion kuuntelija jättää enemmän valoja huomaamatta, koska hän ei voi itse tahdittaa kuulemaansa puhetta",
      "Molemmat ajavat yhtä huonosti, koska mikä tahansa samanaikainen kuunteleminen kuormittaa kuljettajan tarkkaavaisuutta",
    ],
    correct: 0,
    explanation:
      "Radion tai äänikirjan kuuntelu ei haitannut simuloitua ajamista, mutta vapaa puhelinkeskustelu, myös handsfree-laitteella, kaksinkertaisti huomaamatta jääneet liikennevalot ja hidasti reaktioita. Haitta ei siis johdu käsistä eikä pelkästä kuuntelusta, vaan siitä, että keskustelu vie tarkkaavaisuutta ajamiselta.",
    sources: [NOTES, STRAYER],
  },
  {
    id: "tarkkaavaisuus-21",
    topic: "tarkkaavaisuus",
    type: "open",
    level: 2,
    ideas: ["tarkkaamattomuussokeus"],
    prompt:
      "Mitä tarkkaamattomuussokeus (inattentional blindness) on, ja mitä se kertoo siitä, mitä ympäristöstämme havaitsemme ja muistamme?",
    modelAnswer:
      "Tarkkaamattomuussokeudessa ihminen ei havaitse täysin näkyvää, odottamatonta kohdetta, koska hänen tarkkaavaisuutensa on muualla, kuten gorillakokeessa tarkkailutehtävän aikana. Ilman tarkkaavaisuutta kohteita ei välttämättä havaita lainkaan: havaitsemme ja muistamme vain ne kohteet ja yksityiskohdat, joihin keskittynyt tarkkaavaisuus kohdistuu, vaikka näkymä tuntuu meistä yksityiskohtaiselta.",
    keyPoints: [
      "Täysin näkyvä, odottamaton kohde jää huomaamatta, kun tarkkaavaisuus on sidottu muualle (esim. gorillakoe)",
      "Ilman tarkkaavaisuutta kohdetta ei välttämättä havaita lainkaan",
      "Havaitsemme ja muistamme vain ne kohteet ja yksityiskohdat, joihin keskittynyt tarkkaavaisuus kohdistuu",
    ],
    explanation:
      "Simons ja Chabris (1999) päättelivät tarkkaamattomuussokeuden ja muutossokeuden tutkimuksista, että havaitsemme ja muistamme vain sen, mihin keskittynyt tarkkaavaisuus kohdistuu. Kohteen näkyminen näkökentässä ei siis yksin riitä havainnon syntymiseen.",
    sources: [NOTES, SIMONS_CHABRIS],
  },
];

export default questions;
