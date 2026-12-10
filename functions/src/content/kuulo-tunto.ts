import type { Question } from "./types.js";

const NOTES = "Luentomuistiinpanot";
const JOHNSON =
  "Johnson, K. O. (2001). The roles and functions of cutaneous mechanoreceptors. Current Opinion in Neurobiology, 11(4), 455–461.";

const questions: Question[] = [
  {
    id: "kuulo-tunto-01",
    topic: "kuulo-tunto",
    type: "order",
    level: 1,
    ideas: ["kuulorata"],
    prompt: "Järjestä kuulon päärata simpukasta primääriseen kuuloaivokuoreen.",
    items: [
      "Simpukka (cochlea, sisäkorva)",
      "Kuulohermo",
      "Aivorungon kuulotumakkeet",
      "Inferior colliculus (alemmat nelikukkulat, keskiaivot)",
      "MGN (talamuksen sisempi polvitumake)",
      "A1 (primääri kuuloaivokuori, ohimolohko)",
    ],
    explanation:
      "Muistisääntö on C–IC–MGN–A1: cochlea, inferior colliculus, medial geniculate nucleus ja A1. Primääri kuuloalue sijaitsee ohimolohkossa.",
    sources: [NOTES],
  },
  {
    id: "kuulo-tunto-02",
    topic: "kuulo-tunto",
    type: "mc",
    level: 1,
    ideas: ["simpukka ja tonotopia"],
    prompt: "Mikä on kuulon reseptorisolu?",
    options: [
      "Simpukan karvasolu",
      "Bipolaarisolu",
      "Tappisolu",
      "Talamuksen MGN:n hermosolu",
    ],
    correct: 0,
    explanation:
      "Sisäkorvan simpukan karvasolut muuntavat ääniaaltojen aiheuttaman mekaanisen värähtelyn hermosignaaleiksi. Bipolaarisolut ja tapit kuuluvat näköön, ja talamus on väliasema, ei reseptori.",
    sources: [NOTES],
  },
  {
    id: "kuulo-tunto-03",
    topic: "kuulo-tunto",
    type: "tf",
    level: 1,
    ideas: ["simpukka ja tonotopia"],
    prompt: "Simpukan tyviosa (lähellä soikeaa ikkunaa) reagoi matalimpiin ja simpukan kärki korkeimpiin taajuuksiin.",
    answer: false,
    explanation:
      "Asia on toisin päin: tyviosa reagoi korkeisiin ja kärki matalampiin taajuuksiin. Tämä taajuuksien paikkajärjestys on tonotopian perusta.",
    sources: [NOTES],
  },
  {
    id: "kuulo-tunto-04",
    topic: "kuulo-tunto",
    type: "mc",
    level: 1,
    ideas: ["somatosensorinen järjestelmä"],
    prompt: "Mitkä kaksi osaa kuuluvat somatosensoriseen järjestelmään luennon jaottelun mukaan?",
    options: [
      "Ihoaistit ja liiketunto",
      "Kuulo ja tasapainoaisti",
      "Näkö ja haptiikka",
      "Haju ja makuaisti",
    ],
    correct: 0,
    explanation:
      "Somatosensorinen järjestelmä käsittää ihoaistit (mekaaniset aistit) sekä liiketunnon eli kinestetiikan ja proprioseptiikan. Haptiikka on tunnon ja liikkeen yhdistelmä, esimerkiksi kun kohdetta käsitellään tai tunnistetaan käsillä.",
    sources: [NOTES],
  },
  {
    id: "kuulo-tunto-05",
    topic: "kuulo-tunto",
    type: "mc",
    level: 2,
    ideas: ["simpukka ja tonotopia"],
    prompt: "Mitä tonotopia tarkoittaa?",
    options: [
      "Vierekkäiset taajuudet käsitellään vierekkäisissä paikoissa",
      "Eri äänitaajuudet käsitellään samassa kohdassa kuuloaivokuorta",
      "Äänen voimakkuus koodautuu yksittäisen aktiopotentiaalin suuruutena",
      "Äänen kesto koodautuu kuuloaivokuoren eri kerroksissa",
    ],
    correct: 0,
    explanation:
      "Tonotopia on taajuuspaikkakartta: simpukassa tyvi vastaa korkeisiin ja kärki mataliin taajuuksiin, ja sama järjestys säilyy koko kuuloradan läpi A1:een asti. A1:ssä vierekkäiset alueet vastaavat vierekkäisiä taajuuksia.",
    sources: [NOTES],
  },
  {
    id: "kuulo-tunto-06",
    topic: "kuulo-tunto",
    type: "tf",
    level: 2,
    ideas: ["talamus"],
    prompt: "Talamus toimii kuulojärjestelmässä reseptorina, joka muuntaa äänen hermosignaaliksi.",
    answer: false,
    explanation:
      "Talamus (kuulossa MGN) on väliasema, jossa aistitietoa esikäsitellään ja lähetetään aivokuorelle. Äänen muuntaminen hermosignaaliksi tapahtuu simpukan karvasoluissa.",
    sources: [NOTES],
  },
  {
    id: "kuulo-tunto-07",
    topic: "kuulo-tunto",
    type: "open",
    level: 2,
    ideas: ["simpukka ja tonotopia", "kuulorata"],
    prompt: "Mitä tonotopia tarkoittaa, ja miten se säilyy simpukasta A1:een? Kuvaile lyhyesti reitti.",
    modelAnswer:
      "Tonotopia on taajuuspaikkakartta: eri taajuudet käsitellään eri paikoissa järjestyksessä. Simpukan tyviosa lähellä soikeaa ikkunaa reagoi korkeisiin ja kärki mataliin taajuuksiin. Tämä järjestys säilyy reitillä simpukka → kuulohermo → aivorungon kuulotumakkeet → inferior colliculus → MGN → A1, ja A1:ssä vierekkäiset alueet vastaavat vierekkäisiä taajuuksia.",
    keyPoints: [
      "Tonotopia = taajuuksien järjestäytynyt paikkakartta (vierekkäiset taajuudet vierekkäin)",
      "Simpukan tyvi: korkeat taajuudet; kärki: matalat taajuudet",
      "Reitti: simpukka → kuulohermo → aivorungon tumakkeet → inferior colliculus → MGN → A1",
      "Järjestys säilyy jokaisella tasolla A1:een asti",
    ],
    explanation:
      "Tonotopia on kuulon vastine näön retinotopialle: aistinelimen paikkajärjestys toistuu radan jokaisella tasolla ja aivokuorella.",
    sources: [NOTES],
  },
  {
    id: "kuulo-tunto-08",
    topic: "kuulo-tunto",
    type: "open",
    level: 2,
    ideas: ["simpukka ja tonotopia", "somatosensorinen järjestelmä"],
    prompt:
      "Mikä on kuulon reseptorisolu ja mitä fysikaalista ärsykettä se muuntaa hermosignaaliksi? Vertaa tunnon reseptoreihin.",
    modelAnswer:
      "Kuulon reseptoreita ovat sisäkorvan simpukan karvasolut, jotka muuntavat ääniaaltojen aiheuttaman mekaanisen värähtelyn hermosignaaleiksi. Tunnon reseptoreita ovat ihon mekanoreseptorit, jotka reagoivat kosketukseen, paineeseen, venytykseen ja värinään. Molemmat ovat siis mekaanisen ärsykkeen vastaanottimia.",
    keyPoints: [
      "Kuulon reseptori: simpukan (sisäkorvan) karvasolu",
      "Karvasolu muuntaa mekaanisen värähtelyn (ääniaallot) hermosignaaliksi",
      "Tunnon reseptorit: ihon mekanoreseptorit, jotka reagoivat kosketukseen, paineeseen, venytykseen tai värinään",
    ],
    explanation:
      "Sekä kuulo että tunto perustuvat mekaanisen energian muuntamiseen hermoimpulsseiksi. Näön reseptorit (tapit ja sauvat) taas reagoivat valoon.",
    sources: [NOTES],
  },
  {
    id: "kuulo-tunto-09",
    topic: "kuulo-tunto",
    type: "mc",
    level: 3,
    ideas: ["simpukka ja tonotopia"],
    prompt: "Kuulet hyvin korkean äänen. Missä aktivaatio on voimakkainta?",
    options: [
      "Simpukan tyviosassa ja A1:n korkeita taajuuksia vastaavalla alueella",
      "Simpukan kärjessä ja A1:n matalia taajuuksia vastaavalla alueella",
      "Tasaisesti koko simpukassa ja koko A1:ssä",
      "Simpukan tyviosassa, mutta A1:ssä taajuuksilla ei ole omia alueitaan",
    ],
    correct: 0,
    explanation:
      "Korkeat taajuudet aktivoivat simpukan tyviosaa, ja tonotopinen järjestys säilyy A1:een asti, joten aktivaatio näkyy A1:n korkeita taajuuksia vastaavassa osassa.",
    sources: [NOTES],
  },
  {
    id: "kuulo-tunto-10",
    topic: "kuulo-tunto",
    type: "mc",
    level: 3,
    ideas: ["kuulorata", "talamus"],
    prompt: "Mikä talamuksen tumake toimii kuulossa samanlaisena väliasemana kuin LGN näössä?",
    options: [
      "MGN (sisempi polvitumake)",
      "Inferior colliculus",
      "Pulvinar (talamuksen tyyny)",
      "Superior colliculus",
    ],
    correct: 0,
    explanation:
      "Talamuksen tumakkeet esikäsittelevät aistitietoa ja lähettävät sen primaarille aivokuorelle: näössä LGN (ulompi polvitumake) V1:lle, kuulossa MGN (sisempi polvitumake) A1:lle. Inferior colliculus on keskiaivoissa ennen MGN:ää, eikä se ole talamuksen tumake.",
    sources: [NOTES],
  },
  {
    id: "kuulo-tunto-11",
    topic: "kuulo-tunto",
    type: "mc",
    level: 3,
    ideas: ["somatosensorinen järjestelmä"],
    prompt: "Ihoalueella A on mekanoreseptoreita paljon tiheämmin kuin ihoalueella B. Mitä tästä seuraa?",
    options: [
      "Alueella A on parempi tuntotarkkuus ja laajempi edustus aivokuorella",
      "Alueella A on huonompi tarkkuus, koska reseptorit häiritsevät toisiaan",
      "Alueet ovat tarkkuudeltaan samanlaiset, koska tarkkuus syntyy vasta aivokuorella",
      "Alueella A on pienempi edustusalue aivokuorella, koska reseptorit ovat pieniä",
    ],
    correct: 0,
    explanation:
      "Siellä, missä tarvitaan suurta spatiaalista herkkyyttä ja tarkkuutta, on paljon reseptoreita, ja tiheästi hermotetuilla ihoalueilla on myös laaja kortikaalinen edustusalue. Esimerkiksi kättä hermottaa neljä erilaista mekanoreseptorijärjestelmää, joilla kullakin on oma tehtävänsä tuntohavainnossa.",
    sources: [NOTES, JOHNSON],
  },
  {
    id: "kuulo-tunto-12",
    topic: "kuulo-tunto",
    type: "open",
    level: 3,
    ideas: ["somatosensorinen järjestelmä"],
    prompt: "Mitä haptiikka tarkoittaa, ja miksi luennolla todettiin ”ei tuntoa ilman liikettä – liike edellyttää tuntoa”?",
    modelAnswer:
      "Haptiikka on tunnon ja liikkeen yhdistelmä, esimerkiksi kun kohdetta käsitellään tai tunnistetaan käsin. Kohteen muodosta ja pinnasta saadaan tietoa tunnustelemalla eli liikuttamalla käsiä kohteen yllä, joten tunto tarvitsee liikettä. Toisaalta liikkeiden ohjaus tarvitsee ihoaistien ja liiketunnon (kinestetiikka, proprioseptiikka) antamaa palautetta, joten liike edellyttää tuntoa.",
    keyPoints: [
      "Haptiikka = tunnon ja liikkeen yhdistelmä (esim. kohteen tunnistaminen käsin)",
      "Aktiivinen tunnustelu eli liike tuottaa tuntotietoa kohteesta",
      "Liikkeen ohjaus tarvitsee tunto- ja liiketuntotietoa (kinestetiikka/proprioseptiikka) palautteena",
    ],
    explanation:
      "Tunto ja liike muodostavat silmukan: liike tuottaa tuntotietoa, ja tuntotieto ohjaa liikettä. Siksi haptiikkaa ei voi ymmärtää pelkkänä passiivisena kosketuksena.",
    sources: [NOTES],
  },
];

export default questions;
