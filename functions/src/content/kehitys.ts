import type { Question } from "./types.js";

const NOTES = "Luentomuistiinpanot";
const OPENSTAX_EMBRYO =
  "Betts, J. G., Young, K. A., Wise, J. A. ym. (2022). Anatomy and Physiology 2e, luku 13.1: The Embryologic Perspective. OpenStax, Rice University.";
const OPENSTAX_CNS =
  "Betts, J. G., Young, K. A., Wise, J. A. ym. (2022). Anatomy and Physiology 2e, luku 13.2: The Central Nervous System. OpenStax, Rice University.";
const HUTTENLOCHER =
  "Huttenlocher, P. R. & Dabholkar, A. S. (1997). Regional differences in synaptogenesis in human cerebral cortex. Journal of Comparative Neurology, 387(2), 167–178.";

const questions: Question[] = [
  {
    id: "kehitys-01",
    topic: "kehitys",
    type: "mc",
    level: 1,
    ideas: ["aivojen sikiökehityksen vaiheet"],
    prompt: "Mistä alkion kudoksesta hermosto kehittyy?",
    options: [
      "Uloimmasta alkiokerroksesta (ektodermista)",
      "Sisimmästä alkiokerroksesta (endodermista)",
      "Keskimmäisestä alkiokerroksesta (mesodermista)",
      "Istukan soluista, jotka vaeltavat alkioon",
    ],
    correct: 0,
    explanation:
      "Uloin alkiokerros poimuttuu ja kuroutuu hermostoputkeksi; tätä kutsutaan neurulaatioksi. Hermostoputken etuosasta kehittyvät aivot ja takaosasta selkäydin; endodermista kehittyvät esimerkiksi ruoansulatuskanavan limakalvot ja mesodermista suurin osa lihas- ja sidekudoksista.",
    sources: [NOTES, OPENSTAX_EMBRYO],
  },
  {
    id: "kehitys-02",
    topic: "kehitys",
    type: "mc",
    level: 1,
    ideas: ["synapsien muodostus ja karsinta"],
    prompt: "Mitä synaptogeneesi tarkoittaa?",
    options: [
      "Soluliitosten eli synapsien muodostumista",
      "Uusien hermosolujen syntymistä solujen jakautuessa",
      "Hermosolujen vaellusta kohdealueilleen",
      "Myeliinitupen muodostumista aksonin ympärille",
    ],
    correct: 0,
    explanation:
      "Synaptogeneesissä solut kasvattavat tuoja- ja viejähaarakkeita sekä niiden välisiä soluliitoksia. Solujen syntyminen on neurogeneesiä, vaellus migraatiota ja myeliinitupen muodostuminen myelinaatiota.",
    sources: [NOTES],
  },
  {
    id: "kehitys-03",
    topic: "kehitys",
    type: "tf",
    level: 1,
    ideas: ["synapsien muodostus ja karsinta"],
    prompt: "Ohjelmoitu solukuolema on normaali osa hermoston kehitystä.",
    answer: true,
    explanation:
      "Kehityksen aikana sekä soluja että soluliitoksia karsitaan: osa soluista kuolee ohjelmoidusti, ja osa yhteyksistä karsiutuu aktiivisuuden perusteella.",
    sources: [NOTES],
  },
  {
    id: "kehitys-04",
    topic: "kehitys",
    type: "tf",
    level: 1,
    ideas: ["synapsien muodostus ja karsinta"],
    prompt:
      "Aivokuoressa synapseja muodostuu varhaislapsuudessa enemmän kuin lopulta tarvitaan, ja osa niistä karsiutuu myöhemmin lapsuudessa ja nuoruudessa.",
    answer: true,
    explanation:
      "Huttenlocherin ja Dabholkarin (1997) aineistossa synapseja tuotettiin vauvaiässä ylimäärin, synapsitiheys pysyi korkeana myöhäislapsuuteen asti, ja sitten alkoi synapsien nettokarsinta. Karsinta etenee alueittain eri tahtiin: kuuloaivokuorella se päättyy noin 12 vuoden iässä, otsalohkon etuosassa se jatkuu nuoruusiän puoliväliin.",
    sources: [NOTES, HUTTENLOCHER],
  },
  {
    id: "kehitys-05",
    topic: "kehitys",
    type: "mc",
    level: 1,
    ideas: ["aivojen sikiökehityksen vaiheet"],
    prompt: "Mitä etuaivoista (prosencephalon) kehittyy?",
    options: [
      "Isoaivot ja väliaivot",
      "Aivosilta, ydinjatkos ja pikkuaivot",
      "Keskiaivot",
      "Selkäydin",
    ],
    correct: 0,
    explanation:
      "Kolmesta primaarisesta aivorakkulasta etuaivot jakautuvat isoaivoiksi (telencephalon) ja väliaivoiksi (diencephalon), keskiaivot (mesencephalon) eivät jakaudu, ja taka-aivoista (rhombencephalon) kehittyvät aivosilta, pikkuaivot ja ydinjatkos. Selkäydin kehittyy hermostoputken takaosasta.",
    sources: [NOTES, OPENSTAX_EMBRYO],
  },
  {
    id: "kehitys-06",
    topic: "kehitys",
    type: "order",
    level: 2,
    ideas: ["aivojen sikiökehityksen vaiheet"],
    prompt: "Järjestä aivojen sikiökehityksen vaiheet oikeaan järjestykseen.",
    items: [
      "Uloin alkiokerros poimuttuu ja kuroutuu hermostoputkeksi",
      "Hermostoputken etuosaan muodostuu kolme primaarista aivorakkulaa",
      "Primaarisista aivorakkuloista muodostuu viisi sekundaarista aivorakkulaa",
      "Isoaivot kasvavat ja aivokuori poimuttuu",
    ],
    explanation:
      "Ensin syntyy hermostoputki (neurulaatio). Sen etuosa laajenee kolmeksi primaariseksi rakkulaksi (etu-, keski- ja taka-aivot), joista muodostuu viisi sekundaarista rakkulaa. Isoaivojen kasvaessa kallon rajallisessa tilassa aivokuori poimuttuu.",
    sources: [NOTES, OPENSTAX_EMBRYO, OPENSTAX_CNS],
  },
  {
    id: "kehitys-07",
    topic: "kehitys",
    type: "mc",
    level: 2,
    ideas: ["aivokuoren kerrosten muodostuminen"],
    prompt: "Missä järjestyksessä aivokuoren kerrokset syntyvät, kun uudet hermosolut vaeltavat paikoilleen?",
    options: [
      "Syvimmät ensin: L6 → L5 → L4 → L3 → L2",
      "Pinnallisimmat ensin: L2 → L3 → L4 → L5 → L6",
      "Kerrokset L2–L6 syntyvät samanaikaisesti",
      "Keskimmäinen ensin: L4, sitten L3 ja L5, lopuksi L2 ja L6",
    ],
    correct: 0,
    explanation:
      "Kukin uusi soluaalto kerrostuu edellisen päälle eli lähemmäs aivojen pintaa, joten syvät kerrokset syntyvät ensin ja pinnalliset viimeisinä. Hermosolujen jälkeen ventrikulaarialueella alkaa gliasolujen tuotanto (gliogeneesi).",
    sources: [NOTES],
  },
  {
    id: "kehitys-08",
    topic: "kehitys",
    type: "mc",
    level: 2,
    ideas: ["aivokuoren kerrosten muodostuminen"],
    prompt:
      "Mikä määrittää ventrikulaarialueella syntyvän solun tyypin (eksitatorinen vai inhibitorinen) ja sen, mihin aivokuoren kerrokseen se päätyy?",
    options: [
      "Solun syntypaikka ja syntymäaika",
      "Talamuksen tuottama aktiivisuus",
      "Syntymän jälkeinen aistikokemus",
      "Solun aksonin ympärille muodostuvan myeliinitupen paksuus",
    ],
    correct: 0,
    explanation:
      "Solun tyyppi ja kerrosidentiteetti määräytyvät jo sen syntypaikan ja -ajan perusteella. Talamuksen tuottama aktiivisuus ja kemialliset pitoisuusgradientit vaikuttavat myöhemmin siihen, millaiseksi alueeksi aivokuoren osa erikoistuu (alueidentiteetti).",
    sources: [NOTES],
  },
  {
    id: "kehitys-09",
    topic: "kehitys",
    type: "open",
    level: 2,
    ideas: ["hermosolujen vaellus", "synapsien muodostus ja karsinta", "aivoalueiden eriaikainen kypsyminen ja myelinaatio"],
    prompt: "Kuvaile hermoston kehityksen perustapahtumat pääpiirteissään.",
    modelAnswer:
      "Ensin solut jakautuvat nopeasti, ja syntyy aivojen aihio eli hermostoputki. Hermostoputken sisäpinnalla syntyneet solut vaeltavat kohdealueilleen ja erilaistuvat eri tyyppisiksi hermosoluiksi. Solut kasvattavat tuoja- ja viejähaarakkeita ja muodostavat synapseja, minkä jälkeen soluja ja liitoksia karsitaan ohjelmoidun solukuoleman ja aktiivisuuden perusteella. Lisäksi aksonien ympärille muodostuu impulssin kulkua nopeuttava myeliinituppi.",
    keyPoints: [
      "Solujen jakautuminen, josta syntyy aivojen aihio (hermostoputki)",
      "Solujen vaellus kohdealueilleen ja erilaistuminen",
      "Haarakkeiden ja synapsien muodostuminen sekä solujen ja liitosten karsinta",
      "Myeliinitupen muodostuminen aksonien ympärille",
    ],
    explanation:
      "Vaiheet menevät osittain päällekkäin: esimerkiksi synaptogeneesi ja myelinaatio etenevät samanaikaisesti, ja karsinta jatkuu osin nuoruusikään asti.",
    sources: [NOTES, HUTTENLOCHER],
  },
  {
    id: "kehitys-10",
    topic: "kehitys",
    type: "mc",
    level: 3,
    ideas: ["synapsien muodostus ja karsinta"],
    prompt: "Mikä seuraavista kuvaa parhaiten, miten kehittyvän hermoston alustavat kytkennät hienosäätyvät?",
    options: [
      "Spontaani ja aistien tuottama aktiivisuus muovaa yhteyksiä ja karsii niitä",
      "Geenit määräävät yhteydet, eikä hermosolujen aktiivisuus vaikuta niihin",
      "Hienosäätö alkaa syntymän jälkeen, koska sikiön hermosolut eivät ole aktiivisia",
      "Alustavat yhteydet säilyvät, ja hienosäätö tapahtuu lisäämällä uusia yhteyksiä",
    ],
    correct: 0,
    explanation:
      "Alustava kytkentä syntyy aksonin kasvukartion molekulaarisen ohjauksen avulla (kontaktiohjaus sekä kemiallisiin pitoisuuksiin perustuva houkuttelu ja hylkiminen). Sen jälkeen kytkentä muovautuu ja osa yhteyksistä karsiutuu aktivaation perusteella. Aktivaatio voi olla spontaania jo ennen kuin aistit välittävät tietoa ympäristöstä.",
    sources: [NOTES],
  },
  {
    id: "kehitys-11",
    topic: "kehitys",
    type: "open",
    level: 3,
    ideas: ["hermosolujen vaellus"],
    prompt:
      "Vertaa säteittäistä ja tangentiaalista vaellusta: mistä mihin solut liikkuvat, ja mitä niiden avulla liikkuvat?",
    modelAnswer:
      "Säteittäisessä vaelluksessa solut liikkuvat hermostoputken sisäpinnalta (ventrikulaarialueelta) kohti sen ulko-osia pitkin gliasolujen muodostamia ”kiipeilyköysiä”; näin vaeltavat aivokuoren eksitatoriset hermosolut. Tangentiaalisessa vaelluksessa solut liikkuvat sivusuunnassa ganglionaarisista ulokkeista kohti aivokuorta; näin vaeltavat inhibitoriset hermosolut.",
    keyPoints: [
      "Säteittäinen vaellus kulkee sisäpinnalta kohti ulko-osia (pintaa)",
      "Säteittäisessä vaelluksessa solut liikkuvat gliasolujen muodostamia ”kiipeilyköysiä” pitkin",
      "Tangentiaalinen vaellus kulkee sivusuunnassa ganglionaarisista ulokkeista kohti aivokuorta",
      "Säteittäisesti vaeltavat eksitatoriset, tangentiaalisesti inhibitoriset hermosolut",
    ],
    explanation:
      "Kahden vaellusreitin ansiosta aivokuoreen päätyy sekä eksitatorisia että inhibitorisia hermosoluja, vaikka ne syntyvät eri paikoissa.",
    sources: [NOTES],
  },
  {
    id: "kehitys-12",
    topic: "kehitys",
    type: "open",
    level: 3,
    ideas: ["aivoalueiden eriaikainen kypsyminen ja myelinaatio", "synapsien muodostus ja karsinta"],
    prompt:
      "Huttenlocher ja Dabholkar (1997) havaitsivat, että synapsitiheys saavuttaa huippunsa kuuloaivokuorella noin 3 kuukauden iässä mutta otsalohkon etuosassa vasta 15 kuukauden iän jälkeen, ja että karsinta jatkuu otsalohkon etuosassa nuoruusiän puoliväliin. Mitä tämä kertoo aivojen kehityksestä?",
    modelAnswer:
      "Aivoalueet kehittyvät eri tahdissa: aistialue kuten kuuloaivokuori kypsyy aikaisemmin kuin otsalohkon etuosa, joka on keskeinen toiminnanohjaukselle. Molemmilla alueilla synapseja tuotetaan ensin ylimäärin ja karsitaan myöhemmin, mutta otsalohkon etuosassa tämä hienosäätö kestää pitkälle nuoruusikään.",
    keyPoints: [
      "Eri aivoalueet kehittyvät eri tahdissa",
      "Aistialueet (kuuloaivokuori) kypsyvät aikaisemmin kuin otsalohkon etuosa",
      "Synapseja tuotetaan ensin ylimäärin ja karsitaan myöhemmin",
      "Otsalohkon etuosan hienosäätö jatkuu nuoruusikään",
    ],
    explanation:
      "Tutkijoiden mukaan synapsien muodostuminen ja karsinta ovat ihmisellä heterokronisia eli ajoittuvat aivokuoren eri alueilla eri aikoihin.",
    sources: [HUTTENLOCHER, NOTES],
  },
  {
    id: "kehitys-13",
    topic: "kehitys",
    type: "open",
    level: 2,
    ideas: ["aivokuoren kerrosten muodostuminen"],
    prompt:
      "Kuvaile, miten aivokuoren kerrokset muodostuvat: missä järjestyksessä ne syntyvät ja miksi, mikä määrää hermosolun tyypin ja kerroksen, ja mikä vaikuttaa myöhemmin siihen, millaiseksi alueeksi aivokuoren osa erikoistuu?",
    modelAnswer:
      "Ventrikulaarialueella syntyvät hermosolut vaeltavat kohti pintaa, ja kukin uusi soluaalto kerrostuu edellisen päälle, joten syvimmät kerrokset syntyvät ensin (L6 → L5 → L4 → L3 → L2) ja sen jälkeen alkaa gliasolujen tuotanto. Solun syntypaikka ja syntymäaika määräävät sen tyypin (eksitatorinen tai inhibitorinen) ja kerroksen. Aivokuoren alueiden myöhempi erikoistuminen (alueidentiteetti) taas perustuu kemiallisiin pitoisuusgradientteihin ja talamuksen tuottamaan aktiivisuuteen.",
    keyPoints: [
      "Uusi soluaalto kerrostuu edellisen päälle, joten syvimmät kerrokset syntyvät ensin ja pinnallisimmat viimeisinä",
      "Solun syntypaikka ja syntymäaika määräävät sen tyypin ja kerroksen",
      "Alueiden myöhempi erikoistuminen perustuu kemiallisiin pitoisuusgradientteihin ja talamuksen tuottamaan aktiivisuuteen",
    ],
    explanation:
      "Solun tyyppi ja kerros ratkeavat siis jo sen syntyessä, kun taas aivokuoren alueen toiminnallinen erikoistuminen muovautuu vasta myöhemmin.",
    sources: [NOTES],
  },
  {
    id: "kehitys-14",
    topic: "kehitys",
    type: "mc",
    level: 2,
    ideas: ["hermosolujen vaellus"],
    prompt: "Miten aivokuoren inhibitoriset hermosolut päätyvät aivokuorelle?",
    options: [
      "Ne vaeltavat sivusuunnassa ganglionaarisista ulokkeista kohti aivokuorta",
      "Ne kiipeävät gliasolujen ”kiipeilyköysiä” pitkin ventrikulaarialueelta pintaan",
      "Ne syntyvät aivokuoren pinnalla ja vaeltavat sieltä kohti ventrikulaarialuetta",
      "Ne eivät vaella, vaan eksitatoriset solut muuttuvat paikallaan inhibitorisiksi",
    ],
    correct: 0,
    explanation:
      "Inhibitoriset hermosolut vaeltavat tangentiaalisesti eli sivusuunnassa ganglionaarisista ulokkeista. Gliasolujen kiipeilyköysiä pitkin hermostoputken sisäpinnalta kohti ulko-osia vaeltavat säteittäisesti aivokuoren eksitatoriset hermosolut, ja solun tyyppi määräytyy jo sen syntypaikan ja -ajan perusteella.",
    sources: [NOTES],
  },
  {
    id: "kehitys-15",
    topic: "kehitys",
    type: "order",
    level: 3,
    ideas: ["aivoalueiden eriaikainen kypsyminen ja myelinaatio", "synapsien muodostus ja karsinta"],
    prompt: "Järjestä Huttenlocherin ja Dabholkarin (1997) havainnot siihen järjestykseen, jossa ne tapahtuvat lapsen kehityksessä.",
    items: [
      "Synapsitiheys saavuttaa huippunsa kuuloaivokuorella",
      "Synapsitiheys saavuttaa huippunsa otsalohkon etuosassa",
      "Synapsien karsinta päättyy kuuloaivokuorella",
      "Synapsien karsinta päättyy otsalohkon etuosassa",
    ],
    explanation:
      "Synapsitiheys huipentuu kuuloaivokuorella noin 3 kuukauden iässä ja otsalohkon etuosassa vasta 15 kuukauden iän jälkeen, eli molemmat huiput osuvat varhaislapsuuteen. Karsinta ajoittuu vasta myöhäislapsuuteen: se päättyy kuuloaivokuorella noin 12 vuoden iässä mutta jatkuu otsalohkon etuosassa nuoruusiän puoliväliin. Aistialue kypsyy siis aikaisemmin kuin otsalohkon etuosa.",
    sources: [HUTTENLOCHER],
  },
];

export default questions;
