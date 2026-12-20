# RideShare · Java 13

## Pika e nisjes

- **Faqja dhe skenari fiktiv:** Faqja kryesore e RideShare, me listën e udhëtimeve drejt AAB.
- **Pajisja ose emulimi, gjerësia, shfletuesi dhe versioni:** Chrome në kompjuter, me profilin Mobile të Lighthouse. [Plotëso gjerësinë dhe versionin e Chrome nëse kërkohen.]
- **Mënyra e nisjes, profili i rrjetit dhe gjendja e cache-it:** Aplikacioni u testua në mënyrën Production, duke përdorur `npm.cmd run build` dhe `npm.cmd run start`, me Lighthouse Navigation · Mobile · Performance.
- **Problemi që pashë dhe çfarë parashikova:** Ngarkimi i listës së udhëtimeve priste përfundimin e dy kërkesave të databazës njëra pas tjetrës. Parashikova se ekzekutimi paralel do të mund të zvogëlonte kohën e pritjes.

## Matjet

Metrika kryesore e zgjedhur ishte LCP (Largest Contentful Paint), sepse CLS ishte 0 në të tri matjet fillestare.

| Versioni | Metrika | Matja 1 | Matja 2 | Matja 3 | Mediana |
|---|---|---:|---:|---:|---:|
| Para | LCP (s) | 2.5 | 2.6 | 2.5 | **2.5 s** |
| Pas | LCP (s) | 2.5 | 2.4 | 2.7 | **2.5 s** |

Matjet e tjera të regjistruara:

| Metrika | Para 1 | Para 2 | Para 3 | Pas 1 | Pas 2 | Pas 3 |
|---|---:|---:|---:|---:|---:|---:|
| FCP (s) | 0.8 | 0.8 | 0.8 | 0.8 | 0.8 | 0.8 |
| TBT (ms) | 290 | 420 | 280 | 270 | 300 | 350 |
| CLS | 0 | 0 | 0 | 0 | 0 | 0 |
| Speed Index (s) | 3.3 | 1.2 | 5.1 | 1.1 | 1.7 | 1.7 |

## Ndryshimi

- **Çfarë ndryshova dhe në cilin skedar:** Në skedarin `app/page.tsx`, zëvendësova dy thirrjet sekuenciale të funksioneve `lexoUdhetimet()` dhe `lexoPreferimet()` me `Promise.all()`, në mënyrë që të ekzekutohen paralelisht.

- **Çfarë tregojnë matjet dhe çfarë mund të ketë ndikuar në to:** Mediana e LCP-së ishte 2.5 sekonda para dhe pas ndryshimit. Kjo do të thotë se nuk u mat përmirësim i LCP-së. FCP mbeti 0.8 sekonda dhe CLS mbeti 0 në të gjitha matjet. Ndryshimet në TBT dhe Speed Index tregojnë se rezultatet kanë pasur luhatje ndërmjet ekzekutimeve.

- **Lidhja e provës ose e pamjes pa të dhëna personale:** [Shto pamjet e Lighthouse para dhe pas ndryshimit, pa të dhëna personale.]

## Rasti 1 · Lista mbërrin më shpejt

- Provova faqen kryesore me listën e udhëtimeve dhe preferimet.
- Ndryshova mënyrën e leximit të të dhënave duke përdorur `Promise.all()`.
- Pas ndryshimit, lista vazhdoi të shfaqej normalisht. Mediana e LCP-së nuk ndryshoi dhe mbeti 2.5 sekonda.

## Rasti 2 · Pamja mbetet e qëndrueshme

- Testova faqen me profilin Mobile të Lighthouse.
- CLS ishte 0 në të gjashtë matjet.
- Nuk u regjistrua zhvendosje e elementeve gjatë ngarkimit.
- Butonat dhe elementet e faqes mbetën të përdorshme.

## Rasti 3 · Optimizimi ruan saktësinë

- **Kërkesa fiktive dhe numri i vendeve para/pas pranimit:** Dërgova një kërkesë testuese për udhëtimin Prishtinë–AAB, me ID rezervimi 13. Para pranimit kishte 2 vende të lira. Pas pranimit, statusi ndryshoi në `E pranuar` dhe vendet e lira u zvogëluan në 1.
- **Çfarë ndodhi kur riprovova veprimin dhe kur hapa një llogari tjetër:** Pranimi u krye me llogarinë e shoferit. Nuk u krye një provë e dytë e pranimit të të njëjtit rezervim dhe nuk u testua një llogari tjetër gjatë këtij rasti.
- **Çfarë dështoi ose mbeti pa provuar:** Nuk u realizua test i dytë i pranimit të të njëjtit rezervim. Gjithashtu, nuk u mat përmirësim i LCP-së pas optimizimit.

## Dorëzimi

- **Lidhja e Issue-t, pasi ta hapësh:** [Plotëso pas krijimit të Issue-t.]
- **Çfarë korrigjova, nëse kërkoi korrigjim kontrolli:** [Plotëso vetëm nëse kërkohet korrigjim nga kontrolli automatik.]