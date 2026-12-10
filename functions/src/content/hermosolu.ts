import type { Question } from "./types.js";

const NOTES = "Luentomuistiinpanot";
const OPENSTAX_TISSUE =
  "Betts, J. G., Young, K. A., Wise, J. A. ym. (2022). Anatomy and Physiology 2e, luku 12.2: Nervous Tissue. OpenStax, Rice University.";
const OPENSTAX_AP =
  "Betts, J. G., Young, K. A., Wise, J. A. ym. (2022). Anatomy and Physiology 2e, luku 12.4: The Action Potential. OpenStax, Rice University.";
const OPENSTAX_SYNAPSE =
  "Betts, J. G., Young, K. A., Wise, J. A. ym. (2022). Anatomy and Physiology 2e, luku 12.5: Communication Between Neurons. OpenStax, Rice University.";
const OLSHAUSEN =
  "Olshausen, B. A. & Field, D. J. (2004). Sparse coding of sensory inputs. Current Opinion in Neurobiology, 14(4), 481–487.";

const questions: Question[] = [
  {
    id: "hermosolu-01",
    topic: "hermosolu",
    type: "match",
    level: 1,
    ideas: ["hermosolun rakenne", "myeliini ja hyppivä johtuminen"],
    prompt: "Yhdistä hermosolun rakenne ja sen tehtävä.",
    pairs: [
      ["Dendriitit (tuojahaarakkeet)", "Vastaanottavat viestejä muilta soluilta"],
      ["Solukeskus (sooma)", "Sisältää tuman"],
      ["Aksoni (viejähaarake)", "Johtaa aktiopotentiaalin solukeskuksesta poispäin"],
      ["Päätelevyt", "Muodostavat liitoksia (synapseja) muihin soluihin"],
      ["Myeliinituppi", "Nopeuttaa hermoimpulssin kulkua"],
    ],
    explanation:
      "Viesti kulkee hermosolussa yhteen suuntaan: dendriiteistä solukeskuksen kautta aksonia pitkin päätelevyihin, joista se siirtyy synapsin yli seuraavaan soluun.",
    sources: [NOTES],
  },
  {
    id: "hermosolu-02",
    topic: "hermosolu",
    type: "mc",
    level: 1,
    ideas: ["laukeamiskynnys ja kaikki tai ei mitään -periaate", "frekvenssikoodaus"],
    prompt: "Mikä seuraavista kuvaa parhaiten aktiopotentiaalin ominaisuuksia?",
    options: [
      "Ärsykkeen voimistuminen kasvattaa aktiopotentiaalien taajuutta, ei amplitudia",
      "Ärsykkeen voimistuminen kasvattaa yksittäisen aktiopotentiaalin amplitudia",
      "Ärsykkeen voimistuminen pienentää aktiopotentiaalin amplitudia",
      "Aktiopotentiaalin amplitudi riippuu siitä, onko kyseessä sensorinen vai motorinen hermosolu",
    ],
    correct: 0,
    explanation:
      "All-or-none-periaatteen vuoksi aktiopotentiaalin amplitudi on vakio. Voimakkaampi ärsyke näkyy siinä, että aktiopotentiaaleja syntyy tiheämmin (frekvenssikoodaus).",
    sources: [NOTES],
  },
  {
    id: "hermosolu-03",
    topic: "hermosolu",
    type: "mc",
    level: 1,
    ideas: ["eksitaatio, inhibitio ja summaatio"],
    prompt: "Luennolla mainituista välittäjäaineista mikä on inhibitorinen eli ehkäisevä?",
    options: [
      "GABA (gamma-aminovoihappo)",
      "Glutamaatti",
      "Aspartaatti",
      "Ei mikään: luennon välittäjäaineet ovat eksitatorisia",
    ],
    correct: 0,
    explanation:
      "GABA on inhibitorinen välittäjäaine, kun taas glutamaatti ja aspartaatti kiihdyttävät vastaanottavan solun toimintaa. Hermosolu saa sekä kiihdyttäviä että ehkäiseviä signaaleja ja yhdistää ne.",
    sources: [NOTES, OPENSTAX_SYNAPSE],
  },
  {
    id: "hermosolu-04",
    topic: "hermosolu",
    type: "mc",
    level: 1,
    ideas: ["myeliini ja hyppivä johtuminen"],
    prompt: "Mikä on myeliinitupen tehtävä?",
    options: [
      "Se nopeuttaa aktiopotentiaalin etenemistä aksonissa",
      "Se kasvattaa aktiopotentiaalin korkeutta aksonin matkalla",
      "Se vastaanottaa viestejä muilta hermosoluilta",
      "Se varastoi välittäjäaineita aksonin päätteissä",
    ],
    correct: 0,
    explanation:
      "Myeliini on gliasolujen muodostama eristekerros aksonin ympärillä: keskushermostossa sen muodostavat oligodendrosyytit, ääreishermostossa Schwannin solut. Myelinisoidussa aksonissa aktiopotentiaali hyppää myeliinitupen aukosta (Ranvierin kuroumasta) seuraavaan, mikä on nopeampaa kuin eteneminen myelinisoimattomassa aksonissa.",
    sources: [NOTES, OPENSTAX_TISSUE, OPENSTAX_AP],
  },
  {
    id: "hermosolu-05",
    topic: "hermosolu",
    type: "mc",
    level: 1,
    ideas: ["ennustava koodaus"],
    prompt: "Mitä ennustava koodaus (predictive coding) tarkoittaa?",
    options: [
      "Hermosto ennakoi tulevaa syötettä eikä vain reagoi siihen",
      "Yksittäisen hermosolun aktiivisuus koodaa kokonaisen käsitteen",
      "Voimakkaampi ärsyke aktivoi useamman hermosolun populaatiossa",
      "Aktiopotentiaalin korkeus ennustaa ärsykkeen voimakkuuden",
    ],
    correct: 0,
    explanation:
      "Hermosolujen verkosto tuottaa käyttäytymistä havainnoimalla ympäristöä (syöte), käsittelemällä tietoa (prosessointi) ja toimimalla (tuotos), ja lisäksi se ennakoi tulevaa syötettä. Muut vaihtoehdot kuvaavat harvaa koodausta, populaatiokoodausta ja virheellistä käsitystä aktiopotentiaalista.",
    sources: [NOTES],
  },
  {
    id: "hermosolu-06",
    topic: "hermosolu",
    type: "tf",
    level: 2,
    ideas: ["laukeamiskynnys ja kaikki tai ei mitään -periaate"],
    prompt: "Jos hermosolun kalvon depolarisaatio ei saavuta kynnysarvoa, aktiopotentiaalia ei synny.",
    answer: true,
    explanation:
      "Kynnysarvo selittää all-or-none-periaatteen: kynnyksen alittava muutos ei tuota aktiopotentiaalia lainkaan, ja kynnyksen ylittävä tuottaa aina täysimittaisen aktiopotentiaalin.",
    sources: [NOTES, OPENSTAX_AP],
  },
  {
    id: "hermosolu-07",
    topic: "hermosolu",
    type: "open",
    level: 2,
    ideas: ["laukeamiskynnys ja kaikki tai ei mitään -periaate", "frekvenssikoodaus", "populaatio- ja harva koodaus"],
    prompt:
      "Selitä all-or-none-periaate ja se, miten hermosto silti pystyy välittämään tietoa ärsykkeen voimakkuudesta.",
    modelAnswer:
      "All-or-none-periaatteen mukaan aktiopotentiaali joko syntyy tai ei synny, ja syntyessään se on aina saman suuruinen, joten sen voimakkuus ei koodaa tietoa. Ärsykkeen voimakkuus koodautuu sen sijaan aktiopotentiaalien taajuuteen: voimakkaampi ärsyke tuottaa niitä tiheämmin (frekvenssikoodaus). Lisäksi voimakkaampi ärsyke aktivoi useampia hermosoluja (populaatiokoodaus).",
    keyPoints: [
      "Aktiopotentiaali joko syntyy tai ei synny, ja sen voimakkuus (amplitudi) on aina sama",
      "Voimakkaampi ärsyke tuottaa aktiopotentiaaleja tiheämmin (frekvenssikoodaus)",
      "Voimakkaampi ärsyke aktivoi useampia hermosoluja (populaatiokoodaus)",
    ],
    explanation:
      "Ajattele aktiopotentiaalia digitaalisena signaalina: tieto ei ole yksittäisen pulssin korkeudessa vaan pulssien tiheydessä ja siinä, kuinka moni solu lähettää niitä.",
    sources: [NOTES, OPENSTAX_AP],
  },
  {
    id: "hermosolu-08",
    topic: "hermosolu",
    type: "open",
    level: 2,
    ideas: ["populaatio- ja harva koodaus"],
    prompt: "Mitä eroa on harvan koodauksen (sparse coding) ja hajautetun koodauksen (distributed coding) hypoteeseilla?",
    modelAnswer:
      "Harvan koodauksen hypoteesin mukaan tieto koodautuu harvojen, äärimmillään yksittäisten hermosolujen aktiivisuuteen: kunakin hetkenä vain pieni osa soluista on aktiivisia. Hajautetun koodauksen hypoteesin mukaan tieto on koko solupopulaation aktivaatiokuviossa, eli sama tieto on jakautunut monen solun yhteiseen toimintaan.",
    keyPoints: [
      "Harva koodaus: tieto on harvojen (äärimmillään yksittäisten) solujen aktiivisuudessa",
      "Hajautettu koodaus: tieto on solupopulaation aktivaatiokuviossa",
      "Ero on siinä, kuinka monen solun yhteinen toiminta edustaa yhtä asiaa",
    ],
    explanation:
      "Olshausen ja Field (2004) kuvaavat harvaa koodausta niin, että aistitieto koodautuu kulloinkin vain pienen aktiivisen solujoukon avulla, ja tällainen koodaus on muun muassa energiatehokasta.",
    sources: [NOTES, OLSHAUSEN],
  },
  {
    id: "hermosolu-09",
    topic: "hermosolu",
    type: "mc",
    level: 3,
    ideas: ["eksitaatio, inhibitio ja summaatio", "laukeamiskynnys ja kaikki tai ei mitään -periaate"],
    prompt:
      "Hermosolu saa samanaikaisesti runsaasti kiihdyttävää glutamaattisyötettä ja runsaasti ehkäisevää GABA-syötettä. Mitä tapahtuu?",
    options: [
      "Signaalit summautuvat, ja aktiopotentiaali syntyy, jos summa ylittää kynnysarvon",
      "Solu tuottaa sekä kiihdyttävän että ehkäisevän aktiopotentiaalin",
      "Kiihdyttävä syöte ohittaa ehkäisevän, joten ehkäisevä syöte jää vaikutuksetta",
      "Solu tuottaa tavallista matalamman aktiopotentiaalin, koska signaalit kumoavat osin toisensa",
    ],
    correct: 0,
    explanation:
      "Hermosolu integroi kiihdyttävät ja ehkäisevät synaptiset signaalit: kiihdyttävät vievät kalvopotentiaalia kohti kynnysarvoa ja ehkäisevät poispäin siitä. Signaalit summautuvat aksonin alkuosassa, ja aktiopotentiaali joko syntyy täysimittaisena tai ei synny lainkaan, joten ”matalaa” aktiopotentiaalia ei ole.",
    sources: [NOTES, OPENSTAX_SYNAPSE],
  },
  {
    id: "hermosolu-10",
    topic: "hermosolu",
    type: "mc",
    level: 3,
    ideas: ["frekvenssikoodaus", "laukeamiskynnys ja kaikki tai ei mitään -periaate"],
    prompt:
      "Ihon kosketusreseptoriin kohdistuva paine kaksinkertaistuu. Mitä todennäköisimmin havaitaan siihen liittyvässä sensorisessa hermosolussa?",
    options: [
      "Aktiopotentiaaleja syntyy tiheämmin, ja niiden korkeus pysyy samana",
      "Aktiopotentiaalit ovat kaksi kertaa korkeampia ja kestävät pidempään",
      "Aktiopotentiaaleja syntyy yhtä tiheästi, mutta ne ovat korkeampia",
      "Solu lakkaa laukeamasta, koska reseptori ylikuormittuu",
    ],
    correct: 0,
    explanation:
      "Yksittäinen solu voi välittää voimakkuutta vain taajuudella, koska aktiopotentiaalin korkeus on aina sama. Samalla todennäköisesti myös useampi lähialueen sensorinen hermosolu aktivoituu (populaatiokoodaus).",
    sources: [NOTES],
  },
  {
    id: "hermosolu-11",
    topic: "hermosolu",
    type: "open",
    level: 3,
    ideas: ["myeliini ja hyppivä johtuminen"],
    prompt:
      "Multippeliskleroosissa (MS-taudissa) elimistön oma puolustusjärjestelmä tuhoaa keskushermoston myeliiniä. Miten tämä vaikuttaa hermoviestien kulkuun, ja miksi?",
    modelAnswer:
      "Myeliini eristää aksonin, ja myelinisoidussa aksonissa aktiopotentiaali hyppää myeliinitupen aukosta (Ranvierin kuroumasta) seuraavaan, mikä on nopeaa. Kun myeliini tuhoutuu, eristys pettää ja viestien kulku aksoneissa hidastuu tai häiriintyy. Siksi keskushermoston viestit esimerkiksi aistimista ja liikkeistä hidastuvat.",
    keyPoints: [
      "Myeliini eristää aksonin ja nopeuttaa aktiopotentiaalin etenemistä",
      "Myelinisoidussa aksonissa aktiopotentiaali hyppää kuroumasta toiseen (hyppivä johtuminen)",
      "Myeliinin tuhoutuessa viestien kulku hidastuu tai häiriintyy",
    ],
    explanation:
      "MS-tauti on autoimmuunisairaus, jossa vasta-aineet merkitsevät keskushermoston myeliinin vieraaksi ja tulehdus tuhoaa sitä. Ääreishermostossa vastaava myeliiniä tuhoava autoimmuunisairaus on Guillain–Barrén oireyhtymä.",
    sources: [NOTES, OPENSTAX_TISSUE, OPENSTAX_AP],
  },
  {
    id: "hermosolu-12",
    topic: "hermosolu",
    type: "mc",
    level: 1,
    ideas: ["lepojännite"],
    prompt: "Mikä kuvaa hermosolun lepojännitettä (lepopotentiaalia)?",
    options: [
      "Noin −70 mV: solun sisäpuoli on negatiivisempi kuin ulkopuoli",
      "Noin +70 mV: solun sisäpuoli on positiivisempi kuin ulkopuoli",
      "Noin −70 mV: solun ulkopuoli on negatiivisempi kuin sisäpuoli",
      "0 mV: ionit ovat jakautuneet tasaisesti solukalvon molemmin puolin",
    ],
    correct: 0,
    explanation:
      "Lepojännite syntyy, koska positiivisesti ja negatiivisesti varautuneita ioneja on solukalvon eri puolilla eri suhteessa. Tärkeimmät ovat natrium- ja kaliumionit, ja kalvon ionikanavat päästävät ioneja läpi valikoivasti.",
    sources: [NOTES, OPENSTAX_AP],
  },
  {
    id: "hermosolu-13",
    topic: "hermosolu",
    type: "match",
    level: 1,
    ideas: ["aktiopotentiaalin vaiheet", "laukeamiskynnys ja kaikki tai ei mitään -periaate"],
    prompt: "Yhdistä käsite ja sen merkitys.",
    pairs: [
      ["Depolarisaatio", "Jännite-ero pienenee, kalvo muuttuu positiivisemmaksi"],
      ["Hyperpolarisaatio", "Jännite-ero kasvaa, kalvo muuttuu negatiivisemmaksi"],
      ["Repolarisaatio", "Kalvojännite palaa kohti lepojännitettä"],
      ["Laukeamiskynnys", "Noin −55…−50 mV; ylittyessään laukaisee aktiopotentiaalin"],
    ],
    explanation:
      "Lepojännitteessä solun sisäpuoli on noin −70 mV. Depolarisaatio vie kalvojännitettä kohti nollaa ja kynnystä, hyperpolarisaatio poispäin siitä, ja repolarisaatio palauttaa jännitteen aktiopotentiaalin jälkeen.",
    sources: [NOTES],
  },
  {
    id: "hermosolu-14",
    topic: "hermosolu",
    type: "mc",
    level: 1,
    ideas: ["hermosolun rakenne"],
    prompt: "Missä hermosolun kohdassa aktiopotentiaali (hermoimpulssi) saa alkunsa ja lähtee etenemään aksonia pitkin?",
    options: [
      "Aksonikeossa (axon hillock)",
      "Dendriittien kärjissä",
      "Solun tumassa",
      "Aksonin päätehaarakkeissa (telodendria)",
    ],
    correct: 0,
    explanation:
      "Aksonikeko on solukeskuksen kartiomainen osa, josta tietoa vievä aksoni lähtee. Synaptiset jännitemuutokset summautuvat sooman alueella, ja jos aksonikeon kalvo depolarisoituu kynnykseen asti, aktiopotentiaali lähtee sieltä aksonia pitkin kohti päätehaarakkeita.",
    sources: [NOTES, OPENSTAX_AP],
  },
  {
    id: "hermosolu-15",
    topic: "hermosolu",
    type: "order",
    level: 1,
    ideas: ["aktiopotentiaalin vaiheet"],
    prompt: "Järjestä aktiopotentiaalin vaiheet.",
    items: [
      "Lepojännite noin −70 mV",
      "Depolarisaatio ylittää laukeamiskynnyksen",
      "Natriumkanavat aukeavat ja Na⁺-ioneja virtaa solun sisään",
      "Kalvojännite on hetken positiivinen (noin +30…+40 mV)",
      "Kaliumioneja virtaa ulos ja kalvo repolarisoituu",
      "Lyhyt hyperpolarisaatio, jonka jälkeen lepojännite palautuu",
    ],
    explanation:
      "Natriumin sisäänvirtaus kääntää kalvojännitteen hetkeksi positiiviseksi, ja kaliumin ulosvirtaus palauttaa sen. Jännite käy hetken lepojännitettä negatiivisempana, koska kaliumkanavat sulkeutuvat viiveellä; kun ne sulkeutuvat, lepojännite palautuu.",
    sources: [NOTES, OPENSTAX_AP],
  },
  {
    id: "hermosolu-16",
    topic: "hermosolu",
    type: "mc",
    level: 1,
    ideas: ["konvergenssi"],
    prompt: "Mitä konvergenssi tarkoittaa hermoston tiedonvälityksessä?",
    options: [
      "Monen hermosolun tieto yhtyy yhteen hermosoluun",
      "Yhden hermosolun tieto välitetään monelle hermosolulle",
      "Aksoni jakautuu useiksi päätehaarakkeiksi (telodendria)",
      "Gliasolut muodostavat myeliinitupen aksonin ympärille",
    ],
    correct: 0,
    explanation:
      "Mitä enemmän solulla on dendriittejä, sitä useammalta hermosolulta se voi vastaanottaa tietoa (konvergenssi). Divergenssi on päinvastainen: yhden solun tieto haarautuu monelle solulle.",
    sources: [NOTES],
  },
  {
    id: "hermosolu-17",
    topic: "hermosolu",
    type: "mc",
    level: 1,
    ideas: ["gliasolu"],
    prompt: "Mitä gliasolut tekevät?",
    options: [
      "Huoltavat hermosoluja ja muodostavat myeliinitupen",
      "Tuottavat aktiopotentiaaleja hermosolujen puolesta",
      "Varastoivat välittäjäaineita presynaptisiin rakkuloihin",
      "Muodostavat aksonikeon, josta hermoimpulssi lähtee",
    ],
    correct: 0,
    explanation:
      "Gliasolut eivät välitä hermoimpulsseja vaan huoltavat hermosoluja: ne tuovat niille ravintoaineita ja poistavat kuona-aineita. Myeliinitupen muodostavat keskushermostossa oligodendrosyytit ja ääreishermostossa Schwannin solut.",
    sources: [NOTES, OPENSTAX_TISSUE],
  },
  {
    id: "hermosolu-18",
    topic: "hermosolu",
    type: "tf",
    level: 1,
    ideas: ["kemiallinen synapsi"],
    prompt: "Kemiallisessa synapsissa tieto kulkee vain yhteen suuntaan, presynaptisesta hermosolusta postsynaptiseen.",
    answer: true,
    explanation:
      "Välittäjäaine vapautuu presynaptisen aksonin päätteen rakkuloista ja sitoutuu postsynaptisen solun reseptoreihin, joten synaptinen siirto etenee presynaptisesta solusta postsynaptiseen. Hermosolun sisällä tiedonvälitys on sähköistä, kemiallisessa synapsissa kemiallista.",
    sources: [NOTES, OPENSTAX_SYNAPSE],
  },
  {
    id: "hermosolu-19",
    topic: "hermosolu",
    type: "order",
    level: 2,
    ideas: ["kemiallinen synapsi"],
    prompt: "Järjestä kemiallisen synaptisen siirron vaiheet.",
    items: [
      "Aktiopotentiaali saapuu presynaptisen aksonin päätteeseen",
      "Rakkulat vapauttavat välittäjäainetta synapsirakoon",
      "Välittäjäaine kulkee synapsiraon yli",
      "Välittäjäaine sitoutuu postsynaptisen solun reseptoreihin",
      "Postsynaptisen solun kalvojännite muuttuu (EPSP tai IPSP)",
    ],
    explanation:
      "Hermosolut valmistavat välittäjäaineita ja varastoivat ne presynaptisten päätteiden rakkuloihin. Kukin välittäjäaine vaikuttaa vain sille sopivan reseptorin kautta (avain ja lukko), ja synapsia kutsutaan eksitatoriseksi tai inhibitoriseksi sen mukaan, millainen välittäjäaine siinä vaikuttaa.",
    sources: [NOTES, OPENSTAX_SYNAPSE],
  },
  {
    id: "hermosolu-20",
    topic: "hermosolu",
    type: "mc",
    level: 2,
    ideas: ["eksitaatio, inhibitio ja summaatio"],
    prompt: "Inhibitorinen välittäjäaine sitoutuu postsynaptisen hermosolun reseptoreihin. Mitä solun kalvojännitteelle tapahtuu?",
    options: [
      "Se muuttuu negatiivisemmaksi, kauemmas laukeamiskynnyksestä (IPSP)",
      "Se muuttuu positiivisemmaksi, lähemmäs laukeamiskynnystä (EPSP)",
      "Solu tuottaa tavallista heikomman, ehkäisevän aktiopotentiaalin",
      "Se ei muutu, koska inhibitio kohdistuu presynaptisen solun päätteisiin",
    ],
    correct: 0,
    explanation:
      "Inhibitorinen postsynaptinen potentiaali (IPSP) on hyperpolarisoiva muutos. Eksitatorinen välittäjäaine taas tuottaa depolarisoivan EPSP:n. Yleisin inhibitorinen välittäjäaine on GABA ja yleisin eksitatorinen glutamaatti.",
    sources: [NOTES],
  },
  {
    id: "hermosolu-21",
    topic: "hermosolu",
    type: "tf",
    level: 2,
    ideas: ["eksitaatio, inhibitio ja summaatio"],
    prompt: "EPSP:t ja IPSP:t noudattavat kaikki-tai-ei-mitään-periaatetta samoin kuin aktiopotentiaali.",
    answer: false,
    explanation:
      "EPSP:n ja IPSP:n suuruus riippuu siitä, kuinka voimakasta syötettä solu saa siihen kytkeytyneiltä hermosoluilta, eivätkä ne etene aksonia pitkin. Vain aktiopotentiaali on aina samankokoinen.",
    sources: [NOTES],
  },
  {
    id: "hermosolu-22",
    topic: "hermosolu",
    type: "mc",
    level: 2,
    ideas: ["aktiopotentiaalin vaiheet"],
    prompt: "Mikä on refraktääriajan merkitys?",
    options: [
      "Se estää impulssia kääntymästä takaisin ja rajoittaa laukeamistiheyttä",
      "Se on aika, jonka välittäjäaine viipyy synapsiraossa ennen sitoutumistaan",
      "Se nopeuttaa aktiopotentiaalin etenemistä myelinisoidussa aksonissa",
      "Se on aika, jonka kuluessa EPSP:t summautuvat aktiopotentiaaliksi",
    ],
    correct: 0,
    explanation:
      "Noin 1–2 ms laukeamisen jälkeen ionikanavat eivät voi heti avautua uudelleen, joten juuri lauennut kalvon kohta ei voi laueta uudestaan. Siksi impulssi etenee vain eteenpäin, aksonikeosta kohti päätehaarakkeita, kuin tuli sytytyslangassa, ja sama tauko rajoittaa, kuinka tiheästi solu voi laueta.",
    sources: [NOTES, OPENSTAX_AP],
  },
  {
    id: "hermosolu-23",
    topic: "hermosolu",
    type: "mc",
    level: 2,
    ideas: ["lepojännite"],
    prompt: "Miksi aivot kuluttavat suhteessa paljon energiaa, noin viidenneksen koko elimistön perusenergiankulutuksesta?",
    options: [
      "Ionipumput ylläpitävät jatkuvasti ionien epätasaista jakaumaa solukalvon yli",
      "Gliasolujen on rakennettava myeliinitupet uudelleen jokaisen aktiopotentiaalin jälkeen",
      "Aivojen hermosolut jakautuvat jatkuvasti, ja solunjakautuminen vie energiaa",
      "Välittäjäaineet hajoavat synapsiraossa, ja niiden energia haihtuu lämpönä",
    ],
    correct: 0,
    explanation:
      "Lepojännite ja aktiopotentiaalit perustuvat natrium- ja kaliumionien epätasaiseen jakautumiseen. Ionipumput, kuten natrium-kaliumpumppu, ylläpitävät sitä kuluttamalla energiaa, ja tämä selittää suuren osan aivojen energiankulutuksesta.",
    sources: [NOTES, OPENSTAX_AP],
  },
  {
    id: "hermosolu-24",
    topic: "hermosolu",
    type: "mc",
    level: 3,
    ideas: ["eksitaatio, inhibitio ja summaatio", "laukeamiskynnys ja kaikki tai ei mitään -periaate"],
    prompt:
      "Hermosoluun saapuu yhtä aikaa kaksi heikkoa EPSP:tä eri dendriiteistä. Kumpikaan yksin ei riittäisi laukaisemaan solua. Mitä voi tapahtua?",
    options: [
      "Ne summautuvat, ja jos summa yltää kynnykseen, solu laukeaa",
      "Kumpikin etenee aksonia pitkin omana pienenä aktiopotentiaalinaan",
      "Solu laukeaa kahdesti peräkkäin, kerran kummankin EPSP:n vuoksi",
      "EPSP:t kumoavat toisensa, koska ne saapuvat eri dendriittien kautta",
    ],
    correct: 0,
    explanation:
      "EPSP:t ja IPSP:t summautuvat paikallisesti (useasta synapsista yhtä aikaa) tai ajallisesti (samasta synapsista nopeasti peräkkäin). Tässä on kyse paikallisesta summaatiosta. Summa määrää sooman kalvojännitteen, ja aktiopotentiaali syntyy vain, jos summa ylittää kynnyksen aksonikeossa.",
    sources: [NOTES, OPENSTAX_SYNAPSE],
  },
  {
    id: "hermosolu-25",
    topic: "hermosolu",
    type: "open",
    level: 3,
    ideas: ["eksitaatio, inhibitio ja summaatio", "laukeamiskynnys ja kaikki tai ei mitään -periaate"],
    prompt:
      "Selitä, miten hermosolu ”päättää”, laukeaako se. Käytä käsitteitä EPSP, IPSP, summaatio ja laukeamiskynnys.",
    modelAnswer:
      "Kiihdyttävät välittäjäaineet tuottavat depolarisoivia EPSP:itä, jotka vievät kalvojännitettä kohti laukeamiskynnystä, ja estävät välittäjäaineet hyperpolarisoivia IPSP:itä, jotka vievät poispäin siitä. Ne ovat asteittaisia eivätkä etene aksonia pitkin, vaan summautuvat ajallisesti ja paikallisesti. Jos summa yltää aksonikeossa kynnykseen (noin −55…−50 mV), syntyy aktiopotentiaali; muuten ei.",
    keyPoints: [
      "EPSP depolarisoi kohti kynnystä, IPSP hyperpolarisoi poispäin siitä",
      "EPSP:t ja IPSP:t ovat asteittaisia, niiden koko riippuu syötteen voimakkuudesta",
      "Ne summautuvat ajallisesti ja paikallisesti",
      "Aktiopotentiaali syntyy vain, jos summa ylittää laukeamiskynnyksen (aksonikeossa)",
    ],
    explanation:
      "Hermosolu on integroija: se laskee yhteen tuhansien synapsien vaikutukset, ja vasta yhteisvaikutus ratkaisee, lähteekö aksonia pitkin kaikki-tai-ei-mitään-tyyppinen impulssi.",
    sources: [NOTES, OPENSTAX_SYNAPSE],
  },
  {
    id: "hermosolu-26",
    topic: "hermosolu",
    type: "match",
    level: 2,
    ideas: ["populaatio- ja harva koodaus", "ennustava koodaus", "frekvenssikoodaus"],
    prompt: "Yhdistä hermoston tapa koodata tietoa ja sen kuvaus.",
    pairs: [
      ["Frekvenssikoodaus", "Voimakkaampi ärsyke tuottaa aktiopotentiaaleja tiheämmin"],
      ["Populaatiokoodaus", "Voimakkaampi ärsyke aktivoi useampia hermosoluja"],
      ["Harva koodaus (sparse coding)", "Tieto on muutaman, äärimmillään yhden solun aktiivisuudessa"],
      ["Ennustava koodaus (predictive coding)", "Aivot muodostavat odotuksen syötteestä ennen kuin se saapuu"],
    ],
    explanation:
      "Koska aktiopotentiaalin voimakkuus ei vaihtele, ärsykkeen voimakkuus koodautuu aktiopotentiaalien taajuuteen ja aktivoituvien solujen määrään. Harvan koodauksen vastakohta on hajautettu koodaus, jossa tieto on koko solupopulaation aktivaatiokuviossa.",
    sources: [NOTES, OLSHAUSEN],
  },
  {
    id: "hermosolu-27",
    topic: "hermosolu",
    type: "open",
    level: 2,
    ideas: ["lepojännite"],
    prompt: "Mikä on hermosolun lepojännite, mihin se perustuu, ja miksi sen ylläpitäminen kuluttaa paljon energiaa?",
    modelAnswer:
      "Lepojännite on noin −70 mV:n jännite-ero solukalvon yli: solun sisäpuoli on negatiivisempi kuin ulkopuoli. Se syntyy, koska positiivisesti ja negatiivisesti varautuneita ioneja, tärkeimpinä natrium- ja kaliumioneja, on kalvon eri puolilla eri suhteessa, ja kalvon ionikanavat päästävät ioneja läpi valikoivasti. Ionipumput, kuten natrium-kaliumpumppu, ylläpitävät tätä epätasaista jakaumaa kuluttamalla energiaa.",
    keyPoints: [
      "Noin −70 mV, solun sisäpuoli on negatiivisempi kuin ulkopuoli",
      "Ioneja (erityisesti natrium- ja kaliumioneja) on kalvon eri puolilla eri suhteessa, ja kanavat päästävät niitä läpi valikoivasti",
      "Ionipumput (natrium-kaliumpumppu) ylläpitävät epätasaista jakaumaa ja kuluttavat siihen energiaa",
    ],
    explanation:
      "Lepojännite on lähtötaso, josta depolarisaatio vie kalvojännitettä kohti laukeamiskynnystä. Ionipumppujen työ selittää suuren osan siitä, että aivot kuluttavat jopa viidenneksen koko kehon perusenergiankulutuksesta.",
    sources: [NOTES, OPENSTAX_AP],
  },
  {
    id: "hermosolu-28",
    topic: "hermosolu",
    type: "match",
    level: 2,
    ideas: ["konvergenssi", "verkkokalvon rakenne"],
    prompt: "Yhdistä käsite tai verkkokalvon alue ja sen kuvaus.",
    pairs: [
      ["Konvergenssi", "Monen hermosolun tieto yhtyy yhteen hermosoluun"],
      ["Divergenssi", "Yhden hermosolun tieto välitetään monelle hermosolulle"],
      ["Fovea", "Vähän konvergenssia: pieni reseptiivinen kenttä ja tarkka näkö"],
      ["Verkkokalvon periferia", "Paljon konvergenssia: iso reseptiivinen kenttä ja hyvä herkkyys hämärässä"],
    ],
    explanation:
      "Mitä enemmän solulla on dendriittejä, sitä useammalta hermosolulta se voi vastaanottaa tietoa. Foveassa yksi gangliosolu saa syötettä hyvin harvoilta reseptoreilta, periferiassa monelta, mikä heikentää tarkkuutta mutta parantaa herkkyyttä hämärässä.",
    sources: [NOTES],
  },
  {
    id: "hermosolu-29",
    topic: "hermosolu",
    type: "open",
    level: 2,
    ideas: ["gliasolu"],
    prompt:
      "Mitä gliasolut tekevät hermostossa? Mitkä gliasolut muodostavat myeliinitupen keskushermostossa ja mitkä ääreishermostossa?",
    modelAnswer:
      "Gliasolut eivät välitä hermoimpulsseja vaan huoltavat hermosoluja: ne tuovat niille ravintoaineita ja poistavat niistä kuona-aineita. Lisäksi ne muodostavat aksonien ympärille myeliinitupen, keskushermostossa oligodendrosyytit ja ääreishermostossa Schwannin solut.",
    keyPoints: [
      "Huoltavat hermosoluja: tuovat ravintoaineita ja poistavat kuona-aineita",
      "Muodostavat aksonien ympärille myeliinitupen",
      "Keskushermostossa myeliinitupen muodostavat oligodendrosyytit, ääreishermostossa Schwannin solut",
    ],
    explanation:
      "Kehittyvissä aivoissa gliasolut muodostavat myös ”kiipeilyköysiä”, joita pitkin hermosolut vaeltavat säteittäisesti. Aivokuoren harmaa aine koostuu hermosolujen soomaosista, dendriiteistä ja gliasoluista.",
    sources: [NOTES, OPENSTAX_TISSUE],
  },
  {
    id: "hermosolu-30",
    topic: "hermosolu",
    type: "mc",
    level: 2,
    ideas: ["kemiallinen synapsi"],
    prompt:
      "Miksi tieto kulkee kemiallisessa synapsissa vain yhteen suuntaan, presynaptisesta hermosolusta postsynaptiseen?",
    options: [
      "Välittäjäaine vapautuu presynaptisesta päätteestä ja sitoutuu postsynaptisiin reseptoreihin",
      "Synapsiraon yli hyppäävä sähköinen impulssi pääsee etenemään vain yhteen suuntaan",
      "Myeliinituppi peittää synapsiraon ja estää välittäjäainetta palaamasta presynaptiseen soluun",
      "Postsynaptinen hermosolu ei pysty tuottamaan omia aktiopotentiaalejaan eikä välittäjäaineita",
    ],
    correct: 0,
    explanation:
      "Hermosolut varastoivat välittäjäaineita presynaptisten päätteiden rakkuloihin, ja saapuva impulssi vapauttaa niitä synapsirakoon; välittäjäaine vaikuttaa postsynaptisen solun reseptoreissa (avain ja lukko). Hermosolun sisällä tiedonvälitys on sähköistä, synapsissa kemiallista.",
    sources: [NOTES, OPENSTAX_SYNAPSE],
  },
];

export default questions;
