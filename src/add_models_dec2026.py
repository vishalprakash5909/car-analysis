#!/usr/bin/env python3
"""Adds models launched after the Sep 2026 build (variants with a sourced ex-showroom price only). Idempotent."""
import json, os, sys
os.chdir(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0,".")
d=json.load(open("data/cars.json"))
TIERS={"base":["manual_ac","fabric_seats","power_windows_front","central_locking","dual_airbags"],
"mid":["manual_ac","fabric_seats","power_windows_all","central_locking","dual_airbags","touchscreen","rear_camera","steering_mounted_controls"],
"upper":["auto_ac","fabric_seats","power_windows_all","central_locking","six_airbags","touchscreen","rear_camera","steering_mounted_controls","alloy_wheels","cruise_control","connected_car_tech","push_button_start"],
"top":["auto_ac","leatherette_seats","power_windows_all","central_locking","six_airbags","large_touchscreen","rear_camera","steering_mounted_controls","alloy_wheels","cruise_control","connected_car_tech","push_button_start","sunroof","adas","ventilated_seats","wireless_charging","premium_audio","ambient_lighting","tpms","esc","auto_headlamps","rain_sensing_wipers"]}
def feats(t,*extra): return list(TIERS[t])+list(extra)
def add(car):
    if any(c["id"]==car["id"] for c in d["cars"]): return
    for i,v in enumerate(car["variants"],1): v["id"]=f'{car["id"]}-{i}'; v["priceEstimated"]=False
    d["cars"].append(car)
NOT="Not crash-tested by Bharat NCAP (as of Dec 2026; not verified)"
# --- Hyundai Bayon (launched 26 Oct 2026, intro prices) ---
bv=[("HX 2","6MT",999900,"base"),("HX 3","6MT",1089900,"mid"),("HX 3+","6MT",1179900,"mid"),("HX 5","6MT",1244900,"upper"),
    ("HX 6","6MT",1356900,"upper"),("HX 8","6MT",1509900,"top"),("HX 10","6MT",1664900,"top"),
    ("HX 5 iVT","iVT (CVT)",1384800,"upper"),("HX 10 iVT","iVT (CVT)",1799900,"top")]
add(dict(id="hyundai-bayon",brand="Hyundai",model="Bayon",segment="Compact SUV (between Venue and Creta)",bodyType="SUV",seating=5,
 safety=dict(agency="Bharat NCAP result not published",adultStars=None,childStars=None,testYear=None,notes="No rating published as of Dec 2026."),
 variants=[dict(name=n,fuelType="Petrol",engine="1.5L NA Petrol",power="115 PS / 144 Nm",transmission=t,exShowroomPrice=p,
   mileage=dict(value=17.2 if t=="6MT" else 18.6,unit="kmpl"),features=feats(tr,*(["automatic_trans"] if t!="6MT" else []))) for n,t,p,tr in bv],
 sourceNotes="Launched 26 Oct 2026 at intro prices (AutoPunditz/GaadiKey MT list; iVT HX5 and HX10 from AutoPunditz). Only variants with a sourced price are listed (not the iVT HX6/HX8 or dual-tone). Mileage: V3Cars 17.2 MT / 18.6 CVT; other outlets say 18.6-18.7, so treat as approximate. Introductory pricing may change. A CNG version is expected Jan 2027."))
# --- Tata Sierra EV (launched 30 Jun 2026) ---
sv=[("Pure 63","63 kWh",1879000,"mid","535-565 km (MIDC)"),("Pure S 63","63 kWh",1999000,"mid","535-565 km (MIDC)"),
    ("Adventure 75","75 kWh",2219000,"upper","665 km (MIDC)"),("Empowered 75","75 kWh",2379000,"top","665 km (MIDC)"),
    ("Empowered A 75","75 kWh",2479000,"top","665 km (MIDC)"),("Empowered A 75 QWD (AWD)","75 kWh",2599000,"top","624 km (MIDC)")]
add(dict(id="tata-sierra-ev",brand="Tata",model="Sierra EV",segment="Midsize SUV (Electric)",bodyType="SUV",seating=5,isElectric=True,
 safety=dict(agency="Bharat NCAP",adultStars=5,childStars=5,testYear=2026,notes="5-star Bharat NCAP: Adult 30.62/32, Child 45/49."),
 variants=[dict(name=n,fuelType="Electric",engine=f"Electric Motor, {b}",power="~238 PS (175 kW rear motor, converted)" if "QWD" not in n else "Dual motor: 175 kW rear + 103 kW front",
   transmission="Single-Speed Automatic",exShowroomPrice=p,battery=b,mileage=dict(value=r,unit="range"),features=feats(tr,"electric","automatic_trans")) for n,b,p,tr,r in sv],
 sourceNotes="Launched 30 Jun 2026 (Wikipedia, IndiaCarNews, Autocar India, V3Cars). Only the 6 variants with a sourced price are listed; the 63 kWh range up to Rs 22.79 L has more trims not listed. 63 kWh range sources differ (535 vs 565 km). Power in PS is converted from kW by us. Tata's battery-as-a-service (entry Rs 11.99 L) is not modelled: single source."))
