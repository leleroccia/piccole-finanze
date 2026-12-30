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

Al primo avvio vedi dei dati di esempio. Per cominciare con i tuoi tocca **Importa dalla banca** oppure **Inizia da zero**.

## Movimenti della banca

Per non riscrivere tutto a mano puoi dare all'app il file dei movimenti della tua banca:

1. Nel sito o nell'app della banca apri la lista dei movimenti e scaricala in Excel o in CSV.
2. In Piccole Finanze vai in Impostazioni → Banca → **Importa il file della banca** e scegli il file.
3. Controlla l'anteprima e conferma.

Il tipo di file e le colonne li riconosce l'app. Se con la tua banca non ci riesce, scegli tu le colonne e la volta dopo se le ricorda. Se hai più carte o più conti, ognuno va nel suo portafoglio e quello che manca lo crea l'app. I movimenti che hai già non vengono aggiunti due volte, quindi puoi scaricare anche un periodo che si sovrappone al precedente.

L'app non si collega al conto: legge il file sul tuo dispositivo. Finita l'importazione puoi cancellarlo.

Su iPhone puoi anche raccogliere i pagamenti man mano che li fai, con un'automazione di Comandi Rapidi che li segna in un file di testo. Ogni tanto scegli quel file nell'app: iOS non permette a un'automazione di scrivere direttamente in un'app web. Non funziona con tutte le banche, quindi conviene importare ogni tanto anche il file: l'app aggiunge solo quello che manca. Se il nome del negozio non basta a capire la categoria, guarda il simbolo che alcune banche mettono nella notifica, come 🍽️ o 🛒. [Qui c'è un comando già pronto](docs/automazione-iphone.md), con le istruzioni per farlo da zero e qualche idea per migliorarlo.

## I tuoi dati

- Restano nel browser o nell'app del dispositivo che usi. L'app non li invia a nessuno: su GitHub c'è solo il suo codice.
- Telefono e computer hanno archivi separati e non si sincronizzano. Per passare i dati da uno all'altro usa il backup.
- **Fai un backup ogni tanto**: Impostazioni → Backup → **Esporta backup**. Se elimini l'app, cancelli i dati del browser o cambi dispositivo, è l'unico modo per riaverli.
- Se usi la versione scaricata, esporta un backup anche prima di spostare la cartella, cambiare browser o passare a una versione nuova.

## Cosa sa fare

- **Panoramica**: saldo disponibile e portafogli, ritmo di spesa rispetto al mese scorso, categorie e prossime scadenze.
- **Obiettivi**: metti da parte dei soldi per qualcosa. Escono dal saldo disponibile ma restano tuoi: vedi sempre quanti sono e li riprendi quando vuoi.
- **Movimenti**: i soldi davvero usciti ed entrati, giorno per giorno, con ricerca e filtri. Se hai più portafogli, in Impostazioni scegli quello da cui parte ogni nuova spesa.
- **Bilancio**: quanto hai consumato tu, nel giorno in cui l'hai usato. Tiene conto delle spese divise con altri, di quelle offerte e degli abbonamenti da spalmare sui mesi. Le voci con una data futura restano chiuse in fondo all'elenco fino a quel giorno.
- **Ricorrenti**: affitto, abbonamenti ed entrate fisse si aggiungono da soli alla data prevista.
- **Importazione** dei movimenti dal file Excel o CSV della banca, con le categorie già proposte.
- Esportazione in CSV per Excel o Numbers, tema chiaro e scuro, importi nascosti con un tocco.
- In italiano o in inglese: la lingua si cambia in Impostazioni.

Le modifiche di ogni versione sono in [CHANGELOG.md](CHANGELOG.md).

## Commenti e suggerimenti

Hai un'idea o hai trovato un errore? **[Scrivilo qui](https://github.com/leleroccia/piccole-finanze/issues/new/choose)**. Serve un account GitHub, che è gratuito.

