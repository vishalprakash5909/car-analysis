#!/usr/bin/env python3
"""Dec 2026 pass 2: full Bayon list (19), Tata Punch from V3Cars, Maruti anchor prices from Autocar, small MG/Citroen eC3X corrections. Run once (guarded)."""
import json, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
d=json.load(open("data/cars.json"))
if any("pass 2" in n for n in d["dataNotes"]): raise SystemExit("already applied")
cars={c["id"]:c for c in d["cars"]}
TIERS={"base":["manual_ac","fabric_seats","power_windows_front","central_locking","dual_airbags"],
"mid":["manual_ac","fabric_seats","power_windows_all","central_locking","dual_airbags","touchscreen","rear_camera","steering_mounted_controls"],
"upper":["auto_ac","fabric_seats","power_windows_all","central_locking","six_airbags","touchscreen","rear_camera","steering_mounted_controls","alloy_wheels","cruise_control","connected_car_tech","push_button_start"],
"top":["auto_ac","leatherette_seats","power_windows_all","central_locking","six_airbags","large_touchscreen","rear_camera","steering_mounted_controls","alloy_wheels","cruise_control","connected_car_tech","push_button_start","sunroof","adas","ventilated_seats","wireless_charging","premium_audio","ambient_lighting","tpms","esc","auto_headlamps","rain_sensing_wipers"]}
tier={"HX2":"base","HX3":"mid","HX3+":"mid","HX5":"upper","HX6":"upper","HX8":"top","HX10":"top"}
rows=[("HX2","MT",0,999900),("HX3","MT",0,1089900),("HX3+","MT",0,1179900),("HX5","MT",0,1244900),("HX5","MT",1,1259900),("HX6","MT",0,1356900),("HX6","MT",1,1371900),
("HX5","iVT",0,1384800),("HX5","iVT",1,1399800),("HX6","iVT",0,1496800),("HX8","MT",0,1509900),("HX6","iVT",1,1511800),("HX8","MT",1,1524900),("HX8","iVT",0,1653900),
("HX10","MT",0,1664900),("HX8","iVT",1,1668900),("HX10","MT",1,1679900),("HX10","iVT",0,1799900),("HX10","iVT",1,1814900)]
b=cars["hyundai-bayon"]; vs=[]
for i,(t,tr,dt,p) in enumerate(rows,1):
    auto=tr=="iVT"
    vs.append(dict(id=f"hyundai-bayon-{i}",name=f"{t}{' iVT' if auto else ''}{' Dual-tone' if dt else ''}",fuelType="Petrol",engine="1.5L NA Petrol",power="115 PS / 144 Nm",
      transmission="iVT (CVT)" if auto else "6MT",exShowroomPrice=p,mileage=dict(value=18.6 if auto else 17.2,unit="kmpl"),
      features=list(TIERS[tier[t]])+(["automatic_trans"] if auto else []),priceEstimated=False))
b["variants"]=vs
b["sourceNotes"]="Launched 26 Oct 2026 at introductory prices. All 19 variants (11 single-tone, 8 dual-tone) from Times Drive (updated 27 Oct 2026); the 11 single-tone prices match GaadiKey exactly. Mileage: V3Cars 17.2 MT / 18.6 CVT (other outlets 18.6-18.7). Introductory pricing may change. CNG due Jan 2027."
# --- Tata Punch (V3Cars, Sep 2026 stamp) + Dec +0.5% estimate ---
punch={"Smart":574,"Pure":664,"Pure+":716,"Pure+ AMT":774,"Adventure":776,"Pure+ CNG":819,"Adventure Turbo":846,"Accomplished":846,"Accomplished+S":916,"Adventure CNG AMT":936,"Accomplished+S Turbo":996,"Accomplished+S AMT CNG":1076}
for v in cars["tata-punch"]["variants"]:
    base=punch[v["name"]]*1000; v["exShowroomPrice"]=int(round(base*1.005/1000.0))*1000; v["priceEstimated"]=True
cars["tata-punch"]["sourceNotes"]="V3Cars variant table (stamped 1 Sep 2026, after Tata's Sep rise) with the Dec 2026 +0.5% applied as an ESTIMATE. Earlier dataset prices were lower by up to ~Rs 20,000."
# --- Maruti anchors from Autocar (4 Dec 2026), exact page values ---
anch={("maruti-swift","LXi"):584000,("maruti-dzire","LXI"):634000,("maruti-baleno","Sigma"):599000,("maruti-fronx","Sigma MT"):695000,
      ("maruti-fronx","Alpha Turbo AT"):1194000,("maruti-brezza","LXI Turbo"):755000,("maruti-brezza","ZXI+ AT"):1360000,("maruti-grand-vitara","Sigma"):1077000}
for (cid,name),p in anch.items():
    v=next(x for x in cars[cid]["variants"] if x["name"]==name); v["exShowroomPrice"]=p; v["priceEstimated"]=False
for cid in {k[0] for k in anch}: cars[cid]["sourceNotes"]+=" Anchor variants set to Autocar India's 4 Dec 2026 prices; the rest still carry the +0.31% estimate."
# --- small MG / Citroen drifts (+~1%): scale to Autocar 2026-11/12 base-top ---
for cid,f in (("mg-windsor-ev",1.009),("mg-comet-ev",1.012),("citroen-ec3x",1.008)):
    for v in cars[cid]["variants"]:
        v["exShowroomPrice"]=int(round(v["exShowroomPrice"]*f/1000.0))*1000; v["priceEstimated"]=True
    cars[cid]["sourceNotes"]+=" Dec 2026: scaled ~1% to match Autocar India's current min-max (estimate)."
d["dataNotes"].append("Dec 2026 refresh pass 2: checked every other model's current min-max against Autocar India (4-5 Dec 2026). Hyundai, Kia, Mahindra, Toyota, Honda, VW, Renault, MG, Citroen, BYD and Tata EVs agree with the dataset within about 0-3% on base and top prices (Kia and most Mahindra match exactly), so they were left as they were. Known gaps, not fixed: Hyundai i20 N-Line (page top Rs 11.64 L), Kia Seltos X-Line (Rs 21.82 L), Mahindra XUV700 now sold as XUV 7XO (+2-3%), Renault Duster strong-hybrid trims (Rs 19.49 L), Toyota Hyryder entry petrol (page Rs 12.82 L vs data 11.31 L), Tata Nexon EV top trims, MG ZS EV (no ex-showroom price on the page). Tata Nexon/Harrier/Safari tables found were stamped July 2026 and predate Tata's Sep rise, so their prices were not changed.")
json.dump(d,open("data/cars.json","w"),indent=1,ensure_ascii=False)
print(len(d["cars"]),sum(len(c["variants"]) for c in d["cars"]))
