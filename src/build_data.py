#!/usr/bin/env python3
"""
Builds data/cars.json for the Car Buying Analysis app.

All prices are ex-showroom INR, researched September 2026.
Feature tags are assigned by trim-tier, not brochure-verified per-SKU.
BaaS (Battery-as-a-Service) terms are attached per-model where the manufacturer offers it.
"""
import json

# ---------------------------------------------------------------------------
# FEATURE TAXONOMY
# ---------------------------------------------------------------------------
FEATURE_TIERS = {
    "base": ["manual_ac", "fabric_seats", "power_windows_front", "central_locking", "dual_airbags"],
    "mid": ["manual_ac", "fabric_seats", "power_windows_all", "central_locking", "dual_airbags",
            "touchscreen", "rear_camera", "steering_mounted_controls"],
    "upper": ["auto_ac", "fabric_seats", "power_windows_all", "central_locking", "six_airbags",
              "touchscreen", "rear_camera", "steering_mounted_controls", "alloy_wheels",
              "cruise_control", "connected_car_tech", "push_button_start"],
    "top": ["auto_ac", "leatherette_seats", "power_windows_all", "central_locking", "six_airbags",
            "large_touchscreen", "rear_camera", "steering_mounted_controls", "alloy_wheels",
            "cruise_control", "connected_car_tech", "push_button_start", "sunroof",
            "adas", "ventilated_seats", "wireless_charging", "premium_audio",
            "ambient_lighting", "tpms", "esc", "auto_headlamps", "rain_sensing_wipers"],
}

FEATURE_LABELS = {
    "manual_ac": "Manual AC", "auto_ac": "Automatic Climate Control",
    "fabric_seats": "Fabric Seats", "leatherette_seats": "Leatherette/Premium Seats",
    "power_windows_front": "Power Windows (Front)", "power_windows_all": "Power Windows (All)",
    "central_locking": "Central Locking", "dual_airbags": "2 Airbags", "six_airbags": "6 Airbags",
    "touchscreen": "Touchscreen Infotainment", "large_touchscreen": "Large (10\"+) Touchscreen",
    "rear_camera": "Rear Parking Camera", "steering_mounted_controls": "Steering Mounted Controls",
    "alloy_wheels": "Alloy Wheels", "cruise_control": "Cruise Control",
    "connected_car_tech": "Connected Car Tech (App)", "push_button_start": "Push Button Start/Keyless Entry",
    "sunroof": "Sunroof", "adas": "ADAS (Driver Assist)", "ventilated_seats": "Ventilated Seats",
    "wireless_charging": "Wireless Phone Charging", "premium_audio": "Premium Branded Audio",
    "ambient_lighting": "Ambient Lighting", "tpms": "Tyre Pressure Monitor (TPMS)",
    "esc": "Electronic Stability Control", "auto_headlamps": "Automatic Headlamps",
    "rain_sensing_wipers": "Rain Sensing Wipers", "cng": "CNG Factory-Fitted", "electric": "Fully Electric",
    "diesel": "Diesel Engine", "automatic_trans": "Automatic/AMT/DCT Transmission",
    "panoramic_sunroof": "Panoramic Sunroof", "dashcam": "Integrated Dashcam",
    "hybrid": "Strong Hybrid", "awd": "AWD / 4WD", "baas": "Battery-as-a-Service available",
    "seven_seater": "6/7 Seater",
}

def tf(tier, extra=None):
    return list(FEATURE_TIERS[tier]) + (extra or [])

cars = []

def add_ice(cid, brand, model, segment, body, seats, safety, rows, source, alias=None):
    """rows: (name, fuel, engine, power, trans, price, mileage, munit, tier)"""
    variants = []
    for i, (name, fuel, engine, power, trans, price, mil, munit, tier) in enumerate(rows):
        extra = []
        if any(k in trans for k in ("DCT", "AMT", "AT", "CVT", "IVT", "iMT", "AGS", "DCA", "e-CVT")) \
           and "MT" not in trans.replace("AMT", "").replace("iMT", ""):
            extra.append("automatic_trans")
        if fuel == "Diesel": extra.append("diesel")
        if fuel == "CNG": extra.append("cng")
        if fuel == "Hybrid": extra.append("hybrid")
        if "4WD" in trans or "AWD" in trans: extra.append("awd")
        if seats >= 6: extra.append("seven_seater")
        variants.append({
            "id": f"{cid}-{i+1}", "name": name, "fuelType": fuel, "engine": engine, "power": power,
            "transmission": trans, "exShowroomPrice": price,
            "mileage": {"value": mil, "unit": munit}, "features": tf(tier, extra),
        })
    c = {"id": cid, "brand": brand, "model": model, "segment": segment, "bodyType": body,
         "seating": seats, "safety": safety, "variants": variants, "sourceNotes": source}
    if alias: c["aliasNote"] = alias
    cars.append(c)

def add_ev(cid, brand, model, segment, body, seats, safety, rows, source, baas=None, alias=None):
    """rows: (name, price, battery, range_str, power, tier)  |  baas: dict or None"""
    variants = []
    for i, (name, price, battery, rng, power, tier) in enumerate(rows):
        extra = ["electric", "automatic_trans"]
        if seats >= 6: extra.append("seven_seater")
        if baas: extra.append("baas")
        v = {"id": f"{cid}-{i+1}", "name": name, "fuelType": "Electric",
             "engine": f"Electric Motor, {battery}", "power": power,
             "transmission": "Single-Speed Automatic", "exShowroomPrice": price,
             "battery": battery, "mileage": {"value": rng, "unit": "range"},
             "features": tf(tier, extra)}
        if baas:
            b = dict(baas)
            # per-variant BaaS price override, else scale the published discount
            if "priceMap" in b and name in b["priceMap"]:
                b["exShowroomWithoutBattery"] = b["priceMap"][name]
            elif "exShowroomWithoutBattery" not in b:
                b["exShowroomWithoutBattery"] = max(price - b.get("batteryValue", 0), int(price * 0.6))
            b.pop("priceMap", None)
            v["baas"] = b
        variants.append(v)
    c = {"id": cid, "brand": brand, "model": model, "segment": segment, "bodyType": body,
         "seating": seats, "safety": safety, "variants": variants, "sourceNotes": source,
         "isElectric": True}
    if baas: c["baasSummary"] = baas
    if alias: c["aliasNote"] = alias
    cars.append(c)

NR = {"agency": "Not crash-tested by Bharat NCAP (as of Sep 2026)", "adultStars": None,
      "childStars": None, "testYear": None}

# ===========================================================================
# TATA
# ===========================================================================
add_ice("tata-sierra", "Tata", "Sierra", "Midsize SUV", "SUV", 5,
  {"agency": "Bharat NCAP", "adultStars": 5, "childStars": 5, "testYear": 2025,
   "notes": "5-star Bharat NCAP for both adult and child occupant protection."},
  [("Smart+ MT","Petrol","1.5L NA Petrol","103 PS / 145 Nm","6MT",1149000,16.0,"kmpl","base"),
   ("Pure MT","Petrol","1.5L NA Petrol","103 PS / 145 Nm","6MT",1299000,16.0,"kmpl","mid"),
   ("Pure DCT","Petrol","1.5L NA Petrol","103 PS / 145 Nm","7-Speed DCT",1449000,15.5,"kmpl","mid"),
   ("Pure+ MT","Petrol","1.5L NA Petrol","103 PS / 145 Nm","6MT",1449000,16.0,"kmpl","upper"),
   ("Pure+ DCT","Petrol","1.5L NA Petrol","103 PS / 145 Nm","7-Speed DCT",1599000,15.5,"kmpl","upper"),
   ("Adventure MT","Petrol","1.5L NA Petrol","103 PS / 145 Nm","6MT",1529000,16.0,"kmpl","upper"),
   ("Adventure DCT","Petrol","1.5L NA Petrol","103 PS / 145 Nm","7-Speed DCT",1679000,15.5,"kmpl","upper"),
   ("Adventure+ AT","Turbo-Petrol","1.5L Turbo Petrol","125 PS / 225 Nm","6-Speed AT",1799000,14.5,"kmpl","top"),
   ("Accomplished AT","Turbo-Petrol","1.5L Turbo Petrol","125 PS / 225 Nm","6-Speed AT",1999000,14.5,"kmpl","top"),
   ("Accomplished+ AT","Turbo-Petrol","1.5L Turbo Petrol","125 PS / 225 Nm","6-Speed AT",2099000,14.5,"kmpl","top"),
   ("Smart+ MT Diesel","Diesel","1.5L Turbo Diesel","116 PS / 260 Nm","6MT",1299000,20.5,"kmpl","base"),
   ("Pure MT Diesel","Diesel","1.5L Turbo Diesel","116 PS / 260 Nm","6MT",1449000,20.5,"kmpl","mid"),
   ("Pure AT Diesel","Diesel","1.5L Turbo Diesel","116 PS / 260 Nm","6-Speed AT",1599000,19.5,"kmpl","mid"),
   ("Pure+ MT Diesel","Diesel","1.5L Turbo Diesel","116 PS / 260 Nm","6MT",1599000,20.5,"kmpl","upper"),
   ("Pure+ AT Diesel","Diesel","1.5L Turbo Diesel","116 PS / 260 Nm","6-Speed AT",1749000,19.5,"kmpl","upper"),
   ("Adventure MT Diesel","Diesel","1.5L Turbo Diesel","116 PS / 260 Nm","6MT",1649000,20.5,"kmpl","upper"),
   ("Adventure+ AT Diesel","Diesel","1.5L Turbo Diesel","116 PS / 260 Nm","6-Speed AT",1849000,19.5,"kmpl","top"),
   ("Accomplished MT Diesel","Diesel","1.5L Turbo Diesel","116 PS / 260 Nm","6MT",1899000,20.5,"kmpl","top"),
   ("Accomplished AT Diesel","Diesel","1.5L Turbo Diesel","116 PS / 260 Nm","6-Speed AT",1999000,19.5,"kmpl","top"),
   ("Accomplished+ MT Diesel","Diesel","1.5L Turbo Diesel","116 PS / 260 Nm","6MT",2029000,20.5,"kmpl","top"),
   ("Accomplished+ AT Diesel","Diesel","1.5L Turbo Diesel","116 PS / 260 Nm","6-Speed AT",2129000,19.5,"kmpl","top")],
  "Autocar India variant breakdown (2025 launch pricing).")

# Nexon standard + CAMO (full verified per-trim matrix, Sep 2026)
nexon_rows = [
   ("Smart MT","Petrol","1.2L Turbo Petrol","120 PS / 170 Nm","5MT",740000,17.44,"kmpl","base"),
   ("Smart+ MT","Petrol","1.2L Turbo Petrol","120 PS / 170 Nm","5MT",822000,17.44,"kmpl","base"),
   ("Smart CNG","CNG","1.2L Turbo Petrol CNG","100 PS / 170 Nm (CNG)","5MT",835000,17.44,"km/kg","base"),
   ("Pure+ MT","Petrol","1.2L Turbo Petrol","120 PS / 170 Nm","5MT",907000,17.44,"kmpl","mid"),
   ("Creative MT","Petrol","1.2L Turbo Petrol","120 PS / 170 Nm","5MT",1017000,17.44,"kmpl","mid"),
   ("Creative DCT","Petrol","1.2L Turbo Petrol","120 PS / 170 Nm","7-Speed DCT",1142000,17.01,"kmpl","mid"),
   ("Creative Diesel MT","Diesel","1.5L Turbo Diesel","115 PS / 260 Nm","6MT",1137000,23.23,"kmpl","mid"),
   ("Fearless+ PS DT MT","Petrol","1.2L Turbo Petrol","120 PS / 170 Nm","5MT",1235000,17.44,"kmpl","upper"),
   ("Fearless+ PS DT Diesel MT","Diesel","1.5L Turbo Diesel","115 PS / 260 Nm","6MT",1345000,23.23,"kmpl","upper"),
   ("Fearless+ A PS DT DCT","Petrol","1.2L Turbo Petrol","120 PS / 170 Nm","7-Speed DCT",1370000,17.01,"kmpl","top"),
   ("Top Diesel AMT","Diesel","1.5L Turbo Diesel","115 PS / 260 Nm","AMT",1440000,24.08,"kmpl","top"),
   # --- CAMO EDITION: exact per-trim x engine x transmission matrix ---
   ("CAMO Creative Petrol MT","Petrol","1.2L Turbo Petrol","120 PS / 170 Nm","5MT",999000,17.44,"kmpl","mid"),
   ("CAMO Creative Petrol AMT","Petrol","1.2L Turbo Petrol","120 PS / 170 Nm","AMT",1109000,17.01,"kmpl","mid"),
   ("CAMO Creative Petrol DCT","Petrol","1.2L Turbo Petrol","120 PS / 170 Nm","7-Speed DCT",1159000,17.01,"kmpl","mid"),
   ("CAMO Creative Diesel MT","Diesel","1.5L Turbo Diesel","115 PS / 260 Nm","6MT",1154000,23.23,"kmpl","mid"),
   ("CAMO Creative Diesel AMT","Diesel","1.5L Turbo Diesel","115 PS / 260 Nm","AMT",1214000,24.08,"kmpl","mid"),
   ("CAMO Creative CNG MT","CNG","1.2L Turbo Petrol CNG","100 PS / 170 Nm (CNG)","5MT",1139000,17.44,"km/kg","mid"),
   ("CAMO Creative+ S Petrol MT","Petrol","1.2L Turbo Petrol","120 PS / 170 Nm","5MT",1064000,17.44,"kmpl","upper"),
   ("CAMO Creative+ S Petrol AMT","Petrol","1.2L Turbo Petrol","120 PS / 170 Nm","AMT",1134000,17.01,"kmpl","upper"),
   ("CAMO Creative+ S Diesel MT","Diesel","1.5L Turbo Diesel","115 PS / 260 Nm","6MT",1179000,23.23,"kmpl","upper"),
   ("CAMO Creative+ S Diesel AMT","Diesel","1.5L Turbo Diesel","115 PS / 260 Nm","AMT",1244000,24.08,"kmpl","upper"),
   ("CAMO Creative+ S CNG MT","CNG","1.2L Turbo Petrol CNG","100 PS / 170 Nm (CNG)","5MT",1169000,17.44,"km/kg","upper"),
   ("CAMO Creative+ PS Petrol MT","Petrol","1.2L Turbo Petrol","120 PS / 170 Nm","5MT",1164000,17.44,"kmpl","upper"),
   ("CAMO Creative+ PS Petrol DCT","Petrol","1.2L Turbo Petrol","120 PS / 170 Nm","7-Speed DCT",1279000,17.01,"kmpl","upper"),
   ("CAMO Creative+ PS CNG MT","CNG","1.2L Turbo Petrol CNG","100 PS / 170 Nm (CNG)","5MT",1259000,17.44,"km/kg","upper"),
   ("CAMO Fearless+ PS Petrol MT","Petrol","1.2L Turbo Petrol","120 PS / 170 Nm","5MT",1259000,17.44,"kmpl","top"),
   ("CAMO Fearless+ PS CNG MT","CNG","1.2L Turbo Petrol CNG","100 PS / 170 Nm (CNG)","5MT",1354000,17.44,"km/kg","top"),
   ("CAMO Fearless+ A PS Petrol DCT","Petrol","1.2L Turbo Petrol","120 PS / 170 Nm","7-Speed DCT",1394000,17.01,"kmpl","top"),
]
add_ice("tata-nexon", "Tata", "Nexon", "Compact SUV", "SUV", 5,
  {"agency": "Bharat NCAP", "adultStars": 5, "childStars": 5, "testYear": 2024,
   "notes": "5-star Bharat NCAP for adult and child occupant protection; also holds a 5-star Global NCAP legacy rating."},
  nexon_rows,
  "Standard range from CarDekho. CAMO edition per-trim x engine x transmission matrix cross-verified across V3Cars, India.com and DriveSpark (Aug 2026 launch). CAMO adds Munnar Mist / Coorg Cloud colours, 12.3-inch Harman screen, integrated dashcam; 'PS' trims add the panoramic sunroof; ADAS only on the top Fearless+ A PS DCT.")

