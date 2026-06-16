Ujujate Edetabel – Eesti ujumisvõistluste haldussüsteem
1. Sissejuhatus
Ujujate Edetabel on täielik veebirakendus Eesti ujumisvõistluste, sportlaste, distantside ja tulemuste haldamiseks ning kuvamiseks. Rakendus võimaldab nii võistluste korraldajatel kui ka spordihuvilistel ühes keskkonnas jälgida kõiki olulisi andmeid. Süsteem koosneb esiosast (React + Vite) ja tagumisest osast (Node.js + Express), andmed hoitakse MySQL andmebaasis. Rakendus on täielikult eestikeelne ja mõeldud kasutamiseks nii arvutis kui ka mobiilseadmetes tänu responsiivsele disainile.

Projekti peamine eesmärk on pakkuda lihtsat ja visuaalselt meeldivat keskkonda, kus saab hallata ujumisvõistluste andmeid, lisada tulemusi ja vaadata, kes on parimad ujujad erinevatel distantsidel. Rakendus on kasulik nii võistluste korraldajatele, treeneritele kui ka sportlastele, kes soovivad jälgida oma arengut ja võrrelda tulemusi teistega.

2. Kasutatud tehnoloogiad
Esiosa: React 19 koos Vite arenduskeskkonnaga, mis võimaldab dünaamiliste ja reageerivate kasutajaliideste loomist ning kiiret lehtede laadimist. CSS-i abil on loodud puhas ja kaasaegne disain, mis kohandub automaatselt erinevate ekraanisuurustega.

Tagumine osa: Node.js koos Expressi raamistikuga, mis pakub REST API liidest andmete pärimiseks ja muutmiseks. Kasutatakse CORS-i, et võimaldada esiosal suhelda tagumise osaga ilma ristpäringu probleemideta.

Andmebaas: MySQL koos mysql2 teegiga, mis võimaldab turvalist ja tõhusat suhtlust andmebaasiga. Andmed vahetatakse JSON vormingus.

3. Andmebaasi struktuur
Andmebaas kannab nime ujutabel ja sisaldab nelja põhitabelit. Allpool on iga tabeli SQL kirjeldus koos veergude selgitustega.

3.1. Võistluste tabel (voistlused)
sql
CREATE TABLE voistlused (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nimi VARCHAR(255) NOT NULL,
    kuupaev DATE NOT NULL,
    kursus VARCHAR(50),
    linn VARCHAR(100)
);
Veerg	Tüüp	Kirjeldus
id	INT	Unikaalne identifikaator (primaarvõti)
nimi	VARCHAR(255)	Võistluse nimi
kuupaev	DATE	Toimumise kuupäev
kursus	VARCHAR(50)	Basseini tüüp (25m / 50m)
linn	VARCHAR(100)	Toimumise linn
3.2. Sportlaste tabel (sportlased)
sql
CREATE TABLE sportlased (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nimi VARCHAR(100) NOT NULL,
    perenimi VARCHAR(100) NOT NULL,
    synniaeg DATE
);
Veerg	Tüüp	Kirjeldus
id	INT	Unikaalne identifikaator (primaarvõti)
nimi	VARCHAR(100)	Sportlase eesnimi
perenimi	VARCHAR(100)	Sportlase perekonnanimi
synniaeg	DATE	Sünniaeg (valikuline)
3.3. Distantside tabel (distantsid)
sql
CREATE TABLE distantsid (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nimi VARCHAR(100) NOT NULL,
    meetrit INT NOT NULL,
    viis ENUM('vabalt', 'rinnuli', 'selili', 'liblikas')
);
Veerg	Tüüp	Kirjeldus
id	INT	Unikaalne identifikaator (primaarvõti)
nimi	VARCHAR(100)	Distantsi nimi (nt "50m vabalt")
meetrit	INT	Pikkus meetrites
viis	ENUM	Ujumisviis (vabalt/rinnuli/selili/liblikas)
3.4. Tulemuste tabel (tulemused)
sql
CREATE TABLE tulemused (
    id INT PRIMARY KEY AUTO_INCREMENT,
    voistlus_id INT NOT NULL,
    sportlane_id INT NOT NULL,
    distants_id INT NOT NULL,
    aeg DECIMAL(8,3) NOT NULL,
    koht INT,
    FOREIGN KEY (voistlus_id) REFERENCES voistlused(id),
    FOREIGN KEY (sportlane_id) REFERENCES sportlased(id),
    FOREIGN KEY (distants_id) REFERENCES distantsid(id)
);
Veerg	Tüüp	Kirjeldus
id	INT	Unikaalne identifikaator (primaarvõti)
voistlus_id	INT	Viide võistlusele (võõrvõti)
sportlane_id	INT	Viide sportlasele (võõrvõti)
distants_id	INT	Viide distantsile (võõrvõti)
aeg	DECIMAL(8,3)	Aeg sekundites (nt 25.500)
koht	INT	Võistlusel saavutatud koht
4. Backendi API kirjeldus
Backend pakub REST API liidest aadressil http://localhost:5000/api. Kõik päringud tagastavad andmed JSON vormingus.

