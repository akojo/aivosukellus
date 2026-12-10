import type { Question } from "./types.js";

const NOTES = "Luentomuistiinpanot";
const GLOVER =
  "Glover, G. H. (2011). Overview of functional magnetic resonance imaging. Neurosurgery Clinics of North America, 22(2), 133–139.";
const OGAWA =
  "Ogawa, S., Lee, T. M., Kay, A. R. & Tank, D. W. (1990). Brain magnetic resonance imaging with contrast dependent on blood oxygenation. Proceedings of the National Academy of Sciences of the USA, 87(24), 9868–9872.";
const LOGOTHETIS =
  "Logothetis, N. K. & Wandell, B. A. (2004). Interpreting the BOLD signal. Annual Review of Physiology, 66, 735–769.";
const LE_BIHAN =
  "Le Bihan, D., Mangin, J.-F., Poupon, C., Clark, C. A., Pappata, S., Molko, N. & Chabriat, H. (2001). Diffusion tensor imaging: concepts and applications. Journal of Magnetic Resonance Imaging, 13(4), 534–546.";
const MORI =
  "Mori, S. & Zhang, J. (2006). Principles of diffusion tensor imaging and its applications to basic neuroscience research. Neuron, 51(5), 527–539.";
const FERRARI =
  "Ferrari, M. & Quaresima, V. (2012). A brief review on the history of human functional near-infrared spectroscopy (fNIRS) development and fields of application. NeuroImage, 63(2), 921–935.";
const SCHOLKMANN =
  "Scholkmann, F., Kleiser, S., Metz, A. J., Zimmermann, R., Mata Pavia, J., Wolf, U. & Wolf, M. (2014). A review on continuous wave functional near-infrared spectroscopy and imaging instrumentation and methodology. NeuroImage, 85, 6–27.";