for i, v in enumerate(cars[-1]["variants"]):
    if v["name"].startswith("CAMO"):
        v["isSpecialEdition"] = True
        v["features"] = list(set(v["features"] + ["dashcam", "large_touchscreen"]))
        if " PS " in v["name"] or v["name"].endswith(" PS"):
            v["features"] = list(set(v["features"] + ["panoramic_sunroof", "sunroof"]))
        if "Fearless+ A PS" in v["name"]:
            v["features"] = list(set(v["features"] + ["adas"]))

add_ev("tata-nexon-ev", "Tata", "Nexon EV", "Compact SUV (Electric)", "SUV", 5,
  {"agency": "Bharat NCAP", "adultStars": 5, "childStars": 5, "testYear": 2024,
   "notes": "5-star Bharat NCAP (adult and child)."},
  [("Creative Plus",1249000,"MR ~30 kWh","~325 km","106 kW / 215 Nm","base"),
   ("Fearless",1329000,"MR ~30 kWh","~325 km","106 kW / 215 Nm","mid"),
   ("Fearless Plus",1379000,"MR ~30 kWh","~325 km","106 kW / 215 Nm","mid"),
   ("Creative 45",1399000,"LR 45 kWh","~465 km","106 kW / 215 Nm","mid"),
   ("Fearless Plus S",1429000,"MR ~30 kWh","~325 km","106 kW / 215 Nm","upper"),
   ("Fearless LR",1459000,"LR 45 kWh","~465 km","106 kW / 215 Nm","upper"),
   ("Empowered",1479000,"MR ~30 kWh","~325 km","106 kW / 215 Nm","upper"),
   ("Fearless 45",1499000,"LR 45 kWh","~465 km","106 kW / 215 Nm","upper"),
   ("Fearless Plus LR",1509000,"LR 45 kWh","~465 km","106 kW / 215 Nm","upper"),
   ("Fearless Plus S LR",1529000,"LR 45 kWh","~465 km","106 kW / 215 Nm","upper"),
   ("Empowered 45",1599000,"LR 45 kWh","~465 km","106 kW / 215 Nm","top"),
   ("Empowered Plus LR",1629000,"LR 45 kWh","~465 km","106 kW / 215 Nm","top"),
   ("Empowered Plus LR Dark",1649000,"LR 45 kWh","~465 km","106 kW / 215 Nm","top"),
   ("Empowered Plus 45",1699000,"LR 46.08 kWh","489 km (MIDC)","106 kW / 215 Nm","top"),
   ("Empowered Plus 45 Red Dark",1719000,"LR 46.08 kWh","489 km (MIDC)","106 kW / 215 Nm","top")],
  "Team-BHP variant list. Battery pack per variant inferred from Tata's '45'/'LR' naming. NOTE: Tata does NOT offer BaaS on the Nexon EV as of Sep 2026 (only Tiago EV and Punch EV) — it does offer a separate whole-car subscription, which is a different product.")

# --- CURVV (ICE) — restructured to the SERIES X lineup, Sep 2026 ---
# Tata rationalised the range and renamed every trim with an "X" suffix.
# Reconstructed matrix = 26 SKUs, which matches CarDekho's live variant count.
P12  = ("Petrol", "1.2L Revotron Turbo Petrol", "120 PS / 170 Nm")
TGDI = ("Turbo-Petrol", "1.2L T-GDI Hyperion", "125 PS / 225 Nm")
DSL  = ("Diesel", "1.5L Revotorq Diesel", "118 PS / 260 Nm")
DSLT = "6MT or 7-DCA (see note)"

curvv_rows = []
def cv(name, pt, trans, price, mil, tier):
    curvv_rows.append((name, pt[0], pt[1], pt[2], trans, price, mil, "kmpl", tier))

# 1.2 Revotron petrol, 6-speed manual
cv("Smart X",                    P12, "6MT",  999000, 12.0, "base")
cv("Pure X",                     P12, "6MT", 1099000, 12.0, "mid")
cv("Pure X Plus",                P12, "6MT", 1179000, 12.0, "mid")
cv("Pure X Plus #DARK",          P12, "6MT", 1199000, 12.0, "mid")
cv("Creative X Plus",            P12, "6MT", 1291000, 12.0, "upper")
cv("Creative X Plus #DARK",      P12, "6MT", 1316000, 12.0, "upper")
cv("Accomplished X",             P12, "6MT", 1399000, 12.0, "top")
cv("Accomplished X #DARK",       P12, "6MT", 1425000, 12.0, "top")
# 1.2 Revotron petrol, 7-speed DCA
cv("Pure X DCA",                 P12, "7-Speed DCA", 1229000, 11.0, "mid")
cv("Pure X Plus DCA",            P12, "7-Speed DCA", 1309000, 11.0, "mid")
cv("Pure X Plus #DARK DCA",      P12, "7-Speed DCA", 1329000, 11.0, "mid")
cv("Creative X Plus DCA",        P12, "7-Speed DCA", 1421000, 11.0, "upper")
cv("Creative X Plus #DARK DCA",  P12, "7-Speed DCA", 1446000, 11.0, "upper")
cv("Accomplished X DCA",         P12, "7-Speed DCA", 1529000, 11.0, "top")
cv("Accomplished X #DARK DCA",   P12, "7-Speed DCA", 1555000, 11.0, "top")
# 1.5 diesel — transmission disputed between sources at these price points
cv("Pure X Diesel",                DSL, DSLT, 1229000, 15.0, "mid")
cv("Pure X Plus Diesel",           DSL, DSLT, 1309000, 15.0, "mid")
cv("Pure X Plus #DARK Diesel",     DSL, DSLT, 1329000, 15.0, "mid")
cv("Creative X Plus Diesel",       DSL, DSLT, 1421000, 15.0, "upper")
cv("Creative X Plus #DARK Diesel", DSL, DSLT, 1446000, 15.0, "upper")
cv("Accomplished X Diesel",        DSL, DSLT, 1529000, 15.0, "top")
cv("Accomplished X #DARK Diesel",  DSL, DSLT, 1555000, 15.0, "top")
# Accomplished X Plus — automatic only, T-GDI or diesel
cv("Accomplished X Plus T-GDI DCA",       TGDI, "7-Speed DCA", 1849000, 11.0, "top")
cv("Accomplished X Plus #DARK T-GDI DCA", TGDI, "7-Speed DCA", 1875000, 11.0, "top")
cv("Accomplished X Plus Diesel DCA",      DSL,  "7-Speed DCA", 1875000, 13.0, "top")
cv("Accomplished X Plus #DARK Diesel DCA",DSL,  "7-Speed DCA", 1899000, 13.0, "top")

add_ice("tata-curvv", "Tata", "Curvv (Series X)", "Coupe SUV", "SUV Coupe", 5,
  {"agency": "Bharat NCAP", "adultStars": 5, "childStars": 5, "testYear": 2024,
   "notes": "Both Curvv (ICE) and Curvv EV independently scored 5-star Bharat NCAP ratings."},
  curvv_rows,
  "REBUILT Sep 2026 for the Series X relaunch. Tata rationalised the Curvv from 8 trims to 6 and renamed every one with an 'X' suffix (Smart X, Pure X, Pure X Plus, Creative X Plus, Accomplished X, Accomplished X Plus); the old Pure+/Creative S/Accomplished Plus A names are gone. Entry price is Rs 9.99 lakh - marginally ABOVE the outgoing Smart MT's Rs 9.76 lakh, so this is not a price cut; the value story is the equipment that moved down the range, not a lower sticker. Equipment moved down the range: Pure X now gets a panoramic sunroof, 10.25-inch touchscreen, wireless Android Auto/CarPlay, 6-speaker Harman Kardon, auto climate and cruise control; Creative X Plus adds a 10.25-inch digital cluster, ventilated front seats, 360-degree camera, rain-sensing wipers, auto headlamps and 18-inch diamond-cut alloys; Accomplished X adds Level 2 ADAS, a 12.3-inch screen, 9-speaker JBL and a powered driver seat. The T-GDI (Hyperion) engine is now AUTOMATIC-ONLY - the manual was dropped. #DARK is a Rs 20,000-26,000 appearance pack offered from Pure X Plus upward. Gold Essence, Daytona Grey and Flame Red colours discontinued. CAVEAT: sources conflict on diesel transmission at the mid trims - CarDekho lists those price points as diesel DCA, V3Cars as diesel MT, AutoIndiaDaily says both are offered; they are marked '6MT or 7-DCA (see note)' rather than guessed. Confirm with the dealer. Per-variant ARAI mileage is not published for Series X - figures shown are indicative.")

# Series X moved equipment down the range - reflect that, since the tier
# defaults would otherwise understate the lower trims.
for v in cars[-1]["variants"]:
    n = v["name"]
    if not n.startswith("Smart X"):
        v["features"] = sorted(set(v["features"] + ["sunroof", "panoramic_sunroof",
                                "large_touchscreen", "auto_ac", "cruise_control", "premium_audio"]))
    if n.startswith(("Creative X Plus", "Accomplished X")):
        v["features"] = sorted(set(v["features"] + ["ventilated_seats", "alloy_wheels",
                                "rain_sensing_wipers", "auto_headlamps", "six_airbags"]))
    if n.startswith("Accomplished X"):
        v["features"] = sorted(set(v["features"] + ["adas", "esc", "tpms",
                                "leatherette_seats", "ambient_lighting", "wireless_charging"]))
    if "#DARK" in n:
        v["isSpecialEdition"] = True

add_ev("tata-curvv-ev", "Tata", "Curvv EV (Series X)", "Coupe SUV (Electric)", "SUV Coupe", 5,
  {"agency": "Bharat NCAP", "adultStars": 5, "childStars": 5, "testYear": 2024,
   "notes": "5-star Bharat NCAP (adult and child)."},
  [("Accomplished X 55",1719000,"55 kWh","502 km (MIDC Part1+2)","167 PS / 215 Nm","upper"),
   ("Empowered X 55",1939000,"55 kWh","502 km (MIDC Part1+2)","167 PS / 215 Nm","top"),
   ("Empowered X 55 #DARK",1969000,"55 kWh","502 km (MIDC Part1+2)","167 PS / 215 Nm","top")],
  "UPDATED Sep 2026: Tata now sells the Curvv EV ONLY in these three Series X (55 kWh) variants — the earlier 45 kWh line and the non-X trims (Creative 45, Accomplished 45/55, Empowered Plus 55 etc.) have been DISCONTINUED; CarDekho flags those SKUs as expired. Prices include Tata's September 2026 hike (was 16.99/19.19/19.49 L). 70 kW DC fast charging, 10-80% in ~40 min. Autocar's real-world test recorded ~345-365 km against the 502 km claim. Accomplished X gets dual 10.25-inch screens and rear-only ventilated seats; Empowered X adds a 12.3-inch screen, front+rear ventilated seats, 6-way power driver seat, JBL 9-speaker, 18-inch wheels, gesture tailgate and Level 2 ADAS. #DARK is an appearance pack only — no mechanical difference. NOTE: Tata does NOT offer BaaS on the Curvv EV.")

# ===========================================================================
# BaaS (BATTERY-AS-A-SERVICE) EVs
# Every field below is sourced. Where a manufacturer has not published the
# minimum-km rule, minKmPublished is False and the app says so rather than
# inventing a number.
# ===========================================================================

