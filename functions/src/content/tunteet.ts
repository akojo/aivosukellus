import type { Question } from "./types.js";

const NOTES = "Luentomuistiinpanot";
const OPENSTAX_CNS =
  "Betts, J. G., Young, K. A., Wise, J. A. ym. (2022). Anatomy and Physiology 2e, luku 13.2: The Central Nervous System. OpenStax, Rice University.";
const OPENSTAX_10_4 =
  "Spielman, R. M., Jenkins, W. J. & Lovett, M. D. (2020). Psychology 2e, luku 10.4: Emotion. OpenStax. https://openstax.org/books/psychology-2e/pages/10-4-emotion";
const SIMIC =
  "Šimić, G., Tkalčić, M., Vukić, V., Mulc, D., Španić, E., Šagud, M., Olucha-Bordonau, F. E., Vukšić, M. & Hof, P. R. (2021). Understanding emotions: Origins and roles of the amygdala. Biomolecules, 11(6), 823.";
const RUSSELL =
  "Russell, J. A. (2003). Core affect and the psychological construction of emotion. Psychological Review, 110(1), 145–172.";
const FRIEDMAN =
  "Friedman, B. H. (2010). Feelings and the body: the Jamesian perspective on autonomic specificity of emotion. Biological Psychology, 84(3), 383–393.";
const KREIBIG =
  "Kreibig, S. D. (2010). Autonomic nervous system activity in emotion: a review. Biological Psychology, 84(3), 394–421.";
const LAZARUS =
  "Lazarus, R. S. (1991). Progress on a cognitive-motivational-relational theory of emotion. American Psychologist, 46(8), 819–834.";
const MATSUMOTO_WILLINGHAM =
  "Matsumoto, D. & Willingham, B. (2009). Spontaneous facial expressions of emotion of congenitally and noncongenitally blind individuals. Journal of Personality and Social Psychology, 96(1), 1–10.";
const ELFENBEIN =
  "Elfenbein, H. A. & Ambady, N. (2002). On the universality and cultural specificity of emotion recognition: a meta-analysis. Psychological Bulletin, 128(2), 203–235.";
const STRACK =
  "Strack, F., Martin, L. L. & Stepper, S. (1988). Inhibiting and facilitating conditions of the human smile: a nonobtrusive test of the facial feedback hypothesis. Journal of Personality and Social Psychology, 54(5), 768–777.";
const COLES =
  "Coles, N. A., Larsen, J. T. & Lench, H. C. (2019). A meta-analysis of the facial feedback literature: Effects of facial feedback on emotional experience are small and variable. Psychological Bulletin, 145(6), 610–651.";
const LEDOUX =
  "LeDoux, J. E. (2000). Emotion circuits in the brain. Annual Review of Neuroscience, 23, 155–184.";
const ADOLPHS =
  "Adolphs, R., Tranel, D., Damasio, H. & Damasio, A. (1994). Impaired recognition of emotion in facial expressions following bilateral damage to the human amygdala. Nature, 372(6507), 669–672.";
const GROSS =
  "Gross, J. J. (2002). Emotion regulation: affective, cognitive, and social consequences. Psychophysiology, 39(3), 281–291.";

