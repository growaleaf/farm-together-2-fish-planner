const FISH = [
  {
    "name": "Clownfish",
    "fishFamily": "Clownfish",
    "timeToMature": "2 seasons (34 min)",
    "timeToMatureMinutes": 34,
    "farmLevel": 1,
    "costPerTile": 160,
    "baseHarvestCoins": 18,
    "baseHarvestXp": 2,
    "resource": "1 Small Fish",
    "requires": null,
    "coinsPerCostDerived": 0.1125,
    "coinsPerMinuteDerived": 0.5294
  },
  {
    "name": "Amber Clownfish",
    "fishFamily": "Clownfish",
    "timeToMature": "2 seasons (34 min)",
    "timeToMatureMinutes": 34,
    "farmLevel": 7,
    "costPerTile": 580,
    "baseHarvestCoins": 45,
    "baseHarvestXp": 4,
    "resource": "1 Small Fish",
    "requires": [
      "Clownfish Lv. 5"
    ],
    "coinsPerCostDerived": 0.0776,
    "coinsPerMinuteDerived": 1.3235
  },
  {
    "name": "Ebony Clownfish",
    "fishFamily": "Clownfish",
    "timeToMature": "2 seasons (34 min)",
    "timeToMatureMinutes": 34,
    "farmLevel": 19,
    "costPerTile": 2000,
    "baseHarvestCoins": 85,
    "baseHarvestXp": 6,
    "resource": "1 Small Fish",
    "requires": [
      "Clownfish Lv. 10",
      "Amber Clownfish Lv. 5"
    ],
    "coinsPerCostDerived": 0.0425,
    "coinsPerMinuteDerived": 2.5
  },
  {
    "name": "Surgeonfish",
    "fishFamily": "Surgeonfish",
    "timeToMature": "3 seasons (51 min)",
    "timeToMatureMinutes": 51,
    "farmLevel": 21,
    "costPerTile": 2285,
    "baseHarvestCoins": 120,
    "baseHarvestXp": 8,
    "resource": "1 Small Fish",
    "requires": null,
    "coinsPerCostDerived": 0.0525,
    "coinsPerMinuteDerived": 2.3529
  },
  {
    "name": "Platinum Surgeonfish",
    "fishFamily": "Surgeonfish",
    "timeToMature": "3 seasons (51 min)",
    "timeToMatureMinutes": 51,
    "farmLevel": 35,
    "costPerTile": 4680,
    "baseHarvestCoins": 170,
    "baseHarvestXp": 10,
    "resource": "1 Small Fish",
    "requires": [
      "Surgeonfish Lv. 6"
    ],
    "coinsPerCostDerived": 0.0363,
    "coinsPerMinuteDerived": 3.3333
  },
  {
    "name": "Bronze Surgeonfish",
    "fishFamily": "Surgeonfish",
    "timeToMature": "3 seasons (51 min)",
    "timeToMatureMinutes": 51,
    "farmLevel": 50,
    "costPerTile": 7825,
    "baseHarvestCoins": 215,
    "baseHarvestXp": 12,
    "resource": "1 Small Fish",
    "requires": [
      "Surgeonfish Lv. 12",
      "Platinum Surgeonfish Lv. 6"
    ],
    "coinsPerCostDerived": 0.0275,
    "coinsPerMinuteDerived": 4.2157
  },
  {
    "name": "Sardine",
    "fishFamily": "Sardine",
    "timeToMature": "4 seasons (1 hr 8 min)",
    "timeToMatureMinutes": null,
    "farmLevel": 36,
    "costPerTile": 4875,
    "baseHarvestCoins": 240,
    "baseHarvestXp": 12,
    "resource": "1 Small Fish",
    "requires": null,
    "coinsPerCostDerived": 0.0492,
    "coinsPerMinuteDerived": null
  },
  {
    "name": "Pacific Sardinella",
    "fishFamily": "Sardine",
    "timeToMature": "3 seasons (51 min)",
    "timeToMatureMinutes": 51,
    "farmLevel": 58,
    "costPerTile": 9750,
    "baseHarvestCoins": 280,
    "baseHarvestXp": 13,
    "resource": "1 Small Fish",
    "requires": [
      "Sardine Lv. 20"
    ],
    "coinsPerCostDerived": 0.0287,
    "coinsPerMinuteDerived": 5.4902
  },
  {
    "name": "White Sardine",
    "fishFamily": "Sardine",
    "timeToMature": "2 seasons (34 min)",
    "timeToMatureMinutes": 34,
    "farmLevel": 86,
    "costPerTile": 17350,
    "baseHarvestCoins": 290,
    "baseHarvestXp": 12,
    "resource": "1 Small Fish",
    "requires": [
      "Sardine Lv. 40",
      "Pacific Sardinella Lv. 20"
    ],
    "coinsPerCostDerived": 0.0167,
    "coinsPerMinuteDerived": 8.5294
  },
  {
    "name": "Pike Piranha",
    "fishFamily": "Piranha",
    "timeToMature": "2 seasons (34 min)",
    "timeToMatureMinutes": 34,
    "farmLevel": 160,
    "costPerTile": 43500,
    "baseHarvestCoins": 450,
    "baseHarvestXp": 16,
    "resource": "1 Small Fish",
    "requires": null,
    "coinsPerCostDerived": 0.0103,
    "coinsPerMinuteDerived": 13.2353
  },
  {
    "name": "Red-Bellied Piranha",
    "fishFamily": "Piranha",
    "timeToMature": "3 seasons (51 min)",
    "timeToMatureMinutes": 51,
    "farmLevel": 185,
    "costPerTile": 54000,
    "baseHarvestCoins": 630,
    "baseHarvestXp": 22,
    "resource": "1 Small Fish",
    "requires": [
      "Pike Piranha Lv. 25"
    ],
    "coinsPerCostDerived": 0.0117,
    "coinsPerMinuteDerived": 12.3529
  },
  {
    "name": "Black Piranha",
    "fishFamily": "Piranha",
    "timeToMature": "3 seasons (51 min)",
    "timeToMatureMinutes": 51,
    "farmLevel": 210,
    "costPerTile": 65000,
    "baseHarvestCoins": 700,
    "baseHarvestXp": 24,
    "resource": "1 Small Fish",
    "requires": [
      "Pike Piranha Lv. 50",
      "Red-Bellied Piranha Lv. 25"
    ],
    "coinsPerCostDerived": 0.0108,
    "coinsPerMinuteDerived": 13.7255
  },
  {
    "name": "San Francisco Piranha",
    "fishFamily": "Piranha",
    "timeToMature": "2 seasons (34 min)",
    "timeToMatureMinutes": 34,
    "farmLevel": 235,
    "costPerTile": 77000,
    "baseHarvestCoins": 600,
    "baseHarvestXp": 20,
    "resource": "1 Small Fish",
    "requires": [
      "Pike Piranha Lv. 75",
      "Red-Bellied Piranha Lv. 50",
      "Black Piranha Lv. 25"
    ],
    "coinsPerCostDerived": 0.0078,
    "coinsPerMinuteDerived": 17.6471
  },
  {
    "name": "Leucistic Axolotl",
    "fishFamily": "Axolotl",
    "timeToMature": "4 seasons (1 hr 8 min)",
    "timeToMatureMinutes": null,
    "farmLevel": 200,
    "costPerTile": 60500,
    "baseHarvestCoins": 800,
    "baseHarvestXp": 28,
    "resource": "1 Small Fish",
    "requires": null,
    "coinsPerCostDerived": 0.0132,
    "coinsPerMinuteDerived": null
  },
  {
    "name": "Wild Axolotl",
    "fishFamily": "Axolotl",
    "timeToMature": "6 seasons (1 hr 42 min)",
    "timeToMatureMinutes": null,
    "farmLevel": 225,
    "costPerTile": 72000,
    "baseHarvestCoins": 1100,
    "baseHarvestXp": 38,
    "resource": "1 Small Fish",
    "requires": [
      "Leucistic Axolotl Lv. 20"
    ],
    "coinsPerCostDerived": 0.0153,
    "coinsPerMinuteDerived": null
  },
  {
    "name": "Melanoid Axolotl",
    "fishFamily": "Axolotl",
    "timeToMature": "4 seasons (1 hr 8 min)",
    "timeToMatureMinutes": null,
    "farmLevel": 250,
    "costPerTile": 84500,
    "baseHarvestCoins": 925,
    "baseHarvestXp": 32,
    "resource": "1 Small Fish",
    "requires": [
      "Leucistic Axolotl Lv. 40",
      "Wild Axolotl Lv. 20"
    ],
    "coinsPerCostDerived": 0.0109,
    "coinsPerMinuteDerived": null
  },
  {
    "name": "Copper Axolotl",
    "fishFamily": "Axolotl",
    "timeToMature": "5 seasons (1 hr 25 min)",
    "timeToMatureMinutes": null,
    "farmLevel": 275,
    "costPerTile": 100000,
    "baseHarvestCoins": 1125,
    "baseHarvestXp": 38,
    "resource": "1 Small Fish",
    "requires": [
      "Leucistic Axolotl Lv. 60",
      "Wild Axolotl Lv. 40",
      "Melanoid Axolotl Lv. 20"
    ],
    "coinsPerCostDerived": 0.0112,
    "coinsPerMinuteDerived": null
  },
  {
    "name": "Salmon",
    "fishFamily": "Salmon",
    "timeToMature": "6 seasons (1 hr 42 min)",
    "timeToMatureMinutes": null,
    "farmLevel": 6,
    "costPerTile": 490,
    "baseHarvestCoins": 85,
    "baseHarvestXp": 7,
    "resource": "1 Medium Fish",
    "requires": null,
    "coinsPerCostDerived": 0.1735,
    "coinsPerMinuteDerived": null
  },
  {
    "name": "Crimson Salmon",
    "fishFamily": "Salmon",
    "timeToMature": "6 seasons (1 hr 42 min)",
    "timeToMatureMinutes": null,
    "farmLevel": 11,
    "costPerTile": 980,
    "baseHarvestCoins": 125,
    "baseHarvestXp": 9,
    "resource": "1 Medium Fish",
    "requires": [
      "Salmon Lv. 5"
    ],
    "coinsPerCostDerived": 0.1276,
    "coinsPerMinuteDerived": null
  },
  {
    "name": "Viridian Salmon",
    "fishFamily": "Salmon",
    "timeToMature": "6 seasons (1 hr 42 min)",
    "timeToMatureMinutes": null,
    "farmLevel": 20,
    "costPerTile": 2140,
    "baseHarvestCoins": 180,
    "baseHarvestXp": 11,
    "resource": "1 Medium Fish",
    "requires": [
      "Salmon Lv. 10",
      "Crimson Salmon Lv. 5"
    ],
    "coinsPerCostDerived": 0.0841,
    "coinsPerMinuteDerived": null
  },
  {
    "name": "Trout",
    "fishFamily": "Trout",
    "timeToMature": "8 seasons (2 hr 16 min)",
    "timeToMatureMinutes": null,
    "farmLevel": 18,
    "costPerTile": 1850,
    "baseHarvestCoins": 215,
    "baseHarvestXp": 13,
    "resource": "1 Medium Fish",
    "requires": null,
    "coinsPerCostDerived": 0.1162,
    "coinsPerMinuteDerived": null
  },
  {
    "name": "Coral Trout",
    "fishFamily": "Trout",
    "timeToMature": "8 seasons (2 hr 16 min)",
    "timeToMatureMinutes": null,
    "farmLevel": 27,
    "costPerTile": 3250,
    "baseHarvestCoins": 280,
    "baseHarvestXp": 16,
    "resource": "1 Medium Fish",
    "requires": [
      "Trout Lv. 8"
    ],
    "coinsPerCostDerived": 0.0862,
    "coinsPerMinuteDerived": null
  },
  {
    "name": "Brass Trout",
    "fishFamily": "Trout",
    "timeToMature": "8 seasons (2 hr 16 min)",
    "timeToMatureMinutes": null,
    "farmLevel": 43,
    "costPerTile": 6300,
    "baseHarvestCoins": 380,
    "baseHarvestXp": 20,
    "resource": "1 Medium Fish",
    "requires": [
      "Trout Lv. 16",
      "Coral Trout Lv. 8"
    ],
    "coinsPerCostDerived": 0.0603,
    "coinsPerMinuteDerived": null
  },
  {
    "name": "Blowfish",
    "fishFamily": "Blowfish",
    "timeToMature": "7 seasons (1 hr 59 min)",
    "timeToMatureMinutes": null,
    "farmLevel": 10,
    "costPerTile": 875,
    "baseHarvestCoins": 130,
    "baseHarvestXp": 9,
    "resource": "1 Medium Fish",
    "requires": null,
    "coinsPerCostDerived": 0.1486,
    "coinsPerMinuteDerived": null
  },
  {
    "name": "Cocoa Blowfish",
    "fishFamily": "Blowfish",
    "timeToMature": "7 seasons (1 hr 59 min)",
    "timeToMatureMinutes": null,
    "farmLevel": 22,
    "costPerTile": 2440,
    "baseHarvestCoins": 220,
    "baseHarvestXp": 13,
    "resource": "1 Medium Fish",
    "requires": [
      "Blowfish Lv. 10"
    ],
    "coinsPerCostDerived": 0.0902,
    "coinsPerMinuteDerived": null
  },
  {
    "name": "Cerulean Blowfish",
    "fishFamily": "Blowfish",
    "timeToMature": "7 seasons (1 hr 59 min)",
    "timeToMatureMinutes": null,
    "farmLevel": 38,
    "costPerTile": 5250,
    "baseHarvestCoins": 320,
    "baseHarvestXp": 17,
    "resource": "1 Medium Fish",
    "requires": [
      "Blowfish Lv. 12",
      "Cocoa Blowfish Lv. 6"
    ],
    "coinsPerCostDerived": 0.061,
    "coinsPerMinuteDerived": null
  },
  {
    "name": "Slinger Seabream",
    "fishFamily": "Seabream",
    "timeToMature": "5 seasons (1 hr 25 min)",
    "timeToMatureMinutes": null,
    "farmLevel": 52,
    "costPerTile": 8300,
    "baseHarvestCoins": 315,
    "baseHarvestXp": 16,
    "resource": "1 Medium Fish",
    "requires": null,
    "coinsPerCostDerived": 0.038,
    "coinsPerMinuteDerived": null
  },
  {
    "name": "Hottentot Seabream",
    "fishFamily": "Seabream",
    "timeToMature": "7 seasons (1 hr 59 min)",
    "timeToMatureMinutes": null,
    "farmLevel": 77,
    "costPerTile": 14750,
    "baseHarvestCoins": 520,
    "baseHarvestXp": 24,
    "resource": "1 Medium Fish",
    "requires": [
      "Slinger Seabream Lv. 20"
    ],
    "coinsPerCostDerived": 0.0353,
    "coinsPerMinuteDerived": null
  },
  {
    "name": "Seventyfour Seabream",
    "fishFamily": "Seabream",
    "timeToMature": "9 seasons (2 hr 33 min)",
    "timeToMatureMinutes": null,
    "farmLevel": 108,
    "costPerTile": 24250,
    "baseHarvestCoins": 775,
    "baseHarvestXp": 33,
    "resource": "1 Medium Fish",
    "requires": [
      "Slinger Seabream Lv. 50",
      "Hottentot Seabream Lv. 20"
    ],
    "coinsPerCostDerived": 0.032,
    "coinsPerMinuteDerived": null
  },
  {
    "name": "Silver Hake",
    "fishFamily": "Hake",
    "timeToMature": "24 seasons (6 hr 48 min)",
    "timeToMatureMinutes": null,
    "farmLevel": 64,
    "costPerTile": 11250,
    "baseHarvestCoins": 1050,
    "baseHarvestXp": 46,
    "resource": "1 Medium Fish",
    "requires": null,
    "coinsPerCostDerived": 0.0933,
    "coinsPerMinuteDerived": null
  },
  {
    "name": "Toothfish",
    "fishFamily": "Hake",
    "timeToMature": "26 seasons (7 hr 22 min)",
    "timeToMatureMinutes": null,
    "farmLevel": 79,
    "costPerTile": 15275,
    "baseHarvestCoins": 1280,
    "baseHarvestXp": 54,
    "resource": "1 Medium Fish",
    "requires": [
      "Silver Hake Lv. 25"
    ],
    "coinsPerCostDerived": 0.0838,
    "coinsPerMinuteDerived": null
  },
  {
    "name": "Pacific Hake",
    "fishFamily": "Hake",
    "timeToMature": "28 seasons (7 hr 56 min)",
    "timeToMatureMinutes": null,
    "farmLevel": 95,
    "costPerTile": 20000,
    "baseHarvestCoins": 1520,
    "baseHarvestXp": 60,
    "resource": "1 Medium Fish",
    "requires": [
      "Silver Hake Lv. 50",
      "Toothfish Lv. 25"
    ],
    "coinsPerCostDerived": 0.076,
    "coinsPerMinuteDerived": null
  },
  {
    "name": "Johnson's Anglerfish",
    "fishFamily": "Anglerfish",
    "timeToMature": "16 seasons (4 hr 32 min)",
    "timeToMatureMinutes": null,
    "farmLevel": 137,
    "costPerTile": 34500,
    "baseHarvestCoins": 1400,
    "baseHarvestXp": 55,
    "resource": "1 Medium Fish",
    "requires": null,
    "coinsPerCostDerived": 0.0406,
    "coinsPerMinuteDerived": null
  },
  {
    "name": "Murray's Anglerfish",
    "fishFamily": "Anglerfish",
    "timeToMature": "18 seasons (5 hr 6 min)",
    "timeToMatureMinutes": null,
    "farmLevel": 160,
    "costPerTile": 43500,
    "baseHarvestCoins": 1675,
    "baseHarvestXp": 60,
    "resource": "1 Medium Fish",
    "requires": [
      "Johnson's Anglerfish Lv. 25"
    ],
    "coinsPerCostDerived": 0.0385,
    "coinsPerMinuteDerived": null
  },
  {
    "name": "Atlantic Footballfish",
    "fishFamily": "Anglerfish",
    "timeToMature": "20 seasons (5 hr 40 min)",
    "timeToMatureMinutes": null,
    "farmLevel": 189,
    "costPerTile": 55750,
    "baseHarvestCoins": 2000,
    "baseHarvestXp": 70,
    "resource": "1 Medium Fish",
    "requires": [
      "Johnson's Anglerfish Lv. 50",
      "Murray's Anglerfish Lv. 25"
    ],
    "coinsPerCostDerived": 0.0359,
    "coinsPerMinuteDerived": null
  },
  {
    "name": "Triplewart Seadevil",
    "fishFamily": "Anglerfish",
    "timeToMature": "24 seasons (6 hr 48 min)",
    "timeToMatureMinutes": null,
    "farmLevel": 220,
    "costPerTile": 70000,
    "baseHarvestCoins": 2500,
    "baseHarvestXp": 85,
    "resource": "1 Medium Fish",
    "requires": [
      "Johnson's Anglerfish Lv. 75",
      "Murray's Anglerfish Lv. 50",
      "Atlantic Footballfish Lv. 25"
    ],
    "coinsPerCostDerived": 0.0357,
    "coinsPerMinuteDerived": null
  },
  {
    "name": "Swordfish",
    "fishFamily": "Swordfish",
    "timeToMature": "12 seasons (3 hr 24 min)",
    "timeToMatureMinutes": null,
    "farmLevel": 14,
    "costPerTile": 1330,
    "baseHarvestCoins": 240,
    "baseHarvestXp": 15,
    "resource": "1 Big Fish",
    "requires": null,
    "coinsPerCostDerived": 0.1805,
    "coinsPerMinuteDerived": null
  },
  {
    "name": "Topaz Swordfish",
    "fishFamily": "Swordfish",
    "timeToMature": "12 seasons (3 hr 24 min)",
    "timeToMatureMinutes": null,
    "farmLevel": 30,
    "costPerTile": 3760,
    "baseHarvestCoins": 400,
    "baseHarvestXp": 21,
    "resource": "1 Big Fish",
    "requires": [
      "Swordfish Lv. 6"
    ],
    "coinsPerCostDerived": 0.1064,
    "coinsPerMinuteDerived": null
  },
  {
    "name": "Emerald Swordfish",
    "fishFamily": "Swordfish",
    "timeToMature": "12 seasons (3 hr 24 min)",
    "timeToMatureMinutes": null,
    "farmLevel": 48,
    "costPerTile": 7375,
    "baseHarvestCoins": 550,
    "baseHarvestXp": 26,
    "resource": "1 Big Fish",
    "requires": [
      "Swordfish Lv. 14",
      "Topaz Swordfish Lv. 6"
    ],
    "coinsPerCostDerived": 0.0746,
    "coinsPerMinuteDerived": null
  },
  {
    "name": "Vermillion Snapper",
    "fishFamily": "Snapper",
    "timeToMature": "14 seasons (3 hr 58 min)",
    "timeToMatureMinutes": null,
    "farmLevel": 81,
    "costPerTile": 15850,
    "baseHarvestCoins": 870,
    "baseHarvestXp": 37,
    "resource": "1 Big Fish",
    "requires": null,
    "coinsPerCostDerived": 0.0549,
    "coinsPerMinuteDerived": null
  },
  {
    "name": "Black Snapper",
    "fishFamily": "Snapper",
    "timeToMature": "15 seasons (4 hr 15 min)",
    "timeToMatureMinutes": null,
    "farmLevel": 103,
    "costPerTile": 22500,
    "baseHarvestCoins": 1085,
    "baseHarvestXp": 44,
    "resource": "1 Big Fish",
    "requires": [
      "Vermillion Snapper Lv. 25"
    ],
    "coinsPerCostDerived": 0.0482,
    "coinsPerMinuteDerived": null
  },
  {
    "name": "Yellowtail Snapper",
    "fishFamily": "Snapper",
    "timeToMature": "16 seasons (4 hr 32 min)",
    "timeToMatureMinutes": null,
    "farmLevel": 127,
    "costPerTile": 30850,
    "baseHarvestCoins": 1315,
    "baseHarvestXp": 51,
    "resource": "1 Big Fish",
    "requires": [
      "Vermillion Snapper Lv. 50",
      "Black Snapper Lv. 25"
    ],
    "coinsPerCostDerived": 0.0426,
    "coinsPerMinuteDerived": null
  },
  {
    "name": "Ginrin Koi",
    "fishFamily": "Koi",
    "timeToMature": "13 seasons (3 hr 41 min)",
    "timeToMatureMinutes": null,
    "farmLevel": 100,
    "costPerTile": 21600,
    "baseHarvestCoins": 1000,
    "baseHarvestXp": 40,
    "resource": "1 Big Fish",
    "requires": null,
    "coinsPerCostDerived": 0.0463,
    "coinsPerMinuteDerived": null
  },
  {
    "name": "Utsuri Koi",
    "fishFamily": "Koi",
    "timeToMature": "15 seasons (4 hr 15 min)",
    "timeToMatureMinutes": null,
    "farmLevel": 123,
    "costPerTile": 29400,
    "baseHarvestCoins": 1250,
    "baseHarvestXp": 48,
    "resource": "1 Big Fish",
    "requires": [
      "Ginrin Koi Lv. 25"
    ],
    "coinsPerCostDerived": 0.0425,
    "coinsPerMinuteDerived": null
  },
  {
    "name": "Shusui Koi",
    "fishFamily": "Koi",
    "timeToMature": "18 seasons (5 hr 6 min)",
    "timeToMatureMinutes": null,
    "farmLevel": 150,
    "costPerTile": 40000,
    "baseHarvestCoins": 1600,
    "baseHarvestXp": 60,
    "resource": "1 Big Fish",
    "requires": [
      "Ginrin Koi Lv. 50",
      "Utsuri Koi Lv. 25"
    ],
    "coinsPerCostDerived": 0.04,
    "coinsPerMinuteDerived": null
  },
  {
    "name": "Kikokuryu Koi",
    "fishFamily": "Koi",
    "timeToMature": "20 seasons (5 hr 40 min)",
    "timeToMatureMinutes": null,
    "farmLevel": 177,
    "costPerTile": 50000,
    "baseHarvestCoins": 1900,
    "baseHarvestXp": 70,
    "resource": "1 Big Fish",
    "requires": [
      "Ginrin Koi Lv. 75",
      "Utsuri Koi Lv. 50",
      "Shusui Koi Lv. 25"
    ],
    "coinsPerCostDerived": 0.038,
    "coinsPerMinuteDerived": null
  },
  {
    "name": "Tancho Koi",
    "fishFamily": "Koi",
    "timeToMature": "22 seasons (6 hr 14 min)",
    "timeToMatureMinutes": null,
    "farmLevel": 190,
    "costPerTile": 56000,
    "baseHarvestCoins": 2150,
    "baseHarvestXp": 75,
    "resource": "1 Big Fish",
    "requires": [
      "Utsuri Koi Lv. 75",
      "Shusui Koi Lv. 50",
      "Kikokuryu Koi Lv. 25"
    ],
    "coinsPerCostDerived": 0.0384,
    "coinsPerMinuteDerived": null
  }
];

if (typeof module !== "undefined") {
  module.exports = FISH;
}
