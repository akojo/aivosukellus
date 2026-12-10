import type { Question } from "./types.js";

const NOTES = "Luentomuistiinpanot";
const OPENSTAX_CNS =
  "Betts, J. G., Young, K. A., Wise, J. A. ym. (2022). Anatomy and Physiology 2e, luku 13.2: The Central Nervous System. OpenStax, Rice University.";
const OPENSTAX_PROCESSING =
  "Betts, J. G., Young, K. A., Wise, J. A. ym. (2022). Anatomy and Physiology 2e, luku 14.2: Central Processing. OpenStax, Rice University.";

const questions: Question[] = [
  {
    id: "anatomia-01",
    topic: "anatomia",
    type: "mc",
    level: 1,
    ideas: ["hermosolujen toiminnalliset tyypit"],
    prompt: "Mikä hermosolutyyppi muodostaa suurimman osan hermosoluista?",
    options: [
      "Välihermosolut",
      "Sensoriset hermosolut",
      "Motoriset hermosolut",
      "Gliasolut",
    ],
    correct: 0,
    explanation:
      "Välihermosolut ovat suurin hermosolujen ryhmä, ja ne muodostavat tietoa käsittelevän verkoston sensoristen ja motoristen hermosolujen välille. Gliasolut eivät ole hermosoluja vaan niitä tukevia soluja.",
    sources: [NOTES],
  },
  {
    id: "anatomia-02",
    topic: "anatomia",
    type: "mc",
    level: 1,
    ideas: ["anatomiset suunnat ja leikkaustasot"],
    prompt: "Mitä anatomian termi ”ventraalinen” tarkoittaa?",
    options: [
      "Vatsanpuoleista",
      "Selänpuoleista",
      "Keskiviivaa lähempänä olevaa",
      "Vastakkaisella kehon puolella olevaa",
    ],
    correct: 0,
    explanation:
      "Ventraalinen tarkoittaa vatsanpuoleista, ja aivoista puhuttaessa se viittaa rakenteen alaosaan. Sen vastakohta on dorsaalinen eli selänpuoleinen; keskiviivaa lähempänä oleva on mediaalinen ja vastakkaisella puolella oleva kontralateraalinen. Ihmisen vartalossa ventraalinen tarkoittaa samaa kuin anteriorinen.",
    sources: [NOTES],
  },
  {
    id: "anatomia-03",
    topic: "anatomia",
    type: "tf",
    level: 1,
    ideas: ["anatomiset suunnat ja leikkaustasot"],
    prompt: "Mediaalinen tarkoittaa rakenteen laidassa tai sivulla sijaitsevaa.",
    answer: false,
    explanation:
      "Väite kuvaa termiä lateraalinen. Mediaalinen tarkoittaa rakenteen sisäosissa eli keskiviivaa kohti sijaitsevaa.",
    sources: [NOTES],
  },
  {
    id: "anatomia-04",
    topic: "anatomia",
    type: "match",
    level: 1,
    ideas: ["anatomiset suunnat ja leikkaustasot"],
    prompt: "Yhdistä leikkaustaso ja suunta, josta rakennetta sillä tasolla katsotaan.",
    pairs: [
      ["Horisontaalitaso", "Ylhäältä päin"],
      ["Sagittaalitaso", "Sivulta"],
      ["Koronaalitaso", "Edestä päin"],
    ],
    explanation:
      "Horisontaalitaso näyttää rakenteen ylhäältä, sagittaalitaso sivulta ja koronaalitaso edestä.",
    sources: [NOTES],
  },
  {
    id: "anatomia-05",
    topic: "anatomia",
    type: "mc",
    level: 2,
    ideas: ["hermokudoksen kokoumien nimitykset (tumake, ganglio, rata, hermo)"],
    prompt: "Mikä on ganglio?",
    options: [
      "Hermosolujen soomaosien kasauma ääreishermostossa",
      "Hermosolujen soomaosien kasauma keskushermostossa",
      "Keskushermostossa kulkeva aksonikimppu",
      "Ääreishermostossa kulkeva aksonikimppu",
    ],
    correct: 0,
    explanation:
      "Termit jakautuvat kahden kysymyksen mukaan: ovatko kyseessä soomat vai aksonit, ja ollaanko keskus- vai ääreishermostossa. Soomakasauma on keskushermostossa tumake ja ääreishermostossa ganglio; aksonikimppu on keskushermostossa rata ja ääreishermostossa hermo.",
    sources: [NOTES],
  },
  {
    id: "anatomia-06",
    topic: "anatomia",
    type: "mc",
    level: 2,
    ideas: ["anatomiset suunnat ja leikkaustasot"],
    prompt:
      "Pikkuaivot sijaitsevat aivorungon takapinnalla. Millä termillä kuvataan pikkuaivojen sijaintia suhteessa aivorunkoon?",
    options: [
      "Posteriorinen",
      "Anteriorinen",
      "Ventraalinen",
      "Mediaalinen",
    ],
    correct: 0,
    explanation:
      "Posteriorinen tarkoittaa takana olevaa. Sama asia näkyy toisinpäin: neljäs aivokammio sijaitsee pikkuaivojen edessä eli anteriorisesti.",
    sources: [NOTES, OPENSTAX_CNS],
  },
  {
    id: "anatomia-07",
    topic: "anatomia",
    type: "open",
    level: 2,
    ideas: ["hermoston jaottelu"],
    prompt:
      "Selitä keskushermoston ja ääreishermoston ero. Mitä kumpaankin kuuluu?",
    modelAnswer:
      "Keskushermostoon kuuluvat aivot ja selkäydin, eli luiden suojaamat osat hermostosta: aivot ovat pääkallon ja selkäydin selkärangan sisällä. Ääreishermosto on keskushermoston ulkopuolinen osa, joka välittää tietoa keskushermoston ja muun kehon välillä. Se jaetaan somaattiseen ja autonomiseen hermostoon.",
    keyPoints: [
      "Keskushermosto = aivot ja selkäydin",
      "Keskushermosto on luiden suojaama (pääkallo ja selkäranka)",
      "Ääreishermosto on keskushermoston ulkopuolinen osa, joka välittää tietoa keskushermoston ja kehon välillä",
      "Ääreishermosto jaetaan somaattiseen ja autonomiseen hermostoon",
    ],
    explanation:
      "Jako perustuu sijaintiin: kaikki pääkallon ja selkärangan sisäpuolinen hermokudos on keskushermostoa, ja sieltä lähtevät hermot ja niiden gangliot ovat ääreishermostoa.",
    sources: [NOTES],
  },
  {
    id: "anatomia-08",
    topic: "anatomia",
    type: "open",
    level: 2,
    ideas: ["hermokudoksen kokoumien nimitykset (tumake, ganglio, rata, hermo)"],
    prompt:
      "Selitä termit tumake, rata, ganglio ja hermo. Mikä logiikka niiden välillä on?",
    modelAnswer:
      "Tumake on hermosolujen soomaosien kasauma keskushermostossa ja ganglio vastaava kasauma ääreishermostossa. Rata on keskushermostossa kulkeva aksonikimppu ja hermo vastaava kimppu ääreishermostossa. Termin valinta riippuu siis siitä, onko kyse soomista vai aksoneista ja onko rakenne keskus- vai ääreishermostossa.",
    keyPoints: [
      "Tumake = soomaosien kasauma keskushermostossa",
      "Ganglio = soomaosien kasauma ääreishermostossa",
      "Rata = aksonikimppu keskushermostossa",
      "Hermo = aksonikimppu ääreishermostossa",
    ],
    explanation:
      "Termit muodostavat nelikentän: soomat vai aksonit × keskus- vai ääreishermosto. Esimerkiksi talamusta ja aivokuorta yhdistävä aksonikimppu on rata, ei hermo, koska se kulkee keskushermostossa.",
    sources: [NOTES],
  },
  {
    id: "anatomia-09",
    topic: "anatomia",
    type: "mc",
    level: 3,
    ideas: ["hermokudoksen kokoumien nimitykset (tumake, ganglio, rata, hermo)"],
    prompt:
      "Häntätumake, putamen ja globus pallidus ovat hermosolujen soomaosien kasaumia isoaivojen sisällä. Miksi niitä kutsutaan suomeksi tyvitumakkeiksi, vaikka englanniksi käytetään usein nimeä basal ganglia?",
    options: [
      "Koska ne ovat keskushermostossa, jossa soomakasauma on määritelmän mukaan tumake",
      "Koska ne koostuvat aksoneista, ja keskushermoston aksonikimppua kutsutaan tumakkeeksi",
      "Koska ne ovat ääreishermostossa, jossa soomakasaumaa kutsutaan tumakkeeksi",
      "Koska ganglio ja tumake ovat saman rakenteen englannin- ja suomenkielinen nimi",
    ],
    correct: 0,
    explanation:
      "Termien määritelmien mukaan keskushermostossa oleva soomakasauma on tumake ja ääreishermostossa ganglio; keskushermoston aksonikimppu taas on rata. Siksi esimerkiksi OpenStaxin anatomian oppikirja käyttää englanniksikin nimeä basal nuclei ja mainitsee basal ganglia -nimen vaihtoehtona.",
    sources: [NOTES, OPENSTAX_CNS],
  },
  {
    id: "anatomia-10",
    topic: "anatomia",
    type: "mc",
    level: 3,
    ideas: ["kontralateraalisuus"],
    prompt:
      "Vasemman käden kosketuksesta syntyvä tieto päätyy pääosin oikean aivopuoliskon tuntoalueelle. Millä termillä tätä suhdetta kuvataan?",
    options: [
      "Kontralateraalinen",
      "Ipsilateraalinen",
      "Mediaalinen",
      "Dorsaalinen",
    ],
    correct: 0,
    explanation:
      "Kontralateraalinen tarkoittaa vastakkaisella kehon puolella olevaa. Tuntoradat risteävät keskiviivan yli matkalla aivokuorelle, joten kehon vasemman puolen tieto käsitellään pääosin oikeassa aivopuoliskossa; ipsilateraalinen tarkoittaisi samaa puolta.",
    sources: [NOTES, OPENSTAX_PROCESSING],
  },
  {
    id: "anatomia-11",
    topic: "anatomia",
    type: "open",
    level: 3,
    ideas: ["hermosolujen toiminnalliset tyypit"],
    prompt:
      "Kosketat kuumaa liesilevyä ja vedät käden pois. Selitä, miten hermoston kolme hermosolutyyppiä osallistuvat tähän.",
    modelAnswer:
      "Sensoriset hermosolut välittävät tiedon kuumuudesta ihon reseptoreista keskushermostoon. Keskushermostossa välihermosolut käsittelevät tiedon ja välittävät sen eteenpäin. Motoriset hermosolut vievät toimintakäskyn keskushermostosta lihaksiin, jotka supistuvat ja vetävät käden pois.",
    keyPoints: [
      "Sensoriset hermosolut välittävät aistitiedon ihon reseptoreista keskushermostoon",
      "Välihermosolut käsittelevät tiedon keskushermostossa ja yhdistävät sensoriset ja motoriset hermosolut",
      "Motoriset hermosolut vievät käskyn keskushermostosta lihaksiin, jotka supistuvat",
    ],
    explanation:
      "Aivojen perusarkkitehtuuri vastaa kolmeen vaatimukseen: ympäristön havainnointiin (syöte, sensoriset solut), tiedon käsittelyyn (prosessointi, välihermosolut) ja motoriseen toimintaan (tuotos, motoriset solut).",
    sources: [NOTES],
  },
];

export default questions;