add_ev("mg-windsor-ev", "MG", "Windsor EV", "Compact SUV/CUV (Electric)", "Crossover", 5,
  {"agency": "Not crash-tested by Bharat NCAP or Global NCAP (as of Sep 2026)",
   "adultStars": None, "childStars": None, "testYear": None,
   "notes": "No official Bharat NCAP, Global NCAP or Euro NCAP rating published. India's best-selling EV, but its crash performance is genuinely unknown — weigh that."},
  [("Excite",1469800,"38 kWh","331 km (MIDC)","136 PS / 200 Nm","base"),
   ("Exclusive",1599800,"38 kWh","331 km (MIDC)","136 PS / 200 Nm","mid"),
   ("Essence",1699800,"38 kWh","331 km (MIDC)","136 PS / 200 Nm","upper"),
   ("Exclusive Pro",1789800,"52.9 kWh","449 km (MIDC)","136 PS / 200 Nm","upper"),
   ("Essence Pro",1899800,"52.9 kWh","449 km (MIDC)","136 PS / 200 Nm","top")],
  "CarDekho / MG Motor India variant list, Sep 2026. 'Pro' = the long-range 52.9 kWh pack, not a separate model.",
  baas={"available": True, "ratePerKm": 3.5, "minKmPerMonth": 1500, "minKmPublished": True,
        "tenureYears": 5, "chargingCostPerKmExtra": 1.0,
        "priceMap": {"Excite": 999000, "Exclusive": 1129000, "Essence": 1229000,
                     "Exclusive Pro": 1225000, "Essence Pro": 1290000},
        "financiers": "Bajaj Finance, Herofin Corp, Ecofy/Autovert, VidyutTech",
        "notes": "Rate is Rs 3.5/km with Bajaj Finance and VidyutTech; can rise to Rs 5.8/km for lower credit scores. The Pro (52.9 kWh) is quoted at Rs 4.5/km in some listings. The 1,500 km/month minimum applies with 3 of MG's 4 finance partners — VidyutTech alone offers true pay-per-use with NO minimum, which is the plan to ask for if you drive less than 1,500 km/month. Charging electricity (~Rs 1/km) is billed separately on top. Battery warranty: lifetime/unlimited km for the first owner, dropping to 8 yrs/1.6 lakh km for a second owner. The BaaS contract is NOT transferable on resale — a buyer must sign a fresh agreement or you must clear the battery dues first."})

add_ev("mg-comet-ev", "MG", "Comet EV", "Micro EV / City car (Electric)", "Hatchback (micro)", 4,
  {"agency": "Not crash-tested by Bharat NCAP or Global NCAP (as of Sep 2026)",
   "adultStars": None, "childStars": None, "testYear": None,
   "notes": "No official crash-test rating published. A 4-seat micro EV — treat highway use with caution regardless."},
  [("Executive",780000,"17.3 kWh","230 km (MIDC)","42 PS / 110 Nm","base"),
   ("Excite",890000,"17.3 kWh","230 km (MIDC)","41.4 PS / 110 Nm","mid"),
   ("Excite FC",917000,"17.4 kWh","230 km (MIDC)","41.4 PS / 110 Nm","mid"),
   ("Exclusive",980000,"17.3 kWh","230 km (MIDC)","41.4 PS / 110 Nm","upper"),
   ("Blackstorm Edition",1000000,"17.4 kWh","230 km (MIDC)","42 PS / 110 Nm","top"),
   ("Exclusive FC",1007000,"17.4 kWh","230 km (MIDC)","41.4 PS / 110 Nm","top")],
  "CarDekho, Sep 2026. 'FC' variants add 7.4 kW fast charging.",
  baas={"available": True, "ratePerKm": 3.2, "minKmPerMonth": 1500, "minKmPublished": True,
        "tenureYears": 5,
        "priceMap": {"Executive": 499000, "Excite": 609000, "Excite FC": 636000,
                     "Exclusive": 709000, "Blackstorm Edition": 736000, "Exclusive FC": 736000},
        "financiers": "Bajaj Finance, Herofin Corp, Ecofy/Autovert, VidyutTech",
        "notes": "Rate was Rs 2.5/km at launch and has been revised up to about Rs 3.2/km. RTO tax, insurance and TCS are charged on the FULL vehicle value, not the reduced BaaS price. Buyback offered at 3/4/5 years at 40-60% of value. Includes 3 years roadside assistance, 3 free services and a portable charger."})

add_ev("mg-zs-ev", "MG", "ZS EV", "Compact SUV (Electric)", "SUV", 5,
  {"agency": "Not crash-tested by Bharat NCAP", "adultStars": None, "childStars": None, "testYear": None,
   "notes": "No Bharat NCAP rating. The international-spec ZS EV holds a Euro NCAP 5-star rating (Adult 90%, Child 85%), but that predates the current India-spec facelift and is not directly comparable."},
  [("Executive",1799000,"50.3 kWh","461 km (MIDC)","174 PS / 280 Nm","base"),
   ("Excite Pro",1875000,"50.3 kWh","461 km (MIDC)","174 PS / 280 Nm","mid"),
   ("Exclusive Plus",1975000,"50.3 kWh","461 km (MIDC)","174 PS / 280 Nm","upper"),
   ("Essence",2075000,"50.3 kWh","461 km (MIDC)","174 PS / 280 Nm","top")],
  "CarDekho, Sep 2026.",
  baas={"available": True, "ratePerKm": 4.5, "minKmPerMonth": 1500, "minKmPublished": False,
        "tenureYears": 5, "exShowroomWithoutBattery": 1399000,
        "financiers": "Bajaj Finance, Herofin Corp, Ecofy/Autovert, VidyutTech",
        "notes": "MG has NOT published a ZS-EV-specific minimum-km figure. The app assumes 1,500 km/month by analogy with MG's Windsor and Comet programmes — CONFIRM THIS WITH THE DEALER, it materially changes the monthly cost. Charging electricity is billed separately."})

add_ev("mahindra-be6", "Mahindra", "BE 6", "Midsize Coupe SUV (Electric)", "Coupe-SUV", 5,
  {"agency": "Bharat NCAP", "adultStars": 5, "childStars": 5, "testYear": 2025,
   "notes": "5-star Bharat NCAP — Adult 31.97/32, Child 45/49. Among the highest-scoring cars ever tested in India."},
  [("SPORTEQ One 59 kWh",1945000,"59 kWh","548 km","228 PS / 380 Nm","base"),
   ("SPORTEQ Two 59 kWh",2095000,"59 kWh","548 km","228 PS / 380 Nm","mid"),
   ("SPORTEQ Three 59 kWh",2195000,"59 kWh","548 km","228 PS / 380 Nm","mid"),
   ("SPORTEQ Three 70 kWh",2295000,"70 kWh","651 km","241 PS / 380 Nm","upper"),
   ("SPORTEQ Three Plus 70 kWh",2395000,"70 kWh","651 km","241 PS / 380 Nm","upper"),
   ("FE 79 kWh",2445000,"79 kWh","683 km","282 PS / 380 Nm","upper"),
   ("SPORTEQ Three Plus 79 kWh",2495000,"79 kWh","683 km","282 PS / 380 Nm","top"),
   ("FE Four 79 kWh",2695000,"79 kWh","683 km","282 PS / 380 Nm","top"),
   ("SPORTEQ Four 79 kWh",2695000,"79 kWh","683 km","282 PS / 380 Nm","top")],
  "CarDekho + Mahindra, Sep 2026. Claimed range is ARAI/MIDC; real-world reported at roughly 400-500 km.",
  baas={"available": True, "ratePerKm": 3.75, "minKmPerMonth": 1800, "minKmPublished": False,
        "tenureYears": 5, "exShowroomWithoutBattery": 1145000, "fixedMonthlyEmi": 6975,
        "financiers": "Mahindra Finance dual-financing (twin-EMI)",
        "notes": "IMPORTANT — Mahindra's BaaS is NOT a true pay-per-km scheme. It is a twin-EMI structure: a fixed battery EMI starting at Rs 6,975/month. The 'Rs 3.75/km' figure is back-calculated by Mahindra assuming 60 km/day (about 1,800 km/month) — it is not a meter you're billed on. So driving LESS does not reduce your battery payment. No minimum-km rule is published because the payment is fixed either way. Prices exclude charger, road tax, insurance and TCS. Personal use only — commercial buyers excluded. Battery warranty terms under BaaS not published."})

add_ev("mahindra-xev9e", "Mahindra", "XEV 9e", "Midsize Coupe SUV (Electric)", "Coupe-SUV", 5,
  {"agency": "Bharat NCAP", "adultStars": 5, "childStars": 5, "testYear": 2025,
   "notes": "5-star Bharat NCAP with a perfect 32.00/32 adult occupant score — the highest adult score recorded in India. Child 45/49."},
  [("Pack One 59 kWh",2190000,"59 kWh","542 km","228 PS / 380 Nm","base"),
   ("Pack One 59 kWh (7.2kW charger)",2240000,"59 kWh","542 km","228 PS / 380 Nm","base"),
   ("Pack Two 59 kWh",2490000,"59 kWh","542 km","228 PS / 380 Nm","mid"),
   ("Pack Two 59 kWh (7.2kW charger)",2540000,"59 kWh","542 km","228 PS / 380 Nm","mid"),
   ("Pack Two 79 kWh",2650000,"79 kWh","656 km","282 PS / 380 Nm","upper"),
   ("Pack Two 79 kWh (7.2kW charger)",2700000,"79 kWh","656 km","282 PS / 380 Nm","upper"),
   ("Pack Three Select 59 kWh",2790000,"59 kWh","542 km","228 PS / 380 Nm","upper"),
   ("Cineluxe Edition 79 kWh",2935000,"79 kWh","656 km","282 PS / 380 Nm","top"),
   ("Pack Three 79 kWh",3050000,"79 kWh","656 km","282 PS / 380 Nm","top"),
   ("Pack Three 79 kWh (11.2kW charger)",3125000,"79 kWh","656 km","282 PS / 380 Nm","top")],
  "CarDekho + Mahindra, Sep 2026.",
  baas={"available": True, "ratePerKm": 3.75, "minKmPerMonth": 1800, "minKmPublished": False,
        "tenureYears": 5, "exShowroomWithoutBattery": 1390000, "fixedMonthlyEmi": 6975,
        "financiers": "Mahindra Finance dual-financing (twin-EMI)",
        "notes": "Same twin-EMI structure as the BE 6 — a FIXED battery EMI from Rs 6,975/month, not a per-km meter. The Rs 3.75/km is Mahindra's own back-calculation at 60 km/day. Driving less does not lower the payment. Rs 8 lakh comes off the upfront price. Excludes charger, road tax, insurance, TCS. Personal use only."})

add_ev("hyundai-creta-ev", "Hyundai", "Creta Electric", "Midsize SUV (Electric)", "SUV", 5,
  {"agency": "Not crash-tested by Bharat NCAP (as of Sep 2026)", "adultStars": None, "childStars": None,
   "testYear": None,
   "notes": "The Creta Electric has NOT been Bharat NCAP tested. The petrol/diesel Creta's separate NCAP history does not carry over to the EV — different weight, structure and crash behaviour."},
  [("Executive 42",1803000,"42 kWh","420 km (MIDC)","135 PS / 200 Nm","base"),
   ("Executive Tech 42",1900000,"42 kWh","420 km (MIDC)","135 PS / 200 Nm","base"),
   ("Premium 42",2000000,"42 kWh","420 km (MIDC)","135 PS / 200 Nm","mid"),
   ("Executive (O) 51.4 LR",2000000,"51.4 kWh","510 km (MIDC)","171 PS / 200 Nm","mid"),
   ("Premium HC 42",2074000,"42 kWh","420 km (MIDC)","135 PS / 200 Nm","mid"),
   ("Excellence 42",2131000,"42 kWh","420 km (MIDC)","171 PS / 200 Nm","upper"),
   ("Smart (O) 51.4 LR",2154000,"51.4 kWh","510 km (MIDC)","171 PS / 200 Nm","upper"),
   ("Excellence HC 42",2204000,"42 kWh","420 km (MIDC)","171 PS / 200 Nm","upper"),
   ("Excellence 51.4 LR",2367000,"51.4 kWh","510 km (MIDC)","171 PS / 200 Nm","top"),
   ("Excellence LR Knight",2382000,"51.4 kWh","510 km (MIDC)","171 PS / 200 Nm","top"),
   ("Excellence LR HC",2440000,"51.4 kWh","510 km (MIDC)","171 PS / 200 Nm","top"),
   ("Excellence LR HC Knight DT",2470000,"51.4 kWh","510 km (MIDC)","171 PS / 200 Nm","top")],
  "CarDekho, Sep 2026. Condensed from a 25-SKU options matrix — HC = heat-pump pack, LR = 51.4 kWh long range, DT = dual tone, Knight = blackout edition.",
  baas={"available": True, "ratePerKm": 3.9, "minKmPerMonth": 1500, "minKmPublished": False,
        "tenureYears": 8, "exShowroomWithoutBattery": 1099000,
        "financiers": "Hyundai-tied lenders",
        "notes": "Hyundai has NOT published a minimum-km figure — the app assumes 1,500 km/month, CONFIRM WITH THE DEALER. Rates vary with CIBIL score and monthly usage. Loan tenure available up to 96 months (8 years) — be careful, that is a very long time to be paying for a battery. BaaS entry pricing is tied to the 42 kWh Executive; whether the 51.4 kWh long-range variants are BaaS-eligible is not published. Battery warranty 8 years / 1,60,000 km."})

add_ev("citroen-ec3x", "Citroen", "eC3X", "Hatchback (Electric)", "Hatchback", 5,
  {"agency": "Not crash-tested (2026 eC3X)", "adultStars": None, "childStars": None, "testYear": None,
   "notes": "SERIOUS CAVEAT: the 2026 eC3X has not been independently crash-tested. The closely-related earlier Citroen e-C3 scored 0 stars adult / 1 star child at Global NCAP in March 2024 — the worst result of any car in this dataset. Whether the eC3X's structure differs has not been verified. Do not assume it is safe."},
  [("Live",1199000,"29.2 kWh","325 km (MIDC)","57 PS / 143 Nm","base"),
   ("Live (O)",1235000,"29.2 kWh","325 km (MIDC)","57 PS / 143 Nm","mid"),
   ("Shine",1326000,"29.2 kWh","325 km (MIDC)","57 PS / 143 Nm","top")],
  "Autocar India eC3X launch coverage, 2026.",
  baas={"available": True, "ratePerKm": 2.26, "minKmPerMonth": 2000, "minKmPublished": True,
        "tenureYears": 5,
        "priceMap": {"Live": 689000, "Live (O)": 709000, "Shine": 830000},
        "financiers": "Citroen-tied lenders",
        "notes": "Cheapest per-km rate of any BaaS scheme in India at Rs 2.26/km — BUT it carries the highest published minimum, 2,000 km/month (about Rs 4,520/month minimum whether you drive it or not). Usage beyond 2,000 km is billed on actual distance. If you drive under 2,000 km/month you are paying for kilometres you never use, which quietly raises your effective rate."})

