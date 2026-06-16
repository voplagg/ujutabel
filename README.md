#Ujujate Edetabel – Eesti ujumisvõistluste haldussüsteem

---

## 1. Sissejuhatus

Ujujate Edetabel on täielik ja mitmekülgne veebirakendus, mis on loodud spetsiaalselt Eesti ujumisvõistluste, sportlaste, distantside ja tulemuste haldamiseks ning kuvamiseks. See süsteem võimaldab nii võistluste korraldajatel kui ka tavalistel spordihuvilistel ühes keskkonnas jälgida kõiki olulisi andmeid seoses ujumisvõistlustega.

Rakendus koosneb kahest põhiosast – esiosa on loodud Reacti ja Vite abil, tagumine osa aga Node.js ja Expressi baasil, andmed hoitakse MySQL andmebaasis. Kogu rakendus on üles ehitatud tänapäevasele klient-server arhitektuurile, mis tagab andmete kiire ja usaldusväärse vahetamise ning võimaldab rakendust hõlpsasti laiendada ja kohandada vastavalt kasvavatele vajadustele.

Projekti peamine eesmärk on pakkuda lihtsat, intuitiivset ja visuaalselt meeldivat keskkonda, kus saab hallata ujumisvõistluste andmeid, lisada tulemusi ja vaadata, kes on parimad ujujad erinevatel distantsidel. Rakendus on mõeldud kasutamiseks nii võistluste korraldajatele, treeneritele kui ka tavalistele spordihuvilistele, kes soovivad olla kursis Eesti ujumismaailma uudistega ja parimate sportlaste tulemustega.

Rakenduse peamised eelised on:
- Kõik andmed on koondatud ühte keskkonda, mis lihtsustab haldamist ja otsimist.
- Lihtne ja intuitiivne kasutajaliides võimaldab kiiret andmete sisestamist ja muutmist.
- Rakendus on täielikult eestikeelne ja kohandatud Eesti ujumisvõistluste vajadustele.
- Responsiivne disain tagab mugava kasutamise nii arvutis, tahvelarvutis kui ka nutitelefonis.

Sportlastele ja treeneritele annab rakendus võimaluse jälgida oma arengut ja võrrelda oma tulemusi teiste sportlastega, mis on oluline motivatsiooni säilitamiseks ja treeningute planeerimiseks. Võistluste korraldajad saavad hoida kõiki andmeid ühes kohas, vältida paberdokumentide hulka ja teha andmete otsimine ning analüüsimine kiireks ja lihtsaks.

---

## 2. Tehnoloogiad ja arenduskeskkond

Rakendus on ehitatud kaasaegsete veebitehnoloogiate baasil, mis tagavad kiiruse, usaldusväärsuse ja lihtsa hooldatavuse.

Esiosa tehnoloogiad:
- React versioon 19 koos Vite arenduskeskkonnaga.
- React võimaldab luua dünaamilisi ja reageerivaid komponente.
- Vite pakub äärmiselt kiiret arendusprotsessi ja lehtede laadimist.
- CSS-i abil on loodud puhas ja kaasaegne disain.
- Responsiivne kujundus kohandub automaatselt erinevate ekraanisuurustega.

Tagumine osa on realiseeritud Node.js keskkonnas Expressi raamistikuga, mis lihtsustab REST API loomist ja pakub võimsaid vahendeid päringute haldamiseks. Backend pakub REST API liidest, mille kaudu esiosa saab andmeid pärida ja muuta. Andmete salvestamiseks kasutatakse MySQL andmebaasi koos mysql2 teegiga, mis võimaldab turvalist ja tõhusat suhtlust andmebaasiga. MySQL on üks maailma populaarsemaid relatsioonilisi andmebaasihaldureid, mis tagab andmete terviklikkuse, kiire jõudluse ja laialdase toe. Lisaks on kasutatud CORS-i ristpäringute lubamiseks ja JSON-i andmevormingut, mis on kergekaaluline ja hõlpsasti töödeldav.

