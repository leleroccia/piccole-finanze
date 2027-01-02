# Novità

## 2.6.0

**Piccole Finanze ora si chiama All Square.**

- Cambiano il nome e l’indirizzo: https://leleroccia.github.io/all-square/. Il vecchio indirizzo non funziona più.
- **Se l’avevi già installata**, prima esporta un backup da Impostazioni. Poi apri il nuovo indirizzo, aggiungi l’app alla schermata Home e ripristina il backup. Togli la vecchia icona solo quando nella nuova vedi i tuoi dati.
- Il resto non cambia: stessi dati, e i backup di prima si ripristinano.
- Su iPhone, salvando il backup o il CSV in File non dovrebbe più comparire un secondo file di testo.

## 2.5.0

**Quanto devi ricevere o dare.**

- In Panoramica, in alto a destra, c'è **Devi ricevere**, **Devi dare** o **In pari**. È la differenza tra il Bilancio (la tua parte di ogni voce) e i soldi davvero passati dai portafogli. Il saldo grande non cambia.
- Una spesa pagata per altri conta come soldi da ricevere, una voce non pagata da te come soldi da dare. I periodi non spostano la cifra: un abbonamento annuale spalmato sui mesi non è un debito.
- Toccandola vedi le voci che la compongono, e puoi scrivere tu la **cifra giusta**: da lì in poi si riparte da quella.
- La cifra parte da tutto quello che hai già registrato.
- **Dati e backup**: stessa struttura (versione 3) e stessa chiave. C'è un campo in più con la tua correzione, che le versioni precedenti ignorano.

## 2.4.1

- **Categoria dal simbolo della notifica**: Revolut scrive per esempio «🍽️ Hai speso 8,50 €». Quando il nome del negozio non basta a capire che spesa è, l'app guarda il simbolo e propone la categoria dove metti di solito quel tipo di spesa. Con i simboli generici, come 💳, continua a chiederla a te.
- Un prelievo scritto come «Hai prelevato 50 €» ora si sposta in Contanti, invece di contare come una spesa.
- Se il nome di un negozio finisce con una parola corta, come «Di» o «La», quella parola resta con la maiuscola.
- **Automazione per iPhone**: le istruzioni nell'app e la [guida](docs/automazione-iphone.md) dicono dove mettere il filtro con Revolut. Il comando condiviso lo ha ancora sul titolo e va spostato su **Messaggio**.
- **Dati e backup**: nessun cambiamento.

## 2.4.0

**I soldi negli obiettivi non sembrano più da spendere.**

- In Panoramica il numero grande è il **saldo disponibile**: quello che hai, meno quello che hai messo negli obiettivi. Lì accanto c'è scritto quanto hai negli obiettivi, e se lo tocchi ci arrivi subito.
- Quando versi in un obiettivo scegli da quale **portafoglio** prendere i soldi. Anche nella riga del portafoglio vedi quanto puoi spendere e, sotto, quanto è negli obiettivi.
- I soldi restano tuoi: se prelevi, o se elimini l'obiettivo, tornano nel portafoglio da cui venivano. In Movimenti e nel Bilancio non cambia niente, perché non è una spesa.
- Quando vuoi usarli, prima prelevali dall'obiettivo e poi segna la spesa come sempre.
- **Se avevi già soldi negli obiettivi**, l'app li prende dal primo portafoglio che li copre, partendo da quello predefinito. Se non è quello giusto, preleva dall'obiettivo e versa di nuovo dal portafoglio che vuoi.
- **Dati e backup**: stessa struttura (versione 3) e stessa chiave, quindi i backup passano dalla 2.3 alla 2.4 e viceversa. La 2.3 mostra ancora il saldo intero.

## 2.3.0