add_ev("tata-punch-ev", "Tata", "Punch EV", "Compact SUV (Electric)", "Micro-SUV", 5,
  {"agency": "Bharat NCAP", "adultStars": 5, "childStars": 5, "testYear": 2026,
   "notes": "5-star Bharat NCAP. The 2026 facelift was re-tested: Adult 31.09/32, Child 45/49."},
  [("Smart 30",969000,"30 kWh","265 km (MIDC)","87 PS / 154 Nm","base"),
   ("Smart Plus 30",1029000,"30 kWh","265 km (MIDC)","87 PS / 154 Nm","base"),
   ("Smart Plus 40",1099000,"40 kWh","340 km (MIDC)","127 PS / 154 Nm","mid"),
   ("Adventure 40",1174000,"40 kWh","340 km (MIDC)","127 PS / 154 Nm","mid"),
   ("Empowered 40",1249000,"40 kWh","340 km (MIDC)","127 PS / 154 Nm","upper"),
   ("Empowered Plus S 40",1279000,"40 kWh","340 km (MIDC)","127 PS / 154 Nm","top")],
  "CarDekho, 2026 facelift pricing.",
  baas={"available": True, "ratePerKm": 3.6, "minKmPerMonth": 1300, "minKmPublished": False,
        "tenureYears": 5, "exShowroomWithoutBattery": 649000, "fixedMonthlyEmi": 4688,
        "financiers": "Tata Motors Finance",
        "notes": "Tata's own MD describes this as 'not really a service, it is a twin-EMI structure' — a fixed monthly battery payment around Rs 4,688, not a per-km meter. Neither the rate per km nor a minimum-km rule is officially published; the figures shown are derived from the monthly EMI and should be treated as indicative. Adoption has been low (about 2-3% of buyers)."})

add_ev("tata-tiago-ev", "Tata", "Tiago EV", "Hatchback (Electric)", "Hatchback", 5,
  {"agency": "Not crash-tested by Bharat NCAP", "adultStars": None, "childStars": None, "testYear": None,
   "notes": "No Bharat NCAP rating. Global NCAP rated the Tiago platform 4 stars adult / 3 stars child under an older protocol — not directly comparable to current Bharat NCAP results."},
  [("Smart (MR)",699000,"19.2 kWh","226 km (MIDC)","61 PS / 110 Nm","base"),
   ("Pure Plus (MR)",849000,"19.2 kWh","226 km (MIDC)","61 PS / 110 Nm","mid"),
   ("Pure Plus (LR)",949000,"24 kWh","285 km (MIDC)","75 PS / 114 Nm","upper"),
   ("Creative Plus (LR)",999000,"24 kWh","285 km (MIDC)","75 PS / 114 Nm","top")],
  "CarDekho / Team-BHP, 2026 facelift. 15-year battery warranty applies to the 24 kWh pack.",
  baas={"available": True, "ratePerKm": 2.6, "minKmPerMonth": 1200, "minKmPublished": False,
        "tenureYears": 5, "exShowroomWithoutBattery": 469000,
        "financiers": "Tata Motors Finance",
        "notes": "Rs 2.6/km is published; the minimum-km rule is NOT published — the 1,200 km/month shown is an assumption, confirm with the dealer. Not published whether both battery packs (19.2 and 24 kWh) qualify for BaaS or only one."})

add_ev("tata-tigor-ev", "Tata", "Tigor EV", "Compact Sedan (Electric)", "Sedan", 5,
  {"agency": "Not crash-tested by Bharat NCAP", "adultStars": None, "childStars": None, "testYear": None,
   "notes": "No Bharat NCAP rating. Global NCAP 2021: 4 stars adult / 4 stars child, tested in base 2-airbag spec under an older protocol."},
  [("XE",1249000,"26 kWh","315 km","75 PS / 170 Nm","base"),
   ("XT",1299000,"26 kWh","315 km","75 PS / 170 Nm","mid"),
   ("XZ Plus",1349000,"26 kWh","315 km","75 PS / 170 Nm","upper"),
   ("XZ Plus Lux",1375000,"26 kWh","315 km","75 PS / 170 Nm","top")],
  "CarDekho. WARNING: the Tigor EV has had minimal updates since 2023 and its continued availability could not be fully confirmed — check with a dealer before shortlisting it.")

add_ev("byd-atto3", "BYD", "Atto 3", "Compact SUV (Electric)", "SUV", 5,
  {"agency": "Not crash-tested by Bharat NCAP", "adultStars": None, "childStars": None, "testYear": None,
   "notes": "No Bharat NCAP rating. International-spec Atto 3 holds Euro NCAP 5 stars (Adult 91%, Child 89%) — indicative but not an India-specific test."},
  [("Dynamic",2499000,"49.92 kWh","468 km (ARAI)","201 PS / 310 Nm","base"),
   ("Premium",3035000,"60.48 kWh","521 km (ARAI)","201 PS / 310 Nm","mid"),
   ("Superior",3449000,"60.48 kWh","521 km (ARAI)","201 PS / 310 Nm","top")],
  "CarDekho, Sep 2026.")

add_ev("byd-emax7", "BYD", "eMAX 7", "MPV (Electric)", "MPV", 7,
  {"agency": "Not crash-tested by Bharat NCAP or Global NCAP", "adultStars": None, "childStars": None,
   "testYear": None, "notes": "No published crash-test rating from any agency."},
  [("Premium 6-Seater",2690000,"55.4 kWh","420 km (NEDC)","161 PS / 310 Nm","base"),
   ("Premium 7-Seater",2750000,"55.4 kWh","420 km (NEDC)","161 PS / 310 Nm","base"),
   ("Comfort 6-Seater",2790000,"71.8 kWh","485 km (NEDC)","161 PS / 310 Nm","mid"),
   ("Superior 6-Seater",2930000,"71.8 kWh","530 km (NEDC)","201 PS / 310 Nm","top"),
   ("Superior 7-Seater",2990000,"71.8 kWh","530 km (NEDC)","201 PS / 310 Nm","top")],
  "CarDekho. Range is claimed on the older NEDC cycle, which is more optimistic than MIDC — discount it against other EVs here.")

# ===========================================================================
# EXISTING NON-TATA MODELS
# ===========================================================================
add_ice("renault-duster", "Renault", "Duster (2026)", "Midsize SUV", "SUV", 5,
  {"agency": "Bharat NCAP", "adultStars": 5, "childStars": 5, "testYear": 2026,
   "notes": "5-star Bharat NCAP for both adult and child occupant protection."},
  [("Authentic 1.0 Turbo","Turbo-Petrol","999cc Turbo-Petrol","100 PS / 166 Nm","6MT",1049000,19.41,"kmpl","base"),
   ("Evolution 1.0 Turbo","Turbo-Petrol","999cc Turbo-Petrol","100 PS / 166 Nm","6MT",1169000,19.41,"kmpl","mid"),
   ("Adventure 1.0 Turbo","Turbo-Petrol","999cc Turbo-Petrol","100 PS / 166 Nm","6MT",1299000,19.41,"kmpl","mid"),
   ("Evolution 1.3 Turbo","Turbo-Petrol","1333cc Turbo-Petrol","163 PS / 280 Nm","6MT",1299000,17.75,"kmpl","mid"),
   ("Techno 1.0 Turbo","Turbo-Petrol","999cc Turbo-Petrol","100 PS / 166 Nm","6MT",1349000,19.41,"kmpl","upper"),
   ("Adventure 1.3 Turbo","Turbo-Petrol","1333cc Turbo-Petrol","163 PS / 280 Nm","6MT",1399000,17.75,"kmpl","upper"),
   ("Evolution 1.3 Turbo DCT","Turbo-Petrol","1333cc Turbo-Petrol","163 PS / 280 Nm","6-Speed DCT",1449000,18.45,"kmpl","mid"),
   ("Techno 1.3 Turbo","Turbo-Petrol","1333cc Turbo-Petrol","163 PS / 280 Nm","6MT",1449000,17.75,"kmpl","upper"),
   ("Techno Plus 1.3 Turbo","Turbo-Petrol","1333cc Turbo-Petrol","163 PS / 280 Nm","6MT",1529000,17.75,"kmpl","top"),
   ("Adventure 1.3 Turbo DCT","Turbo-Petrol","1333cc Turbo-Petrol","163 PS / 280 Nm","6-Speed DCT",1539000,18.45,"kmpl","upper"),
   ("Techno Plus 1.3 Turbo DCT","Turbo-Petrol","1333cc Turbo-Petrol","163 PS / 280 Nm","6-Speed DCT",1669000,18.45,"kmpl","top"),
   ("Iconic 1.3 Turbo","Turbo-Petrol","1333cc Turbo-Petrol","163 PS / 280 Nm","6MT",1699000,17.75,"kmpl","top"),
   ("Iconic Launch Edition","Turbo-Petrol","1333cc Turbo-Petrol","163 PS / 280 Nm","6MT",1719000,17.75,"kmpl","top"),
   ("Iconic 1.3 Turbo DCT","Turbo-Petrol","1333cc Turbo-Petrol","163 PS / 280 Nm","6-Speed DCT",1849000,18.45,"kmpl","top"),
   ("Iconic 1.3 Turbo DT DCT","Turbo-Petrol","1333cc Turbo-Petrol","163 PS / 280 Nm","6-Speed DCT",1869000,18.45,"kmpl","top")],
  "CarDekho variant table, Sep 2026. A 1.8L strong-hybrid Duster is expected around Oct 2026 — see the Upcoming tab.")

add_ice("citroen-basalt", "Citroen", "Basalt X", "Coupe SUV", "SUV Coupe", 5,
  {"agency": "Bharat NCAP", "adultStars": 4, "childStars": 4, "testYear": 2025,
   "notes": "4-star Bharat NCAP for adult occupant protection. Also crash-tested by Latin NCAP under a different protocol with a much lower score — Bharat NCAP is the relevant test for India-spec cars."},
  [("You","Petrol","1.2L NA Petrol","82 PS / 115 Nm","5MT",855000,18.0,"kmpl","base"),
   ("You Comfort Edition","Petrol","1.2L NA Petrol","82 PS / 115 Nm","5MT",875000,18.0,"kmpl","base"),
   ("Plus","Petrol","1.2L NA Petrol","82 PS / 115 Nm","5MT",999000,18.0,"kmpl","mid"),
   ("Plus Comfort Edition","Petrol","1.2L NA Petrol","82 PS / 115 Nm","5MT",999000,18.0,"kmpl","mid"),
   ("Plus Turbo","Turbo-Petrol","1.2L Turbo Petrol","110 PS / 190 Nm","6MT",1142000,19.5,"kmpl","upper"),
   ("Plus Turbo Comfort Edition","Turbo-Petrol","1.2L Turbo Petrol","110 PS / 190 Nm","6MT",1157000,19.5,"kmpl","upper"),
   ("Max Turbo","Turbo-Petrol","1.2L Turbo Petrol","110 PS / 190 Nm","6MT",1262000,19.5,"kmpl","top"),
   ("Plus Turbo AT","Turbo-Petrol","1.2L Turbo Petrol","110 PS / 205 Nm","6AT",1267000,18.7,"kmpl","upper"),
   ("Max Turbo DT","Turbo-Petrol","1.2L Turbo Petrol","110 PS / 190 Nm","6MT",1284000,19.5,"kmpl","top"),
   ("Max Turbo AT","Turbo-Petrol","1.2L Turbo Petrol","110 PS / 205 Nm","6AT",1389000,18.7,"kmpl","top"),
   ("Max Turbo AT DT","Turbo-Petrol","1.2L Turbo Petrol","110 PS / 205 Nm","6AT",1411000,18.7,"kmpl","top")],
  "CarDekho variant table, Sep 2026.",
  alias="You originally listed this as 'New Saltos' — the closest India-market model is the Citroen Basalt X coupe-SUV. Say the word if you meant a different car.")

add_ice("maruti-fronx", "Maruti Suzuki", "Fronx", "Compact SUV/Crossover", "Crossover", 5,
  {"agency": "Not crash-tested by Bharat NCAP (as of Sep 2026)", "adultStars": None, "childStars": None,
   "testYear": None,
   "notes": "Not Bharat NCAP tested. Tested under Japan NCAP (Level 5 frontal/side) and ASEAN NCAP with older-protocol scores that aren't directly comparable. Check bharatncap.in before relying on this for a safety decision."},
  [("Sigma MT","Petrol","1.2L NA Petrol","88 PS","5MT",685000,21.79,"kmpl","base"),
   ("Sigma CNG","CNG","1.2L NA Petrol CNG","76.4 PS (CNG)","5MT",786000,28.51,"km/kg","base"),
   ("Delta MT","Petrol","1.2L NA Petrol","88 PS","5MT",770000,21.79,"kmpl","mid"),
   ("Delta AT","Petrol","1.2L NA Petrol","88 PS","AGS AT",820000,22.89,"kmpl","mid"),
   ("Delta CNG","CNG","1.2L NA Petrol CNG","76.4 PS (CNG)","5MT",859000,28.51,"km/kg","mid"),
   ("Delta Plus (O) MT","Petrol","1.2L NA Petrol","88 PS","5MT",805000,21.79,"kmpl","mid"),
   ("Delta Plus MT","Petrol","1.2L NA Petrol","88 PS","5MT",810000,21.79,"kmpl","upper"),
   ("Delta Plus AT","Petrol","1.2L NA Petrol","88 PS","AGS AT",860000,22.89,"kmpl","upper"),
   ("Delta Plus Turbo MT","Turbo-Petrol","1.0L Turbo Petrol","99 PS","5MT",892000,21.5,"kmpl","upper"),
   ("Delta Plus Opt AT","Petrol","1.2L NA Petrol","88 PS","AGS AT",943000,22.89,"kmpl","upper"),
   ("Zeta Turbo MT","Turbo-Petrol","1.0L Turbo Petrol","99 PS","5MT",971000,21.5,"kmpl","upper"),
   ("Alpha Turbo MT","Turbo-Petrol","1.0L Turbo Petrol","99 PS","5MT",1056000,21.5,"kmpl","top"),
   ("Zeta Turbo AT","Turbo-Petrol","1.0L Turbo Petrol","99 PS","6-Speed AT",1099000,20.01,"kmpl","top"),
   ("Alpha Turbo AT","Turbo-Petrol","1.0L Turbo Petrol","99 PS","6-Speed AT",1198000,20.01,"kmpl","top")],
  "CarLelo variant table, Sep 2026.")

