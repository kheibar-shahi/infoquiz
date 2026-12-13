# InfoQuiz – øvingsplattform for informasjonssikkerhet

En Quizlet-lignende side jeg laget for å øve til eksamen i informasjonssikkerhet (TK2100/TK2101). Laget med ren **HTML, CSS og JavaScript**, uten rammeverk.

**[▶ Prøv den live](https://kheibar-shahi.github.io/infoquiz/)**

![Skjermbilde av InfoQuiz](docs/screenshot.png)

## Funksjonalitet

- **Dashboard**: oversikt, dagens fokus og vanskelige temaer
- **Flashcards**: begreper og definisjoner, filtrert på tema
- **Quiz**: flervalg med umiddelbar tilbakemelding
- **Eksamensmodus**: drøftingsoppgaver der utkastet lagres automatisk
- **Temaoversikt**: CIA, kryptering, nettverkssikkerhet, DNS, XSS/CSRF, IPSec/VPN med mer
- **Progresjon**: mestring per tema
- Søk etter tema, og all progresjon lagres i `localStorage`

## Teknologi

HTML5 · CSS3 (Grid/Flexbox, CSS-variabler) · Vanilla JavaScript (DOM, events, `localStorage`)

## Kjør lokalt

Åpne `index.html` i nettleseren, eller:

```bash
python3 -m http.server 8000
```
