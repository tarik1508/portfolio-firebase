# Portfolio s Firebase autentifikacijom

3. seminarski rad – Softversko inženjerstvo (4. razred, IT smjer)

Web aplikacija (HTML + CSS + vanilla JavaScript) koja koristi **Firebase Authentication**
(Google Sign-In, opcionalno Facebook) i **Cloud Firestore**. Portfolio projekata vidljiv je
i dostupan za uređivanje **samo prijavljenim korisnicima**.

**Live verzija:** `` *(zamijeni nakon deploya)*

## Funkcionalnosti

- Početna stranica s gumbom „Prijavi se putem Googlea“
- Google prijava (`signInWithPopup`) + opcionalna Facebook prijava
- Prikaz imena, emaila i avatara prijavljenog korisnika
- Odjava (Sign out)
- Zaštićeni sadržaj: dodavanje, pregled i brisanje vlastitih projekata (Firestore, real-time)
- Svaki korisnik vidi samo svoje projekte (Firestore Security Rules)
- Responzivan dizajn (mobilni uređaji)

## Struktura projekta

```
├── index.html            # struktura stranice
├── css/style.css         # stilovi + responzivnost
├── js/
│   ├── app.js            # logika: auth + Firestore
│   └── firebase-config.js# Firebase konfiguracija (tvoji podaci)
├── firestore.rules       # sigurnosna pravila baze
├── firebase.json         # Firebase Hosting konfiguracija
└── README.md
```

## Postavljanje Firebase projekta

1. Otvori [Firebase konzolu](https://console.firebase.google.com) i kreiraj projekat.
2. **Authentication → Sign-in method** → omogući **Google** (i po želji Facebook – unesi App ID i Secret).
3. **Authentication → Settings → Authorized domains** → provjeri da su `localhost` i tvoja
   domena (`*.web.app` / `username.github.io`) dodani.
4. **Firestore Database → Create database** (production mode), zatim zalijepi pravila iz `firestore.rules`.
5. **Project settings → Your apps → Web (`</>`)** → kopiraj `firebaseConfig` u `js/firebase-config.js`.

## Kako pokrenuti lokalno

Moduli (`type="module"`) ne rade otvaranjem fajla direktno, potreban je lokalni server:

```bash

python -m http.server 5500


npx serve .
```

Zatim otvori `http://localhost:5500`.

## Deploy na Firebase Hosting

```bash
npm install -g firebase-tools
firebase login
firebase use --add         
firebase deploy             
```

## Sigurnost

- `apiKey` u `firebaseConfig` nije tajna za web aplikacije; zaštitu podataka osiguravaju
  Firebase Security Rules.
- Korisnički tekst se u DOM upisuje preko `textContent` (zaštita od XSS-a).
- Linkovi se prihvataju samo ako počinju s `http://` ili `https://`.

## Tehnologije

HTML5, CSS3, JavaScript (ES moduli), Firebase Auth, Cloud Firestore, Firebase Hosting.

## Autor

Tarik Imamovic - Cetvrti dva(IV2)