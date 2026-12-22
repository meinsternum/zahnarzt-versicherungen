// Ordnung der Ratgeberseiten: nach Thema gruppiert, Berufsphase als Hinweis je Seite.
// (Patrick, 13.11.2026: gemischte Gruppen aus Phase und Produkt wirkten unstimmig.)
// Dieselbe Ordnung speist Ratgeber-Übersicht, Startseite und das Mega-Menü.
// Jedes Thema hat eine eigene Übersichtsseite unter /themen/<id> (16.11.2026): Startseite und Menü
// zeigen nur Themen und einige Fragen, damit sie bei vielen Unterseiten nicht überlaufen.
// Themen ohne sichtbare Seite werden nirgends angezeigt (keine toten Links).
export const themen = [
  { id: 'berufsunfaehigkeit', titel: 'Berufsunfähigkeit', icon: 'schild', beschreibung: 'Was das Versorgungswerk bei Berufsunfähigkeit zahlt, wann eine private BU sinnvoll ist und wie hoch die Rente sein sollte.' },
  { id: 'praxisausfall', titel: 'Praxisausfall', icon: 'uhr', beschreibung: 'Wann die Praxisausfallversicherung zahlt, wie du den Tagessatz bestimmst und wie sie sich vom Krankentagegeld abgrenzt.' },
  { id: 'praxisinhalt', titel: 'Praxisinhalt', icon: 'praxis', beschreibung: 'Was in der Inhaltsversicherung deiner Zahnarztpraxis versichert ist und wie Unterversicherung entsteht.' },
  { id: 'krankenversicherung', titel: 'Krankenversicherung', icon: 'puls', beschreibung: 'Wann du zwischen privater und gesetzlicher Krankenversicherung wählen kannst, was bei längerer Krankheit vom Einkommen bleibt und wie ein Krankentagegeld die Lücke schließt.' },
  { id: 'altersvorsorge', titel: 'Altersvorsorge', icon: 'sparen', beschreibung: 'Was das Versorgungswerk im Alter zahlt und wie du eine mögliche Rentenlücke berechnest.' },
  { id: 'berufshaftpflicht', titel: 'Berufshaftpflicht', icon: 'waage', beschreibung: 'Pflicht, Mindestsummen und worauf du im Vertrag deiner Berufshaftpflicht achtest.' },
  { id: 'rechtsschutz', titel: 'Rechtsschutz', icon: 'dokument', beschreibung: 'Welche Bausteine du brauchst, wo die Berufshaftpflicht zuständig ist und was bei Strafverfahren, KZV und Streit in der Praxis gilt.' },
  { id: 'cyber', titel: 'Cyberversicherung', icon: 'schloss', beschreibung: 'Was eine Cyberversicherung für deine Zahnarztpraxis leistet, was nach einem Angriff zu tun ist und welche IT-Sicherheit der Vertrag verlangt.' },
  { id: 'unfallversicherung', titel: 'Unfallversicherung', icon: 'pflaster', beschreibung: 'Was die private Unfallversicherung neben BU und Versorgungswerk leistet, wie du dich bei der BGW freiwillig versicherst und worauf es bei Gliedertaxe, Infektionen und Fristen ankommt.' },
] as const;

export type ThemaId = (typeof themen)[number]['id'];