const questions: Question[] = [
  {
    id: "menetelmat-01",
    topic: "menetelmat",
    type: "match",
    level: 1,
    ideas: ["EEG", "fMRI ja BOLD-signaali", "DTI", "PET"],
    prompt: "Yhdistä menetelmä ja sen pääasiallinen mitattava ilmiö.",
    pairs: [
      ["EEG", "Aivojen sähköinen toiminta jännite-eroina ajan funktiona"],
      ["fMRI", "Veren happipitoisuuden muutokset hermoaktiivisuuden seurauksena"],
      ["DTI", "Vesimolekyylien liikkeen suunta ja nopeus valkeassa aineessa"],
      ["PET", "Aineenvaihdunta tai verenkierto radioaktiivisen merkkiaineen avulla"],
    ],
    explanation:
      "EEG mittaa pään pinnalta jännite-eroja, fMRI veren happipitoisuuteen perustuvaa BOLD-signaalia, DTI veden diffuusion suuntaa ja PET radioaktiivisen merkkiaineen lähettämää gammasäteilyä. Rakenteellinen menetelmä näistä on vain DTI.",
    sources: [NOTES, GLOVER, LE_BIHAN],
  },
  {
    id: "menetelmat-02",
    topic: "menetelmat",
    type: "mc",
    level: 1,
    ideas: ["MEG"],
    prompt: "Mitä magnetoenkefalografia (MEG) mittaa?",
    options: [
      "Hermosolujen sähkövirtojen synnyttämää magneettikenttää",
      "Veren happipitoisuuden muutoksia aktivoituneella alueella",
      "Vesimolekyylien diffuusion suuntaa valkeassa aineessa",
      "Radioaktiivisen merkkiaineen jakautumista aivoihin",
    ],
    correct: 0,
    explanation:
      "MEG mittaa samojen hermosoluvirtojen (pyramidisolujen postsynaptisten potentiaalien) synnyttämää magneettikenttää, joiden sähkökenttää EEG mittaa. Heikot kentät mitataan suprajohtavilla SQUID-antureilla, jotka jäähdytetään nestemäisellä heliumilla noin −269 asteeseen magneettisesti suojatussa huoneessa.",
    sources: [NOTES],
  },
  {
    id: "menetelmat-03",
    topic: "menetelmat",
    type: "match",
    level: 1,
    ideas: ["PET"],
    prompt: "PET-kuvauksessa mitattava asia riippuu merkkiaineesta. Yhdistä merkkiaine ja kohde, johon se sitoutuu.",
    pairs: [
      ["[11C]karfentaniili", "Opioidireseptorit"],
      ["[11C]MADAM", "Serotoniinitransportterit"],
      ["[11C]raklopridi", "Dopamiinireseptorit"],
    ],
    explanation:
      "PET perustuu radioaktiivisen isotoopin lähettämän gammasäteilyn mittaamiseen, ja merkkiaine määrää, mitä molekyyliä elävässä kudoksessa mitataan. Siksi samalla laitteella voidaan kuvata esimerkiksi opioidi-, serotoniini- tai dopamiinijärjestelmää.",
    sources: [NOTES],
  },
  {
    id: "menetelmat-04",
    topic: "menetelmat",
    type: "tf",
    level: 1,
    ideas: ["fMRI ja BOLD-signaali", "rakenteelliset ja toiminnalliset kuvantamismenetelmät"],
    prompt: "fMRI on rakenteellinen menetelmä: se kuvaa aivojen anatomiaa samaan tapaan kuin tavallinen MRI-kuva.",
    answer: false,
    explanation:
      "Tavallinen MRI perustuu vety-ytimien magneettiresonanssiin ja kuvaa rakennetta (esim. T1-painotuksessa rasva kirkasta, T2-painotuksessa neste kirkasta). fMRI on toiminnallinen menetelmä: se seuraa veren happipitoisuuden (BOLD-signaalin) muutoksia ajan kuluessa tehtävän aikana.",
    sources: [NOTES, GLOVER],
  },
  {
    id: "menetelmat-05",
    topic: "menetelmat",
    type: "mc",
    level: 2,
    ideas: ["EEG"],
    prompt: "Mistä pään pinnalta mitattava EEG-signaali pääosin syntyy?",
    options: [
      "Pyramidisolujen samanaikaisista postsynaptisista potentiaaleista",
      "Yksittäisten syvien aivorungon hermosolujen aktiopotentiaaleista",
      "Verenkierron ja veren happipitoisuuden muutoksista aivokuoressa",
      "Myeliinitupen magneettisista ominaisuuksista valkeassa aineessa",
    ],
    correct: 0,
    explanation:
      "Eksitatorinen välittäjäaine saa positiiviset ionit virtaamaan pyramidisoluun, jolloin solun ulkopuolelle syntyy pieni dipoli; kun suuri joukko aivokuoren samansuuntaisia pyramidisoluja aktivoituu yhtä aikaa, dipolit summautuvat mitattavaksi jännitteeksi. Yksittäisen solun signaali on liian heikko näkyäkseen pään pinnalla.",
    sources: [NOTES],
  },
  {
    id: "menetelmat-06",
    topic: "menetelmat",
    type: "mc",
    level: 2,
    ideas: ["fMRI ja BOLD-signaali"],
    prompt: "Miksi aktivoituneen aivoalueen BOLD-signaali fMRI:ssä voimistuu?",
    options: [
      "Hapekasta verta tulee yli tarpeen, joten deoksihemoglobiinia on vähemmän",
      "Aktiiviset hermosolut lähettävät itse radiotaajuista säteilyä",
      "Aktiivinen alue kerää verestä radioaktiivista merkkiainetta",
      "Aktiopotentiaalien magneettikenttä mitataan suoraan magneettikuvauslaitteella",
    ],
    correct: 0,
    explanation:
      "Hapeton hemoglobiini (deoksihemoglobiini) on paramagneettista ja heikentää signaalia. Hermoaktiivisuus lisää verenvirtausta enemmän kuin kulutus vaatii, joten hapekkaan veren osuus kasvaa ja signaali voimistuu – fMRI mittaa siis hermotoimintaa epäsuorasti verenkierron kautta.",
    sources: [GLOVER, OGAWA, LOGOTHETIS],
  },
  {
    id: "menetelmat-07",
    topic: "menetelmat",
    type: "mc",
    level: 2,
    ideas: ["fMRI ja BOLD-signaali"],
    prompt: "Miksi fMRI:n ajallinen tarkkuus on huono, vaikka sen paikallinen tarkkuus on hyvä?",
    options: [
      "Se mittaa hidasta verenkiertovastetta, joka seuraa hermotoimintaa viiveellä",
      "Säteilyturvallisuus rajoittaa kuvaustahdin yhteen kuvaan minuutissa",
      "Kallo vääristää magneettikenttää niin, ettei ajoitusta voi mitata",
      "Se mittaa valkean aineen ratoja, jotka eivät muutu tehtävän aikana",
    ],
    correct: 0,
    explanation:
      "BOLD-vaste huipentuu vasta noin 5–6 sekuntia hermotoiminnan jälkeen, joten nopeat millisekuntitason tapahtumat sumentuvat. EEG ja MEG mittaavat hermosolujen sähköistä toimintaa suoraan ja tavoittavat millisekuntitason muutokset.",
    sources: [GLOVER],
  },
  {
    id: "menetelmat-08",
    topic: "menetelmat",
    type: "tf",
    level: 2,
    ideas: ["aktivaation korrelatiivisuus kuvantamistutkimuksissa"],
    prompt: "Jos aivoalue aktivoituu kuvantamistutkimuksessa tehtävän aikana, tämä osoittaa, että alue on välttämätön kyseiselle toiminnolle.",
    answer: false,
    explanation:
      "Aktivaatio on korrelaatio: se ei kerro, että alue on kausaalisesti välttämätön. Syy-yhteyteen tarvitaan muuta yhtenevää näyttöä (konvergenssi), ja toisaalta jokin voi jäädä kokonaan huomaamatta, koska mikään menetelmä ei näe koko aivotoimintaa.",
    sources: [NOTES],
  },
  {
    id: "menetelmat-09",
    topic: "menetelmat",
    type: "open",
    level: 2,
    ideas: ["DTI", "rakenteelliset ja toiminnalliset kuvantamismenetelmät"],
    prompt: "Miksi DTI luokitellaan rakenteelliseksi menetelmäksi, vaikka se mittaa diffuusiota, joka on dynaaminen ilmiö?",
    modelAnswer:
      "DTI mittaa vesimolekyylien satunnaisen liikkeen suuntaa ja nopeutta. Valkeassa aineessa aksonit ja myeliini rajoittavat liikettä niin, että vesi liikkuu helpommin ratojen suuntaisesti. Diffuusion suunta kertoo siis kudoksen pysyvästä rakenteesta – ratojen kulusta ja eheydestä – eikä siitä, mitä aivot tekevät tehtävän aikana.",
    keyPoints: [
      "DTI mittaa vesimolekyylien diffuusion suuntaa (ja nopeutta)",
      "Valkean aineen aksonit/myeliini ohjaavat diffuusiota ratojen suuntaiseksi",
      "Siksi mittaus kuvaa pysyvää kudosrakennetta ja ratojen kulkua (yhteyksiä), ei tehtävän aikana muuttuvaa hermotoimintaa",
    ],
    explanation:
      "Vaikka vesi liikkuu koko ajan, sen liikkeen suunta riippuu kudoksen mikrorakenteesta. Siksi DTI:llä voidaan jäljittää valkean aineen ratoja (traktografia) ja havaita ratojen vaurioita.",
    sources: [NOTES, LE_BIHAN, MORI],
  },
  {
    id: "menetelmat-10",
    topic: "menetelmat",
    type: "mc",
    level: 3,
    ideas: ["EEG", "DTI"],
    prompt:
      "Haluat tutkia a) millisekuntitasolla, miten aivot reagoivat ääneen, ja b) missä valkean aineen radat kulkevat näkö- ja kuuloalueiden välillä. Mikä menetelmäyhdistelmä sopii parhaiten?",
    options: [
      "a) MEG tai EEG, b) DTI",
      "a) fMRI tai PET, b) EEG",
      "a) PET tai DTI, b) fMRI",
      "a) DTI tai fMRI, b) MEG",
    ],
    correct: 0,
    explanation:
      "EEG ja MEG mittaavat hermosolujen sähköistä toimintaa millisekuntien tarkkuudella, kun taas fMRI:n vaste kestää sekunteja ja PET-kuvaus minuutteja. Valkean aineen ratojen kulku on rakenteellinen kysymys, johon DTI vastaa.",
    sources: [NOTES, GLOVER, LE_BIHAN],
  },
  {
    id: "menetelmat-11",
    topic: "menetelmat",
    type: "mc",
    level: 3,
    ideas: ["fNIRS"],
    prompt: "fNIRS ja fMRI muistuttavat toisiaan. Mikä väite niistä pitää paikkansa?",
    options: [
      "Molemmat seuraavat veren happipitoisuutta, mutta fNIRS vain aivokuoren pinnalta",
      "Molemmat mittaavat hermosolujen sähköistä toimintaa millisekuntien tarkkuudella",
      "fNIRS mittaa radioaktiivista merkkiainetta ja fMRI hermosolujen magneettikenttää",
      "fNIRS kuvaa valkean aineen ratoja, kun taas fMRI mittaa aivokuoren paksuutta",
    ],
    correct: 0,
    explanation:
      "fNIRS laskee lähi-infrapunavalon avulla hapekkaan ja hapettoman hemoglobiinin pitoisuuksien muutoksia aivokuoressa, joten sen ajallinen tarkkuus on fMRI:n tapaan rajallinen. Valo siroaa ja vaimenee kudoksessa, minkä vuoksi fNIRS ulottuu vain aivokuoren pintaan ja sen paikallinen tarkkuus (n. 10–20 mm) on fMRI:tä heikompi.",
    sources: [FERRARI, SCHOLKMANN, GLOVER],
  },
  {
    id: "menetelmat-12",
    topic: "menetelmat",
    type: "open",
    level: 3,
    ideas: ["EEG", "fMRI ja BOLD-signaali"],
    prompt: "Vertaa EEG:tä ja fMRI:tä ajallisen ja paikallisen tarkkuuden suhteen. Mistä erot johtuvat?",
    modelAnswer:
      "EEG mittaa hermosolujen sähköistä toimintaa suoraan, joten sen ajallinen tarkkuus on millisekuntien luokkaa, mutta signaalin alkuperää on vaikea paikantaa pään pinnalta, joten paikallinen tarkkuus on heikko. fMRI mittaa hermotoiminnan aiheuttamaa verenkierron ja veren happipitoisuuden muutosta, joka on hidas (sekunteja), joten ajallinen tarkkuus on heikko, mutta aktivaation paikka saadaan millimetrien tarkkuudella. Siksi menetelmiä käytetään toisiaan täydentäen.",
    keyPoints: [
      "EEG: ajallisesti tarkka (millisekunteja), koska se mittaa sähköistä hermotoimintaa suoraan",
      "EEG: paikallisesti epätarkka, koska jännitteiden alkuperää on vaikea paikantaa pään pinnalta",
      "fMRI: paikallisesti tarkka (millimetrejä) mutta ajallisesti hidas (sekunteja), koska se mittaa epäsuorasti verenkiertovastetta",
    ],
    explanation:
      "Menetelmät täydentävät toisiaan: EEG kertoo milloin, fMRI missä. Niitä voidaan myös yhdistää, jolloin fMRI-kartat auttavat paikantamaan EEG:n ajallisesti tarkkoja signaaleja.",
    sources: [NOTES, GLOVER],
  },
  {
    id: "menetelmat-13",
    topic: "menetelmat",
    type: "open",
    level: 3,
    ideas: ["rakenteelliset ja toiminnalliset kuvantamismenetelmät"],
    prompt:
      "Selitä ero rakenteellisten ja toiminnallisten aivokuvantamismenetelmien välillä. Luokittele MRI, fMRI, DTI, PET, EEG, MEG ja fNIRS.",
    modelAnswer:
      "Rakenteelliset menetelmät kuvaavat aivojen anatomiaa, joka ei muutu tehtävän aikana: MRI kuvaa kudoksia ja DTI valkean aineen ratoja. Toiminnalliset menetelmät mittaavat aivotoiminnan muutoksia ajassa: fMRI ja fNIRS veren happipitoisuutta, PET merkkiaineen avulla aineenvaihduntaa, verenkiertoa tai välittäjäainejärjestelmiä, EEG sähköistä ja MEG magneettista signaalia.",
    keyPoints: [
      "Rakenteellinen = anatomia/kudosrakenne; toiminnallinen = toiminnan muutokset ajassa",
      "Rakenteellisia: MRI ja DTI",
      "Toiminnallisia: fMRI, fNIRS, PET, EEG ja MEG",
      "fMRI ja fNIRS mittaavat veren happipitoisuutta, EEG/MEG hermosolujen sähköistä toimintaa suoraan",
    ],
    explanation:
      "Sama laite voi palvella kumpaakin: magneettikuvauslaitteella saadaan sekä rakenteellinen MRI ja DTI että toiminnallinen fMRI. Ratkaisevaa on, mitä mitataan.",
    sources: [NOTES, GLOVER, LE_BIHAN, FERRARI],
  },
];

export default questions;
