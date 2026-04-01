// --- SECTION 1: CONSTANTS (The DNA) ---
const continents = {
    "NA": ["AK", "NWT", "GRN", "ALB", "ONT", "QUE", "W-US", "E-US", "CAM"],
    "SA": ["VEN", "PER", "BRZ", "ARG"],
    "EU": ["ICE", "SCA", "BRI", "W-EU", "N-EU", "S-EU", "RUS"],
    "AF": ["N-AFR", "EGY", "CON", "E-AFR", "S-AFR", "MAD"],
    "AS": ["URA", "SIB", "YAK", "KAM", "IRK", "MON", "JAP", "CHI", "AFG", "M-E", "IND", "SEA"],
    "OC": ["IDO", "NWG", "W-AUS", "E-AUS"]
};

const territoryIds = Object.values(continents).flat();

const playerColors = {
    "P1": "#ff6b6b", "P2": "#38bdf8", "P3": "#4ade80", 
    "P4": "#fb923c", "P5": "#a78bfa", "P6": "#f472b6"
};

const adjacencyList = {
    "AK": ["NWT", "ALB", "KAM"],
    "NWT": ["AK", "ALB", "ONT", "GRN"],
    "GRN": ["NWT", "ONT", "QUE", "ICE"],
    "ALB": ["AK", "NWT", "ONT", "W-US"],
    "ONT": ["NWT", "GRN", "QUE", "ALB", "W-US", "E-US"],
    "QUE": ["GRN", "ONT", "E-US"],
    "W-US": ["ALB", "ONT", "E-US", "CAM"],
    "E-US": ["QUE", "ONT", "W-US", "CAM"],
    "CAM": ["W-US", "E-US", "VEN"],
    "VEN": ["CAM", "PER", "BRZ"],
    "PER": ["VEN", "BRZ", "ARG"],
    "BRZ": ["VEN", "PER", "ARG", "N-AFR"],
    "ARG": ["PER", "BRZ"],
    "ICE": ["GRN", "BRI", "SCA"],
    "SCA": ["ICE", "BRI", "N-EU", "RUS"],
    "BRI": ["ICE", "SCA", "N-EU", "W-EU"],
    "W-EU": ["BRI", "N-EU", "S-EU", "N-AFR"],
    "N-EU": ["BRI", "SCA", "RUS", "S-EU", "W-EU"],
    "S-EU": ["W-EU", "N-EU", "RUS", "EGY", "N-AFR", "M-E"],
    "RUS": ["SCA", "N-EU", "S-EU", "URA", "AFG", "M-E"],
    "N-AFR": ["BRZ", "W-EU", "S-EU", "EGY", "E-AFR", "CON"],
    "EGY": ["N-AFR", "S-EU", "E-AFR", "M-E"],
    "CON": ["N-AFR", "E-AFR", "S-AFR"],
    "E-AFR": ["EGY", "N-AFR", "CON", "S-AFR", "MAD", "M-E"],
    "S-AFR": ["CON", "E-AFR", "MAD"],
    "MAD": ["E-AFR", "S-AFR"],
    "URA": ["RUS", "SIB", "CHI", "AFG"],
    "SIB": ["URA", "YAK", "IRK", "MON", "CHI"],
    "YAK": ["SIB", "IRK", "KAM"],
    "KAM": ["YAK", "IRK", "MON", "JAP", "AK"],
    "IRK": ["SIB", "YAK", "KAM", "MON"],
    "MON": ["SIB", "IRK", "KAM", "JAP", "CHI"],
    "JAP": ["KAM", "MON"],
    "CHI": ["URA", "SIB", "MON", "SEA", "IND", "AFG"],
    "AFG": ["RUS", "URA", "CHI", "IND", "M-E"],
    "M-E": ["RUS", "S-EU", "EGY", "E-AFR", "AFG", "IND"],
    "IND": ["M-E", "AFG", "CHI", "SEA"],
    "SEA": ["CHI", "IND", "IDO"],
    "IDO": ["SEA", "NWG", "W-AUS"],
    "NWG": ["IDO", "W-AUS", "E-AUS"],
    "W-AUS": ["IDO", "NWG", "E-AUS"],
    "E-AUS": ["NWG", "W-AUS"]
};

// --- SECTION 2: LIVE STATE (The Organism's Health) ---
let riskState = {
    gameId: "",
    currentPhase: "LOBBY", // LOBBY -> REINFORCE -> ATTACK -> FORTIFY
    territories: {}, 
    players: ["P1", "P2", "P3", "P4", "P5", "P6"],
    currentPlayerIndex: 0,
    remainingReinforcements: 0,
    selectedSource: null,
};