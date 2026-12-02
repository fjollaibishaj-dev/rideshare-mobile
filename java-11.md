# RideShare — Java 11: Njoftimet dhe angazhimi

## Çfarë shtova ndaj javës 10

Në Java 11 shtova sistemin e njoftimeve për udhëtarin kur shoferi pranon një kërkesë rezervimi.

Nga Java 10 ripërdora sistemin ekzistues të rezervimeve, statuset e kërkesave dhe funksionin e pranimit nga shoferi. Risia ishte ruajtja e njoftimit në databazë, leximi i njoftimeve dhe shënimi i tyre si të lexuara.

## Përgatitja

Përdora projektin RideShare dhe databazën Neon.

Për provat përdora të dhëna fiktive:
- ID e udhëtimit: 1.
- ID e kërkesës: 6.
- Sesioni i parë: shoferi që kishte në pronësi udhëtimin.
- Sesioni i dytë: udhëtari që kishte krijuar kërkesën.

Dy sesionet u përdorën veçmas për të kontrolluar veprimin e shoferit dhe marrjen e njoftimit nga udhëtari.

ID-të e mësipërme janë shembuj nga të dhënat e testimit në databazë; nuk përfshihen fjalëkalime ose identifikues privatë.

### Prova 1: Rasti 1 · Përgjigjja bëhet njoftim

- **Hapat dhe përgjigjja e shoferit:** Shoferi hapi panelin e vet, kontrolloi kërkesën e udhëtarit dhe e pranoi atë. Statusi i kërkesës ndryshoi në “E pranuar”.
- **Çfarë prisja te udhëtari:** Prisja që udhëtari të merrte një njoftim për pranimin e kërkesës.
- **ID-ja e njoftimit, numri i palexuar dhe çfarë pashë realisht:** Njoftimet ruhen në tabelën `njoftimet`. ID-ja konkrete dhe numri i palexuar gjatë provës nuk u regjistruan në raportin e testimit.
- **Cila kërkesë u hap dhe çfarë mbeti pas Refresh:** Kontrollova kërkesën e lidhur me udhëtimin dhe statusin e saj. Pas rifreskimit, të dhënat e ruajtura në databazë mbeten burimi i informacionit.

### Prova 2: Rasti 2 · Hapja dhe shënimi si i lexuar

- **ID-ja e njoftimit dhe cila kërkesë u hap realisht:** Njoftimi lidhet me kërkesën përkatëse përmes kolonës `rezervimi_id`. ID-ja e saktë e njoftimit të hapur nuk u regjistrua.
- **Numri i palexuar para/pas konfirmimit nga serveri:** Numri i saktë para dhe pas konfirmimit nuk u regjistrua.
- **Çfarë mbeti në histori pas kthimit te lista dhe Refresh:** Njoftimet ruhen në databazë dhe kanë kolonën `read_at`, e cila shërben për të dalluar njoftimet e lexuara nga ato të palexuara.
- **Nëse provova dështimin e shënimit:** Nuk e provova këtë skenar shtesë.

### Prova 3: Rasti 3 · Rilidhja pa njoftime të dyfishta

- **ID-ja e kërkesës tjetër, dritarja offline dhe hapat:** Nuk e regjistrova një provë të plotë me një kërkesë tjetër dhe një periudhë offline.
- **Çfarë prisja pas rilidhjes dhe pas dy leximeve të tjera:** Prisja që i njëjti njoftim të mos krijohej përsëri gjatë leximeve të mëvonshme.
- **Numri i rekordeve, ID-ja e njoftimit dhe alarmet që pashë realisht:** Nuk u regjistruan numri i rekordeve, ID-ja e njoftimit dhe alarmet gjatë kësaj prove.

## Prova me një hyrje tjetër

Për këtë pjesë nuk kam të dhëna të dokumentuara për një provë të plotë me një hyrje tjetër. Nuk po paraqes rezultate të pakonfirmuara si rezultate reale.

## Ku gjendet kodi dhe çfarë mbetet

Skedarët kryesorë të funksionalitetit janë:

- `lib/njoftimet.ts` – përmban funksionin `lexoNjoftimet()` për leximin e njoftimeve dhe `shenoNjoftiminSiLexuar(id)` për shënimin e tyre si të lexuara.
- `lib/rezervimet.ts` – përmban logjikën e rezervimeve dhe pranimin e kërkesave.
- `app/api/njoftimet/route.ts` – API për leximin e njoftimeve dhe numrin e palexuar.

Në databazën Neon shtova tabelën `njoftimet`, me këto kolona:

- `id` – identifikuesi i njoftimit.
- `rezervimi_id` – lidhja me kërkesën e rezervimit.
- `github_id` – identifikuesi i marrësit.
- `lloji` – lloji i njoftimit.
- `created_at` – koha e krijimit.
- `read_at` – koha kur njoftimi shënohet si i lexuar.

U shtua edhe kufizimi UNIQUE mbi `rezervimi_id`, për të parandaluar krijimin e më shumë se një njoftimi për të njëjtën kërkesë.

Një kufizim i sistemit është se leximi i njoftimeve varet nga rifreskimi ose kontrollimi periodik i aplikacionit. Nuk është implementuar Web Push.

## Zgjerime opsionale

Nuk implementova Web Push dhe refuzimin e kërkesës si pjesë të kësaj detyre. U fokusova te funksionaliteti bazë i njoftimeve pas pranimit të kërkesës.

## Ndihma nga AI (Artificial Intelligence — inteligjencë artificiale)

Përdora ChatGPT si ndihmë gjatë zhvillimit të projektit. Mora ndihmë për shpjegimin e kodit, krijimin dhe rregullimin e funksioneve, lidhjen me databazën Neon dhe diagnostikimin e gabimeve.

Kodet i vendosa në projekt dhe funksionalitetin e Java 11 e testova vetë.

## Pas dorëzimit të parë — përditëso më vonë

Ky seksion mbetet për t'u plotësuar pas dorëzimit të parë.

- Linku i Issue-t: Do të shtohet pas dorëzimit.
- Commit-i i kontrolluar: Do të shtohet pas kontrollit në GitHub.
- Korrigjimet e nevojshme: Do të plotësohen sipas feedback-ut.

GREEN teknik nuk provon vetvetiu funksionimin. Java 11 është për feedback dhe progres, pa pikë shtesë laboratori.