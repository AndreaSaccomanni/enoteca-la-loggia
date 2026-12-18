# Enoteca La Loggia — redesign

Rivisitazione grafica del sito [enotecalaloggia.it](https://www.enotecalaloggia.it/): stessi testi e stessi contenuti, nuovo impianto visivo e tipografico, interazioni e animazioni, pubblicata con GitHub Pages.

## Pagine

| File | Contenuto |
| --- | --- |
| `index.html` | Home: Sede operativa, L'osteria, L'enoteca, Passione per l'affascinante mondo del vino |
| `chi-siamo.html` | Chi siamo: le vecchie annate, La nostra storia (timeline), La nostra missione, Il nostro motto, Gallery azienda |
| `osteria.html` | Osteria: gallery, Gli ultimi eventi in osteria, Contatti per l'osteria |
| `enoteca.html` | L'enoteca: offerta, Gallery enoteca |
| `toscaia.html` | Toscaia IGT: terroir, note degustative, scheda tecnica, giudizio Luca Maroni |
| `contatti.html` | Contatti: sedi, mappa OpenStreetMap, form che apre il client di posta |
| `404.html` | Pagina non trovata |

## Struttura

```text
assets/
  css/style.css   design system: palette, tipografia, componenti, motion
  js/main.js      header allo scroll, menu mobile, reveal, lightbox, form
  img/            fotografie e locandine ottimizzate in WebP
```

Nessuna build, nessuna dipendenza: HTML, CSS e JavaScript statici. I font sono Instrument Serif e Archivo da Google Fonts.

## Scelte di design e motion

- **Direzione**: etichetta di vino contemporanea — campo verde cantina, carta osso, accento rubino; il marchio originale (bottiglie) resta come segno distintivo.
- **Tipografia**: display serif per titoli e numeri, sans per occhielli, testi lunghi e navigazione; misure di lettura 60–70ch.
- **Palette**: `--cellar #0b1410`, `--paper #f5f1e8`, `--accent #b81234`, `--accent-dark #ff5a76` (accento leggibile su fondo scuro).
- **Motion**:
  - hero: ingresso coordinato (titolo → occhiello → quote → testo → CTA) in 800ms con curva `cubic-bezier(0.23, 1, 0.32, 1)` e stagger 80ms;
  - scroll reveal con `IntersectionObserver`, translate 18px + opacity, stagger 80ms, solo su gruppi di contenuto;
  - hover confinato a `@media (hover: hover) and (pointer: fine)`: frecce, immagini di gallery, righe della sezione "Passione";
  - bottiglia Toscaia: fluttuazione lenta 6s;
  - `prefers-reduced-motion`: rimozione di translate/float e mantenimento delle transizioni essenziali;
  - `prefers-reduced-transparency` e `prefers-contrast` gestiti per header e testi.
- **Mobile**: target ≥44px, input a 16px, `100svh`, safe-area, niente hover sticky, menu a schermo intero con focus sulla prima voce e `inert` sul contenuto sottostante, tap highlight rimosso.
- **Accessibilità**: skip link, focus visibile, `aria-current`, favorite, dialog nativo per la lightbox, contrasto verificato.
- **Form contatti**: validazione nativa; all'invio compone una mail verso `info@enotecalaloggia.it` e apre il client di posta del visitatore.

## Anteprima locale

```bash
python -m http.server 8099
# aprire http://127.0.0.1:8099/
```

## Crediti

Testi e fotografie originali: [Enoteca La Loggia](https://www.enotecalaloggia.it/). Le immagini sono state ridimensionate e convertite in WebP; i PDF tecnici (scheda Toscaia, diploma, certificato, informativa privacy, termini) restano linkati agli originali.
