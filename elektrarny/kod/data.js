// Dva dny: naměřená data ČEPS, a. s. (služba CepsData, staženo 27. 12. 2026), hodinové průměry v MW. Podrobnosti v zdroje.md.
// spotreba = zatížení sítě bez čerpání, slunce = výroba slunečních elektráren,
// cerpani a vyroba = všechny přečerpávací elektrárny v Česku dohromady.
export const DNY = {
  duben: {
    popis: '22. dubna 2026',
    spotreba: [6915, 6930, 6798, 6787, 6976, 7546, 8535, 9124, 9326, 9502, 9300, 9319, 9177, 9093, 8691, 8466, 8218, 7968, 7842, 8026, 8196, 7761, 7475, 7055],
    slunce: [0, 0, 0, 0, 0, 42, 155, 704, 1645, 2500, 3026, 3270, 3373, 3337, 3124, 2715, 2094, 1406, 554, 124, 38, 0, 0, 0],
    cerpani: [0, 0, 37, 13, 0, 0, 0, 0, 0, 0, 39, 718, 1055, 1103, 1094, 1085, 1019, 123, 0, 0, 0, 0, 0, 0],
    vyroba: [0, 0, 0, 0, 0, 237, 449, 490, 366, 20, 0, 0, 0, 0, 0, 0, 0, 0, 44, 772, 813, 775, 686, 252],
  },
  leden: {
    popis: '21. ledna 2026',
    spotreba: [9050, 9098, 9019, 9009, 9248, 9867, 10944, 11569, 11738, 11849, 11837, 11711, 11700, 11568, 11185, 10951, 10963, 11194, 11138, 11075, 10712, 10257, 9873, 9403],
    slunce: [0, 0, 0, 0, 0, 0, 0, 24, 187, 637, 1118, 1457, 1622, 1468, 1036, 413, 57, 9, 0, 0, 0, 0, 0, 0],
    cerpani: [254, 371, 609, 1100, 704, 141, 0, 0, 0, 0, 0, 660, 877, 820, 226, 0, 0, 0, 0, 0, 0, 0, 0, 30],
    vyroba: [0, 0, 0, 0, 0, 0, 1, 726, 831, 217, 0, 0, 0, 0, 0, 115, 693, 783, 293, 183, 0, 0, 0, 0],
  },
};

// Kolik elektřiny vyrobily elektrárny v Česku za rok 2025 (GWh), Český statistický úřad, tabulka ENE01T01.
export const ROK = 2025;
export const VYROBA = [
  { co: 'tepelne', jmeno: 'tepelné', cim: 'uhlí, plyn, biomasa', gwh: 36603 },
  { co: 'jaderne', jmeno: 'jaderné', cim: 'Dukovany a Temelín', gwh: 32067 },
  { co: 'slunecni', jmeno: 'sluneční', gwh: 4375 },
  { co: 'vodni', jmeno: 'vodní', gwh: 2657 },
  { co: 'vetrne', jmeno: 'větrné', gwh: 666 },
];