# ===========================================================================
# MIDSIZE / COMPACT SUVs
# ===========================================================================
add_ice("hyundai-creta", "Hyundai", "Creta", "Midsize SUV", "SUV", 5,
  {"agency": "Not crash-tested by Bharat NCAP", "adultStars": None, "childStars": None, "testYear": None,
   "notes": "Not Bharat NCAP tested. Global NCAP 2022 (older protocol): 3 stars adult / 3 stars child. The current facelift has not been re-tested — notable, given nearly every rival here now carries a 5-star Bharat NCAP result."},
  [("E","Petrol","1.5L NA Petrol","115 PS / 144 Nm","6MT",1091000,17.4,"kmpl","base"),
   ("EX","Petrol","1.5L NA Petrol","115 PS / 144 Nm","6MT",1207000,17.4,"kmpl","base"),
   ("E Diesel","Diesel","1.5L U2 CRDi","116 PS / 250 Nm","6MT",1250000,21.8,"kmpl","base"),
   ("S(O)","Petrol","1.5L NA Petrol","115 PS / 144 Nm","6MT",1421000,17.4,"kmpl","mid"),
   ("S(O) IVT","Petrol","1.5L NA Petrol","115 PS / 144 Nm","IVT",1540000,17.7,"kmpl","mid"),
   ("SX","Petrol","1.5L NA Petrol","115 PS / 144 Nm","6MT",1504000,17.4,"kmpl","upper"),
   ("SX Premium","Petrol","1.5L NA Petrol","115 PS / 144 Nm","6MT",1634000,17.4,"kmpl","upper"),
   ("SX Diesel AT","Diesel","1.5L U2 CRDi","116 PS / 250 Nm","6AT",1780000,19.1,"kmpl","upper"),
   ("SX(O) Turbo DCT","Turbo-Petrol","1.5L Turbo GDi","160 PS / 253 Nm","7-Speed DCT",1900000,18.4,"kmpl","top"),
   ("SX(O) Diesel AT","Diesel","1.5L U2 CRDi","116 PS / 250 Nm","6AT",1900000,19.1,"kmpl","top"),
   ("King","Petrol","1.5L NA Petrol","115 PS / 144 Nm","6MT",1728000,17.4,"kmpl","top"),
   ("King Turbo DCT DT","Turbo-Petrol","1.5L Turbo GDi","160 PS / 253 Nm","7-Speed DCT",2006000,18.4,"kmpl","top")],
  "CarDekho, Sep 2026. No CNG option. Some mid-trim prices marked approximate in the source.")

add_ice("kia-seltos", "Kia", "Seltos", "Midsize SUV", "SUV", 5,
  {"agency": "Bharat NCAP", "adultStars": 5, "childStars": 5, "testYear": 2026,
   "notes": "5-star Bharat NCAP — Adult 31.70/32, Child 45/49. Kia states it is the highest-scoring ICE vehicle Bharat NCAP has tested to date."},
  [("HTE MT","Petrol","1.5L NA Petrol","115 PS / 144 Nm","6MT",1099000,17.0,"kmpl","base"),
   ("HTE MT Diesel","Diesel","1.5L Diesel","116 PS / 250 Nm","6MT",1259000,20.7,"kmpl","base"),
   ("HTE(O) iMT Turbo","Turbo-Petrol","1.5L Turbo","160 PS / 253 Nm","6-iMT",1289000,17.7,"kmpl","base"),
   ("HTK MT","Petrol","1.5L NA Petrol","115 PS / 144 Nm","6MT",1309000,17.0,"kmpl","mid"),
   ("HTK(O) CVT","Petrol","1.5L NA Petrol","115 PS / 144 Nm","CVT",1549000,17.9,"kmpl","mid"),
   ("HTK AT Diesel","Diesel","1.5L Diesel","116 PS / 250 Nm","6AT",1599000,19.1,"kmpl","mid"),
   ("HTK(O) DCT Turbo","Turbo-Petrol","1.5L Turbo","160 PS / 253 Nm","7-Speed DCT",1629000,17.9,"kmpl","mid"),
   ("HTX CVT","Petrol","1.5L NA Petrol","115 PS / 144 Nm","CVT",1689000,17.9,"kmpl","upper"),
   ("HTX DCT Turbo","Turbo-Petrol","1.5L Turbo","160 PS / 253 Nm","7-Speed DCT",1769000,17.9,"kmpl","upper"),
   ("HTX AT Diesel","Diesel","1.5L Diesel","116 PS / 250 Nm","6AT",1849000,19.1,"kmpl","upper"),
   ("GTX / X-Line DCT","Turbo-Petrol","1.5L Turbo","160 PS / 253 Nm","7-Speed DCT",1919000,17.9,"kmpl","top"),
   ("GTX(A) AT Diesel","Diesel","1.5L Diesel","116 PS / 250 Nm","6AT",1999000,19.1,"kmpl","top")],
  "New-generation MY2026 Seltos, CarDekho launch pricing. Mileage figures were not published per-variant at launch — values shown are segment-typical estimates for the engine, flagged as approximate.")

add_ice("maruti-grand-vitara", "Maruti Suzuki", "Grand Vitara", "Midsize SUV", "SUV", 5,
  {"agency": "Bharat NCAP result not published", "adultStars": None, "childStars": None, "testYear": None,
   "notes": "The Grand Vitara underwent Bharat NCAP crash testing (images leaked mid-2024) but NO official star rating has ever been published. Never tested by Global NCAP either. An unpublished result after testing is worth asking your dealer about."},
  [("Sigma","Petrol","1.5L NA Petrol","87 bhp / 121.5 Nm","5MT",1077000,21.11,"kmpl","base"),
   ("Delta","Petrol","1.5L NA Petrol","87 bhp / 121.5 Nm","5MT",1215000,21.11,"kmpl","mid"),
   ("Delta CNG","CNG","1.5L Petrol+CNG","88 bhp / 121 Nm","5MT",1300000,26.6,"km/kg","mid"),
   ("Delta AT","Petrol","1.5L NA Petrol","87 bhp / 121.5 Nm","6AT",1350000,20.58,"kmpl","mid"),
   ("Zeta","Petrol","1.5L NA Petrol","87 bhp / 121.5 Nm","5MT",1375000,21.11,"kmpl","upper"),
   ("Zeta CNG","CNG","1.5L Petrol+CNG","88 bhp / 121 Nm","5MT",1460000,26.6,"km/kg","upper"),
   ("Zeta AT","Petrol","1.5L NA Petrol","87 bhp / 121.5 Nm","6AT",1510000,20.58,"kmpl","upper"),
   ("Alpha","Petrol","1.5L NA Petrol","87 bhp / 121.5 Nm","5MT",1525000,21.11,"kmpl","top"),
   ("Delta+ Hybrid","Hybrid","1.5L Strong Hybrid","114 bhp / 141 Nm","e-CVT",1668000,27.97,"kmpl","mid"),
   ("Zeta+ Hybrid","Hybrid","1.5L Strong Hybrid","114 bhp / 141 Nm","e-CVT",1797000,27.97,"kmpl","upper"),
   ("Alpha AWD AT","Petrol","1.5L NA Petrol AllGrip","87 bhp / 121.5 Nm","6AT AWD",1805000,19.38,"kmpl","top"),
   ("Alpha+ Opt Hybrid","Hybrid","1.5L Strong Hybrid","114 bhp / 141 Nm","e-CVT",1977000,27.97,"kmpl","top")],
  "CarDekho, Sep 2026. The strong hybrid's 27.97 kmpl is the best fuel economy of any petrol SUV in this dataset.")

add_ice("toyota-hyryder", "Toyota", "Urban Cruiser Hyryder", "Midsize SUV", "SUV", 5,
  {"agency": "Not crash-tested by Bharat NCAP or Global NCAP", "adultStars": None, "childStars": None,
   "testYear": None,
   "notes": "No published crash-test rating. (The older, unrelated Toyota 'Urban Cruiser' — a rebadged Brezza — scored 4 stars at Global NCAP in 2022; that does NOT apply to the Hyryder.)"},
  [("E","Petrol","1.5L NA Petrol","87 bhp / 121.5 Nm","5MT",1131000,21.12,"kmpl","base"),
   ("S","Petrol","1.5L NA Petrol","87 bhp / 121.5 Nm","5MT",1270000,21.12,"kmpl","mid"),
   ("S CNG","CNG","1.5L Petrol+CNG","88 bhp / 121 Nm","5MT",1340000,26.6,"km/kg","mid"),
   ("G AT","Petrol","1.5L NA Petrol","87 bhp / 121.5 Nm","6AT",1470000,20.58,"kmpl","mid"),
   ("G Opt","Petrol","1.5L NA Petrol","87 bhp / 121.5 Nm","5MT",1530000,21.12,"kmpl","upper"),
   ("V AT","Petrol","1.5L NA Petrol","87 bhp / 121.5 Nm","6AT",1650000,20.58,"kmpl","top"),
   ("G Hybrid","Hybrid","1.5L Strong Hybrid","114 bhp / 141 Nm","e-CVT",1700000,27.97,"kmpl","upper"),
   ("V Hybrid","Hybrid","1.5L Strong Hybrid","114 bhp / 141 Nm","e-CVT",1950000,27.97,"kmpl","top"),
   ("V AWD Hybrid","Hybrid","1.5L Strong Hybrid E-4WD","114 bhp / 141 Nm","e-CVT AWD",2000000,25.0,"kmpl","top"),
   ("V Aero Black Edition Hybrid","Hybrid","1.5L Strong Hybrid","114 bhp / 141 Nm","e-CVT",2031000,27.97,"kmpl","top")],
  "CarDekho, Sep 2026. Mechanical twin of the Grand Vitara; several mid-trim prices approximate in source.")

add_ice("mahindra-xuv3xo", "Mahindra", "XUV 3XO", "Sub-4m Compact SUV", "SUV", 5,
  {"agency": "Bharat NCAP", "adultStars": 5, "childStars": 5, "testYear": 2024,
   "notes": "5-star Bharat NCAP — Adult 29.36/32, Child 43/49."},
  [("MX1","Petrol","1.2L Turbo mStallion","129 PS / 230 Nm","5MT",779000,18.89,"kmpl","base"),
   ("MX3","Petrol","1.2L Turbo mStallion","129 PS / 230 Nm","5MT",928500,18.89,"kmpl","mid"),
   ("MX2 Pro Diesel","Diesel","1.5L Diesel","110 PS / 200 Nm","5MT",999901,20.6,"kmpl","base"),
   ("AX5","Petrol","1.2L Turbo mStallion","129 PS / 230 Nm","5MT",1029900,18.89,"kmpl","mid"),
   ("MX3 AT","Petrol","1.2L Turbo mStallion","129 PS / 230 Nm","6AT",1084900,17.96,"kmpl","mid"),
   ("MX3 Diesel AMT","Diesel","1.5L Diesel","110 PS / 200 Nm","AMT",1122500,21.2,"kmpl","mid"),
   ("AX5 AT","Petrol","1.2L Turbo mStallion","129 PS / 230 Nm","6AT",1188000,17.96,"kmpl","upper"),
   ("AX5 Diesel AMT","Diesel","1.5L Diesel","110 PS / 200 Nm","AMT",1219500,21.2,"kmpl","upper"),
   ("AX7 Turbo","Petrol","1.2L Turbo mStallion","129 PS / 230 Nm","5MT",1219500,20.1,"kmpl","top"),
   ("AX7 Diesel AMT","Diesel","1.5L Diesel","110 PS / 200 Nm","AMT",1379500,21.2,"kmpl","top"),
   ("AX7 L Diesel","Diesel","1.5L Diesel","110 PS / 200 Nm","5MT",1407500,20.6,"kmpl","top"),
   ("AX7 L Turbo AT","Petrol","1.2L Turbo mStallion","129 PS / 230 Nm","6AT",1503500,18.2,"kmpl","top")],
  "CarDekho, Sep 2026.")

add_ice("mahindra-scorpion", "Mahindra", "Scorpio N", "Full-size SUV", "SUV", 7,
  {"agency": "Not crash-tested by Bharat NCAP", "adultStars": None, "childStars": None, "testYear": None,
   "notes": "Not Bharat NCAP tested. Global NCAP 2022 (updated protocol): 5 stars adult (29.25/34), but only 3 stars child (28.93/49) — the child score is the weak spot if you carry kids."},
  [("Z2 Petrol MT","Turbo-Petrol","2.0L mStallion Turbo","203 PS / 380 Nm","6MT",1369000,12.0,"kmpl","base"),
   ("Z2 Diesel MT","Diesel","2.2L mHawk","175 PS / 400 Nm","6MT",1419000,15.0,"kmpl","base"),
   ("Z4 Petrol MT","Turbo-Petrol","2.0L mStallion Turbo","203 PS / 380 Nm","6MT",1557000,12.0,"kmpl","mid"),
   ("Z4 Diesel 4WD MT","Diesel","2.2L mHawk","175 PS / 400 Nm","6MT 4WD",1803000,14.0,"kmpl","mid"),
   ("Z6 Diesel AT","Diesel","2.2L mHawk","175 PS / 400 Nm","6AT",1880000,14.5,"kmpl","mid"),
   ("Z8S Petrol AT","Turbo-Petrol","2.0L mStallion Turbo","203 PS / 380 Nm","6AT",1926000,11.5,"kmpl","upper"),
   ("Z8T Diesel 4WD AT","Diesel","2.2L mHawk","175 PS / 400 Nm","6AT 4WD",2300000,14.0,"kmpl","top"),
   ("Z8L 7-Seater Diesel AT","Diesel","2.2L mHawk","175 PS / 400 Nm","6AT",2400000,14.5,"kmpl","top"),
   ("Z8L 7-Seater Diesel 4WD AT","Diesel","2.2L mHawk","175 PS / 400 Nm","6AT 4WD",2549000,14.0,"kmpl","top")],
  "CarDekho, Sep 2026. Mileage figures NOT published per-variant by Mahindra — values shown are typical real-world estimates for these engines and should be treated as indicative only.")