export const themaJeSeite: Record<string, ThemaId> = {
  'berufsunfaehigkeit-versorgungswerk-zahnaerzt-innen': 'berufsunfaehigkeit',
  'berufsunfaehigkeit-zahnaerztin-berufsstart': 'berufsunfaehigkeit',
  'berufsunfaehigkeit-rentenhoehe-zahnaerzt-innen': 'berufsunfaehigkeit',
  'berufsunfaehigkeit-teilweise-zahnaerzt-innen': 'berufsunfaehigkeit',
  'altersvorsorge-versorgungswerk-im-alter-zahnaerzt-innen': 'altersvorsorge',
  'altersvorsorge-todesfall-versorgungswerk-depot-zahnaerzt-innen': 'altersvorsorge',
  'altersvorsorgedepot-foerderung-zahnaerzt-innen': 'altersvorsorge',
  'altersvorsorgedepot-neben-versorgungswerk-zahnaerzt-innen': 'altersvorsorge',
  'krankengeld-luecke-zahnaerzt-innen': 'krankenversicherung',
  'pkv-oder-gkv-wechsel-zahnaerzt-innen': 'krankenversicherung',
  'krankentagegeld-praxisinhaber-zahnaerzt-innen': 'krankenversicherung',
  'pkv-im-alter-beitraege-zahnaerzt-innen': 'krankenversicherung',
  'berufshaftpflicht-pflicht-mindestsumme-zahnaerzt-innen': 'berufshaftpflicht',
  'berufshaftpflicht-angestellt-assistenzzeit-zahnaerzt-innen': 'berufshaftpflicht',
  'berufshaftpflicht-implantologie-lachgas-sedierung-zahnaerzt-innen': 'berufshaftpflicht',
  'praxisinhalt-was-gehoert-hinein-zahnaerzt-innen': 'praxisinhalt',
  'praxisinhalt-versicherungssumme-unterversicherung-zahnaerzt-innen': 'praxisinhalt',
  'praxisausfall-wann-zahlt-karenzzeit-leistungsdauer-zahnaerzt-innen': 'praxisausfall',
  'praxisausfall-tagessatz-fixkosten-zahnaerzt-innen': 'praxisausfall',
  'praxisausfall-oder-krankentagegeld-zahnaerzt-innen': 'praxisausfall',
  'rechtsschutz-welche-bausteine-zahnaerzt-innen': 'rechtsschutz',
  'rechtsschutz-oder-berufshaftpflicht-zahnaerzt-innen': 'rechtsschutz',
  'rechtsschutz-strafverfahren-zahnaerzt-innen': 'rechtsschutz',
  'rechtsschutz-kzv-wirtschaftlichkeitspruefung-zahnaerzt-innen': 'rechtsschutz',
  'rechtsschutz-zahnarztpraxis-team-vermieter-vertraege': 'rechtsschutz',
  'rechtsschutz-praxisgruendung-uebernahme-bag-zahnaerzt-innen': 'rechtsschutz',
  'rechtsschutz-angestellte-zahnaerzt-innen': 'rechtsschutz',
  'rechtsschutz-kammer-berufsrecht-approbation-zahnaerzt-innen': 'rechtsschutz',
  'rechtsschutz-wartezeit-wechsel-nachhaftung-zahnaerzt-innen': 'rechtsschutz',
  'cyberversicherung-zahnarztpraxis-braucht-man-das': 'cyber',
  'cyber-hackerangriff-zahnarztpraxis-erste-schritte-meldepflicht': 'cyber',
  'cyber-obliegenheiten-it-sicherheitsrichtlinie-zahnarztpraxis': 'cyber',
  'cyber-was-zahlt-nicht-loesegeld-bussgeld-zahnarztpraxis': 'cyber',
  'cyber-datenleck-haftung-patienten-zahnarztpraxis': 'cyber',
  'cyber-betriebsunterbrechung-zahnarztpraxis-praxisausfall': 'cyber',
  'unfallversicherung-zahnaerzt-innen-braucht-man-das': 'unfallversicherung',
  'unfallversicherung-bgw-freiwillig-praxisinhaber-zahnaerzt-innen': 'unfallversicherung',
  'unfallversicherung-gliedertaxe-hand-finger-zahnaerzt-innen': 'unfallversicherung',
  'unfallversicherung-nadelstich-infektion-zahnaerzt-innen': 'unfallversicherung',
  'unfallversicherung-fristen-invaliditaet-zahnaerzt-innen': 'unfallversicherung',
};

