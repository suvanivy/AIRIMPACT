import type { LucideIcon } from "lucide-react";
import { Wind, Flame, Bus, Trees, Microscope, Radar, Landmark } from "lucide-react";

export type Lesson = { title: string; body: string; takeaway: string };
export type World = {
  id: string; name: string; theme: string; icon: LucideIcon; summary: string; skill: string;
  hue: string; lessons: Lesson[];
};

export const WORLDS: World[] = [
  { id: "breath", name: "Breath Basics", theme: "The air inside every breath", icon: Wind, hue: "var(--sky)", skill: "Foundation",
    summary: "Discover what air is made of, how lungs use it and why clean air is a shared resource.",
    lessons: [
      { title: "What is in a breath?", body: "Air is mostly nitrogen (78%) and oxygen (21%). Pollution is a tiny share by volume, but microscopic particles and gases can still harm lungs, heart and brain.", takeaway: "Small amounts of pollution can have large health effects." },
      { title: "Your lungs at work", body: "An adult breathes around 11,000 litres of air a day. Tiny air sacs called alveoli move oxygen into the blood — and fine pollutants can travel along the same path.", takeaway: "What we breathe reaches far beyond the lungs." },
      { title: "Air is shared", body: "Air does not stay within borders. Smoke from one neighbourhood can affect schools, hospitals and homes kilometres away.", takeaway: "Clean air is a community responsibility." },
    ] },
  { id: "smoke", name: "Smoke Signals", theme: "Where pollution comes from", icon: Flame, hue: "var(--reward)", skill: "Sources",
    summary: "Trace pollution back to burning, traffic, industry and household sources.",
    lessons: [
      { title: "Open burning", body: "Burning waste releases fine particles, carbon monoxide and toxic compounds such as dioxins close to where people live.", takeaway: "Sorting and collecting waste prevents a major local source." },
      { title: "Fuel and combustion", body: "Engines, generators and cooking fuels burn carbon-based fuel and release nitrogen dioxide and particles.", takeaway: "Cleaner energy choices reduce combustion pollution." },
      { title: "Seasonal haze", body: "Weather can trap pollution near the ground. Dry seasons and still air often make haze episodes worse.", takeaway: "The same emissions can be more harmful in certain weather." },
    ] },
  { id: "streets", name: "City Streets", theme: "Moving without smog", icon: Bus, hue: "var(--electric)", skill: "Mobility",
    summary: "Explore transport choices that keep cities moving while protecting the air.",
    lessons: [
      { title: "The trip you skip", body: "Combining errands, walking short distances and sharing rides can remove unnecessary vehicle trips.", takeaway: "The cleanest trip is sometimes the one avoided." },
      { title: "Shared transit", body: "A full bus can replace dozens of private vehicles, lowering congestion and emissions per passenger.", takeaway: "Public transport multiplies individual impact." },
      { title: "Idling matters", body: "Engines left running while parked add pollution where people wait — especially outside schools.", takeaway: "Turning engines off protects people nearby." },
    ] },
  { id: "green", name: "Green Lungs", theme: "Nature as protection", icon: Trees, hue: "var(--success)", skill: "Nature",
    summary: "Learn how vegetation, shade and green corridors support healthier neighbourhoods.",
    lessons: [
      { title: "Plants and particles", body: "Leaves can capture some particles and street trees provide shade, but plants support — not replace — cutting emissions.", takeaway: "Greening works best alongside source reduction." },
      { title: "Right plant, right place", body: "Native species, healthy soil and long-term care matter more than planting numbers alone.", takeaway: "Care is part of planting." },
      { title: "Cooling cities", body: "Shade lowers surface temperatures, and heat can make some air pollutants form faster.", takeaway: "Green spaces help both air and heat resilience." },
    ] },
  { id: "particles", name: "Invisible Particles", theme: "The science of PM2.5", icon: Microscope, hue: "var(--cyan)", skill: "Science",
    summary: "Zoom into particles, gases and the ways scientists measure exposure.",
    lessons: [
      { title: "How small is PM2.5?", body: "PM2.5 particles are 2.5 micrometres or smaller — around 30 times thinner than a human hair.", takeaway: "Fine particles can reach deep into the lungs." },
      { title: "Gases you cannot see", body: "Ozone, nitrogen dioxide and carbon monoxide can affect health even when the sky looks clear.", takeaway: "Clear skies do not always mean clean air." },
      { title: "Exposure over time", body: "Health risk depends on concentration, duration and who is exposed. Children and older adults can be more sensitive.", takeaway: "Protect the most vulnerable first." },
    ] },
  { id: "data", name: "Data Skies", theme: "Reading air-quality signals", icon: Radar, hue: "var(--primary)", skill: "Monitoring",
    summary: "Interpret AQI, sensor readings and trustworthy sources before sharing.",
    lessons: [
      { title: "Understanding AQI", body: "An Air Quality Index turns pollutant concentrations into a simple scale with colours and health guidance.", takeaway: "Use AQI categories to choose safer actions." },
      { title: "Sensors and stations", body: "Reference stations are highly accurate; low-cost sensors add local detail but need calibration and context.", takeaway: "Know where data comes from." },
      { title: "Share responsibly", body: "Before sharing air-quality information, check the source, location, timestamp and recommended actions.", takeaway: "Verified information builds trust." },
    ] },
  { id: "future", name: "Resilient Futures", theme: "Leading lasting change", icon: Landmark, hue: "var(--navy)", skill: "Leadership",
    summary: "Turn learning into community campaigns, policy ideas and resilient habits.",
    lessons: [
      { title: "From habit to system", body: "Individual actions matter more when they influence schools, transport, waste services and local policy.", takeaway: "Scale personal action through collective change." },
      { title: "Building a campaign", body: "Effective campaigns define a clear problem, use evidence, invite allies and propose practical solutions.", takeaway: "Evidence plus partnership creates momentum." },
      { title: "Resilience for all", body: "Clean-air plans should include health alerts, cleaner rooms, green spaces and protection for vulnerable groups.", takeaway: "A resilient future leaves no one behind." },
    ] },
];