---

## 3. Andmebaasi struktuur ja andmemudel

Andmebaas kannab nime ujutabel ja see sisaldab nelja põhitabelit, mis hoiavad kogu rakenduse andmeid. Iga tabel on hoolikalt kavandatud, et tagada andmete loogiline paigutus ja tõhus päringute tegemine.

Esimene tabel on voistlused, kuhu salvestatakse kõik ujumisvõistlused koos nende unikaalse identifikaatori, nime, toimumise kuupäeva, basseini tüübi (25m või 50m) ja linnaga. Teine tabel on sportlased, mis sisaldab kõikide ujujate identifikaatoreid, eesnimesid, perekonnanimesid ja sünniaegu. Kuigi sünniaeg ei ole praegu aktiivselt kasutusel, võimaldab see tulevikus lisada vanuseklasside järgi grupeerimist ja muid analüüse. Kolmas tabel on distantsid, kuhu salvestatakse distantside nimed, pikkused meetrites ja ujumisviisid (vabalt, rinnuli, selili või liblikas), mis võimaldab tulemusi täpselt kategoriseerida ja võrrelda ainult samadel distantsidel saavutatud tulemusi.

Andmebaasi põhitabelite kirjeldus:
- voistlused – võistluse nimi, kuupäev, basseini tüüp ja asukoht.
- sportlased – sportlase ees- ja perekonnanimi ning sünniaeg.
- distantsid – distantsi nimi, pikkus meetrites ja ujumisviis.
- tulemused – viited võistlusele, sportlasele ja distantsile koos aja ja kohaga.

Neljas ja kõige olulisem tabel on tulemused, mis seob omavahel kõik eelnevad tabelid võõrvõtmete kaudu, tagades andmete terviklikkuse. Igas tulemuses on viide võistlusele, sportlasele ja distantsile, lisaks salvestatakse sportlase saavutatud aeg sekundites kümnendiku täpsusega ja koht, mille ta võistlusel sai. Kõik tabelid on normaliseeritud ja kasutavad primaar- ja võõrvõtmeid, mis tagab andmete järjepidevuse ja väldib dubleerimist, samuti võimaldab teha keerukaid liitpäringuid edetabelite ja statistika koostamiseks.

---

## 4. Backendi API üksikasjalik kirjeldus

Backend pakub REST API liidest, mis asub aadressil http://localhost:5000/api ja võimaldab esiosal teha kõiki vajalikke toiminguid andmetega. Kõik päringud tagastavad andmed JSON vormingus, mis on kergesti töödeldav nii JavaScriptis kui ka teistes programmeerimiskeeltes.

API otspunktid ja nende funktsionaalsus:
- GET /competitions – kõik võistlused, sorteeritud kuupäeva järgi (uuemad esimesed).
- GET /sportlased – kõik sportlased, vajalik tulemuste lisamise vormis.
- GET /distantsid – kõik distantsid, sorteeritud meetrite arvu järgi.
- POST /distantsid – uue distantsi lisamine (nimi, meetrit, viis).
- PUT /distantsid/id – olemasoleva distantsi muutmine.
- DELETE /distantsid/id – distantsi kustutamine.
- GET /tulemused – kõik tulemused koos sportlaste, distantside ja võistluste nimedega.
- POST /tulemused – uue tulemuse lisamine (voistlus_id, sportlane_id, distants_id, aeg, koht).
- PUT /tulemused/id – olemasoleva tulemuse muutmine.
- DELETE /tulemused/id – tulemuse kustutamine.
- GET /edetabel – iga sportlase parim aeg igal distantsil koos võistluse nime ja kuupäevaga.