# --- Maruti e Vitara (BaaS per Maruti) ---
def bs(rate,exb): return dict(available=True,ratePerKm=rate,minKmPerMonth=1000,minKmPublished=False,tenureYears=5,exShowroomWithoutBattery=exb,financiers="Maruti Suzuki / partner financiers",notes="Rs %.2f/km battery rental billed separately; minimum-km rule not found in sources, 1,000 km/month is an ASSUMPTION. Confirm with the dealer."%rate)
ev=[("Delta","49 kWh",1599000,"mid",3.99,1099000),("Zeta","61 kWh",1749000,"upper",4.39,1199000),("Alpha","61 kWh",1979000,"top",4.39,1429000),("Alpha Dual Tone","61 kWh",2001000,"top",4.39,1451000)]
add(dict(id="maruti-e-vitara",brand="Maruti Suzuki",model="e Vitara",segment="Compact SUV (Electric)",bodyType="SUV",seating=5,isElectric=True,
 baasSummary=bs(4.39,1199000),
 safety=dict(agency=NOT,adultStars=None,childStars=None,testYear=None,notes="No Bharat NCAP rating found in sources."),
 variants=[dict(name=n,fuelType="Electric",engine=f"Electric Motor, {b}",power="Not confirmed in sources",transmission="Single-Speed Automatic",exShowroomPrice=p,battery=b,
   mileage=dict(value="Range not confirmed in sources",unit="range"),features=feats(tr,"electric","automatic_trans","baas"),baas=bs(r,x)) for n,b,p,tr,r,x in ev],
 sourceNotes="Prices from CarToQ / Autocar India (full ownership) and Maruti's BaaS list (price without battery + Rs/km). 91Wheels lists lower figures (Delta from Rs 11.19 L) which likely mean something else. Battery sizes: Delta 49 kWh, Zeta/Alpha 61 kWh. Range and power were not found."))
# --- VinFast VF6 / VF7 (post-hike Jan 2026 prices) ---
add(dict(id="vinfast-vf6",brand="VinFast",model="VF 6",segment="Compact SUV (Electric)",bodyType="SUV",seating=5,isElectric=True,
 safety=dict(agency="Bharat NCAP",adultStars=5,childStars=None,testYear=2026,notes="5-star reported by Bharat NCAP in Jan 2026; scores not captured here."),
 variants=[dict(name=n,fuelType="Electric",engine="Electric Motor, 59.6 kWh",power="177-204 PS (by variant, sources differ)",transmission="Single-Speed Automatic",exShowroomPrice=p,battery="59.6 kWh",
   mileage=dict(value="438-468 km (ARAI, sources differ)",unit="range"),features=feats(tr,"electric","automatic_trans")) for n,p,tr in [("Earth",1729000,"mid"),("Wind",1869000,"upper"),("Wind Infinity",1919000,"top")]],
 sourceNotes="Prices as revised in Jan 2026 (Autocar India); launch prices were up to Rs 1 L lower. Team-BHP still shows launch prices. Range figures conflict between sources."))
add(dict(id="vinfast-vf7",brand="VinFast",model="VF 7",segment="Midsize SUV (Electric)",bodyType="SUV",seating=5,isElectric=True,
 safety=dict(agency="Bharat NCAP",adultStars=5,childStars=None,testYear=2026,notes="5-star reported by Bharat NCAP in Jan 2026; scores not captured here."),
 variants=[dict(name=n,fuelType="Electric",engine=f"Electric Motor, {b}",power=pw,transmission="Single-Speed Automatic",exShowroomPrice=p,battery=b,
   mileage=dict(value=r,unit="range"),features=feats(tr,"electric","automatic_trans")) for n,p,tr,b,pw,r in
   [("Earth",2189000,"upper","59.6/70.8 kWh (mapping unconfirmed)","Not confirmed","438-532 km (ARAI)"),("Wind",2469000,"top","59.6/70.8 kWh (mapping unconfirmed)","Not confirmed","438-532 km (ARAI)"),
    ("Wind Infinity",2519000,"top","59.6/70.8 kWh (mapping unconfirmed)","Not confirmed","438-532 km (ARAI)"),("Sky AWD",2619000,"top","70.8 kWh","353.5 PS / 500 Nm","510 km (ARAI)"),("Sky Infinity AWD",2679000,"top","70.8 kWh","353.5 PS / 500 Nm","510 km (ARAI)")]],
 sourceNotes="Prices as revised in Jan 2026 (Autocar India). Which battery goes in Earth/Wind/Wind Infinity was not clear in the sources, so battery and range are shown as ranges."))
d["dataNotes"].append("New models added Dec 2026: Hyundai Bayon, Tata Sierra EV, Maruti e Vitara, VinFast VF 6, VinFast VF 7. Only variants with a sourced ex-showroom price are included; feature flags are trim-tier estimates. Not added (prices or trims too inconsistent across sources): Honda Elevate facelift (reported Rs 11.80 L start; top trim Rs 16.8-18.4 L), Skoda Slavia facelift (reported Rs 9.99-18.84 L), VW Virtus facelift (due 11 Dec).")
json.dump(d,open("data/cars.json","w"),indent=1,ensure_ascii=False)
u=json.load(open("data/upcoming.json"))
def U(b,m,dt,lo,hi,seg,fuel,rel,notes): return dict(brand=b,model=m,expectedLaunch=dt,expectedPriceMin=lo,expectedPriceMax=hi,segment=seg,fuel=fuel,relevance=rel,notes=notes)
if not any(c["model"]=="Bayon CNG" for c in u["cars"]):
    u["cars"].append(U("Hyundai","Bayon CNG","2027-01-15",0,0,"Compact SUV","CNG","direct-alternative","Autocar India says a CNG Bayon is due January 2027 (date approximate). Price not announced."))
    u["cars"].sort(key=lambda c:c["expectedLaunch"])
json.dump(u,open("data/upcoming.json","w"),indent=1,ensure_ascii=False)
print(len(d["cars"]),sum(len(c["variants"]) for c in d["cars"]))
