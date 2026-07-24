'use client';
import { useTranslations, useLocale } from '@/contexts/LanguageContext';
import { useState } from 'react';
import { getGermanGrade } from '@/utils/germanGrades';

const feedbackData = {
  sportstechX150: {
       en: [
      { id: 1, name: 'Nicolas', avatar: 'N', rating: 4, comment: "Honestly surprised at how quiet this thing is. I use it early in the morning before my flatmate wakes up, and there's zero noise from the pedals. The fold-down is quick, and it really does fit in the corner I measured. The Power Ropes are a bonus; they won't replace a gym session, but they're great for a quick warm-up. Took a star off because the seat felt a bit firm after 40 minutes.", date: '1 week ago' },
      { id: 2, name: 'Masco', avatar: 'M', rating: 4, comment: 'It does what the box says, which I appreciate. I gave it four stars because I expected slightly more resistance at the higher levels. I cycle outdoors, and even level eight felt easy after a couple of weeks. Clearly aimed at people new to cardio, not cyclists. That said, the build quality is fine, and the display is clear. For €169, it is hard to complain too loudly.', date: '2 day ago' },
      { id: 3, name: 'Sophie', avatar: 'S', rating: 4, comment: "I bought this specifically for the reclining mode, and I'm not disappointed. Having back issues, cycling upright was uncomfortable, and this lets me exercise without strain. The assembly was manageable, around 40 minutes solo. The tablet holder is a nice touch. My one gripe is that the saddle height does not have many adjustment positions. Overall, very happy with the purchase for my needs.", date: ' 1 month ago' },
      // { id: 4, name: 'Jonas P', avatar: 'JP', rating: 5, comment: 'High-quality build and great value for money. I use it almost daily and feel fitter.', date: 'a week ago' },
      // { id: 5, name: 'Claudia W', avatar: 'CW', rating: 5, comment: 'I was surprised by how stable the walking pad is. It feels secure even when I train on it for longer periods.', date: 'a month ago' }
    ],
    de: [
      { id: 1, name: 'Nicolas', avatar: 'N', rating: 4, comment: 'Ich war ehrlich überrascht, wie leise dieses Gerät ist. Ich nutze es früh morgens, bevor mein Mitbewohner wach wird, und man hört praktisch nichts. Das Zusammenklappen geht schnell, und es passt wirklich perfekt in die Ecke, die ich vorher ausgemessen habe. Die Power Ropes sind ein nettes Extra – kein Ersatz fürs Fitnessstudio, aber gut zum Aufwärmen. Einen Stern Abzug gibt es wegen des etwas harten Sattels nach längeren Sessions.', date: 'vor einer Woche' },
      { id: 2, name: 'Masco ', avatar: 'M', rating: 4, comment: 'Es macht genau das, was versprochen wird. Vier Sterne, weil ich auf den höheren Widerstandsstufen etwas mehr Intensität erwartet hatte. Ich fahre regelmäßig draußen Rad, und selbst Stufe acht wurde nach einigen Wochen recht leicht. Das Gerät richtet sich eindeutig an Einsteiger und nicht an ambitionierte Fahrer. Verarbeitung und Display sind aber absolut in Ordnung. Für 169 € kann man kaum ernsthaft meckern.', date: 'vor 2 Wochen' },
      { id: 3, name: 'Sophie ', avatar: 'S', rating: 4, comment: 'Ich habe das Bike speziell wegen des halb-liegenden Modus gekauft und bin sehr zufrieden. Aufgrund meiner Rückenprobleme war normales aufrechtes Radfahren unangenehm. Der Aufbau dauerte allein etwa 40 Minuten und war gut machbar. Die Tablet-Halterung gefällt mir ebenfalls. Mein einziger Kritikpunkt ist die begrenzte Sattelverstellung. Insgesamt aber genau das richtige Gerät für meine Bedürfnisse.', date: 'Vor 1 Monat' },
      // { id: 4, name: 'Jonas P', avatar: 'JP', rating: 5, comment: 'Hochwertige Verarbeitung und gutes Preis-Leistungs-Verhältnis. Ich nutze es fast täglich und fühle mich fitter.', date: 'vor einer Woche' },
      // { id: 5, name: 'Claudia W', avatar: 'CM', rating: 5, comment: 'Ich war überrascht, wie stabil das Walking Pad ist. Es fühlt sich sicher an, auch wenn ich länger darauf trainiere.', date: 'vor einem Monat' }
    ]
  },
  Tretmann: {
     en: [
      { id: 6, name: 'Julia R.', avatar: 'J', rating: 4, comment: 'Setup took me about 25 minutes on my own, and folding it away afterward genuinely takes seconds, that was the deciding factor for our home office.', date: '3 days ago' },
      { id: 7, name: 'kanewilliam', avatar: 'K', rating: 3, comment: "Quiet enough to use during video calls, which is what I needed. The saddle isn't great after 40 minutes, so I added a cover.", date: '1 week ago' },
      { id: 8, name: 'Helga', avatar: 'H', rating: 4, comment: "Bought it for gentle daily movement after a knee issue. Getting on is a bit of a step up, but once I'm seated it's comfortable and calm.", date: '2 weeks ago' },
    ],
    de: [
      { id: 6, name: 'Julia R.', avatar: 'J', rating: 4, comment: 'Der Aufbau hat mich alleine etwa 25 Minuten gekostet, und das anschließende Zusammenfalten geht wirklich in Sekunden – das war für unser Homeoffice der ausschlaggebende Punkt.', date: 'vor 3 Tagen' },
      { id: 7, name: 'kanewilliam', avatar: 'K', rating: 3, comment: 'Leise genug für Videokonferenzen, was mir wichtig war. Der Sattel wird nach 40 Minuten etwas unbequem, deshalb habe ich mir einen Bezug zugelegt.', date: 'vor einer Woche' },
      { id: 8, name: 'Helga', avatar: 'H', rating: 4, comment: 'Ich habe es nach einem Knieproblem für sanfte tägliche Bewegung gekauft. Das Aufsteigen erfordert etwas Schwung, aber sobald ich sitze, ist es angenehm und ruhig.', date: 'vor 2 Wochen' },
    ]
  },
  vannect: {
     en: [
      { id: 10, name: 'Bhethel', avatar: 'B', rating: 4, comment: 'Bought this for the spare room after a knee scope. Low resistance settings meant I could start from almost nothing and build up slowly. Folds away in seconds, which matters with two kids running around the flat.', date: '3 days ago' },
      { id: 11, name: 'Jonas', avatar: 'J', rating: 2, comment: "One of the stabiliser feet was slightly bent when it arrived, so mine rocks a little even after tightening every bolt. It's fine for a light ride, but I wouldn't push hard on it.", date: '1 week ago' },
      { id: 12, name: 'Anke', avatar: 'A', rating: 4, comment: "We use it in the home office between calls. It's quiet enough that nobody on a video call notices, and the LCD is easy to read without reading glasses.", date: '2 weeks ago' }
    ],
    de: [
      { id: 10, name: 'Bhethel', avatar: 'B', rating: 4, comment: 'Ich habe es nach einer Knieoperation für das Gästezimmer angeschafft. Dank der niedrigen Widerstandsstufen konnte ich nahezu von null beginnen und mich langsam steigern. Es lässt sich in Sekunden zusammenklappen, was bei zwei Kindern in der Wohnung durchaus wichtig ist.', date: 'vor 3 Tagen' },
      { id: 11, name: 'Jonas', avatar: 'J', rating: 2, comment: 'Einer der Standfüße war bei der Lieferung leicht verbogen, weshalb das Gerät bei mir leicht wackelt – auch nach dem Festziehen sämtlicher Schrauben. Für eine leichte Trainingseinheit ist es in Ordnung, aber ich würde es nicht stark belasten.', date: 'vor einer Woche' },
      { id: 12, name: 'Anke', avatar: 'A', rating: 4, comment: 'Wir nutzen es im Homeoffice zwischen den Anrufen. Es ist leise genug, dass es in Videokonferenzen niemandem auffällt, und das LCD-Display lässt sich auch ohne Lesebrille gut ablesen.', date: 'vor 2 Wochen' }
    ]
  },
  merach4in1: {
      en: [
      { id: 13, name: 'Petra', avatar: 'P', rating: 4, comment: "Bought it for knee rehab after my physio recommended low-impact cycling. The recumbent position is genuinely comfortable, and folding it away means it doesn't dominate the living room. Wouldn't expect it to replace a proper gym bike, but for what I need, it's doing the job.", date: '4 days ago' },
      { id: 14, name: 'Karin', avatar: 'K', rating: 4, comment: "The seat is the best part, actually wide, doesn't dig in after a longer session. App connected on the first try and syncs fine to Google Fit. The console itself is basic, but I mostly watch something on my tablet anyway.", date: '1 week ago' },
      { id: 15, name: 'Tobias', avatar: 'T', rating: 2, comment: "I'm 188 cm, and the recumbent mode feels a bit tight even at maximum seat extension. Upright mode is fine for my height, though. Solid machine overall, just check the height range carefully before buying if you're tall.", date: '2 weeks ago' },
    ],
    de: [
      { id: 13, name: 'Petra', avatar: 'P', rating: 4, comment: 'Ich habe es auf Empfehlung meines Physiotherapeuten zur Kniereha angeschafft. Die liegende Position ist wirklich komfortabel, und da es sich zusammenklappen lässt, nimmt es im Wohnzimmer kaum Platz weg. Ein richtiges Fitnessstudio-Fahrrad kann es natürlich nicht ersetzen, aber für meinen Zweck erfüllt es seinen Job.', date: 'vor 4 Tagen' },
      { id: 14, name: 'Karin', avatar: 'K', rating: 4, comment: 'Der Sattel ist das Beste daran – wirklich breit und drückt auch nach längeren Einheiten nicht. Die App hat sich beim ersten Versuch verbunden und synchronisiert problemlos mit Google Fit. Die Konsole selbst ist schlicht, aber ich schaue ohnehin meistens etwas auf meinem Tablet.', date: 'vor einer Woche' },
      { id: 15, name: 'Tobias', avatar: 'T', rating: 2, comment: 'Ich bin 188 cm groß, und in der liegenden Position fühlt es sich selbst bei maximaler Sattelverstellung etwas eng an. Der aufrechte Modus passt für meine Körpergröße jedoch gut. Insgesamt ein solides Gerät – aber prüfen Sie die Reichweite der Höhenverstellung sorgfältig, bevor Sie kaufen, wenn Sie groß sind.', date: 'vor 2 Wochen' },
    ]
  },
  toputureErgometer: {
    en: [
      { id: 16, name: 'Sabine', avatar: 'S', rating: 3, comment: 'Flagged a squeak from the seat post appearing after roughly three weeks of regular use, though the resistance and overall stability held up fine otherwise.', date: '3 weeks ago' },
      { id: 17, name: 'Lukas', avatar: 'L', rating: 4, comment: 'A household with two riders of noticeably different heights, one around 1.80 m, the other closer to 1.60 m, both found a comfortable setup thanks to the seat and handlebar range.', date: '1 week ago' },
      { id: 18, name: 'Marta', avatar: 'M', rating: 3, comment: 'Switched from running because of a bad knee and found the magnetic brake stayed quiet even during longer sessions; the joint pain that running caused simply stopped.', date: '2 weeks ago' }
    ],
    de: [
      { id: 16, name: 'Sabine', avatar: 'S', rating: 3, comment: 'Sie berichtet von einem Quietschen am Sattelrohr, das nach etwa drei Wochen regelmäßiger Nutzung aufgetreten ist; Widerstand und allgemeine Stabilität seien davon jedoch nicht beeinträchtigt gewesen.', date: 'vor 3 Wochen' },
      { id: 17, name: 'Lukas', avatar: 'L', rating: 4, comment: 'In einem Haushalt mit zwei Nutzern sehr unterschiedlicher Körpergröße – einer rund 1,80 m, die andere knapp 1,60 m – fanden dank des verstellbaren Sattels und Lenkers beide eine komfortable Einstellung.', date: 'vor einer Woche' },
      { id: 18, name: 'Marta', avatar: 'M', rating: 3, comment: 'Nach einem Wechsel vom Laufen aufgrund von Knieproblemen stellte sie fest, dass die Magnetbremse selbst bei längeren Einheiten leise blieb; die Gelenkschmerzen, die das Laufen verursacht hatte, blieben schlichtweg aus.', date: 'vor 2 Wochen' }
    ]
  },
  wenoker: {
     en: [
      { id: 19, name: 'Butcher William', avatar: 'BW', rating: 4, comment: "Bought it after my physiotherapist suggested low-impact cardio for my knee rehab. Assembly took about 25 minutes, and the instructions were clearly drawn. It's whisper-quiet. I cycled at 6 am three days running without disturbing my partner in the next room. My only gripe: the seat is harder than it looks in photos. Bought a gel cover for about £10, and that fixed it.", date: '2 weeks ago' },
      { id: 20, name: 'Martin', avatar: 'M', rating: 3, comment: "Good bike for the money, no complaints about build quality after four months of near-daily use. The resistance knob is smooth, going from genuinely easy to a solid workout burn. My issue is the display; it cycles through stats one at a time, so I can't see speed and distance simultaneously. Small annoyance, but annoying enough to mention.", date: '4 months ago' },
      { id: 21, name: 'Meiling', avatar: 'ML', rating: 2, comment: "After about 14 months of regular use, the right pedal started to feel loose, and eventually I stopped using the bike over safety concerns. Customer service response was polite but slow. The first year was great, though, so I think it's a decent bike if you check the hardware bolts every few months. Would've rated it 4 stars at the 6-month mark.", date: '1 year ago' }
    ],
    de: [
      { id: 19, name: 'Butcher William', avatar: 'BW', rating: 4, comment: 'Ich habe das Fahrrad gekauft, nachdem mein Physiotherapeut mir gelenkschonendes Cardiotraining zur Rehabilitation meines Knies empfohlen hatte. Der Aufbau dauerte etwa 25 Minuten, und die Anleitung war klar verständlich. Das Fahrrad ist wirklich flüsterleise. Ich bin drei Tage hintereinander um 6 Uhr morgens gefahren, ohne meinen Partner im Nebenzimmer zu wecken. Mein einziger Kritikpunkt: Der Sattel ist härter, als er auf den Fotos aussieht. Ich habe einen Gel-Sattelbezug für etwa 10 £ gekauft – damit war das Problem gelöst.', date: 'vor 2 Wochen' },
      { id: 20, name: 'Martin', avatar: 'M', rating: 3, comment: 'Für diesen Preis ist das Fahrrad wirklich gut. Nach vier Monaten nahezu täglicher Nutzung habe ich nichts an der Verarbeitungsqualität auszusetzen. Der Widerstandsregler arbeitet gleichmäßig und ermöglicht einen fließenden Übergang von sehr leichtem Widerstand bis hin zu einem intensiven Training. Mein einziger Kritikpunkt betrifft das Display: Es zeigt die Trainingswerte nacheinander an, sodass Geschwindigkeit und Distanz nicht gleichzeitig sichtbar sind. Kein großes Problem, aber erwähnenswert.', date: 'vor 4 Monaten' },
      { id: 21, name: 'Meiling', avatar: 'ML', rating: 2, comment: 'Nach etwa 14 Monaten regelmäßiger Nutzung begann das rechte Pedal locker zu werden, sodass ich das Fahrrad aus Sicherheitsgründen schließlich nicht mehr benutzt habe. Der Kundenservice war freundlich, reagierte jedoch etwas langsam. Das erste Jahr verlief problemlos, daher halte ich das Fahrrad weiterhin für eine gute Wahl – vorausgesetzt, man kontrolliert alle paar Monate die Schrauben und Befestigungen. Nach sechs Monaten hätte ich problemlos vier Sterne vergeben.', date: 'vor einem Jahr' },
    ]
  },
 Toputure: {
  en: [
    {
      id: 22,
      name: 'Lena',
      avatar: 'L',
      rating: 3,
      comment: `Been using it most mornings before work for about six weeks now. Genuinely surprised by how quiet it is. My flat has thin walls, and I haven't had a single complaint. The seat could use more padding for longer sessions, but for 20–30-minute rides, it's fine.`,
      date: '3 weeks ago'
    },
    {
      id: 23,
      name: 'Mark',
      avatar: 'M',
      rating: 4,
      comment: `Solid build, and the resistance feels smooth rather than clicky, which I like. My main gripe is the heart rate reading on the handlebars; it jumps around during harder intervals. I wouldn't trust it for serious training, but for general cardio, it does the job.`,
      date: '1 week ago'
    },
    {
      id: 24,
      name: 'Sobiya',
      avatar: 'S',
      rating: 3,
      comment: `Three months of near-daily use, and it's held up well. Assembly took my partner and me about 45 minutes. The console is basic but readable, and I like that I'm not tied to an app or subscription just to see my stats.`,
      date: '2 weeks ago'
    }
  ],

  de: [
    {
      id: 22,
      name: 'Lena',
      avatar: 'L',
      rating: 3,
      comment: `Ich nutze es jetzt seit etwa sechs Wochen fast jeden Morgen vor der Arbeit. Ich bin ehrlich überrascht, wie leise es ist. Meine Wohnung hat dünne Wände, und ich hatte bisher keine einzige Beschwerde. Der Sitz könnte für längere Einheiten etwas mehr Polsterung vertragen, aber für Fahrten von 20–30 Minuten ist er völlig ausreichend.`,
      date: 'vor 3 Wochen'
    },
    {
      id: 23,
      name: 'Mark',
      avatar: 'M',
      rating: 4,
      comment: `Solide Verarbeitung, der Widerstand fühlt sich gleichmäßig statt ruckartig an, was mir gefällt. Mein größter Kritikpunkt ist die Herzfrequenzmessung an den Lenkersensoren; sie schwankt während intensiverer Intervalle. Für ernsthaftes Training würde ich ihr nicht vertrauen, aber für allgemeines Cardio erfüllt sie ihren Zweck.`,
      date: 'vor einer Woche'
    },
    {
      id: 24,
      name: 'Sobiya',
      avatar: 'S',
      rating: 3,
      comment: `Nach drei Monaten nahezu täglicher Nutzung hält es sich sehr gut. Der Aufbau hat bei meinem Partner und mir etwa 45 Minuten gedauert. Die Konsole ist einfach, aber gut ablesbar, und ich finde es gut, dass ich nicht an eine App oder ein Abonnement gebunden bin, nur um meine Werte zu sehen.`,
      date: 'vor 2 Wochen'
    }
  ]
},
  merach: {
     en: [
      { id: 25, name: 'Nadaliya', avatar: 'N', rating: 4, comment: "Quiet enough that I can ride before my partner wakes up, which was the whole reason I bought it. Wish the resistance went a bit higher once I got fitter, but for the price I'm not complaining.", date: '5 days ago' },
      { id: 26, name: 'Jonas', avatar: 'J', rating: 3, comment: 'Assembly took longer than the box promised, mostly because the instructions skip a couple of steps. Once it was together, though, it has been solid; my wife and I both use it, and the seat adjusts fine for both of us.', date: '1 week ago' },
      { id: 27, name: 'Claire', avatar: 'C', rating: 4, comment: "Bought this mainly for the dumbbell holder, and it's genuinely useful — I do a quick arm set between cycling intervals. Barely makes any noise, which matters in our apartment.", date: '2 weeks ago' }
    ],
    de: [
      { id: 25, name: 'Nadaliya', avatar: 'N', rating: 4, comment: 'Leise genug, um vor dem Aufwachen meines Partners zu trainieren – genau das war mein Kaufgrund. Ich wünschte, der Widerstand wäre etwas höher, seit ich fitter geworden bin, aber für den Preis gibt es nichts zu meckern.', date: 'vor 5 Tagen' },
      { id: 26, name: 'Jonas', avatar: 'J', rating: 3, comment: 'Der Aufbau hat länger gedauert als auf der Verpackung angegeben, hauptsächlich weil die Anleitung einige Schritte überspringt. Sobald alles zusammengebaut war, läuft das Gerät jedoch einwandfrei; meine Frau und ich nutzen es beide, und der Sattel lässt sich für uns beide gut einstellen.', date: 'vor einer Woche' },
      { id: 27, name: 'Claire', avatar: 'C', rating: 4, comment: 'Ich habe ihn hauptsächlich wegen der Hantelhalterung gekauft, und die ist wirklich praktisch – ich mache zwischen den Rad-Intervallen schnell eine Armübung. Das Gerät macht kaum Geräusche, was in unserer Wohnung wichtig ist.', date: 'vor 2 Wochen' },
    ]
  },
  dmasun: {
      en: [
      { id: 28, name: 'Anna K.', avatar: 'AK', rating: 3, comment: "Quiet enough that I can ride before work without waking my partner. Setup took about 25 minutes with the included tools, and the seat adjustment was straightforward.", date: '1 week ago' },
      { id: 29, name: 'Markus B', avatar: 'MB', rating: 3, comment: "Does the job for basic cardio, but I wish it synced with a training app. The seat needed an extra cushion after a few weeks of daily use.", date: '2 weeks ago' },
      { id: 30, name: 'Sabine R', avatar: 'SR', rating: 4, comment: "Sturdy enough for daily use, and I appreciate the tool kit that came with it. The resistance knob is easy to adjust mid-ride, though the display feels a bit basic.", date: '3 weeks ago' },
    ],
    de: [
      { id: 28, name: 'Anna K.', avatar: 'AK', rating: 3, comment: 'Leise genug, sodass ich vor der Arbeit fahren kann, ohne meinen Partner zu wecken. Der Aufbau dauerte mit dem mitgelieferten Werkzeug etwa 25 Minuten, und die Sitzeinstellung war unkompliziert.', date: 'vor 1 Woche' },
      { id: 29, name: 'Markus B.', avatar: 'MB', rating: 3, comment: 'Erfüllt seinen Zweck für grundlegendes Cardio, aber ich wünschte, es würde sich mit einer Trainings-App synchronisieren. Nach einigen Wochen täglicher Nutzung brauchte der Sitz ein zusätzliches Polster.', date: 'vor 2 Wochen' },
      { id: 30, name: 'Sabine R.', avatar: 'SR', rating: 4, comment: 'Stabil genug für den täglichen Gebrauch, und ich schätze das mitgelieferte Werkzeugset. Der Widerstandsregler lässt sich während der Fahrt leicht verstellen, allerdings wirkt das Display etwas schlicht.', date: 'vor 3 Wochen' },
    ]
  },
  sportstechSX175: {
     en: [
      { id: 1, name: 'Laura M', avatar: 'LM', rating: 4, comment: 'Really happy with this bike. Arrived quickly, assembly was easy — took me about 40 minutes alone. It is absolutely silent, which was my main concern living in a flat. Connects to the Sportstech app without any issue. Loses a star because I wish there was a cadence display, but for the price, it is excellent.', date: '1 week ago' },
      { id: 2, name: 'Marcus R', avatar: 'MR', rating: 4, comment: 'Solid build, smooth pedalling, and no annoying squeaks or rattles. The magnetic resistance feels well-balanced — not too easy, not brutally difficult. The app keeps me motivated with the virtual routes. Customer support was helpful when I had an assembly question. Would recommend to anyone starting.', date: '2 day ago' },
      { id: 3, name: 'Salma K', avatar: 'SK', rating: 4, comment: "Good quality overall and very easy to use. I use it daily for 30-minute sessions, and it holds up well. The reason I haven't given 5 stars is the app — you need a subscription to get the good content, which wasn't made totally clear before purchase. The bike itself, though, is really solid, and the call-and-response between app and hardware is smooth.", date: ' 1 month ago' },
      // { id: 4, name: 'Jonas P', avatar: 'JP', rating: 5, comment: 'High-quality build and great value for money. I use it almost daily and feel fitter.', date: 'a week ago' },
      // { id: 5, name: 'Claudia W', avatar: 'CW', rating: 5, comment: 'I was surprised by how stable the walking pad is. It feels secure even when I train on it for longer periods.', date: 'a month ago' }
    ],
    de: [
      { id: 1, name: 'Laura M', avatar: 'LM', rating: 4, comment: '„Ich bin wirklich zufrieden mit diesem Bike. Die Lieferung war schnell und der Aufbau einfach – allein etwa 40 Minuten. Es ist absolut leise, was für mich in einer Wohnung entscheidend war. Die Verbindung zur Sportstech-App funktioniert problemlos. Einen Stern Abzug gibt es, weil ich mir eine Trittfrequenzanzeige gewünscht hätte. Für den Preis aber hervorragend.“', date: 'vor einer Woche' },
      { id: 2, name: 'Marcus R', avatar: 'MR', rating: 4, comment: '„Solide Verarbeitung, geschmeidiges Pedalieren und keine störenden Geräusche oder Vibrationen. Der Magnetwiderstand fühlt sich ausgewogen an – weder zu leicht noch extrem schwer. Die App motiviert mich mit virtuellen Strecken. Der Kundensupport war bei einer Frage zum Aufbau sehr hilfreich. Würde ich Einsteigern definitiv empfehlen.“', date: 'vor 2 Wochen' },
      { id: 3, name: 'Salma K', avatar: 'SK', rating: 4, comment: '„Insgesamt gute Qualität und sehr einfach zu bedienen. Ich nutze das Bike täglich für 30-Minuten-Einheiten und es hält problemlos stand. Der einzige Kritikpunkt ist die App – für die guten Inhalte braucht man ein Abonnement, was vor dem Kauf nicht ganz klar war. Das Bike selbst ist aber wirklich solide.“', date: 'Vor 1 Monat' },
      // { id: 4, name: 'Jonas P', avatar: 'JP', rating: 5, comment: 'Hochwertige Verarbeitung und gutes Preis-Leistungs-Verhältnis. Ich nutze es fast täglich und fühle mich fitter.', date: 'vor einer Woche' },
      // { id: 5, name: 'Claudia W', avatar: 'CM', rating: 5, comment: 'Ich war überrascht, wie stabil das Walking Pad ist. Es fühlt sich sicher an, auch wenn ich länger darauf trainiere.', date: 'vor einem Monat' }
    ]
  },
};