Kõige huvitavam ja keerukam päring on edetabeli pärimine, mis koostab keeruka SQL päringu, et leida iga sportlase ja iga distantsi kohta parim aeg, kasutades MIN funktsiooni ja GROUP BY lauset. Seejärel seob see tulemuse võistluse nime ja kuupäevaga, et kasutaja saaks näha, millal ja kus see parim aeg saavutati. Selline päring on eriti väärtuslik edetabeli kuvamiseks, sest see annab kohe valmis andmed, mida esiosa saab otse kasutajale näidata ilma täiendava töötluseta. Kõik päringud on optimeeritud kiirusele ja kasutavad andmebaasi indekseid, et tagada kiire reageerimisaeg ka suurte andmehulkade korral.

---

## 5. Esiosa komponendid ja nende funktsionaalsus

Esiosa koosneb mitmest põhikomponendist, millest igaüks vastutab kindla funktsionaalsuse eest ja on loodud modulaarselt, et võimaldada lihtsat hooldust ja edasiarendamist.

App komponent on kõige ülemine komponent, mis haldab kogu rakenduse olekut ja navigatsiooni. App komponendis on defineeritud praegune leht, mida kasutaja vaatab, ja selle muutmiseks on loodud navigatsiooniriba viie nupuga – pealeht, võistlused, distantsid, tulemused ja edetabel. Iga nupu vajutamisel muutub praegune leht ja vastavalt sellele renderdatakse õige komponent. App komponent vastutab ka algandmete laadimise eest, pärides võistluste andmeid juba rakenduse käivitumisel.

Pealehe komponent kuvab tervitussõnumi, statistika kõikide võistluste ja eelseisvate võistluste arvu kohta ning viimased viis võistlust. See annab kasutajale kiire ülevaate hetkeolukorrast ilma teistele lehtedele liikumata. Statistika arvutatakse dünaamiliselt, võrreldes võistluste kuupäevi praeguse kuupäevaga, ja viimased võistlused kuvatakse lihtsate kaartidena.

Võistluste komponent võimaldab kasutajal võistlusi otsida ja filtreerida. Kasutaja saab sisestada otsingusõna, mille järgi filtreeritakse võistluste nimesid, ning valida, kas soovitakse näha kõiki võistlusi, ainult eelseisvaid või ainult toimunud võistlusi. Iga võistlus kuvatakse kaardina, millel klõpsates avaneb modaalaken üksikasjalike andmetega. Eelseisvad võistlused on tähistatud rohelise äärisega ja nende juurde on lisatud päevade arv võistluseni.

Distantside komponent võimaldab kasutajal hallata kõiki ujumisdistantsi – lisada uusi, muuta olemasolevaid ja kustutada neid. Kõik distantsid kuvatakse kaartidena koos nime, meetrite arvu ja ujumisviisiga, iga distantsi juures on muutmise ja kustutamise nupud. Uue distantsi lisamiseks või olemasoleva muutmiseks avaneb modaalaken koos vastava vormiga.

Tulemuste komponent on kõige funktsionaalsem osa, võimaldades hallata kõiki võistlustulemusi. Komponendi laadimisel päritakse kõik vajalikud andmed paralleelselt Promise.all meetodi abil, mis vähendab ooteaega. Kasutaja saab filtreerida tulemusi võistluse järgi, tulemused kuvatakse tabelina koos võistluse, sportlase, distantsi, aja ja kohaga. Aeg kuvatakse inimesesõbralikus vormingus minutite ja sekunditena.

Edetabeli komponent on mõeldud parimate tulemuste kuvamiseks ja see on ehk kõige visuaalsem osa rakendusest. Andmed päritakse backendist ja rühmitatakse distantside kaupa, iga distantsi kohta kuvatakse eraldi tabel, kus sportlased on järjestatud parima aja järgi. Kolm esimest kohta on tähistatud medalitega (🥇🥈🥉). Kasutaja saab filtreerida edetabelit distantsi järgi, valides rippmenüüst soovitud distantsi.

---

## 6. Kasutajaliidese disain ja kasutuskogemus