I commenti sono pubblici: non allegare backup o file della banca e non scrivere cifre vere. Se l'app non legge il file della tua banca, bastano il nome della banca e i titoli delle colonne. Per una schermata usa i dati di esempio. L'occhio in alto nasconde gli importi, ma non i nomi e le note.

## Per chi vuole modificarla

È una pagina statica, senza librerie e senza niente da compilare.

| File | Cosa fa |
|---|---|
| `index.html` | L'app: interfaccia, calcoli, salvataggio e backup |
| `sw.js` | Funzionamento offline e aggiornamenti |
| `manifest.webmanifest` | Nome, icone e colori per l'installazione |
| `icons/` | Icone dell'app; `favicon.svg` è il disegno originale |

Colori, categorie ed emoji predefinite stanno in cima a `index.html`: lo stile nel blocco `<style>`, il resto in `CONFIG`.

I testi sono scritti nelle due lingue, uno accanto all'altro: `tr('Salva', 'Save')`. Se ne aggiungi uno, scrivili tutti e due.

**Pubblicare una modifica**

1. Cambia `VERSION` in `sw.js` e `APP_VERSION` in `index.html`, usando lo stesso numero.
2. Carica i file sul ramo `main`: GitHub Pages aggiorna il sito da solo in qualche minuto.
3. Chi ha già l'app vede «È pronta una nuova versione» e tocca **Aggiorna**. I dati restano.

Per pubblicare una tua copia: fai un fork, poi Settings → Pages → Deploy from a branch → `main` e `/ (root)`.

<details>
<summary>Come sono salvati i dati</summary>

I dati sono in `localStorage` con la chiave `piccole-finanze-v1`, struttura versione 3: `tx`, `wallets`, `recurring`, `cats`, `goals`, più tre campi facoltativi: `emoji`, con le emoji scelte per le categorie, `seen`, con le impronte delle righe già importate, e `defaultWallet`, con il portafoglio predefinito. Le categorie e i portafogli di partenza sono salvati sempre con il nome italiano: in inglese cambia solo il nome che si vede.

Ogni movimento ha:

- `note`: il titolo nella lista; se è vuota si usa `cat`
- `paid`: se i soldi sono davvero usciti o entrati
- `share`: la parte tua, quella che conta nel bilancio
- `useFrom` e `useTo`: il giorno o il periodo d'uso
- `src` e `bank` (facoltativi): da dove arriva un movimento importato (`b` file della banca, `n` notifica, `bn` entrambi) e il suo testo originale
- `twin` (facoltativo): l'altra metà di uno spostamento tra due portafogli

Un portafoglio può avere `from` (facoltativo): i conti e le carte abbinati, con `b:` davanti se arrivano dal file della banca e `n:` se arrivano dalle notifiche.

Un obiettivo ha `saved`, cioè quanto c'è dentro, e `held`, che dice da quali portafogli viene (`{ id: cifra }`, la somma è `saved`). Il saldo disponibile è il saldo del portafoglio meno queste cifre: versare e prelevare non crea movimenti.

I saldi dei portafogli e la lista di Movimenti usano solo i movimenti con `paid`. Quelli senza compaiono in Movimenti solo nella riga in fondo al mese e nella ricerca. Il bilancio usa `share`, ripartito sui giorni tra `useFrom` e `useTo`.

Tema, lingua e «nascondi importi» sono preferenze del dispositivo (chiavi `piccole-finanze-v1-tema`, `piccole-finanze-v1-lingua` e `piccole-finanze-v1-nascondi-importi`) e non finiscono nel backup. Lo stesso vale per `piccole-finanze-v1-file-banca`, che ricorda le colonne scelte a mano per ogni tipo di file.

Se cambi la struttura dei dati, alza `CONFIG.dataVersion` e aggiungi una funzione in `MIGRATIONS`: così i backup delle versioni precedenti restano leggibili.

</details>

## Licenza

[MIT](LICENSE): puoi usarla, modificarla e condividerla liberamente.