// Kurze Bezeichnung je Seite für das Menü (Entwurf zur Freigabe, 14.11.2026).
// Fehlt ein Eintrag, zeigt das Menü den Seitentitel.
export const menueTitel: Record<string, string> = {
  'berufsunfaehigkeit-versorgungswerk-zahnaerzt-innen': 'Reicht die BU-Rente des Versorgungswerks?',
  'berufsunfaehigkeit-zahnaerztin-berufsstart': 'Wann eine BU abschließen?',
  'berufsunfaehigkeit-rentenhoehe-zahnaerzt-innen': 'Wie hoch sollte die BU-Rente sein?',
  'berufsunfaehigkeit-teilweise-zahnaerzt-innen': 'Nur noch teilweise arbeiten können',
  'altersvorsorge-versorgungswerk-im-alter-zahnaerzt-innen': 'Reicht das Versorgungswerk im Alter?',
  'altersvorsorge-todesfall-versorgungswerk-depot-zahnaerzt-innen': 'Todesfall: Was bekommen Hinterbliebene?',
  'altersvorsorgedepot-foerderung-zahnaerzt-innen': 'Bekomme ich die Depot-Förderung?',
  'altersvorsorgedepot-neben-versorgungswerk-zahnaerzt-innen': 'Depot neben dem Versorgungswerk',
  'krankengeld-luecke-zahnaerzt-innen': 'Krankengeld-Lücke für Angestellte',
  'pkv-oder-gkv-wechsel-zahnaerzt-innen': 'PKV oder GKV: Wann kann ich wechseln?',
  'krankentagegeld-praxisinhaber-zahnaerzt-innen': 'Krankentagegeld mit eigener Praxis',
  'pkv-im-alter-beitraege-zahnaerzt-innen': 'Wird die PKV im Alter zu teuer?',
  'berufshaftpflicht-pflicht-mindestsumme-zahnaerzt-innen': 'Pflicht und Mindestsumme',
  'berufshaftpflicht-angestellt-assistenzzeit-zahnaerzt-innen': 'Angestellt oder Assistenzzeit',
  'berufshaftpflicht-implantologie-lachgas-sedierung-zahnaerzt-innen': 'Implantate, Lachgas, Laser',
  'praxisinhalt-was-gehoert-hinein-zahnaerzt-innen': 'Was gehört hinein?',
  'praxisinhalt-versicherungssumme-unterversicherung-zahnaerzt-innen': 'Versicherungssumme und Unterversicherung',
  'praxisausfall-wann-zahlt-karenzzeit-leistungsdauer-zahnaerzt-innen': 'Wann zahlt sie? Karenzzeit',
  'praxisausfall-tagessatz-fixkosten-zahnaerzt-innen': 'Tagessatz aus den Fixkosten',
  'praxisausfall-oder-krankentagegeld-zahnaerzt-innen': 'Praxisausfall oder Krankentagegeld?',
  'rechtsschutz-welche-bausteine-zahnaerzt-innen': 'Welche Bausteine brauche ich?',
  'rechtsschutz-oder-berufshaftpflicht-zahnaerzt-innen': 'Rechtsschutz oder Berufshaftpflicht?',
  'rechtsschutz-strafverfahren-zahnaerzt-innen': 'Strafverfahren und Spezial-Straf-Rechtsschutz',
  'rechtsschutz-kzv-wirtschaftlichkeitspruefung-zahnaerzt-innen': 'Streit mit der KZV: Prüfung, Regress, Zulassung',
  'rechtsschutz-zahnarztpraxis-team-vermieter-vertraege': 'Streit mit Team, Vermieter, Lieferanten',
  'rechtsschutz-praxisgruendung-uebernahme-bag-zahnaerzt-innen': 'Gründung, Übernahme, BAG',
  'rechtsschutz-angestellte-zahnaerzt-innen': 'Rechtsschutz für Angestellte',
  'rechtsschutz-kammer-berufsrecht-approbation-zahnaerzt-innen': 'Kammer, Berufsgericht, Approbation',
  'rechtsschutz-wartezeit-wechsel-nachhaftung-zahnaerzt-innen': 'Wartezeit, Wechsel, Nachhaftung',
  'cyberversicherung-zahnarztpraxis-braucht-man-das': 'Braucht meine Praxis eine Cyberversicherung?',
  'cyber-hackerangriff-zahnarztpraxis-erste-schritte-meldepflicht': 'Hackerangriff: erste Schritte und Meldepflicht',
  'cyber-obliegenheiten-it-sicherheitsrichtlinie-zahnarztpraxis': 'Welche IT-Sicherheit verlangt der Vertrag?',
  'cyber-was-zahlt-nicht-loesegeld-bussgeld-zahnarztpraxis': 'Wann zahlt sie nicht? Lösegeld, Bußgeld, TI',
  'cyber-datenleck-haftung-patienten-zahnarztpraxis': 'Datenleck: Ansprüche von Patient*innen',
  'cyber-betriebsunterbrechung-zahnarztpraxis-praxisausfall': 'Praxis steht still: Wer zahlt den Ausfall?',
  'unfallversicherung-zahnaerzt-innen-braucht-man-das': 'Brauche ich eine Unfallversicherung?',
  'unfallversicherung-bgw-freiwillig-praxisinhaber-zahnaerzt-innen': 'BGW: freiwillig versichern mit eigener Praxis',
  'unfallversicherung-gliedertaxe-hand-finger-zahnaerzt-innen': 'Gliedertaxe: Hand und Finger',
  'unfallversicherung-nadelstich-infektion-zahnaerzt-innen': 'Nadelstich und Infektion',
  'unfallversicherung-fristen-invaliditaet-zahnaerzt-innen': 'Unfall passiert: Welche Fristen gelten?',
};