- **Portafoglio predefinito**: in Impostazioni → Portafogli scegli da quale portafoglio parte ogni nuova spesa. Vale anche per entrate e ricorrenze, e nel modulo puoi sempre cambiarlo. Con **Automatico** resta tutto come prima: il primo della lista, poi l'ultimo che hai usato. La scelta compare se hai almeno due portafogli.
- **Italiano o inglese**: la lingua si cambia in Impostazioni → Lingua. Cambiano anche le date e il modo di scrivere gli importi. Le note, le categorie e i portafogli che hai aggiunto tu restano come li hai scritti.
- Un importo scritto con il punto delle migliaia, come 1.234, ora viene letto come 1234. Prima diventava 1,23.
- La [pagina sul comando per i pagamenti](docs/automazione-iphone.md) per ora è solo in italiano.
- **Dati e backup**: stessa struttura (versione 3) e stessa chiave, quindi i backup passano dalla 2.2 alla 2.3 e viceversa. Il portafoglio predefinito finisce nel backup, la lingua no: si sceglie su ogni dispositivo.

## 2.2.0

**I movimenti della banca, senza riscriverli.** Scarichi dalla banca la lista dei movimenti e l'app la legge sul tuo dispositivo. Nessun collegamento al conto e nessuna password.

**File della banca**
- Vanno bene **Excel** (`.xlsx` e `.xls`) e **CSV**. Il tipo di file e le colonne li riconosce l'app. Se con la tua banca non ci riesce, scegli tu le colonne e la volta dopo se le ricorda.
- Prima di aggiungere qualcosa vedi un'**anteprima**: ogni movimento ha una categoria proposta, che puoi cambiare, e una spunta per lasciarlo fuori. Se sono tanti li trovi raggruppati per nome.
- Le **categorie** l'app le propone dal tipo di spesa e impara dalle tue scelte: un supermercato mai visto finisce dove metti gli altri. I movimenti che non riconosce stanno in cima e li sistemi una volta sola. Se ti manca una categoria come Casa o Salute, te la fa creare da lì.
- I movimenti che hai già non si ripetono, nemmeno se li avevi scritti a mano o li ha creati una ricorrenza, e una ricorrenza non ripete un pagamento già importato. Quelli dubbi stanno in **Da controllare** e si aggiungono solo se li spunti. Quello che cancelli non torna con il file successivo.
- Un **prelievo** diventa uno spostamento nei Contanti e non conta come spesa.
- Se scrivi il **saldo di oggi**, il portafoglio parte dalla cifra giusta.
- Con **più carte o più conti** ognuno finisce nel suo portafoglio, e quello che manca lo crea l'app. Nell'anteprima vedi dove va ogni conto: se lo cambi, la volta dopo se lo ricorda. Se ne nasce uno di troppo, lo unisci a un altro da Impostazioni → Portafogli.
- Lo trovi al primo avvio, in Impostazioni → Banca e, dopo la prima volta, sotto i portafogli in Panoramica.

**Pagamenti dalle notifiche, su iPhone**
- Con iOS 27 un'automazione di Comandi Rapidi può segnare ogni pagamento in un file di testo, che poi scegli nell'app. I passaggi sono in Impostazioni → Banca → **Pagamenti dalle notifiche**. In [questa pagina](docs/automazione-iphone.md) c'è anche un comando già pronto, con qualche idea per migliorarlo.
- Non funziona con tutte le banche: a volte la notifica non dice l'importo o l'automazione non parte. Se importi ogni tanto anche il file della banca, l'app aggiunge solo quello che manca.

**Bilancio**
- Le voci con una data futura non stanno più in mezzo alle altre: fino a quel giorno restano chiuse in fondo all'elenco, sotto **Voci future**, e si aprono con un tocco. I totali del mese le contano come prima.

**Movimenti**
- Nella scheda di un movimento importato c'è anche il testo originale della banca, e la ricerca guarda anche lì.
- Se nel mese hai spostato soldi tra due tuoi portafogli, la cifra è scritta a parte sotto Entrate e Uscite.

**Dati e backup**: stessa struttura (versione 3) e stessa chiave, quindi i backup passano dalla 2.1 alla 2.2 e viceversa. Nel backup finiscono anche i testi originali dei movimenti importati.

## 2.1.2

- **Panoramica**: nel grafico dei consumi il pallino non copre più la scritta «Ritmo di…» del mese scorso. Ora la scritta sta sopra il grafico, con un trattino che richiama la linea tratteggiata.
- **Dati e backup**: nessun cambiamento.

