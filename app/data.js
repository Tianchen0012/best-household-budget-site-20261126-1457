// Hearth Budget — the Alder family's own figures for November 2026.
// Every number on the site comes from this file. The app reads it once at
// startup; edits a visitor makes are kept in localStorage, never sent anywhere.
const HEARTH_DATA = {
  household: "The Alder Family",
  monthLabel: "November 2026",
  monthKey: "2026-11",
  currency: "USD",

  income: [
    { id: "inc-1", date: "2026-11-01", source: "Maya Alder — salary", amount: 5400.0 },
    { id: "inc-2", date: "2026-11-15", source: "Tom Alder — salary", amount: 4850.0 },
    { id: "inc-3", date: "2026-11-20", source: "Maya — weekend design work", amount: 320.0 },
    { id: "inc-4", date: "2026-11-25", source: "Savings account interest", amount: 38.0 }
  ],

  categories: [
    { id: "housing", name: "Housing", budget: 1850, color: "#2f6f5e" },
    { id: "groceries", name: "Groceries", budget: 640, color: "#7fb069" },
    { id: "utilities", name: "Utilities", budget: 310, color: "#5b8db2" },
    { id: "transport", name: "Transport", budget: 380, color: "#e8a13c" },
    { id: "dining", name: "Dining out", budget: 220, color: "#d96c4f" },
    { id: "health", name: "Health", budget: 180, color: "#9b7ec4" },
    { id: "kids", name: "Kids & school", budget: 260, color: "#e07a9b" },
    { id: "fun", name: "Fun & streaming", budget: 150, color: "#4fb3a9" },
    { id: "clothing", name: "Clothing", budget: 120, color: "#8a6d4b" },
    { id: "home", name: "Home & garden", budget: 140, color: "#6b7f59" }
  ],

  goals: [
    { id: "goal-1", name: "Emergency fund", target: 12000, saved: 8450, note: "Six months of essentials, for the unexpected." },
    { id: "goal-2", name: "Summer road trip", target: 2400, saved: 1150, note: "Two weeks driving the coast with the kids." },
    { id: "goal-3", name: "New sofa", target: 1800, saved: 620, note: "The old one has earned its retirement." },
    { id: "goal-4", name: "Kids' college fund", target: 5000, saved: 2300, note: "A little every month adds up." }
  ],

  history: [
    { month: "Jan 2026", income: 10240, spent: 4320 },
    { month: "Feb 2026", income: 10240, spent: 3980 },
    { month: "Mar 2026", income: 10410, spent: 4560 },
    { month: "Apr 2026", income: 10240, spent: 4105 },
    { month: "May 2026", income: 10580, spent: 4720 },
    { month: "Jun 2026", income: 10240, spent: 4240 },
    { month: "Jul 2026", income: 10610, spent: 4890 },
    { month: "Aug 2026", income: 10240, spent: 4310 },
    { month: "Sep 2026", income: 10450, spent: 4180 },
    { month: "Oct 2026", income: 10608, spent: 4455 },
    { month: "Nov 2026", income: 10608, spent: 4081.34 }
  ],

  // Transfers move money to savings; they are not spending.
  transfers: [
    { id: "tr-1", date: "2026-11-27", note: "Moved to emergency fund", amount: 1200.0 }
  ],

  // 44 purchases, $4,081.34 in all — the app adds them up, never hard-codes it.
  transactions: [
    { id: "t-01", date: "2026-11-01", payee: "Maple Street Mortgage", category: "housing", amount: 1850.0, note: "Monthly mortgage" },
    { id: "t-02", date: "2026-11-02", payee: "GreenMart", category: "groceries", amount: 86.4, note: "Weekly shop" },
    { id: "t-03", date: "2026-11-02", payee: "Shell Station", category: "transport", amount: 48.0, note: "Fuel" },
    { id: "t-04", date: "2026-11-03", payee: "City Power", category: "utilities", amount: 96.4, note: "Electricity bill" },
    { id: "t-05", date: "2026-11-04", payee: "Luigi's Pizza", category: "dining", amount: 38.5, note: "Friday pizza night" },
    { id: "t-06", date: "2026-11-05", payee: "GreenMart", category: "groceries", amount: 112.75, note: "Weekly shop" },
    { id: "t-07", date: "2026-11-05", payee: "Corner Pharmacy", category: "health", amount: 28.9, note: "Prescription refill" },
    { id: "t-08", date: "2026-11-06", payee: "City Water", category: "utilities", amount: 42.1, note: "Water bill" },
    { id: "t-09", date: "2026-11-06", payee: "School Office", category: "kids", amount: 45.0, note: "School lunch money" },
    { id: "t-10", date: "2026-11-07", payee: "StreamFlix", category: "fun", amount: 15.99, note: "Monthly subscription" },
    { id: "t-11", date: "2026-11-07", payee: "Shell Station", category: "transport", amount: 52.3, note: "Fuel" },
    { id: "t-12", date: "2026-11-08", payee: "Riverside Market", category: "groceries", amount: 34.2, note: "Farmers market" },
    { id: "t-13", date: "2026-11-08", payee: "Sakura Sushi", category: "dining", amount: 64.2, note: "Birthday dinner" },
    { id: "t-14", date: "2026-11-09", payee: "NorthNet", category: "utilities", amount: 65.0, note: "Internet bill" },
    { id: "t-15", date: "2026-11-09", payee: "Cozy Threads", category: "clothing", amount: 89.0, note: "Winter coats for the kids" },
    { id: "t-16", date: "2026-11-10", payee: "City Transit", category: "transport", amount: 96.0, note: "Two monthly bus passes" },
    { id: "t-17", date: "2026-11-10", payee: "Regal Cinema", category: "fun", amount: 42.0, note: "Family movie night" },
    { id: "t-18", date: "2026-11-11", payee: "GreenMart", category: "groceries", amount: 98.6, note: "Weekly shop" },
    { id: "t-19", date: "2026-11-11", payee: "Craft Corner", category: "kids", amount: 32.5, note: "Art supplies" },
    { id: "t-20", date: "2026-11-12", payee: "BrightSmile Dental", category: "health", amount: 85.0, note: "Check-up copay" },
    { id: "t-21", date: "2026-11-12", payee: "Fix-It Hardware", category: "home", amount: 36.2, note: "Light bulbs and tools" },
    { id: "t-22", date: "2026-11-13", payee: "Corner Bistro", category: "dining", amount: 27.4, note: "Lunch out" },
    { id: "t-23", date: "2026-11-14", payee: "Bulk Barn", category: "groceries", amount: 142.3, note: "Monthly bulk run" },
    { id: "t-24", date: "2026-11-14", payee: "Shell Station", category: "transport", amount: 47.8, note: "Fuel" },
    { id: "t-25", date: "2026-11-15", payee: "NorthGas", category: "utilities", amount: 58.75, note: "Heating bill" },
    { id: "t-26", date: "2026-11-15", payee: "Riverside Soccer Club", category: "kids", amount: 95.0, note: "Winter season fees" },
    { id: "t-27", date: "2026-11-16", payee: "Tabletop Games", category: "fun", amount: 34.95, note: "Board game for game night" },
    { id: "t-28", date: "2026-11-17", payee: "Burger Barn", category: "dining", amount: 41.6, note: "Dinner after practice" },
    { id: "t-29", date: "2026-11-18", payee: "GreenMart", category: "groceries", amount: 76.45, note: "Weekly shop" },
    { id: "t-30", date: "2026-11-18", payee: "VitaPlus", category: "health", amount: 19.4, note: "Vitamins" },
    { id: "t-31", date: "2026-11-19", payee: "Sparkle Car Wash", category: "transport", amount: 18.0, note: "Car wash" },
    { id: "t-32", date: "2026-11-19", payee: "Garden Grove", category: "home", amount: 22.4, note: "Plant pots" },
    { id: "t-33", date: "2026-11-19", payee: "Book Nook", category: "kids", amount: 28.75, note: "Two storybooks" },
    { id: "t-34", date: "2026-11-20", payee: "MobilePlus", category: "utilities", amount: 45.0, note: "Phone plan" },
    { id: "t-35", date: "2026-11-20", payee: "Cozy Threads", category: "clothing", amount: 24.5, note: "Socks and basics" },
    { id: "t-36", date: "2026-11-21", payee: "Shell Station", category: "transport", amount: 51.2, note: "Fuel" },
    { id: "t-37", date: "2026-11-21", payee: "Morning Crumb Bakery", category: "dining", amount: 22.8, note: "Coffee and pastries" },
    { id: "t-38", date: "2026-11-22", payee: "GreenMart", category: "groceries", amount: 61.2, note: "Top-up shop" },
    { id: "t-39", date: "2026-11-22", payee: "City Hall Concerts", category: "fun", amount: 48.0, note: "Two concert tickets" },
    { id: "t-40", date: "2026-11-23", payee: "FitLife Gym", category: "health", amount: 32.0, note: "Monthly membership" },
    { id: "t-41", date: "2026-11-24", payee: "Bangkok Thai", category: "dining", amount: 52.3, note: "Takeout dinner" },
    { id: "t-42", date: "2026-11-24", payee: "School Canteen", category: "kids", amount: 18.6, note: "Snacks" },
    { id: "t-43", date: "2026-11-25", payee: "City Parking", category: "transport", amount: 24.0, note: "Downtown parking" },
    { id: "t-44", date: "2026-11-26", payee: "Curtain Call", category: "home", amount: 29.9, note: "Curtain rod" }
  ]
};