add_ice("mahindra-thar-roxx", "Mahindra", "Thar Roxx", "Lifestyle/Off-road SUV", "SUV", 5,
  {"agency": "Bharat NCAP", "adultStars": 5, "childStars": 5, "testYear": 2024,
   "notes": "5-star Bharat NCAP — Adult 31.09/32, Child 45/49. Mahindra states this is the highest ICE score Bharat NCAP had recorded at the time."},
  [("MX1 RWD Petrol","Turbo-Petrol","2.0L Turbo Petrol","160 PS / 330 Nm","6MT",1252000,12.4,"kmpl","base"),
   ("MX1 RWD Diesel","Diesel","2.2L Diesel","150 PS / 330 Nm","6MT",1423000,15.2,"kmpl","base"),
   ("MX3 RWD AT","Turbo-Petrol","2.0L Turbo Petrol","160 PS / 330 Nm","6AT",1528000,12.4,"kmpl","mid"),
   ("MX5 RWD Petrol","Turbo-Petrol","2.0L Turbo Petrol","160 PS / 330 Nm","6MT",1652000,12.4,"kmpl","mid"),
   ("MX5 RWD Diesel","Diesel","2.2L Diesel","173 PS / 370 Nm","6MT",1702000,15.2,"kmpl","mid"),
   ("AX3L RWD Diesel","Diesel","2.2L Diesel","173 PS / 370 Nm","6MT",1728000,15.2,"kmpl","upper"),
   ("AX5L RWD Diesel AT","Diesel","2.2L Diesel","173 PS / 370 Nm","6AT",1928000,15.2,"kmpl","upper"),
   ("AX7L RWD Diesel","Diesel","2.2L Diesel","173 PS / 370 Nm","6MT",1952000,15.2,"kmpl","top"),
   ("AX7L 4WD Diesel AT","Diesel","2.2L Diesel","173 PS / 370 Nm","6AT 4WD",2352000,15.2,"kmpl","top")],
  "CarDekho, Sep 2026.")

add_ice("tata-punch", "Tata", "Punch", "Micro SUV", "SUV", 5,
  {"agency": "Bharat NCAP", "adultStars": 5, "childStars": 5, "testYear": 2026,
   "notes": "5-star Bharat NCAP on the 2026 facelift — Adult 30.58/32, Child 45/49."},
  [("Smart","Petrol","1.2L NA Petrol","88 PS / 115 Nm","5MT",559000,20.0,"kmpl","base"),
   ("Pure","Petrol","1.2L NA Petrol","88 PS / 115 Nm","5MT",649000,20.0,"kmpl","base"),
   ("Pure+","Petrol","1.2L NA Petrol","88 PS / 115 Nm","5MT",699000,20.0,"kmpl","mid"),
   ("Pure+ AMT","Petrol","1.2L NA Petrol","88 PS / 115 Nm","AMT",754000,20.0,"kmpl","mid"),
   ("Adventure","Petrol","1.2L NA Petrol","88 PS / 115 Nm","5MT",759000,20.0,"kmpl","mid"),
   ("Pure+ CNG","CNG","1.2L NA Petrol CNG","73.5 PS / 103 Nm","5MT",799000,26.0,"km/kg","mid"),
   ("Adventure Turbo","Turbo-Petrol","1.2L Turbo Petrol","120 PS / 170 Nm","6MT",829000,18.5,"kmpl","upper"),
   ("Accomplished","Petrol","1.2L NA Petrol","88 PS / 115 Nm","5MT",829000,20.0,"kmpl","upper"),
   ("Accomplished+S","Petrol","1.2L NA Petrol","88 PS / 115 Nm","5MT",899000,20.0,"kmpl","top"),
   ("Adventure CNG AMT","CNG","1.2L NA Petrol CNG","73.5 PS / 103 Nm","AMT",914000,26.0,"km/kg","upper"),
   ("Accomplished+S Turbo","Turbo-Petrol","1.2L Turbo Petrol","120 PS / 170 Nm","6MT",979000,18.5,"kmpl","top"),
   ("Accomplished+S AMT CNG","CNG","1.2L NA Petrol CNG","73.5 PS / 103 Nm","AMT",1054000,26.0,"km/kg","top")],
  "ZigWheels / CarDekho, 2026 facelift. Mileage NOT published per-variant by Tata for the facelift — values shown are estimates for these engines, flagged as indicative.")

add_ice("maruti-brezza", "Maruti Suzuki", "Brezza", "Sub-4m Compact SUV", "SUV", 5,
  {"agency": "Bharat NCAP", "adultStars": 5, "childStars": 5, "testYear": 2026,
   "notes": "5-star Bharat NCAP on the 2026 facelift — Adult 30.41/32, Child 43/49."},
  [("LXI Turbo","Turbo-Petrol","1.0L Turbo (mild-hybrid)","110 PS / 170 Nm","6MT",740000,20.47,"kmpl","base"),
   ("LXI","Petrol","1.5L NA Petrol (mild-hybrid)","103 PS / 139 Nm","6MT",830000,21.09,"kmpl","base"),
   ("VXI Turbo","Turbo-Petrol","1.0L Turbo","110 PS / 170 Nm","6MT",855000,19.96,"kmpl","mid"),
   ("VXI","Petrol","1.5L NA Petrol","103 PS / 139 Nm","6MT",926000,21.09,"kmpl","mid"),
   ("LXI CNG","CNG","1.5L Petrol+CNG","88 PS / 121.5 Nm","6MT",930000,26.90,"km/kg","base"),
   ("ZXI Turbo","Turbo-Petrol","1.0L Turbo","110 PS / 170 Nm","6MT",985000,19.96,"kmpl","upper"),
   ("VXI AT","Petrol","1.5L NA Petrol","103 PS / 139 Nm","6AT",1061000,20.17,"kmpl","mid"),
   ("ZXI+ Turbo","Turbo-Petrol","1.0L Turbo","110 PS / 170 Nm","6MT",1116000,19.96,"kmpl","top"),
   ("ZXI AT","Petrol","1.5L NA Petrol","103 PS / 139 Nm","6AT",1185000,20.17,"kmpl","upper"),
   ("ZXI+ AT","Petrol","1.5L NA Petrol","103 PS / 139 Nm","6AT",1355000,20.17,"kmpl","top")],
  "CarDekho, 2026 facelift pricing.")

add_ice("hyundai-venue", "Hyundai", "Venue", "Sub-4m Compact SUV", "SUV", 5,
  {"agency": "Bharat NCAP", "adultStars": 5, "childStars": 5, "testYear": 2026,
   "notes": "5-star Bharat NCAP — Adult 31.15/32, Child 44.46/49."},
  [("HX 2","Petrol","1.0L NA Petrol","82 bhp / 115 Nm","5MT",799900,18.5,"kmpl","base"),
   ("HX 4","Petrol","1.0L NA Petrol","82 bhp / 115 Nm","5MT",899900,18.5,"kmpl","base"),
   ("HX 5","Petrol","1.0L NA Petrol","82 bhp / 115 Nm","5MT",955600,18.5,"kmpl","mid"),
   ("HX 2 Diesel","Diesel","1.5L Diesel","114 bhp / 250 Nm","6MT",994600,20.99,"kmpl","base"),
   ("HX 6","Petrol","1.0L NA Petrol","82 bhp / 115 Nm","5MT",1042900,18.5,"kmpl","upper"),
   ("HX 6T Turbo","Turbo-Petrol","1.2L Turbo","120 bhp / 172 Nm","6MT",1089000,18.5,"kmpl","upper"),
   ("HX 5 Turbo DCT","Turbo-Petrol","1.2L Turbo","120 bhp / 172 Nm","7-Speed DCT",1091600,20.0,"kmpl","mid"),
   ("HX 5 Diesel AT","Diesel","1.5L Diesel","114 bhp / 250 Nm","6AT",1188100,17.9,"kmpl","mid"),
   ("HX 7 Diesel","Diesel","1.5L Diesel","114 bhp / 250 Nm","6MT",1275800,20.99,"kmpl","upper"),
   ("HX 8 Turbo DCT","Turbo-Petrol","1.2L Turbo","120 bhp / 172 Nm","7-Speed DCT",1299900,20.0,"kmpl","top"),
   ("HX 8 Diesel AT","Diesel","1.5L Diesel","114 bhp / 250 Nm","6AT",1370600,17.9,"kmpl","top"),
   ("HX 10 Turbo DCT","Turbo-Petrol","1.2L Turbo","120 bhp / 172 Nm","7-Speed DCT",1464800,20.0,"kmpl","top"),
   ("HX 10 Diesel AT","Diesel","1.5L Diesel","114 bhp / 250 Nm","6AT",1564700,17.9,"kmpl","top")],
  "CarDekho, new-generation Venue, Sep 2026.")

add_ice("hyundai-exter", "Hyundai", "Exter", "Micro SUV", "SUV", 5,
  {"agency": "Not crash-tested by Bharat NCAP or Global NCAP", "adultStars": None, "childStars": None,
   "testYear": None, "notes": "No published crash-test rating from any agency as of Sep 2026."},
  [("EX","Petrol","1.2L Kappa","83 hp / 113.8 Nm","5MT",574000,19.4,"kmpl","base"),
   ("S","Petrol","1.2L Kappa","83 hp / 113.8 Nm","5MT",640000,19.4,"kmpl","mid"),
   ("S Plus","Petrol","1.2L Kappa","83 hp / 113.8 Nm","5MT",690000,19.4,"kmpl","mid"),
   ("EX CNG","CNG","1.2L Kappa+CNG","69 hp / 95 Nm","5MT",700000,27.1,"km/kg","base"),
   ("S AMT","Petrol","1.2L Kappa","83 hp / 113.8 Nm","AMT",720000,19.4,"kmpl","mid"),
   ("S Knight CNG","CNG","1.2L Kappa+CNG","69 hp / 95 Nm","5MT",780000,27.1,"km/kg","upper"),
   ("SX Smart","Petrol","1.2L Kappa","83 hp / 113.8 Nm","5MT",800000,19.4,"kmpl","upper"),
   ("SX Tech AMT","Petrol","1.2L Kappa","83 hp / 113.8 Nm","AMT",890000,19.4,"kmpl","upper"),
   ("SX Knight","Petrol","1.2L Kappa","83 hp / 113.8 Nm","5MT",890000,19.4,"kmpl","top"),
   ("SX Opt Connect","Petrol","1.2L Kappa","83 hp / 113.8 Nm","5MT",967000,19.4,"kmpl","top")],
  "CarDekho, Sep 2026. Several mid-trim prices approximate in source.")

add_ice("kia-sonet", "Kia", "Sonet", "Sub-4m Compact SUV", "SUV", 5,
  {"agency": "India-spec not crash-tested", "adultStars": None, "childStars": None, "testYear": None,
   "notes": "IMPORTANT: the widely-reported '1-star Global NCAP' Sonet result is for the SOUTH AFRICA EXPORT spec (2 airbags, no ESC) and does NOT represent the India car, which gets 6 airbags and ESC as standard. The India-spec Sonet has no published Bharat NCAP or Global NCAP rating."},
  [("HTE","Petrol","1.2L NA Petrol","88 hp / 115 Nm","5MT",741000,18.4,"kmpl","base"),
   ("HTE(O)","Petrol","1.2L NA Petrol","88 hp / 115 Nm","5MT",784000,18.4,"kmpl","base"),
   ("HTK(O)","Petrol","1.2L NA Petrol","88 hp / 115 Nm","5MT",885000,18.4,"kmpl","mid"),
   ("HTK Plus","Petrol","1.2L NA Petrol","88 hp / 115 Nm","5MT",924000,18.4,"kmpl","mid"),
   ("HTX Diesel","Diesel","1.5L Diesel","116 hp / 250 Nm","6MT",1133000,24.1,"kmpl","upper"),
   ("HTK iMT Turbo","Turbo-Petrol","1.0L Turbo GDi","120 hp / 172 Nm","6-iMT",1150000,18.4,"kmpl","mid"),
   ("HTX Diesel AT","Diesel","1.5L Diesel","116 hp / 250 Nm","6AT",1320000,19.0,"kmpl","upper"),
   ("GTX Turbo DCT","Turbo-Petrol","1.0L Turbo GDi","120 hp / 172 Nm","7-Speed DCT",1320000,18.4,"kmpl","top"),
   ("GTX Plus Turbo DCT","Turbo-Petrol","1.0L Turbo GDi","120 hp / 172 Nm","7-Speed DCT",1366000,18.4,"kmpl","top"),
   ("GTX Plus Diesel AT","Diesel","1.5L Diesel","116 hp / 250 Nm","6AT",1409000,19.0,"kmpl","top")],
  "CarDekho, Sep 2026. The HTX Diesel MT's 24.1 kmpl is the best diesel economy in this dataset.")

add_ice("skoda-kylaq", "Skoda", "Kylaq", "Sub-4m Compact SUV", "SUV", 5,
  {"agency": "Bharat NCAP", "adultStars": 5, "childStars": 5, "testYear": 2025,
   "notes": "5-star Bharat NCAP — Adult 30.88/32, Child 45/49."},
  [("Classic","Petrol","1.0L TSI","114 bhp / 178 Nm","6MT",759000,19.68,"kmpl","base"),
   ("Classic Plus MT","Petrol","1.0L TSI","114 bhp / 178 Nm","6MT",825000,19.68,"kmpl","base"),
   ("Classic Plus AT","Petrol","1.0L TSI","114 bhp / 178 Nm","6AT",925000,19.05,"kmpl","mid"),
   ("Signature MT","Petrol","1.0L TSI","114 bhp / 178 Nm","6MT",943000,19.68,"kmpl","mid"),
   ("Sportline MT","Petrol","1.0L TSI","114 bhp / 178 Nm","6MT",1132000,19.68,"kmpl","upper"),
   ("Prestige MT","Petrol","1.0L TSI","114 bhp / 178 Nm","6MT",1175000,19.68,"kmpl","top"),
   ("Signature Plus AT","Petrol","1.0L TSI","114 bhp / 178 Nm","6AT",1177000,19.05,"kmpl","upper"),
   ("Sportline AT","Petrol","1.0L TSI","114 bhp / 178 Nm","6AT",1232000,19.05,"kmpl","upper"),
   ("Prestige AT","Petrol","1.0L TSI","114 bhp / 178 Nm","6AT",1275000,19.05,"kmpl","top"),
   ("Prestige Plus AT","Petrol","1.0L TSI","114 bhp / 178 Nm","6AT",1299000,19.05,"kmpl","top")],
  "CarDekho + Bharat NCAP official listing, Sep 2026.")

