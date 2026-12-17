# Portfolio s Firebase autentifikacijom

3. seminarski rad iz predmeta Softversko inženjerstvo, 4. razred gimnazije (IT smjer).

## Opis projekta

Ovo je web aplikacija u kojoj korisnik pravi svoj portfolio projekata. Aplikacija je napravljena u HTML-u, CSS-u i JavaScriptu (bez frameworka), a koristi Firebase za prijavu korisnika, bazu podataka i hosting.

Na početnoj stranici se korisnik prijavljuje Google računom. Nakon prijave vidi svoje ime, email i sliku, te može dodavati i brisati vlastite projekte. Svaki korisnik vidi samo svoje projekte.

Live verzija: https://tarik1508.github.io/portfolio-firebase/

## Šta aplikacija radi

- prijava putem Google računa (Firebase Authentication)
- prikaz imena, emaila i slike prijavljenog korisnika
- odjava
- dodavanje projekata (naziv, opis, tehnologije, link)
- pregled i brisanje vlastitih projekata
- sadržaj portfolija vidljiv je samo prijavljenim korisnicima
- prilagođen je i za mobilne uređaje

## Korištene tehnologije

- HTML5, CSS3, JavaScript (ES moduli)
- Firebase Authentication
- Cloud Firestore
- Firebase Hosting

## Struktura projekta

```
index.html             glavna stranica
css/style.css          stilovi
js/app.js              logika aplikacije
js/firebase-config.js  Firebase konfiguracija
firestore.rules        pravila za pristup bazi
firebase.json          postavke za hosting
```

## Kako pokrenuti projekat

1. Preuzmi ili kloniraj repozitorij.
2. U folderu projekta pokreni lokalni server (stranica ne radi ako se `index.html` otvori dvoklikom, jer koristi ES module):
   ```
   python -m http.server 5500
   ```
3. Otvori `http://localhost:5500` u pregledniku.

Za prijavu je potrebno da je `localhost` dodan u Authorized domains u Firebase konzoli.

## Postavljanje vlastitog Firebase projekta

Ako se projekat pokreće s drugim Firebase računom:

1. Napravi projekat u [Firebase konzoli](https://console.firebase.google.com).
2. U dijelu Authentication uključi Google kao način prijave.
3. Napravi Firestore bazu i u kartici Rules zalijepi sadržaj iz fajla `firestore.rules`.
4. Dodaj web aplikaciju u projekat i svoje podatke upiši u `js/firebase-config.js`.

## Objava na Firebase Hostingu

```
npm install -g firebase-tools
firebase login
firebase use --add
firebase deploy
```

## Napomena o sigurnosti

`apiKey` u Firebase konfiguraciji nije tajni podatak kod web aplikacija. Podaci su zaštićeni pravilima u `firestore.rules`, koja dozvoljavaju da korisnik čita i mijenja samo svoje projekte.

## Autor

Ime Prezime, 4. razred, IT smjer
