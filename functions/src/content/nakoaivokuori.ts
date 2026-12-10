import type { Question } from "./types.js";

const NOTES = "Luentomuistiinpanot";
const KANWISHER =
  "Kanwisher, N., McDermott, J. & Chun, M. M. (1997). The fusiform face area: a module in human extrastriate cortex specialized for face perception. Journal of Neuroscience, 17(11), 4302–4311.";
const EPSTEIN =
  "Epstein, R. & Kanwisher, N. (1998). A cortical representation of the local visual environment. Nature, 392(6676), 598–601.";
const DOWNING =
  "Downing, P. E., Jiang, Y., Shuman, M. & Kanwisher, N. (2001). A cortical area selective for visual processing of the human body. Science, 293(5539), 2470–2473.";
const HUBEL_WIESEL =
  "Hubel, D. H. & Wiesel, T. N. (1968). Receptive fields and functional architecture of monkey striate cortex. Journal of Physiology, 195(1), 215–243.";
const GOODALE_MILNER =
  "Goodale, M. A. & Milner, A. D. (1992). Separate visual pathways for perception and action. Trends in Neurosciences, 15(1), 20–25.";
const GOODALE_1991 =
  "Goodale, M. A., Milner, A. D., Jakobson, L. S. & Carey, D. P. (1991). A neurological dissociation between perceiving objects and grasping them. Nature, 349(6305), 154–156.";
const MARTINAUD =
  "Martinaud, O. (2017). Visual agnosia and focal brain injury. Revue Neurologique, 173(7–8), 451–460.";
const RIDDOCH =
  "Riddoch, M. J. & Humphreys, G. W. (2003). Visual agnosia. Neurologic Clinics, 21(2), 501–520.";
const LIVINGSTONE =
  "Livingstone, M. & Hubel, D. (1988). Segregation of form, color, movement, and depth: anatomy, physiology, and perception. Science, 240(4853), 740–749.";