export const LESSON_XP = 40;

export type MissionCadence = "daily" | "weekly" | "community";
export type Mission = { id: string; title: string; description: string; impact: string; xp: number; cadence: MissionCadence; challengeId?: string };

export const MISSIONS: Mission[] = [
  { id: "transit", title: "Ride public transport", description: "Use a bus, train or shared shuttle instead of a private vehicle for one trip.", impact: "Reduces emissions per passenger and congestion.", xp: 60, cadence: "daily", challengeId: "car-free" },
  { id: "skip-trip", title: "Skip one unnecessary trip", description: "Combine errands, walk or cycle a short distance, or plan ahead to avoid a vehicle trip.", impact: "Avoids combustion pollution entirely.", xp: 45, cadence: "daily", challengeId: "car-free" },
  { id: "no-burn", title: "Choose not to burn waste", description: "Separate household waste and use collection or recycling instead of open burning.", impact: "Prevents toxic smoke near homes.", xp: 50, cadence: "daily", challengeId: "no-burn" },
  { id: "check-aqi", title: "Check the AQI before going out", description: "Look up an official air-quality source and adjust outdoor activity if needed.", impact: "Builds safer daily decisions.", xp: 25, cadence: "daily" },
  { id: "plant", title: "Plant or care for vegetation", description: "Plant a native seedling or water and care for a tree at home, school or in your community.", impact: "Supports shade and greener streets.", xp: 120, cadence: "weekly", challengeId: "green" },
  { id: "teach", title: "Lead a five-minute air lesson", description: "Teach family, friends or classmates one clean-air fact from your journey.", impact: "Spreads environmental literacy.", xp: 100, cadence: "weekly" },
  { id: "share", title: "Share verified air-quality info", description: "Share information from an official or verified source, with the location and time included.", impact: "Fights misinformation with reliable data.", xp: 80, cadence: "weekly" },
  { id: "cleanup", title: "Join a neighbourhood clean-up", description: "Help collect and sort litter so it is not burned later.", impact: "Removes a pollution source and builds community.", xp: 150, cadence: "community", challengeId: "no-burn" },
  { id: "school-walk", title: "Organize a walk-to-school day", description: "Coordinate with classmates to walk, cycle or share transport for one school day.", impact: "Cuts idling and traffic near schools.", xp: 180, cadence: "community", challengeId: "car-free" },
  { id: "green-corridor", title: "Support a green corridor", description: "Join a planting or watering session for trees along a shared route.", impact: "Creates shade and a healthier walking route.", xp: 200, cadence: "community", challengeId: "green" },
];

export type Challenge = { id: string; title: string; goal: number; base: number; unit: string; description: string };
export const CHALLENGES: Challenge[] = [
  { id: "car-free", title: "10,000 Car-Free Trips", goal: 10000, base: 7342, unit: "trips", description: "Every transit ride, skipped trip and walk-to-school day adds to the shared total." },
  { id: "no-burn", title: "No-Burn Neighbourhoods", goal: 2500, base: 1618, unit: "pledges", description: "Waste kept out of fires through sorting, collection and clean-ups." },
  { id: "green", title: "Green Lungs Network", goal: 1200, base: 864, unit: "plants cared for", description: "Seedlings planted and trees cared for across participating communities." },
];

export type Reward = { id: string; name: string; kind: "Badge" | "Certificate" | "Merch example"; xp: number; description: string };
export const REWARDS: Reward[] = [
  { id: "first-breath", name: "First Breath Badge", kind: "Badge", xp: 100, description: "Awarded for beginning the BREATHE FORWARD journey." },
  { id: "street-smart", name: "Street Smart Badge", kind: "Badge", xp: 400, description: "For choosing cleaner ways to move." },
  { id: "learner-cert", name: "Clean Air Learner Certificate", kind: "Certificate", xp: 700, description: "A digital certificate recognising your learning progress." },
  { id: "green-keeper", name: "Green Keeper Badge", kind: "Badge", xp: 1000, description: "For supporting vegetation and greener spaces." },
  { id: "bottle", name: "Reusable Bottle (illustrative)", kind: "Merch example", xp: 1500, description: "Example of a physical reward a future programme partner could offer." },
  { id: "ambassador", name: "Air Ambassador Certificate", kind: "Certificate", xp: 2200, description: "For learners ready to lead clean-air action." },
];