## 2.1.1

- L'app ora sta su GitHub e non usa più Netlify. Tolto il codice che faceva spazio al suo badge.
- In Impostazioni il testo sul tema vale per tutti i dispositivi, non solo per l'iPhone.
- **Dati e backup**: nessun cambiamento. I backup della 2.1.0 si caricano nella 2.1.1 e viceversa.

**Se avevi installato l'app dal vecchio indirizzo**, i dati non passano da soli al nuovo:

1. Nella vecchia app: Impostazioni → Backup → **Esporta backup**.
2. Installa l'app dal nuovo indirizzo (vedi il [README](README.md)).
3. Nella nuova app: **Importa un backup** → **Ripristina da file**.
4. Controlla che ci sia tutto, e solo dopo elimina la vecchia app.

## 2.1.0

**Speso e consumato, ben separati.** Movimenti mostra i soldi veri, quelli usciti o entrati da un portafoglio. Il Bilancio mostra il consumato: la tua parte, nel giorno in cui l'hai usata.

**Movimenti**
- Nella lista restano solo le **uscite pagate da te** e le **entrate ricevute**. Anche il totale di ogni giorno conta solo quelle, come le tessere Entrate e Uscite in cima.
- Le voci **non pagate da te** (per esempio un pranzo offerto) non sono più nella lista: in fondo al mese c'è una riga come «1 voce non pagata da te · 18,00 €». Toccandola si apre un foglio con solo quelle voci e il loro totale; tocchi una voce per modificarla e, chiusa la modifica, torni al foglio. Vale lo stesso per le entrate non ricevute da te.
- **Spesa divisa**: si vede l'importo uscito dal portafoglio (per esempio −100,00 €) e sotto, in piccolo, «tua parte 25,00 €».
- La **ricerca** trova anche le voci non pagate da te, in un gruppo a parte in fondo ai risultati.
- Se aggiungi una voce non pagata da te mentre sei in Movimenti, un avviso ti dice dove trovarla.

**Bilancio**
- Il **calendario** sta in cima, subito sotto il mese. Sotto i giorni c'è un solo riepilogo con **Entrate**, **Uscite** e **Netto**: del mese intero, oppure dei giorni che hai scelto.
- **Scegliere i giorni**: ogni tocco aggiunge o toglie un giorno. Per un intervallo tieni fermo il dito un attimo su un giorno (si ingrandisce) e trascina: si scelgono tutti i giorni in mezzo. Se parti da un giorno già scelto, il trascinamento li toglie. Uno scorrimento normale, che parte subito, muove la pagina come sempre.
- La selezione **vale anche tra mesi diversi**: cambi mese e aggiungi altri giorni, il riepilogo li somma tutti (per esempio «28 nov, 5 dic, 8–11 dic»). La **✕** accanto al riepilogo annulla subito tutta la selezione. Cambiando scheda la selezione si azzera.
- Sotto il calendario ci sono le **voci divise per giorno**, ognuno con il suo netto: tutto il mese, oppure solo i giorni scelti. Le spese **spalmate su un periodo** (per esempio un abbonamento annuale) stanno in un gruppo a parte in fondo, con la quota dei giorni scelti, e sono comprese nei totali.
- Le righe dicono se una voce **non l'hai pagata tu**, l'importo intero se è divisa, e il giorno del pagamento se è diverso da quello in cui l'hai usata.
- **Uscite per categoria** ed **Entrate per categoria** seguono la selezione: con dei giorni scelti mostrano solo quelli.
- Gli **ultimi 6 mesi** sono in fondo.

**Panoramica**
- Le scritte dicono cosa contano: «Consumi di dicembre», «Consumato finora», «Consumi per categoria». I numeri sono gli stessi di prima.

**Dati e backup**: nessun cambiamento. Stessa struttura (versione 3) e stessa chiave: i backup passano dalla 2.0 alla 2.1 e viceversa. La selezione dei giorni non viene salvata.

## 2.0.1

