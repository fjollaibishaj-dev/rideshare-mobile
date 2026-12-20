# Java 12 – Një vend, një pranim i sigurt

## 1. Qëllimi i detyrës

Qëllimi i kësaj detyre është të sigurohet që pranimi i rezervimeve në aplikacionin RideShare të funksionojë në mënyrë të sigurt dhe pa gabime, edhe kur disa kërkesa dërgohen njëkohësisht.

Sistemi duhet të kontrollojë identitetin e shoferit, vlefshmërinë e rezervimit, numrin e vendeve të lira dhe të parandalojë pranimin e dyfishtë të të njëjtit rezervim.

## 2. Ndryshimet e realizuara

Në funksionin `pranoKerkesen()` në skedarin `lib/rezervimet.ts` janë realizuar këto kontrolle:

- Kontrollohet nëse përdoruesi është i kyçur në llogarinë e tij.
- Kontrollohet nëse ID-ja e rezervimit është numër pozitiv dhe i vlefshëm.
- Kontrollohet nëse shoferi është pronari i udhëtimit.
- Pranimi lejohet vetëm kur rezervimi ka statusin `Ne pritje`.
- Numri i vendeve zvogëlohet vetëm nëse ka së paku një vend të lirë.
- Përditësimi i udhëtimit dhe rezervimit realizohet në një komandë SQL.
- Parandalohet pranimi i përsëritur i të njëjtit rezervim.

## 3. Testimet e realizuara

### Testi 1 – Pranimi normal i rezervimit

U testua pranimi i një rezervimi nga shoferi pronar.

Rezultati:
- Rezervimi u pranua me sukses.
- Statusi ndryshoi në `E pranuar`.
- Numri i vendeve të lira u zvogëlua nga 1 në 0.

**Përfundimi:** Testi kaloi me sukses.

### Testi 2 – Pranimi i përsëritur i të njëjtit rezervim

U provua përsëri pranimi i një rezervimi që ishte trajtuar më parë.

Rezultati:
- Serveri ktheu HTTP 409 (Conflict).
- Kërkesa e përsëritur u refuzua.
- Numri i vendeve nuk u zvogëlua përsëri.

**Përfundimi:** Testi kaloi me sukses.

### Testi 3 – Dy kërkesa njëkohësisht për një vend të fundit

Për këtë test u krijua një udhëtim i veçantë testues me ID `TEST-JAVA12`, me vetëm një vend të lirë dhe dy rezervime në pritje.

Rezultatet e kërkesave:
- Rezervimi me ID 11: HTTP 409 (Conflict).
- Rezervimi me ID 12: HTTP 200 (OK).

Kontrolli në databazën Neon tregoi:
- Numri i vendeve të lira: 0.
- Rezervimi 11: `Ne pritje`.
- Rezervimi 12: `E pranuar`.

**Përfundimi:** Vetëm një kërkesë u pranua dhe vendi i fundit nuk u përdor dy herë. Testi kaloi me sukses.

### Testi 4 – Përdoruesi pa sesion

U provua dërgimi i një kërkese për pranim rezervimi nga një dritare Incognito, pa u kyçur në llogarinë GitHub.

Rezultati:
- Serveri ktheu HTTP 401 (Unauthorized).
- Përdoruesi pa sesion nuk mundi të pranonte rezervimin.

**Përfundimi:** Testi kaloi me sukses.

## 4. Rezultatet përfundimtare

Të katër testet e realizuara përfunduan me rezultatet e pritshme.

Sistemi:
- Kontrollon sesionin e përdoruesit.
- Kontrollon autorizimin e shoferit.
- Parandalon pranimin e përsëritur.
- Mbron numrin e vendeve të lira nga zvogëlimi i dyfishtë.
- Trajton kërkesat konkurruese për vendin e fundit.

## 5. Përfundim

Gjatë kësaj detyre u përmirësua siguria dhe besueshmëria e funksionit të pranimit të rezervimeve në RideShare.

Testimet treguan se sistemi sillet siç pritet në rastet e pranimit normal, pranimit të përsëritur, kërkesave njëkohësisht dhe përdorimit pa sesion.

**Java 12 u përfundua me sukses.**