add_ice("kia-syros", "Kia", "Syros", "Compact SUV", "SUV", 5,
  {"agency": "Bharat NCAP", "adultStars": 5, "childStars": 5, "testYear": 2025,
   "notes": "5-star Bharat NCAP for adult and child occupant protection. Exact point scores not published in the sources checked."},
  [("HTE Turbo","Turbo-Petrol","1.0L Turbo GDi","118 bhp / 172 Nm","6MT",842000,18.2,"kmpl","base"),
   ("HTK Turbo","Turbo-Petrol","1.0L Turbo GDi","118 bhp / 172 Nm","6MT",1050000,18.2,"kmpl","mid"),
   ("HTK Diesel","Diesel","1.5L Diesel","114 bhp / 250 Nm","6MT",1180000,20.7,"kmpl","mid"),
   ("HTK Turbo DCT","Turbo-Petrol","1.0L Turbo GDi","118 bhp / 172 Nm","7-Speed DCT",1200000,17.7,"kmpl","mid"),
   ("HTK Diesel AT","Diesel","1.5L Diesel","114 bhp / 250 Nm","6AT",1350000,19.0,"kmpl","upper"),
   ("HTX Turbo DCT","Turbo-Petrol","1.0L Turbo GDi","118 bhp / 172 Nm","7-Speed DCT",1400000,17.7,"kmpl","upper"),
   ("HTX Diesel AT","Diesel","1.5L Diesel","114 bhp / 250 Nm","6AT",1500000,19.0,"kmpl","top"),
   ("HTX Opt Turbo DCT","Turbo-Petrol","1.0L Turbo GDi","118 bhp / 172 Nm","7-Speed DCT",1550000,17.7,"kmpl","top"),
   ("HTX Opt Diesel AT","Diesel","1.5L Diesel","114 bhp / 250 Nm","6AT",1582000,19.0,"kmpl","top")],
  "CarDekho, Sep 2026. Mileage NOT published per-variant — values shown are engine-typical estimates, treat as indicative. Several mid-trim prices approximate in source.")

add_ice("tata-harrier", "Tata", "Harrier", "Midsize SUV", "SUV", 5,
  {"agency": "Bharat NCAP", "adultStars": 5, "childStars": 5, "testYear": 2023,
   "notes": "5-star Bharat NCAP in the agency's maiden test round — Adult 30.08/32, Child 44.54/49."},
  [("Smart Petrol","Turbo-Petrol","1.5L Turbo Hyperion","170 PS / 280 Nm","6MT",1300000,13.0,"kmpl","base"),
   ("Smart Diesel","Diesel","2.0L Kryotec Diesel","170 PS / 350 Nm","6MT",1400000,16.5,"kmpl","base"),
   ("Adventure X+ Petrol","Turbo-Petrol","1.5L Turbo Hyperion","170 PS / 280 Nm","6MT",1760000,13.0,"kmpl","upper"),
   ("Pure X Petrol AT","Turbo-Petrol","1.5L Turbo Hyperion","170 PS / 280 Nm","6AT",1835000,13.0,"kmpl","mid"),
   ("Pure X Diesel AT","Diesel","2.0L Kryotec","170 PS / 350 Nm","6AT",1900000,16.5,"kmpl","mid"),
   ("Adventure X+ Diesel AT","Diesel","2.0L Kryotec","170 PS / 350 Nm","6AT",2000000,16.5,"kmpl","upper"),
   ("Fearless X Petrol AT","Turbo-Petrol","1.5L Turbo Hyperion","170 PS / 280 Nm","6AT",2200000,13.0,"kmpl","top"),
   ("Fearless X+ Diesel AT","Diesel","2.0L Kryotec","170 PS / 350 Nm","6AT",2470000,16.5,"kmpl","top"),
   ("Fearless Ultra Diesel AT","Diesel","2.0L Kryotec","170 PS / 350 Nm","6AT",2550000,16.5,"kmpl","top")],
  "CarDekho + Tata Motors, Sep 2026. Mileage figures are approximate ranges from the source.")

add_ice("tata-safari", "Tata", "Safari", "Midsize SUV (7-seat)", "SUV", 7,
  {"agency": "Bharat NCAP", "adultStars": 5, "childStars": 5, "testYear": 2023,
   "notes": "5-star Bharat NCAP alongside the Harrier — Adult 30.08/32, Child 44.54/49."},
  [("Smart Petrol","Turbo-Petrol","1.5L Turbo Hyperion","170 PS / 280 Nm","6MT",1340000,12.5,"kmpl","base"),
   ("Smart Diesel","Diesel","2.0L Kryotec","170 PS / 350 Nm","6MT",1485000,14.0,"kmpl","base"),
   ("Pure X Diesel","Diesel","2.0L Kryotec","170 PS / 350 Nm","6MT",1685000,14.0,"kmpl","mid"),
   ("Pure X Petrol","Turbo-Petrol","1.5L Turbo Hyperion","170 PS / 280 Nm","6MT",1795000,12.5,"kmpl","mid"),
   ("Adventure X+ Diesel AT","Diesel","2.0L Kryotec","170 PS / 350 Nm","6AT",1815000,14.0,"kmpl","upper"),
   ("Adventure X+ Petrol AT","Turbo-Petrol","1.5L Turbo Hyperion","170 PS / 280 Nm","6AT",1940000,12.5,"kmpl","upper"),
   ("Accomplished X Diesel AT","Diesel","2.0L Kryotec","170 PS / 350 Nm","6AT",2130000,14.0,"kmpl","top"),
   ("Accomplished X Petrol AT","Turbo-Petrol","1.5L Turbo Hyperion","170 PS / 280 Nm","6AT",2235000,12.5,"kmpl","top"),
   ("Accomplished Ultra Petrol AT","Turbo-Petrol","1.5L Turbo Hyperion","170 PS / 280 Nm","6AT",2576000,12.5,"kmpl","top")],
  "CarDekho, Sep 2026. Mileage figures approximate — source gave wide city/highway ranges.")

add_ice("mahindra-xuv700", "Mahindra", "XUV 7XO (XUV700)", "Full-size SUV", "SUV", 7,
  {"agency": "Not crash-tested by Bharat NCAP", "adultStars": None, "childStars": None, "testYear": None,
   "notes": "Not Bharat NCAP tested. Global NCAP 2021 (previous generation): 5 stars adult / 4 stars child, and won Global NCAP's 'Safer Choice' award."},
  [("AX Petrol MT","Turbo-Petrol","2.0L Turbo Petrol","200 PS / 380 Nm","6MT",1366000,12.0,"kmpl","base"),
   ("AX3 Diesel MT","Diesel","2.2L Diesel","185 PS / 450 Nm","6MT",1500000,16.0,"kmpl","base"),
   ("AX5 Petrol AT","Turbo-Petrol","2.0L Turbo Petrol","200 PS / 380 Nm","6AT",1750000,11.5,"kmpl","mid"),
   ("AX5 Diesel AT","Diesel","2.2L Diesel","185 PS / 450 Nm","6AT",1850000,15.0,"kmpl","mid"),
   ("AX7 Petrol AT","Turbo-Petrol","2.0L Turbo Petrol","200 PS / 380 Nm","6AT",2050000,11.5,"kmpl","upper"),
   ("AX7 Diesel AT AWD","Diesel","2.2L Diesel","185 PS / 450 Nm","6AT AWD",2250000,14.5,"kmpl","upper"),
   ("AX7 T Diesel AT","Diesel","2.2L Diesel","185 PS / 450 Nm","6AT",2350000,15.0,"kmpl","top"),
   ("AX7 L Diesel AT AWD","Diesel","2.2L Diesel","185 PS / 450 Nm","6AT AWD",2492000,14.5,"kmpl","top")],
  "CarDekho, Sep 2026. Mileage NOT published per-variant — indicative estimates. Several mid-trim prices approximate.")

# ===========================================================================
# HATCHBACKS / SEDANS
# ===========================================================================
add_ice("maruti-swift", "Maruti Suzuki", "Swift", "Premium Hatchback", "Hatchback", 5,
  {"agency": "Not crash-tested by Bharat NCAP", "adultStars": None, "childStars": None, "testYear": None,
   "notes": "The India-spec Swift has NO domestic crash-test rating. Abroad the current generation scored just 1 star at ANCAP (2024) and 3 stars at Euro NCAP (2024) — different market specs, but a weak showing overall. Worth weighing against the 5-star Bharat NCAP alternatives in this list."},
  [("LXi","Petrol","1.2L Z-Series NA","82 PS / 112 Nm","5MT",584000,24.8,"kmpl","base"),
   ("VXi","Petrol","1.2L Z-Series NA","82 PS / 112 Nm","5MT",668000,24.8,"kmpl","base"),
   ("VXi AMT","Petrol","1.2L Z-Series NA","82 PS / 112 Nm","AMT",713000,25.75,"kmpl","mid"),
   ("VXi Opt AMT","Petrol","1.2L Z-Series NA","82 PS / 112 Nm","AMT",739000,25.75,"kmpl","mid"),
   ("VXi CNG","CNG","1.2L Z-Series+CNG","70 PS / 102 Nm","5MT",757000,32.85,"km/kg","mid"),
   ("ZXi","Petrol","1.2L Z-Series NA","82 PS / 112 Nm","5MT",762000,24.8,"kmpl","upper"),
   ("ZXi AMT","Petrol","1.2L Z-Series NA","82 PS / 112 Nm","AMT",807000,25.75,"kmpl","upper"),
   ("ZXi Plus","Petrol","1.2L Z-Series NA","82 PS / 112 Nm","5MT",829000,24.8,"kmpl","top"),
   ("ZXi CNG","CNG","1.2L Z-Series+CNG","70 PS / 102 Nm","5MT",851000,32.85,"km/kg","upper"),
   ("ZXi Plus AMT DT","Petrol","1.2L Z-Series NA","82 PS / 112 Nm","AMT",889000,25.75,"kmpl","top")],
  "CarDekho, Sep 2026. The CNG's 32.85 km/kg is the cheapest per-km running cost of any fuel car in this dataset.")

add_ice("maruti-baleno", "Maruti Suzuki", "Baleno", "Premium Hatchback", "Hatchback", 5,
  {"agency": "Bharat NCAP", "adultStars": 4, "childStars": 3, "testYear": 2025,
   "notes": "4 stars adult / 3 stars child at Bharat NCAP. Adult score ranged 24.04/32 (2-airbag base) to 26.52/32 (6-airbag). Child 34.81/49 — the weakest child score among the rated cars here."},
  [("Sigma","Petrol","1.2L DualJet NA","90 hp / 113 Nm","5MT",599000,22.35,"kmpl","base"),
   ("Delta","Petrol","1.2L DualJet NA","90 hp / 113 Nm","5MT",692000,22.35,"kmpl","mid"),
   ("Delta AMT","Petrol","1.2L DualJet NA","90 hp / 113 Nm","AMT",742000,22.94,"kmpl","mid"),
   ("Delta CNG","CNG","1.2L DualJet+CNG","78 hp / 98.5 Nm","5MT",785000,30.61,"km/kg","mid"),
   ("Zeta","Petrol","1.2L DualJet NA","90 hp / 113 Nm","5MT",790000,22.35,"kmpl","upper"),
   ("Zeta AMT","Petrol","1.2L DualJet NA","90 hp / 113 Nm","AMT",840000,22.94,"kmpl","upper"),
   ("Zeta CNG","CNG","1.2L DualJet+CNG","78 hp / 98.5 Nm","5MT",882000,30.61,"km/kg","upper"),
   ("Alpha","Petrol","1.2L DualJet NA","90 hp / 113 Nm","5MT",897000,22.35,"kmpl","top"),
   ("Alpha AMT","Petrol","1.2L DualJet NA","90 hp / 113 Nm","AMT",947000,22.94,"kmpl","top")],
  "CarDekho, Sep 2026.")

add_ice("tata-altroz", "Tata", "Altroz", "Premium Hatchback", "Hatchback", 5,
  {"agency": "Bharat NCAP", "adultStars": 5, "childStars": 5, "testYear": 2025,
   "notes": "5-star Bharat NCAP across ALL powertrains (petrol, diesel and CNG) — Adult 29.65/32, Child 44.9/49. Marketed by Tata as India's safest hatchback."},
  [("Smart","Petrol","1.2L Revotron NA","72.5 bhp / 103 Nm","5MT",599000,19.3,"kmpl","base"),
   ("Pure","Petrol","1.2L Revotron NA","72.5 bhp / 103 Nm","5MT",714000,19.3,"kmpl","base"),
   ("Smart CNG","CNG","1.2L Revotron+CNG","72.5 bhp / 103 Nm","5MT",729000,26.2,"km/kg","base"),
   ("Pure AMT","Petrol","1.2L Revotron NA","72.5 bhp / 103 Nm","5-AMT",771000,19.3,"kmpl","mid"),
   ("Creative","Petrol","1.2L Revotron NA","72.5 bhp / 103 Nm","5MT",809000,19.3,"kmpl","mid"),
   ("Pure Diesel","Diesel","1.5L Revotorq","90 PS / 200 Nm","5MT",829000,23.6,"kmpl","mid"),
   ("Creative S Diesel","Diesel","1.5L Revotorq","90 PS / 200 Nm","5MT",959000,23.6,"kmpl","upper"),
   ("Creative S DCA","Petrol","1.2L Revotron NA","72.5 bhp / 103 Nm","5-DCA",964000,19.3,"kmpl","upper"),
   ("Accomplished S Diesel","Diesel","1.5L Revotorq","90 PS / 200 Nm","5MT",1044000,23.6,"kmpl","top"),
   ("Accomplished S DCA","Petrol","1.2L Revotron NA","72.5 bhp / 103 Nm","5-DCA",1049000,19.3,"kmpl","top"),
   ("Accomplished Plus S DCA","Petrol","1.2L Revotron NA","72.5 bhp / 103 Nm","5-DCA",1074000,19.3,"kmpl","top")],
  "CarDekho + Tata Motors, Sep 2026. Mileage NOT published per-variant for the new Altroz — engine-typical estimates shown, treat as indicative.")

