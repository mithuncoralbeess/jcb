// ==========================================
// JCB Lift Tech - Product Catalogue Data (27 Products across 4 Categories)
// ==========================================
window.JCB_PRODUCTS = [
  // 1. HOISTING EQUIPMENT (8)
  {
    id: "chb-chain-block",
    name: "Chain Block",
    fullName: "CHB Series Chain Block",
    series: "HOISTING EQUIPMENT",
    category: "hoisting",
    categoryLabel: "Hoisting Equipment",
    capacity: "0.5 – 30 t",
    standard: "EN 818-7",
    safetyFactor: "4:1",
    image: "assets/images/img1.jpeg",
    gallery: ["assets/images/img1.jpeg", "assets/images/img5.jpeg", "assets/images/img6.jpeg"],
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
    series: "HOISTING EQUIPMENT",
    category: "hoisting",
    categoryLabel: "Hoisting Equipment",
    capacity: "0.5 – 10 t",
    standard: "3-phase · EN 14492-2",
    safetyFactor: "4:1",
    image: "assets/images/img5.jpeg",
    gallery: ["assets/images/img5.jpeg", "assets/images/img1.jpeg", "assets/images/img6.jpeg"],
    shortDesc: "Industrial 3-phase electric chain hoist with dual-speed control, electromagnetic disc brake, and upper/lower limit switches.",
    variants: ["0.5 t (400V)", "1.0 t (400V)", "2.0 t (400V)", "3.0 t (400V)", "5.0 t (400V)"],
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
    id: "geared-trolley",
    name: "Geared Trolley",
    fullName: "Geared Beam Trolley",
    series: "HOISTING EQUIPMENT",
    category: "hoisting",
    categoryLabel: "Hoisting Equipment",
    capacity: "0.5 – 10 t",
    standard: "BS EN 13157",
    safetyFactor: "4:1",
    image: "assets/images/img1.jpeg",
    gallery: ["assets/images/img1.jpeg", "assets/images/img3.jpeg", "assets/images/img5.jpeg"],
    shortDesc: "Hand-chain geared girder trolley providing smooth, controlled horizontal load traversal along I-beams and H-beams.",
    variants: ["1.0 t (64–203mm)", "2.0 t (88–203mm)", "3.0 t (100–203mm)", "5.0 t (114–220mm)", "10.0 t (124–220mm)"],
    specs: [
      { model: "GT-010", wll: "1.0 t", proofLoad: "1.50 t", chainFalls: "64–203 mm", loadChain: "3 m Hand Chain", stdLift: "Geared", weight: "14.2 kg" },
      { model: "GT-020", wll: "2.0 t", proofLoad: "3.00 t", chainFalls: "88–203 mm", loadChain: "3 m Hand Chain", stdLift: "Geared", weight: "22.5 kg" },
      { model: "GT-030", wll: "3.0 t", proofLoad: "4.50 t", chainFalls: "100–203 mm", loadChain: "3 m Hand Chain", stdLift: "Geared", weight: "33.0 kg" },
      { model: "GT-050", wll: "5.0 t", proofLoad: "7.50 t", chainFalls: "114–220 mm", loadChain: "3 m Hand Chain", stdLift: "Geared", weight: "51.0 kg" }
    ],
    highlights: [
      "Precision-machined steel wheels suit tapered and flat beam flanges",
      "Anti-drop bumper plates protect wheels and prevent derailment",
      "Sealed ball bearings minimize rolling resistance under full load",
      "Proof-load tested at 1.5x rated WLL with serial test certificate"
    ]
  },
  {
    id: "electric-gear-trolley",
    name: "Electric Gear Trolley",
    fullName: "Electric Gear Trolley",
    series: "HOISTING EQUIPMENT",
    category: "hoisting",
    categoryLabel: "Hoisting Equipment",
    capacity: "1.0 – 10 t",
    standard: "EN 14492-2",
    safetyFactor: "4:1",
    image: "assets/images/img5.jpeg",
    gallery: ["assets/images/img5.jpeg", "assets/images/img1.jpeg", "assets/images/img3.jpeg"],
    shortDesc: "Motorized 3-phase electric trolley engineered to pair directly with electric chain hoists for rapid overhead beam travel.",
    variants: ["1.0 t (400V)", "2.0 t (400V)", "3.0 t (400V)", "5.0 t (400V)", "10.0 t (400V)"],
    specs: [
      { model: "EGT-010", wll: "1.0 t", proofLoad: "1.25 t", chainFalls: "68–150 mm", loadChain: "21 m/min", stdLift: "3-Phase 400V", weight: "28.0 kg" },
      { model: "EGT-020", wll: "2.0 t", proofLoad: "2.50 t", chainFalls: "82–178 mm", loadChain: "21 m/min", stdLift: "3-Phase 400V", weight: "36.0 kg" },
      { model: "EGT-030", wll: "3.0 t", proofLoad: "3.75 t", chainFalls: "100–178 mm", loadChain: "21 m/min", stdLift: "3-Phase 400V", weight: "49.0 kg" },
      { model: "EGT-050", wll: "5.0 t", proofLoad: "6.25 t", chainFalls: "100–178 mm", loadChain: "11 m/min", stdLift: "3-Phase 400V", weight: "64.0 kg" }
    ],
    highlights: [
      "Integrated electromagnetic disc brake for smooth start/stop positioning",
      "Hardened steel drive wheels with anti-tilt guide rollers",
      "IP54 control enclosure with thermal overload protection",
      "Individually tested prior to dispatch with 2.1 DoC certificate"
    ]
  },
  {
    id: "jlbh-lever-block",
    name: "Lever Block",
    fullName: "JLBH Series Lever Block",
    series: "HOISTING EQUIPMENT",
    category: "hoisting",
    categoryLabel: "Hoisting Equipment",
    capacity: "0.25 – 9 t",
    standard: "BS EN 13157",
    safetyFactor: "4:1",
    image: "assets/images/img6.jpeg",
    gallery: ["assets/images/img6.jpeg", "assets/images/img1.jpeg", "assets/images/img4.jpeg"],
    shortDesc: "Compact ratchet lever hoist for pulling, tensioning, and lifting in tight spaces with free-wheel chain adjustment.",
    variants: ["0.75 t (1.5m)", "1.5 t (1.5m)", "3.0 t (1.5m)", "6.0 t (1.5m)", "9.0 t (1.5m)"],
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
    id: "hand-winch",
    name: "Hand Winch",
    fullName: "Heavy-Duty Hand Winch",
    series: "HOISTING EQUIPMENT",
    category: "hoisting",
    categoryLabel: "Hoisting Equipment",
    capacity: "0.5 – 3 t",
    standard: "BS EN 13157",
    safetyFactor: "4:1",
    image: "assets/images/img6.jpeg",
    gallery: ["assets/images/img6.jpeg", "assets/images/img1.jpeg", "assets/images/img4.jpeg"],
    shortDesc: "Self-braking spur-gear manual wire rope winch designed for pulling, dragging, and vertical hoisting in workshops and marine sites.",
    variants: ["500 kg (20m rope)", "1000 kg (20m rope)", "2000 kg (25m rope)", "3000 kg (25m rope)"],
    specs: [
      { model: "HW-500", wll: "0.5 t", proofLoad: "0.75 t", chainFalls: "Single Drum", loadChain: "6 mm Wire Rope", stdLift: "20 m", weight: "11.5 kg" },
      { model: "HW-1000", wll: "1.0 t", proofLoad: "1.50 t", chainFalls: "Single Drum", loadChain: "8 mm Wire Rope", stdLift: "20 m", weight: "16.8 kg" },
      { model: "HW-2000", wll: "2.0 t", proofLoad: "3.00 t", chainFalls: "Double Gear", loadChain: "10 mm Wire Rope", stdLift: "25 m", weight: "24.0 kg" }
    ],
    highlights: [
      "Automatic load-pressure Weston brake holds load safely at any height",
      "Precision heat-treated spur gears enclosed against dust and debris",
      "Corrosion-resistant powder-coated steel chassis for Gulf worksites",
      "Supplied with certified wire rope assembly and forged hook"
    ]
  },
  {
    id: "electric-winch",
    name: "Electric Winch",
    fullName: "Industrial Electric Winch",
    series: "HOISTING EQUIPMENT",
    category: "hoisting",
    categoryLabel: "Hoisting Equipment",
    capacity: "0.5 – 5 t",
    standard: "EN 14492-1",
    safetyFactor: "4:1",
    image: "assets/images/img5.jpeg",
    gallery: ["assets/images/img5.jpeg", "assets/images/img6.jpeg", "assets/images/img1.jpeg"],
    shortDesc: "High-duty motorized wire rope winch built for heavy construction hauling, marine mooring, and industrial lifting.",
    variants: ["0.5 t (230V/400V)", "1.0 t (400V)", "2.0 t (400V)", "3.0 t (400V)", "5.0 t (400V)"],
    specs: [
      { model: "EW-050", wll: "0.5 t", proofLoad: "0.625 t", chainFalls: "30 m Drum", loadChain: "8 mm Wire Rope", stdLift: "14 m/min", weight: "48.0 kg" },
      { model: "EW-100", wll: "1.0 t", proofLoad: "1.25 t", chainFalls: "60 m Drum", loadChain: "11 mm Wire Rope", stdLift: "16 m/min", weight: "125.0 kg" },
      { model: "EW-200", wll: "2.0 t", proofLoad: "2.50 t", chainFalls: "80 m Drum", loadChain: "14 mm Wire Rope", stdLift: "16 m/min", weight: "210.0 kg" },
      { model: "EW-500", wll: "5.0 t", proofLoad: "6.25 t", chainFalls: "100 m Drum", loadChain: "20 mm Wire Rope", stdLift: "12 m/min", weight: "460.0 kg" }
    ],
    highlights: [
      "Heavy-duty planetary gearbox with fail-safe electromagnetic brake",
      "High-tensile galvanized steel wire rope wound cleanly on grooved drum",
      "IP55 weatherproof pendant and optional wireless remote control",
      "Factory proof-tested with 2.1 Declaration of Conformity"
    ]
  },
  {
    id: "tirfor",
    name: "Tirfor",
    fullName: "Tirfor Wire Rope Pulling Hoist",
    series: "HOISTING EQUIPMENT",
    category: "hoisting",
    categoryLabel: "Hoisting Equipment",
    capacity: "0.8 – 5.4 t",
    standard: "BS EN 13157",
    safetyFactor: "5:1",
    image: "assets/images/img6.jpeg",
    gallery: ["assets/images/img6.jpeg", "assets/images/img1.jpeg", "assets/images/img3.jpeg"],
    shortDesc: "Portable manual wire rope jaw-grip hoist offering unlimited pulling length for rigging, tensioning, and rescue operations.",
    variants: ["800 kg (20m rope)", "1600 kg (20m rope)", "3200 kg (20m rope)", "5400 kg (20m rope)"],
    specs: [
      { model: "TF-080", wll: "0.8 t", proofLoad: "1.20 t", chainFalls: "Jaw Grip", loadChain: "8.3 mm Rope", stdLift: "20 m", weight: "8.4 kg" },
      { model: "TF-160", wll: "1.6 t", proofLoad: "2.40 t", chainFalls: "Jaw Grip", loadChain: "11 mm Rope", stdLift: "20 m", weight: "13.5 kg" },
      { model: "TF-320", wll: "3.2 t", proofLoad: "4.80 t", chainFalls: "Jaw Grip", loadChain: "16 mm Rope", stdLift: "20 m", weight: "23.0 kg" },
      { model: "TF-540", wll: "5.4 t", proofLoad: "8.10 t", chainFalls: "Jaw Grip", loadChain: "20 mm Rope", stdLift: "20 m", weight: "46.0 kg" }
    ],
    highlights: [
      "Pass-through self-clamping jaws work at any angle with unlimited rope travel",
      "Telescopic operating handle with built-in shear-pin overload protection",
      "Lightweight high-strength aluminium alloy housing",
      "Supplied complete with 20m coiled steel wire rope and safety hook"
    ]
  },

  // 2. POLYESTER SLING (2)
  {
    id: "polyester-webbing-sling",
    name: "Webbing Slings (Polyester)",
    fullName: "Webbing Slings (Polyester)",
    series: "POLYESTER SLING",
    category: "slings",
    categoryLabel: "Polyester Sling",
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
      "Minimum 7:1 breaking load factor with protected capacity label"
    ]
  },
  {
    id: "round-sling",
    name: "Round Sling",
    fullName: "Endless Polyester Round Sling",
    series: "POLYESTER SLING",
    category: "slings",
    categoryLabel: "Polyester Sling",
    capacity: "1 – 20 t · 7:1 SF",
    standard: "EN 1492-2",
    safetyFactor: "7:1",
    image: "assets/images/img2.jpeg",
    gallery: ["assets/images/img2.jpeg", "assets/images/img1.jpeg", "assets/images/img4.jpeg"],
    shortDesc: "Flexible endless polyester round sling with double-layer tubular protective sleeve for delicate, cylindrical, and heavy lifts.",
    variants: ["1 t Violet (2m EWL)", "2 t Green (3m EWL)", "3 t Yellow (4m EWL)", "5 t Red (6m EWL)", "10 t Orange (6m EWL)"],
    specs: [
      { model: "RS-01", wll: "1.0 t", proofLoad: "2.0 t", chainFalls: "Endless Loop", loadChain: "Violet Sleeve", stdLift: "1–10 m EWL", weight: "0.35 kg/m" },
      { model: "RS-02", wll: "2.0 t", proofLoad: "4.0 t", chainFalls: "Endless Loop", loadChain: "Green Sleeve", stdLift: "1–12 m EWL", weight: "0.60 kg/m" },
      { model: "RS-03", wll: "3.0 t", proofLoad: "6.0 t", chainFalls: "Endless Loop", loadChain: "Yellow Sleeve", stdLift: "2–12 m EWL", weight: "0.95 kg/m" },
      { model: "RS-05", wll: "5.0 t", proofLoad: "10.0 t", chainFalls: "Endless Loop", loadChain: "Red Sleeve", stdLift: "2–12 m EWL", weight: "1.45 kg/m" },
      { model: "RS-10", wll: "10.0 t", proofLoad: "20.0 t", chainFalls: "Endless Loop", loadChain: "Orange Sleeve", stdLift: "3–12 m EWL", weight: "2.90 kg/m" }
    ],
    highlights: [
      "Continuous 100% polyester load-bearing core inside abrasion-resistant sleeve",
      "Adapts cleanly to load contours without marring machined or coated surfaces",
      "7:1 safety factor color-coded strictly to EN 1492-2",
      "Serialised traceability tag protected inside heavy-duty clear sleeve"
    ]
  },

  // 3. CLAMPS (5)
  {
    id: "horizontal-plate-clamp",
    name: "Horizontal Plate Lifting Clamp",
    fullName: "Horizontal Plate Lifting Clamp",
    series: "CLAMPS",
    category: "clamps",
    categoryLabel: "Clamps",
    capacity: "1 – 12 t (Pair)",
    standard: "BS EN 13155",
    safetyFactor: "5:1",
    image: "assets/images/img3.jpeg",
    gallery: ["assets/images/img3.jpeg", "assets/images/img4.jpeg", "assets/images/img6.jpeg"],
    shortDesc: "Designed to be used in pairs for safe horizontal lifting and transport of flat steel plates and structural sections.",
    variants: ["1.0 t / pair", "2.0 t / pair", "3.0 t / pair", "5.0 t / pair", "10.0 t / pair"],
    specs: [
      { model: "HPC-10", wll: "1.0 t (pair)", proofLoad: "2.0 t", chainFalls: "0–35 mm", loadChain: "Horizontal", stdLift: "Pair Use", weight: "3.6 kg" },
      { model: "HPC-20", wll: "2.0 t (pair)", proofLoad: "4.0 t", chainFalls: "0–45 mm", loadChain: "Horizontal", stdLift: "Pair Use", weight: "6.4 kg" },
      { model: "HPC-30", wll: "3.0 t (pair)", proofLoad: "6.0 t", chainFalls: "0–50 mm", loadChain: "Horizontal", stdLift: "Pair Use", weight: "9.8 kg" },
      { model: "HPC-50", wll: "5.0 t (pair)", proofLoad: "10.0 t", chainFalls: "0–60 mm", loadChain: "Horizontal", stdLift: "Pair Use", weight: "15.5 kg" }
    ],
    highlights: [
      "Compact, lightweight forged body makes positioning easy on thick plates",
      "Hardened serrated gripping pad resists wear under repeated plate lifts",
      "Spring-assisted jaw alignment with heavy lifting shackle",
      "Proof-load tested at 2x WLL per BS EN 13155"
    ]
  },
  {
    id: "vertical-universal-beam-clamp",
    name: "Vertical Universal Beam Clamp",
    fullName: "Vertical Universal Beam Clamp",
    series: "CLAMPS",
    category: "clamps",
    categoryLabel: "Clamps",
    capacity: "1 – 10 t",
    standard: "BS EN 13155",
    safetyFactor: "5:1",
    image: "assets/images/img3.jpeg",
    gallery: ["assets/images/img3.jpeg", "assets/images/img1.jpeg", "assets/images/img4.jpeg"],
    shortDesc: "Vertical lifting clamp with articulated lifting eye and safety lock lever engineered for vertical steel plate and beam handling.",
    variants: ["1.0 t (0–20mm)", "2.0 t (0–25mm)", "3.0 t (0–32mm)", "5.0 t (0–50mm)"],
    specs: [
      { model: "VUBC-10", wll: "1.0 t", proofLoad: "2.0 t", chainFalls: "0–20 mm", loadChain: "Vertical", stdLift: "Lock Lever", weight: "4.8 kg" },
      { model: "VUBC-20", wll: "2.0 t", proofLoad: "4.0 t", chainFalls: "0–25 mm", loadChain: "Vertical", stdLift: "Lock Lever", weight: "7.5 kg" },
      { model: "VUBC-30", wll: "3.0 t", proofLoad: "6.0 t", chainFalls: "0–32 mm", loadChain: "Vertical", stdLift: "Lock Lever", weight: "14.5 kg" },
      { model: "VUBC-50", wll: "5.0 t", proofLoad: "10.0 t", chainFalls: "0–50 mm", loadChain: "Vertical", stdLift: "Lock Lever", weight: "21.0 kg" }
    ],
    highlights: [
      "Universal articulated lifting shackle grips safely across angled pulls",
      "Positive locking lever keeps clamp pre-tensioned prior to lift",
      "Drop-forged alloy steel body with replaceable hardened cam",
      "Individually proof-tested to 2x WLL with serial test certificate"
    ]
  },
  {
    id: "beam-clamp-vbc-ys",
    name: "Beam Clamp VBC – YS",
    fullName: "Beam Clamp VBC – YS",
    series: "CLAMPS",
    category: "clamps",
    categoryLabel: "Clamps",
    capacity: "1 – 10 t",
    standard: "BS EN 13155",
    safetyFactor: "4:1",
    image: "assets/images/img3.jpeg",
    gallery: ["assets/images/img3.jpeg", "assets/images/img6.jpeg", "assets/images/img1.jpeg"],
    shortDesc: "Quick-fit screw-spindle girder beam clamp providing a secure, low-headroom hoist suspension anchor on structural I-beams.",
    variants: ["1.0 t (75–230mm)", "2.0 t (75–230mm)", "3.0 t (80–320mm)", "5.0 t (90–320mm)", "10.0 t (90–350mm)"],
    specs: [
      { model: "VBC-YS-1", wll: "1.0 t", proofLoad: "1.50 t", chainFalls: "75–230 mm", loadChain: "Beam Flange", stdLift: "Fixed Eye", weight: "3.8 kg" },
      { model: "VBC-YS-2", wll: "2.0 t", proofLoad: "3.00 t", chainFalls: "75–230 mm", loadChain: "Beam Flange", stdLift: "Fixed Eye", weight: "4.6 kg" },
      { model: "VBC-YS-3", wll: "3.0 t", proofLoad: "4.50 t", chainFalls: "80–320 mm", loadChain: "Beam Flange", stdLift: "Fixed Eye", weight: "9.2 kg" },
      { model: "VBC-YS-5", wll: "5.0 t", proofLoad: "7.50 t", chainFalls: "90–320 mm", loadChain: "Beam Flange", stdLift: "Fixed Eye", weight: "11.0 kg" }
    ],
    highlights: [
      "Low-headroom built-in suspension bar maximizes usable lift height",
      "Threaded central spindle locks firmly onto wide beam flange ranges",
      "Special jaw profile reduces bending stress on I-beam flanges",
      "Tested to BS EN 13155 with individual proof-load certificate"
    ]
  },
  {
    id: "universal-beam-clamp",
    name: "Universal Beam Clamp",
    fullName: "Universal Beam Clamp",
    series: "CLAMPS",
    category: "clamps",
    categoryLabel: "Clamps",
    capacity: "1 – 10 t",
    standard: "BS EN 13155",
    safetyFactor: "4:1",
    image: "assets/images/img3.jpeg",
    gallery: ["assets/images/img3.jpeg", "assets/images/img5.jpeg", "assets/images/img4.jpeg"],
    shortDesc: "Heavy-duty structural rigging beam clamp designed for lifting beams, pulling girders, and suspending chain hoists safely.",
    variants: ["1.0 t (75–220mm)", "2.0 t (75–220mm)", "3.0 t (80–310mm)", "5.0 t (90–310mm)"],
    specs: [
      { model: "UBC-10", wll: "1.0 t", proofLoad: "2.0 t", chainFalls: "75–220 mm", loadChain: "Rigging Point", stdLift: "Screw Lock", weight: "4.1 kg" },
      { model: "UBC-20", wll: "2.0 t", proofLoad: "4.0 t", chainFalls: "75–220 mm", loadChain: "Rigging Point", stdLift: "Screw Lock", weight: "5.0 kg" },
      { model: "UBC-30", wll: "3.0 t", proofLoad: "6.0 t", chainFalls: "80–310 mm", loadChain: "Rigging Point", stdLift: "Screw Lock", weight: "9.6 kg" },
      { model: "UBC-50", wll: "5.0 t", proofLoad: "10.0 t", chainFalls: "90–310 mm", loadChain: "Rigging Point", stdLift: "Screw Lock", weight: "11.5 kg" }
    ],
    highlights: [
      "Rapid installation without tools via heavy-duty hand-turn spindle",
      "High-strength alloy steel jaws distribute clamping force evenly",
      "Integrated shackle/eye suits hook-mounted chain & lever blocks",
      "Supplied with serial number and BS EN 13155 test certificate"
    ]
  },
  {
    id: "pipe-lifting-clamps",
    name: "Pipe Lifting Clamps",
    fullName: "Pipe Lifting Clamps",
    series: "CLAMPS",
    category: "clamps",
    categoryLabel: "Clamps",
    capacity: "1.5 – 10 t",
    standard: "BS EN 13155",
    safetyFactor: "5:1",
    image: "assets/images/img3.jpeg",
    gallery: ["assets/images/img3.jpeg", "assets/images/img2.jpeg", "assets/images/img4.jpeg"],
    shortDesc: "Engineered in pairs for balanced, non-slip lifting of steel pipes, culverts, and cylindrical tubes in trenching and fabrication.",
    variants: ["1.5 t / pair", "3.0 t / pair", "6.0 t / pair", "10.0 t / pair"],
    specs: [
      { model: "PLC-15", wll: "1.5 t (pair)", proofLoad: "3.0 t", chainFalls: "150–400 mm Ø", loadChain: "Pair Use", stdLift: "Rubber Lined", weight: "5.2 kg" },
      { model: "PLC-30", wll: "3.0 t (pair)", proofLoad: "6.0 t", chainFalls: "200–600 mm Ø", loadChain: "Pair Use", stdLift: "Rubber Lined", weight: "9.4 kg" },
      { model: "PLC-60", wll: "6.0 t (pair)", proofLoad: "12.0 t", chainFalls: "300–900 mm Ø", loadChain: "Pair Use", stdLift: "Hardened Pad", weight: "16.8 kg" }
    ],
    highlights: [
      "Contoured jaw profile prevents ovalization and surface damage on pipes",
      "Available with polyurethane or hardened steel grip pads",
      "Designed for 2-leg wire rope or chain sling suspension",
      "Individually proof-tested with 2.1 Declaration of Conformity"
    ]
  },

  // 4. GRADE 80 PRODUCTS (12)
  {
    id: "g80-connecting-link",
    name: "Connecting Link Chain",
    fullName: "Grade 80 Connecting Link Chain",
    series: "GRADE 80 PRODUCTS",
    category: "chain-fittings",
    categoryLabel: "Grade 80 Products",
    capacity: "1.12 – 31.5 t",
    standard: "EN 1677-1",
    safetyFactor: "4:1",
    image: "assets/images/img4.jpeg",
    gallery: ["assets/images/img4.jpeg", "assets/images/img1.jpeg", "assets/images/img3.jpeg"],
    shortDesc: "Forged Grade 80 hammerlock connecting link used to join chain legs directly to master links, hooks, and rigging fittings.",
    variants: ["6 mm (1.12 t)", "8 mm (2.0 t)", "10 mm (3.15 t)", "13 mm (5.3 t)", "16 mm (8.0 t)", "20 mm (12.5 t)"],
    specs: [
      { model: "G80-CL-06", wll: "1.12 t", proofLoad: "2.80 t", chainFalls: "6 mm", loadChain: "Pin & Collar", stdLift: "Hammerlock", weight: "0.08 kg" },
      { model: "G80-CL-08", wll: "2.00 t", proofLoad: "5.00 t", chainFalls: "8 mm", loadChain: "Pin & Collar", stdLift: "Hammerlock", weight: "0.18 kg" },
      { model: "G80-CL-10", wll: "3.15 t", proofLoad: "7.88 t", chainFalls: "10 mm", loadChain: "Pin & Collar", stdLift: "Hammerlock", weight: "0.34 kg" },
      { model: "G80-CL-13", wll: "5.30 t", proofLoad: "13.25 t", chainFalls: "13 mm", loadChain: "Pin & Collar", stdLift: "Hammerlock", weight: "0.68 kg" }
    ],
    highlights: [
      "Drop-forged quenched & tempered Grade 80 alloy steel",
      "100% magnaflux crack detection and 2.5x proof-load tested",
      "Retaining collar locks load pin securely without special tools",
      "Stamped with batch code, size, and EN 1677-1 compliance"
    ]
  },
  {
    id: "g80-master-link",
    name: "Single Master Link Chain",
    fullName: "Grade 80 Single Master Link Chain",
    series: "GRADE 80 PRODUCTS",
    category: "chain-fittings",
    categoryLabel: "Grade 80 Products",
    capacity: "1.5 – 31.5 t",
    standard: "EN 1677-4",
    safetyFactor: "4:1",
    image: "assets/images/img4.jpeg",
    gallery: ["assets/images/img4.jpeg", "assets/images/img1.jpeg", "assets/images/img3.jpeg"],
    shortDesc: "Forged alloy steel Grade 80 single master link engineered for 1-leg and 2-leg chain or wire rope sling assemblies.",
    variants: ["13 mm (1.5 t)", "16 mm (2.5 t)", "18 mm (4.0 t)", "22 mm (6.7 t)", "28 mm (11.5 t)"],
    specs: [
      { model: "ML-13", wll: "1.5 t", proofLoad: "3.75 t", chainFalls: "13 mm", loadChain: "7–8 mm chain", stdLift: "1-Leg", weight: "0.35 kg" },
      { model: "ML-16", wll: "2.5 t", proofLoad: "6.25 t", chainFalls: "16 mm", loadChain: "8 mm chain", stdLift: "1–2 Leg", weight: "0.58 kg" },
      { model: "ML-18", wll: "4.0 t", proofLoad: "10.0 t", chainFalls: "18 mm", loadChain: "10 mm chain", stdLift: "1–2 Leg", weight: "0.90 kg" },
      { model: "ML-22", wll: "6.7 t", proofLoad: "16.75 t", chainFalls: "22 mm", loadChain: "13 mm chain", stdLift: "1–2 Leg", weight: "1.62 kg" }
    ],
    highlights: [
      "Quenched and tempered Grade 80 alloy steel with yellow/black finish",
      "100% magnaflux crack detection and 2.5x proof-load tested",
      "Engineered for high-fatigue crane hook interfaces",
      "Stamped with traceability code and EN 1677-4 marking"
    ]
  },
  {
    id: "g80-quad-master-link",
    name: "Quad Master Link",
    fullName: "Grade 80 Quad Master Link Assembly",
    series: "GRADE 80 PRODUCTS",
    category: "chain-fittings",
    categoryLabel: "Grade 80 Products",
    capacity: "2.36 – 45 t",
    standard: "EN 1677-4",
    safetyFactor: "4:1",
    image: "assets/images/img4.jpeg",
    gallery: ["assets/images/img4.jpeg", "assets/images/img3.jpeg", "assets/images/img1.jpeg"],
    shortDesc: "Master link with two permanently joined sub-links designed for 3-leg and 4-leg heavy chain & wire rope sling assemblies.",
    variants: ["6 mm 3/4-leg (2.36 t)", "8 mm 3/4-leg (4.25 t)", "10 mm 3/4-leg (6.7 t)", "13 mm 3/4-leg (11.2 t)", "16 mm 3/4-leg (17.0 t)"],
    specs: [
      { model: "QML-06", wll: "2.36 t", proofLoad: "5.90 t", chainFalls: "16 / 13 mm", loadChain: "6 mm 3/4-Leg", stdLift: "0°–45°", weight: "0.92 kg" },
      { model: "QML-08", wll: "4.25 t", proofLoad: "10.6 t", chainFalls: "20 / 16 mm", loadChain: "8 mm 3/4-Leg", stdLift: "0°–45°", weight: "1.75 kg" },
      { model: "QML-10", wll: "6.70 t", proofLoad: "16.75 t", chainFalls: "22 / 18 mm", loadChain: "10 mm 3/4-Leg", stdLift: "0°–45°", weight: "2.85 kg" },
      { model: "QML-13", wll: "11.2 t", proofLoad: "28.0 t", chainFalls: "28 / 22 mm", loadChain: "13 mm 3/4-Leg", stdLift: "0°–45°", weight: "5.40 kg" }
    ],
    highlights: [
      "Sub-links prevent sling leg crowding on single crane hooks",
      "Forged Grade 80 alloy steel fatigue tested to 20,000 load cycles",
      "Individually proof-tested to 2.5x WLL with serial certificate",
      "Marked strictly to EN 1677-4 requirements"
    ]
  },
  {
    id: "g80-eye-hook-latch",
    name: "Eye Hook With Latch",
    fullName: "Grade 80 Eye Hook With Latch",
    series: "GRADE 80 PRODUCTS",
    category: "chain-fittings",
    categoryLabel: "Grade 80 Products",
    capacity: "1.12 – 31.5 t",
    standard: "EN 1677-2",
    safetyFactor: "4:1",
    image: "assets/images/img4.jpeg",
    gallery: ["assets/images/img4.jpeg", "assets/images/img6.jpeg", "assets/images/img1.jpeg"],
    shortDesc: "Heavy-duty Grade 80 forged eye sling hook with recessed spring-loaded safety latch for chain and wire rope slings.",
    variants: ["6 mm (1.12 t)", "8 mm (2.0 t)", "10 mm (3.15 t)", "13 mm (5.3 t)", "16 mm (8.0 t)"],
    specs: [
      { model: "EHL-06", wll: "1.12 t", proofLoad: "2.80 t", chainFalls: "6 mm", loadChain: "Eye Ring", stdLift: "Forged Latch", weight: "0.32 kg" },
      { model: "EHL-08", wll: "2.00 t", proofLoad: "5.00 t", chainFalls: "8 mm", loadChain: "Eye Ring", stdLift: "Forged Latch", weight: "0.55 kg" },
      { model: "EHL-10", wll: "3.15 t", proofLoad: "7.88 t", chainFalls: "10 mm", loadChain: "Eye Ring", stdLift: "Forged Latch", weight: "0.98 kg" },
      { model: "EHL-13", wll: "5.30 t", proofLoad: "13.25 t", chainFalls: "13 mm", loadChain: "Eye Ring", stdLift: "Forged Latch", weight: "2.05 kg" }
    ],
    highlights: [
      "Wide eye opening accepts connecting links, shackles, or thimbles",
      "Heavy-duty stamped steel latch engages hook tip notch positively",
      "4:1 minimum breaking load factor per EN 1677-2",
      "Replacement latch kits stocked individually"
    ]
  },
  {
    id: "g80-clevis-hook",
    name: "Clevis Hook With Latch",
    fullName: "Grade 80 Clevis Hook With Latch",
    series: "GRADE 80 PRODUCTS",
    category: "chain-fittings",
    categoryLabel: "Grade 80 Products",
    capacity: "1.12 – 31.5 t",
    standard: "EN 1677-2",
    safetyFactor: "4:1",
    image: "assets/images/img4.jpeg",
    gallery: ["assets/images/img4.jpeg", "assets/images/img6.jpeg", "assets/images/img1.jpeg"],
    shortDesc: "Direct-connect Grade 80 clevis sling hook with heavy-duty forged safety latch for rapid chain sling assembly.",
    variants: ["6 mm (1.12 t)", "8 mm (2.0 t)", "10 mm (3.15 t)", "13 mm (5.3 t)", "16 mm (8.0 t)"],
    specs: [
      { model: "CSH-06", wll: "1.12 t", proofLoad: "2.80 t", chainFalls: "6 mm", loadChain: "Direct Pin", stdLift: "Forged Latch", weight: "0.30 kg" },
      { model: "CSH-08", wll: "2.00 t", proofLoad: "5.00 t", chainFalls: "8 mm", loadChain: "Direct Pin", stdLift: "Forged Latch", weight: "0.52 kg" },
      { model: "CSH-10", wll: "3.15 t", proofLoad: "7.88 t", chainFalls: "10 mm", loadChain: "Direct Pin", stdLift: "Forged Latch", weight: "0.95 kg" },
      { model: "CSH-13", wll: "5.30 t", proofLoad: "13.25 t", chainFalls: "13 mm", loadChain: "Direct Pin", stdLift: "Forged Latch", weight: "1.95 kg" }
    ],
    highlights: [
      "Direct clevis pin connection eliminates need for extra connector link",
      "Recessed heavy-duty spring latch prevents snagging under load",
      "4:1 minimum breaking factor and fatigue tested to 20,000 cycles",
      "Full replacement latch kits stocked individually"
    ]
  },
  {
    id: "g80-clevis-self-locking-hook",
    name: "Clevis Self Locking Hook",
    fullName: "Grade 80 Clevis Self Locking Hook",
    series: "GRADE 80 PRODUCTS",
    category: "chain-fittings",
    categoryLabel: "Grade 80 Products",
    capacity: "1.12 – 21.2 t",
    standard: "EN 1677-3",
    safetyFactor: "4:1",
    image: "assets/images/img4.jpeg",
    gallery: ["assets/images/img4.jpeg", "assets/images/img1.jpeg", "assets/images/img6.jpeg"],
    shortDesc: "Positive self-locking clevis hook that automatically locks shut under load and cannot open until unloaded.",
    variants: ["6 mm (1.12 t)", "8 mm (2.0 t)", "10 mm (3.15 t)", "13 mm (5.3 t)", "16 mm (8.0 t)"],
    specs: [
      { model: "CSLH-06", wll: "1.12 t", proofLoad: "2.80 t", chainFalls: "6 mm", loadChain: "Direct Clevis", stdLift: "Auto-Lock", weight: "0.45 kg" },
      { model: "CSLH-08", wll: "2.00 t", proofLoad: "5.00 t", chainFalls: "8 mm", loadChain: "Direct Clevis", stdLift: "Auto-Lock", weight: "0.84 kg" },
      { model: "CSLH-10", wll: "3.15 t", proofLoad: "7.88 t", chainFalls: "10 mm", loadChain: "Direct Clevis", stdLift: "Auto-Lock", weight: "1.45 kg" },
      { model: "CSLH-13", wll: "5.30 t", proofLoad: "13.25 t", chainFalls: "13 mm", loadChain: "Direct Clevis", stdLift: "Auto-Lock", weight: "2.80 kg" }
    ],
    highlights: [
      "Automatic trigger lock mechanism engages positively when load is applied",
      "Recessed release trigger prevents accidental snags on scaffolding or steel",
      "Direct clevis attachment for Grade 80 chain slings",
      "Certified to EN 1677-3 and 100% crack-detected"
    ]
  },
  {
    id: "g80-swivel-hook-latch",
    name: "Swivel Hook With Latch",
    fullName: "Grade 80 Swivel Hook With Latch",
    series: "GRADE 80 PRODUCTS",
    category: "chain-fittings",
    categoryLabel: "Grade 80 Products",
    capacity: "1.12 – 21.2 t",
    standard: "EN 1677-2",
    safetyFactor: "4:1",
    image: "assets/images/img4.jpeg",
    gallery: ["assets/images/img4.jpeg", "assets/images/img3.jpeg", "assets/images/img1.jpeg"],
    shortDesc: "360° positioning swivel eye hook with heavy-duty safety latch to prevent sling twisting during hook alignment.",
    variants: ["6 mm (1.12 t)", "8 mm (2.0 t)", "10 mm (3.15 t)", "13 mm (5.3 t)", "16 mm (8.0 t)"],
    specs: [
      { model: "SHL-06", wll: "1.12 t", proofLoad: "2.80 t", chainFalls: "6 mm", loadChain: "360° Swivel", stdLift: "Forged Latch", weight: "0.48 kg" },
      { model: "SHL-08", wll: "2.00 t", proofLoad: "5.00 t", chainFalls: "8 mm", loadChain: "360° Swivel", stdLift: "Forged Latch", weight: "0.86 kg" },
      { model: "SHL-10", wll: "3.15 t", proofLoad: "7.88 t", chainFalls: "10 mm", loadChain: "360° Swivel", stdLift: "Forged Latch", weight: "1.52 kg" },
      { model: "SHL-13", wll: "5.30 t", proofLoad: "13.25 t", chainFalls: "13 mm", loadChain: "360° Swivel", stdLift: "Forged Latch", weight: "2.95 kg" }
    ],
    highlights: [
      "Smooth-rotating swivel eye aligns loads prior to lifting",
      "Anti-friction thrust washer option available for rotation under load",
      "Heavy-duty spring safety latch with positive tip engagement",
      "Proof-load tested at 2.5x WLL per EN 1677-2"
    ]
  },
  {
    id: "g80-swivel-self-locking-hook",
    name: "Swivel Self Locking Hook",
    fullName: "Grade 80 Swivel Self Locking Hook",
    series: "GRADE 80 PRODUCTS",
    category: "chain-fittings",
    categoryLabel: "Grade 80 Products",
    capacity: "1.12 – 21.2 t",
    standard: "EN 1677-3",
    safetyFactor: "4:1",
    image: "assets/images/img4.jpeg",
    gallery: ["assets/images/img4.jpeg", "assets/images/img5.jpeg", "assets/images/img1.jpeg"],
    shortDesc: "Ball-bearing swivel self-locking hook combining 360° rotation with automatic load-locked jaw security.",
    variants: ["6 mm (1.12 t)", "8 mm (2.0 t)", "10 mm (3.15 t)", "13 mm (5.3 t)", "16 mm (8.0 t)"],
    specs: [
      { model: "SSLH-06", wll: "1.12 t", proofLoad: "2.80 t", chainFalls: "6 mm", loadChain: "Ball Bearing", stdLift: "Auto-Lock", weight: "0.62 kg" },
      { model: "SSLH-08", wll: "2.00 t", proofLoad: "5.00 t", chainFalls: "8 mm", loadChain: "Ball Bearing", stdLift: "Auto-Lock", weight: "1.10 kg" },
      { model: "SSLH-10", wll: "3.15 t", proofLoad: "7.88 t", chainFalls: "10 mm", loadChain: "Ball Bearing", stdLift: "Auto-Lock", weight: "1.95 kg" },
      { model: "SSLH-13", wll: "5.30 t", proofLoad: "13.25 t", chainFalls: "13 mm", loadChain: "Ball Bearing", stdLift: "Auto-Lock", weight: "3.70 kg" }
    ],
    highlights: [
      "Integrated ball-bearing swivel allows smooth positioning before & during lift",
      "Self-locking gate stays locked under load for maximum offshore/crane safety",
      "Drop-forged quenched & tempered Grade 80 alloy steel",
      "100% magnaflux tested and certified to EN 1677-3"
    ]
  },
  {
    id: "g80-clevis-grab-hook",
    name: "Clevis Grab Hook",
    fullName: "Grade 80 Clevis Grab Hook",
    series: "GRADE 80 PRODUCTS",
    category: "chain-fittings",
    categoryLabel: "Grade 80 Products",
    capacity: "1.12 – 21.2 t",
    standard: "EN 1677-1",
    safetyFactor: "4:1",
    image: "assets/images/img4.jpeg",
    gallery: ["assets/images/img4.jpeg", "assets/images/img6.jpeg", "assets/images/img3.jpeg"],
    shortDesc: "Clevis-mounted Grade 80 grab hook with cradled chain pocket designed to choke or shorten chain legs without capacity derating.",
    variants: ["6 mm (1.12 t)", "8 mm (2.0 t)", "10 mm (3.15 t)", "13 mm (5.3 t)", "16 mm (8.0 t)"],
    specs: [
      { model: "CGH-06", wll: "1.12 t", proofLoad: "2.80 t", chainFalls: "6 mm", loadChain: "Cradled", stdLift: "100% WLL", weight: "0.24 kg" },
      { model: "CGH-08", wll: "2.00 t", proofLoad: "5.00 t", chainFalls: "8 mm", loadChain: "Cradled", stdLift: "100% WLL", weight: "0.42 kg" },
      { model: "CGH-10", wll: "3.15 t", proofLoad: "7.88 t", chainFalls: "10 mm", loadChain: "Cradled", stdLift: "100% WLL", weight: "0.82 kg" },
      { model: "CGH-13", wll: "5.30 t", proofLoad: "13.25 t", chainFalls: "13 mm", loadChain: "Cradled", stdLift: "100% WLL", weight: "1.65 kg" }
    ],
    highlights: [
      "Cradled link support maintains 100% working load limit when shortening",
      "Direct clevis load pin fits straight onto Grade 80 chain",
      "Forged alloy steel with anti-corrosion yellow finish",
      "Proof-load tested at 2.5x WLL per EN 1677-1"
    ]
  },
  {
    id: "g80-shortening-clutch",
    name: "Shortening Clutch",
    fullName: "Grade 80 Shortening Clutch",
    series: "GRADE 80 PRODUCTS",
    category: "chain-fittings",
    categoryLabel: "Grade 80 Products",
    capacity: "1.12 – 12.5 t",
    standard: "EN 1677-1",
    safetyFactor: "4:1",
    image: "assets/images/img4.jpeg",
    gallery: ["assets/images/img4.jpeg", "assets/images/img1.jpeg", "assets/images/img4.jpeg"],
    shortDesc: "In-line chain sling shortening clutch allowing precise balancing of asymmetrical loads without chain link distortion.",
    variants: ["6 mm (1.12 t)", "8 mm (2.0 t)", "10 mm (3.15 t)", "13 mm (5.3 t)", "16 mm (8.0 t)"],
    specs: [
      { model: "SC-06", wll: "1.12 t", proofLoad: "2.80 t", chainFalls: "6 mm", loadChain: "In-Line Slot", stdLift: "Safety Pin", weight: "0.36 kg" },
      { model: "SC-08", wll: "2.00 t", proofLoad: "5.00 t", chainFalls: "8 mm", loadChain: "In-Line Slot", stdLift: "Safety Pin", weight: "0.68 kg" },
      { model: "SC-10", wll: "3.15 t", proofLoad: "7.88 t", chainFalls: "10 mm", loadChain: "In-Line Slot", stdLift: "Safety Pin", weight: "1.25 kg" },
      { model: "SC-13", wll: "5.30 t", proofLoad: "13.25 t", chainFalls: "13 mm", loadChain: "In-Line Slot", stdLift: "Safety Pin", weight: "2.40 kg" }
    ],
    highlights: [
      "Full 100% working load limit retained on shortened chain legs",
      "Captive locking pin prevents chain slipping out when unloaded",
      "Quick one-handed adjustment for uneven structural lifts",
      "Individually proof-tested with EN 1677-1 certification"
    ]
  },
  {
    id: "g80-sorting-hook",
    name: "Sorting Hook",
    fullName: "Grade 80 Plate Sorting Hook",
    series: "GRADE 80 PRODUCTS",
    category: "chain-fittings",
    categoryLabel: "Grade 80 Products",
    capacity: "2.0 – 5.0 t",
    standard: "EN 1677-1",
    safetyFactor: "4:1",
    image: "assets/images/img4.jpeg",
    gallery: ["assets/images/img4.jpeg", "assets/images/img3.jpeg", "assets/images/img6.jpeg"],
    shortDesc: "Long-tapered Grade 80 sorting hook engineered for sliding neatly under stacked steel plates, pipes, and fabrication bundles.",
    variants: ["2.0 t (Tip 1.0t / Throat 2.0t)", "3.15 t (Tip 1.5t / Throat 3.15t)", "5.0 t (Tip 2.5t / Throat 5.0t)"],
    specs: [
      { model: "PSH-20", wll: "2.0 t", proofLoad: "5.0 t", chainFalls: "55 mm Jaw", loadChain: "Eye Ring", stdLift: "Tapered Tip", weight: "1.35 kg" },
      { model: "PSH-32", wll: "3.15 t", proofLoad: "7.88 t", chainFalls: "65 mm Jaw", loadChain: "Eye Ring", stdLift: "Tapered Tip", weight: "2.10 kg" },
      { model: "PSH-50", wll: "5.0 t", proofLoad: "12.5 t", chainFalls: "75 mm Jaw", loadChain: "Eye Ring", stdLift: "Tapered Tip", weight: "3.45 kg" }
    ],
    highlights: [
      "Narrow tapered point slides cleanly between stacked plates or pipe ends",
      "Deep recessed throat securely seats plates during handling",
      "Used in pairs on 2-leg Grade 80 chain sling assemblies",
      "100% magnaflux tested and certified"
    ]
  },
  {
    id: "g80-foundry-hook",
    name: "Foundry Hook",
    fullName: "Grade 80 Wide-Throat Foundry Hook",
    series: "GRADE 80 PRODUCTS",
    category: "chain-fittings",
    categoryLabel: "Grade 80 Products",
    capacity: "2.0 – 21.2 t",
    standard: "EN 1677-1",
    safetyFactor: "4:1",
    image: "assets/images/img4.jpeg",
    gallery: ["assets/images/img4.jpeg", "assets/images/img1.jpeg", "assets/images/img6.jpeg"],
    shortDesc: "Extra-wide throat opening Grade 80 foundry hook engineered for large trunnions, lifting lugs, and heavy foundry castings.",
    variants: ["8 mm (2.0 t)", "10 mm (3.15 t)", "13 mm (5.3 t)", "16 mm (8.0 t)", "20 mm (12.5 t)"],
    specs: [
      { model: "FH-08", wll: "2.00 t", proofLoad: "5.00 t", chainFalls: "63 mm Throat", loadChain: "8 mm chain", stdLift: "Wide Mouth", weight: "0.95 kg" },
      { model: "FH-10", wll: "3.15 t", proofLoad: "7.88 t", chainFalls: "76 mm Throat", loadChain: "10 mm chain", stdLift: "Wide Mouth", weight: "1.65 kg" },
      { model: "FH-13", wll: "5.30 t", proofLoad: "13.25 t", chainFalls: "89 mm Throat", loadChain: "13 mm chain", stdLift: "Wide Mouth", weight: "3.15 kg" },
      { model: "FH-16", wll: "8.00 t", proofLoad: "20.0 t", chainFalls: "102 mm Throat", loadChain: "16 mm chain", stdLift: "Wide Mouth", weight: "5.80 kg" }
    ],
    highlights: [
      "Extra-wide throat opening accommodates oversized trunnions and padeyes",
      "Forged alloy steel with thick tip profile for harsh industrial duty",
      "Connects via Grade 80 connecting link to multi-leg slings",
      "Tested to 2.5x WLL with serialised 2.1 DoC certificate"
    ]
  }
];
