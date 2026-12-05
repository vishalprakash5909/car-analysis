#!/usr/bin/env python3
"""Dec 2026 refresh: applies the announced December price revisions as ESTIMATES, updates finance/upcoming/notes.
Model-level price sheets were not published for the December hikes, so each affected variant is scaled and flagged."""
import json, os, re
os.chdir(os.path.dirname(os.path.abspath(__file__)))
TODAY="2026-12-04"
d=json.load(open("data/cars.json"))
def rnd(x): return int(round(x/1000.0))*1000
# brand -> rule (announced: Maruti ~0.31% from 22 Nov; Tata ~0.5% avg from 1 Dec; Hyundai up to Rs 8,000 from 1 Dec)
rules={"Maruti":("pct",0.0031,"Maruti Suzuki +0.31% avg (22 Nov 2026)"),
       "Tata":("pct",0.005,"Tata +0.5% avg (1 Dec 2026)"),
       "Hyundai":("cap",0.005,"Hyundai up to Rs 8,000 (1 Dec 2026); modelled as +0.5% capped at Rs 8,000")}
chg=0;tot=0
for c in d["cars"]:
    r=next((v for k,v in rules.items() if c["brand"].startswith(k)),None)
    for v in c["variants"]:
        tot+=1
        if not r: continue
        p=v["exShowroomPrice"]; inc=p*r[1]
        if r[0]=="cap": inc=min(inc,8000)
        n=rnd(p+inc) if rnd(p+inc)!=rnd(p) else p+ (1000 if inc>=500 else 0)
        if n!=p: v["exShowroomPrice"]=n; v["priceEstimated"]=True; chg+=1
    c["sourceNotes"]=(c.get("sourceNotes","")+" ")+( f"Dec 2026: {r[2]} applied as an ESTIMATE (company has not published a model-wise sheet); verify with a dealer quote." if r else "Dec 2026: no December revision announced; price is the Sep 2026 figure, not re-verified model-by-model.")
d["generatedDate"]=TODAY
d["dataNotes"][0]=("Ex-showroom prices are Sep 2026 research, adjusted in Dec 2026 for the announced price revisions only: Maruti +0.31% (22 Nov), Tata +0.5% and Hyundai up to Rs 8,000 (1 Dec). "
 "Those adjustments are ESTIMATES (no model-wise sheet was published) and are flagged per variant. Other brands (Kia, Mahindra, MG, Skoda, VW, Honda, Toyota, Renault, Citroen, BYD) were NOT re-verified model by model: treat their prices as Sep 2026 and confirm with a dealer quote.")
d["dataNotes"].append("Spot check against Autocar India's Nov 2026 price table: Venue Rs 8.00-15.65 L (matches), Verna Rs 10.99-18.31 L (dataset 18.26 L before this refresh), Exter Rs 5.81-9.65 L, Creta Rs 10.91-19.92 L (dataset top 20.06 L, may include a trim the table omits). Differences of a few thousand rupees to ~1% are normal between sources.")
d["dataNotes"].append("Bharat NCAP: 2026 results already in the dataset were cross-checked (Brezza 5-star, Punch facelift 5-star, Punch EV 5-star, Seltos 5-star, Duster 5-star, Venue 5-star). Newer results for the Tata Sierra EV (5-star) and VinFast VF6/VF7 (5-star) are for models not in this dataset.")
d["dataNotes"].append("Discontinuations (2026): Maruti Ignis, Hyundai Tucson, Mercedes EQA/EQB/EQE. None are in this dataset, so no variants were removed. New 2026 launches such as the Hyundai Bayon (~Rs 10 L reported) and Innova Hycross update are not yet added as full variant sheets.")
d["sources"]=[
 ["Tata +0.5% from 1 Dec 2026","https://www.businesstoday.in/auto/story/tata-motors-to-hike-car-and-suv-prices-by-0-5-from-december-569230-2026-11-24"],
 ["Hyundai up to Rs 8,000 from 1 Dec 2026","https://www.autocarindia.com/car-news/hyundai-to-hike-prices-by-up-to-rs-8000-in-december-441404"],
 ["December 2026 price hikes roundup (Maruti, Tata, Hyundai, Audi)","https://www.carlelo.com/news/cars-and-suvs-to-get-expensive-from-december-1-2026"],
 ["Upcoming launches December 2026 (Autocar India)","https://www.autocarindia.com/car-news/upcoming-car-launches-and-debuts-in-december-2026-441438"],
 ["Bharat NCAP: every car tested (Autocar India)","https://www.autocarindia.com/auto-features-amp/every-car-tested-by-bharat-ncap-so-far-431936/"],
 ["2026 Maruti Brezza Bharat NCAP 5-star","https://www.autocarindia.com/car-news-amp/2026-maruti-brezza-scores-5-star-bharat-ncap-rating-440276"],
 ["SBI auto loan rates (official)","https://sbi.bank.in/web/interest-rates/interest-rates/loan-schemes-interest-rates/auto-loans"],
 ["BankBazaar car loan rates 2026","https://bankbazaar.com/car-loan-interest-rate.html"],
 ["IRDAI four-layer motor insurance from 15 Dec 2026","https://www.moneylife.in/article/4layer-motor-insurance-structure-from-15th-december-irdai-makes-customer-option-form-mandatory/82117.html"],
 ["Third-party premium list 2026 (Zurich Kotak)","https://www.zurichkotak.com/knowledge-center/car-insurance/safeguarding-your-ride-understanding-third-party-car-insurance-price-list"],
 ["Karnataka ends EV road tax exemption","https://www.angelone.in/news/economy/karnataka-govt-ends-ev-tax-exemptions-two-wheelers-remain-unaffected"],
 ["UP EV exemption (Made-in-UP condition disputed)","https://ackodrive.com/news/uttar-pradesh-s-ev-subsidy-revamp-only-made-in-up-vehicles-eligible-from-october-14/"],
 ["RBI repo 5.25% (Feb 2026 hold)","https://www.deccanherald.com/business/rbi-keeps-repo-rate-unchanged-at-525-3961248"]]
