// The ideas the questions test. Every question lists its ideas, and each idea
// should be asked by at least two questions of at least two types, so that the
// student meets it from more than one direction (see the test in bank.test.ts).
// An idea is a group of closely related facts learnt together, such as the whole
// visual pathway, not each of its parts. Each idea is listed under the first topic
// that asks about it. The value says what the idea covers.

export const ideas = {
  // opiskelu
  "hajautettu harjoittelu":
    "Opiskelu jaetaan useille kerroille pidemmälle aikavälille; Dunloskyn ym. (2013) katsauksessa korkea hyödyllisyysarvio.",
  "itsensä testaaminen ja testausvaikutus":
    "Kattaa: itsensä testaaminen, testausvaikutus.",
  "lomitettu harjoittelu":
    "Eri aiheita tai tehtävätyyppejä vuorotellaan samalla harjoituskerralla; keskitasoinen arvio, ja Kornellin ja Bjorkin (2008) kokeessa paransi luokkien oppimista, vaikka tuntui huonommalta.",
  "metakognitiivinen harha":
    "Osaamisen illuusio: tekstin tuttuuden ja sujuvuuden tunne tulkitaan osaamiseksi, jolloin oppija yliarvioi osaamisensa ja valitsee tehottomia tekniikoita.",
  "vähähyötyiset opiskelutekniikat":
    "Kattaa: alleviivaus, uudelleen lukeminen.",
  "ymmärtämiseen tähtäävä opiskelu":
    "Kattaa: ymmärtämiseen tähtäävä opiskelustrategia, elaboratiivinen kysely.",
  // anatomia
  "anatomiset suunnat ja leikkaustasot":
    "Kattaa: mediaalinen, posteriorinen, ventraalinen, horisontaalitaso, koronaalitaso, sagittaalitaso.",
  "hermokudoksen kokoumien nimitykset (tumake, ganglio, rata, hermo)":
    "Kattaa: ganglio, tumake, hermo, rata.",
  "hermosolujen toiminnalliset tyypit":
    "Kattaa: sensorinen hermosolu, motorinen hermosolu, välihermosolu, afferentti hermo.",
  "hermoston jaottelu":
    "Kattaa: keskushermosto, ääreishermosto, ääreishermoston jako somaattiseen ja autonomiseen hermostoon, somaattinen hermosto, autonominen hermosto.",
  "kontralateraalisuus":
    "Vastakkaisella kehon puolella oleminen; koska tunto- ja liikeradat risteävät keskiviivan yli, aivopuolisko käsittelee ja ohjaa kehon vastakkaista puolta.",
  // aarihermosto
  "aivohermot":
    "Kattaa: aivohermot, hajuhermo, kielen liikehermo, kiertäjähermo, kuulo-tasapainohermo, silmän liikehermo, kolmoishermo, puhtaasti sensoriset aivohermot.",
  "selkäydinhermot ja dermatomit":
    "Kattaa: selkäydinhermot, dermatomi.",
  "sympaattinen ja parasympaattinen hermosto":
    "Kattaa: sympaattinen hermosto, parasympaattinen hermosto, sympaattisen ja parasympaattisen hermoston vastakkaisvaikutteisuus, homeostaasi.",
  // aivot
  "aivo-selkäydinneste":
    "Likvor täyttää subaraknoidaalitilan ja aivokammiot, kelluttaa ja suojaa aivoja sekä välittää ravinteita ja poistaa kuona-aineita.",
  "aivokuoren primaarialueet":
    "Kattaa: primaari kuuloalue, primaari liikealue, primaari näköalue, primaari somatosensorinen alue.",
  "aivokuoren rakenne":
    "Kattaa: aivokuoren kerrosrakenne, aivokuoren poimuttuminen, aivokuoren sarakerakenne, brodmannin alueet.",
  "pikkuaivot":
    "Kattaa: pikkuaivot, pikkuaivojen hermosolumäärä.",
  "prefrontaalinen aivokuori":
    "Otsalohkojen etuosa; keskeinen toiminnanohjaukselle, suunnitelmallisuudelle, työmuistille sekä tarkkaavaisuuden ja tunteiden säätelylle.",
  "talamus":
    "Aistitiedon väliasema, joka välittää aistitiedon (hajua lukuun ottamatta) aivokuorelle ja myös mantelitumakkeeseen.",
  "tyvitumakkeet":
    "Kattaa: tyvitumakkeet, parkinsonin tauti.",
  "valkea aine ja aivokurkiainen":
    "Kattaa: valkea aine, aivokurkiainen.",
  "ydinjatkos":
    "Aivorungon osa, joka säätelee elintärkeitä refleksejä kuten hengitystä ja sykettä.",
  // kehitys
  "aivoalueiden eriaikainen kypsyminen ja myelinaatio":
    "Kattaa: myelinaatio, aivoalueiden heterokroninen kehitys.",
  "aivojen sikiökehityksen vaiheet":
    "Kattaa: aivorakkulat, aivojen sikiökehityksen vaiheiden järjestys, neurulaatio.",
  "aivokuoren kerrosten muodostuminen":
    "Kattaa: aivokuoren kerrosten syntyjärjestys, solutyypin ja kerrosidentiteetin määräytyminen.",
  "hermosolujen vaellus":
    "Kattaa: hermosolujen vaellus, säteittäinen vaellus, tangentiaalinen vaellus.",
  "synapsien muodostus ja karsinta":
    "Kattaa: synaptogeneesi, synapsien ylituotanto ja karsinta, kytkentöjen aktiivisuusriippuvainen hienosäätö, ohjelmoitu solukuolema.",
  // hermosolu
  "aktiopotentiaalin vaiheet":
    "Kattaa: aktiopotentiaalin vaiheet, depolarisaatio, hyperpolarisaatio, repolarisaatio, natrium- ja kaliumvirrat aktiopotentiaalissa, refraktääriaika.",
  "eksitaatio, inhibitio ja summaatio":
    "Kattaa: EPSP, IPSP, GABA, postsynaptisten potentiaalien asteittaisuus, summaatio.",
  "ennustava koodaus":
    "Hermosto ennakoi tulevaa syötettä eikä vain reagoi siihen.",
  "frekvenssikoodaus":
    "Ärsykkeen voimakkuus koodautuu aktiopotentiaalien taajuuteen: voimakkaampi ärsyke tuottaa niitä tiheämmin.",
  "gliasolu":
    "Hermosoluja huoltava solu, joka tuo ravintoaineita, poistaa kuona-aineita ja muodostaa myeliinitupen.",
  "hermosolun rakenne":
    "Kattaa: aksoni, dendriitti, sooma, päätelevy, aksonikeko.",
  "kemiallinen synapsi":
    "Kattaa: kemiallisen synaptisen siirron vaiheet, kemiallisen synapsin yksisuuntaisuus.",
  "konvergenssi":
    "Monen hermosolun tieto yhtyy yhteen hermosoluun.",
  "laukeamiskynnys ja kaikki tai ei mitään -periaate":
    "Kattaa: aktiopotentiaalin kaikki tai ei mitään -periaate, laukeamiskynnys.",
  "lepojännite":
    "Kattaa: lepojännite, ionipumput.",
  "myeliini ja hyppivä johtuminen":
    "Kattaa: myeliinituppi, hyppivä johtuminen.",
  "populaatio- ja harva koodaus":
    "Kattaa: hajautettu koodaus, harva koodaus, populaatiokoodaus.",
  // neuromodulaatio
  "diffuusit neuromodulatoriset järjestelmät":
    "Kattaa: diffuusit neuromodulatoriset järjestelmät, neuromodulatoristen järjestelmien laaja-alainen projisointi, neuromodulatoristen järjestelmien ja sensoristen ratojen ero.",
  "narkolepsia":
    "Kattaa: narkolepsia, katapleksia.",
  "neuromodulatoriset tumakkeet ja niiden välittäjäaineet":
    "Kattaa: locus coeruleus -noradrenaliinijärjestelmä, rafeetumakkeiden serotoniinijärjestelmä, tuberomamillaarisen tumakkeen histamiinijärjestelmä, VTA:n dopamiinijärjestelmä, etuaivojen tyviosan asetyylikoliinijärjestelmä.",
  "palkkion ennustevirhe":
    "Dopamiinihermosolujen aktiivisuus viestii eroa odotetun ja saadun palkkion välillä (Schultz ym. 1997).",
  "uni–valvekytkin":
    "Kattaa: uni–valvekytkin, ventrolateraalinen preoptinen tumake (VLPO), valvetta ylläpitävät järjestelmät, oreksiinihermosolut.",
  // menetelmat
  "aktivaation korrelatiivisuus kuvantamistutkimuksissa":
    "Aktivaatio tehtävän aikana on korrelaatio eikä osoita alueen olevan kausaalisesti välttämätön; syy-yhteys vaatii yhtenevää muuta näyttöä.",
  "DTI":
    "Rakenteellinen menetelmä, joka mittaa vesimolekyylien diffuusion suuntaa ja kuvaa siten valkean aineen ratojen kulkua ja eheyttä.",
  "EEG":
    "Kattaa: EEG, EEG-signaalin synty, EEG:n ajallinen ja paikallinen tarkkuus.",
  "fMRI ja BOLD-signaali":
    "Kattaa: fMRI, BOLD-signaali, fMRI:n ajallinen ja paikallinen tarkkuus.",
  "fNIRS":
    "Lähi-infrapunavalolla mitataan hapekkaan ja hapettoman hemoglobiinin muutoksia, mutta vain aivokuoren pinnalta ja fMRI:tä epätarkemmin.",
  "MEG":
    "Mittaa hermosolujen sähkövirtojen synnyttämää magneettikenttää SQUID-antureilla.",
  "PET":
    "Kattaa: PET, PET-merkkiaineet.",
  "rakenteelliset ja toiminnalliset kuvantamismenetelmät":
    "Rakenteelliset (MRI, DTI) kuvaavat anatomiaa, toiminnalliset (fMRI, fNIRS, PET, EEG, MEG) aivotoiminnan muutoksia ajassa.",
  // nako-radat
  "kortikaalinen sokeus":
    "Molemminpuolisen V1-vaurion aiheuttama sokeus koko näkökentässä, koska V1 on portti tietoiseen näköhavaintoon.",
  "M- ja P-reitit":
    "Kattaa: M-gangliosolut, P-gangliosolut, näköjärjestelmän paralleelisuus.",
  "näkörata":
    "Kattaa: näköradan kulku verkkokalvolta näköaivokuorelle, näköhermoristeys, näkökentän kontralateraalinen edustus, hemianopia, tektopulvinaarinen rata.",
  "verkkokalvon rakenne":
    "Kattaa: tapit ja sauvat, fovea, gangliosolujen keskus–ympärys-reseptiivinen kenttä.",
  // nakoaivokuori
  "erikoistuneet näköalueet":
    "Kattaa: FFA, PPA, EBA, V4, V5/MT.",
  "näköaivokuoren hierarkkinen käsittely":
    "Kattaa: V1:n piirredetektorit, näköjärjestelmän hierarkkisuus.",
  "ventraalinen ja dorsaalinen näköreitti":
    "Kattaa: ventraalinen näköreitti, dorsaalinen näköreitti, kahden visuaalisen järjestelmän teoria, optinen ataksia.",
  "visuaalinen agnosia":
    "Kattaa: visuaalinen agnosia, apperseptiivinen agnosia, assosiatiivinen agnosia.",
  // kuulo-tunto
  "kuulorata":
    "Kattaa: kuuloradan kulku simpukasta kuuloaivokuorelle, MGN.",
  "simpukka ja tonotopia":
    "Kattaa: simpukan karvasolut, simpukan taajuuspaikkajärjestys, tonotopia.",
  "somatosensorinen järjestelmä":
    "Kattaa: somatosensorinen järjestelmä, ihon mekanoreseptorit, mekanoreseptorien tiheys ja tuntotarkkuus, haptiikka, liiketunto.",
  // havainto
  "aistimisen ja havaitsemisen ero":
    "Aistimisessa reseptorit rekisteröivät ärsykkeen hermosignaaliksi, havainnossa aistitieto tulkitaan, tunnistetaan ja jäsennetään.",
  "Gestalt-psykologia":
    "Kattaa: Gestalt-ryhmittelyperiaatteet, havainnon emergenssi.",
  "Gibsonin ekologinen teoria":
    "Kattaa: Gibsonin ekologinen teoria, affordanssi.",
  "hahmontunnistuksen teoriat":
    "Kattaa: malliteoria, rakennepiirreteoria.",
  "Helmholtzin konstruktivismi":
    "Aistitieto on vajaata, joten havainto on epäsuoraa ja perustuu aivojen päättelyyn vihjeistä.",
  "Jennifer Aniston -solut":
    "Ohimolohkon solut, jotka reagoivat samaan henkilöön kuvasta ja jopa nimestä riippumatta, eli ylimmän tason tieto voi olla koodattu harvoihin soluihin (Quiroga ym. 2005).",
  "Marrin komputationaalinen teoria":
    "Havainto rakentuu vaiheittain: raakavedos → 2,5-ulotteinen luonnos → katsojasta riippumaton 3-ulotteinen kuvaus.",
  "Neisserin havaintokehä":
    "Havaitseminen on kehä: skeemat ohjaavat ympäristön tutkimista (top-down), ja ympäristö puolestaan muokkaa ja aktivoi skeemoja.",
  // tarkkaavaisuus
  "automatisoituminen":
    "Kattaa: automatisoituminen, Stroop-ilmiö.",
  "dikoottinen kuuntelu ja cocktailkutsuilmiö":
    "Kattaa: Cherryn dikoottisen kuuntelun kokeet, cocktailkutsuilmiö.",
  "jaettu tarkkaavaisuus":
    "Kattaa: jaettu tarkkaavaisuus, puhelinkeskustelun vaikutus ajamiseen, tehtävänvaihtokustannus.",
  "piirteiden yhdistämisteoria":
    "Kattaa: piirteiden yhdistämisteoria, virheelliset piirreyhdistelmät, konjunktiohaku, esiin ponnahtaminen (pop-out).",
  "tarkkaamattomuussokeus":
    "Näkyvä kohde jää huomaamatta, kun tarkkaavaisuus on muualla; riippuu kohteen samankaltaisuudesta ja tehtävän vaikeudesta (Simons & Chabris 1999).",
  "tarkkaavaisuuden neljä osa-aluetta":
    "Tarkkaavaisuuden tutkimuksen kysymykset: kohteiden valikointi, keskittyminen, jakaminen ja ylläpito.",
  "valikoivan tarkkaavaisuuden mallit":
    "Kattaa: Broadbentin suodatinmalli, Treismanin vaimennusmalli, Deutschin ja Deutschin myöhäisen valinnan malli.",
  "visuaalisen tietoisuuden valikoiva ja ei-valikoiva reitti":
    "Valikoiva reitti tunnistaa tarkasti muutaman kohteen kerrallaan, ei-valikoiva tuottaa koko näkymästä karkean yleisvaikutelman (gist).",
  // tyomuisti
  "Baddeleyn työmuistimalli":
    "Kattaa: työmuisti, fonologinen silmukka, artikulatorinen kontrolli, visuospatiaalinen lehtiö, keskusyksikkö, episodinen puskuri.",
  "lyhytkestoisen muistin kapasiteetti":
    "Kattaa: lyhytkestoisen muistin kapasiteettiraja, ryhmittely.",
  "monivarastomalli":
    "Kattaa: Atkinsonin ja Shiffrinin monivarastomalli, sensorinen muisti.",
  "työmuistikapasiteetti, suoriutuminen ja harjoittelu":
    "Kattaa: työmuistiharjoittelun rajallinen siirtovaikutus, työmuistin kapasiteetin ennustearvo, korrelaation ja kausaliteetin ero.",
  "työmuistin heikentyminen häiriöissä":
    "Työmuisti heikkenee aivovaurioiden lisäksi kehityksellisissä, neurodegeneratiivisissa ja psyykkisissä häiriöissä.",
  // pitkakestoinen-muisti
  "amnesia ja potilas H.M.":
    "Kattaa: potilas H.M., anterogradinen amnesia, retrogradinen amnesia.",
  "hippokampuksen osaprosessimalli":
    "Kattaa: osaprosessimalli, hahmon täydentyminen, entorinaalinen aivokuori, pykäläpoimun harva koodaus.",
  "hippokampus":
    "Rakenne, joka sitoo episodisen muistijäljen ja tunteiden käsittelyssä yhdistää tunnekokemuksen kognitioon ja muistiin.",
  "koodausspesifisyyden periaate":
    "Muisti palautuu parhaiten vihjeillä, jotka vastaavat oppimistilannetta (esim. sama aistimodaliteetti).",
  "käsittelyn tasot":
    "Craikin ja Lockhartin ajatus, että syvällisesti (semanttisesti) käsitelty tieto muistetaan paremmin kuin pinnallisesti käsitelty.",
  "muistin hajautuneisuus ja assosiatiivisuus":
    "Kattaa: muistijäljen hajautuneisuus, pitkäkestoisen muistin assosiatiivisuus.",
  "muistin konsolidaatio":
    "Kattaa: muistin konsolidaatio, hippokampuksen aktivaatiopurskeet.",
  "muistin rekonstruktiivisuus ja jälkitieto":
    "Kattaa: muistin rekonstruktiivisuus, harhaanjohtavan jälkitiedon vaikutus.",
  "paikkasolut ja vaiheprekessio":
    "Kattaa: paikkasolut, vaiheprekessio.",
  "pitkäkestoisen muistin järjestelmät":
    "Kattaa: deklaratiivinen muisti, nondeklaratiivinen muisti, episodinen muisti.",
  // muistivirheet
  "Ebbinghausin unohtamiskäyrä":
    "Kattaa: unohtamiskäyrä, säästömenetelmä.",
  "muistin seitsemän syntiä":
    "Kattaa: hajamielisyys, ohimenevyys, pysyvyys, salpautuminen, väärä attribuutio, koodausvirhe.",
  "retroaktiivinen interferenssi":
    "Uusi tieto tai uusi muistinmuodostus häiritsee aiemmin opitun muistamista.",
  "salamavalomuisti":
    "Elävä muisto järisyttävästä tapahtumasta, jolle on ominaista varmuus mutta ei arkimuistoja parempi tarkkuus.",
  "silminnäkijän varmuus":
    "Ensimmäisen, saastumattoman tunnistuksen varmuus kertoo tarkkuudesta, mutta palautteen myötä myöhemmin kasvanut varmuus ei.",
  // kasitteet
  "kognitio":
    "Ajattelu: havaitsemisen, ongelmanratkaisun, kielen ja muistin prosessit, myös tiedostamattomat.",
  "käsite":
    "Mielen luokka, johon kootaan tietoa, mielikuvia, ideoita tai muistoja.",
  "luonnolliset ja keinotekoiset käsitteet":
    "Kattaa: luonnollinen käsite, keinotekoinen käsite.",
  "prototyyppi":
    "Käsitteen paras tai tyypillisin esimerkki, jota varhaiset kokemukset usein muovaavat.",
  "skeemat":
    "Kattaa: skeema, tapahtumaskeema, rooliskeema.",
  // kieli
  "Chomskyn kielen omaksumisen teoria":
    "Kielen omaksumisen mekanismit ovat biologisesti määräytyneitä; kieli kehittyy ilman opetusta samaa kaavaa eri kulttuureissa.",
  "kielellinen determinismi":
    "Sapirin ja Whorfin ajatus, että kieli määrää tai muokkaa ajattelua; vahva muoto on liian ehdoton (dani), heikompi saa tukea (Boroditsky).",
  "kielen aivoalueet ja afasiat":
    "Kattaa: Brocan alue, Wernicken alue.",
  "kielen kehitys":
    "Kattaa: jokeltelu, foneemien erottelun kapeneminen, ylisäännöllistäminen.",
  "kielen rakenneyksiköt":
    "Kattaa: foneemi, morfeemi, leksikko, syntaksi, semantiikka.",
  "kielen tunnusmerkit":
    "Kieli erottuu muusta viestinnästä sanastonsa ja sen järjestämistä ohjaavien systemaattisten sääntöjen (kieliopin) perusteella.",
  "kriittinen kausi ja Genien tapaus":
    "Kattaa: kriittinen kausi, Genien tapaus.",
  // ongelmanratkaisu
  "ajattelun lukkiutuminen ja funktionaalinen kiintyminen":
    "Kattaa: ajattelun lukkiutuminen, funktionaalinen kiintyminen.",
  "algoritmi ja heuristiikka":
    "Kattaa: algoritmi, heuristiikka.",
  "saatavuus-, edustavuus- ja ankkurointiheuristiikka":
    "Kattaa: saatavuusheuristiikka, edustavuusheuristiikka, ankkurointi.",
  "taaksepäin työskentely":
    "Heuristiikka, jossa ongelman ratkaiseminen aloitetaan halutusta lopputuloksesta.",
  "vahvistus- ja jälkiviisausvinouma":
    "Kattaa: vahvistusvinouma, jälkiviisausvinouma.",
  // tunteet
  "hypotalamus":
    "Käynnistää tunnereaktioon kuuluvan sympaattisen hermoston aktivaation.",
  "kasvopalautehypoteesi":
    "Kasvojen liikkeet vaikuttavat tunnekokemukseen (esim. Strackin kynäkoe); vaikutus on pieni ja vaihteleva.",
  "pelon käsittely ja mantelitumake":
    "Kattaa: pelon matala ja korkea tie, mantelitumake.",
  "tunneilmaisut ja kulttuuri":
    "Kattaa: näyttösäännöt, tunneilmeiden universaalius.",
  "tunneteoriat":
    "Kattaa: James–Langen teoria, Cannon–Bardin teoria, kaksitekijäteoria, Lazaruksen kognitiivis-mediationaalinen teoria.",
  "tunteen ja mielialan ero":
    "Tunne on voimakas, johonkin kohdistuva reaktio; mieliala pitkäkestoisempi, heikompi tila ilman tiettyä kohdetta.",
  "tunteiden säätely":
    "Kattaa: Grossin prosessimalli, tukahduttaminen, uudelleenarviointi.",
  // uni
  "aktivaatio–synteesiteoria":
    "Hobsonin ja McCarleyn teoria: unet ovat aivokuoren tulkintaa REM-unen aikaisesta aivorungon aktivaatiosta.",
  "REM-unen lihasatonia ja sen häiriö":
    "Kattaa: REM-unen lihasatonia, REM-unen käyttäytymishäiriö.",
  "unen säätely: vuorokausirytmi ja unipaine":
    "Kattaa: suprakiasmaattinen tumake, melatoniini, Borbélyn kaksiprosessimalli, univelka.",
  "unen tehtävät":
    "Kattaa: synaptisen homeostaasin hypoteesi, unen kuona-aineita poistava tehtävä.",
  "unettomuus ja CBT-I":
    "Kattaa: unettomuus, CBT-I.",
  "uniapnea":
    "Hengityksen toistuvat katkokset unessa; obstruktiivisessa ylähengitystiet tukkeutuvat, sentraalisessa aivojen hengityssignaalit häiriintyvät; CPAP pitää hengitystiet auki.",
  "unissakävely":
    "NREM-unesta (yleensä ensimmäisestä hidasaaltounijaksosta) äkillisesti heräämiseen liittyvä parasomnia, ei REM-unen ilmiö.",
  "univaiheet ja unisykli":
    "Kattaa: alfarytmin vaimeneminen nukahtaessa, hidasaaltouni, N2-vaihe, REM-uni, unisykli.",
  "valveillaolo ja tietoisuus sisällöistä":
    "Tietoisuuden kaksi pääkomponenttia, jotka voivat erota toisistaan (esim. vegetatiivinen tila).",
} satisfies Record<string, string>;

export type Idea = keyof typeof ideas;
