// ==========================================
// JCB Lift Tech - Product Catalogue Data
// ==========================================
window.JCB_PRODUCTS = [
  {
    id: "chb-chain-block",
    name: "Chain Block",
    fullName: "CHB Series Chain Block",
    series: "CHB SERIES",
    category: "hoisting",
    categoryLabel: "Hoisting Equipment",
    capacity: "0.5 – 30 t",
    standard: "EN 818-7",
    safetyFactor: "4:1",
    image: "assets/images/img1.jpeg",
    gallery: ["assets/images/img1.jpeg", "assets/images/img5.jpeg", "assets/images/img4.jpeg"],
    shortDesc: "Heavy-duty manual chain hoist engineered for site rigging, plant maintenance, and confined lifts with dual-pawl Weston brake.",
    variants: ["0.5 t (3m lift)", "1.0 t (3m lift)", "2.0 t (3m lift)", "3.0 t (3m lift)", "5.0 t (3m lift)", "10.0 t (3m lift)"],
    specs: [
      { model: "CHB-005", wll: "0.5 t", proofLoad: "0.75 t", chainFalls: "1", loadChain: "6 x 18 mm", stdLift: "3 m", weight: "10.5 kg" },
      { model: "CHB-010", wll: "1.0 t", proofLoad: "1.50 t", chainFalls: "1", loadChain: "6 x 18 mm", stdLift: "3 m", weight: "12.0 kg" },
      { model: "CHB-020", wll: "2.0 t", proofLoad: "3.00 t", chainFalls: "1", loadChain: "8 x 24 mm", stdLift: "3 m", weight: "19.5 kg" },
      { model: "CHB-030", wll: "3.0 t", proofLoad: "4.50 t", chainFalls: "2", loadChain: "8 x 24 mm", stdLift: "3 m", weight: "24.0 kg" },
      { model: "CHB-050", wll: "5.0 t", proofLoad: "7.50 t", chainFalls: "2", loadChain: "10 x 30 mm", stdLift: "3 m", weight: "38.5 kg" }
    ],
    highlights: [
      "Dual-pawl Weston-style mechanical load brake for positive load holding",
      "Heat-treated Grade 80 alloy steel load chain calibrated to EN 818-7",
      "360° forged steel top and bottom swivel hooks with safety latches",
      "Individual serial number stamped with 1.5x proof-load test certificate"
    ]
  },
  {
    id: "electric-chain-block",
    name: "Electric Chain Block",
    fullName: "Electric Chain Block",
    series: "ELECTRIC HOIST",
    category: "hoisting",
    categoryLabel: "Hoisting Equipment",
    capacity: "0.5 – 10 t",
    standard: "3-phase · EN 14492-2",
    safetyFactor: "4:1",
    image: "assets/images/img5.jpeg",
    gallery: ["assets/images/img5.jpeg", "assets/images/img1.jpeg", "assets/images/img6.jpeg"],
    shortDesc: "Industrial 3-phase electric chain hoist with dual-speed control, electromagnetic disc brake, and upper/lower limit switches.",
    variants: ["0.5 t (3-Phase 400V)", "1.0 t (3-Phase 400V)", "2.0 t (3-Phase 400V)", "3.0 t (3-Phase 400V)", "5.0 t (3-Phase 400V)"],
    specs: [
      { model: "ECB-005", wll: "0.5 t", proofLoad: "0.625 t", chainFalls: "1", loadChain: "6.3 x 19 mm", stdLift: "6 m", weight: "32.0 kg" },
      { model: "ECB-010", wll: "1.0 t", proofLoad: "1.25 t", chainFalls: "1", loadChain: "7.1 x 21 mm", stdLift: "6 m", weight: "41.5 kg" },
      { model: "ECB-020", wll: "2.0 t", proofLoad: "2.50 t", chainFalls: "2", loadChain: "7.1 x 21 mm", stdLift: "6 m", weight: "54.0 kg" },
      { model: "ECB-030", wll: "3.0 t", proofLoad: "3.75 t", chainFalls: "2", loadChain: "10 x 28 mm", stdLift: "6 m", weight: "82.0 kg" },
      { model: "ECB-050", wll: "5.0 t", proofLoad: "6.25 t", chainFalls: "2", loadChain: "11.2 x 34 mm", stdLift: "6 m", weight: "108.0 kg" }
    ],
    highlights: [
      "IP55 weather-protected motor housing for workshop and site duty",
      "Fail-safe electromagnetic brake activates immediately on power loss",
      "Ergonomic 24V low-voltage pendant controller with emergency stop",
      "Supplied with chain bucket, limit switches, and load test certificate"
    ]
  },
  {
    id: "jlbh-lever-block",
    name: "Lever Block",
    fullName: "JLBH Series Lever Block",
    series: "JLBH SERIES",
    category: "hoisting",
    categoryLabel: "Hoisting Equipment",
    capacity: "0.25 – 9 t",
    standard: "BS EN 13157",
    safetyFactor: "4:1",
    image: "assets/images/img6.jpeg",
    gallery: ["assets/images/img6.jpeg", "assets/images/img1.jpeg", "assets/images/img4.jpeg"],
    shortDesc: "Compact ratchet lever hoist for pulling, tensioning, and lifting in tight spaces with free-wheel chain adjustment.",
    variants: ["0.75 t (1.5m lift)", "1.5 t (1.5m lift)", "3.0 t (1.5m lift)", "6.0 t (1.5m lift)", "9.0 t (1.5m lift)"],
    specs: [
      { model: "JLBH-075", wll: "0.75 t", proofLoad: "1.125 t", chainFalls: "1", loadChain: "6 x 18 mm", stdLift: "1.5 m", weight: "7.2 kg" },
      { model: "JLBH-150", wll: "1.5 t", proofLoad: "2.25 t", chainFalls: "1", loadChain: "8 x 24 mm", stdLift: "1.5 m", weight: "11.4 kg" },
      { model: "JLBH-300", wll: "3.0 t", proofLoad: "4.50 t", chainFalls: "1", loadChain: "10 x 30 mm", stdLift: "1.5 m", weight: "20.8 kg" },
      { model: "JLBH-600", wll: "6.0 t", proofLoad: "9.00 t", chainFalls: "2", loadChain: "10 x 30 mm", stdLift: "1.5 m", weight: "31.5 kg" },
      { model: "JLBH-900", wll: "9.0 t", proofLoad: "13.50 t", chainFalls: "3", loadChain: "10 x 30 mm", stdLift: "1.5 m", weight: "47.0 kg" }
    ],
    highlights: [
      "One-handed free-wheeling clutch for rapid slack chain positioning",
      "Rubberized non-slip lever handle with 360° ratchet arc operation",
      "Heavy-duty stamped steel body resists impact in steel erection",
      "Marked to BS EN 13157 and proof-tested at 1.5x rated WLL"
    ]
  },
  {
    id: "polyester-webbing-sling",
    name: "Polyester Webbing Sling",
    fullName: "Polyester Webbing Sling",
    series: "DUPLEX · FLAT WOVEN",
    category: "slings",
    categoryLabel: "Slings & Rigging",
    capacity: "1 – 10 t · 7:1 SF",
    standard: "EN 1492-1",
    safetyFactor: "7:1",
    image: "assets/images/img2.jpeg",
    gallery: ["assets/images/img2.jpeg", "assets/images/img4.jpeg", "assets/images/img1.jpeg"],
    shortDesc: "Color-coded duplex flat woven polyester lifting sling with reinforced becket eyes and durable protective wear sleeves.",
    variants: ["1 t Violet (2m)", "2 t Green (3m)", "3 t Yellow (4m)", "5 t Red (6m)", "8 t Blue (6m)", "10 t Orange (8m)"],
    specs: [
      { model: "PWS-01", wll: "1.0 t", proofLoad: "2.0 t", chainFalls: "Duplex", loadChain: "30 mm width", stdLift: "1–10 m", weight: "0.45 kg/m" },
      { model: "PWS-02", wll: "2.0 t", proofLoad: "4.0 t", chainFalls: "Duplex", loadChain: "60 mm width", stdLift: "1–12 m", weight: "0.85 kg/m" },
      { model: "PWS-03", wll: "3.0 t", proofLoad: "6.0 t", chainFalls: "Duplex", loadChain: "90 mm width", stdLift: "2–12 m", weight: "1.25 kg/m" },
      { model: "PWS-05", wll: "5.0 t", proofLoad: "10.0 t", chainFalls: "Duplex", loadChain: "150 mm width", stdLift: "2–12 m", weight: "2.10 kg/m" },
      { model: "PWS-10", wll: "10.0 t", proofLoad: "20.0 t", chainFalls: "Duplex", loadChain: "300 mm width", stdLift: "3–12 m", weight: "4.20 kg/m" }
    ],
    highlights: [
      "100% high-tenacity polyester webbing with low elongation (< 3% at WLL)",
      "Color-coded and striped to EN 1492-1 for instant capacity identification",
      "Reinforced soft lifting eyes for crane hooks and shackles",
      "Minimum 7:1 breaking load factor with protected blue/white capacity label"
    ]
  },
  {
    id: "cz-plate-clamp",
    name: "Plate Lifting Clamp",
    fullName: "CZ Series Plate Clamp",
    series: "CZ SERIES",
    category: "clamps",
    categoryLabel: "Lifting Clamps",
    capacity: "1 – 10 t",
    standard: "BS EN 13155",
    safetyFactor: "5:1",
    image: "assets/images/img3.jpeg",
    gallery: ["assets/images/img3.jpeg", "assets/images/img4.jpeg", "assets/images/img6.jpeg"],
    shortDesc: "Vertical steel plate lifting clamp featuring a safety lock lever and hardened toothed cam for gripping plates up to 30 HRC.",
    variants: ["1.0 t (0–20mm jaw)", "2.0 t (0–25mm jaw)", "3.0 t (0–32mm jaw)", "5.0 t (0–50mm jaw)", "8.0 t (0–60mm jaw)"],
    specs: [
      { model: "CZ-10", wll: "1.0 t", proofLoad: "2.0 t", chainFalls: "0–20 mm", loadChain: "Vertical", stdLift: "Locking", weight: "4.8 kg" },
      { model: "CZ-20", wll: "2.0 t", proofLoad: "4.0 t", chainFalls: "0–25 mm", loadChain: "Vertical", stdLift: "Locking", weight: "7.5 kg" },
      { model: "CZ-30", wll: "3.0 t", proofLoad: "6.0 t", chainFalls: "0–32 mm", loadChain: "Vertical", stdLift: "Locking", weight: "14.5 kg" },
      { model: "CZ-50", wll: "5.0 t", proofLoad: "10.0 t", chainFalls: "0–50 mm", loadChain: "Vertical", stdLift: "Locking", weight: "21.0 kg" }
    ],
    highlights: [
      "Positive spring-loaded locking latch holds pre-tension before lift begins",
      "Drop-forged alloy steel body with replaceable hardened gripping jaw",
      "Suitable for turning plates from horizontal to vertical through 180°",
      "Every clamp individually proof-load tested to 2x WLL per BS EN 13155"
    ]
  },
  {
    id: "g80-master-link",
    name: "Grade 80 Master Link",
    fullName: "Grade 80 Master Link",
    series: "G80 RIGGING",
    category: "chain-fittings",
    categoryLabel: "Grade 80 Chain & Fittings",
    capacity: "1.5 – 31.5 t",
    standard: "EN 1677-4",
    safetyFactor: "4:1",
    image: "assets/images/img4.jpeg",
    gallery: ["assets/images/img4.jpeg", "assets/images/img1.jpeg", "assets/images/img3.jpeg"],
    shortDesc: "Forged quenched-and-tempered Grade 80 alloy steel master link engineered for 1-leg, 2-leg, and multi-leg chain & wire rope slings.",
    variants: ["1.5 t (13mm)", "2.5 t (16mm)", "4.0 t (18mm)", "6.7 t (22mm)", "11.5 t (28mm)", "17.0 t (32mm)"],
    specs: [
      { model: "ML-13", wll: "1.5 t", proofLoad: "3.75 t", chainFalls: "13 mm", loadChain: "7–8 mm chain", stdLift: "Single", weight: "0.35 kg" },
      { model: "ML-16", wll: "2.5 t", proofLoad: "6.25 t", chainFalls: "16 mm", loadChain: "8 mm chain", stdLift: "1–2 Leg", weight: "0.58 kg" },
      { model: "ML-18", wll: "4.0 t", proofLoad: "10.0 t", chainFalls: "18 mm", loadChain: "10 mm chain", stdLift: "1–2 Leg", weight: "0.90 kg" },
      { model: "ML-22", wll: "6.7 t", proofLoad: "16.75 t", chainFalls: "22 mm", loadChain: "13 mm chain", stdLift: "1–2 Leg", weight: "1.62 kg" },
      { model: "ML-28", wll: "11.5 t", proofLoad: "28.75 t", chainFalls: "28 mm", loadChain: "16 mm chain", stdLift: "1–2 Leg", weight: "3.20 kg" }
    ],
    highlights: [
      "Quenched and tempered Grade 80 alloy steel with yellow/black finish",
      "100% magnaflux crack detection and 2.5x proof-load tested",
      "Stamped with batch traceability code, WLL, and EN 1677-4 marking",
      "Engineered for high-fatigue crane hook interfaces"
    ]
  },
  {
    id: "g80-clevis-hook",
    name: "Grade 80 Clevis Sling Hook",
    fullName: "Grade 80 Clevis Sling Hook",
    series: "G80 RIGGING",
    category: "chain-fittings",
    categoryLabel: "Grade 80 Chain & Fittings",
    capacity: "1.12 – 31.5 t",
    standard: "EN 1677-2",
    safetyFactor: "4:1",
    image: "assets/images/img4.jpeg",
    gallery: ["assets/images/img4.jpeg", "assets/images/img6.jpeg", "assets/images/img1.jpeg"],
    shortDesc: "Direct-connect Grade 80 clevis sling hook with heavy-duty forged safety latch for rapid chain sling assembly without coupling links.",
    variants: ["1.12 t (6mm)", "2.0 t (8mm)", "3.15 t (10mm)", "5.3 t (13mm)", "8.0 t (16mm)"],
    specs: [
      { model: "CSH-06", wll: "1.12 t", proofLoad: "2.80 t", chainFalls: "6 mm", loadChain: "Direct Pin", stdLift: "Forged Latch", weight: "0.30 kg" },
      { model: "CSH-08", wll: "2.0 t", proofLoad: "5.00 t", chainFalls: "8 mm", loadChain: "Direct Pin", stdLift: "Forged Latch", weight: "0.52 kg" },
      { model: "CSH-10", wll: "3.15 t", proofLoad: "7.88 t", chainFalls: "10 mm", loadChain: "Direct Pin", stdLift: "Forged Latch", weight: "0.95 kg" },
      { model: "CSH-13", wll: "5.3 t", proofLoad: "13.25 t", chainFalls: "13 mm", loadChain: "Direct Pin", stdLift: "Forged Latch", weight: "1.95 kg" }
    ],
    highlights: [
      "Direct clevis pin connection eliminates need for extra connector link",
      "Recessed heavy-duty spring latch prevents snagging under load",
      "4:1 minimum breaking factor and fatigue tested to 20,000 cycles",
      "Full replacement latch kits stocked individually"
    ]
  },
  {
    id: "beam-trolley-clamp",
    name: "Geared Beam Trolley & Clamp",
    fullName: "Geared Beam Trolley & Clamp",
    series: "BEAM RIGGING",
    category: "clamps",
    categoryLabel: "Lifting Clamps",
    capacity: "0.5 – 10 t",
    standard: "BS EN 13157",
    safetyFactor: "4:1",
    image: "assets/images/img3.jpeg",
    gallery: ["assets/images/img3.jpeg", "assets/images/img1.jpeg", "assets/images/img5.jpeg"],
    shortDesc: "Adjustable flange beam trolley and anchor clamp designed to suspend chain blocks and hoists cleanly along I-beams and H-beams.",
    variants: ["0.5 t (50–150mm beam)", "1.0 t (64–203mm beam)", "2.0 t (88–203mm beam)", "3.0 t (100–203mm beam)", "5.0 t (114–220mm beam)"],
    specs: [
      { model: "GBT-010", wll: "1.0 t", proofLoad: "1.50 t", chainFalls: "64–203 mm", loadChain: "Hand Chain 3m", stdLift: "Sealed Bearings", weight: "14.2 kg" },
      { model: "GBT-020", wll: "2.0 t", proofLoad: "3.00 t", chainFalls: "88–203 mm", loadChain: "Hand Chain 3m", stdLift: "Sealed Bearings", weight: "22.5 kg" },
      { model: "GBT-030", wll: "3.0 t", proofLoad: "4.50 t", chainFalls: "100–203 mm", loadChain: "Hand Chain 3m", stdLift: "Sealed Bearings", weight: "33.0 kg" },
      { model: "GBT-050", wll: "5.0 t", proofLoad: "7.50 t", chainFalls: "114–220 mm", loadChain: "Hand Chain 3m", stdLift: "Sealed Bearings", weight: "51.0 kg" }
    ],
    highlights: [
      "Precision machined steel wheels run smoothly on tapered or flat flanges",
      "Anti-drop bumper plates protect wheels and prevent derailment",
      "Quick-adjust threaded suspension shaft with spacer washers",
      "Proof-load tested at 1.5x rated WLL prior to dispatch"
    ]
  }
];