// Explicit alias map for ambiguous or multiple slugs that should map
// to a specific feedbackData key. Keys are normalized the same way
// as `normalizeKey` below.
const aliasMap = {
  // Toputure route should map to `Toputure` key
  toputure: 'Toputure',
  // Variants that should map to the ergometer key
  toputureergometer: 'toputureErgometer',
  // toputure-ergometer: 'toputureErgometer',
};

const generateUserFeedback = (brandName, locale) => {
  const normalize = (k) => (k || '').toString().toLowerCase().replace(/[^a-z0-9]/g, '');
  const target = normalize(brandName);

  // check aliases first
  const aliasKey = aliasMap[target];
  if (aliasKey && feedbackData[aliasKey]) {
    return feedbackData[aliasKey][locale] || feedbackData[aliasKey].en || [];
  }

  // exact normalized key
  const exact = Object.keys(feedbackData).find((k) => normalize(k) === target);
  if (exact) return feedbackData[exact][locale] || feedbackData[exact].en || [];

  // fuzzy fallback: includes
  const fuzzy = Object.keys(feedbackData).find((k) => {
    const nk = normalize(k);
    return target.includes(nk) || nk.includes(target);
  });
  if (fuzzy) return feedbackData[fuzzy][locale] || feedbackData[fuzzy].en || [];

  return [];
};

