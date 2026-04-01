# Portfolio Michele Arleo

## Struttura

```
/
├── index.html              ← Homepage (one-page completa)
├── about.html              ← Pagina About dedicata
├── contact.html            ← Pagina Contatti dedicata
├── admin.html              ← Pannello gestione progetti
├── vercel.json             ← Config per Vercel
├── css/
│   ├── style.css           ← Stili principali
│   ├── project.css         ← Stili case study
│   └── pages.css           ← Stili about/contact
├── js/
│   └── main.js             ← JavaScript principale
├── data/
│   └── projects.json       ← Dati progetti (il "database")
├── img/
│   ├── hero/               ← Immagini hero homepage
│   ├── about/              ← Foto about
│   └── projects/
│       ├── citypop/        ← cover.jpg, hero.jpg, 01.jpg, 02.jpg...
│       ├── artisa/
│       ├── suglio/
│       ├── interiorbe/
│       ├── foody/
│       ├── life/
│       └── ntt/
├── projects/
│   └── template.html       ← Template case study (unico file)
└── api/
    └── save.js             ← Serverless function (Vercel)
```

## Come funziona

### Progetti
I dati dei progetti sono in `data/projects.json`.
Le pagine dei case study usano un unico `template.html` che legge il JSON
e si popola in base allo slug nell'URL.

### Aggiungere un progetto
1. Apri `admin.html` nel browser
2. Click "Add project"
3. Compila i campi
4. Salva → scarica il JSON aggiornato
5. Sostituisci `data/projects.json` con quello scaricato
6. Aggiungi le immagini in `img/projects/nome-progetto/`

### Immagini progetto
Per ogni progetto servono:
- `cover.jpg` — copertina (usata nella gallery homepage)
- `hero.jpg` — immagine grande nella pagina del case study
- `01.jpg`, `02.jpg`, `03.jpg` — galleria del case study

### Deploy su Vercel
1. Carica tutto su GitHub
2. Vai su vercel.com → Import project → seleziona il repo
3. Vercel pubblica automaticamente
4. Collega il tuo dominio nelle impostazioni