**Spazio per il badge di Netlify.** Sul piano gratuito Netlify aggiunge in basso a destra il riquadro «Powered by Netlify» (circa 200 × 64 px), sopra all'app. Ora l'app lo misura e alza la barra in basso, il tasto **+**, il fondo delle pagine e i pulsanti dei fogli: nessuna scritta e nessun pulsante finisce sotto il badge. Sotto la barra c'è lo sfondo dell'app, così mentre scorri accanto al badge non passano scritte. Se il badge sparisce (spento, nascosto dal suo menu o con un piano a pagamento) l'app torna com'era da sola.

## 2.0

**Aspetto**
- Stile iOS nativo e minimal: titoli grandi, liste raggruppate, barra in basso a capsula di vetro con **Panoramica**, **Movimenti** e **Bilancio**, e il tasto **+** accanto. Usa il font di sistema dell'iPhone.
- Tema **Automatico**, **Chiaro** o **Scuro** in Impostazioni.
- Emoji per le categorie: si cambiano in Impostazioni → Categorie, insieme al nome. Rinominando una categoria si aggiornano anche i movimenti.
- Nuova icona.

**Movimenti**
- Il titolo di ogni movimento è la sua **nota**; se la nota è vuota, il titolo è la **categoria**. Sotto ci sono categoria e portafoglio. La stessa regola vale in Bilancio, Ricorrenti e Panoramica.
- Lista divisa per giorno («Oggi», «Ieri», «Lunedì 14 dicembre») con il totale del giorno.
- Tocchi una riga per modificarla; dentro c'è anche Elimina.
- Ricerca in tutti i mesi (nota, categoria, portafoglio o importo) e filtri per tipo, portafoglio e categoria.

**Nuovo movimento, più semplice**
- In vista ci sono solo importo, nota, categoria, data e portafoglio.
- Mentre scrivi la nota compaiono le note già usate: scegliendone una si imposta anche la sua categoria.
- Tutto il resto sta in **Altre opzioni**, ognuna con un interruttore e una riga che spiega cosa fa:
  - **Pagato da me**: spento, la cifra non esce da nessun portafoglio e conta solo nel bilancio (per esempio un pranzo che ti hanno offerto).
  - **Spesa divisa**: hai pagato anche per altri; il portafoglio scende dell'importo intero, nel bilancio conta solo la tua parte. Per le entrate si chiama «Non è tutto mio» (per esempio il rimborso degli amici, con parte tua 0).
  - **Conta in un altro momento**: un altro giorno (la cena del 31 pagata il 6) o un periodo da spalmare sui mesi (un abbonamento annuale).
  - **Ripeti**: crea una ricorrenza settimanale, mensile o annuale.

**Panoramica**
- Saldo totale con l'andamento degli ultimi 30 giorni e i portafogli (toccandone uno apri i suoi movimenti).
- Grafico del mese: la linea di quanto hai consumato finora, confrontata con il ritmo del mese scorso (la linea tratteggiata). Fai scorrere il dito sul grafico per vedere un giorno preciso.
- Ciambella delle categorie del mese; tocca una categoria per evidenziarla.
- **In arrivo**: le prossime ricorrenze.
- **Obiettivi**: ora stanno in un riquadro qui, non più in una scheda. Tocchi un obiettivo per versare, prelevare o modificarlo.

**Bilancio** (ora è una scheda)
- Entrate, uscite e risultato del mese, con la parte di entrate che hai tenuto.
- Ultimi 6 mesi (tocca un mese per aprirlo), calendario giorno per giorno, categorie, voci del mese. Dalla 2.1 l'ordine e il calendario sono cambiati: vedi sopra.

**Altro**
- L'occhio in alto nasconde gli importi, utile quando mostri il telefono.
- Impostazioni → Excel → **Esporta i movimenti in CSV**: un file da aprire in Excel o Numbers, con le uscite in negativo.

**Dati e backup**: stessa struttura (versione 3) e stessa chiave della 1.1. I backup della 1.1 si caricano nella 2.0 e viceversa: le emoji delle categorie sono un campo in più, che le versioni precedenti ignorano e conservano.
