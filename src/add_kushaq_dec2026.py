#!/usr/bin/env python3
"""Dec 2026: add Skoda Kushaq (10 itemised trims). Run once (guarded)."""
import json, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
d=json.load(open("data/cars.json"))
if any(c["id"]=="skoda-kushaq" for c in d["cars"]): raise SystemExit("already applied")
sl=[c for c in d["cars"] if c["id"]=="skoda-slavia"][0]["variants"]
def feats(name):  # reuse Slavia tier feature lists (same trim ladder)
    return list(next(v for v in sl if v["name"]==name)["features"])
T={"Classic+":"Classic+ MT","Signature":"Signature MT","Sportline":"Sportline MT","Prestige":"Prestige MT","Monte Carlo":"Monte Carlo DSG"}
rows=[("Classic+ MT","Classic+","1.0",None,"6MT",1069000),("Signature MT","Signature","1.0",None,"6MT",1379000),
("Sportline MT","Sportline","1.0",None,"6MT",1489000),("Sportline AT","Sportline","1.0",None,"6AT (TC)",1589000),
("Sportline DSG","Sportline","1.5",None,"7-Speed DSG",1699000),("Prestige MT","Prestige","1.0",None,"6MT",1694000),
("Prestige AT","Prestige","1.0",None,"6AT (TC)",1779000),("Prestige DSG","Prestige","1.5",None,"7-Speed DSG",1899000),
("Monte Carlo AT","Monte Carlo","1.0",None,"6AT (TC)",1809000),("Monte Carlo DSG","Monte Carlo","1.5",None,"7-Speed DSG",1919000)]
vs=[]
for i,(n,t,e,_,tr,p) in enumerate(rows,1):
    big=e=="1.5"; auto=tr!="6MT"
    f=feats(T[t]); 
    if auto and "automatic_trans" not in f: f.append("automatic_trans")
    vs.append(dict(id=f"skoda-kushaq-{i}",name=n,fuelType="Petrol",engine=f"{e}L TSI Petrol",
      power="150 PS / 250 Nm" if big else "115 PS / 178 Nm",transmission=tr,exShowroomPrice=p,
      mileage=dict(value=18.72 if big else (19.09 if auto else 19.66),unit="kmpl"),features=f,priceEstimated=False))
d["cars"].append(dict(id="skoda-kushaq",brand="Skoda",model="Kushaq",segment="Compact SUV",bodyType="SUV",seating=5,
 safety=dict(agency="Not crash-tested by Bharat NCAP",adultStars=None,childStars=None,testYear=None,
  notes="Not Bharat NCAP tested. Global NCAP: 5 stars (reported for the facelift by CarWale/Autocar India)."),
 variants=vs,
 sourceNotes="Post-Oct-2026 hike prices from Newskarnataka (11 Oct 2026), cross-checked with CarWale family ranges and Autocar India (Classic+ MT 10.69, Prestige MT 16.94, Monte Carlo DCT 19.19 L). NOT Skoda-confirmed. Conflict: CarWale's Signature range starts at 14.69 L vs 13.79 L here. Missing (no price found): Classic+ AT and Signature AT. Mileage ARAI per engine (CarWale). Trim feature flags are tier estimates (Slavia ladder)."))
d["dataNotes"].append("Skoda Kushaq added Dec 2026 (10 of 12 trims; Classic+ AT and Signature AT lack published prices). Prices third-party, not Skoda-confirmed.")
json.dump(d,open("data/cars.json","w"),indent=1,ensure_ascii=False)
