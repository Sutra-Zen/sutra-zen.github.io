import {NORTHERN_PEAK_PAINTINGS} from './peak-paintings.js?v=world-earth-roads-1';
import {COAST_SCENERY_REVISIONS} from './art-revision-coasts.js?v=single-painted-world-1';
import {MAINLAND_ART_REVISIONS,MAINLAND_SCENERY_REVISIONS} from './revisions/mainland/art-revision-mainland.js?v=single-painted-world-1';
import {FJORD_ENTRY_PREPARATION} from './revisions/coasts/fjord-peninsula-continuous-entry-v3.preparation.js?v=single-painted-world-1';
/** Independent native paintings with explicit atlas ownership, never flipped. */
export const SCENERY_PLATES=Object.freeze([
 {
  "id": "fjord-sandsea",
  "source": "transition-fjord-sandsea.png",
  "left": 1720,
  "top": 1830,
  "width": 1450,
  "height": 1170,
  "kind": "region-transition",
  "edgeNative": 2
 },
 {
  "id": "sandsea-effort",
  "source": "transition-sandsea-effort.png",
  "left": 4080,
  "top": 2160,
  "width": 1700,
  "height": 1300,
  "kind": "region-transition",
  "edgeNative": 1,
  "ownedContour": [
   [
    4080,
    2160
   ],
   [
    5150,
    2160
   ],
   [
    5150,
    2260
   ],
   [
    5180,
    2320
   ],
   [
    5180,
    2390
   ],
   [
    5160,
    2440
   ],
   [
    5110,
    2480
   ],
   [
    5060,
    2520
   ],
   [
    5040,
    2570
   ],
   [
    5020,
    2630
   ],
   [
    5010,
    2700
   ],
   [
    5010,
    2760
   ],
   [
    5040,
    2810
   ],
   [
    5070,
    2870
   ],
   [
    5090,
    2960
   ],
   [
    5080,
    3120
   ],
   [
    5060,
    3280
   ],
   [
    5060,
    3460
   ],
   [
    4080,
    3460
   ]
  ]
 },
 {
  "id": "effort-bamboo",
  "source": "transition-effort-bamboo.png",
  "left": 6200,
  "top": 2270,
  "width": 1750,
  "height": 1120,
  "kind": "region-transition",
  "edgeNative": 2
 },
 {
  "id": "bamboo-wisdom",
  "source": "transition-bamboo-wisdom.png",
  "left": 8350,
  "top": 2540,
  "width": 1750,
  "height": 1100,
  "kind": "region-transition",
  "edgeNative": 2
 },
 {
  "id": "coast-fjord-north",
  "source": "coast-fjord-north.png",
  "left": 220,
  "top": 1439.643350207087,
  "width": 2289,
  "height": 500.356649792913,
  "crop": [
   0,
   123,
   2173,
   475
  ],
  "kind": "shore",
  "edgeNative": 1.25
 },
 {
  "id": "coast-fjord-south",
  "source": "coast-fjord-south.png",
  "left": 220,
  "top": 2836,
  "width": 2289,
  "height": 500.356649792913,
  "crop": [
   0,
   124,
   2173,
   475
  ],
  "kind": "shore",
  "edgeNative": 1.25
 },
 {
  "id": "coast-sandsea-north",
  "source": "coast-sandsea-north.png",
  "left": 2488,
  "top": 1541.8433179723502,
  "width": 2290,
  "height": 499.15668202764977,
  "crop": [
   0,
   126,
   2170,
   473
  ],
  "kind": "shore",
  "edgeNative": 1.25
 },
 {
  "id": "coast-sandsea-south",
  "source": "coast-sandsea-south.png",
  "left": 2488,
  "top": 2938,
  "width": 2290,
  "height": 499.15668202764977,
  "crop": [
   0,
   123,
   2170,
   473
  ],
  "kind": "shore",
  "edgeNative": 1.25
 },
 {
  "id": "coast-effort-north",
  "source": "coast-effort-north.png",
  "left": 4758,
  "top": 1882.2112,
  "width": 2289,
  "height": 562.7888,
  "crop": [
   0,
   147,
   1875,
   461
  ],
  "kind": "shore",
  "edgeNative": 1.25
 },
 {
  "id": "coast-effort-south",
  "source": "coast-effort-south.png",
  "left": 4758,
  "top": 3341,
  "width": 2289,
  "height": 596.9712,
  "crop": [
   0,
   155,
   1875,
   489
  ],
  "kind": "shore",
  "edgeNative": 1.25,
  "retiredContours": [
   [
    [
     5685.808,
     3341.0
    ],
    [
     6259.584,
     3341.0
    ],
    [
     6247.376,
     3432.56
    ],
    [
     6186.336,
     3518.016
    ],
    [
     6100.88,
     3585.16
    ],
    [
     6076.464,
     3664.512
    ],
    [
     6076.464,
     3749.968
    ],
    [
     6070.360000000001,
     3847.632
    ],
    [
     6052.048,
     3937.9712
    ],
    [
     5826.2,
     3937.9712
    ],
    [
     5826.2,
     3847.632
    ],
    [
     5832.304,
     3749.968
    ],
    [
     5838.407999999999,
     3664.512
    ],
    [
     5842.0704000000005,
     3585.16
    ],
    [
     5801.784,
     3518.016
    ],
    [
     5734.64,
     3432.56
    ]
   ]
  ]
 },
 {
  "id": "coast-bamboo-north",
  "source": "coast-bamboo-north.png",
  "left": 7027,
  "top": 2007.6774193548388,
  "width": 2290,
  "height": 502.3225806451613,
  "crop": [
   0,
   124,
   2170,
   476
  ],
  "kind": "shore",
  "edgeNative": 1.25
 },
 {
  "id": "coast-bamboo-south",
  "source": "coast-bamboo-south.png",
  "left": 7027,
  "top": 3406,
  "width": 2290,
  "height": 499.15668202764977,
  "crop": [
   0,
   125,
   2170,
   473
  ],
  "kind": "shore",
  "edgeNative": 1.25
 },
 {
  "id": "coast-wisdom-north",
  "source": "coast-wisdom-north.png",
  "left": 9297,
  "top": 1892.2707182320441,
  "width": 2655,
  "height": 498.7292817679558,
  "crop": [
   0,
   158,
   2172,
   408
  ],
  "kind": "shore",
  "edgeNative": 1.25
 },
 {
  "id": "coast-wisdom-south",
  "source": "coast-wisdom-south.png",
  "left": 9297,
  "top": 3112,
  "width": 2655,
  "height": 499.95165745856355,
  "crop": [
   0,
   157,
   2172,
   409
  ],
  "kind": "shore",
  "edgeNative": 1.25
 },
 {
  "id": "coast-join-fjord-sandsea-north",
  "source": "coast-join-fjord-sandsea-north.png",
  "left": 2174,
  "top": 1359,
  "width": 650,
  "height": 762,
  "kind": "shore-junction",
  "edgeNative": 1.25
 },
 {
  "id": "coast-join-fjord-sandsea-south",
  "source": "coast-join-fjord-sandsea-south.png",
  "left": 2174,
  "top": 2756,
  "width": 650,
  "height": 762,
  "kind": "shore-junction",
  "edgeNative": 1.25
 },
 {
  "id": "coast-join-sandsea-effort-north",
  "source": "coast-join-sandsea-effort-north.png",
  "left": 4443,
  "top": 1461,
  "width": 650,
  "height": 1064,
  "kind": "shore-junction",
  "edgeNative": 1.25
 },
 {
  "id": "coast-join-sandsea-effort-south",
  "source": "coast-join-sandsea-effort-south.png",
  "left": 4443,
  "top": 2858,
  "width": 650,
  "height": 1160,
  "kind": "shore-junction",
  "edgeNative": 1.25
 },
 {
  "id": "coast-join-effort-bamboo-north",
  "source": "coast-join-effort-bamboo-north.png",
  "left": 6712,
  "top": 1802,
  "width": 650,
  "height": 788,
  "kind": "shore-junction",
  "edgeNative": 1,
  "ownedContour": [
   [
    6712,
    1802
   ],
   [
    7362,
    1802
   ],
   [
    7362,
    2322
   ],
   [
    7340,
    2323
   ],
   [
    7320,
    2324
   ],
   [
    7302,
    2322
   ],
   [
    7284,
    2318
   ],
   [
    7262,
    2320
   ],
   [
    7247,
    2331
   ],
   [
    7239,
    2350
   ],
   [
    7225,
    2355
   ],
   [
    7218,
    2367
   ],
   [
    7208,
    2370
   ],
   [
    7203,
    2385
   ],
   [
    7192,
    2393
   ],
   [
    7185,
    2410
   ],
   [
    7172,
    2424
   ],
   [
    7175,
    2439
   ],
   [
    7168,
    2449
   ],
   [
    7162,
    2460
   ],
   [
    7164,
    2476
   ],
   [
    7151,
    2493
   ],
   [
    7133,
    2500
   ],
   [
    7120,
    2507
   ],
   [
    7105,
    2506
   ],
   [
    7093,
    2512
   ],
   [
    7077,
    2506
   ],
   [
    7064,
    2503
   ],
   [
    7052,
    2493
   ],
   [
    7045,
    2447
   ],
   [
    7037,
    2387
   ],
   [
    7027,
    2334
   ],
   [
    7017,
    2312
   ],
   [
    7007,
    2298
   ],
   [
    6997,
    2288
   ],
   [
    6982,
    2282
   ],
   [
    6962,
    2280
   ],
   [
    6937,
    2282
   ],
   [
    6912,
    2279
   ],
   [
    6887,
    2283
   ],
   [
    6862,
    2281
   ],
   [
    6837,
    2283
   ],
   [
    6812,
    2281
   ],
   [
    6787,
    2282
   ],
   [
    6762,
    2279
   ],
   [
    6737,
    2281
   ],
   [
    6712,
    2278
   ]
  ]
 },
 {
  "id": "coast-join-effort-bamboo-south",
  "source": "coast-join-effort-bamboo-south.png",
  "left": 6712,
  "top": 3261,
  "width": 650,
  "height": 757,
  "kind": "shore-junction",
  "edgeNative": 1.25
 },
 {
  "id": "coast-join-bamboo-wisdom-north",
  "source": "coast-join-bamboo-wisdom-north.png",
  "left": 8982,
  "top": 1812,
  "width": 650,
  "height": 778,
  "kind": "shore-junction",
  "edgeNative": 1.25
 },
 {
  "id": "coast-join-bamboo-wisdom-south",
  "source": "coast-join-bamboo-wisdom-south.png",
  "left": 8982,
  "top": 3032,
  "width": 650,
  "height": 954,
  "kind": "shore-junction",
  "edgeNative": 1.25
 },
 {
  "id": "peninsula-harbor-mindfulness",
  "source": "peninsula-harbor-mindfulness-earth.png",
  "left": 1176,
  "top": 4062,
  "width": 2431,
  "height": 900,
  "kind": "peninsula-ground",
  "edgeNative": 2
 },
 {
  "id": "peninsula-mindfulness-ethics",
  "source": "peninsula-mindfulness-ethics-earth.png",
  "left": 3656,
  "top": 4062,
  "width": 2148,
  "height": 900,
  "kind": "peninsula-ground",
  "edgeNative": 2
 },
 {
  "id": "peninsula-ethics-concentration",
  "source": "peninsula-ethics-concentration-earth.png",
  "left": 5903,
  "top": 4062,
  "width": 2220,
  "height": 900,
  "kind": "peninsula-ground",
  "edgeNative": 2
 },
 {
  "id": "peninsula-concentration-wisdom",
  "source": "peninsula-concentration-wisdom-earth.png",
  "left": 8210,
  "top": 4062,
  "width": 2375,
  "height": 900,
  "kind": "peninsula-ground",
  "edgeNative": 2
 },
 {
  "id": "wisdom-peninsula",
  "source": "wisdom-peninsula-earth-link.png",
  "left": 10000,
  "top": 2800,
  "width": 1800,
  "height": 1850,
  "maxY": 4025,
  "kind": "coastal-link",
  "edgeNative": 1,
  "ownedContour": [
   [
    10000,
    3298
   ],
   [
    10080,
    3303
   ],
   [
    10160,
    3296
   ],
   [
    10240,
    3301
   ],
   [
    10310,
    3293
   ],
   [
    10380,
    3295
   ],
   [
    10440,
    3286
   ],
   [
    10500,
    3280
   ],
   [
    10560,
    3279
   ],
   [
    10620,
    3278
   ],
   [
    10680,
    3286
   ],
   [
    10740,
    3297
   ],
   [
    10800,
    3292
   ],
   [
    10850,
    3294
   ],
   [
    10900,
    3288
   ],
   [
    10950,
    3284
   ],
   [
    11000,
    3279
   ],
   [
    11050,
    3270
   ],
   [
    11100,
    3263
   ],
   [
    11150,
    3266
   ],
   [
    11200,
    3254
   ],
   [
    11250,
    3253
   ],
   [
    11300,
    3242
   ],
   [
    11340,
    3238
   ],
   [
    11380,
    3221
   ],
   [
    11410,
    3220
   ],
   [
    11450,
    3206
   ],
   [
    11500,
    3204
   ],
   [
    11540,
    3200
   ],
   [
    11600,
    3200
   ],
   [
    11700,
    3200
   ],
   [
    11800,
    3200
   ],
   [
    11800,
    4650
   ],
   [
    10000,
    4650
   ]
  ]
 },
 {
  "id": "wisdom-wp-complete-frontage-junction",
  "left": 10000,
  "top": 2800,
  "width": 1800,
  "height": 1200,
  "kind": "coastline-transition",
  "edgeNative": 1,
  "insetNative": 0,
  "ownedContour": [
   [
    10000,
    3075
   ],
   [
    10100,
    3077
   ],
   [
    10200,
    3075
   ],
   [
    10300,
    3071
   ],
   [
    10360,
    3065
   ],
   [
    10400,
    3038
   ],
   [
    10480,
    3030
   ],
   [
    10580,
    3035
   ],
   [
    10640,
    3050
   ],
   [
    10680,
    3070
   ],
   [
    10720,
    3100
   ],
   [
    10780,
    3110
   ],
   [
    10840,
    3112
   ],
   [
    10900,
    3108
   ],
   [
    11000,
    3104
   ],
   [
    11100,
    3088
   ],
   [
    11180,
    3075
   ],
   [
    11230,
    3120
   ],
   [
    11300,
    3138
   ],
   [
    11400,
    3110
   ],
   [
    11600,
    3100
   ],
   [
    11800,
    3100
   ],
   [
    11800,
    3860
   ],
   [
    10000,
    3860
   ]
  ],
  "opaqueWaterPolygonsWorld": [
   [
    [
     10000,
     3112
    ],
    [
     11230,
     3112
    ],
    [
     11400,
     3200
    ],
    [
     11600,
     3200
    ],
    [
     11600,
     3700
    ],
    [
     10000,
     3700
    ]
   ]
  ],
  "source": "wisdom-wp-full-junction.png",
  "preserveStructures": false
 },
 {
  "id": "wisdom-wp-left-complete-shore",
  "left": 9150,
  "top": 2980,
  "width": 1950,
  "height": 950,
  "kind": "coastline-transition",
  "preserveStructures": false,
  "edgeNative": 1,
  "insetNative": 0,
  "ownedContour": [
   [
    9150,
    3162
   ],
   [
    9250,
    3162
   ],
   [
    9350,
    3160
   ],
   [
    9420,
    3158
   ],
   [
    9500,
    3158
   ],
   [
    9550,
    3148
   ],
   [
    9600,
    3120
   ],
   [
    9640,
    3100
   ],
   [
    9660,
    3088
   ],
   [
    9720,
    3080
   ],
   [
    9780,
    3080
   ],
   [
    9840,
    3085
   ],
   [
    9900,
    3078
   ],
   [
    9950,
    3076
   ],
   [
    10000,
    3075
   ],
   [
    10100,
    3077
   ],
   [
    10200,
    3075
   ],
   [
    10300,
    3071
   ],
   [
    10360,
    3065
   ],
   [
    10400,
    3038
   ],
   [
    10480,
    3030
   ],
   [
    10580,
    3035
   ],
   [
    10640,
    3050
   ],
   [
    10680,
    3070
   ],
   [
    10720,
    3100
   ],
   [
    10780,
    3110
   ],
   [
    10780,
    3160
   ],
   [
    10740,
    3230
   ],
   [
    10740,
    3300
   ],
   [
    10770,
    3400
   ],
   [
    10800,
    3500
   ],
   [
    10840,
    3600
   ],
   [
    10870,
    3700
   ],
   [
    10900,
    3860
   ],
   [
    9150,
    3860
   ],
   [
    9150,
    3795
   ],
   [
    9250,
    3770
   ],
   [
    9330,
    3740
   ],
   [
    9400,
    3710
   ],
   [
    9460,
    3670
   ],
   [
    9500,
    3630
   ],
   [
    9520,
    3590
   ],
   [
    9520,
    3550
   ],
   [
    9500,
    3510
   ],
   [
    9470,
    3480
   ],
   [
    9430,
    3475
   ],
   [
    9380,
    3475
   ],
   [
    9340,
    3475
   ],
   [
    9310,
    3474
   ],
   [
    9285,
    3465
   ],
   [
    9250,
    3445
   ],
   [
    9240,
    3410
   ],
   [
    9265,
    3385
   ],
   [
    9260,
    3350
   ],
   [
    9235,
    3325
   ],
   [
    9185,
    3305
   ],
   [
    9162,
    3290
   ],
   [
    9150,
    3272
   ]
  ],
  "opaqueWaterPolygonsWorld": [
   [
    [
     9150,
     3230
    ],
    [
     10150,
     3230
    ],
    [
     10680,
     3330
    ],
    [
     10800,
     3700
    ],
    [
     9150,
     3700
    ]
   ]
  ],
  "soilEdgeAfterWater": {
   "edge": "left",
   "marginLogical": 56,
   "worldY": [
    3162,
    3300
   ]
  },
  "source": "wisdom-west-complete.png"
 },
 {
  "id": "fjord-peninsula",
  "source": "fjord-peninsula-earth-link.png",
  "left": 0,
  "top": 2000,
  "width": 1100,
  "height": 2600,
  "maxY": 4130,
  "kind": "coastal-link",
  "edgeNative": 2
 },
 {
  "id": "peninsula-head-harbor",
  "source": "harbor-west-full.png",
  "left": 0,
  "top": 3700,
  "width": 2500,
  "height": 1400,
  "kind": "peninsula-head",
  "edgeNative": 1.25,
  "afterTimber": true
 },
 {
  "id": "peninsula-head-mindfulness",
  "source": "peninsula-head-mindfulness.png",
  "left": 3060,
  "top": 3850,
  "width": 1150,
  "height": 1350,
  "kind": "peninsula-head",
  "edgeNative": 1.25,
  "afterTimber": true
 },
 {
  "id": "peninsula-head-ethics",
  "source": "peninsula-head-ethics.png",
  "left": 5320,
  "top": 3800,
  "width": 1200,
  "height": 1400,
  "kind": "peninsula-head",
  "edgeNative": 1.25,
  "afterTimber": true,
  "opaqueTop": true,
  "retiredContours": [
   [
    [
     5815,
     3798
    ],
    [
     6025,
     3798
    ],
    [
     6040,
     3900
    ],
    [
     6030,
     4020
    ],
    [
     6025,
     4150
    ],
    [
     6020,
     4280
    ],
    [
     6010,
     4375
    ],
    [
     6005,
     4423
    ],
    [
     5800,
     4423
    ],
    [
     5795,
     4375
    ],
    [
     5785,
     4280
    ],
    [
     5780,
     4150
    ],
    [
     5790,
     4020
    ],
    [
     5795,
     3900
    ]
   ]
  ]
 },
 {
  "id": "peninsula-head-concentration",
  "source": "peninsula-head-concentration.png",
  "left": 7600,
  "top": 3850,
  "width": 1150,
  "height": 1350,
  "kind": "peninsula-head",
  "edgeNative": 1.25,
  "afterTimber": true
 },
 {
  "id": "peninsula-head-wisdom",
  "source": "peninsula-head-wisdom.png",
  "left": 10030,
  "top": 3650,
  "width": 1250,
  "height": 1550,
  "kind": "peninsula-head",
  "edgeNative": 1.25,
  "afterTimber": true
 },
 {
  "id": "fjord-sea-mouth",
  "source": "fjord-sea-mouth-v2.png",
  "left": 1250,
  "top": 1150,
  "width": 1150,
  "height": 1100,
  "kind": "sea-mouth",
  "edgeNative": 1.25,
  "afterTimber": false
 },
 {
  "id": "sandsea-effort-natural-west-bank",
  "left": 4780,
  "top": 2340,
  "width": 750,
  "height": 1100,
  "kind": "coastline-transition",
  "preserveStructures": false,
  "edgeNative": 1,
  "insetNative": 0,
  "ownedContour": [
   [
    4860,
    2420
   ],
   [
    4940,
    2410
   ],
   [
    5020,
    2410
   ],
   [
    5080,
    2430
   ],
   [
    5120,
    2470
   ],
   [
    5200,
    2480
   ],
   [
    5280,
    2490
   ],
   [
    5320,
    2510
   ],
   [
    5340,
    2530
   ],
   [
    5340,
    2570
   ],
   [
    5320,
    2600
   ],
   [
    5280,
    2605
   ],
   [
    5250,
    2610
   ],
   [
    5215,
    2625
   ],
   [
    5225,
    2650
   ],
   [
    5240,
    2680
   ],
   [
    5250,
    2715
   ],
   [
    5315,
    2750
   ],
   [
    5130,
    2750
   ],
   [
    5120,
    2770
   ],
   [
    5120,
    2830
   ],
   [
    5120,
    2880
   ],
   [
    5140,
    2950
   ],
   [
    5160,
    3020
   ],
   [
    5140,
    3080
   ],
   [
    5160,
    3150
   ],
   [
    5190,
    3220
   ],
   [
    5310,
    3280
   ],
   [
    5380,
    3340
   ],
   [
    5380,
    3400
   ],
   [
    5310,
    3420
   ],
   [
    5200,
    3410
   ],
   [
    5100,
    3410
   ],
   [
    5000,
    3420
   ],
   [
    4890,
    3420
   ],
   [
    4840,
    3400
   ],
   [
    4840,
    3320
   ],
   [
    4850,
    3240
   ],
   [
    4840,
    3160
   ],
   [
    4830,
    3070
   ],
   [
    4840,
    2980
   ],
   [
    4850,
    2910
   ],
   [
    4840,
    2830
   ],
   [
    4830,
    2760
   ],
   [
    4830,
    2680
   ],
   [
    4840,
    2610
   ],
   [
    4860,
    2540
   ]
  ],
  "opaqueWaterPolygonsWorld": [],
  "source": "transition-sandsea-effort-bank.png"
 },
 {
  "id": "effort-bridge-cap",
  "source": "effort-bridge-cap.png",
  "left": 5400,
  "top": 3180,
  "width": 1100,
  "height": 650,
  "kind": "timber-cap",
  "preserveStructures": false,
  "edgeNative": 1.25,
  "afterTimber": true,
  "maxY": 3800,
  "retiredContours": [
   [
    [
     5708,
     3450
    ],
    [
     6200,
     3450
    ],
    [
     6200,
     3500
    ],
    [
     6155,
     3550
    ],
    [
     6120,
     3600
    ],
    [
     6090,
     3650
    ],
    [
     6080,
     3800
    ],
    [
     5800,
     3800
    ],
    [
     5790,
     3720
    ],
    [
     5800,
     3650
    ],
    [
     5815,
     3600
    ],
    [
     5790,
     3550
    ],
    [
     5740,
     3500
    ]
   ]
  ]
 },
 {
  "id": "fjord-peninsula-upper-coast",
  "source": "fjord-peninsula-upper-coast.png",
  "left": 0.0,
  "top": 1800.0,
  "width": 510.074074074074,
  "height": 480.3004291845494,
  "crop": [
   0,
   0,
   626,
   589
  ],
  "ownedContour": [
   [
    70,
    1832
   ],
   [
    270,
    1820
   ],
   [
    320,
    1823
   ],
   [
    347,
    1830
   ],
   [
    370,
    1831
   ],
   [
    393,
    1833
   ],
   [
    407,
    1844
   ],
   [
    414,
    1863
   ],
   [
    417,
    1888
   ],
   [
    416,
    1910
   ],
   [
    412,
    1929
   ],
   [
    414,
    1945
   ],
   [
    417,
    1964
   ],
   [
    416,
    1983
   ],
   [
    421,
    2005
   ],
   [
    423,
    2030
   ],
   [
    429,
    2050
   ],
   [
    442,
    2070
   ],
   [
    456,
    2090
   ],
   [
    469,
    2109
   ],
   [
    478,
    2130
   ],
   [
    481,
    2146
   ],
   [
    476,
    2164
   ],
   [
    458,
    2180
   ],
   [
    423,
    2193
   ],
   [
    377,
    2206
   ],
   [
    330,
    2214
   ],
   [
    281,
    2226
   ],
   [
    225,
    2240
   ],
   [
    172,
    2251
   ],
   [
    118,
    2257
   ],
   [
    64,
    2250
   ],
   [
    17,
    2230
   ],
   [
    5,
    2188
   ],
   [
    6,
    2125
   ],
   [
    16,
    2064
   ],
   [
    30,
    2004
   ],
   [
    49,
    1937
   ]
  ],
  "edgeNative": 1,
  "preserveStructures": false,
  "kind": "coastal-link"
 },
 {
  "id": "fjord-mouth-west-coast",
  "source": "fjord-mouth-west-coast.png",
  "left": 1040.1913875598086,
  "top": 1594.9760765550238,
  "width": 579.9043062200957,
  "height": 394.7368421052631,
  "crop": [
   56,
   202,
   808,
   550
  ],
  "ownedContour": [
   [
    1045,
    1606
   ],
   [
    1514,
    1600
   ],
   [
    1574,
    1660
   ],
   [
    1603,
    1743
   ],
   [
    1610,
    1840
   ],
   [
    1607,
    1915
   ],
   [
    1574,
    1961
   ],
   [
    1535,
    1978
   ],
   [
    1507,
    1968
   ],
   [
    1499,
    1939
   ],
   [
    1477,
    1921
   ],
   [
    1450,
    1911
   ],
   [
    1425,
    1906
   ],
   [
    1405,
    1899
   ],
   [
    1392,
    1887
   ],
   [
    1383,
    1875
   ],
   [
    1369,
    1866
   ],
   [
    1350,
    1861
   ],
   [
    1328,
    1862
   ],
   [
    1309,
    1866
   ],
   [
    1285,
    1870
   ],
   [
    1260,
    1868
   ],
   [
    1235,
    1860
   ],
   [
    1210,
    1852
   ],
   [
    1185,
    1842
   ],
   [
    1157,
    1832
   ],
   [
    1128,
    1824
   ],
   [
    1098,
    1813
   ],
   [
    1074,
    1800
   ],
   [
    1051,
    1776
   ],
   [
    1044,
    1735
   ]
  ],
  "edgeNative": 1,
  "preserveStructures": false,
  "kind": "shore-junction"
 },
 {
  "id": "effort-timber-short-span",
  "kind": "timber-span",
  "afterTimber": true,
  "preserveStructures": false,
  "source": "effort-timber-short-span.png",
  "left": 5640,
  "top": 3320,
  "width": 600,
  "height": 1200,
  "edgeNative": 1,
  "insetNative": 1,
  "ownedContour": [
   [
    5708,
    3446.25
   ],
   [
    6200,
    3446.25
   ],
   [
    6239,
    3500
   ],
   [
    6239,
    4280
   ],
   [
    6170,
    4295
   ],
   [
    6090,
    4320
   ],
   [
    6040,
    4360
   ],
   [
    6010,
    4390
   ],
   [
    6005,
    4428
   ],
   [
    5800,
    4428
   ],
   [
    5795,
    4390
   ],
   [
    5760,
    4360
   ],
   [
    5690,
    4330
   ],
   [
    5641,
    4310
   ],
   [
    5641,
    3500
   ]
  ]
 }
,
 ...NORTHERN_PEAK_PAINTINGS,
 // The old bamboo/wisdom transition includes a partial former stone landing.
 // The complete new native woodway owns its entire deck, supports and clean
 // lake context in front of that transition, rather than splicing old pads.
 {id:'wisdom-complete-timber-context',source:MAINLAND_ART_REVISIONS.wisdom.source,
  left:9647.5,top:2451.25,width:1000,height:225,crop:[200,160,800,180],
  kind:'whole-native-crossing',afterTimber:true,preserveStructures:false,edgeNative:1.25,
  opaqueWaterPolygonsWorld:[[[9655,2455],[10635,2455],[10635,2630],[9655,2630]]]},
 // One registered native painting owns both banks across the former y3700
 // cut. Only reviewed empty earth/deep sea soften; every bank stays binary.
 {id:'fjord-peninsula-continuous-entry',source:COAST_SCENERY_REVISIONS['fjord-peninsula-continuous-entry'].source,
  left:0,top:3500,width:400,height:450,kind:'whole-native-coast-context',afterTimber:true,preserveStructures:false,
  registeredJunction:{...FJORD_ENTRY_PREPARATION,references:[
   {source:COAST_SCENERY_REVISIONS['fjord-peninsula'].source,frame:COAST_SCENERY_REVISIONS['fjord-peninsula'].frame},
   {source:COAST_SCENERY_REVISIONS['peninsula-head-harbor'].source,frame:COAST_SCENERY_REVISIONS['peninsula-head-harbor'].frame},
  ]}},
].map(s=>{
 const revision=COAST_SCENERY_REVISIONS[s.id]||MAINLAND_SCENERY_REVISIONS[s.id];
 const changed=revision?{...s,source:revision.source,crop:revision.crop||[0,0,...revision.native],corrections:undefined,...(revision.frame?Object.fromEntries(['left','top','width','height'].map((key,index)=>[key,revision.frame[index]])):{}),...(revision.nativeOwnership?{nativeOwnership:revision.nativeOwnership,preserveStructures:false}:{}),...(revision.afterTimber!==undefined?{afterTimber:revision.afterTimber}:{}),...(revision.ownerLayerOrder!==undefined?{ownerLayerOrder:revision.ownerLayerOrder}:{})}:s;
  // Both sides of this narrow WP strip are source-reviewed bare earth,
  // including shadowed soil. The next row at y3310 contains flowers and is
  // deliberately outside this material-only transition.
  return Object.freeze({...changed,source:revision?revision.source:new URL(s.source.startsWith('http')||s.source.startsWith('file:')?s.source:'./assets/'+s.source,import.meta.url).href,...(changed.corrections?{corrections:changed.corrections.map(c=>({...c,source:new URL('./assets/'+c.source,import.meta.url).href}))}:{}),...(s.id==='sandsea-effort'?{soilEdgeAfterWater:{edge:'left',marginLogical:120,worldY:[2630,2870],wholeBareRoad:true,verticalFeatherLogical:24}}:{}),...(s.id==='wisdom-wp-left-complete-shore'?{soilEdgeAfterWater:{edge:'left',marginLogical:56,worldY:[3140,3300],wholeBareRoad:true,verticalFeatherLogical:20}}:{})});
}));
