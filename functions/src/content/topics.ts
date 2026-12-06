import type { Topic } from "./types.js";

const NOTES = "Luentomuistiinpanot";
// Course chapters with no lecture notes yet, written from OpenStax Psychology 2e
// and checked papers. To be rewritten from lecture notes when they exist.
const SUPPLEMENT = "Täydentävät aiheet";

// Order here is the order shown in the topic picker and progress view.
export const topics: Topic[] = [
  {
    id: "opiskelu",
    name: "Oppiminen ja opiskelutekniikat",
    description: "Dunlosky ym. (2013), metakognitio, tehokas kertaaminen",
    part: NOTES,
  },
  {
    id: "anatomia",
    name: "Hermoston rakenne ja anatomian termit",
    description: "Hermosolutyypit, keskus- ja ääreishermosto, suunta- ja tasotermit",
    part: NOTES,
  },
  {
    id: "aarihermosto",
    name: "Ääreishermosto",
    description: "Somaattinen ja autonominen hermosto, aivo- ja selkäydinhermot",
    part: NOTES,
  },
  {
    id: "aivot",
    name: "Aivojen rakenteet",
    description: "Lohkot, aivokuori, valkea aine, tyvitumakkeet, limbinen järjestelmä, aivorunko",
    part: NOTES,
  },
  {
    id: "kehitys",
    name: "Hermoston kehitys",
    description: "Hermostoputki, solujen vaellus, synaptogeneesi, myelinaatio, karsinta",
    part: NOTES,
  },
  {
    id: "hermosolu",
    name: "Hermosolun toiminta ja koodaus",
    description: "Aktiopotentiaali, frekvenssi- ja populaatiokoodaus, välittäjäaineet",
    part: NOTES,
  },
  {
    id: "neuromodulaatio",
    name: "Neuromodulaatio ja vireystila",
    description: "Diffuusit neuromodulatoriset järjestelmät, uni ja valve",
    part: NOTES,
  },
  {
    id: "menetelmat",
    name: "Aivotutkimuksen menetelmät",
    description: "EEG, MEG, PET, MRI, fMRI, DTI, fNIRS ja niiden rajoitukset",
    part: NOTES,
  },
  {
    id: "nako-radat",
    name: "Näköjärjestelmä: verkkokalvo ja radat",
    description: "Tapit ja sauvat, gangliosolut, P- ja M-radat, LGN, näkökentät",
    part: NOTES,
  },
  {
    id: "nakoaivokuori",
    name: "Näköaivokuori ja tunnistus",
    description: "V1–V5, ventraalinen ja dorsaalinen rata, FFA, agnosiat",
    part: NOTES,
  },
  {
    id: "kuulo-tunto",
    name: "Kuulo ja tunto",
    description: "Simpukasta A1:een, tonotopia, haptiikka, somatosensorinen kuori",
    part: NOTES,
  },
  {
    id: "havainto",
    name: "Visuaalisen havaitsemisen teoriat",
    description: "Helmholtz, Marr, Gibson, Neisser, Gestalt, malli- ja piirreteoriat",
    part: NOTES,
  },
  {
    id: "tarkkaavaisuus",
    name: "Tarkkaavaisuus",
    description: "Cocktailkutsuilmiö, Broadbentin suodatinmalli, Treismanin vaimennusmalli, myöhäinen valinta, tarkkaamattomuussokeus",
    part: NOTES,
  },
  {
    id: "tyomuisti",
    name: "Työmuisti",
    description: "Baddeleyn työmuistimalli, kapasiteetti ja mitä se ennustaa, työmuistin häiriöt, lyhytkestoinen muisti",
    part: NOTES,
  },
  {
    id: "pitkakestoinen-muisti",
    name: "Pitkäkestoinen muisti ja hippokampus",
    description: "Assosiatiivisuus ja rekonstruktiivisuus, episodinen muistijälki, osaprosessimalli, paikkasolut ja theta",
    part: NOTES,
  },
  {
    id: "muistivirheet",
    name: "Unohtaminen ja muistin virheet",
    description: "Unohtamiskäyrä, interferenssi, amnesiat, väärät muistot, silminnäkijän muisti",
    part: SUPPLEMENT,
  },
  {
    id: "kasitteet",
    name: "Käsitteet ja skeemat",
    description: "Kognitio, käsitteet ja prototyypit, skeemat ja skriptit",
    part: SUPPLEMENT,
  },
  {
    id: "kieli",
    name: "Kieli",
    description: "Kielen rakenneosat, kielen kehitys, kieli ja ajattelu, kielen aivoalueet",
    part: SUPPLEMENT,
  },
  {
    id: "ongelmanratkaisu",
    name: "Ongelmanratkaisu, päättely ja päätöksenteko",
    description: "Algoritmit ja heuristiikat, funktionaalinen kiintyminen, harhat ja vinoumat päätöksenteossa",
    part: SUPPLEMENT,
  },
  {
    id: "tunteet",
    name: "Tunteet",
    description: "Tunneteoriat, tunteiden aivoperusta, kasvonilmeet ja näyttösäännöt",
    part: SUPPLEMENT,
  },
  {
    id: "uni",
    name: "Tietoisuus ja uni",
    description: "Vuorokausirytmi, univaiheet, unen tehtävät, unihäiriöt",
    part: SUPPLEMENT,
  },
];