4.1. Peamised API otspunktid
Meetod	URL	Kirjeldus
GET	/competitions	Kõik võistlused (sorteeritud kuupäeva järgi)
GET	/sportlased	Kõik sportlased
GET	/distantsid	Kõik distantsid (sorteeritud meetrite järgi)
POST	/distantsid	Lisa uus distants
PUT	/distantsid/{id}	Muuda distantsi
DELETE	/distantsid/{id}	Kustuta distants
GET	/tulemused	Kõik tulemused koos sportlaste, distantside ja võistluste nimedega
POST	/tulemused	Lisa uus tulemus
PUT	/tulemused/{id}	Muuda tulemust
DELETE	/tulemused/{id}	Kustuta tulemus
GET	/edetabel	Edetabel iga sportlase parimate aegadega distantsiti
4.2. Koodinäide – distantsi lisamine (POST)
javascript
// Päringu näide Postmanis või koodis
fetch('http://localhost:5000/api/distantsid', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
        nimi: '100m rinnuli',
        meetrit: 100,
        viis: 'rinnuli'
    })
})
.then(response => response.json())
.then(data => console.log(data));
// Vastus: { id: 5, nimi: '100m rinnuli', meetrit: 100, viis: 'rinnuli' }
4.3. Koodinäide – edetabeli pärimine (GET)
javascript
// Päring edetabeli andmete saamiseks
fetch('http://localhost:5000/api/edetabel')
    .then(response => response.json())
    .then(data => console.log(data));
// Vastus: [{ distants: '50m vabalt', sportlane: 'Mari Maasikas', parim_aeg: 25.500, ... }]
4.4. Koodinäide – tulemuse lisamine (POST)
javascript
fetch('http://localhost:5000/api/tulemused', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
        voistlus_id: 1,
        sportlane_id: 2,
        distants_id: 3,
        aeg: 25.500,
        koht: 1
    })
})
.then(response => response.json())
.then(data => console.log(data));
5. Esiosa komponendid
Rakenduse esiosa koosneb viiest põhikomponendist, mis on loodud modulaarselt ja taaskasutatavalt.

5.1. App komponent
App komponent on rakenduse juur, mis haldab navigatsiooni ja lehtede vahetamist. See sisaldab navigatsiooniriba viie nupuga – pealeht, võistlused, distantsid, tulemused ja edetabel. Iga nupu vajutamisel muutub praegune leht ja renderdatakse vastav komponent.

jsx
// Näide App komponendi navigatsioonist
const [currentPage, setCurrentPage] = useState("home");

<button onClick={() => setCurrentPage("voistlused")}>
    🏆 Võistlused
</button>
{currentPage === "voistlused" && <Voistlused voistlused={competitions} />}
5.2. Võistluste komponent (Voistlused)
Võimaldab kasutajal võistlusi otsida nime järgi ja filtreerida kuupäeva alusel (kõik / eelseisvad / toimunud). Iga võistlus kuvatakse kaardina, millel klõpsates avaneb modaalaken üksikasjalike andmetega.

jsx
// Filtreerimise loogika
const filteredCompetitions = voistlused.filter(competition => {
    const matchesSearch = competition.nimi.toLowerCase().includes(searchTerm.toLowerCase());
    const competitionDate = new Date(competition.kuupaev);
    let matchesType = true;
    if (filterType === "upcoming") matchesType = competitionDate >= currentDate;
    if (filterType === "past") matchesType = competitionDate < currentDate;
    return matchesSearch && matchesType;
});
5.3. Distantside komponent (Distantsid)
Võimaldab hallata kõiki ujumisdistantsi – lisada uusi, muuta olemasolevaid ja kustutada neid. Kõik toimingud toimuvad modaalakendes koos vastavate vormidega.

jsx
// Distantsi lisamise funktsioon
const handleSubmit = async (e) => {
    e.preventDefault();
    if (editing) {
        await updateDistants(editing.id, formData);
    } else {
        await addDistants(formData);
    }
    setShowForm(false);
    setEditing(null);
    setFormData({ nimi: "", meetrit: "", viis: "" });
    loadDistantsid();
};
5.4. Tulemuste komponent (Tulemused)
Võimaldab hallata kõiki võistlustulemusi – filtreerida võistluse järgi, lisada uusi, muuta ja kustutada olemasolevaid. Aeg kuvatakse inimesesõbralikus vormingus (minutid:sekundid).