Rakenduse visuaalne disain on lihtne, kaasaegne ja täielikult eestikeelne, mis muudab selle kasutajatele arusaadavaks ja mugavaks. Kasutatud on puhast ja õhulist kujundust, kus taust on helehall, tekst on tumesinine ja kaardid on valged pehmete varjudega. See loob professionaalse ja korrastatud väljanägemise, mis ei koorma kasutaja silmi ja võimaldab keskenduda sisule. Kõik interaktiivsed elemendid, nagu nupud ja lingid, on selgelt eristatavad ja reageerivad hiire liigutustele, muutes värvi või suurendades veidi, mis annab kasutajale tagasisidet ja muudab rakenduse kasutamise meeldivaks.

Navigatsiooni põhimõtted:
- Viis põhinuppu asuvad lehe ülaosas ja on alati nähtavad.
- Aktiivne leht on esile tõstetud tumeda taustaga.
- Iga leht on optimeeritud oma ülesande jaoks.
- Kõik moodulakenad sulguvad nii ristinupust kui ka taustale klõpsates.

Rakendus on täielikult kohandatud erinevatele ekraanisuurustele tänu responsiivsele CSS-ile, kasutades grid ja flex layout'e. Suurtel ekraanidel kuvatakse andmed mitmes veerus, väiksematel ekraanidel kohandub paigutus üheveeruliseks, et kõik andmed oleksid hästi loetavad. Tabelid on horisontaalselt keritavad, mis on eriti oluline telefonis kasutamisel. Kõik teksti suurused ja nuppude mõõtmed on kohandatud nii, et need oleksid mugavalt kasutatavad nii hiirega kui ka puutetundlikul ekraanil.

---

## 7. Paigaldamine ja käivitamine samm-sammult

Rakenduse käivitamine nõuab mõningaid ettevalmistusi, kuid protsess on hästi dokumenteeritud ja piisavalt lihtne isegi algajale arendajale. Esmalt tuleb veenduda, et arvutisse on installitud Node.js (soovitavalt versioon 18 või uuem) ja MySQL andmebaasiserver (versioon 8 või uuem). Node.js saab alla laadida ametlikult kodulehelt ja MySQL samuti ametlikult veebilehelt.

Paigaldamise põhietapid:
- Loo andmebaas nimega ujutabel sobiva kodeeringuga.
- Loo neli tabelit vastavalt andmemudelile (voistlused, sportlased, distantsid, tulemused).
- Seadista andmebaasi ühenduse andmed backend/db.js failis.
- Käivita backend kaustas npm install ja seejärel node server.js.
- Käivita frontend kaustas npm install ja seejärel npm run dev.

Kui need sammud on tehtud, avaneb rakendus aadressil http://localhost:5173 ja backend töötab pordil 5000. Kui rakendust soovitakse kasutada tootmiskeskkonnas, saab frontendi jaoks käivitada käsu npm run build, mis loob optimeeritud versiooni, mida saab paigutada veebiserverisse.

---

## 8. Võimalikud vead ja tõrkeotsing

Rakenduse kasutamisel võivad tekkida mõningad vead, mille põhjused on tavaliselt lihtsalt tuvastatavad ja kõrvaldatavad.