json.dump(d,open("data/cars.json","w"),indent=1,ensure_ascii=False)
print("variants",tot,"price-adjusted",chg)

f=json.load(open("data/finance.json"))
f["generatedDate"]=TODAY
f["note"]="Rates refreshed Dec 2026 where a source was found (marked); others are Sep 2026 and not re-verified. Bank rates are 'starting from' for a CIBIL 750+ borrower. Repo rate 5.25% (last confirmed Feb 2026). Always get 2-3 written quotes."
L={x["name"]:x for x in f["lenders"]}
def setl(n,rate,note): 
    if n in L: L[n]["rateFrom"]=rate; L[n]["notes"]=L[n]["notes"]+" ["+note+"]"
setl("HDFC Bank",8.15,"Dec 2026: BankBazaar lists 8.15% onward")
setl("ICICI Bank",8.4,"Dec 2026: BankBazaar lists 8.40% onward")
setl("State Bank of India",8.55,"Dec 2026: SBI site (updated 15 Oct 2026) lists 8.55%-9.50% fixed; green EV loan from 8.45%")
for n in ("Bank of Baroda","Punjab National Bank","Axis Bank","Kotak Mahindra Bank"): L[n]["notes"]+=" [Rate is a Sep 2026 figure, not re-verified in Dec]"
f["lenders"].insert(0,{"name":"Canara Bank","rateFrom":7.45,"maxTenureYears":7,"maxLTV":90,"notes":"Lowest advertised new-car rate in India per BankBazaar (7.45%, as of Jun 2026, not re-verified in Dec). Fee waivers seen in 2025 have likely expired."})
f["insurance"]["thirdPartyNote"]+=" TP rates (Rs 2,094 / 3,416 / 7,897) were re-confirmed on 2026 insurer pages but not against the IRDAI notification. From 15 Dec 2026 IRDAI requires a four-layer policy (third-party, occupant legal liability, personal accident, own damage); the premium impact has not been published, so quotes after that date may differ."
f["rtoRules"]["UP"]["evNote"]="UP grants 100% exemption on road tax and registration for pure EVs bought 14 Oct 2025 - 13 Oct 2027 per most sources, BUT some reports say it applies only to EVs made in UP. The condition is unconfirmed: get the RTO estimate before relying on Rs 0 road tax."
f["buyingPlanRules"]["runningCostAssumptions"]["note"]="Approximate metro-average fuel prices (Sep 2026, not re-verified in Dec). Edit these in data/finance.json."
json.dump(f,open("data/finance.json","w"),indent=1,ensure_ascii=False)

u=json.load(open("data/upcoming.json"))
keep=[c for c in u["cars"] if c["expectedLaunch"]>="2026-12-05" and (c["brand"],c["model"])!=("Renault","Bigster") and not c["model"].startswith("Zero Alpha")]
def U(b,m,dt,lo,hi,seg,fuel,rel,notes): return dict(brand=b,model=m,expectedLaunch=dt,expectedPriceMin=lo,expectedPriceMax=hi,segment=seg,fuel=fuel,relevance=rel,notes=notes)
new=[U("Honda","Alpha (0 Alpha EV SUV)","2026-12-02",2000000,2000000,"Electric SUV","Electric","direct-alternative","Honda's first EV for India, shown 2 Dec. Price not announced; ~Rs 20 L is a listing estimate."),
 U("JSW Motors","Combat SUV (Jetour T2 based)","2026-12-03",4000000,4000000,"SUV","Petrol","premium","5-seater assembled in Maharashtra. Price estimates conflict (about Rs 40 L in one source)."),
 U("Mahindra","XEV 9e Sporteq","2026-12-08",None,None,"Electric SUV","Electric","premium","Reported by a single source only (AutoPunditz); less certain. Price not announced."),
 U("Volkswagen","Virtus Facelift","2026-12-11",1199000,1199000,"Sedan","Petrol","direct-alternative","First major update since 2022. ~Rs 11.99 L is the expected starting price."),
 U("Honda","Prelude","2026-12-15",None,None,"Coupe","Hybrid","luxury","Date not officially confirmed."),
 U("Renault","Bigster","2026-12-31",None,None,"SUV","Petrol/Hybrid","direct-alternative","No reliable official confirmation of the date; may slip into 2027.")]
for n in new:
    if n["expectedPriceMin"] is None: n["expectedPriceMin"]=n["expectedPriceMax"]=0
u["cars"]=sorted(keep+new,key=lambda c:c["expectedLaunch"])
u["generatedDate"]=TODAY
u["note"]="Upcoming launches refreshed 4 Dec 2026 from Autocar India, ZigWheels, Auto India Daily and others. Dates and prices slip often; entries with price 0 have no announced price. Launches already past (Sep-Nov 2026) were removed."
json.dump(u,open("data/upcoming.json","w"),indent=1,ensure_ascii=False)
print("upcoming",len(u["cars"]))