export const CHEST_LOOT = [
  { label: "Bonus 30 XP", xp: 30 }, { label: "Bonus 50 XP", xp: 50 }, { label: "Bonus 40 XP", xp: 40 }, { label: "Bonus 75 XP", xp: 75 },
];

export const AVATAR_COLORS = ["var(--electric)", "var(--cyan)", "var(--success)", "var(--reward)", "var(--ocean)", "var(--sky)"];

export type Leader = { name: string; school: string; xp: number; weekly: number; missions: number; avatar: number };
export const LEADERS: Leader[] = [
  { name: "Mai Tran", school: "Riverside High", xp: 3820, weekly: 640, missions: 58, avatar: 1 },
  { name: "Arjun Mehta", school: "Northgate Academy", xp: 3510, weekly: 420, missions: 51, avatar: 0 },
  { name: "Lina Hassan", school: "Cedar School", xp: 3285, weekly: 710, missions: 47, avatar: 2 },
  { name: "Kenji Sato", school: "Riverside High", xp: 2940, weekly: 300, missions: 43, avatar: 4 },
  { name: "Sofia Alvarez", school: "Lakeview College", xp: 2610, weekly: 520, missions: 39, avatar: 3 },
  { name: "Daniel Okafor", school: "Northgate Academy", xp: 2275, weekly: 260, missions: 33, avatar: 5 },
  { name: "Hana Kim", school: "Cedar School", xp: 1890, weekly: 390, missions: 29, avatar: 1 },
  { name: "Lucas Silva", school: "Lakeview College", xp: 1460, weekly: 180, missions: 24, avatar: 0 },
  { name: "Aisha Rahman", school: "Riverside High", xp: 1120, weekly: 230, missions: 19, avatar: 2 },
  { name: "Noah Fischer", school: "Cedar School", xp: 760, weekly: 140, missions: 13, avatar: 4 },
  { name: "Priya Nair", school: "Northgate Academy", xp: 310, weekly: 90, missions: 6, avatar: 3 },
];

export type Pollutant = { key: string; name: string; value: number; unit: string; limit: number; about: string };
export type Station = { id: string; name: string; aqi: number; dominant: string; hourly: number[]; weekly: number[]; pollutants: Pollutant[] };

const p = (pm25: number, pm10: number, o3: number, no2: number, so2: number, co: number): Pollutant[] => [
  { key: "PM2.5", name: "Fine particles", value: pm25, unit: "µg/m³", limit: 15, about: "Tiny particles from combustion and burning that can enter the bloodstream." },
  { key: "PM10", name: "Coarse particles", value: pm10, unit: "µg/m³", limit: 45, about: "Dust, construction and road particles that irritate airways." },
  { key: "O₃", name: "Ozone", value: o3, unit: "µg/m³", limit: 100, about: "Forms in sunlight from other pollutants; worse on hot afternoons." },
  { key: "NO₂", name: "Nitrogen dioxide", value: no2, unit: "µg/m³", limit: 25, about: "Mostly from traffic and fuel combustion near busy roads." },
  { key: "SO₂", name: "Sulfur dioxide", value: so2, unit: "µg/m³", limit: 40, about: "From burning sulfur-containing fuels in industry and power." },
  { key: "CO", name: "Carbon monoxide", value: co, unit: "mg/m³", limit: 4, about: "An odourless gas from incomplete combustion." },
];

export const STATIONS: Station[] = [
  { id: "central", name: "Central District", aqi: 87, dominant: "PM2.5", pollutants: p(29, 52, 64, 31, 8, 0.9),
    hourly: [62, 58, 55, 54, 57, 66, 79, 92, 101, 96, 88, 81, 76, 72, 74, 78, 86, 95, 99, 94, 89, 84, 79, 87],
    weekly: [72, 95, 108, 84, 69, 77, 87] },
  { id: "riverside", name: "Riverside Park", aqi: 42, dominant: "O₃", pollutants: p(9, 24, 82, 12, 3, 0.4),
    hourly: [34, 32, 30, 29, 30, 33, 36, 39, 43, 47, 51, 55, 58, 56, 53, 50, 46, 44, 41, 39, 38, 37, 38, 42],
    weekly: [38, 45, 49, 41, 36, 40, 42] },
  { id: "industrial", name: "East Industrial", aqi: 136, dominant: "PM10", pollutants: p(48, 118, 51, 44, 29, 1.6),
    hourly: [109, 104, 101, 99, 103, 116, 128, 141, 149, 146, 139, 132, 125, 121, 124, 132, 143, 151, 147, 141, 136, 131, 128, 136],
    weekly: [118, 142, 156, 131, 112, 124, 136] },
];