const questions: Question[] = [
  {
    id: "nakoaivokuori-01",
    topic: "nakoaivokuori",
    type: "match",
    level: 1,
    ideas: ["erikoistuneet näköalueet"],
    prompt: "Yhdistä näköjärjestelmän alue siihen, mitä se erityisesti käsittelee.",
    pairs: [
      ["V4", "Väri"],
      ["V5 (MT)", "Liike"],
      ["FFA (fusiform face area)", "Kasvot"],
      ["PPA (parahippocampal place area)", "Paikat ja näkymät"],
      ["EBA (extrastriate body area)", "Ihmisen keho"],
    ],
    explanation:
      "V4 ja V5/MT on tunnistettu hermosolujen vasteiden perusteella, FFA, PPA ja EBA puolestaan fMRI-tutkimuksissa. Esimerkiksi PPA reagoi voimakkaasti paikkoja esittäviin näkymiin, vain heikosti yksittäisiin esineisiin eikä lainkaan kasvoihin.",
    sources: [NOTES, KANWISHER, EPSTEIN, DOWNING],
  },
  {
    id: "nakoaivokuori-02",
    topic: "nakoaivokuori",
    type: "mc",
    level: 1,
    ideas: ["ventraalinen ja dorsaalinen näköreitti"],
    prompt: "Minne ventraalinen ”mitä/mikä”-reitti kulkee V1:n jälkeen?",
    options: [
      "Takaraivolohkosta ohimolohkoon",
      "Takaraivolohkosta päälakilohkoon",
      "Otsalohkosta takaraivolohkoon",
      "Ohimolohkosta pikkuaivoihin",
    ],
    correct: 0,
    explanation:
      "Ventraalinen reitti kulkee takaraivolohkosta ohimolohkoon ja vastaa esineiden ja kasvojen tunnistamisesta. Dorsaalinen ”missä/miten”-reitti kulkee takaraivolohkosta päälakilohkoon.",
    sources: [NOTES, GOODALE_MILNER],
  },
  {
    id: "nakoaivokuori-03",
    topic: "nakoaivokuori",
    type: "tf",
    level: 1,
    ideas: ["näköaivokuoren hierarkkinen käsittely"],
    prompt: "Mitä ”ylemmäs” näköjärjestelmässä edetään, sitä monimutkaisempia piirteitä yksittäiset hermosolut koodaavat.",
    answer: true,
    explanation:
      "V1:n piirredetektorit reagoivat yksinkertaisiin piirteisiin, kuten viivan suuntaan, kun taas ylemmillä alueilla (esim. IT-alueella) solut reagoivat kompleksisiin ärsykkeisiin, kuten kasvoihin. Tämä on näköjärjestelmän hierarkkisuutta.",
    sources: [NOTES],
  },
  {
    id: "nakoaivokuori-04",
    topic: "nakoaivokuori",
    type: "mc",
    level: 1,
    ideas: ["näköaivokuoren hierarkkinen käsittely"],
    prompt: "Hubel ja Wiesel kuvasivat V1:n yksinkertaiset (simple) ja kompleksiset (complex) solut. Mihin ärsykkeen piirteeseen nämä piirredetektorit ovat erityisen herkkiä?",
    options: [
      "Viivan tai reunan suuntaukseen",
      "Kasvojen henkilöllisyyteen ja ilmeisiin",
      "Esineen nimeen ja käyttötarkoitukseen",
      "Äänen korkeuteen ja voimakkuuteen",
    ],
    correct: 0,
    explanation:
      "V1:n solut ovat herkkiä viivan tai reunan suuntaukselle (orientaatiolle), ja samaa suuntausta suosivat solut ovat järjestyneet sarakkeiksi. Yksinkertaiset solut ovat hierarkian alimmalla tasolla ja kompleksiset solut sen yläpuolella.",
    sources: [NOTES, HUBEL_WIESEL],
  },
  {
    id: "nakoaivokuori-05",
    topic: "nakoaivokuori",
    type: "mc",
    level: 2,
    ideas: ["erikoistuneet näköalueet"],
    prompt: "Mitä Kanwisher ym. (1997) havaitsivat FFA-alueesta (fusiform face area)?",
    options: [
      "Se aktivoitui kasvoihin voimakkaammin kuin muihin kohteisiin",
      "Se aktivoitui käsiin yhtä voimakkaasti kuin kasvoihin",
      "Se aktivoitui voimakkaimmin sekoitettuihin kasvokuviin",
      "Se aktivoitui voimakkaimmin paikkoja esittäviin näkymiin",
    ],
    correct: 0,
    explanation:
      "FFA reagoi kasvoihin voimakkaammin kuin tavallisiin esineisiin, taloihin, käsiin tai sekoitettuihin kasvokuviin, joten se on valikoiva nimenomaan kasvoille. Luennon mukaan se osallistuu erityisesti kasvojen yksilöllisten piirteiden erotteluun; paikkojen näkymiin reagoi PPA.",
    sources: [NOTES, KANWISHER],
  },
  {
    id: "nakoaivokuori-06",
    topic: "nakoaivokuori",
    type: "tf",
    level: 2,
    ideas: ["visuaalinen agnosia"],
    prompt: "Visuaalinen agnosia johtuu silmän tai näköhermon vauriosta.",
    answer: false,
    explanation:
      "Visuaalinen agnosia on aivoperäinen kyvyttömyys tunnistaa esineitä. Se ei johdu näön perustoimintojen viasta, vaan tunnistamisen häiriöstä aivoissa.",
    sources: [NOTES, MARTINAUD],
  },
  {
    id: "nakoaivokuori-07",
    topic: "nakoaivokuori",
    type: "mc",
    level: 2,
    ideas: ["visuaalinen agnosia"],
    prompt:
      "Potilaan näköhavainto on tutkimuksissa säilynyt, mutta hän ei silti tunnista näkemäänsä esinettä, koska havaintoa ei saada yhdistettyä muistissa olevaan tietoon. Mistä on kyse?",
    options: [
      "Assosiatiivisesta agnosiasta",
      "Apperseptiivisestä agnosiasta",
      "Optisesta ataksiasta",
      "Hemianopiasta",
    ],
    correct: 0,
    explanation:
      "Assosiatiivisessa agnosiassa havainto on muodostunut, mutta sen yhdistäminen tallennettuun tietoon tai merkitykseen epäonnistuu. Apperseptiivisessä agnosiassa häiriö on jo havainnon muodostamisvaiheessa.",
    sources: [NOTES, RIDDOCH, MARTINAUD],
  },
  {
    id: "nakoaivokuori-08",
    topic: "nakoaivokuori",
    type: "open",
    level: 2,
    ideas: ["ventraalinen ja dorsaalinen näköreitti", "visuaalinen agnosia"],
    prompt: "Kuvaile ventraalinen ja dorsaalinen näköreitti: mihin kumpikin kulkee, mistä se vastaa ja mitä vaurio aiheuttaa?",
    modelAnswer:
      "Ventraalinen ”mitä/mikä”-reitti kulkee takaraivolohkosta ohimolohkoon ja vastaa esineiden ja kasvojen tunnistamisesta; vaurio aiheuttaa agnosioita, kuten prosopagnosian, vaikka näkökenttä olisi kunnossa. Dorsaalinen ”missä/miten”-reitti kulkee takaraivolohkosta päälakilohkoon ja vastaa liikkeestä, tilasuhteista ja näön ohjaamasta toiminnasta, kuten tarttumisesta; vaurio aiheuttaa optista ataksiaa, jossa ihminen näkee ja tunnistaa esineen, mutta käsi ei löydä sitä.",
    keyPoints: [
      "Ventraalinen: takaraivolohko → ohimolohko; esineiden ja kasvojen tunnistus",
      "Ventraalisen vaurio: agnosia/prosopagnosia",
      "Dorsaalinen: takaraivolohko → päälakilohko; liike, tilasuhteet, visuomotorinen ohjaus",
      "Dorsaalisen vaurio: optinen ataksia (tunnistaa, mutta ei osu tarttuessaan)",
    ],
    explanation:
      "Reitit jakavat näkötiedon käsittelyn tunnistamiseen ja toiminnan ohjaukseen, ja niiden vauriot tuottavat toisilleen vastakkaiset oirekuvat.",
    sources: [NOTES, GOODALE_MILNER],
  },
  {
    id: "nakoaivokuori-09",
    topic: "nakoaivokuori",
    type: "mc",
    level: 3,
    ideas: ["ventraalinen ja dorsaalinen näköreitti"],
    prompt:
      "Ennenaikaisesti syntynyt 6-vuotias näkee ja tunnistaa kasvot hyvin, mutta hänellä on vaikeuksia liikkeen havaitsemisessa ja tilasuhteiden hahmottamisessa. Mikä selitys sopii parhaiten?",
    options: [
      "Dorsaalinen reitti on häiriintynyt, ventraalinen toimii",
      "Ventraalinen reitti on häiriintynyt, dorsaalinen toimii",
      "Molemmat V1-alueet ovat vaurioituneet",
      "Verkkokalvon P-solut puuttuvat",
    ],
    correct: 0,
    explanation:
      "Kasvojen tunnistaminen kertoo, että ventraalinen ”mitä/mikä”-reitti toimii. Liike ja tilasuhteet kuuluvat dorsaaliselle ”missä/miten”-reitille, ja molemminpuolinen V1-vaurio veisi tietoisen näön kokonaan.",
    sources: [NOTES],
  },
  {
    id: "nakoaivokuori-10",
    topic: "nakoaivokuori",
    type: "mc",
    level: 3,
    ideas: ["ventraalinen ja dorsaalinen näköreitti"],
    prompt:
      "Goodale ym. (1991) tutkivat potilasta, joka ei pystynyt havaitsemaan esineiden muotoa, kokoa tai asentoa, mutta tarttui samoihin esineisiin käden ja sormien liikkeet tarkasti oikein suunnaten. Mitä tulos osoittaa?",
    options: [
      "Havaitseminen ja näön ohjaama toiminta ovat erillisiä järjestelmiä",
      "Tarttuminen edellyttää, että esine on ensin tietoisesti tunnistettu",
      "Potilaan V1-alueet olivat tuhoutuneet molemmin puolin",
      "Käden liikkeet ohjautuvat tuntoaistin eivätkä näön perusteella",
    ],
    correct: 0,
    explanation:
      "Esineen ominaisuudet ohjasivat kättä, vaikka potilas ei havainnut niitä, joten havaitseminen ja toiminnan ohjaus perustuvat erillisiin hermostollisiin järjestelmiin ja voivat vaurioitua toisistaan riippumatta. Goodale ja Milner (1992) tulkitsivat, että ventraalinen rata palvelee tunnistamista ja dorsaalinen rata näön ohjaamaa toimintaa.",
    sources: [GOODALE_1991, GOODALE_MILNER],
  },
  {
    id: "nakoaivokuori-11",
    topic: "nakoaivokuori",
    type: "open",
    level: 3,
    ideas: ["visuaalinen agnosia"],
    prompt: "Selitä apperseptiivisen ja assosiatiivisen visuaalisen agnosian ero.",
    modelAnswer:
      "Kummassakin on kyse aivoperäisestä kyvyttömyydestä tunnistaa esineitä näön avulla, vaikka näön perustoiminnot ovat kunnossa. Apperseptiivisessä agnosiassa häiriö on havainnon tasolla: muotoa ei saada jäsennettyä yhtenäiseksi havainnoksi. Assosiatiivisessa agnosiassa havainto muodostuu, mutta sitä ei saada yhdistettyä muistissa olevaan tietoon esineestä, joten esine jää tunnistamatta.",
    keyPoints: [
      "Molemmat ovat aivoperäisiä tunnistamisen häiriöitä, eivät näön perustoimintojen (esim. silmän) vikoja",
      "Apperseptiivinen: havainnon muodostaminen tai muodon jäsentäminen on häiriintynyt",
      "Assosiatiivinen: havainto on säilynyt, mutta sen yhdistäminen muistissa olevaan tietoon/merkitykseen epäonnistuu",
    ],
    explanation:
      "Jaottelu perustuu siihen, katkeaako tunnistaminen havainto- vai muistivaiheessa. Lisäksi on kategoriakohtaisia agnosioita, kuten kasvojen tunnistamisen häiriö prosopagnosia.",
    sources: [NOTES, MARTINAUD, RIDDOCH],
  },
  {
    id: "nakoaivokuori-12",
    topic: "nakoaivokuori",
    type: "open",
    level: 3,
    ideas: ["näköaivokuoren hierarkkinen käsittely", "M- ja P-reitit"],
    prompt: "Näköinformaation käsittelyä kuvataan sekä hierarkkiseksi että paralleeliseksi. Selitä kumpikin periaate ja anna esimerkki.",
    modelAnswer:
      "Hierarkkisuus tarkoittaa, että tieto etenee vaiheittain alemmilta alueilta ylemmille ja koodattavat piirteet monimutkaistuvat: V1:n solut reagoivat esimerkiksi viivan suuntaan, ylemmät alueet kuten IT tai FFA kasvoihin. Paralleelisuus tarkoittaa, että ärsykkeen eri piirteitä käsitellään samanaikaisesti erillisillä alueilla tai radoilla: väri V4:ssä ja liike V5/MT:ssä, P- ja M-radat sekä ventraalinen ja dorsaalinen reitti.",
    keyPoints: [
      "Hierarkkinen: vaiheittainen eteneminen, jossa ylemmät alueet koodaavat monimutkaisempia piirteitä",
      "Esimerkki hierarkiasta: V1 viivan suunta → IT/FFA kasvot",
      "Paralleelinen: eri piirteitä käsitellään samanaikaisesti eri alueilla tai radoilla",
      "Esimerkki rinnakkaisuudesta: V4 väri ja V5/MT liike, P/M-radat tai ventraalinen/dorsaalinen reitti",
    ],
    explanation:
      "Luennon mukaan paralleelisuus ja hierarkkisuus ovat aivojen tiedonkäsittelyn yleisperiaatteita, ja näköjärjestelmä on niistä selkein esimerkki.",
    sources: [NOTES, HUBEL_WIESEL, LIVINGSTONE],
  },
];

export default questions;
