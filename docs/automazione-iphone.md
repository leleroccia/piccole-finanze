# Pagamenti dalle notifiche, su iPhone

Con l'app Comandi Rapidi l'iPhone può scrivere da solo una riga in un file di testo ogni volta che arriva la notifica di un pagamento. Ogni tanto scegli quel file in Piccole Finanze e i pagamenti nuovi entrano nell'app.

Serve **iOS 27**. I nomi in grassetto sono quelli che si leggono in italiano in quella versione.

Non funziona con tutte le banche e iOS ogni tanto salta una notifica. Conviene usarla come aiuto e importare comunque il file della banca di tanto in tanto: l'app aggiunge solo quello che manca.

## Prima di cominciare

Guarda le ultime notifiche della tua banca. Se non dicono l'importo, l'automazione non serve. Se paghi con Apple Pay, al posto della banca puoi usare le notifiche di Wallet.

## Il comando già pronto

**[Aggiungi il comando al tuo iPhone](https://www.icloud.com/shortcuts/11b7456af8884e7ebf5679290f9f7ac9)**

È fatto per Revolut ed è una prima versione. Così com'è non parte: cerca `€` nel titolo della notifica, ma Revolut nel titolo mette il negozio e scrive l'importo sotto. Prima di usarlo sistema questi punti:

1. Nel primo blocco c'è **Revolut**. Se la tua banca è un'altra, toccalo e sceglila. Puoi sceglierne anche più di una.
2. Tocca la freccia dello stesso blocco per vedere i filtri. In quello con `€` tocca **Titolo** e scegli **Messaggio**. Lascia **Titolo** solo se la tua banca scrive l'importo nella prima riga in grassetto.
3. Togli il filtro **Sottotitolo**, che è vuoto.
4. Sempre lì accendi **Automazione**: nei comandi condivisi arriva spenta.
5. Nell'ultimo blocco scegli una cartella in **Su iPhone**: lì nascerà il file `payment.txt`, che poi sceglierai nell'app.
6. Fai i passaggi 4 e 5 qui sotto, per i permessi e le conferme.

## Come si crea da zero

1. **Quando parte.** Apri Comandi Rapidi e tocca **+**. In basso cerca «notifica» e aggiungi **Notifica**, quella con sotto «Quando ricevo una notifica». Tocca **App** e scegli la tua banca, oppure Wallet. Poi **Aggiungi filtro** e scrivi `€`, o `EUR` se la tua banca scrive così. Scegli **Titolo** se nella notifica l'importo sta nella prima riga in grassetto, **Messaggio** se sta sotto, come con Revolut.
2. **Che cosa scrive.** Cerca e aggiungi **Testo**. Nel riquadro inserisci **Data attuale** e poi quattro volte **Input comando rapido**, con una barra `|` in mezzo. Tocca i quattro input uno alla volta e scegli **App**, **Titolo**, **Sottotitolo** e **Corpo**. Deve venire così: Data attuale | App | Titolo | Sottotitolo | Corpo.
3. **Dove lo scrive.** Cerca e aggiungi **Aggiungi a file di testo**. Scegli una cartella in **Su iPhone** (su iCloud Drive il file passerebbe dai server di Apple). Tocca la freccia e in **Percorso file** scrivi `pagamenti.txt`. **Crea nuova riga** deve essere attivo.
4. **I permessi.** Tocca ▶ in basso e, se l'iPhone chiede qualcosa, scegli **Consenti sempre**. Nel file arriva una riga con la sola data: l'app la ignora.
5. **Senza conferme.** Se nel primo blocco c'è **Conferma prima di eseguire**, spegnilo. Poi tocca ⓘ in basso, **Privacy**, e attiva **Consenti esecuzione quando bloccato**. Altrimenti l'iPhone chiede conferma a ogni pagamento.

Per provarla fai un pagamento piccolo. Poi in Piccole Finanze vai in Impostazioni → Banca → **Pagamenti dalle notifiche** e scegli il file.

## Se hai più carte o più conti

Ogni conto finisce nel suo portafoglio e, se non c'è ancora, l'app lo crea. Prima di confermare vedi dove va ogni pagamento e puoi cambiarlo: la volta dopo se lo ricorda.

- Con le notifiche della banca conta il nome dell'app. Se nel testo ci sono le ultime cifre della carta, l'app distingue anche due carte della stessa banca.
- Con Wallet conta il nome della carta.

## Se qualcosa non va

- **Nel file non arriva niente.** Controlla che le notifiche della banca siano attive e che il filtro cerchi `€` nella riga giusta. Se ancora non parte togli il filtro: nel file finiranno tutti gli avvisi della banca e l'app scarterà quelli senza importo. Con alcune banche l'automazione non parte proprio.
- **Nel file manca il nome della banca.** A volte iOS lascia vuoto **App**. Nel riquadro del testo scrivi tu il nome al suo posto: l'app lo usa per scegliere il portafoglio.
- **Non trovi Privacy.** A volte compare solo dopo che il comando ha chiesto un permesso: tocca prima ▶.
- **Un pagamento arriva due volte.** Tieni una sola automazione per carta.
- **Hai una versione prima di iOS 27.** Puoi farlo solo con Apple Pay: nella scheda Automazione crea un'automazione **Transazione** (in alcune versioni si chiama Wallet) e scegli **Esegui immediatamente**. Nel testo metti Data attuale, Carta o biglietto, Esercente e Importo. Il resto è uguale.

## Com'è fatto il file

Una riga per pagamento. Se la notifica va a capo, come quella di Revolut, va bene lo stesso:

```
26 dic 2026 alle ore 11:06 | Revolut | Esselunga | | 🛒 Hai speso 12,50 €
Saldo: 310,00 €
26 dic 2026 alle ore 13:40 | Wallet | Carta Visa | Bar Centrale | 2,40 €
```

All'inizio ci sono la data con l'ora e il nome dell'app. Nel resto l'app cerca da sola l'importo in euro e il nome del negozio. Il saldo non lo usa, però nel file c'è: tienilo a mente se vuoi mandarlo a qualcuno.

La categoria la propone dal nome del negozio. Se non basta guarda il simbolo: con 🍽️ propone Cibo, con 🚕 Trasporti. Con quelli generici, come 💳, la scegli tu.

In fondo si possono aggiungere una categoria che hai già, con `#` davanti, e il nome di un portafoglio, con `@`: `| #Cibo | @Vacanze`.

## Idee per migliorarla

- **Chiedere la categoria.** Dal nome del negozio e dal simbolo non sempre si capisce che spesa è. Con **Scegli dal menu** il comando potrebbe chiederla subito e scriverla in fondo alla riga. È da provare che cosa succede a telefono bloccato.
- **Svuotare il file.** Un secondo comando con **Elimina file** potrebbe cancellarlo dopo l'importazione, così restano meno dati in giro.
- **Fare a meno del file.** Per ora bisogna sceglierlo a mano, perché su iPhone un'app web non può ricevere dati dalle altre app ([la richiesta è aperta dal 2019](https://bugs.webkit.org/show_bug.cgi?id=194593)). Se un giorno si potrà, il pagamento arriverà direttamente nell'app.
- **Riconoscere altre banche.** Ogni banca scrive le notifiche a modo suo. Se la tua non viene letta bene, [scrivi qui](https://github.com/leleroccia/piccole-finanze/issues/new/choose) il testo della notifica, con nomi e cifre inventati.

## Se vuoi condividere la tua versione

Duplica il comando e nella copia spegni **Automazione** (si trova toccando la freccia), così non lavora insieme all'originale. Poi tocca il pulsante di condivisione e **Copia il link di iCloud**. Chi riceve il link vede tutto quello che c'è dentro, anche il nome della banca che hai scelto: se preferisci non dirlo, nella copia metti Wallet.

Se invece lo esporti come file, scegli **Tutti** e non **Persone che mi conoscono**: in quel caso Apple mette nel file anche i tuoi dati di contatto.
