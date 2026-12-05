#!/usr/bin/env python3
"""Dec 2026: Slavia facelift launch price list, Honda Elevate facelift (new), fuel prices. Idempotent."""
import json, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
d=json.load(open("data/cars.json"))
TIERS={"base":["manual_ac","fabric_seats","power_windows_front","central_locking","dual_airbags"],
"mid":["manual_ac","fabric_seats","power_windows_all","central_locking","dual_airbags","touchscreen","rear_camera","steering_mounted_controls"],
"upper":["auto_ac","fabric_seats","power_windows_all","central_locking","six_airbags","touchscreen","rear_camera","steering_mounted_controls","alloy_wheels","cruise_control","connected_car_tech","push_button_start"],
"top":["auto_ac","leatherette_seats","power_windows_all","central_locking","six_airbags","large_touchscreen","rear_camera","steering_mounted_controls","alloy_wheels","cruise_control","connected_car_tech","push_button_start","sunroof","adas","ventilated_seats","wireless_charging","premium_audio","ambient_lighting","tpms","esc","auto_headlamps","rain_sensing_wipers"]}
# --- Slavia: replace with launch list (Auto India Daily / AutoPunditz / TimesDrive) ---
s=next(c for c in d["cars"] if c["id"]=="skoda-slavia")
if not s.get("facelift_dec2026"):
    old={v["name"].split()[0]+(" "+v["name"].split()[1] if v["name"].startswith("Monte") else ""):v["features"] for v in s["variants"]}
    def f(trim,auto): 
        base=old.get(trim) or TIERS["mid"]; base=[x for x in base if x!="automatic_trans"]
        return base+(["automatic_trans"] if auto else [])
    rows=[("Classic","1.0L TSI","6MT",999000,20.8),("Classic+","1.0L TSI","6MT",1099000,19.4),("Signature","1.0L TSI","6MT",1394000,19.4),("Sportline","1.0L TSI","6MT",1434000,19.4),("Prestige","1.0L TSI","6MT",1589000,19.4),
          ("Classic+","1.0L TSI","8AT",1249000,18.1),("Signature","1.0L TSI","8AT",1494000,18.1),("Sportline","1.0L TSI","8AT",1534000,18.1),("Prestige","1.0L TSI","8AT",1689000,18.1),("Monte Carlo","1.0L TSI","8AT",1729000,18.1),
          ("Prestige","1.5L TSI","7-Speed DSG",1859000,19.62),("Monte Carlo","1.5L TSI","7-Speed DSG",1884000,19.62)]
    vs=[]
    for i,(n,e,t,p,m) in enumerate(rows,1):
        feats=f(n if n!="Classic+" else "Classic+",t!="6MT")
        if n=="Classic+" and "Classic+" not in old: feats=[x for x in TIERS["mid"]]+(["automatic_trans"] if t!="6MT" else [])
        vs.append(dict(id=f"skoda-slavia-{i}",name=f"{n} {'MT' if t=='6MT' else ('AT' if 'AT' in t else 'DSG')}",fuelType="Petrol",engine=e+" Petrol",power="115 PS / 178 Nm" if "1.0" in e else "150 PS / 250 Nm",
          transmission=t,exShowroomPrice=p,mileage=dict(value=m,unit="kmpl"),features=feats,priceEstimated=False))
    s["variants"]=vs; s["facelift_dec2026"]=True
    s["sourceNotes"]="Facelift launch price list (Auto India Daily, AutoPunditz, TimesDrive), Dec 2026; CarWale still shows a Rs 10 L Classic. Power/mileage carried from the earlier dataset for the same engine: not re-verified. Trim feature flags are tier estimates."
# --- Honda Elevate facelift ---
if not any(c["id"]=="honda-elevate" for c in d["cars"]):
    rows=[("SV","6MT",1180000,"base"),("V","6MT",1229000,"mid"),("V CVT","CVT",1379000,"mid"),("VX","6MT",1393000,"upper"),("VX CVT","CVT",1539000,"upper"),
          ("ZX","6MT",1539000,"top"),("ZX CVT","CVT",1689000,"top"),("ZX+","6MT",1680000,"top"),("ZX+ CVT","CVT",1830000,"top")]
    d["cars"].append(dict(id="honda-elevate",brand="Honda",model="Elevate (2026 facelift)",segment="Compact SUV",bodyType="SUV",seating=5,
     safety=dict(agency="Bharat NCAP result not published",adultStars=None,childStars=None,testYear=None,notes="No Bharat NCAP rating for the facelift found as of Dec 2026."),
     variants=[dict(id=f"honda-elevate-{i}",name=n,fuelType="Petrol",engine="1.5L NA Petrol",power="121 PS / 145 Nm",transmission=t,exShowroomPrice=p,
        mileage=dict(value=15.31 if t=="6MT" else 16.61,unit="kmpl"),features=list(TIERS[tr])+(["automatic_trans"] if t=="CVT" else []),priceEstimated=False) for i,(n,t,p,tr) in enumerate(rows,1)],
     sourceNotes="Autocar India table (matches TimesBull, Sunday Guardian), launched at Rs 11.80 L. Sources differ on a few trims (VX manual 13.39 vs 13.93 L; ZX+ CVT 18.30 vs 18.40 L; CarWale V at 12.39 L): Autocar's figures used. Power is the 1.5 i-VTEC figure from the Honda City entry, not re-verified. ARAI mileage 15.31 MT / 16.61 CVT."))
d["dataNotes"]=[n for n in d["dataNotes"] if not n.startswith("New models added Dec 2026")]
d["dataNotes"].append("New models added Dec 2026: Hyundai Bayon, Tata Sierra EV, Maruti e Vitara, VinFast VF 6 and VF 7, Honda Elevate facelift. Slavia replaced with its facelift launch price list. Only variants with a sourced ex-showroom price are included; feature flags are trim-tier estimates. Not added: VW Virtus facelift (launch due 11 Dec).")
json.dump(d,open("data/cars.json","w"),indent=1,ensure_ascii=False)
f=json.load(open("data/finance.json"))
r=f["buyingPlanRules"]["runningCostAssumptions"]
r.update(petrolPricePerLitre=103,dieselPricePerLitre=96,cngPricePerKg=90,note="Approximate city averages from early Sep 2026 reports (petrol: Delhi 102.1, Lucknow ~102, Bengaluru 111.7; diesel: Delhi 95.2, Bengaluru 99.6; CNG Delhi 83, Lucknow 95.8, Bengaluru 90-95). Not available for Dec 2026; check your local rate. Edit in data/finance.json.")
json.dump(f,open("data/finance.json","w"),indent=1,ensure_ascii=False)
print(len(d["cars"]),sum(len(c["variants"]) for c in d["cars"]))