// Berufsphase je Seite (Kennzeichnung auf der Karte).
export const phaseJeSeite: Record<string, string> = {
  'berufsunfaehigkeit-zahnaerztin-berufsstart': 'Studium und Berufsstart',
  'krankengeld-luecke-zahnaerzt-innen': 'Angestellt',
  'pkv-oder-gkv-wechsel-zahnaerzt-innen': 'Berufsstart, Anstellung und Praxisgründung',
  'krankentagegeld-praxisinhaber-zahnaerzt-innen': 'Praxisgründung und eigene Praxis',
  'pkv-im-alter-beitraege-zahnaerzt-innen': 'Jede Berufsphase',
  'berufshaftpflicht-pflicht-mindestsumme-zahnaerzt-innen': 'Jede Berufsphase',
  'berufshaftpflicht-angestellt-assistenzzeit-zahnaerzt-innen': 'Angestellt',
  'berufshaftpflicht-implantologie-lachgas-sedierung-zahnaerzt-innen': 'Praxisgründung und eigene Praxis',
  'praxisinhalt-was-gehoert-hinein-zahnaerzt-innen': 'Praxisgründung und eigene Praxis',
  'praxisinhalt-versicherungssumme-unterversicherung-zahnaerzt-innen': 'Praxisgründung und eigene Praxis',
  'praxisausfall-wann-zahlt-karenzzeit-leistungsdauer-zahnaerzt-innen': 'Praxisgründung und eigene Praxis',
  'praxisausfall-tagessatz-fixkosten-zahnaerzt-innen': 'Praxisgründung und eigene Praxis',
  'praxisausfall-oder-krankentagegeld-zahnaerzt-innen': 'Praxisgründung und eigene Praxis',
  'rechtsschutz-welche-bausteine-zahnaerzt-innen': 'Jede Berufsphase',
  'rechtsschutz-oder-berufshaftpflicht-zahnaerzt-innen': 'Jede Berufsphase',
  'rechtsschutz-strafverfahren-zahnaerzt-innen': 'Jede Berufsphase',
  'rechtsschutz-kzv-wirtschaftlichkeitspruefung-zahnaerzt-innen': 'Praxisgründung und eigene Praxis',
  'rechtsschutz-zahnarztpraxis-team-vermieter-vertraege': 'Praxisgründung und eigene Praxis',
  'rechtsschutz-praxisgruendung-uebernahme-bag-zahnaerzt-innen': 'Praxisgründung und eigene Praxis',
  'rechtsschutz-angestellte-zahnaerzt-innen': 'Angestellt',
  'altersvorsorgedepot-foerderung-zahnaerzt-innen': 'Anstellung und eigene Praxis',
  'altersvorsorgedepot-neben-versorgungswerk-zahnaerzt-innen': 'Anstellung und eigene Praxis',
  'rechtsschutz-kammer-berufsrecht-approbation-zahnaerzt-innen': 'Jede Berufsphase',
  'rechtsschutz-wartezeit-wechsel-nachhaftung-zahnaerzt-innen': 'Jede Berufsphase',
  'cyberversicherung-zahnarztpraxis-braucht-man-das': 'Praxisgründung und eigene Praxis',
  'cyber-hackerangriff-zahnarztpraxis-erste-schritte-meldepflicht': 'Praxisgründung und eigene Praxis',
  'cyber-obliegenheiten-it-sicherheitsrichtlinie-zahnarztpraxis': 'Praxisgründung und eigene Praxis',
  'cyber-was-zahlt-nicht-loesegeld-bussgeld-zahnarztpraxis': 'Praxisgründung und eigene Praxis',
  'cyber-datenleck-haftung-patienten-zahnarztpraxis': 'Praxisgründung und eigene Praxis',
  'cyber-betriebsunterbrechung-zahnarztpraxis-praxisausfall': 'Praxisgründung und eigene Praxis',
  'unfallversicherung-zahnaerzt-innen-braucht-man-das': 'Jede Berufsphase',
  'unfallversicherung-bgw-freiwillig-praxisinhaber-zahnaerzt-innen': 'Praxisgründung und eigene Praxis',
  'unfallversicherung-gliedertaxe-hand-finger-zahnaerzt-innen': 'Jede Berufsphase',
  'unfallversicherung-nadelstich-infektion-zahnaerzt-innen': 'Jede Berufsphase',
  'unfallversicherung-fristen-invaliditaet-zahnaerzt-innen': 'Jede Berufsphase',
};

export function gruppiere<T extends { id: string }>(seiten: T[]) {
  return themen
    .map((t) => ({ ...t, seiten: seiten.filter((s) => (themaJeSeite[s.id] ?? 'berufsunfaehigkeit') === t.id) }))
    .filter((t) => t.seiten.length > 0);
}

export const themenPfad = (id: string) => `/themen/${id}`;
export const themaVon = (seitenId: string) => themen.find((t) => t.id === (themaJeSeite[seitenId] ?? 'berufsunfaehigkeit'))!;
