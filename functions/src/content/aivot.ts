import type { Question } from "./types.js";

const NOTES = "Luentomuistiinpanot";
const OPENSTAX_CNS =
  "Betts, J. G., Young, K. A., Wise, J. A. ym. (2022). Anatomy and Physiology 2e, luku 13.2: The Central Nervous System. OpenStax, Rice University.";
const OPENSTAX_MOTOR =
  "Betts, J. G., Young, K. A., Wise, J. A. ym. (2022). Anatomy and Physiology 2e, luku 14.3: Motor Responses. OpenStax, Rice University.";
const AZEVEDO =
  "Azevedo, F. A. C., Carvalho, L. R. B., Grinberg, L. T. ym. (2009). Equal numbers of neuronal and nonneuronal cells make the human brain an isometrically scaled-up primate brain. Journal of Comparative Neurology, 513(5), 532–541.";
const HERCULANO =
  "Herculano-Houzel, S. (2009). The human brain in numbers: a linearly scaled-up primate brain. Frontiers in Human Neuroscience, 3, 31.";

const questions: Question[] = [
  {
    id: "aivot-01",
    topic: "aivot",
    type: "match",
    level: 1,
    ideas: ["aivokuoren primaarialueet"],
    prompt: "Yhdistä aivokuoren primaari alue ja lohko, jossa se sijaitsee.",
    pairs: [
      ["Primaari näköalue", "Takaraivolohko (okkipitaalilohko)"],
      ["Primaari kuuloalue", "Ohimolohko (temporaalilohko)"],
      ["Primaari somatosensorinen (tunto) alue", "Päälakilohko (parietaalilohko)"],
      ["Primaari liikealue", "Otsalohko (frontaalilohko)"],
    ],
    explanation:
      "Kumpikin aivopuolisko jakautuu neljään lohkoon. Primaarien alueiden ympärillä on sekundaarisia alueita, ja muu aivokuori on assosiaatioaluetta. Liike- ja tuntoalue ovat vierekkäin keskiuurteen eri puolilla: liikealue sen edessä otsalohkossa, tuntoalue sen takana päälakilohkossa.",
    sources: [NOTES, OPENSTAX_CNS],
  },
  {
    id: "aivot-02",
    topic: "aivot",
    type: "mc",
    level: 1,
    ideas: ["prefrontaalinen aivokuori"],
    prompt:
      "Mikä aivojen osa on keskeinen toiminnanohjaukselle, suunnitelmallisuudelle, työmuistille sekä tarkkaavaisuuden ja tunteiden säätelylle?",
    options: [
      "Prefrontaalinen aivokuori",
      "Takaraivolohkon näköaivokuori",
      "Pikkuaivot (cerebellum)",
      "Ydinjatkos (medulla oblongata)",
    ],
    correct: 0,
    explanation:
      "Prefrontaalinen aivokuori eli otsalohkojen etuosa on assosiaatioaluetta, joka yhdistelee tietoa ja ohjaa tavoitteellista toimintaa. Takaraivolohko käsittelee näköä, pikkuaivot hienomotoriikkaa ja oppimista, ja ydinjatkos elintärkeitä refleksejä.",
    sources: [NOTES],
  },
  {
    id: "aivot-03",
    topic: "aivot",
    type: "mc",
    level: 1,
    ideas: ["valkea aine ja aivokurkiainen"],
    prompt: "Mikä rakenne yhdistää vasemman ja oikean aivopuoliskon toisiinsa?",
    options: [
      "Aivokurkiainen",
      "Aivosilta (pons)",
      "Pihtipoimu (gyrus cinguli)",
      "Talamus",
    ],
    correct: 0,
    explanation:
      "Aivokurkiainen (corpus callosum) on komissuraalirata, eli valkean aineen rata, joka yhdistää aivopuoliskot. Aivosilta ei nimestään huolimatta yhdistä isoaivopuoliskoja: se on aivorungon osa. Saman aivopuoliskon osia yhdistävät assosiaatioradat ja aivokuorta alempiin osiin projektioradat.",
    sources: [NOTES],
  },
  {
    id: "aivot-04",
    topic: "aivot",
    type: "tf",
    level: 1,
    ideas: ["ydinjatkos"],
    prompt: "Ydinjatkos säätelee elintärkeitä refleksejä, kuten hengitystä ja sydämen sykettä.",
    answer: true,
    explanation:
      "Koska ydinjatkos säätelee elintärkeitä toimintoja, sen alueen infarkti on usein kohtalokas.",
    sources: [NOTES],
  },
  {
    id: "aivot-05",
    topic: "aivot",
    type: "mc",
    level: 1,
    ideas: ["valkea aine ja aivokurkiainen"],
    prompt: "Mikä seuraavista kuvaa valkeaa ainetta oikein?",
    options: [
      "Se koostuu lähinnä aksoneista, ja myeliinitupet tekevät siitä vaalean",
      "Se koostuu lähinnä hermosolujen soomaosista ja muodostaa aivojen uloimman kerroksen",
      "Se on aivokammioissa ja aivokalvojen välissä kiertävää nestettä",
      "Se koostuu pääosin tyvitumakkeista",
    ],
    correct: 0,
    explanation:
      "Valkea aine on aivokuoren alapuolella, ja se koostuu radoista eli aksonikimpuista, joiden myeliinitupet antavat sille värin. Soomaosista, dendriiteistä ja gliasoluista koostuva harmaa aine muodostaa aivokuoren.",
    sources: [NOTES],
  },
  {
    id: "aivot-06",
    topic: "aivot",
    type: "mc",
    level: 2,
    ideas: ["talamus"],
    prompt: "Mikä on talamuksen tehtävä aistitiedon käsittelyssä?",
    options: [
      "Se on väliasema, joka välittää aistitietoa aivokuoren aistialueille",
      "Se on reseptori, joka muuntaa aistiärsykkeen hermoimpulsseiksi",
      "Se säätelee nälkää, janoa ja ruumiinlämpöä aistitiedon perusteella",
      "Se tuottaa tietoisen aistihavainnon ilman aivokuoren osallistumista",
    ],
    correct: 0,
    explanation:
      "Talamuksen tumakkeissa aistitietoa esikäsitellään ja lähetetään aivokuoren primaareille aistialueille: esimerkiksi näkötieto kulkee talamuksen lateraalisen genikulaattitumakkeen ja kuulotieto mediaalisen genikulaattitumakkeen kautta aivokuorelle; hajua lukuun ottamatta kaikki aistitieto kulkee talamuksen kautta. Talamus ei ole reseptori, ja nälän, janon ja ruumiinlämmön säätely kuuluu hypotalamukselle.",
    sources: [NOTES, OPENSTAX_CNS],
  },
  {
    id: "aivot-07",
    topic: "aivot",
    type: "mc",
    level: 2,
    ideas: ["tyvitumakkeet"],
    prompt: "Mihin tyvitumakkeet (häntätumake, putamen ja globus pallidus) osallistuvat keskeisesti?",
    options: [
      "Tahdonalaisen motoriikan säätelyyn ja taitojen oppimiseen",
      "Hormonierityksen säätelyyn aivolisäkkeen kautta",
      "Hengityksen ja sydämen sykkeen refleksinomaiseen säätelyyn",
      "Aistitiedon välittämiseen aivokuoren primaareille alueille",
    ],
    correct: 0,
    explanation:
      "Tyvitumakkeet ovat isoaivojen syvien osien tumakkeita, jotka säätelevät liikkeitä yhdessä aivokuoren ja aivorungon tumakkeiden kanssa. Hormonieritys kuuluu hypotalamukselle, elintärkeät refleksit ydinjatkokselle ja aistitiedon välitys talamukselle.",
    sources: [NOTES, OPENSTAX_CNS],
  },
  {
    id: "aivot-08",
    topic: "aivot",
    type: "tf",
    level: 2,
    ideas: ["pikkuaivot"],
    prompt:
      "Pikkuaivoissa on vain pieni osa aivojen hermosoluista, koska ne ovat kooltaan pienet.",
    answer: false,
    explanation:
      "Pikkuaivojen neuronitiheys on valtava: niissä on noin 69 miljardia aivojen noin 86 miljardista hermosolusta eli selvästi yli puolet, vaikka ne ovat vain noin 10 % aivojen massasta. Isoaivojen kuorella, joka on yli 80 % aivojen massasta, on vain noin 19 % hermosoluista.",
    sources: [NOTES, AZEVEDO, HERCULANO],
  },
  {
    id: "aivot-09",
    topic: "aivot",
    type: "open",
    level: 2,
    ideas: ["aivokuoren rakenne"],
    prompt:
      "Kuvaile aivokuoren rakennetta: mitä ovat poimut ja uurteet, millainen kerros- ja sarakerakenne sillä on ja mihin Brodmannin alueet perustuvat?",
    modelAnswer:
      "Aivokuori on poimuttunut: poimut (gyrus) ja uurteet (sulcus) lisäävät sen pinta-alaa. Aivokuoressa on yleisimmin kuusi solukerrosta, ja se on järjestäytynyt myös sarakkeiksi, joiden solut käsittelevät samoja asioita. Brodmannin alueet on jaettu sytoarkkitehtuurin eli solurakenteen perusteella.",
    keyPoints: [
      "Poimut (gyrus) ja uurteet (sulcus) lisäävät aivokuoren pinta-alaa",
      "Aivokuoressa on yleisimmin kuusi solukerrosta",
      "Samassa sarakkeessa olevat solut käsittelevät samoja asioita",
      "Brodmannin alueet perustuvat solurakenteeseen (sytoarkkitehtuuriin)",
    ],
    explanation:
      "Poimuttuminen mahdollistaa sen, että pääkallon rajalliseen tilaan mahtuu paljon aivokuorta eli harmaata ainetta.",
    sources: [NOTES, OPENSTAX_CNS],
  },
  {
    id: "aivot-10",
    topic: "aivot",
    type: "open",
    level: 2,
    ideas: ["aivo-selkäydinneste"],
    prompt: "Mikä on aivo-selkäydinneste (likvor), missä sitä on ja mitä se tekee?",
    modelAnswer:
      "Aivo-selkäydinneste täyttää aivokalvojen välisen subaraknoidaalitilan sekä aivokammiot, jotka ovat yhteydessä toisiinsa ja subaraknoidaalitilaan. Se ympäröi ja kelluttaa aivoja ja suojaa niitä iskuilta. Lisäksi se välittää ravinteita ja poistaa kuona-aineita.",
    keyPoints: [
      "Täyttää aivokalvojen välisen subaraknoidaalitilan ja aivokammiot",
      "Kelluttaa aivoja ja suojaa niitä iskuilta",
      "Välittää ravinteita ja poistaa kuona-aineita",
    ],
    explanation:
      "Aivokammioita on neljä: kaksi lateraalikammiota isoaivopuoliskoissa, kolmas kammio väliaivoissa ja neljäs kammio pikkuaivojen edessä; neljäs jatkuu selkäytimen sisään.",
    sources: [NOTES],
  },
  {
    id: "aivot-11",
    topic: "aivot",
    type: "mc",
    level: 3,
    ideas: ["tyvitumakkeet"],
    prompt:
      "Parkinsonin taudissa keskiaivojen mustan tumakkeen (substantia nigra) hermosoluja tuhoutuu. Minkä järjestelmän toiminta häiriintyy, ja millaisia oireita on odotettavissa?",
    options: [
      "Tyvitumakkeiden liikesäätely; liikkeet vähenevät",
      "Ydinjatkoksen refleksit; hengitys ja syke lakkaavat",
      "Talamuksen aistiväliasema; potilas sokeutuu ja kuuroutuu",
      "Hypotalamuksen säätely; ruumiinlämmön säätely pettää",
    ],
    correct: 0,
    explanation:
      "Musta tumake kuuluu keskiaivojen liikettä sääteleviin rakenteisiin ja toimii yhdessä tyvitumakkeiden kanssa: se lähettää dopamiinia juovaiseen tumakkeeseen (häntätumake ja putamen). Kun nämä solut kuolevat, tyvitumakkeiden liikesäätely häiriintyy ja syntyy liikkeitä vähentävä ja köyhdyttävä (hypokineettinen) häiriö.",
    sources: [NOTES, OPENSTAX_CNS],
  },
  {
    id: "aivot-12",
    topic: "aivot",
    type: "mc",
    level: 3,
    ideas: ["pikkuaivot"],
    prompt:
      "Potilaan liikkeet ovat kömpelöitä ja epätarkkoja ja hienomotoriikka on heikentynyt, mutta lihasvoima on normaali ja hän pystyy aloittamaan liikkeet vaivatta. Missä vaurio todennäköisimmin on?",
    options: [
      "Pikkuaivoissa",
      "Ydinjatkoksessa",
      "Hypotalamuksessa",
      "Takaraivolohkon primaarilla näköalueella",
    ],
    correct: 0,
    explanation:
      "Pikkuaivot osallistuvat hienomotoriikkaan ja motoriseen oppimiseen: ne vertaavat isoaivoista tulevaa liiketietoa kehosta tulevaan aistipalautteeseen ja korjaavat lihaksille meneviä käskyjä. Ydinjatkos säätelee elintärkeitä refleksejä, hypotalamus kehon perustoimintoja ja takaraivolohko näköä.",
    sources: [NOTES, OPENSTAX_CNS],
  },
  {
    id: "aivot-13",
    topic: "aivot",
    type: "open",
    level: 3,
    ideas: ["aivokuoren primaarialueet", "kontralateraalisuus"],
    prompt:
      "Aivoinfarkti vaurioittaa potilaan vasemman aivopuoliskon primaaria liikealuetta. Missä lohkossa vaurio on, ja millaisia oireita odottaisit? Perustele.",
    modelAnswer:
      "Primaari liikealue on otsalohkossa, keskiuurteen etupuolella. Vaurio heikentää tai halvaannuttaa kehon oikean puolen tahdonalaisia liikkeitä, koska aivokuorelta selkäytimeen kulkevat liikeradat risteävät pääosin keskiviivan yli eli toimivat kontralateraalisesti.",
    keyPoints: [
      "Primaari liikealue on otsalohkossa",
      "Oireena kehon oikean puolen liikkeiden heikkous tai halvaus",
      "Perusteluna se, että liikeradat risteävät keskiviivan yli (kontralateraalisuus)",
    ],
    explanation:
      "Aivokuoren liikealueelta lähtevät liikekäskyt kulkevat radassa, jonka säikeet pääosin vaihtavat puolta ennen selkäydintä. Siksi toisen aivopuoliskon vaurio näkyy kehon vastakkaisella puolella.",
    sources: [NOTES, OPENSTAX_CNS, OPENSTAX_MOTOR],
  },
];

export default questions;