Levinumad vead ja nende lahendused:
- ECONNREFUSED pordil 5000 – backend ei ole käivitatud või port on hõivatud.
- Access denied for user 'root' – andmebaasi kasutajanimi või parool db.js failis on vale.
- CORS viga – backend ei luba ristpäringuid (kontrolli cors middleware't).
- Andmed ei kuvu – kontrolli API_URL frontendis ja veendu, et backend töötab.

Kui andmebaasiga ühenduse loomisel tekib viga, tuleb kontrollida MySQL seadistusi ja parandada db.js failis olevad andmed, kasutades õiget kasutajanime ja parooli. Samuti tuleb veenduda, et andmebaas ujutabel on loodud ja selles on kõik vajalikud tabelid. Kui kõik need kontrollid on tehtud ja viga püsib, tasub vaadata brauseri arendaja tööriistade konsooli, kus kuvatakse täpsemad veateated, mis aitavad probleemi kiiremini tuvastada.

---

## 9. Edasiarendamise võimalused ja tulevikuplaanid

Kuigi rakendus on juba praegu täisfunktsionaalne ja kasutusvalmis, on sellel palju potentsiaali edasiarendamiseks ja täiustamiseks.

Peamised edasiarendamise suunad:
- Kasutajate autentimine JWT tokenite abil (administraatorid ja tavalised kasutajad).
- Andmete eksportimine PDF või Excel formaati (võistluste protokollid ja aruanded).
- Graafikud ja diagrammid sportlaste arengu näitamiseks (Chart.js või Recharts).
- Mitmekeelsuse lisamine (react-i18next).
- Teavitussüsteem sportlastele eelseisvate võistluste kohta.
- Rakenduse viimine pilve (Heroku, Render, Vercel, AWS).

Autentimine muudaks rakenduse turvalisemaks ja sobilikumaks reaalseks kasutuseks võistluste korraldamisel. Andmete eksportimine võimaldaks korraldajatel hõlpsasti koostada võistluste protokolle ja aruandeid, mida saab jagada sportlastega. Graafikud ja diagrammid näitaksid sportlaste arengut ajas ning võrdlusi erinevate võistluste vahel. Mitmekeelsus muudaks rakenduse sobilikuks rahvusvaheliseks kasutuseks ja teavitussüsteem hoiaks sportlasi kursis oluliste sündmustega. Pilvemajutus tagaks rakenduse kättesaadavuse igal pool ja igal ajal.

---

## 10. Kokkuvõte

Ujujate Edetabel on terviklik, hästi struktureeritud ja kaasaegne veebirakendus, mis lahendab tõhusalt ujumisvõistluste andmete haldamise ja kuvamise probleemi Eesti kontekstis. Tänu läbimõeldud tehnoloogiavalikutele – React, Vite, Node.js, Express ja MySQL – on rakendus kiire, usaldusväärne, lihtsalt hooldatav ja edasiarendatav. Kasutajaliides on selge, intuitiivne ja esteetiliselt meeldiv, võimaldades nii andmete lisamist kui ka keerukate päringute tegemist ilma eriteadmisteta. Kogu süsteem on üles ehitatud modulaarselt, mis võimaldab tulevikus hõlpsasti lisada uusi funktsioone ja kohandada rakendust vastavalt muutuvatele vajadustele.

Rakendus on suurepärane näide sellest, kuidas kaasaegseid veebitehnoloogiaid saab kasutada spordivaldkonna igapäevatöö lihtsustamiseks ja andmete paremaks hallatavaks muutmiseks. See on kasulik tööriist nii võistluste korraldajatele, treeneritele kui ka sportlastele, pakkudes neile kõiki vajalikke funktsioone ühes kohas. Arendajatele pakub see projekt suurepärast võimalust õppida ja rakendada kaasaegseid veebiarenduse praktikaid, sealhulgas REST API disaini, andmebaasi modelleerimist, Reacti komponentide arendust ja responsiivset disaini. Projekti edasiarendamise võimalused on peaaegu piiramatud, ulatudes kasutajahaldusest ja andmeanalüüsist kuni pilvemajutuse ja mobiilirakenduseni välja.

---

## 11. Autor ja kontakt

Projekti autor on Viktoria. Rakendus on loodud õppeprojektina, et demonstreerida kaasaegsete veebitehnoloogiate kasutamist praktilises rakenduses. Kõik küsimused, ettepanekud ja tagasiside on teretulnud. Projekt on avatud edasiarendamiseks ja koostööks – kui sul on ideid, kuidas rakendust veelgi paremaks muuta, või kui soovid ise panustada, siis võta julgelt ühendust. Loodetavasti on see rakendus kasulik kõigile Eesti ujumishuvilistele ja aitab kaasa ujumisspordi arengule Eestis.
