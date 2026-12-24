# Piccole Finanze

Un'app gratuita per tenere d'occhio entrate, uscite, abbonamenti e obiettivi di risparmio. Funziona su telefono e computer, anche senza connessione. Non serve un account e i dati restano solo sul tuo dispositivo.

![Tre schermate dell'app con dati di esempio: Panoramica, Movimenti e Bilancio](docs/schermate.png)

## Come si usa

**[Apri Piccole Finanze](https://leleroccia.github.io/piccole-finanze/)**

### Su iPhone e iPad

1. Apri il link qui sopra in **Safari**.
2. Tocca **Condividi** (su iOS 26 è nel menu «…» accanto all'indirizzo), poi **Aggiungi alla schermata Home**.
3. Da qui in poi aprila sempre dall'icona **Finanze**: i dati inseriti in Safari non passano all'app installata.

### Su Android

1. Apri il link qui sopra in **Chrome**.
2. Tocca il menu **⋮**, poi **Aggiungi a schermata Home**.

### Sul computer

Puoi usarla dal link qui sopra, oppure scaricarla e aprirla senza passare da nessun sito:

1. [Scarica lo ZIP](https://github.com/leleroccia/piccole-finanze/archive/refs/heads/main.zip) ed estrailo in una cartella dove resterà.
2. Fai doppio clic su `index.html`: si apre nel browser. Non c'è altro da installare.

Al primo avvio vedi dei dati di esempio. Per cominciare con i tuoi tocca **Inizia da zero**.

## I tuoi dati

- Restano nel browser o nell'app del dispositivo che usi. L'app non li invia a nessuno: su GitHub c'è solo il suo codice.
- Telefono e computer hanno archivi separati e non si sincronizzano. Per passare i dati da uno all'altro usa il backup.
- **Fai un backup ogni tanto**: Impostazioni → Backup → **Esporta backup**. Se elimini l'app, cancelli i dati del browser o cambi dispositivo, è l'unico modo per riaverli.
- Se usi la versione scaricata, esporta un backup anche prima di spostare la cartella, cambiare browser o passare a una versione nuova.

## Cosa sa fare

- **Panoramica**: saldo totale e portafogli, ritmo di spesa rispetto al mese scorso, categorie, prossime scadenze e obiettivi di risparmio.
- **Movimenti**: i soldi davvero usciti ed entrati, giorno per giorno, con ricerca e filtri.
- **Bilancio**: quanto hai consumato tu, nel giorno in cui l'hai usato. Tiene conto delle spese divise con altri, di quelle offerte e degli abbonamenti da spalmare sui mesi.
- **Ricorrenti**: affitto, abbonamenti ed entrate fisse si aggiungono da soli alla data prevista.
- Esportazione in CSV per Excel o Numbers, tema chiaro e scuro, importi nascosti con un tocco.

Le modifiche di ogni versione sono in [CHANGELOG.md](CHANGELOG.md).

## Commenti e suggerimenti

Hai un'idea o hai trovato un errore? **[Scrivilo qui](https://github.com/leleroccia/piccole-finanze/issues/new/choose)**. Serve un account GitHub, che è gratuito.

I commenti sono pubblici: non allegare backup e non scrivere cifre vere. Per una schermata usa i dati di esempio. L'occhio in alto nasconde gli importi, ma non i nomi e le note.

## Per chi vuole modificarla

È una pagina statica, senza librerie e senza niente da compilare.

| File | Cosa fa |
|---|---|
| `index.html` | L'app: interfaccia, calcoli, salvataggio e backup |
| `sw.js` | Funzionamento offline e aggiornamenti |
| `manifest.webmanifest` | Nome, icone e colori per l'installazione |
| `icons/` | Icone dell'app; `favicon.svg` è il disegno originale |

Colori, categorie ed emoji predefinite stanno in cima a `index.html`: lo stile nel blocco `<style>`, il resto in `CONFIG`.

**Pubblicare una modifica**

1. Cambia `VERSION` in `sw.js` e `APP_VERSION` in `index.html`, usando lo stesso numero.
2. Carica i file sul ramo `main`: GitHub Pages aggiorna il sito da solo in qualche minuto.
3. Chi ha già l'app vede «È pronta una nuova versione» e tocca **Aggiorna**. I dati restano.

Per pubblicare una tua copia: fai un fork, poi Settings → Pages → Deploy from a branch → `main` e `/ (root)`.

<details>
<summary>Come sono salvati i dati</summary>

I dati sono in `localStorage` con la chiave `piccole-finanze-v1`, struttura versione 3: `tx`, `wallets`, `recurring`, `cats`, `goals`, più `emoji` facoltativo con le emoji scelte per le categorie.

Ogni movimento ha:

- `note`: il titolo nella lista; se è vuota si usa `cat`
- `paid`: se i soldi sono davvero usciti o entrati
- `share`: la parte tua, quella che conta nel bilancio
- `useFrom` e `useTo`: il giorno o il periodo d'uso

I saldi dei portafogli e la lista di Movimenti usano solo i movimenti con `paid`. Quelli senza compaiono in Movimenti solo nella riga in fondo al mese e nella ricerca. Il bilancio usa `share`, ripartito sui giorni tra `useFrom` e `useTo`.

Tema e «nascondi importi» sono preferenze del dispositivo (chiavi `piccole-finanze-v1-tema` e `piccole-finanze-v1-nascondi-importi`) e non finiscono nel backup.

Se cambi la struttura dei dati, alza `CONFIG.dataVersion` e aggiungi una funzione in `MIGRATIONS`: così i backup delle versioni precedenti restano leggibili.

</details>

## Licenza

[MIT](LICENSE): puoi usarla, modificarla e condividerla liberamente.
