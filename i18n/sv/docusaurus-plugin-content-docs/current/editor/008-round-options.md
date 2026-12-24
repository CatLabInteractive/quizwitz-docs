---
id: round-options
title: Rundalternativ
---

# 🔄 Rundalternativ

Varje runda har en specifik **typ**. Standard är **Trivia**, men vi uppmuntrar dig att testa och experimentera med alla tillgängliga typer. Den här sidan förklarar inställningarna och bilagorna som du kan konfigurera per runda.

📘 En detaljerad översikt över alla rundtyper finns i [dokumentationen om rundtyper](../round-types/000-round-types.md).

---

## 🔧 Konfigurera en runda

Klicka på **+ Inställning** i rundpanelen för att konfigurera rundans alternativ:

| ![Öppna rundalternativ](/images/open-round-options.png) | ![Rundalternativ](/images/round-options.png) |
| :-----------------------------------------------------: | :------------------------------------------: |
|                  _Öppna rundalternativ_                 |         _Panel för rundkonfiguration_        |

---

## ⚙️ Allmänna rundalternativ

Följande alternativ finns för de flesta rundtyper:

- **Visa bara _X_ frågor** - Begränsar rundan till ett visst antal frågor
- **Slumpmässig frågeordning** - Blanda frågornas ordning inom rundan
- **Visa rundans intro** - Visa en animerad titel innan rundan börjar
- **Visa rundans avslutning (mellanställning)** - Visa rankningen i slutet av rundan
- **Gruppera all feedback på en skärm** - Samla feedbacken för frågorna i ett block när rundan är slut
- **Visa all feedback för frågorna i slutet av rundan** - Fördröj feedbacken för frågorna tills rundan är slut
- **Tvinga feedback efter varje enskild fråga** - Säkerställ omedelbar feedback
  > ⚠️ Det här gäller bara i rund- och frågetyper där feedbacken annars skulle fördröjas, till exempel öppna frågor eller blixtrundor.

📘 Se [frågetyper](../question-types/000-question-types.md) för mer information om när och hur feedback visas.

---

## 🏆 Poängalternativ {#scoring}

QuizWitz erbjuder flexibel poängsättning för att hålla spelet rättvist och engagerande för alla spelare.

- **Tidsbaserad poängsättning** - Spelarna får fler poäng för snabbare svar.
  - För de flesta frågetyper minskar de tidsbaserade poängen **kontinuerligt per mikrosekund**: ju snabbare du svarar, desto fler poäng får du.
  - För **öppna frågor** delas de tidsbaserade poängen in i block. Till exempel: svar i det första blocket (t.ex. de första sekunderna) ger **100 %** av den tidsbaserade delen, nästa block ger **80 %**, och så vidare. Det jämnar ut förutsättningarna för spelare som skriver långsammare.

- **Fast procentandel av poängen vid tidsbaserad poängsättning** - Du styr hur stor del av den totala poängen som påverkas av hastigheten.
  - Som standard är **75 %** av poängen fasta (alla som svarar rätt får de poängen, oavsett hastighet).
  - Bara de återstående **25 %** påverkas av hur snabbt spelarna svarar.

> 💡 Genom att justera den här inställningen kan du göra rundor mer kunskapsbaserade eller mer hastighetsbaserade, beroende på din quizstil.

De här poängalternativen finns i panelen med rundalternativ när du redigerar en runda.

---

## 💬 Rundans förklaring

Vissa rundtyper och poängalternativ visar en kort förklaring på spelskärmen före den första frågan, till exempel *”Svara rätt på flera frågor i följd för att nå högre Level och få bonuspoäng.”* när en runda använder Strike-poängsättning. Klicka på **+ Rundans förklaring** i rundans inledning för att ersätta texten med din egen. Du kan också använda den för att förklara en vanlig Trivia-runda, som inte har någon förklaring som standard.

- Lämna fältet tomt för att behålla rundtypens standardförklaring.
- Om du vill dölja standardförklaringen avmarkerar du **Visa rundans förklaring** i rundans öppning. Alternativet visas bara när rundtypen eller poängmetoden har en standardförklaring. Din egen förklaring till rundan visas alltid.
- Rundans förklaring översätts som all annan text: lägg till den på alla språk i ditt quiz.
- När en quizmaster leder quizet hoppar spelskärmen över rundans förklaring. Använd i stället quizmastermanuset nedan.

---

## 📜 Instruktioner för quizmastern

Du kan lägga till en egen **introduktionstext för rundan** (**Quizmastermanus**) som bara visas i [Quizmaster-appen](../quizmaster/001-introduction.md) i början av rundan. Använd den för att informera quizmastern eller för att ge en personlig touch.

---

## 📎 Bilagor

Förstärk din runda med bilagor som visas vid bestämda tillfällen:

- **Före rundan** - Visas efter rundintrots animation
- **Efter rundan** - Visas efter rundoutrot
- **Före rundoutrot** - Visas efter den sista frågan, precis före outrot
- **Under rundoutrot** - _(endast ljud)_ Spelas upp medan rankningen visas
- ...

📘 Filtyper som stöds och användningstips finns i [guiden om bilagor](../editor/006-attachments.md).