const StarRating = ({ rating, locale }) => {
  const grade = getGermanGrade(rating, locale);

  return (
    <div className="flex items-center">
      <span
        className={`rounded-full px-2.5 py-1 text-xs font-semibold border ${grade.badgeClass}`}
        style={grade.badgeStyle}
      >
        Note {grade.note} ({grade.label})
      </span>
    </div>
  );
};

export default function UserFeedback({ brand, feedbackKey }) {
  const t = useTranslations('brands');
  const locale = useLocale();
  const [expandedComments, setExpandedComments] = useState(new Set());

  // Resolve feedbackData key by slug or brand name (normalize & fuzzy match)
  const normalizeKey = (k) => (k || '').toString().toLowerCase().replace(/[^a-z0-9]/g, '');
  const rawKey = feedbackKey ? feedbackKey : brand?.name;
  let actualKey = null;
  if (rawKey) {
    const target = normalizeKey(rawKey);
    const keys = Object.keys(feedbackData);
    // check alias map first
    if (aliasMap[target] && feedbackData[aliasMap[target]]) {
      actualKey = aliasMap[target];
    }
    // Prefer exact normalized key match next (Toputure -> Toputure)
    if (!actualKey) {
      actualKey = keys.find((k) => normalizeKey(k) === target);
    }
    if (!actualKey) {
      // Fallback to fuzzy includes if no exact match
      actualKey = keys.find((k) => {
        const nk = normalizeKey(k);
        return target.includes(nk) || nk.includes(target);
      });
    }
    // try {
    //   // Debugging aid: show what key was resolved at runtime
    //   // Remove this log after verification
    //   // eslint-disable-next-line no-console
    //   console.debug('UserFeedback lookup', { rawKey, target, actualKey });
    // } catch (e) {}
  }

  let userFeedback = [];
  if (actualKey) {
    const primary = feedbackData[actualKey][locale] || [];
    if (primary.length > 0) {
      userFeedback = primary;
    } else if (feedbackData[actualKey].en && feedbackData[actualKey].en.length > 0) {
      userFeedback = feedbackData[actualKey].en;
    } else {
      userFeedback = Object.keys(feedbackData[actualKey])
        .filter((l) => l !== locale)
        .flatMap((l) => feedbackData[actualKey][l] || []);
    }
  }

  // try {
  //   // eslint-disable-next-line no-console
  //   console.debug('UserFeedback result', { actualKey, userFeedbackCount: userFeedback.length });
  // } catch (e) {}

  const toggleExpanded = (commentId) => {
    const newExpanded = new Set(expandedComments);
    if (newExpanded.has(commentId)) {
      newExpanded.delete(commentId);
    } else {
      newExpanded.add(commentId);
    }
    setExpandedComments(newExpanded);
  };

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-primary-50 text-primary-700 text-xs font-semibold uppercase tracking-wider px-4 py-1.5 rounded-full mb-5">
            Reviews
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            {t('userFeedback')}
          </h2>
          <div className="divider-emerald mt-4"></div>
        </div>

        <div className="max-w-4xl mx-auto space-y-4">
          {userFeedback.map((feedback) => (
            <div key={feedback.id} className="bg-white border border-gray-100 rounded-2xl shadow-card hover:shadow-card-hover hover:border-primary-200 transition-all duration-300 overflow-hidden">
              <div className="p-4 sm:p-6">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 bg-primary-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-semibold text-sm">
                      {feedback.avatar}
                    </span>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-semibold text-gray-900 text-sm">
                        {feedback.name}
                      </h4>
                      <span className="text-xs text-gray-400 flex-shrink-0 ml-2">
                        {feedback.date}
                      </span>
                    </div>
                    <StarRating rating={feedback.rating} locale={locale} />
                  </div>
                </div>

                <p className="text-gray-600 leading-relaxed text-sm mt-4">
                  {feedback.comment}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