add_ice("hyundai-i20", "Hyundai", "i20", "Premium Hatchback", "Hatchback", 5,
  {"agency": "Not crash-tested by Bharat NCAP", "adultStars": None, "childStars": None, "testYear": None,
   "notes": "Not Bharat NCAP tested. Global NCAP 2022 (older protocol): 3 stars adult / 3 stars child — same test round as the Creta."},
  [("Era","Petrol","1.2L Kappa NA","83 hp / 115 Nm","5MT",599700,16.0,"kmpl","base"),
   ("Magna Executive","Petrol","1.2L Kappa NA","83 hp / 115 Nm","5MT",674600,16.0,"kmpl","base"),
   ("Magna","Petrol","1.2L Kappa NA","83 hp / 115 Nm","5MT",699900,16.0,"kmpl","mid"),
   ("Sportz","Petrol","1.2L Kappa NA","83 hp / 115 Nm","5MT",780200,16.0,"kmpl","mid"),
   ("Asta","Petrol","1.2L Kappa NA","83 hp / 115 Nm","5MT",866200,16.0,"kmpl","upper"),
   ("Sportz IVT","Petrol","1.2L Kappa NA","88 hp / 115 Nm","IVT",881200,20.0,"kmpl","upper"),
   ("Asta Opt","Petrol","1.2L Kappa NA","83 hp / 115 Nm","5MT",920000,16.0,"kmpl","top"),
   ("Asta IVT","Petrol","1.2L Kappa NA","88 hp / 115 Nm","IVT",960000,20.0,"kmpl","upper"),
   ("Asta Opt IVT","Petrol","1.2L Kappa NA","88 hp / 115 Nm","IVT",1038700,20.0,"kmpl","top")],
  "CarDekho, Sep 2026. Turbo/N Line variants discontinued from the current lineup.")

add_ice("honda-city", "Honda", "City", "Midsize Sedan", "Sedan", 5,
  {"agency": "Not crash-tested by Bharat NCAP", "adultStars": None, "childStars": None, "testYear": None,
   "notes": "Not Bharat NCAP tested. Global NCAP 2022 (4th-gen model, older protocol): 4 stars adult / 4 stars child."},
  [("SV","Petrol","1.5L NA Petrol","121 PS / 145 Nm","6MT",1200000,17.8,"kmpl","base"),
   ("V MT","Petrol","1.5L NA Petrol","121 PS / 145 Nm","6MT",1280000,17.8,"kmpl","mid"),
   ("V CVT","Petrol","1.5L NA Petrol","121 PS / 145 Nm","7-step CVT",1400000,18.4,"kmpl","mid"),
   ("ZX MT","Petrol","1.5L NA Petrol","121 PS / 145 Nm","6MT",1550000,17.8,"kmpl","upper"),
   ("ZX CVT","Petrol","1.5L NA Petrol","121 PS / 145 Nm","7-step CVT",1650000,18.4,"kmpl","upper"),
   ("ZX Plus MT","Petrol","1.5L NA Petrol","121 PS / 145 Nm","6MT",1750000,17.8,"kmpl","top"),
   ("ZX Plus CVT","Petrol","1.5L NA Petrol","121 PS / 145 Nm","7-step CVT",1850000,18.4,"kmpl","top"),
   ("ZX Plus Hybrid","Hybrid","1.5L Strong Hybrid","126 PS / 253 Nm","e-CVT",2100000,26.5,"kmpl","top")],
  "CarDekho, 2026 facelift. Prices approximate for most trims — Honda had not published a full variant price list at the time of research. Mileage figures are engine-typical estimates.")

add_ice("vw-virtus", "Volkswagen", "Virtus", "Midsize Sedan", "Sedan", 5,
  {"agency": "Not crash-tested by Bharat NCAP", "adultStars": None, "childStars": None, "testYear": None,
   "notes": "Not Bharat NCAP tested, but Global NCAP 2023 (updated, current protocol): 5 stars adult AND 5 stars child — one of the strongest results India has recorded."},
  [("Comfortline","Turbo-Petrol","1.0L TSI","115 PS / 178 Nm","6MT",1050000,20.8,"kmpl","base"),
   ("Highline MT","Turbo-Petrol","1.0L TSI","115 PS / 178 Nm","6MT",1346000,19.4,"kmpl","mid"),
   ("Highline Plus MT","Turbo-Petrol","1.0L TSI","115 PS / 178 Nm","6MT",1386000,19.4,"kmpl","mid"),
   ("GT Line MT","Turbo-Petrol","1.0L TSI","115 PS / 178 Nm","6MT",1410000,19.4,"kmpl","upper"),
   ("Highline AT","Turbo-Petrol","1.0L TSI","115 PS / 178 Nm","6AT",1466000,18.12,"kmpl","upper"),
   ("GT Plus DSG ES","Turbo-Petrol","1.5L TSI EVO","150 PS / 250 Nm","7-Speed DCT",1880000,19.62,"kmpl","top"),
   ("GT Plus Sport DSG","Turbo-Petrol","1.5L TSI EVO","150 PS / 250 Nm","7-Speed DCT",1900000,19.62,"kmpl","top"),
   ("Anniversary Edition","Turbo-Petrol","1.5L TSI EVO","150 PS / 250 Nm","7-Speed DCT",1920000,19.62,"kmpl","top")],
  "CarDekho, Sep 2026. The 1.5 TSI manual was discontinued in Jan 2026 — 1.5L is DSG-only now.")

add_ice("skoda-slavia", "Skoda", "Slavia", "Midsize Sedan", "Sedan", 5,
  {"agency": "Not crash-tested by Bharat NCAP", "adultStars": None, "childStars": None, "testYear": None,
   "notes": "Not Bharat NCAP tested. Global NCAP 2023 (updated protocol): 5 stars adult / 5 stars child — same bodyshell and test batch as the Virtus."},
  [("Classic","Turbo-Petrol","1.0L TSI","115 PS / 178 Nm","6MT",1000000,20.8,"kmpl","base"),
   ("Signature MT","Turbo-Petrol","1.0L TSI","115 PS / 178 Nm","6MT",1344000,19.4,"kmpl","mid"),
   ("Sportline MT","Turbo-Petrol","1.0L TSI","115 PS / 178 Nm","6MT",1374000,19.4,"kmpl","upper"),
   ("Signature AT","Turbo-Petrol","1.0L TSI","115 PS / 178 Nm","8AT",1444000,18.1,"kmpl","mid"),
   ("Sportline AT","Turbo-Petrol","1.0L TSI","115 PS / 178 Nm","8AT",1474000,18.1,"kmpl","upper"),
   ("Sportline DSG","Turbo-Petrol","1.5L TSI","150 PS / 250 Nm","7-Speed DCT",1619000,19.62,"kmpl","upper"),
   ("Prestige AT","Turbo-Petrol","1.0L TSI","115 PS / 178 Nm","8AT",1654000,18.1,"kmpl","top"),
   ("Prestige DSG","Turbo-Petrol","1.5L TSI","150 PS / 250 Nm","7-Speed DCT",1804000,19.62,"kmpl","top"),
   ("Monte Carlo DSG","Turbo-Petrol","1.5L TSI","150 PS / 250 Nm","7-Speed DCT",1829000,19.62,"kmpl","top")],
  "CarDekho, Sep 2026. A 2026 facelift is rolling out (8-speed AT replaces the 6-speed on the 1.0 TSI); facelift-specific pricing was not published at research time.")

add_ice("hyundai-verna", "Hyundai", "Verna", "Midsize Sedan", "Sedan", 5,
  {"agency": "Not crash-tested by Bharat NCAP", "adultStars": None, "childStars": None, "testYear": None,
   "notes": "Not Bharat NCAP tested. Global NCAP 2023 (updated protocol): 5 stars adult / 5 stars child — but that was the pre-facelift generation; the 2026 facelift has not been separately rated."},
  [("HX 2","Petrol","1.5L NA Petrol","115 PS / 144 Nm","6MT",1099000,18.6,"kmpl","base"),
   ("HX 4","Petrol","1.5L NA Petrol","115 PS / 144 Nm","6MT",1226000,18.6,"kmpl","base"),
   ("HX 6","Petrol","1.5L NA Petrol","115 PS / 144 Nm","6MT",1320000,18.6,"kmpl","mid"),
   ("HX 6+","Petrol","1.5L NA Petrol","115 PS / 144 Nm","6MT",1382000,18.6,"kmpl","mid"),
   ("HX 6 IVT","Petrol","1.5L NA Petrol","115 PS / 144 Nm","IVT",1441000,19.6,"kmpl","mid"),
   ("HX 6+ IVT","Petrol","1.5L NA Petrol","115 PS / 144 Nm","IVT",1503000,19.6,"kmpl","upper"),
   ("HX 8 IVT","Petrol","1.5L NA Petrol","115 PS / 144 Nm","IVT",1610000,19.6,"kmpl","upper"),
   ("HX 8 Turbo MT","Turbo-Petrol","1.5L Turbo GDi","160 PS / 253 Nm","6MT",1629000,20.0,"kmpl","top"),
   ("HX 10 IVT","Petrol","1.5L NA Petrol","115 PS / 144 Nm","IVT",1716000,19.6,"kmpl","top"),
   ("HX 8 Turbo DCT","Turbo-Petrol","1.5L Turbo GDi","160 PS / 253 Nm","7-Speed DCT",1763000,20.0,"kmpl","top"),
   ("HX 10 Turbo DCT","Turbo-Petrol","1.5L Turbo GDi","160 PS / 253 Nm","7-Speed DCT",1826000,20.0,"kmpl","top")],
  "CarDekho, 2026 facelift. Diesel discontinued. Mileage NOT published per-variant for the facelift — engine-typical estimates shown.")

add_ice("maruti-dzire", "Maruti Suzuki", "Dzire", "Sub-4m Compact Sedan", "Sedan", 5,
  {"agency": "Bharat NCAP", "adultStars": 5, "childStars": 5, "testYear": 2025,
   "notes": "India's first 5-star Bharat NCAP rated sedan — Adult 29.46/32, Child 41.57/49."},
  [("LXI","Petrol","1.2L Z-Series NA","69 bhp / 101.8 Nm","5MT",631000,24.79,"kmpl","base"),
   ("VXI","Petrol","1.2L Z-Series NA","69 bhp / 101.8 Nm","5MT",727000,24.79,"kmpl","base"),
   ("VXI AMT","Petrol","1.2L Z-Series NA","80 bhp / 111.7 Nm","AMT",772000,25.71,"kmpl","mid"),
   ("VXI CNG","CNG","1.2L Z-Series+CNG","70 bhp / 102 Nm","5MT",818000,33.73,"km/kg","mid"),
   ("ZXI","Petrol","1.2L Z-Series NA","69 bhp / 101.8 Nm","5MT",828000,24.79,"kmpl","upper"),
   ("ZXI AMT","Petrol","1.2L Z-Series NA","80 bhp / 111.7 Nm","AMT",873000,25.71,"kmpl","upper"),
   ("ZXI Plus","Petrol","1.2L Z-Series NA","69 bhp / 101.8 Nm","5MT",896000,24.79,"kmpl","top"),
   ("ZXI CNG","CNG","1.2L Z-Series+CNG","70 bhp / 102 Nm","5MT",919000,33.73,"km/kg","upper"),
   ("ZXI Plus AMT","Petrol","1.2L Z-Series NA","80 bhp / 111.7 Nm","AMT",941000,25.71,"kmpl","top")],
  "CarDekho, Sep 2026. The CNG's 33.73 km/kg is the highest claimed efficiency of any car in this dataset.")

# ===========================================================================
# WRITE
# ===========================================================================
data = {
    "generatedDate": "2026-09-04",
    "dataNotes": [
        "All ex-showroom prices researched September 2026 from CarDekho, Team-BHP, Autocar India, CarWale, ZigWheels and manufacturer sites. Prices move with festive offers and periodic revisions — ask me to refresh any model.",
        "Feature checkboxes are trim-tier estimates (base/mid/upper/top), not brochure-verified per-SKU feature sheets. Use them to shortlist; verify against the official brochure before buying.",
        "Safety ratings are Bharat NCAP where available. Where a car is NOT Bharat NCAP tested, that is stated explicitly and any Global/Euro/ANCAP rating is labelled as such — those use different protocols and are NOT directly comparable. No star rating in this dataset is guessed.",
        "BaaS (Battery-as-a-Service) terms are per-car and differ a lot: rates run from Rs 2.26/km (Citroen eC3X) to Rs 4.5/km (MG ZS EV), and minimum-km commitments from none (MG via VidyutTech) to 2,000 km/month (Citroen). Where a manufacturer has not published its minimum-km rule, the app marks the figure as an assumption — confirm with the dealer.",
        "Mahindra's and Tata's 'BaaS' are twin-EMI structures with a FIXED monthly battery payment, not a per-km meter. Driving less does not reduce what you pay. MG, Citroen and Hyundai use genuine per-km billing above a minimum. This distinction is flagged in the Buying Plan.",
        "Where a manufacturer has not published per-variant mileage (several 2026 facelifts), engine-typical estimates are used and flagged in that model's source notes.",
        "'New Saltos' from your original list is mapped to the Citroen Basalt X.",
    ],
    "featureLabels": FEATURE_LABELS,
    "cars": cars,
}

with open("data/cars.json", "w") as f:
    json.dump(data, f, indent=2)

tv = sum(len(c["variants"]) for c in cars)
nb = sum(1 for c in cars if c.get("baasSummary"))
print(f"Wrote data/cars.json: {len(cars)} models, {tv} variants, {nb} with BaaS.")