jsx
// Aja vormindamine
const formatAeg = (aeg) => {
    if (!aeg) return "-";
    const minutid = Math.floor(aeg / 60);
    const sekundid = (aeg % 60).toFixed(2);
    return minutid > 0 ? `${minutid}:${sekundid.toString().padStart(5, '0')}` : `${sekundid}s`;
};
5.5. Edetabeli komponent (Edetabel)
Kuvab parimad tulemused, rühmitades need distantside kaupa. Kolm parimat sportlast iga distantsi kohta on tähistatud medalitega (🥇🥈🥉). Kasutaja saab filtreerida edetabelit distantsi järgi.

jsx
// Edetabeli rühmitamine distantside kaupa
const groupedEdetabel = filteredEdetabel.reduce((acc, item) => {
    if (!acc[item.distants]) acc[item.distants] = [];
    acc[item.distants].push(item);
    return acc;
}, {});
6. Kasutajaliidese disain
Rakenduse visuaalne disain on lihtne ja kaasaegne – helehall taust, tumesinine tekst ja valged kaardid pehmete varjudega. Navigatsiooniriba asub lehe ülaosas ja on alati nähtav, aktiivne leht on esile tõstetud tumeda taustaga. Kõik modaalaknad sulguvad nii ristinupust kui ka taustale klõpsates.

Rakendus on täielikult responsiivne – suurtel ekraanidel kuvatakse andmed mitmes veerus, väiksematel ekraanidel kohandub paigutus üheveeruliseks. Tabelid on horisontaalselt keritavad, mis on eriti oluline telefonis kasutamisel.

7. Paigaldamine ja käivitamine
7.1. Eeldused
Node.js (versioon 18 või uuem)

MySQL (versioon 8 või uuem)

7.2. Andmebaasi loomine
sql
CREATE DATABASE ujutabel CHARACTER SET utf8mb4 COLLATE utf8mb4_estonian_ci;
-- Seejärel loo neli tabelit vastavalt punktis 3 toodud SQL kirjeldustele
7.3. Andmebaasi ühenduse seadistamine
Failis backend/db.js määra õiged andmebaasi ühenduse andmed:

javascript
const pool = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "", // sinu parool
    database: "ujutabel"
});
7.4. Backendi käivitamine
bash
cd backend
npm install
node server.js
# Server töötab pordil 5000
7.5. Frontendi käivitamine
bash
cd frontend
npm install
npm run dev
# Rakendus avaneb aadressil http://localhost:5173
8. Tõrkeotsing
Probleem	Lahendus
Backend ei käivitu (ECONNREFUSED)	Kontrolli, kas port 5000 on vaba ja server on käivitatud
Andmebaasi ühenduse viga	Kontrolli db.js failis kasutajanime ja parooli
CORS viga	Veendu, et backend kasutab cors middleware't
Andmed ei kuvu	Kontrolli API_URL frontendis (http://localhost:5000/api)
9. Edasiarendamise võimalused
Rakendusel on palju potentsiaali edasiarendamiseks. Esimese sammuna võiks lisada kasutajate autentimise JWT tokenite abil, et eristada administraatoreid ja tavalisi kasutajaid. Teise võimalusena saaks lisada andmete eksportimise PDF või Excel formaati, mis võimaldaks koostada võistluste protokolle ja aruandeid. Kolmandaks saaks rakendust täiendada graafikute ja diagrammidega, mis näitavad sportlaste arengut ajas. Samuti võiks lisada mitmekeelsuse toe ja teavitussüsteemi, mis saadab sportlastele meeldetuletusi eelseisvate võistluste kohta. Lõpuks võiks rakenduse viia pilve (Heroku, Render, Vercel), et see oleks kättesaadav igal pool ja igal ajal.

10. Kokkuvõte
Ujujate Edetabel on terviklik ja kaasaegne veebirakendus, mis lahendab tõhusalt ujumisvõistluste andmete haldamise ja kuvamise probleemi. Tänu Reactile, Vitele, Node.jsile, Expressile ja MySQLile on rakendus kiire, usaldusväärne ja lihtsalt hooldatav. Kasutajaliides on selge ja intuitiivne, võimaldades nii andmete lisamist kui ka keerukate päringute tegemist. Rakendus on kasulik tööriist nii võistluste korraldajatele, treeneritele kui ka sportlastele, pakkudes neile kõiki vajalikke funktsioone ühes kohas.

11. Autor ja kontakt
Projekti autor on Viktoria. Rakendus on loodud õppeprojektina, et demonstreerida kaasaegsete veebitehnoloogiate kasutamist praktilises rakenduses. Kõik küsimused, ettepanekud ja tagasiside on teretulnud. Projekt on avatud edasiarendamiseks ja koostööks.