const questions: Question[] = [
  {
    id: "tunteet-01",
    topic: "tunteet",
    type: "mc",
    level: 1,
    ideas: ["tunteen ja mielialan ero"],
    prompt: "Miten tunne (emotion) ja mieliala (mood) eroavat toisistaan?",
    options: [
      "Tunne on voimakas reaktio johonkin; mieliala on pitkäkestoisempi eikä kohdistu tiettyyn syyhyn",
      "Tunne on pitkäkestoinen ja heikko; mieliala on lyhyt, voimakas reaktio johonkin tapahtumaan",
      "Tunne on tiedostamaton kehon tila; mieliala on tietoinen arvio jostakin tietystä tapahtumasta",
      "Tunne ja mieliala ovat psykologiassa synonyymejä, joilla tarkoitetaan samaa tilaa",
    ],
    correct: 0,
    explanation:
      "Tunne on suhteellisen voimakas, usein tietoisesti koettu tila, joka kohdistuu johonkin. Mieliala on pitkäkestoinen, vähemmän voimakas tila, jota ei välttämättä tunnisteta tietoisesti. Russellin mukaan sama perustason affekti (core affect) koetaan mielialana, kun se on ”vapaasti leijuvaa”, ja tunteena, kun se liitetään johonkin syyhyn.",
    sources: [OPENSTAX_10_4, RUSSELL],
  },
  {
    id: "tunteet-02",
    topic: "tunteet",
    type: "match",
    level: 1,
    ideas: ["tunneteoriat"],
    prompt: "Yhdistä tunneteoria sen keskeiseen väitteeseen.",
    pairs: [
      ["James–Langen teoria", "Tunne on kehon muutosten kokemista"],
      ["Cannon–Bardin teoria", "Kiihtymys ja tunnekokemus syntyvät yhtä aikaa, erillään"],
      ["Schachterin ja Singerin kaksitekijäteoria", "Kiihtymys tulkitaan tilanteen perusteella tunteeksi"],
      ["Lazaruksen kognitiivis-mediationaalinen teoria", "Ärsykkeen arviointi määrää syntyvän tunteen"],
    ],
    explanation:
      "Teoriat eroavat siinä, missä järjestyksessä kehon kiihtymys, tulkinta ja tunnekokemus syntyvät. Jamesin mukaan kehon muutokset tulevat ensin, Cannonin ja Bardin mukaan kiihtymys ja kokemus syntyvät samanaikaisesti mutta toisistaan riippumatta, Schachterin ja Singerin mukaan kiihtymys saa merkityksensä tulkinnasta, ja Lazaruksen mukaan tilanteen arviointi välittää ärsykkeen ja tunteen välillä.",
    sources: [OPENSTAX_10_4, SIMIC, LAZARUS],
  },
  {
    id: "tunteet-03",
    topic: "tunteet",
    type: "tf",
    level: 1,
    ideas: ["tunneilmaisut ja kulttuuri"],
    prompt:
      "Synnynnäisesti sokeiden urheilijoiden spontaanit tunneilmeet eivät eronneet näkevien urheilijoiden ilmeistä, vaikka he eivät ole koskaan nähneet muiden ilmeitä.",
    answer: true,
    explanation:
      "Matsumoto ja Willingham (2009) vertasivat paralympia- ja olympiaurheilijoiden ilmeitä, eikä synnynnäisesti sokeiden, myöhemmin sokeutuneiden ja näkevien välillä ollut eroja. Tunneilmeiden tuottaminen ei siis riipu havaintoon perustuvasta oppimisesta, mikä tukee käsitystä ilmeiden universaaliudesta.",
    sources: [OPENSTAX_10_4, MATSUMOTO_WILLINGHAM],
  },
  {
    id: "tunteet-04",
    topic: "tunteet",
    type: "mc",
    level: 2,
    ideas: ["tunneteoriat"],
    prompt: "Millä perusteella Cannon kritisoi James–Langen teoriaa, ja miten kritiikki on kestänyt?",
    options: [
      "Kiihtymys on eri tunteissa samanlaista; myöhemmin on löydetty tunnekohtaisia eroja",
      "Kiihtymys on jokaisessa tunteessa erilaista; myöhemmin sen on todettu olevan samanlaista",
      "Tunne syntyy vasta kiihtymyksen tulkinnasta; tämä on myöhemmin vahvistettu",
      "Tunteet ovat kulttuurisesti opittuja; myöhemmin ne on osoitettu synnynnäisiksi",
    ],
    correct: 0,
    explanation:
      "Cannonin mukaan sympaattinen kiihtymys on yleistä ja suunnilleen samanlaista tunteesta riippumatta, joten se ei voi selittää tunteiden kirjoa. Myöhemmät tutkimukset (esim. Kreibigin 2010 katsaus 134 julkaisusta) ovat kuitenkin löytäneet huomattavaa tunnekohtaista spesifisyyttä autonomisen hermoston vasteissa, mikä tukee jamesilaista näkemystä.",
    sources: [OPENSTAX_10_4, SIMIC, KREIBIG, FRIEDMAN],
  },
  {
    id: "tunteet-05",
    topic: "tunteet",
    type: "mc",
    level: 2,
    ideas: ["tunneteoriat"],
    prompt:
      "Schachterin ja Singerin (1962) kokeessa koehenkilöt saivat adrenaliinipistoksen ja odottivat huoneessa, jossa koejärjestäjän apulainen käyttäytyi joko euforisesti tai vihaisesti. Ketkä raportoivat apulaisen käytöstä vastaavia tunteita?",
    options: [
      "Ne, joille ei kerrottu pistoksen todellisia vaikutuksia",
      "Ne, joille kerrottiin, että pistos aiheuttaa sydämentykytystä ja vapinaa",
      "Informoidut ja informoimattomat yhtä paljon, koska kiihtymys oli samaa",
      "Ne, jotka odottivat huoneessa yksin ilman apulaisen läsnäoloa",
    ],
    correct: 0,
    explanation:
      "Oikein informoidut tiesivät, mistä kiihtymys johtui, eivätkä kokeneet erityisiä tunteita. Ne, joilla ei ollut selitystä kiihtymykselleen, liittivät sen ympäristöön ja kokivat euforiaa tai vihaa apulaisen käytöksen mukaan. Tämä tukee kaksitekijäteoriaa: tunne syntyy fysiologisesta kiihtymyksestä ja sen kognitiivisesta tulkinnasta.",
    sources: [OPENSTAX_10_4, SIMIC],
  },
  {
    id: "tunteet-06",
    topic: "tunteet",
    type: "mc",
    level: 2,
    ideas: ["pelon käsittely ja mantelitumake"],
    prompt: "LeDoux’n mukaan pelkoa herättävä ärsyke voi saavuttaa mantelitumakkeen kahta reittiä. Mikä kuvaus on oikea?",
    options: [
      "Nopea reitti kulkee talamuksesta suoraan mantelitumakkeeseen, hitaampi aivokuoren kautta",
      "Nopea reitti kulkee aivokuoren kautta, hitaampi talamuksesta suoraan mantelitumakkeeseen",
      "Molemmat reitit kulkevat hippokampuksen kautta mantelitumakkeeseen yhtä nopeasti",
      "Matala tie vie tiedon mantelitumakkeesta talamukseen, korkea tie mantelitumakkeesta aivokuorelle",
    ],
    correct: 0,
    explanation:
      "Nopea ”matala tie” kulkee talamuksesta suoraan mantelitumakkeeseen ilman aivokuorta ja aktivoi sen nopeasti, ennen kuin tieto on edes tietoista, mikä mahdollistaa välittömän reagoinnin vaaraan. Hitaampi ”korkea tie” kulkee talamuksesta aivokuoren kautta, ja aivokuoren käsittely tuo mukaan ärsykkeen yksityiskohdat. LeDoux’n tutkimukset pelon ehdollistumisesta osoittivat mantelitumakkeen keskeisen roolin pelkomuistojen oppimisessa, tallentamisessa ja ilmaisussa.",
    sources: [OPENSTAX_10_4, SIMIC, LEDOUX],
  },
  {
    id: "tunteet-07",
    topic: "tunteet",
    type: "tf",
    level: 2,
    ideas: ["kasvopalautehypoteesi"],
    prompt:
      "Strackin ym. (1988) kokeessa sarjakuvat arvioitiin hauskemmiksi, kun koehenkilö piti kynää suussaan tavalla, joka esti hymyyn tarvittavien lihasten käytön.",
    answer: false,
    explanation:
      "Tulos oli päinvastainen: sarjakuvat koettiin hauskemmiksi, kun kynän asento helpotti hymylihasten käyttöä. Tämä tukee kasvopalautehypoteesia (facial feedback hypothesis), jonka mukaan kasvojen liikkeet vaikuttavat tunnekokemukseen. Meta-analyysin mukaan vaikutus on kuitenkin pieni ja vaihteleva.",
    sources: [OPENSTAX_10_4, STRACK, COLES],
  },
  {
    id: "tunteet-08",
    topic: "tunteet",
    type: "mc",
    level: 2,
    ideas: ["pelon käsittely ja mantelitumake"],
    prompt:
      "Adolphs ym. (1994) tutkivat potilasta, jonka molemmat mantelitumakkeet olivat vaurioituneet. Mitä hänellä havaittiin?",
    options: [
      "Hän ei tunnistanut pelkoa kasvonilmeistä",
      "Hän ei tunnistanut tuttujen ihmisten kasvoja",
      "Hän tunnisti ilmeet mutta ei pystynyt itse ilmehtimään",
      "Hän ei muistanut uusia tapahtumia",
    ],
    correct: 0,
    explanation:
      "Hän ei tunnistanut pelkoa kasvonilmeistä eikä useita samaan ilmeeseen sisältyviä tunteita, vaikka tunnisti kasvojen henkilöllisyyden normaalisti. Mantelitumake näytti välttämättömältä pelon tunnistamiselle kasvonilmeistä, mutta vaurio aiheutti hyvin rajattuja ongelmia eikä yleistä tunteiden menetystä. Myöhemmin on havaittu, että tällainen potilas (S.M.) tunnistaa pelokkaat kasvot, kun hänen huomionsa ohjataan silmiin, jotka ovat pelon tunnistamisessa tärkein piirre.",
    sources: [ADOLPHS, SIMIC],
  },
  {
    id: "tunteet-09",
    topic: "tunteet",
    type: "open",
    level: 2,
    ideas: ["hypotalamus", "talamus", "pelon käsittely ja mantelitumake", "hippokampus"],
    prompt:
      "Mikä on hypotalamuksen, talamuksen, mantelitumakkeen ja hippokampuksen tehtävä tunteiden käsittelyssä? (Rakenteiden anatomia käsitellään aivojen rakennetta koskevassa aiheessa.)",
    modelAnswer:
      "Hypotalamus käynnistää tunnereaktioon kuuluvan sympaattisen hermoston aktivaation. Talamus välittää aistitietoa sekä mantelitumakkeeseen että aivokuorelle. Mantelitumake käsittelee tunnetietoa, erityisesti pelkoa: sen basolateraalinen osa liittää ärsykkeisiin tunnearvon klassisessa ehdollistumisessa, ja keskitumake säätelee yhteyksillään hypotalamukseen ja aivorunkoon autonomista hermostoa ja hormonitoimintaa. Hippokampus yhdistää tunnekokemuksen kognitioon ja muistiin.",
    keyPoints: [
      "Hypotalamus: sympaattisen hermoston aktivointi tunnereaktiossa",
      "Talamus: välittää aistitiedon mantelitumakkeeseen ja aivokuorelle",
      "Mantelitumake: tunnetiedon (erityisesti pelon) käsittely; tunnearvon liittäminen ärsykkeisiin ja autonomisen hermoston säätely",
      "Hippokampus: tunnekokemuksen yhdistäminen kognitioon ja muistiin",
    ],
    explanation:
      "Limbiset rakenteet toimivat yhdessä: talamus jakaa aistitiedon, mantelitumake arvioi sen tunnemerkityksen, ja hypotalamus ja aivorunko tuottavat kehon vasteen.",
    sources: [OPENSTAX_10_4, SIMIC],
  },
  {
    id: "tunteet-10",
    topic: "tunteet",
    type: "mc",
    level: 3,
    ideas: ["tunneteoriat"],
    prompt:
      "Opettaja pyytää kahta opiskelijaa pitämään luennon. Toinen ilahtuu, koska saa olla huomion keskipisteenä; toinen ahdistuu, koska pelkää esiintymistä. Mikä teoria selittää parhaiten, miksi sama tilanne herättää eri tunteet?",
    options: [
      "Lazaruksen kognitiivis-mediationaalinen teoria: tunne riippuu tilanteen arvioinnista",
      "James–Langen teoria: sama tilanne tuottaa kummallekin saman kehon reaktion ja tunteen",
      "Cannon–Bardin teoria: tunne syntyy talamuksessa tilanteen tulkinnasta riippumatta",
      "Kasvopalautehypoteesi: tunne määräytyy sen mukaan, hymyileekö opiskelija",
    ],
    correct: 0,
    explanation:
      "Arviointiteorian mukaan tunne määräytyy sen mukaan, miten tilanne arvioidaan: myönteinen arvio tuottaa myönteisiä tunteita, kielteinen kielteisiä. Lazaruksen kognitiivis-mediationaalisessa teoriassa arviointi välittää ärsykkeen ja tunnereaktion välillä, ja se on välitön ja usein tiedostamaton.",
    sources: [OPENSTAX_10_4, LAZARUS],
  },
  {
    id: "tunteet-11",
    topic: "tunteet",
    type: "mc",
    level: 3,
    ideas: ["tunneilmaisut ja kulttuuri"],
    prompt:
      "Yhdysvaltalaisessa ja japanilaisessa koehenkilössä herätetään kielteinen tunne ensin heidän ollessaan yksin ja sitten toisen ihmisen läsnä ollessa. Mitä kulttuuristen näyttösääntöjen (display rules) perusteella voi odottaa?",
    options: [
      "Yksin molemmat ilmaisevat tunnettaan, seurassa japanilainen ilmaisee sitä vähemmän",
      "Japanilainen kokee tunteen heikommin, koska tunnekokemus on kulttuurisidonnainen",
      "Kumpikaan ei ilmaise tunnettaan yksin, koska ilmeet ovat viestintää muille",
      "Molemmat ilmaisevat tunnettaan samoin kummassakin tilanteessa, koska ilmeet ovat universaaleja",
    ],
    correct: 0,
    explanation:
      "Ero johtuu näyttösäännöistä. Kulttuuriset näyttösäännöt (display rules) määrittävät, millaisia tunteiden ilmaisuja ja kuinka usein pidetään hyväksyttävinä. Yhdysvaltalaiset ilmaisivat kielteisiä tunteita sekä yksin että muiden seurassa, japanilaiset vain yksin. Itse ilmeet ovat universaaleja, mutta niiden sosiaalinen säätely on opittua; tunneilmeet myös tunnistetaan kaikissa kulttuureissa sattumaa paremmin, tarkimmin oman ryhmän jäseniltä.",
    sources: [OPENSTAX_10_4, MATSUMOTO_WILLINGHAM, ELFENBEIN],
  },
  {
    id: "tunteet-12",
    topic: "tunteet",
    type: "open",
    level: 3,
    ideas: ["tunneteoriat"],
    prompt:
      "Näet pihallasi myrkkykäärmeen. Selitä, miten pelko syntyy James–Langen teorian, Cannon–Bardin teorian ja Schachterin ja Singerin kaksitekijäteorian mukaan.",
    modelAnswer:
      "James–Langen teorian mukaan käärme aiheuttaa ensin kehon kiihtymyksen, kuten sydämen hakkaamisen ja hengityksen kiihtymisen, ja pelko on tämän kehon muutoksen kokemista; eri tunteisiin liittyy erilainen kiihtymyksen kuvio. Cannon–Bardin teorian mukaan kiihtymys ja pelon kokemus syntyvät samanaikaisesti mutta toisistaan riippumatta. Kaksitekijäteorian mukaan käärme aiheuttaa sympaattisen kiihtymyksen, joka tulkitaan tilanteen perusteella peloksi; tunne vaatii siis sekä kiihtymyksen että sen kognitiivisen nimeämisen.",
    keyPoints: [
      "James–Lange: kehon kiihtymys tulee ensin, ja tunne on sen kokemista",
      "Cannon–Bard: kiihtymys ja tunnekokemus syntyvät samanaikaisesti, toisistaan riippumatta",
      "Schachter–Singer: kiihtymys + tilanteeseen perustuva tulkinta (nimeäminen) tuottavat tunteen",
    ],
    explanation:
      "Teoriat eroavat kehon kiihtymyksen ja tunnekokemuksen järjestyksessä sekä siinä, tarvitaanko tunteeseen kognitiivista tulkintaa.",
    sources: [OPENSTAX_10_4, SIMIC, FRIEDMAN],
  },
  {
    id: "tunteet-13",
    topic: "tunteet",
    type: "open",
    level: 3,
    ideas: ["tunteiden säätely"],
    prompt:
      "Vertaa kahta tunteiden säätelyn keinoa, uudelleenarviointia (reappraisal) ja tukahduttamista (suppression): missä tunteen syntyprosessin vaiheessa kumpikin vaikuttaa, ja millaisia seurauksia niillä on?",
    modelAnswer:
      "Grossin prosessimallin mukaan uudelleenarviointi vaikuttaa varhain: tilanne tulkitaan uudella tavalla, jotta sen tunnevaikutus pienenee. Se vähentää sekä tunnekokemusta että tunteen ilmaisua eikä heikennä muistia. Tukahduttaminen vaikuttaa myöhemmin: siinä estetään tunteen ulkoiset merkit. Se vähentää ilmaisua mutta ei tunnekokemusta, heikentää muistia ja lisää sekä tukahduttajan että hänen seuralaisensa fysiologista reaktiivisuutta.",
    keyPoints: [
      "Uudelleenarviointi vaikuttaa varhain: tilanteen tulkinta muutetaan",
      "Uudelleenarviointi vähentää tunnekokemusta ja ilmaisua eikä heikennä muistia",
      "Tukahduttaminen vaikuttaa myöhään: tunteen ilmaisu estetään",
      "Tukahduttaminen ei vähennä tunnekokemusta, heikentää muistia ja lisää fysiologista reaktiivisuutta",
    ],
    explanation:
      "Uudelleenarviointi on usein tukahduttamista tehokkaampi, koska se muuttaa tunnetta ennen kuin se on täysin syntynyt, kun taas tukahduttaminen peittää vain ilmaisun.",
    sources: [GROSS],
  },
  {
    id: "tunteet-14",
    topic: "tunteet",
    type: "open",
    level: 3,
    ideas: ["tunteen ja mielialan ero"],
    prompt:
      "Liisa on ollut koko viikon alakuloinen osaamatta sanoa miksi. Matti suuttuu, kun bussi ajaa hänen ohitseen pysäkillä. Kumpi kokee tunnetta, kumpi mielialaa, ja miksi? Miten Russellin perustason affektin (core affect) käsite selittää eron?",
    modelAnswer:
      "Matti kokee tunnetta: se on suhteellisen voimakas, tietoisesti koettu reaktio, joka kohdistuu johonkin, tässä ohi ajaneeseen bussiin. Liisa kokee mielialaa: se on pitkäkestoisempi ja heikompi tila, joka ei kohdistu tiettyyn syyhyn. Russellin mukaan kummassakin on kyse samasta perustason affektista: se koetaan mielialana, kun se on ”vapaasti leijuvaa”, ja tunteena, kun se liitetään johonkin syyhyn.",
    keyPoints: [
      "Matin suuttumus on tunne: voimakas, johonkin kohdistuva reaktio",
      "Liisan alakulo on mieliala: pitkäkestoisempi, heikompi, ei tiettyä kohdetta tai syytä",
      "Russell: sama perustason affekti on mieliala, kun se on vapaasti leijuvaa, ja tunne, kun se liitetään johonkin syyhyn",
    ],
    explanation:
      "Tunne ja mieliala eroavat voimakkuudeltaan, kestoltaan ja siinä, kohdistuvatko ne johonkin. Russellin mukaan ratkaisevaa on, liitetäänkö perustason affekti johonkin syyhyn.",
    sources: [OPENSTAX_10_4, RUSSELL],
  },
  {
    id: "tunteet-15",
    topic: "tunteet",
    type: "open",
    level: 3,
    ideas: ["tunneilmaisut ja kulttuuri"],
    prompt:
      "Ovatko tunneilmeet universaaleja vai kulttuurisesti opittuja? Perustele tutkimustuloksilla ja selitä, mitä kulttuuri tunteiden ilmaisussa säätelee.",
    modelAnswer:
      "Ilmeet itse ovat universaaleja: synnynnäisesti sokeiden urheilijoiden spontaanit tunneilmeet eivät eronneet näkevien ilmeistä, joten ilmeiden tuottaminen ei riipu havaintoon perustuvasta oppimisesta, ja tunneilmeet tunnistetaan kaikissa kulttuureissa sattumaa paremmin, tarkimmin kuitenkin oman ryhmän jäseniltä. Kulttuuri säätelee ilmaisua näyttösääntöjen kautta: ne määrittävät, millaisia tunteiden ilmaisuja pidetään hyväksyttävinä. Esimerkiksi japanilaiset ilmaisivat kielteisiä tunteita vain yksin, yhdysvaltalaiset myös muiden seurassa.",
    keyPoints: [
      "Synnynnäisesti sokeiden ilmeet eivät eroa näkevien ilmeistä: ilmeiden tuottaminen ei vaadi muiden ilmeiden näkemistä",
      "Tunneilmeet tunnistetaan kaikissa kulttuureissa sattumaa paremmin, tarkimmin oman ryhmän jäseniltä",
      "Näyttösäännöt: kulttuuri määrää, milloin ja millaisia tunteiden ilmaisuja pidetään hyväksyttävinä (esim. japanilaiset ja yhdysvaltalaiset muiden seurassa)",
      "Johtopäätös: ilmeet ovat universaaleja, niiden sosiaalinen säätely opittua",
    ],
    explanation:
      "Universaalius ja kulttuuri eivät sulje toisiaan pois: ilmeiden tuottaminen ja tunnistaminen ovat yhteisiä kaikille, mutta se, milloin ilmeitä näytetään, on opittua.",
    sources: [OPENSTAX_10_4, MATSUMOTO_WILLINGHAM, ELFENBEIN],
  },
  {
    id: "tunteet-16",
    topic: "tunteet",
    type: "mc",
    level: 2,
    ideas: ["kasvopalautehypoteesi"],
    prompt:
      "Mitä kasvopalautehypoteesi (facial feedback hypothesis) väittää, ja mitä sitä koskevien kokeiden meta-analyysi on osoittanut?",
    options: [
      "Kasvojen liikkeet vaikuttavat tunnekokemukseen; vaikutus on pieni ja vaihteleva",
      "Kasvojen liikkeet vaikuttavat tunnekokemukseen; vaikutus on suuri ja toistuu kaikissa kokeissa",
      "Tunnekokemus määrää ilmeen, mutta ilme ei vaikuta kokemukseen; tulos on toistunut hyvin",
      "Muiden ilmeiden näkeminen tarttuu katsojan tunteisiin; vaikutus on suuri ja pysyvä",
    ],
    correct: 0,
    explanation:
      "Kasvopalautehypoteesin mukaan omien kasvojen liikkeet vaikuttavat tunnekokemukseen. Colesin ym. (2019) meta-analyysin mukaan vaikutus on kuitenkin pieni ja vaihteleva.",
    sources: [OPENSTAX_10_4, STRACK, COLES],
  },
  {
    id: "tunteet-17",
    topic: "tunteet",
    type: "open",
    level: 2,
    ideas: ["kasvopalautehypoteesi"],
    prompt:
      "Kuvaa Strackin ym. (1988) kynäkoe: miten koehenkilöiden kasvojen liikkeisiin vaikutettiin, mitä havaittiin ja mitä tulos kertoo kasvopalautehypoteesista?",
    modelAnswer:
      "Koehenkilöt pitivät kynää suussaan joko asennossa, joka helpotti hymyyn tarvittavien lihasten käyttöä, tai asennossa, joka esti sen, ja arvioivat samalla sarjakuvien hauskuutta. Sarjakuvat koettiin hauskemmiksi, kun kynän asento helpotti hymylihasten käyttöä. Tulos tukee kasvopalautehypoteesia, jonka mukaan kasvojen liikkeet vaikuttavat tunnekokemukseen.",
    keyPoints: [
      "Kynän asento suussa joko helpotti tai esti hymylihasten käyttöä",
      "Sarjakuvat arvioitiin hauskemmiksi, kun asento helpotti hymylihasten käyttöä",
      "Tulos tukee kasvopalautehypoteesia: kasvojen liikkeet vaikuttavat tunnekokemukseen",
    ],
    explanation:
      "Kynäkoe on kasvopalautehypoteesin tunnetuin tuki. Myöhemmän meta-analyysin mukaan kasvopalautteen vaikutus tunnekokemukseen on kuitenkin pieni ja vaihteleva.",
    sources: [OPENSTAX_10_4, STRACK, COLES],
  },
  {
    id: "tunteet-18",
    topic: "tunteet",
    type: "mc",
    level: 1,
    ideas: ["hypotalamus"],
    prompt:
      "Näet käärmeen, ja sydämesi alkaa hakata ja hengityksesi kiihtyy. Mikä aivojen rakenne käynnistää tämän tunnereaktioon kuuluvan sympaattisen hermoston aktivaation?",
    options: ["Hypotalamus", "Talamus", "Hippokampus", "Pikkuaivot"],
    correct: 0,
    explanation:
      "Hypotalamus käynnistää tunnereaktioon kuuluvan sympaattisen hermoston aktivaation. Talamus välittää aistitietoa mantelitumakkeeseen ja aivokuorelle, ja hippokampus yhdistää tunnekokemuksen kognitioon ja muistiin. Pikkuaivot osallistuvat hienomotoriikkaan ja motoriseen oppimiseen.",
    sources: [OPENSTAX_10_4, SIMIC, NOTES, OPENSTAX_CNS],
  },
  {
    id: "tunteet-19",
    topic: "tunteet",
    type: "mc",
    level: 3,
    ideas: ["tunteiden säätely"],
    prompt:
      "Opiskelija saa huonon arvosanan ja peittää pettymyksensä ilmeiltään, ettei kukaan huomaisi sitä. Mitä Grossin tutkimusten perusteella on odotettavissa?",
    options: [
      "Pettymys näkyy vähemmän mutta tuntuu yhtä vahvana, ja fysiologinen reaktiivisuus kasvaa",
      "Pettymys sekä näkyy että tuntuu vähemmän, koska opiskelija tulkitsee tilanteen uudelleen",
      "Pettymys tuntuu vähemmän kuin ilman peittämistä, mutta tilanne jää heikommin mieleen",
      "Pettymys näkyy vähemmän, ja tilanne jää tavallista paremmin opiskelijan mieleen",
    ],
    correct: 0,
    explanation:
      "Opiskelija tukahduttaa tunteensa: tukahduttaminen vaikuttaa tunteen syntyprosessin myöhäisessä vaiheessa estämällä tunteen ulkoiset merkit. Se vähentää ilmaisua mutta ei tunnekokemusta, heikentää muistia ja lisää fysiologista reaktiivisuutta. Tunnekokemusta vähentäisi uudelleenarviointi, joka ei heikennä muistia.",
    sources: [GROSS],
  },
];

export default questions;
