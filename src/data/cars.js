/* AUTO-GENERATED from data/cars.json by refresh_data.py — edit the .json, not this file. */
window.CARS_DATA = {
  "generatedDate": "2026-12-04",
  "dataNotes": [
    "Ex-showroom prices are Sep 2026 research, adjusted in Dec 2026 for the announced price revisions only: Maruti +0.31% (22 Nov), Tata +0.5% and Hyundai up to Rs 8,000 (1 Dec). Those adjustments are ESTIMATES (no model-wise sheet was published) and are flagged per variant. Other brands (Kia, Mahindra, MG, Skoda, VW, Honda, Toyota, Renault, Citroen, BYD) were NOT re-verified model by model: treat their prices as Sep 2026 and confirm with a dealer quote.",
    "Price confidence (5 Dec 2026, after you asked for official confirmation only): the manufacturer sites were checked. Hyundai.com confirms the Bayon starts at Rs 9,99,900 and hondacarindia.com confirms the Elevate starts at Rs 11,80,000; those two variants are marked \u2713. Every other variant price comes from third-party sites (Autocar India, V3Cars, Times Drive, CarDekho and similar) and is NOT manufacturer-confirmed: VinFast, Skoda and Tata sites blocked or errored, Maruti's e Vitara page shows no price, and Hyundai's variant table returned no rows. Variants marked \u2248 carry our December price-hike estimate.",
    "Feature checkboxes are trim-tier estimates (base/mid/upper/top), not brochure-verified per-SKU feature sheets. Use them to shortlist; verify against the official brochure before buying.",
    "Safety ratings are Bharat NCAP where available. Where a car is NOT Bharat NCAP tested, that is stated explicitly and any Global/Euro/ANCAP rating is labelled as such \u2014 those use different protocols and are NOT directly comparable. No star rating in this dataset is guessed.",
    "BaaS (Battery-as-a-Service) terms are per-car and differ a lot: rates run from Rs 2.26/km (Citroen eC3X) to Rs 4.5/km (MG ZS EV), and minimum-km commitments from none (MG via VidyutTech) to 2,000 km/month (Citroen). Where a manufacturer has not published its minimum-km rule, the app marks the figure as an assumption \u2014 confirm with the dealer.",
    "Mahindra's and Tata's 'BaaS' are twin-EMI structures with a FIXED monthly battery payment, not a per-km meter. Driving less does not reduce what you pay. MG, Citroen and Hyundai use genuine per-km billing above a minimum. This distinction is flagged in the Buying Plan.",
    "Where a manufacturer has not published per-variant mileage (several 2026 facelifts), engine-typical estimates are used and flagged in that model's source notes.",
    "'New Saltos' from your original list is mapped to the Citroen Basalt X.",
    "Spot check against Autocar India's Nov 2026 price table: Venue Rs 8.00-15.65 L (matches), Verna Rs 10.99-18.31 L (dataset 18.26 L before this refresh), Exter Rs 5.81-9.65 L, Creta Rs 10.91-19.92 L (dataset top 20.06 L, may include a trim the table omits). Differences of a few thousand rupees to ~1% are normal between sources.",
    "Bharat NCAP: 2026 results already in the dataset were cross-checked (Brezza 5-star, Punch facelift 5-star, Punch EV 5-star, Seltos 5-star, Duster 5-star, Venue 5-star). Newer results for the Tata Sierra EV (5-star) and VinFast VF6/VF7 (5-star) are for models not in this dataset.",
    "Discontinuations (2026): Maruti Ignis, Hyundai Tucson, Mercedes EQA/EQB/EQE. None are in this dataset, so no variants were removed. New 2026 launches such as the Hyundai Bayon (~Rs 10 L reported) and Innova Hycross update are not yet added as full variant sheets.",
    "New models added Dec 2026: Hyundai Bayon, Tata Sierra EV, Maruti e Vitara, VinFast VF 6 and VF 7, Honda Elevate facelift. Slavia replaced with its facelift launch price list. Only variants with a sourced ex-showroom price are included; feature flags are trim-tier estimates. Not added: VW Virtus facelift (launch due 11 Dec).",
    "Dec 2026 refresh pass 2: checked every other model's current min-max against Autocar India (4-5 Dec 2026). Hyundai, Kia, Mahindra, Toyota, Honda, VW, Renault, MG, Citroen, BYD and Tata EVs agree with the dataset within about 0-3% on base and top prices (Kia and most Mahindra match exactly), so they were left as they were. Known gaps, not fixed: Hyundai i20 N-Line (page top Rs 11.64 L), Kia Seltos X-Line (Rs 21.82 L), Mahindra XUV700 now sold as XUV 7XO (+2-3%), Renault Duster strong-hybrid trims (Rs 19.49 L), Toyota Hyryder entry petrol (page Rs 12.82 L vs data 11.31 L), Tata Nexon EV top trims, MG ZS EV (no ex-showroom price on the page). Tata Nexon/Harrier/Safari tables found were stamped July 2026 and predate Tata's Sep rise, so their prices were not changed.",
    "Official brochures received from Vi (5 Dec 2026) were read: Hyundai i20 N Line, Kia Seltos (desktop and mobile), Kia Syros EV, Mahindra XUV 7XO. None of them contains ex-showroom variant prices, so no price was changed or added from them. They do confirm specs that are not yet in this app: i20 N Line = 1.0L turbo GDi 120 PS with trims N6 (6MT) and N8 (6MT or 7-speed DCT); Kia Syros EV = 42 kWh (443 km MIDC) and 51.4 kWh extended range (526 km MIDC), 126 kW / 171 PS on the extended range, ADAS level 2 only on X-Line; Kia Seltos trims HTE, HTK, HTX, GTX, X-Line, GT-Line, Tech-Line. The XUV 7XO PDF is image-only (no readable text). These models stay out of the app until an official price is available.",
    "Skoda Kushaq added Dec 2026 (10 of 12 trims; Classic+ AT and Signature AT lack published prices). Prices third-party, not Skoda-confirmed."
  ],
  "featureLabels": {
    "manual_ac": "Manual AC",
    "auto_ac": "Automatic Climate Control",
    "fabric_seats": "Fabric Seats",
    "leatherette_seats": "Leatherette/Premium Seats",
    "power_windows_front": "Power Windows (Front)",
    "power_windows_all": "Power Windows (All)",
    "central_locking": "Central Locking",
    "dual_airbags": "2 Airbags",
    "six_airbags": "6 Airbags",
    "touchscreen": "Touchscreen Infotainment",
    "large_touchscreen": "Large (10\"+) Touchscreen",
    "rear_camera": "Rear Parking Camera",
    "steering_mounted_controls": "Steering Mounted Controls",
    "alloy_wheels": "Alloy Wheels",
    "cruise_control": "Cruise Control",
    "connected_car_tech": "Connected Car Tech (App)",
    "push_button_start": "Push Button Start/Keyless Entry",
    "sunroof": "Sunroof",
    "adas": "ADAS (Driver Assist)",
    "ventilated_seats": "Ventilated Seats",
    "wireless_charging": "Wireless Phone Charging",
    "premium_audio": "Premium Branded Audio",
    "ambient_lighting": "Ambient Lighting",
    "tpms": "Tyre Pressure Monitor (TPMS)",
    "esc": "Electronic Stability Control",
    "auto_headlamps": "Automatic Headlamps",
    "rain_sensing_wipers": "Rain Sensing Wipers",
    "cng": "CNG Factory-Fitted",
    "electric": "Fully Electric",
    "diesel": "Diesel Engine",
    "automatic_trans": "Automatic/AMT/DCT Transmission",
    "panoramic_sunroof": "Panoramic Sunroof",
    "dashcam": "Integrated Dashcam",
    "hybrid": "Strong Hybrid",
    "awd": "AWD / 4WD",
    "baas": "Battery-as-a-Service available",
    "seven_seater": "6/7 Seater"
  },
  "cars": [
    {
      "id": "tata-sierra",
      "brand": "Tata",
      "model": "Sierra",
      "segment": "Midsize SUV",
      "bodyType": "SUV",
      "seating": 5,
      "safety": {
        "agency": "Bharat NCAP",
        "adultStars": 5,
        "childStars": 5,
        "testYear": 2025,
        "notes": "5-star Bharat NCAP for both adult and child occupant protection."
      },
      "variants": [
        {
          "id": "tata-sierra-1",
          "name": "Smart+ MT",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "103 PS / 145 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1155000,
          "mileage": {
            "value": 16.0,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-sierra-2",
          "name": "Pure MT",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "103 PS / 145 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1305000,
          "mileage": {
            "value": 16.0,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-sierra-3",
          "name": "Pure DCT",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "103 PS / 145 Nm",
          "transmission": "7-Speed DCT",
          "exShowroomPrice": 1456000,
          "mileage": {
            "value": 15.5,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "automatic_trans"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-sierra-4",
          "name": "Pure+ MT",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "103 PS / 145 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1456000,
          "mileage": {
            "value": 16.0,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-sierra-5",
          "name": "Pure+ DCT",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "103 PS / 145 Nm",
          "transmission": "7-Speed DCT",
          "exShowroomPrice": 1607000,
          "mileage": {
            "value": 15.5,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "automatic_trans"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-sierra-6",
          "name": "Adventure MT",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "103 PS / 145 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1537000,
          "mileage": {
            "value": 16.0,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-sierra-7",
          "name": "Adventure DCT",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "103 PS / 145 Nm",
          "transmission": "7-Speed DCT",
          "exShowroomPrice": 1687000,
          "mileage": {
            "value": 15.5,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "automatic_trans"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-sierra-8",
          "name": "Adventure+ AT",
          "fuelType": "Turbo-Petrol",
          "engine": "1.5L Turbo Petrol",
          "power": "125 PS / 225 Nm",
          "transmission": "6-Speed AT",
          "exShowroomPrice": 1808000,
          "mileage": {
            "value": 14.5,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-sierra-9",
          "name": "Accomplished AT",
          "fuelType": "Turbo-Petrol",
          "engine": "1.5L Turbo Petrol",
          "power": "125 PS / 225 Nm",
          "transmission": "6-Speed AT",
          "exShowroomPrice": 2009000,
          "mileage": {
            "value": 14.5,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-sierra-10",
          "name": "Accomplished+ AT",
          "fuelType": "Turbo-Petrol",
          "engine": "1.5L Turbo Petrol",
          "power": "125 PS / 225 Nm",
          "transmission": "6-Speed AT",
          "exShowroomPrice": 2109000,
          "mileage": {
            "value": 14.5,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-sierra-11",
          "name": "Smart+ MT Diesel",
          "fuelType": "Diesel",
          "engine": "1.5L Turbo Diesel",
          "power": "116 PS / 260 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1305000,
          "mileage": {
            "value": 20.5,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags",
            "diesel"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-sierra-12",
          "name": "Pure MT Diesel",
          "fuelType": "Diesel",
          "engine": "1.5L Turbo Diesel",
          "power": "116 PS / 260 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1456000,
          "mileage": {
            "value": 20.5,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "diesel"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-sierra-13",
          "name": "Pure AT Diesel",
          "fuelType": "Diesel",
          "engine": "1.5L Turbo Diesel",
          "power": "116 PS / 260 Nm",
          "transmission": "6-Speed AT",
          "exShowroomPrice": 1607000,
          "mileage": {
            "value": 19.5,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "automatic_trans",
            "diesel"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-sierra-14",
          "name": "Pure+ MT Diesel",
          "fuelType": "Diesel",
          "engine": "1.5L Turbo Diesel",
          "power": "116 PS / 260 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1607000,
          "mileage": {
            "value": 20.5,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "diesel"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-sierra-15",
          "name": "Pure+ AT Diesel",
          "fuelType": "Diesel",
          "engine": "1.5L Turbo Diesel",
          "power": "116 PS / 260 Nm",
          "transmission": "6-Speed AT",
          "exShowroomPrice": 1758000,
          "mileage": {
            "value": 19.5,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "automatic_trans",
            "diesel"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-sierra-16",
          "name": "Adventure MT Diesel",
          "fuelType": "Diesel",
          "engine": "1.5L Turbo Diesel",
          "power": "116 PS / 260 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1657000,
          "mileage": {
            "value": 20.5,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "diesel"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-sierra-17",
          "name": "Adventure+ AT Diesel",
          "fuelType": "Diesel",
          "engine": "1.5L Turbo Diesel",
          "power": "116 PS / 260 Nm",
          "transmission": "6-Speed AT",
          "exShowroomPrice": 1858000,
          "mileage": {
            "value": 19.5,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans",
            "diesel"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-sierra-18",
          "name": "Accomplished MT Diesel",
          "fuelType": "Diesel",
          "engine": "1.5L Turbo Diesel",
          "power": "116 PS / 260 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1908000,
          "mileage": {
            "value": 20.5,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "diesel"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-sierra-19",
          "name": "Accomplished AT Diesel",
          "fuelType": "Diesel",
          "engine": "1.5L Turbo Diesel",
          "power": "116 PS / 260 Nm",
          "transmission": "6-Speed AT",
          "exShowroomPrice": 2009000,
          "mileage": {
            "value": 19.5,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans",
            "diesel"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-sierra-20",
          "name": "Accomplished+ MT Diesel",
          "fuelType": "Diesel",
          "engine": "1.5L Turbo Diesel",
          "power": "116 PS / 260 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 2039000,
          "mileage": {
            "value": 20.5,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "diesel"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-sierra-21",
          "name": "Accomplished+ AT Diesel",
          "fuelType": "Diesel",
          "engine": "1.5L Turbo Diesel",
          "power": "116 PS / 260 Nm",
          "transmission": "6-Speed AT",
          "exShowroomPrice": 2140000,
          "mileage": {
            "value": 19.5,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans",
            "diesel"
          ],
          "priceEstimated": true
        }
      ],
      "sourceNotes": "Autocar India variant breakdown (2025 launch pricing). Dec 2026: Tata +0.5% avg (1 Dec 2026) applied as an ESTIMATE (company has not published a model-wise sheet); verify with a dealer quote."
    },
    {
      "id": "tata-nexon",
      "brand": "Tata",
      "model": "Nexon",
      "segment": "Compact SUV",
      "bodyType": "SUV",
      "seating": 5,
      "safety": {
        "agency": "Bharat NCAP",
        "adultStars": 5,
        "childStars": 5,
        "testYear": 2024,
        "notes": "5-star Bharat NCAP for adult and child occupant protection; also holds a 5-star Global NCAP legacy rating."
      },
      "variants": [
        {
          "id": "tata-nexon-1",
          "name": "Smart MT",
          "fuelType": "Petrol",
          "engine": "1.2L Turbo Petrol",
          "power": "120 PS / 170 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 744000,
          "mileage": {
            "value": 17.44,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-nexon-2",
          "name": "Smart+ MT",
          "fuelType": "Petrol",
          "engine": "1.2L Turbo Petrol",
          "power": "120 PS / 170 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 826000,
          "mileage": {
            "value": 17.44,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-nexon-3",
          "name": "Smart CNG",
          "fuelType": "CNG",
          "engine": "1.2L Turbo Petrol CNG",
          "power": "100 PS / 170 Nm (CNG)",
          "transmission": "5MT",
          "exShowroomPrice": 839000,
          "mileage": {
            "value": 17.44,
            "unit": "km/kg"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags",
            "cng"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-nexon-4",
          "name": "Pure+ MT",
          "fuelType": "Petrol",
          "engine": "1.2L Turbo Petrol",
          "power": "120 PS / 170 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 912000,
          "mileage": {
            "value": 17.44,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-nexon-5",
          "name": "Creative MT",
          "fuelType": "Petrol",
          "engine": "1.2L Turbo Petrol",
          "power": "120 PS / 170 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 1022000,
          "mileage": {
            "value": 17.44,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-nexon-6",
          "name": "Creative DCT",
          "fuelType": "Petrol",
          "engine": "1.2L Turbo Petrol",
          "power": "120 PS / 170 Nm",
          "transmission": "7-Speed DCT",
          "exShowroomPrice": 1148000,
          "mileage": {
            "value": 17.01,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "automatic_trans"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-nexon-7",
          "name": "Creative Diesel MT",
          "fuelType": "Diesel",
          "engine": "1.5L Turbo Diesel",
          "power": "115 PS / 260 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1143000,
          "mileage": {
            "value": 23.23,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "diesel"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-nexon-8",
          "name": "Fearless+ PS DT MT",
          "fuelType": "Petrol",
          "engine": "1.2L Turbo Petrol",
          "power": "120 PS / 170 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 1241000,
          "mileage": {
            "value": 17.44,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-nexon-9",
          "name": "Fearless+ PS DT Diesel MT",
          "fuelType": "Diesel",
          "engine": "1.5L Turbo Diesel",
          "power": "115 PS / 260 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1352000,
          "mileage": {
            "value": 23.23,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "diesel"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-nexon-10",
          "name": "Fearless+ A PS DT DCT",
          "fuelType": "Petrol",
          "engine": "1.2L Turbo Petrol",
          "power": "120 PS / 170 Nm",
          "transmission": "7-Speed DCT",
          "exShowroomPrice": 1377000,
          "mileage": {
            "value": 17.01,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-nexon-11",
          "name": "Top Diesel AMT",
          "fuelType": "Diesel",
          "engine": "1.5L Turbo Diesel",
          "power": "115 PS / 260 Nm",
          "transmission": "AMT",
          "exShowroomPrice": 1447000,
          "mileage": {
            "value": 24.08,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans",
            "diesel"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-nexon-12",
          "name": "CAMO Creative Petrol MT",
          "fuelType": "Petrol",
          "engine": "1.2L Turbo Petrol",
          "power": "120 PS / 170 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 1004000,
          "mileage": {
            "value": 17.44,
            "unit": "kmpl"
          },
          "features": [
            "power_windows_all",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "fabric_seats",
            "dashcam",
            "large_touchscreen",
            "steering_mounted_controls",
            "manual_ac",
            "central_locking"
          ],
          "isSpecialEdition": true,
          "priceEstimated": true
        },
        {
          "id": "tata-nexon-13",
          "name": "CAMO Creative Petrol AMT",
          "fuelType": "Petrol",
          "engine": "1.2L Turbo Petrol",
          "power": "120 PS / 170 Nm",
          "transmission": "AMT",
          "exShowroomPrice": 1115000,
          "mileage": {
            "value": 17.01,
            "unit": "kmpl"
          },
          "features": [
            "power_windows_all",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "automatic_trans",
            "fabric_seats",
            "dashcam",
            "large_touchscreen",
            "steering_mounted_controls",
            "manual_ac",
            "central_locking"
          ],
          "isSpecialEdition": true,
          "priceEstimated": true
        },
        {
          "id": "tata-nexon-14",
          "name": "CAMO Creative Petrol DCT",
          "fuelType": "Petrol",
          "engine": "1.2L Turbo Petrol",
          "power": "120 PS / 170 Nm",
          "transmission": "7-Speed DCT",
          "exShowroomPrice": 1165000,
          "mileage": {
            "value": 17.01,
            "unit": "kmpl"
          },
          "features": [
            "power_windows_all",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "automatic_trans",
            "fabric_seats",
            "dashcam",
            "large_touchscreen",
            "steering_mounted_controls",
            "manual_ac",
            "central_locking"
          ],
          "isSpecialEdition": true,
          "priceEstimated": true
        },
        {
          "id": "tata-nexon-15",
          "name": "CAMO Creative Diesel MT",
          "fuelType": "Diesel",
          "engine": "1.5L Turbo Diesel",
          "power": "115 PS / 260 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1160000,
          "mileage": {
            "value": 23.23,
            "unit": "kmpl"
          },
          "features": [
            "power_windows_all",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "diesel",
            "fabric_seats",
            "dashcam",
            "large_touchscreen",
            "steering_mounted_controls",
            "manual_ac",
            "central_locking"
          ],
          "isSpecialEdition": true,
          "priceEstimated": true
        },
        {
          "id": "tata-nexon-16",
          "name": "CAMO Creative Diesel AMT",
          "fuelType": "Diesel",
          "engine": "1.5L Turbo Diesel",
          "power": "115 PS / 260 Nm",
          "transmission": "AMT",
          "exShowroomPrice": 1220000,
          "mileage": {
            "value": 24.08,
            "unit": "kmpl"
          },
          "features": [
            "power_windows_all",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "diesel",
            "automatic_trans",
            "fabric_seats",
            "dashcam",
            "large_touchscreen",
            "steering_mounted_controls",
            "manual_ac",
            "central_locking"
          ],
          "isSpecialEdition": true,
          "priceEstimated": true
        },
        {
          "id": "tata-nexon-17",
          "name": "CAMO Creative CNG MT",
          "fuelType": "CNG",
          "engine": "1.2L Turbo Petrol CNG",
          "power": "100 PS / 170 Nm (CNG)",
          "transmission": "5MT",
          "exShowroomPrice": 1145000,
          "mileage": {
            "value": 17.44,
            "unit": "km/kg"
          },
          "features": [
            "power_windows_all",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "cng",
            "fabric_seats",
            "dashcam",
            "large_touchscreen",
            "steering_mounted_controls",
            "manual_ac",
            "central_locking"
          ],
          "isSpecialEdition": true,
          "priceEstimated": true
        },
        {
          "id": "tata-nexon-18",
          "name": "CAMO Creative+ S Petrol MT",
          "fuelType": "Petrol",
          "engine": "1.2L Turbo Petrol",
          "power": "120 PS / 170 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 1069000,
          "mileage": {
            "value": 17.44,
            "unit": "kmpl"
          },
          "features": [
            "power_windows_all",
            "push_button_start",
            "touchscreen",
            "alloy_wheels",
            "rear_camera",
            "auto_ac",
            "fabric_seats",
            "cruise_control",
            "dashcam",
            "connected_car_tech",
            "steering_mounted_controls",
            "large_touchscreen",
            "six_airbags",
            "central_locking"
          ],
          "isSpecialEdition": true,
          "priceEstimated": true
        },
        {
          "id": "tata-nexon-19",
          "name": "CAMO Creative+ S Petrol AMT",
          "fuelType": "Petrol",
          "engine": "1.2L Turbo Petrol",
          "power": "120 PS / 170 Nm",
          "transmission": "AMT",
          "exShowroomPrice": 1140000,
          "mileage": {
            "value": 17.01,
            "unit": "kmpl"
          },
          "features": [
            "power_windows_all",
            "push_button_start",
            "touchscreen",
            "alloy_wheels",
            "rear_camera",
            "auto_ac",
            "automatic_trans",
            "fabric_seats",
            "cruise_control",
            "dashcam",
            "connected_car_tech",
            "steering_mounted_controls",
            "large_touchscreen",
            "six_airbags",
            "central_locking"
          ],
          "isSpecialEdition": true,
          "priceEstimated": true
        },
        {
          "id": "tata-nexon-20",
          "name": "CAMO Creative+ S Diesel MT",
          "fuelType": "Diesel",
          "engine": "1.5L Turbo Diesel",
          "power": "115 PS / 260 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1185000,
          "mileage": {
            "value": 23.23,
            "unit": "kmpl"
          },
          "features": [
            "power_windows_all",
            "push_button_start",
            "touchscreen",
            "alloy_wheels",
            "rear_camera",
            "auto_ac",
            "diesel",
            "fabric_seats",
            "cruise_control",
            "dashcam",
            "connected_car_tech",
            "steering_mounted_controls",
            "large_touchscreen",
            "six_airbags",
            "central_locking"
          ],
          "isSpecialEdition": true,
          "priceEstimated": true
        },
        {
          "id": "tata-nexon-21",
          "name": "CAMO Creative+ S Diesel AMT",
          "fuelType": "Diesel",
          "engine": "1.5L Turbo Diesel",
          "power": "115 PS / 260 Nm",
          "transmission": "AMT",
          "exShowroomPrice": 1250000,
          "mileage": {
            "value": 24.08,
            "unit": "kmpl"
          },
          "features": [
            "power_windows_all",
            "push_button_start",
            "touchscreen",
            "alloy_wheels",
            "rear_camera",
            "auto_ac",
            "diesel",
            "automatic_trans",
            "fabric_seats",
            "cruise_control",
            "dashcam",
            "connected_car_tech",
            "steering_mounted_controls",
            "large_touchscreen",
            "six_airbags",
            "central_locking"
          ],
          "isSpecialEdition": true,
          "priceEstimated": true
        },
        {
          "id": "tata-nexon-22",
          "name": "CAMO Creative+ S CNG MT",
          "fuelType": "CNG",
          "engine": "1.2L Turbo Petrol CNG",
          "power": "100 PS / 170 Nm (CNG)",
          "transmission": "5MT",
          "exShowroomPrice": 1175000,
          "mileage": {
            "value": 17.44,
            "unit": "km/kg"
          },
          "features": [
            "power_windows_all",
            "push_button_start",
            "touchscreen",
            "alloy_wheels",
            "rear_camera",
            "auto_ac",
            "cng",
            "fabric_seats",
            "cruise_control",
            "dashcam",
            "connected_car_tech",
            "steering_mounted_controls",
            "large_touchscreen",
            "six_airbags",
            "central_locking"
          ],
          "isSpecialEdition": true,
          "priceEstimated": true
        },
        {
          "id": "tata-nexon-23",
          "name": "CAMO Creative+ PS Petrol MT",
          "fuelType": "Petrol",
          "engine": "1.2L Turbo Petrol",
          "power": "120 PS / 170 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 1170000,
          "mileage": {
            "value": 17.44,
            "unit": "kmpl"
          },
          "features": [
            "power_windows_all",
            "push_button_start",
            "panoramic_sunroof",
            "touchscreen",
            "alloy_wheels",
            "rear_camera",
            "auto_ac",
            "sunroof",
            "fabric_seats",
            "cruise_control",
            "dashcam",
            "connected_car_tech",
            "steering_mounted_controls",
            "large_touchscreen",
            "six_airbags",
            "central_locking"
          ],
          "isSpecialEdition": true,
          "priceEstimated": true
        },
        {
          "id": "tata-nexon-24",
          "name": "CAMO Creative+ PS Petrol DCT",
          "fuelType": "Petrol",
          "engine": "1.2L Turbo Petrol",
          "power": "120 PS / 170 Nm",
          "transmission": "7-Speed DCT",
          "exShowroomPrice": 1285000,
          "mileage": {
            "value": 17.01,
            "unit": "kmpl"
          },
          "features": [
            "power_windows_all",
            "push_button_start",
            "panoramic_sunroof",
            "touchscreen",
            "alloy_wheels",
            "rear_camera",
            "auto_ac",
            "sunroof",
            "automatic_trans",
            "fabric_seats",
            "cruise_control",
            "dashcam",
            "connected_car_tech",
            "steering_mounted_controls",
            "large_touchscreen",
            "six_airbags",
            "central_locking"
          ],
          "isSpecialEdition": true,
          "priceEstimated": true
        },
        {
          "id": "tata-nexon-25",
          "name": "CAMO Creative+ PS CNG MT",
          "fuelType": "CNG",
          "engine": "1.2L Turbo Petrol CNG",
          "power": "100 PS / 170 Nm (CNG)",
          "transmission": "5MT",
          "exShowroomPrice": 1265000,
          "mileage": {
            "value": 17.44,
            "unit": "km/kg"
          },
          "features": [
            "power_windows_all",
            "push_button_start",
            "panoramic_sunroof",
            "touchscreen",
            "alloy_wheels",
            "rear_camera",
            "auto_ac",
            "cng",
            "sunroof",
            "fabric_seats",
            "cruise_control",
            "dashcam",
            "connected_car_tech",
            "steering_mounted_controls",
            "large_touchscreen",
            "six_airbags",
            "central_locking"
          ],
          "isSpecialEdition": true,
          "priceEstimated": true
        },
        {
          "id": "tata-nexon-26",
          "name": "CAMO Fearless+ PS Petrol MT",
          "fuelType": "Petrol",
          "engine": "1.2L Turbo Petrol",
          "power": "120 PS / 170 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 1265000,
          "mileage": {
            "value": 17.44,
            "unit": "kmpl"
          },
          "features": [
            "power_windows_all",
            "rain_sensing_wipers",
            "rear_camera",
            "tpms",
            "large_touchscreen",
            "steering_mounted_controls",
            "ventilated_seats",
            "push_button_start",
            "alloy_wheels",
            "sunroof",
            "six_airbags",
            "leatherette_seats",
            "central_locking",
            "esc",
            "panoramic_sunroof",
            "auto_ac",
            "cruise_control",
            "premium_audio",
            "wireless_charging",
            "ambient_lighting",
            "dashcam",
            "connected_car_tech",
            "adas",
            "auto_headlamps"
          ],
          "isSpecialEdition": true,
          "priceEstimated": true
        },
        {
          "id": "tata-nexon-27",
          "name": "CAMO Fearless+ PS CNG MT",
          "fuelType": "CNG",
          "engine": "1.2L Turbo Petrol CNG",
          "power": "100 PS / 170 Nm (CNG)",
          "transmission": "5MT",
          "exShowroomPrice": 1361000,
          "mileage": {
            "value": 17.44,
            "unit": "km/kg"
          },
          "features": [
            "power_windows_all",
            "rain_sensing_wipers",
            "rear_camera",
            "tpms",
            "large_touchscreen",
            "steering_mounted_controls",
            "ventilated_seats",
            "push_button_start",
            "alloy_wheels",
            "sunroof",
            "six_airbags",
            "leatherette_seats",
            "central_locking",
            "esc",
            "panoramic_sunroof",
            "auto_ac",
            "cruise_control",
            "premium_audio",
            "wireless_charging",
            "ambient_lighting",
            "cng",
            "dashcam",
            "connected_car_tech",
            "adas",
            "auto_headlamps"
          ],
          "isSpecialEdition": true,
          "priceEstimated": true
        },
        {
          "id": "tata-nexon-28",
          "name": "CAMO Fearless+ A PS Petrol DCT",
          "fuelType": "Petrol",
          "engine": "1.2L Turbo Petrol",
          "power": "120 PS / 170 Nm",
          "transmission": "7-Speed DCT",
          "exShowroomPrice": 1401000,
          "mileage": {
            "value": 17.01,
            "unit": "kmpl"
          },
          "features": [
            "power_windows_all",
            "rain_sensing_wipers",
            "rear_camera",
            "automatic_trans",
            "tpms",
            "large_touchscreen",
            "steering_mounted_controls",
            "ventilated_seats",
            "push_button_start",
            "alloy_wheels",
            "sunroof",
            "leatherette_seats",
            "six_airbags",
            "central_locking",
            "esc",
            "panoramic_sunroof",
            "auto_ac",
            "cruise_control",
            "premium_audio",
            "wireless_charging",
            "ambient_lighting",
            "dashcam",
            "connected_car_tech",
            "adas",
            "auto_headlamps"
          ],
          "isSpecialEdition": true,
          "priceEstimated": true
        }
      ],
      "sourceNotes": "Standard range from CarDekho. CAMO edition per-trim x engine x transmission matrix cross-verified across V3Cars, India.com and DriveSpark (Aug 2026 launch). CAMO adds Munnar Mist / Coorg Cloud colours, 12.3-inch Harman screen, integrated dashcam; 'PS' trims add the panoramic sunroof; ADAS only on the top Fearless+ A PS DCT. Dec 2026: Tata +0.5% avg (1 Dec 2026) applied as an ESTIMATE (company has not published a model-wise sheet); verify with a dealer quote."
    },
    {
      "id": "tata-nexon-ev",
      "brand": "Tata",
      "model": "Nexon EV",
      "segment": "Compact SUV (Electric)",
      "bodyType": "SUV",
      "seating": 5,
      "safety": {
        "agency": "Bharat NCAP",
        "adultStars": 5,
        "childStars": 5,
        "testYear": 2024,
        "notes": "5-star Bharat NCAP (adult and child)."
      },
      "variants": [
        {
          "id": "tata-nexon-ev-1",
          "name": "Creative Plus",
          "fuelType": "Electric",
          "engine": "Electric Motor, MR ~30 kWh",
          "power": "106 kW / 215 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 1255000,
          "battery": "MR ~30 kWh",
          "mileage": {
            "value": "~325 km",
            "unit": "range"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags",
            "electric",
            "automatic_trans"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-nexon-ev-2",
          "name": "Fearless",
          "fuelType": "Electric",
          "engine": "Electric Motor, MR ~30 kWh",
          "power": "106 kW / 215 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 1336000,
          "battery": "MR ~30 kWh",
          "mileage": {
            "value": "~325 km",
            "unit": "range"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "electric",
            "automatic_trans"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-nexon-ev-3",
          "name": "Fearless Plus",
          "fuelType": "Electric",
          "engine": "Electric Motor, MR ~30 kWh",
          "power": "106 kW / 215 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 1386000,
          "battery": "MR ~30 kWh",
          "mileage": {
            "value": "~325 km",
            "unit": "range"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "electric",
            "automatic_trans"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-nexon-ev-4",
          "name": "Creative 45",
          "fuelType": "Electric",
          "engine": "Electric Motor, LR 45 kWh",
          "power": "106 kW / 215 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 1406000,
          "battery": "LR 45 kWh",
          "mileage": {
            "value": "~465 km",
            "unit": "range"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "electric",
            "automatic_trans"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-nexon-ev-5",
          "name": "Fearless Plus S",
          "fuelType": "Electric",
          "engine": "Electric Motor, MR ~30 kWh",
          "power": "106 kW / 215 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 1436000,
          "battery": "MR ~30 kWh",
          "mileage": {
            "value": "~325 km",
            "unit": "range"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "electric",
            "automatic_trans"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-nexon-ev-6",
          "name": "Fearless LR",
          "fuelType": "Electric",
          "engine": "Electric Motor, LR 45 kWh",
          "power": "106 kW / 215 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 1466000,
          "battery": "LR 45 kWh",
          "mileage": {
            "value": "~465 km",
            "unit": "range"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "electric",
            "automatic_trans"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-nexon-ev-7",
          "name": "Empowered",
          "fuelType": "Electric",
          "engine": "Electric Motor, MR ~30 kWh",
          "power": "106 kW / 215 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 1486000,
          "battery": "MR ~30 kWh",
          "mileage": {
            "value": "~325 km",
            "unit": "range"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "electric",
            "automatic_trans"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-nexon-ev-8",
          "name": "Fearless 45",
          "fuelType": "Electric",
          "engine": "Electric Motor, LR 45 kWh",
          "power": "106 kW / 215 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 1506000,
          "battery": "LR 45 kWh",
          "mileage": {
            "value": "~465 km",
            "unit": "range"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "electric",
            "automatic_trans"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-nexon-ev-9",
          "name": "Fearless Plus LR",
          "fuelType": "Electric",
          "engine": "Electric Motor, LR 45 kWh",
          "power": "106 kW / 215 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 1517000,
          "battery": "LR 45 kWh",
          "mileage": {
            "value": "~465 km",
            "unit": "range"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "electric",
            "automatic_trans"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-nexon-ev-10",
          "name": "Fearless Plus S LR",
          "fuelType": "Electric",
          "engine": "Electric Motor, LR 45 kWh",
          "power": "106 kW / 215 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 1537000,
          "battery": "LR 45 kWh",
          "mileage": {
            "value": "~465 km",
            "unit": "range"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "electric",
            "automatic_trans"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-nexon-ev-11",
          "name": "Empowered 45",
          "fuelType": "Electric",
          "engine": "Electric Motor, LR 45 kWh",
          "power": "106 kW / 215 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 1607000,
          "battery": "LR 45 kWh",
          "mileage": {
            "value": "~465 km",
            "unit": "range"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "electric",
            "automatic_trans"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-nexon-ev-12",
          "name": "Empowered Plus LR",
          "fuelType": "Electric",
          "engine": "Electric Motor, LR 45 kWh",
          "power": "106 kW / 215 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 1637000,
          "battery": "LR 45 kWh",
          "mileage": {
            "value": "~465 km",
            "unit": "range"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "electric",
            "automatic_trans"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-nexon-ev-13",
          "name": "Empowered Plus LR Dark",
          "fuelType": "Electric",
          "engine": "Electric Motor, LR 45 kWh",
          "power": "106 kW / 215 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 1657000,
          "battery": "LR 45 kWh",
          "mileage": {
            "value": "~465 km",
            "unit": "range"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "electric",
            "automatic_trans"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-nexon-ev-14",
          "name": "Empowered Plus 45",
          "fuelType": "Electric",
          "engine": "Electric Motor, LR 46.08 kWh",
          "power": "106 kW / 215 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 1707000,
          "battery": "LR 46.08 kWh",
          "mileage": {
            "value": "489 km (MIDC)",
            "unit": "range"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "electric",
            "automatic_trans"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-nexon-ev-15",
          "name": "Empowered Plus 45 Red Dark",
          "fuelType": "Electric",
          "engine": "Electric Motor, LR 46.08 kWh",
          "power": "106 kW / 215 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 1728000,
          "battery": "LR 46.08 kWh",
          "mileage": {
            "value": "489 km (MIDC)",
            "unit": "range"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "electric",
            "automatic_trans"
          ],
          "priceEstimated": true
        }
      ],
      "sourceNotes": "Team-BHP variant list. Battery pack per variant inferred from Tata's '45'/'LR' naming. NOTE: Tata does NOT offer BaaS on the Nexon EV as of Sep 2026 (only Tiago EV and Punch EV) \u2014 it does offer a separate whole-car subscription, which is a different product. Dec 2026: Tata +0.5% avg (1 Dec 2026) applied as an ESTIMATE (company has not published a model-wise sheet); verify with a dealer quote.",
      "isElectric": true
    },
    {
      "id": "tata-curvv",
      "brand": "Tata",
      "model": "Curvv (Series X)",
      "segment": "Coupe SUV",
      "bodyType": "SUV Coupe",
      "seating": 5,
      "safety": {
        "agency": "Bharat NCAP",
        "adultStars": 5,
        "childStars": 5,
        "testYear": 2024,
        "notes": "Both Curvv (ICE) and Curvv EV independently scored 5-star Bharat NCAP ratings."
      },
      "variants": [
        {
          "id": "tata-curvv-1",
          "name": "Smart X",
          "fuelType": "Petrol",
          "engine": "1.2L Revotron Turbo Petrol",
          "power": "120 PS / 170 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1004000,
          "mileage": {
            "value": 12.0,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-curvv-2",
          "name": "Pure X",
          "fuelType": "Petrol",
          "engine": "1.2L Revotron Turbo Petrol",
          "power": "120 PS / 170 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1104000,
          "mileage": {
            "value": 12.0,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "central_locking",
            "cruise_control",
            "dual_airbags",
            "fabric_seats",
            "large_touchscreen",
            "manual_ac",
            "panoramic_sunroof",
            "power_windows_all",
            "premium_audio",
            "rear_camera",
            "steering_mounted_controls",
            "sunroof",
            "touchscreen"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-curvv-3",
          "name": "Pure X Plus",
          "fuelType": "Petrol",
          "engine": "1.2L Revotron Turbo Petrol",
          "power": "120 PS / 170 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1185000,
          "mileage": {
            "value": 12.0,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "central_locking",
            "cruise_control",
            "dual_airbags",
            "fabric_seats",
            "large_touchscreen",
            "manual_ac",
            "panoramic_sunroof",
            "power_windows_all",
            "premium_audio",
            "rear_camera",
            "steering_mounted_controls",
            "sunroof",
            "touchscreen"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-curvv-4",
          "name": "Pure X Plus #DARK",
          "fuelType": "Petrol",
          "engine": "1.2L Revotron Turbo Petrol",
          "power": "120 PS / 170 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1205000,
          "mileage": {
            "value": 12.0,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "central_locking",
            "cruise_control",
            "dual_airbags",
            "fabric_seats",
            "large_touchscreen",
            "manual_ac",
            "panoramic_sunroof",
            "power_windows_all",
            "premium_audio",
            "rear_camera",
            "steering_mounted_controls",
            "sunroof",
            "touchscreen"
          ],
          "isSpecialEdition": true,
          "priceEstimated": true
        },
        {
          "id": "tata-curvv-5",
          "name": "Creative X Plus",
          "fuelType": "Petrol",
          "engine": "1.2L Revotron Turbo Petrol",
          "power": "120 PS / 170 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1297000,
          "mileage": {
            "value": 12.0,
            "unit": "kmpl"
          },
          "features": [
            "alloy_wheels",
            "auto_ac",
            "auto_headlamps",
            "central_locking",
            "connected_car_tech",
            "cruise_control",
            "fabric_seats",
            "large_touchscreen",
            "panoramic_sunroof",
            "power_windows_all",
            "premium_audio",
            "push_button_start",
            "rain_sensing_wipers",
            "rear_camera",
            "six_airbags",
            "steering_mounted_controls",
            "sunroof",
            "touchscreen",
            "ventilated_seats"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-curvv-6",
          "name": "Creative X Plus #DARK",
          "fuelType": "Petrol",
          "engine": "1.2L Revotron Turbo Petrol",
          "power": "120 PS / 170 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1323000,
          "mileage": {
            "value": 12.0,
            "unit": "kmpl"
          },
          "features": [
            "alloy_wheels",
            "auto_ac",
            "auto_headlamps",
            "central_locking",
            "connected_car_tech",
            "cruise_control",
            "fabric_seats",
            "large_touchscreen",
            "panoramic_sunroof",
            "power_windows_all",
            "premium_audio",
            "push_button_start",
            "rain_sensing_wipers",
            "rear_camera",
            "six_airbags",
            "steering_mounted_controls",
            "sunroof",
            "touchscreen",
            "ventilated_seats"
          ],
          "isSpecialEdition": true,
          "priceEstimated": true
        },
        {
          "id": "tata-curvv-7",
          "name": "Accomplished X",
          "fuelType": "Petrol",
          "engine": "1.2L Revotron Turbo Petrol",
          "power": "120 PS / 170 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1406000,
          "mileage": {
            "value": 12.0,
            "unit": "kmpl"
          },
          "features": [
            "adas",
            "alloy_wheels",
            "ambient_lighting",
            "auto_ac",
            "auto_headlamps",
            "central_locking",
            "connected_car_tech",
            "cruise_control",
            "esc",
            "large_touchscreen",
            "leatherette_seats",
            "panoramic_sunroof",
            "power_windows_all",
            "premium_audio",
            "push_button_start",
            "rain_sensing_wipers",
            "rear_camera",
            "six_airbags",
            "steering_mounted_controls",
            "sunroof",
            "tpms",
            "ventilated_seats",
            "wireless_charging"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-curvv-8",
          "name": "Accomplished X #DARK",
          "fuelType": "Petrol",
          "engine": "1.2L Revotron Turbo Petrol",
          "power": "120 PS / 170 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1432000,
          "mileage": {
            "value": 12.0,
            "unit": "kmpl"
          },
          "features": [
            "adas",
            "alloy_wheels",
            "ambient_lighting",
            "auto_ac",
            "auto_headlamps",
            "central_locking",
            "connected_car_tech",
            "cruise_control",
            "esc",
            "large_touchscreen",
            "leatherette_seats",
            "panoramic_sunroof",
            "power_windows_all",
            "premium_audio",
            "push_button_start",
            "rain_sensing_wipers",
            "rear_camera",
            "six_airbags",
            "steering_mounted_controls",
            "sunroof",
            "tpms",
            "ventilated_seats",
            "wireless_charging"
          ],
          "isSpecialEdition": true,
          "priceEstimated": true
        },
        {
          "id": "tata-curvv-9",
          "name": "Pure X DCA",
          "fuelType": "Petrol",
          "engine": "1.2L Revotron Turbo Petrol",
          "power": "120 PS / 170 Nm",
          "transmission": "7-Speed DCA",
          "exShowroomPrice": 1235000,
          "mileage": {
            "value": 11.0,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "automatic_trans",
            "central_locking",
            "cruise_control",
            "dual_airbags",
            "fabric_seats",
            "large_touchscreen",
            "manual_ac",
            "panoramic_sunroof",
            "power_windows_all",
            "premium_audio",
            "rear_camera",
            "steering_mounted_controls",
            "sunroof",
            "touchscreen"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-curvv-10",
          "name": "Pure X Plus DCA",
          "fuelType": "Petrol",
          "engine": "1.2L Revotron Turbo Petrol",
          "power": "120 PS / 170 Nm",
          "transmission": "7-Speed DCA",
          "exShowroomPrice": 1316000,
          "mileage": {
            "value": 11.0,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "automatic_trans",
            "central_locking",
            "cruise_control",
            "dual_airbags",
            "fabric_seats",
            "large_touchscreen",
            "manual_ac",
            "panoramic_sunroof",
            "power_windows_all",
            "premium_audio",
            "rear_camera",
            "steering_mounted_controls",
            "sunroof",
            "touchscreen"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-curvv-11",
          "name": "Pure X Plus #DARK DCA",
          "fuelType": "Petrol",
          "engine": "1.2L Revotron Turbo Petrol",
          "power": "120 PS / 170 Nm",
          "transmission": "7-Speed DCA",
          "exShowroomPrice": 1336000,
          "mileage": {
            "value": 11.0,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "automatic_trans",
            "central_locking",
            "cruise_control",
            "dual_airbags",
            "fabric_seats",
            "large_touchscreen",
            "manual_ac",
            "panoramic_sunroof",
            "power_windows_all",
            "premium_audio",
            "rear_camera",
            "steering_mounted_controls",
            "sunroof",
            "touchscreen"
          ],
          "isSpecialEdition": true,
          "priceEstimated": true
        },
        {
          "id": "tata-curvv-12",
          "name": "Creative X Plus DCA",
          "fuelType": "Petrol",
          "engine": "1.2L Revotron Turbo Petrol",
          "power": "120 PS / 170 Nm",
          "transmission": "7-Speed DCA",
          "exShowroomPrice": 1428000,
          "mileage": {
            "value": 11.0,
            "unit": "kmpl"
          },
          "features": [
            "alloy_wheels",
            "auto_ac",
            "auto_headlamps",
            "automatic_trans",
            "central_locking",
            "connected_car_tech",
            "cruise_control",
            "fabric_seats",
            "large_touchscreen",
            "panoramic_sunroof",
            "power_windows_all",
            "premium_audio",
            "push_button_start",
            "rain_sensing_wipers",
            "rear_camera",
            "six_airbags",
            "steering_mounted_controls",
            "sunroof",
            "touchscreen",
            "ventilated_seats"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-curvv-13",
          "name": "Creative X Plus #DARK DCA",
          "fuelType": "Petrol",
          "engine": "1.2L Revotron Turbo Petrol",
          "power": "120 PS / 170 Nm",
          "transmission": "7-Speed DCA",
          "exShowroomPrice": 1453000,
          "mileage": {
            "value": 11.0,
            "unit": "kmpl"
          },
          "features": [
            "alloy_wheels",
            "auto_ac",
            "auto_headlamps",
            "automatic_trans",
            "central_locking",
            "connected_car_tech",
            "cruise_control",
            "fabric_seats",
            "large_touchscreen",
            "panoramic_sunroof",
            "power_windows_all",
            "premium_audio",
            "push_button_start",
            "rain_sensing_wipers",
            "rear_camera",
            "six_airbags",
            "steering_mounted_controls",
            "sunroof",
            "touchscreen",
            "ventilated_seats"
          ],
          "isSpecialEdition": true,
          "priceEstimated": true
        },
        {
          "id": "tata-curvv-14",
          "name": "Accomplished X DCA",
          "fuelType": "Petrol",
          "engine": "1.2L Revotron Turbo Petrol",
          "power": "120 PS / 170 Nm",
          "transmission": "7-Speed DCA",
          "exShowroomPrice": 1537000,
          "mileage": {
            "value": 11.0,
            "unit": "kmpl"
          },
          "features": [
            "adas",
            "alloy_wheels",
            "ambient_lighting",
            "auto_ac",
            "auto_headlamps",
            "automatic_trans",
            "central_locking",
            "connected_car_tech",
            "cruise_control",
            "esc",
            "large_touchscreen",
            "leatherette_seats",
            "panoramic_sunroof",
            "power_windows_all",
            "premium_audio",
            "push_button_start",
            "rain_sensing_wipers",
            "rear_camera",
            "six_airbags",
            "steering_mounted_controls",
            "sunroof",
            "tpms",
            "ventilated_seats",
            "wireless_charging"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-curvv-15",
          "name": "Accomplished X #DARK DCA",
          "fuelType": "Petrol",
          "engine": "1.2L Revotron Turbo Petrol",
          "power": "120 PS / 170 Nm",
          "transmission": "7-Speed DCA",
          "exShowroomPrice": 1563000,
          "mileage": {
            "value": 11.0,
            "unit": "kmpl"
          },
          "features": [
            "adas",
            "alloy_wheels",
            "ambient_lighting",
            "auto_ac",
            "auto_headlamps",
            "automatic_trans",
            "central_locking",
            "connected_car_tech",
            "cruise_control",
            "esc",
            "large_touchscreen",
            "leatherette_seats",
            "panoramic_sunroof",
            "power_windows_all",
            "premium_audio",
            "push_button_start",
            "rain_sensing_wipers",
            "rear_camera",
            "six_airbags",
            "steering_mounted_controls",
            "sunroof",
            "tpms",
            "ventilated_seats",
            "wireless_charging"
          ],
          "isSpecialEdition": true,
          "priceEstimated": true
        },
        {
          "id": "tata-curvv-16",
          "name": "Pure X Diesel",
          "fuelType": "Diesel",
          "engine": "1.5L Revotorq Diesel",
          "power": "118 PS / 260 Nm",
          "transmission": "6MT or 7-DCA (see note)",
          "exShowroomPrice": 1235000,
          "mileage": {
            "value": 15.0,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "central_locking",
            "cruise_control",
            "diesel",
            "dual_airbags",
            "fabric_seats",
            "large_touchscreen",
            "manual_ac",
            "panoramic_sunroof",
            "power_windows_all",
            "premium_audio",
            "rear_camera",
            "steering_mounted_controls",
            "sunroof",
            "touchscreen"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-curvv-17",
          "name": "Pure X Plus Diesel",
          "fuelType": "Diesel",
          "engine": "1.5L Revotorq Diesel",
          "power": "118 PS / 260 Nm",
          "transmission": "6MT or 7-DCA (see note)",
          "exShowroomPrice": 1316000,
          "mileage": {
            "value": 15.0,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "central_locking",
            "cruise_control",
            "diesel",
            "dual_airbags",
            "fabric_seats",
            "large_touchscreen",
            "manual_ac",
            "panoramic_sunroof",
            "power_windows_all",
            "premium_audio",
            "rear_camera",
            "steering_mounted_controls",
            "sunroof",
            "touchscreen"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-curvv-18",
          "name": "Pure X Plus #DARK Diesel",
          "fuelType": "Diesel",
          "engine": "1.5L Revotorq Diesel",
          "power": "118 PS / 260 Nm",
          "transmission": "6MT or 7-DCA (see note)",
          "exShowroomPrice": 1336000,
          "mileage": {
            "value": 15.0,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "central_locking",
            "cruise_control",
            "diesel",
            "dual_airbags",
            "fabric_seats",
            "large_touchscreen",
            "manual_ac",
            "panoramic_sunroof",
            "power_windows_all",
            "premium_audio",
            "rear_camera",
            "steering_mounted_controls",
            "sunroof",
            "touchscreen"
          ],
          "isSpecialEdition": true,
          "priceEstimated": true
        },
        {
          "id": "tata-curvv-19",
          "name": "Creative X Plus Diesel",
          "fuelType": "Diesel",
          "engine": "1.5L Revotorq Diesel",
          "power": "118 PS / 260 Nm",
          "transmission": "6MT or 7-DCA (see note)",
          "exShowroomPrice": 1428000,
          "mileage": {
            "value": 15.0,
            "unit": "kmpl"
          },
          "features": [
            "alloy_wheels",
            "auto_ac",
            "auto_headlamps",
            "central_locking",
            "connected_car_tech",
            "cruise_control",
            "diesel",
            "fabric_seats",
            "large_touchscreen",
            "panoramic_sunroof",
            "power_windows_all",
            "premium_audio",
            "push_button_start",
            "rain_sensing_wipers",
            "rear_camera",
            "six_airbags",
            "steering_mounted_controls",
            "sunroof",
            "touchscreen",
            "ventilated_seats"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-curvv-20",
          "name": "Creative X Plus #DARK Diesel",
          "fuelType": "Diesel",
          "engine": "1.5L Revotorq Diesel",
          "power": "118 PS / 260 Nm",
          "transmission": "6MT or 7-DCA (see note)",
          "exShowroomPrice": 1453000,
          "mileage": {
            "value": 15.0,
            "unit": "kmpl"
          },
          "features": [
            "alloy_wheels",
            "auto_ac",
            "auto_headlamps",
            "central_locking",
            "connected_car_tech",
            "cruise_control",
            "diesel",
            "fabric_seats",
            "large_touchscreen",
            "panoramic_sunroof",
            "power_windows_all",
            "premium_audio",
            "push_button_start",
            "rain_sensing_wipers",
            "rear_camera",
            "six_airbags",
            "steering_mounted_controls",
            "sunroof",
            "touchscreen",
            "ventilated_seats"
          ],
          "isSpecialEdition": true,
          "priceEstimated": true
        },
        {
          "id": "tata-curvv-21",
          "name": "Accomplished X Diesel",
          "fuelType": "Diesel",
          "engine": "1.5L Revotorq Diesel",
          "power": "118 PS / 260 Nm",
          "transmission": "6MT or 7-DCA (see note)",
          "exShowroomPrice": 1537000,
          "mileage": {
            "value": 15.0,
            "unit": "kmpl"
          },
          "features": [
            "adas",
            "alloy_wheels",
            "ambient_lighting",
            "auto_ac",
            "auto_headlamps",
            "central_locking",
            "connected_car_tech",
            "cruise_control",
            "diesel",
            "esc",
            "large_touchscreen",
            "leatherette_seats",
            "panoramic_sunroof",
            "power_windows_all",
            "premium_audio",
            "push_button_start",
            "rain_sensing_wipers",
            "rear_camera",
            "six_airbags",
            "steering_mounted_controls",
            "sunroof",
            "tpms",
            "ventilated_seats",
            "wireless_charging"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-curvv-22",
          "name": "Accomplished X #DARK Diesel",
          "fuelType": "Diesel",
          "engine": "1.5L Revotorq Diesel",
          "power": "118 PS / 260 Nm",
          "transmission": "6MT or 7-DCA (see note)",
          "exShowroomPrice": 1563000,
          "mileage": {
            "value": 15.0,
            "unit": "kmpl"
          },
          "features": [
            "adas",
            "alloy_wheels",
            "ambient_lighting",
            "auto_ac",
            "auto_headlamps",
            "central_locking",
            "connected_car_tech",
            "cruise_control",
            "diesel",
            "esc",
            "large_touchscreen",
            "leatherette_seats",
            "panoramic_sunroof",
            "power_windows_all",
            "premium_audio",
            "push_button_start",
            "rain_sensing_wipers",
            "rear_camera",
            "six_airbags",
            "steering_mounted_controls",
            "sunroof",
            "tpms",
            "ventilated_seats",
            "wireless_charging"
          ],
          "isSpecialEdition": true,
          "priceEstimated": true
        },
        {
          "id": "tata-curvv-23",
          "name": "Accomplished X Plus T-GDI DCA",
          "fuelType": "Turbo-Petrol",
          "engine": "1.2L T-GDI Hyperion",
          "power": "125 PS / 225 Nm",
          "transmission": "7-Speed DCA",
          "exShowroomPrice": 1858000,
          "mileage": {
            "value": 11.0,
            "unit": "kmpl"
          },
          "features": [
            "adas",
            "alloy_wheels",
            "ambient_lighting",
            "auto_ac",
            "auto_headlamps",
            "automatic_trans",
            "central_locking",
            "connected_car_tech",
            "cruise_control",
            "esc",
            "large_touchscreen",
            "leatherette_seats",
            "panoramic_sunroof",
            "power_windows_all",
            "premium_audio",
            "push_button_start",
            "rain_sensing_wipers",
            "rear_camera",
            "six_airbags",
            "steering_mounted_controls",
            "sunroof",
            "tpms",
            "ventilated_seats",
            "wireless_charging"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-curvv-24",
          "name": "Accomplished X Plus #DARK T-GDI DCA",
          "fuelType": "Turbo-Petrol",
          "engine": "1.2L T-GDI Hyperion",
          "power": "125 PS / 225 Nm",
          "transmission": "7-Speed DCA",
          "exShowroomPrice": 1884000,
          "mileage": {
            "value": 11.0,
            "unit": "kmpl"
          },
          "features": [
            "adas",
            "alloy_wheels",
            "ambient_lighting",
            "auto_ac",
            "auto_headlamps",
            "automatic_trans",
            "central_locking",
            "connected_car_tech",
            "cruise_control",
            "esc",
            "large_touchscreen",
            "leatherette_seats",
            "panoramic_sunroof",
            "power_windows_all",
            "premium_audio",
            "push_button_start",
            "rain_sensing_wipers",
            "rear_camera",
            "six_airbags",
            "steering_mounted_controls",
            "sunroof",
            "tpms",
            "ventilated_seats",
            "wireless_charging"
          ],
          "isSpecialEdition": true,
          "priceEstimated": true
        },
        {
          "id": "tata-curvv-25",
          "name": "Accomplished X Plus Diesel DCA",
          "fuelType": "Diesel",
          "engine": "1.5L Revotorq Diesel",
          "power": "118 PS / 260 Nm",
          "transmission": "7-Speed DCA",
          "exShowroomPrice": 1884000,
          "mileage": {
            "value": 13.0,
            "unit": "kmpl"
          },
          "features": [
            "adas",
            "alloy_wheels",
            "ambient_lighting",
            "auto_ac",
            "auto_headlamps",
            "automatic_trans",
            "central_locking",
            "connected_car_tech",
            "cruise_control",
            "diesel",
            "esc",
            "large_touchscreen",
            "leatherette_seats",
            "panoramic_sunroof",
            "power_windows_all",
            "premium_audio",
            "push_button_start",
            "rain_sensing_wipers",
            "rear_camera",
            "six_airbags",
            "steering_mounted_controls",
            "sunroof",
            "tpms",
            "ventilated_seats",
            "wireless_charging"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-curvv-26",
          "name": "Accomplished X Plus #DARK Diesel DCA",
          "fuelType": "Diesel",
          "engine": "1.5L Revotorq Diesel",
          "power": "118 PS / 260 Nm",
          "transmission": "7-Speed DCA",
          "exShowroomPrice": 1908000,
          "mileage": {
            "value": 13.0,
            "unit": "kmpl"
          },
          "features": [
            "adas",
            "alloy_wheels",
            "ambient_lighting",
            "auto_ac",
            "auto_headlamps",
            "automatic_trans",
            "central_locking",
            "connected_car_tech",
            "cruise_control",
            "diesel",
            "esc",
            "large_touchscreen",
            "leatherette_seats",
            "panoramic_sunroof",
            "power_windows_all",
            "premium_audio",
            "push_button_start",
            "rain_sensing_wipers",
            "rear_camera",
            "six_airbags",
            "steering_mounted_controls",
            "sunroof",
            "tpms",
            "ventilated_seats",
            "wireless_charging"
          ],
          "isSpecialEdition": true,
          "priceEstimated": true
        }
      ],
      "sourceNotes": "REBUILT Sep 2026 for the Series X relaunch. Tata rationalised the Curvv from 8 trims to 6 and renamed every one with an 'X' suffix (Smart X, Pure X, Pure X Plus, Creative X Plus, Accomplished X, Accomplished X Plus); the old Pure+/Creative S/Accomplished Plus A names are gone. Entry price is Rs 9.99 lakh - marginally ABOVE the outgoing Smart MT's Rs 9.76 lakh, so this is not a price cut; the value story is the equipment that moved down the range, not a lower sticker. Equipment moved down the range: Pure X now gets a panoramic sunroof, 10.25-inch touchscreen, wireless Android Auto/CarPlay, 6-speaker Harman Kardon, auto climate and cruise control; Creative X Plus adds a 10.25-inch digital cluster, ventilated front seats, 360-degree camera, rain-sensing wipers, auto headlamps and 18-inch diamond-cut alloys; Accomplished X adds Level 2 ADAS, a 12.3-inch screen, 9-speaker JBL and a powered driver seat. The T-GDI (Hyperion) engine is now AUTOMATIC-ONLY - the manual was dropped. #DARK is a Rs 20,000-26,000 appearance pack offered from Pure X Plus upward. Gold Essence, Daytona Grey and Flame Red colours discontinued. CAVEAT: sources conflict on diesel transmission at the mid trims - CarDekho lists those price points as diesel DCA, V3Cars as diesel MT, AutoIndiaDaily says both are offered; they are marked '6MT or 7-DCA (see note)' rather than guessed. Confirm with the dealer. Per-variant ARAI mileage is not published for Series X - figures shown are indicative. Dec 2026: Tata +0.5% avg (1 Dec 2026) applied as an ESTIMATE (company has not published a model-wise sheet); verify with a dealer quote."
    },
    {
      "id": "tata-curvv-ev",
      "brand": "Tata",
      "model": "Curvv EV (Series X)",
      "segment": "Coupe SUV (Electric)",
      "bodyType": "SUV Coupe",
      "seating": 5,
      "safety": {
        "agency": "Bharat NCAP",
        "adultStars": 5,
        "childStars": 5,
        "testYear": 2024,
        "notes": "5-star Bharat NCAP (adult and child)."
      },
      "variants": [
        {
          "id": "tata-curvv-ev-1",
          "name": "Accomplished X 55",
          "fuelType": "Electric",
          "engine": "Electric Motor, 55 kWh",
          "power": "167 PS / 215 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 1728000,
          "battery": "55 kWh",
          "mileage": {
            "value": "502 km (MIDC Part1+2)",
            "unit": "range"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "electric",
            "automatic_trans"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-curvv-ev-2",
          "name": "Empowered X 55",
          "fuelType": "Electric",
          "engine": "Electric Motor, 55 kWh",
          "power": "167 PS / 215 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 1949000,
          "battery": "55 kWh",
          "mileage": {
            "value": "502 km (MIDC Part1+2)",
            "unit": "range"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "electric",
            "automatic_trans"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-curvv-ev-3",
          "name": "Empowered X 55 #DARK",
          "fuelType": "Electric",
          "engine": "Electric Motor, 55 kWh",
          "power": "167 PS / 215 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 1979000,
          "battery": "55 kWh",
          "mileage": {
            "value": "502 km (MIDC Part1+2)",
            "unit": "range"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "electric",
            "automatic_trans"
          ],
          "priceEstimated": true
        }
      ],
      "sourceNotes": "UPDATED Sep 2026: Tata now sells the Curvv EV ONLY in these three Series X (55 kWh) variants \u2014 the earlier 45 kWh line and the non-X trims (Creative 45, Accomplished 45/55, Empowered Plus 55 etc.) have been DISCONTINUED; CarDekho flags those SKUs as expired. Prices include Tata's September 2026 hike (was 16.99/19.19/19.49 L). 70 kW DC fast charging, 10-80% in ~40 min. Autocar's real-world test recorded ~345-365 km against the 502 km claim. Accomplished X gets dual 10.25-inch screens and rear-only ventilated seats; Empowered X adds a 12.3-inch screen, front+rear ventilated seats, 6-way power driver seat, JBL 9-speaker, 18-inch wheels, gesture tailgate and Level 2 ADAS. #DARK is an appearance pack only \u2014 no mechanical difference. NOTE: Tata does NOT offer BaaS on the Curvv EV. Dec 2026: Tata +0.5% avg (1 Dec 2026) applied as an ESTIMATE (company has not published a model-wise sheet); verify with a dealer quote.",
      "isElectric": true
    },
    {
      "id": "mg-windsor-ev",
      "brand": "MG",
      "model": "Windsor EV",
      "segment": "Compact SUV/CUV (Electric)",
      "bodyType": "Crossover",
      "seating": 5,
      "safety": {
        "agency": "Not crash-tested by Bharat NCAP or Global NCAP (as of Sep 2026)",
        "adultStars": null,
        "childStars": null,
        "testYear": null,
        "notes": "No official Bharat NCAP, Global NCAP or Euro NCAP rating published. India's best-selling EV, but its crash performance is genuinely unknown \u2014 weigh that."
      },
      "variants": [
        {
          "id": "mg-windsor-ev-1",
          "name": "Excite",
          "fuelType": "Electric",
          "engine": "Electric Motor, 38 kWh",
          "power": "136 PS / 200 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 1483000,
          "battery": "38 kWh",
          "mileage": {
            "value": "331 km (MIDC)",
            "unit": "range"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags",
            "electric",
            "automatic_trans",
            "baas"
          ],
          "baas": {
            "available": true,
            "ratePerKm": 3.5,
            "minKmPerMonth": 1500,
            "minKmPublished": true,
            "tenureYears": 5,
            "chargingCostPerKmExtra": 1.0,
            "financiers": "Bajaj Finance, Herofin Corp, Ecofy/Autovert, VidyutTech",
            "notes": "Rate is Rs 3.5/km with Bajaj Finance and VidyutTech; can rise to Rs 5.8/km for lower credit scores. The Pro (52.9 kWh) is quoted at Rs 4.5/km in some listings. The 1,500 km/month minimum applies with 3 of MG's 4 finance partners \u2014 VidyutTech alone offers true pay-per-use with NO minimum, which is the plan to ask for if you drive less than 1,500 km/month. Charging electricity (~Rs 1/km) is billed separately on top. Battery warranty: lifetime/unlimited km for the first owner, dropping to 8 yrs/1.6 lakh km for a second owner. The BaaS contract is NOT transferable on resale \u2014 a buyer must sign a fresh agreement or you must clear the battery dues first.",
            "exShowroomWithoutBattery": 999000
          },
          "priceEstimated": true
        },
        {
          "id": "mg-windsor-ev-2",
          "name": "Exclusive",
          "fuelType": "Electric",
          "engine": "Electric Motor, 38 kWh",
          "power": "136 PS / 200 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 1614000,
          "battery": "38 kWh",
          "mileage": {
            "value": "331 km (MIDC)",
            "unit": "range"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "electric",
            "automatic_trans",
            "baas"
          ],
          "baas": {
            "available": true,
            "ratePerKm": 3.5,
            "minKmPerMonth": 1500,
            "minKmPublished": true,
            "tenureYears": 5,
            "chargingCostPerKmExtra": 1.0,
            "financiers": "Bajaj Finance, Herofin Corp, Ecofy/Autovert, VidyutTech",
            "notes": "Rate is Rs 3.5/km with Bajaj Finance and VidyutTech; can rise to Rs 5.8/km for lower credit scores. The Pro (52.9 kWh) is quoted at Rs 4.5/km in some listings. The 1,500 km/month minimum applies with 3 of MG's 4 finance partners \u2014 VidyutTech alone offers true pay-per-use with NO minimum, which is the plan to ask for if you drive less than 1,500 km/month. Charging electricity (~Rs 1/km) is billed separately on top. Battery warranty: lifetime/unlimited km for the first owner, dropping to 8 yrs/1.6 lakh km for a second owner. The BaaS contract is NOT transferable on resale \u2014 a buyer must sign a fresh agreement or you must clear the battery dues first.",
            "exShowroomWithoutBattery": 1129000
          },
          "priceEstimated": true
        },
        {
          "id": "mg-windsor-ev-3",
          "name": "Essence",
          "fuelType": "Electric",
          "engine": "Electric Motor, 38 kWh",
          "power": "136 PS / 200 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 1715000,
          "battery": "38 kWh",
          "mileage": {
            "value": "331 km (MIDC)",
            "unit": "range"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "electric",
            "automatic_trans",
            "baas"
          ],
          "baas": {
            "available": true,
            "ratePerKm": 3.5,
            "minKmPerMonth": 1500,
            "minKmPublished": true,
            "tenureYears": 5,
            "chargingCostPerKmExtra": 1.0,
            "financiers": "Bajaj Finance, Herofin Corp, Ecofy/Autovert, VidyutTech",
            "notes": "Rate is Rs 3.5/km with Bajaj Finance and VidyutTech; can rise to Rs 5.8/km for lower credit scores. The Pro (52.9 kWh) is quoted at Rs 4.5/km in some listings. The 1,500 km/month minimum applies with 3 of MG's 4 finance partners \u2014 VidyutTech alone offers true pay-per-use with NO minimum, which is the plan to ask for if you drive less than 1,500 km/month. Charging electricity (~Rs 1/km) is billed separately on top. Battery warranty: lifetime/unlimited km for the first owner, dropping to 8 yrs/1.6 lakh km for a second owner. The BaaS contract is NOT transferable on resale \u2014 a buyer must sign a fresh agreement or you must clear the battery dues first.",
            "exShowroomWithoutBattery": 1229000
          },
          "priceEstimated": true
        },
        {
          "id": "mg-windsor-ev-4",
          "name": "Exclusive Pro",
          "fuelType": "Electric",
          "engine": "Electric Motor, 52.9 kWh",
          "power": "136 PS / 200 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 1806000,
          "battery": "52.9 kWh",
          "mileage": {
            "value": "449 km (MIDC)",
            "unit": "range"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "electric",
            "automatic_trans",
            "baas"
          ],
          "baas": {
            "available": true,
            "ratePerKm": 3.5,
            "minKmPerMonth": 1500,
            "minKmPublished": true,
            "tenureYears": 5,
            "chargingCostPerKmExtra": 1.0,
            "financiers": "Bajaj Finance, Herofin Corp, Ecofy/Autovert, VidyutTech",
            "notes": "Rate is Rs 3.5/km with Bajaj Finance and VidyutTech; can rise to Rs 5.8/km for lower credit scores. The Pro (52.9 kWh) is quoted at Rs 4.5/km in some listings. The 1,500 km/month minimum applies with 3 of MG's 4 finance partners \u2014 VidyutTech alone offers true pay-per-use with NO minimum, which is the plan to ask for if you drive less than 1,500 km/month. Charging electricity (~Rs 1/km) is billed separately on top. Battery warranty: lifetime/unlimited km for the first owner, dropping to 8 yrs/1.6 lakh km for a second owner. The BaaS contract is NOT transferable on resale \u2014 a buyer must sign a fresh agreement or you must clear the battery dues first.",
            "exShowroomWithoutBattery": 1225000
          },
          "priceEstimated": true
        },
        {
          "id": "mg-windsor-ev-5",
          "name": "Essence Pro",
          "fuelType": "Electric",
          "engine": "Electric Motor, 52.9 kWh",
          "power": "136 PS / 200 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 1917000,
          "battery": "52.9 kWh",
          "mileage": {
            "value": "449 km (MIDC)",
            "unit": "range"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "electric",
            "automatic_trans",
            "baas"
          ],
          "baas": {
            "available": true,
            "ratePerKm": 3.5,
            "minKmPerMonth": 1500,
            "minKmPublished": true,
            "tenureYears": 5,
            "chargingCostPerKmExtra": 1.0,
            "financiers": "Bajaj Finance, Herofin Corp, Ecofy/Autovert, VidyutTech",
            "notes": "Rate is Rs 3.5/km with Bajaj Finance and VidyutTech; can rise to Rs 5.8/km for lower credit scores. The Pro (52.9 kWh) is quoted at Rs 4.5/km in some listings. The 1,500 km/month minimum applies with 3 of MG's 4 finance partners \u2014 VidyutTech alone offers true pay-per-use with NO minimum, which is the plan to ask for if you drive less than 1,500 km/month. Charging electricity (~Rs 1/km) is billed separately on top. Battery warranty: lifetime/unlimited km for the first owner, dropping to 8 yrs/1.6 lakh km for a second owner. The BaaS contract is NOT transferable on resale \u2014 a buyer must sign a fresh agreement or you must clear the battery dues first.",
            "exShowroomWithoutBattery": 1290000
          },
          "priceEstimated": true
        }
      ],
      "sourceNotes": "CarDekho / MG Motor India variant list, Sep 2026. 'Pro' = the long-range 52.9 kWh pack, not a separate model. Dec 2026: no December revision announced; price is the Sep 2026 figure, not re-verified model-by-model. Dec 2026: scaled ~1% to match Autocar India's current min-max (estimate).",
      "isElectric": true,
      "baasSummary": {
        "available": true,
        "ratePerKm": 3.5,
        "minKmPerMonth": 1500,
        "minKmPublished": true,
        "tenureYears": 5,
        "chargingCostPerKmExtra": 1.0,
        "priceMap": {
          "Excite": 999000,
          "Exclusive": 1129000,
          "Essence": 1229000,
          "Exclusive Pro": 1225000,
          "Essence Pro": 1290000
        },
        "financiers": "Bajaj Finance, Herofin Corp, Ecofy/Autovert, VidyutTech",
        "notes": "Rate is Rs 3.5/km with Bajaj Finance and VidyutTech; can rise to Rs 5.8/km for lower credit scores. The Pro (52.9 kWh) is quoted at Rs 4.5/km in some listings. The 1,500 km/month minimum applies with 3 of MG's 4 finance partners \u2014 VidyutTech alone offers true pay-per-use with NO minimum, which is the plan to ask for if you drive less than 1,500 km/month. Charging electricity (~Rs 1/km) is billed separately on top. Battery warranty: lifetime/unlimited km for the first owner, dropping to 8 yrs/1.6 lakh km for a second owner. The BaaS contract is NOT transferable on resale \u2014 a buyer must sign a fresh agreement or you must clear the battery dues first."
      }
    },
    {
      "id": "mg-comet-ev",
      "brand": "MG",
      "model": "Comet EV",
      "segment": "Micro EV / City car (Electric)",
      "bodyType": "Hatchback (micro)",
      "seating": 4,
      "safety": {
        "agency": "Not crash-tested by Bharat NCAP or Global NCAP (as of Sep 2026)",
        "adultStars": null,
        "childStars": null,
        "testYear": null,
        "notes": "No official crash-test rating published. A 4-seat micro EV \u2014 treat highway use with caution regardless."
      },
      "variants": [
        {
          "id": "mg-comet-ev-1",
          "name": "Executive",
          "fuelType": "Electric",
          "engine": "Electric Motor, 17.3 kWh",
          "power": "42 PS / 110 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 789000,
          "battery": "17.3 kWh",
          "mileage": {
            "value": "230 km (MIDC)",
            "unit": "range"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags",
            "electric",
            "automatic_trans",
            "baas"
          ],
          "baas": {
            "available": true,
            "ratePerKm": 3.2,
            "minKmPerMonth": 1500,
            "minKmPublished": true,
            "tenureYears": 5,
            "financiers": "Bajaj Finance, Herofin Corp, Ecofy/Autovert, VidyutTech",
            "notes": "Rate was Rs 2.5/km at launch and has been revised up to about Rs 3.2/km. RTO tax, insurance and TCS are charged on the FULL vehicle value, not the reduced BaaS price. Buyback offered at 3/4/5 years at 40-60% of value. Includes 3 years roadside assistance, 3 free services and a portable charger.",
            "exShowroomWithoutBattery": 499000
          },
          "priceEstimated": true
        },
        {
          "id": "mg-comet-ev-2",
          "name": "Excite",
          "fuelType": "Electric",
          "engine": "Electric Motor, 17.3 kWh",
          "power": "41.4 PS / 110 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 901000,
          "battery": "17.3 kWh",
          "mileage": {
            "value": "230 km (MIDC)",
            "unit": "range"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "electric",
            "automatic_trans",
            "baas"
          ],
          "baas": {
            "available": true,
            "ratePerKm": 3.2,
            "minKmPerMonth": 1500,
            "minKmPublished": true,
            "tenureYears": 5,
            "financiers": "Bajaj Finance, Herofin Corp, Ecofy/Autovert, VidyutTech",
            "notes": "Rate was Rs 2.5/km at launch and has been revised up to about Rs 3.2/km. RTO tax, insurance and TCS are charged on the FULL vehicle value, not the reduced BaaS price. Buyback offered at 3/4/5 years at 40-60% of value. Includes 3 years roadside assistance, 3 free services and a portable charger.",
            "exShowroomWithoutBattery": 609000
          },
          "priceEstimated": true
        },
        {
          "id": "mg-comet-ev-3",
          "name": "Excite FC",
          "fuelType": "Electric",
          "engine": "Electric Motor, 17.4 kWh",
          "power": "41.4 PS / 110 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 928000,
          "battery": "17.4 kWh",
          "mileage": {
            "value": "230 km (MIDC)",
            "unit": "range"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "electric",
            "automatic_trans",
            "baas"
          ],
          "baas": {
            "available": true,
            "ratePerKm": 3.2,
            "minKmPerMonth": 1500,
            "minKmPublished": true,
            "tenureYears": 5,
            "financiers": "Bajaj Finance, Herofin Corp, Ecofy/Autovert, VidyutTech",
            "notes": "Rate was Rs 2.5/km at launch and has been revised up to about Rs 3.2/km. RTO tax, insurance and TCS are charged on the FULL vehicle value, not the reduced BaaS price. Buyback offered at 3/4/5 years at 40-60% of value. Includes 3 years roadside assistance, 3 free services and a portable charger.",
            "exShowroomWithoutBattery": 636000
          },
          "priceEstimated": true
        },
        {
          "id": "mg-comet-ev-4",
          "name": "Exclusive",
          "fuelType": "Electric",
          "engine": "Electric Motor, 17.3 kWh",
          "power": "41.4 PS / 110 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 992000,
          "battery": "17.3 kWh",
          "mileage": {
            "value": "230 km (MIDC)",
            "unit": "range"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "electric",
            "automatic_trans",
            "baas"
          ],
          "baas": {
            "available": true,
            "ratePerKm": 3.2,
            "minKmPerMonth": 1500,
            "minKmPublished": true,
            "tenureYears": 5,
            "financiers": "Bajaj Finance, Herofin Corp, Ecofy/Autovert, VidyutTech",
            "notes": "Rate was Rs 2.5/km at launch and has been revised up to about Rs 3.2/km. RTO tax, insurance and TCS are charged on the FULL vehicle value, not the reduced BaaS price. Buyback offered at 3/4/5 years at 40-60% of value. Includes 3 years roadside assistance, 3 free services and a portable charger.",
            "exShowroomWithoutBattery": 709000
          },
          "priceEstimated": true
        },
        {
          "id": "mg-comet-ev-5",
          "name": "Blackstorm Edition",
          "fuelType": "Electric",
          "engine": "Electric Motor, 17.4 kWh",
          "power": "42 PS / 110 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 1012000,
          "battery": "17.4 kWh",
          "mileage": {
            "value": "230 km (MIDC)",
            "unit": "range"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "electric",
            "automatic_trans",
            "baas"
          ],
          "baas": {
            "available": true,
            "ratePerKm": 3.2,
            "minKmPerMonth": 1500,
            "minKmPublished": true,
            "tenureYears": 5,
            "financiers": "Bajaj Finance, Herofin Corp, Ecofy/Autovert, VidyutTech",
            "notes": "Rate was Rs 2.5/km at launch and has been revised up to about Rs 3.2/km. RTO tax, insurance and TCS are charged on the FULL vehicle value, not the reduced BaaS price. Buyback offered at 3/4/5 years at 40-60% of value. Includes 3 years roadside assistance, 3 free services and a portable charger.",
            "exShowroomWithoutBattery": 736000
          },
          "priceEstimated": true
        },
        {
          "id": "mg-comet-ev-6",
          "name": "Exclusive FC",
          "fuelType": "Electric",
          "engine": "Electric Motor, 17.4 kWh",
          "power": "41.4 PS / 110 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 1019000,
          "battery": "17.4 kWh",
          "mileage": {
            "value": "230 km (MIDC)",
            "unit": "range"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "electric",
            "automatic_trans",
            "baas"
          ],
          "baas": {
            "available": true,
            "ratePerKm": 3.2,
            "minKmPerMonth": 1500,
            "minKmPublished": true,
            "tenureYears": 5,
            "financiers": "Bajaj Finance, Herofin Corp, Ecofy/Autovert, VidyutTech",
            "notes": "Rate was Rs 2.5/km at launch and has been revised up to about Rs 3.2/km. RTO tax, insurance and TCS are charged on the FULL vehicle value, not the reduced BaaS price. Buyback offered at 3/4/5 years at 40-60% of value. Includes 3 years roadside assistance, 3 free services and a portable charger.",
            "exShowroomWithoutBattery": 736000
          },
          "priceEstimated": true
        }
      ],
      "sourceNotes": "CarDekho, Sep 2026. 'FC' variants add 7.4 kW fast charging. Dec 2026: no December revision announced; price is the Sep 2026 figure, not re-verified model-by-model. Dec 2026: scaled ~1% to match Autocar India's current min-max (estimate).",
      "isElectric": true,
      "baasSummary": {
        "available": true,
        "ratePerKm": 3.2,
        "minKmPerMonth": 1500,
        "minKmPublished": true,
        "tenureYears": 5,
        "priceMap": {
          "Executive": 499000,
          "Excite": 609000,
          "Excite FC": 636000,
          "Exclusive": 709000,
          "Blackstorm Edition": 736000,
          "Exclusive FC": 736000
        },
        "financiers": "Bajaj Finance, Herofin Corp, Ecofy/Autovert, VidyutTech",
        "notes": "Rate was Rs 2.5/km at launch and has been revised up to about Rs 3.2/km. RTO tax, insurance and TCS are charged on the FULL vehicle value, not the reduced BaaS price. Buyback offered at 3/4/5 years at 40-60% of value. Includes 3 years roadside assistance, 3 free services and a portable charger."
      }
    },
    {
      "id": "mg-zs-ev",
      "brand": "MG",
      "model": "ZS EV",
      "segment": "Compact SUV (Electric)",
      "bodyType": "SUV",
      "seating": 5,
      "safety": {
        "agency": "Not crash-tested by Bharat NCAP",
        "adultStars": null,
        "childStars": null,
        "testYear": null,
        "notes": "No Bharat NCAP rating. The international-spec ZS EV holds a Euro NCAP 5-star rating (Adult 90%, Child 85%), but that predates the current India-spec facelift and is not directly comparable."
      },
      "variants": [
        {
          "id": "mg-zs-ev-1",
          "name": "Executive",
          "fuelType": "Electric",
          "engine": "Electric Motor, 50.3 kWh",
          "power": "174 PS / 280 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 1799000,
          "battery": "50.3 kWh",
          "mileage": {
            "value": "461 km (MIDC)",
            "unit": "range"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags",
            "electric",
            "automatic_trans",
            "baas"
          ],
          "baas": {
            "available": true,
            "ratePerKm": 4.5,
            "minKmPerMonth": 1500,
            "minKmPublished": false,
            "tenureYears": 5,
            "exShowroomWithoutBattery": 1399000,
            "financiers": "Bajaj Finance, Herofin Corp, Ecofy/Autovert, VidyutTech",
            "notes": "MG has NOT published a ZS-EV-specific minimum-km figure. The app assumes 1,500 km/month by analogy with MG's Windsor and Comet programmes \u2014 CONFIRM THIS WITH THE DEALER, it materially changes the monthly cost. Charging electricity is billed separately."
          }
        },
        {
          "id": "mg-zs-ev-2",
          "name": "Excite Pro",
          "fuelType": "Electric",
          "engine": "Electric Motor, 50.3 kWh",
          "power": "174 PS / 280 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 1875000,
          "battery": "50.3 kWh",
          "mileage": {
            "value": "461 km (MIDC)",
            "unit": "range"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "electric",
            "automatic_trans",
            "baas"
          ],
          "baas": {
            "available": true,
            "ratePerKm": 4.5,
            "minKmPerMonth": 1500,
            "minKmPublished": false,
            "tenureYears": 5,
            "exShowroomWithoutBattery": 1399000,
            "financiers": "Bajaj Finance, Herofin Corp, Ecofy/Autovert, VidyutTech",
            "notes": "MG has NOT published a ZS-EV-specific minimum-km figure. The app assumes 1,500 km/month by analogy with MG's Windsor and Comet programmes \u2014 CONFIRM THIS WITH THE DEALER, it materially changes the monthly cost. Charging electricity is billed separately."
          }
        },
        {
          "id": "mg-zs-ev-3",
          "name": "Exclusive Plus",
          "fuelType": "Electric",
          "engine": "Electric Motor, 50.3 kWh",
          "power": "174 PS / 280 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 1975000,
          "battery": "50.3 kWh",
          "mileage": {
            "value": "461 km (MIDC)",
            "unit": "range"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "electric",
            "automatic_trans",
            "baas"
          ],
          "baas": {
            "available": true,
            "ratePerKm": 4.5,
            "minKmPerMonth": 1500,
            "minKmPublished": false,
            "tenureYears": 5,
            "exShowroomWithoutBattery": 1399000,
            "financiers": "Bajaj Finance, Herofin Corp, Ecofy/Autovert, VidyutTech",
            "notes": "MG has NOT published a ZS-EV-specific minimum-km figure. The app assumes 1,500 km/month by analogy with MG's Windsor and Comet programmes \u2014 CONFIRM THIS WITH THE DEALER, it materially changes the monthly cost. Charging electricity is billed separately."
          }
        },
        {
          "id": "mg-zs-ev-4",
          "name": "Essence",
          "fuelType": "Electric",
          "engine": "Electric Motor, 50.3 kWh",
          "power": "174 PS / 280 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 2075000,
          "battery": "50.3 kWh",
          "mileage": {
            "value": "461 km (MIDC)",
            "unit": "range"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "electric",
            "automatic_trans",
            "baas"
          ],
          "baas": {
            "available": true,
            "ratePerKm": 4.5,
            "minKmPerMonth": 1500,
            "minKmPublished": false,
            "tenureYears": 5,
            "exShowroomWithoutBattery": 1399000,
            "financiers": "Bajaj Finance, Herofin Corp, Ecofy/Autovert, VidyutTech",
            "notes": "MG has NOT published a ZS-EV-specific minimum-km figure. The app assumes 1,500 km/month by analogy with MG's Windsor and Comet programmes \u2014 CONFIRM THIS WITH THE DEALER, it materially changes the monthly cost. Charging electricity is billed separately."
          }
        }
      ],
      "sourceNotes": "CarDekho, Sep 2026. Dec 2026: no December revision announced; price is the Sep 2026 figure, not re-verified model-by-model.",
      "isElectric": true,
      "baasSummary": {
        "available": true,
        "ratePerKm": 4.5,
        "minKmPerMonth": 1500,
        "minKmPublished": false,
        "tenureYears": 5,
        "exShowroomWithoutBattery": 1399000,
        "financiers": "Bajaj Finance, Herofin Corp, Ecofy/Autovert, VidyutTech",
        "notes": "MG has NOT published a ZS-EV-specific minimum-km figure. The app assumes 1,500 km/month by analogy with MG's Windsor and Comet programmes \u2014 CONFIRM THIS WITH THE DEALER, it materially changes the monthly cost. Charging electricity is billed separately."
      }
    },
    {
      "id": "mahindra-be6",
      "brand": "Mahindra",
      "model": "BE 6",
      "segment": "Midsize Coupe SUV (Electric)",
      "bodyType": "Coupe-SUV",
      "seating": 5,
      "safety": {
        "agency": "Bharat NCAP",
        "adultStars": 5,
        "childStars": 5,
        "testYear": 2025,
        "notes": "5-star Bharat NCAP \u2014 Adult 31.97/32, Child 45/49. Among the highest-scoring cars ever tested in India."
      },
      "variants": [
        {
          "id": "mahindra-be6-1",
          "name": "SPORTEQ One 59 kWh",
          "fuelType": "Electric",
          "engine": "Electric Motor, 59 kWh",
          "power": "228 PS / 380 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 1945000,
          "battery": "59 kWh",
          "mileage": {
            "value": "548 km",
            "unit": "range"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags",
            "electric",
            "automatic_trans",
            "baas"
          ],
          "baas": {
            "available": true,
            "ratePerKm": 3.75,
            "minKmPerMonth": 1800,
            "minKmPublished": false,
            "tenureYears": 5,
            "exShowroomWithoutBattery": 1145000,
            "fixedMonthlyEmi": 6975,
            "financiers": "Mahindra Finance dual-financing (twin-EMI)",
            "notes": "IMPORTANT \u2014 Mahindra's BaaS is NOT a true pay-per-km scheme. It is a twin-EMI structure: a fixed battery EMI starting at Rs 6,975/month. The 'Rs 3.75/km' figure is back-calculated by Mahindra assuming 60 km/day (about 1,800 km/month) \u2014 it is not a meter you're billed on. So driving LESS does not reduce your battery payment. No minimum-km rule is published because the payment is fixed either way. Prices exclude charger, road tax, insurance and TCS. Personal use only \u2014 commercial buyers excluded. Battery warranty terms under BaaS not published."
          }
        },
        {
          "id": "mahindra-be6-2",
          "name": "SPORTEQ Two 59 kWh",
          "fuelType": "Electric",
          "engine": "Electric Motor, 59 kWh",
          "power": "228 PS / 380 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 2095000,
          "battery": "59 kWh",
          "mileage": {
            "value": "548 km",
            "unit": "range"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "electric",
            "automatic_trans",
            "baas"
          ],
          "baas": {
            "available": true,
            "ratePerKm": 3.75,
            "minKmPerMonth": 1800,
            "minKmPublished": false,
            "tenureYears": 5,
            "exShowroomWithoutBattery": 1145000,
            "fixedMonthlyEmi": 6975,
            "financiers": "Mahindra Finance dual-financing (twin-EMI)",
            "notes": "IMPORTANT \u2014 Mahindra's BaaS is NOT a true pay-per-km scheme. It is a twin-EMI structure: a fixed battery EMI starting at Rs 6,975/month. The 'Rs 3.75/km' figure is back-calculated by Mahindra assuming 60 km/day (about 1,800 km/month) \u2014 it is not a meter you're billed on. So driving LESS does not reduce your battery payment. No minimum-km rule is published because the payment is fixed either way. Prices exclude charger, road tax, insurance and TCS. Personal use only \u2014 commercial buyers excluded. Battery warranty terms under BaaS not published."
          }
        },
        {
          "id": "mahindra-be6-3",
          "name": "SPORTEQ Three 59 kWh",
          "fuelType": "Electric",
          "engine": "Electric Motor, 59 kWh",
          "power": "228 PS / 380 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 2195000,
          "battery": "59 kWh",
          "mileage": {
            "value": "548 km",
            "unit": "range"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "electric",
            "automatic_trans",
            "baas"
          ],
          "baas": {
            "available": true,
            "ratePerKm": 3.75,
            "minKmPerMonth": 1800,
            "minKmPublished": false,
            "tenureYears": 5,
            "exShowroomWithoutBattery": 1145000,
            "fixedMonthlyEmi": 6975,
            "financiers": "Mahindra Finance dual-financing (twin-EMI)",
            "notes": "IMPORTANT \u2014 Mahindra's BaaS is NOT a true pay-per-km scheme. It is a twin-EMI structure: a fixed battery EMI starting at Rs 6,975/month. The 'Rs 3.75/km' figure is back-calculated by Mahindra assuming 60 km/day (about 1,800 km/month) \u2014 it is not a meter you're billed on. So driving LESS does not reduce your battery payment. No minimum-km rule is published because the payment is fixed either way. Prices exclude charger, road tax, insurance and TCS. Personal use only \u2014 commercial buyers excluded. Battery warranty terms under BaaS not published."
          }
        },
        {
          "id": "mahindra-be6-4",
          "name": "SPORTEQ Three 70 kWh",
          "fuelType": "Electric",
          "engine": "Electric Motor, 70 kWh",
          "power": "241 PS / 380 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 2295000,
          "battery": "70 kWh",
          "mileage": {
            "value": "651 km",
            "unit": "range"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "electric",
            "automatic_trans",
            "baas"
          ],
          "baas": {
            "available": true,
            "ratePerKm": 3.75,
            "minKmPerMonth": 1800,
            "minKmPublished": false,
            "tenureYears": 5,
            "exShowroomWithoutBattery": 1145000,
            "fixedMonthlyEmi": 6975,
            "financiers": "Mahindra Finance dual-financing (twin-EMI)",
            "notes": "IMPORTANT \u2014 Mahindra's BaaS is NOT a true pay-per-km scheme. It is a twin-EMI structure: a fixed battery EMI starting at Rs 6,975/month. The 'Rs 3.75/km' figure is back-calculated by Mahindra assuming 60 km/day (about 1,800 km/month) \u2014 it is not a meter you're billed on. So driving LESS does not reduce your battery payment. No minimum-km rule is published because the payment is fixed either way. Prices exclude charger, road tax, insurance and TCS. Personal use only \u2014 commercial buyers excluded. Battery warranty terms under BaaS not published."
          }
        },
        {
          "id": "mahindra-be6-5",
          "name": "SPORTEQ Three Plus 70 kWh",
          "fuelType": "Electric",
          "engine": "Electric Motor, 70 kWh",
          "power": "241 PS / 380 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 2395000,
          "battery": "70 kWh",
          "mileage": {
            "value": "651 km",
            "unit": "range"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "electric",
            "automatic_trans",
            "baas"
          ],
          "baas": {
            "available": true,
            "ratePerKm": 3.75,
            "minKmPerMonth": 1800,
            "minKmPublished": false,
            "tenureYears": 5,
            "exShowroomWithoutBattery": 1145000,
            "fixedMonthlyEmi": 6975,
            "financiers": "Mahindra Finance dual-financing (twin-EMI)",
            "notes": "IMPORTANT \u2014 Mahindra's BaaS is NOT a true pay-per-km scheme. It is a twin-EMI structure: a fixed battery EMI starting at Rs 6,975/month. The 'Rs 3.75/km' figure is back-calculated by Mahindra assuming 60 km/day (about 1,800 km/month) \u2014 it is not a meter you're billed on. So driving LESS does not reduce your battery payment. No minimum-km rule is published because the payment is fixed either way. Prices exclude charger, road tax, insurance and TCS. Personal use only \u2014 commercial buyers excluded. Battery warranty terms under BaaS not published."
          }
        },
        {
          "id": "mahindra-be6-6",
          "name": "FE 79 kWh",
          "fuelType": "Electric",
          "engine": "Electric Motor, 79 kWh",
          "power": "282 PS / 380 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 2445000,
          "battery": "79 kWh",
          "mileage": {
            "value": "683 km",
            "unit": "range"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "electric",
            "automatic_trans",
            "baas"
          ],
          "baas": {
            "available": true,
            "ratePerKm": 3.75,
            "minKmPerMonth": 1800,
            "minKmPublished": false,
            "tenureYears": 5,
            "exShowroomWithoutBattery": 1145000,
            "fixedMonthlyEmi": 6975,
            "financiers": "Mahindra Finance dual-financing (twin-EMI)",
            "notes": "IMPORTANT \u2014 Mahindra's BaaS is NOT a true pay-per-km scheme. It is a twin-EMI structure: a fixed battery EMI starting at Rs 6,975/month. The 'Rs 3.75/km' figure is back-calculated by Mahindra assuming 60 km/day (about 1,800 km/month) \u2014 it is not a meter you're billed on. So driving LESS does not reduce your battery payment. No minimum-km rule is published because the payment is fixed either way. Prices exclude charger, road tax, insurance and TCS. Personal use only \u2014 commercial buyers excluded. Battery warranty terms under BaaS not published."
          }
        },
        {
          "id": "mahindra-be6-7",
          "name": "SPORTEQ Three Plus 79 kWh",
          "fuelType": "Electric",
          "engine": "Electric Motor, 79 kWh",
          "power": "282 PS / 380 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 2495000,
          "battery": "79 kWh",
          "mileage": {
            "value": "683 km",
            "unit": "range"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "electric",
            "automatic_trans",
            "baas"
          ],
          "baas": {
            "available": true,
            "ratePerKm": 3.75,
            "minKmPerMonth": 1800,
            "minKmPublished": false,
            "tenureYears": 5,
            "exShowroomWithoutBattery": 1145000,
            "fixedMonthlyEmi": 6975,
            "financiers": "Mahindra Finance dual-financing (twin-EMI)",
            "notes": "IMPORTANT \u2014 Mahindra's BaaS is NOT a true pay-per-km scheme. It is a twin-EMI structure: a fixed battery EMI starting at Rs 6,975/month. The 'Rs 3.75/km' figure is back-calculated by Mahindra assuming 60 km/day (about 1,800 km/month) \u2014 it is not a meter you're billed on. So driving LESS does not reduce your battery payment. No minimum-km rule is published because the payment is fixed either way. Prices exclude charger, road tax, insurance and TCS. Personal use only \u2014 commercial buyers excluded. Battery warranty terms under BaaS not published."
          }
        },
        {
          "id": "mahindra-be6-8",
          "name": "FE Four 79 kWh",
          "fuelType": "Electric",
          "engine": "Electric Motor, 79 kWh",
          "power": "282 PS / 380 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 2695000,
          "battery": "79 kWh",
          "mileage": {
            "value": "683 km",
            "unit": "range"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "electric",
            "automatic_trans",
            "baas"
          ],
          "baas": {
            "available": true,
            "ratePerKm": 3.75,
            "minKmPerMonth": 1800,
            "minKmPublished": false,
            "tenureYears": 5,
            "exShowroomWithoutBattery": 1145000,
            "fixedMonthlyEmi": 6975,
            "financiers": "Mahindra Finance dual-financing (twin-EMI)",
            "notes": "IMPORTANT \u2014 Mahindra's BaaS is NOT a true pay-per-km scheme. It is a twin-EMI structure: a fixed battery EMI starting at Rs 6,975/month. The 'Rs 3.75/km' figure is back-calculated by Mahindra assuming 60 km/day (about 1,800 km/month) \u2014 it is not a meter you're billed on. So driving LESS does not reduce your battery payment. No minimum-km rule is published because the payment is fixed either way. Prices exclude charger, road tax, insurance and TCS. Personal use only \u2014 commercial buyers excluded. Battery warranty terms under BaaS not published."
          }
        },
        {
          "id": "mahindra-be6-9",
          "name": "SPORTEQ Four 79 kWh",
          "fuelType": "Electric",
          "engine": "Electric Motor, 79 kWh",
          "power": "282 PS / 380 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 2695000,
          "battery": "79 kWh",
          "mileage": {
            "value": "683 km",
            "unit": "range"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "electric",
            "automatic_trans",
            "baas"
          ],
          "baas": {
            "available": true,
            "ratePerKm": 3.75,
            "minKmPerMonth": 1800,
            "minKmPublished": false,
            "tenureYears": 5,
            "exShowroomWithoutBattery": 1145000,
            "fixedMonthlyEmi": 6975,
            "financiers": "Mahindra Finance dual-financing (twin-EMI)",
            "notes": "IMPORTANT \u2014 Mahindra's BaaS is NOT a true pay-per-km scheme. It is a twin-EMI structure: a fixed battery EMI starting at Rs 6,975/month. The 'Rs 3.75/km' figure is back-calculated by Mahindra assuming 60 km/day (about 1,800 km/month) \u2014 it is not a meter you're billed on. So driving LESS does not reduce your battery payment. No minimum-km rule is published because the payment is fixed either way. Prices exclude charger, road tax, insurance and TCS. Personal use only \u2014 commercial buyers excluded. Battery warranty terms under BaaS not published."
          }
        }
      ],
      "sourceNotes": "CarDekho + Mahindra, Sep 2026. Claimed range is ARAI/MIDC; real-world reported at roughly 400-500 km. Dec 2026: no December revision announced; price is the Sep 2026 figure, not re-verified model-by-model.",
      "isElectric": true,
      "baasSummary": {
        "available": true,
        "ratePerKm": 3.75,
        "minKmPerMonth": 1800,
        "minKmPublished": false,
        "tenureYears": 5,
        "exShowroomWithoutBattery": 1145000,
        "fixedMonthlyEmi": 6975,
        "financiers": "Mahindra Finance dual-financing (twin-EMI)",
        "notes": "IMPORTANT \u2014 Mahindra's BaaS is NOT a true pay-per-km scheme. It is a twin-EMI structure: a fixed battery EMI starting at Rs 6,975/month. The 'Rs 3.75/km' figure is back-calculated by Mahindra assuming 60 km/day (about 1,800 km/month) \u2014 it is not a meter you're billed on. So driving LESS does not reduce your battery payment. No minimum-km rule is published because the payment is fixed either way. Prices exclude charger, road tax, insurance and TCS. Personal use only \u2014 commercial buyers excluded. Battery warranty terms under BaaS not published."
      }
    },
    {
      "id": "mahindra-xev9e",
      "brand": "Mahindra",
      "model": "XEV 9e",
      "segment": "Midsize Coupe SUV (Electric)",
      "bodyType": "Coupe-SUV",
      "seating": 5,
      "safety": {
        "agency": "Bharat NCAP",
        "adultStars": 5,
        "childStars": 5,
        "testYear": 2025,
        "notes": "5-star Bharat NCAP with a perfect 32.00/32 adult occupant score \u2014 the highest adult score recorded in India. Child 45/49."
      },
      "variants": [
        {
          "id": "mahindra-xev9e-1",
          "name": "Pack One 59 kWh",
          "fuelType": "Electric",
          "engine": "Electric Motor, 59 kWh",
          "power": "228 PS / 380 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 2190000,
          "battery": "59 kWh",
          "mileage": {
            "value": "542 km",
            "unit": "range"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags",
            "electric",
            "automatic_trans",
            "baas"
          ],
          "baas": {
            "available": true,
            "ratePerKm": 3.75,
            "minKmPerMonth": 1800,
            "minKmPublished": false,
            "tenureYears": 5,
            "exShowroomWithoutBattery": 1390000,
            "fixedMonthlyEmi": 6975,
            "financiers": "Mahindra Finance dual-financing (twin-EMI)",
            "notes": "Same twin-EMI structure as the BE 6 \u2014 a FIXED battery EMI from Rs 6,975/month, not a per-km meter. The Rs 3.75/km is Mahindra's own back-calculation at 60 km/day. Driving less does not lower the payment. Rs 8 lakh comes off the upfront price. Excludes charger, road tax, insurance, TCS. Personal use only."
          }
        },
        {
          "id": "mahindra-xev9e-2",
          "name": "Pack One 59 kWh (7.2kW charger)",
          "fuelType": "Electric",
          "engine": "Electric Motor, 59 kWh",
          "power": "228 PS / 380 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 2240000,
          "battery": "59 kWh",
          "mileage": {
            "value": "542 km",
            "unit": "range"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags",
            "electric",
            "automatic_trans",
            "baas"
          ],
          "baas": {
            "available": true,
            "ratePerKm": 3.75,
            "minKmPerMonth": 1800,
            "minKmPublished": false,
            "tenureYears": 5,
            "exShowroomWithoutBattery": 1390000,
            "fixedMonthlyEmi": 6975,
            "financiers": "Mahindra Finance dual-financing (twin-EMI)",
            "notes": "Same twin-EMI structure as the BE 6 \u2014 a FIXED battery EMI from Rs 6,975/month, not a per-km meter. The Rs 3.75/km is Mahindra's own back-calculation at 60 km/day. Driving less does not lower the payment. Rs 8 lakh comes off the upfront price. Excludes charger, road tax, insurance, TCS. Personal use only."
          }
        },
        {
          "id": "mahindra-xev9e-3",
          "name": "Pack Two 59 kWh",
          "fuelType": "Electric",
          "engine": "Electric Motor, 59 kWh",
          "power": "228 PS / 380 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 2490000,
          "battery": "59 kWh",
          "mileage": {
            "value": "542 km",
            "unit": "range"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "electric",
            "automatic_trans",
            "baas"
          ],
          "baas": {
            "available": true,
            "ratePerKm": 3.75,
            "minKmPerMonth": 1800,
            "minKmPublished": false,
            "tenureYears": 5,
            "exShowroomWithoutBattery": 1390000,
            "fixedMonthlyEmi": 6975,
            "financiers": "Mahindra Finance dual-financing (twin-EMI)",
            "notes": "Same twin-EMI structure as the BE 6 \u2014 a FIXED battery EMI from Rs 6,975/month, not a per-km meter. The Rs 3.75/km is Mahindra's own back-calculation at 60 km/day. Driving less does not lower the payment. Rs 8 lakh comes off the upfront price. Excludes charger, road tax, insurance, TCS. Personal use only."
          }
        },
        {
          "id": "mahindra-xev9e-4",
          "name": "Pack Two 59 kWh (7.2kW charger)",
          "fuelType": "Electric",
          "engine": "Electric Motor, 59 kWh",
          "power": "228 PS / 380 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 2540000,
          "battery": "59 kWh",
          "mileage": {
            "value": "542 km",
            "unit": "range"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "electric",
            "automatic_trans",
            "baas"
          ],
          "baas": {
            "available": true,
            "ratePerKm": 3.75,
            "minKmPerMonth": 1800,
            "minKmPublished": false,
            "tenureYears": 5,
            "exShowroomWithoutBattery": 1390000,
            "fixedMonthlyEmi": 6975,
            "financiers": "Mahindra Finance dual-financing (twin-EMI)",
            "notes": "Same twin-EMI structure as the BE 6 \u2014 a FIXED battery EMI from Rs 6,975/month, not a per-km meter. The Rs 3.75/km is Mahindra's own back-calculation at 60 km/day. Driving less does not lower the payment. Rs 8 lakh comes off the upfront price. Excludes charger, road tax, insurance, TCS. Personal use only."
          }
        },
        {
          "id": "mahindra-xev9e-5",
          "name": "Pack Two 79 kWh",
          "fuelType": "Electric",
          "engine": "Electric Motor, 79 kWh",
          "power": "282 PS / 380 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 2650000,
          "battery": "79 kWh",
          "mileage": {
            "value": "656 km",
            "unit": "range"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "electric",
            "automatic_trans",
            "baas"
          ],
          "baas": {
            "available": true,
            "ratePerKm": 3.75,
            "minKmPerMonth": 1800,
            "minKmPublished": false,
            "tenureYears": 5,
            "exShowroomWithoutBattery": 1390000,
            "fixedMonthlyEmi": 6975,
            "financiers": "Mahindra Finance dual-financing (twin-EMI)",
            "notes": "Same twin-EMI structure as the BE 6 \u2014 a FIXED battery EMI from Rs 6,975/month, not a per-km meter. The Rs 3.75/km is Mahindra's own back-calculation at 60 km/day. Driving less does not lower the payment. Rs 8 lakh comes off the upfront price. Excludes charger, road tax, insurance, TCS. Personal use only."
          }
        },
        {
          "id": "mahindra-xev9e-6",
          "name": "Pack Two 79 kWh (7.2kW charger)",
          "fuelType": "Electric",
          "engine": "Electric Motor, 79 kWh",
          "power": "282 PS / 380 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 2700000,
          "battery": "79 kWh",
          "mileage": {
            "value": "656 km",
            "unit": "range"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "electric",
            "automatic_trans",
            "baas"
          ],
          "baas": {
            "available": true,
            "ratePerKm": 3.75,
            "minKmPerMonth": 1800,
            "minKmPublished": false,
            "tenureYears": 5,
            "exShowroomWithoutBattery": 1390000,
            "fixedMonthlyEmi": 6975,
            "financiers": "Mahindra Finance dual-financing (twin-EMI)",
            "notes": "Same twin-EMI structure as the BE 6 \u2014 a FIXED battery EMI from Rs 6,975/month, not a per-km meter. The Rs 3.75/km is Mahindra's own back-calculation at 60 km/day. Driving less does not lower the payment. Rs 8 lakh comes off the upfront price. Excludes charger, road tax, insurance, TCS. Personal use only."
          }
        },
        {
          "id": "mahindra-xev9e-7",
          "name": "Pack Three Select 59 kWh",
          "fuelType": "Electric",
          "engine": "Electric Motor, 59 kWh",
          "power": "228 PS / 380 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 2790000,
          "battery": "59 kWh",
          "mileage": {
            "value": "542 km",
            "unit": "range"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "electric",
            "automatic_trans",
            "baas"
          ],
          "baas": {
            "available": true,
            "ratePerKm": 3.75,
            "minKmPerMonth": 1800,
            "minKmPublished": false,
            "tenureYears": 5,
            "exShowroomWithoutBattery": 1390000,
            "fixedMonthlyEmi": 6975,
            "financiers": "Mahindra Finance dual-financing (twin-EMI)",
            "notes": "Same twin-EMI structure as the BE 6 \u2014 a FIXED battery EMI from Rs 6,975/month, not a per-km meter. The Rs 3.75/km is Mahindra's own back-calculation at 60 km/day. Driving less does not lower the payment. Rs 8 lakh comes off the upfront price. Excludes charger, road tax, insurance, TCS. Personal use only."
          }
        },
        {
          "id": "mahindra-xev9e-8",
          "name": "Cineluxe Edition 79 kWh",
          "fuelType": "Electric",
          "engine": "Electric Motor, 79 kWh",
          "power": "282 PS / 380 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 2935000,
          "battery": "79 kWh",
          "mileage": {
            "value": "656 km",
            "unit": "range"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "electric",
            "automatic_trans",
            "baas"
          ],
          "baas": {
            "available": true,
            "ratePerKm": 3.75,
            "minKmPerMonth": 1800,
            "minKmPublished": false,
            "tenureYears": 5,
            "exShowroomWithoutBattery": 1390000,
            "fixedMonthlyEmi": 6975,
            "financiers": "Mahindra Finance dual-financing (twin-EMI)",
            "notes": "Same twin-EMI structure as the BE 6 \u2014 a FIXED battery EMI from Rs 6,975/month, not a per-km meter. The Rs 3.75/km is Mahindra's own back-calculation at 60 km/day. Driving less does not lower the payment. Rs 8 lakh comes off the upfront price. Excludes charger, road tax, insurance, TCS. Personal use only."
          }
        },
        {
          "id": "mahindra-xev9e-9",
          "name": "Pack Three 79 kWh",
          "fuelType": "Electric",
          "engine": "Electric Motor, 79 kWh",
          "power": "282 PS / 380 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 3050000,
          "battery": "79 kWh",
          "mileage": {
            "value": "656 km",
            "unit": "range"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "electric",
            "automatic_trans",
            "baas"
          ],
          "baas": {
            "available": true,
            "ratePerKm": 3.75,
            "minKmPerMonth": 1800,
            "minKmPublished": false,
            "tenureYears": 5,
            "exShowroomWithoutBattery": 1390000,
            "fixedMonthlyEmi": 6975,
            "financiers": "Mahindra Finance dual-financing (twin-EMI)",
            "notes": "Same twin-EMI structure as the BE 6 \u2014 a FIXED battery EMI from Rs 6,975/month, not a per-km meter. The Rs 3.75/km is Mahindra's own back-calculation at 60 km/day. Driving less does not lower the payment. Rs 8 lakh comes off the upfront price. Excludes charger, road tax, insurance, TCS. Personal use only."
          }
        },
        {
          "id": "mahindra-xev9e-10",
          "name": "Pack Three 79 kWh (11.2kW charger)",
          "fuelType": "Electric",
          "engine": "Electric Motor, 79 kWh",
          "power": "282 PS / 380 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 3125000,
          "battery": "79 kWh",
          "mileage": {
            "value": "656 km",
            "unit": "range"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "electric",
            "automatic_trans",
            "baas"
          ],
          "baas": {
            "available": true,
            "ratePerKm": 3.75,
            "minKmPerMonth": 1800,
            "minKmPublished": false,
            "tenureYears": 5,
            "exShowroomWithoutBattery": 1390000,
            "fixedMonthlyEmi": 6975,
            "financiers": "Mahindra Finance dual-financing (twin-EMI)",
            "notes": "Same twin-EMI structure as the BE 6 \u2014 a FIXED battery EMI from Rs 6,975/month, not a per-km meter. The Rs 3.75/km is Mahindra's own back-calculation at 60 km/day. Driving less does not lower the payment. Rs 8 lakh comes off the upfront price. Excludes charger, road tax, insurance, TCS. Personal use only."
          }
        }
      ],
      "sourceNotes": "CarDekho + Mahindra, Sep 2026. Dec 2026: no December revision announced; price is the Sep 2026 figure, not re-verified model-by-model.",
      "isElectric": true,
      "baasSummary": {
        "available": true,
        "ratePerKm": 3.75,
        "minKmPerMonth": 1800,
        "minKmPublished": false,
        "tenureYears": 5,
        "exShowroomWithoutBattery": 1390000,
        "fixedMonthlyEmi": 6975,
        "financiers": "Mahindra Finance dual-financing (twin-EMI)",
        "notes": "Same twin-EMI structure as the BE 6 \u2014 a FIXED battery EMI from Rs 6,975/month, not a per-km meter. The Rs 3.75/km is Mahindra's own back-calculation at 60 km/day. Driving less does not lower the payment. Rs 8 lakh comes off the upfront price. Excludes charger, road tax, insurance, TCS. Personal use only."
      }
    },
    {
      "id": "hyundai-creta-ev",
      "brand": "Hyundai",
      "model": "Creta Electric",
      "segment": "Midsize SUV (Electric)",
      "bodyType": "SUV",
      "seating": 5,
      "safety": {
        "agency": "Not crash-tested by Bharat NCAP (as of Sep 2026)",
        "adultStars": null,
        "childStars": null,
        "testYear": null,
        "notes": "The Creta Electric has NOT been Bharat NCAP tested. The petrol/diesel Creta's separate NCAP history does not carry over to the EV \u2014 different weight, structure and crash behaviour."
      },
      "variants": [
        {
          "id": "hyundai-creta-ev-1",
          "name": "Executive 42",
          "fuelType": "Electric",
          "engine": "Electric Motor, 42 kWh",
          "power": "135 PS / 200 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 1811000,
          "battery": "42 kWh",
          "mileage": {
            "value": "420 km (MIDC)",
            "unit": "range"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags",
            "electric",
            "automatic_trans",
            "baas"
          ],
          "baas": {
            "available": true,
            "ratePerKm": 3.9,
            "minKmPerMonth": 1500,
            "minKmPublished": false,
            "tenureYears": 8,
            "exShowroomWithoutBattery": 1099000,
            "financiers": "Hyundai-tied lenders",
            "notes": "Hyundai has NOT published a minimum-km figure \u2014 the app assumes 1,500 km/month, CONFIRM WITH THE DEALER. Rates vary with CIBIL score and monthly usage. Loan tenure available up to 96 months (8 years) \u2014 be careful, that is a very long time to be paying for a battery. BaaS entry pricing is tied to the 42 kWh Executive; whether the 51.4 kWh long-range variants are BaaS-eligible is not published. Battery warranty 8 years / 1,60,000 km."
          },
          "priceEstimated": true
        },
        {
          "id": "hyundai-creta-ev-2",
          "name": "Executive Tech 42",
          "fuelType": "Electric",
          "engine": "Electric Motor, 42 kWh",
          "power": "135 PS / 200 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 1908000,
          "battery": "42 kWh",
          "mileage": {
            "value": "420 km (MIDC)",
            "unit": "range"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags",
            "electric",
            "automatic_trans",
            "baas"
          ],
          "baas": {
            "available": true,
            "ratePerKm": 3.9,
            "minKmPerMonth": 1500,
            "minKmPublished": false,
            "tenureYears": 8,
            "exShowroomWithoutBattery": 1099000,
            "financiers": "Hyundai-tied lenders",
            "notes": "Hyundai has NOT published a minimum-km figure \u2014 the app assumes 1,500 km/month, CONFIRM WITH THE DEALER. Rates vary with CIBIL score and monthly usage. Loan tenure available up to 96 months (8 years) \u2014 be careful, that is a very long time to be paying for a battery. BaaS entry pricing is tied to the 42 kWh Executive; whether the 51.4 kWh long-range variants are BaaS-eligible is not published. Battery warranty 8 years / 1,60,000 km."
          },
          "priceEstimated": true
        },
        {
          "id": "hyundai-creta-ev-3",
          "name": "Premium 42",
          "fuelType": "Electric",
          "engine": "Electric Motor, 42 kWh",
          "power": "135 PS / 200 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 2008000,
          "battery": "42 kWh",
          "mileage": {
            "value": "420 km (MIDC)",
            "unit": "range"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "electric",
            "automatic_trans",
            "baas"
          ],
          "baas": {
            "available": true,
            "ratePerKm": 3.9,
            "minKmPerMonth": 1500,
            "minKmPublished": false,
            "tenureYears": 8,
            "exShowroomWithoutBattery": 1099000,
            "financiers": "Hyundai-tied lenders",
            "notes": "Hyundai has NOT published a minimum-km figure \u2014 the app assumes 1,500 km/month, CONFIRM WITH THE DEALER. Rates vary with CIBIL score and monthly usage. Loan tenure available up to 96 months (8 years) \u2014 be careful, that is a very long time to be paying for a battery. BaaS entry pricing is tied to the 42 kWh Executive; whether the 51.4 kWh long-range variants are BaaS-eligible is not published. Battery warranty 8 years / 1,60,000 km."
          },
          "priceEstimated": true
        },
        {
          "id": "hyundai-creta-ev-4",
          "name": "Executive (O) 51.4 LR",
          "fuelType": "Electric",
          "engine": "Electric Motor, 51.4 kWh",
          "power": "171 PS / 200 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 2008000,
          "battery": "51.4 kWh",
          "mileage": {
            "value": "510 km (MIDC)",
            "unit": "range"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "electric",
            "automatic_trans",
            "baas"
          ],
          "baas": {
            "available": true,
            "ratePerKm": 3.9,
            "minKmPerMonth": 1500,
            "minKmPublished": false,
            "tenureYears": 8,
            "exShowroomWithoutBattery": 1099000,
            "financiers": "Hyundai-tied lenders",
            "notes": "Hyundai has NOT published a minimum-km figure \u2014 the app assumes 1,500 km/month, CONFIRM WITH THE DEALER. Rates vary with CIBIL score and monthly usage. Loan tenure available up to 96 months (8 years) \u2014 be careful, that is a very long time to be paying for a battery. BaaS entry pricing is tied to the 42 kWh Executive; whether the 51.4 kWh long-range variants are BaaS-eligible is not published. Battery warranty 8 years / 1,60,000 km."
          },
          "priceEstimated": true
        },
        {
          "id": "hyundai-creta-ev-5",
          "name": "Premium HC 42",
          "fuelType": "Electric",
          "engine": "Electric Motor, 42 kWh",
          "power": "135 PS / 200 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 2082000,
          "battery": "42 kWh",
          "mileage": {
            "value": "420 km (MIDC)",
            "unit": "range"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "electric",
            "automatic_trans",
            "baas"
          ],
          "baas": {
            "available": true,
            "ratePerKm": 3.9,
            "minKmPerMonth": 1500,
            "minKmPublished": false,
            "tenureYears": 8,
            "exShowroomWithoutBattery": 1099000,
            "financiers": "Hyundai-tied lenders",
            "notes": "Hyundai has NOT published a minimum-km figure \u2014 the app assumes 1,500 km/month, CONFIRM WITH THE DEALER. Rates vary with CIBIL score and monthly usage. Loan tenure available up to 96 months (8 years) \u2014 be careful, that is a very long time to be paying for a battery. BaaS entry pricing is tied to the 42 kWh Executive; whether the 51.4 kWh long-range variants are BaaS-eligible is not published. Battery warranty 8 years / 1,60,000 km."
          },
          "priceEstimated": true
        },
        {
          "id": "hyundai-creta-ev-6",
          "name": "Excellence 42",
          "fuelType": "Electric",
          "engine": "Electric Motor, 42 kWh",
          "power": "171 PS / 200 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 2139000,
          "battery": "42 kWh",
          "mileage": {
            "value": "420 km (MIDC)",
            "unit": "range"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "electric",
            "automatic_trans",
            "baas"
          ],
          "baas": {
            "available": true,
            "ratePerKm": 3.9,
            "minKmPerMonth": 1500,
            "minKmPublished": false,
            "tenureYears": 8,
            "exShowroomWithoutBattery": 1099000,
            "financiers": "Hyundai-tied lenders",
            "notes": "Hyundai has NOT published a minimum-km figure \u2014 the app assumes 1,500 km/month, CONFIRM WITH THE DEALER. Rates vary with CIBIL score and monthly usage. Loan tenure available up to 96 months (8 years) \u2014 be careful, that is a very long time to be paying for a battery. BaaS entry pricing is tied to the 42 kWh Executive; whether the 51.4 kWh long-range variants are BaaS-eligible is not published. Battery warranty 8 years / 1,60,000 km."
          },
          "priceEstimated": true
        },
        {
          "id": "hyundai-creta-ev-7",
          "name": "Smart (O) 51.4 LR",
          "fuelType": "Electric",
          "engine": "Electric Motor, 51.4 kWh",
          "power": "171 PS / 200 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 2162000,
          "battery": "51.4 kWh",
          "mileage": {
            "value": "510 km (MIDC)",
            "unit": "range"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "electric",
            "automatic_trans",
            "baas"
          ],
          "baas": {
            "available": true,
            "ratePerKm": 3.9,
            "minKmPerMonth": 1500,
            "minKmPublished": false,
            "tenureYears": 8,
            "exShowroomWithoutBattery": 1099000,
            "financiers": "Hyundai-tied lenders",
            "notes": "Hyundai has NOT published a minimum-km figure \u2014 the app assumes 1,500 km/month, CONFIRM WITH THE DEALER. Rates vary with CIBIL score and monthly usage. Loan tenure available up to 96 months (8 years) \u2014 be careful, that is a very long time to be paying for a battery. BaaS entry pricing is tied to the 42 kWh Executive; whether the 51.4 kWh long-range variants are BaaS-eligible is not published. Battery warranty 8 years / 1,60,000 km."
          },
          "priceEstimated": true
        },
        {
          "id": "hyundai-creta-ev-8",
          "name": "Excellence HC 42",
          "fuelType": "Electric",
          "engine": "Electric Motor, 42 kWh",
          "power": "171 PS / 200 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 2212000,
          "battery": "42 kWh",
          "mileage": {
            "value": "420 km (MIDC)",
            "unit": "range"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "electric",
            "automatic_trans",
            "baas"
          ],
          "baas": {
            "available": true,
            "ratePerKm": 3.9,
            "minKmPerMonth": 1500,
            "minKmPublished": false,
            "tenureYears": 8,
            "exShowroomWithoutBattery": 1099000,
            "financiers": "Hyundai-tied lenders",
            "notes": "Hyundai has NOT published a minimum-km figure \u2014 the app assumes 1,500 km/month, CONFIRM WITH THE DEALER. Rates vary with CIBIL score and monthly usage. Loan tenure available up to 96 months (8 years) \u2014 be careful, that is a very long time to be paying for a battery. BaaS entry pricing is tied to the 42 kWh Executive; whether the 51.4 kWh long-range variants are BaaS-eligible is not published. Battery warranty 8 years / 1,60,000 km."
          },
          "priceEstimated": true
        },
        {
          "id": "hyundai-creta-ev-9",
          "name": "Excellence 51.4 LR",
          "fuelType": "Electric",
          "engine": "Electric Motor, 51.4 kWh",
          "power": "171 PS / 200 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 2375000,
          "battery": "51.4 kWh",
          "mileage": {
            "value": "510 km (MIDC)",
            "unit": "range"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "electric",
            "automatic_trans",
            "baas"
          ],
          "baas": {
            "available": true,
            "ratePerKm": 3.9,
            "minKmPerMonth": 1500,
            "minKmPublished": false,
            "tenureYears": 8,
            "exShowroomWithoutBattery": 1099000,
            "financiers": "Hyundai-tied lenders",
            "notes": "Hyundai has NOT published a minimum-km figure \u2014 the app assumes 1,500 km/month, CONFIRM WITH THE DEALER. Rates vary with CIBIL score and monthly usage. Loan tenure available up to 96 months (8 years) \u2014 be careful, that is a very long time to be paying for a battery. BaaS entry pricing is tied to the 42 kWh Executive; whether the 51.4 kWh long-range variants are BaaS-eligible is not published. Battery warranty 8 years / 1,60,000 km."
          },
          "priceEstimated": true
        },
        {
          "id": "hyundai-creta-ev-10",
          "name": "Excellence LR Knight",
          "fuelType": "Electric",
          "engine": "Electric Motor, 51.4 kWh",
          "power": "171 PS / 200 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 2390000,
          "battery": "51.4 kWh",
          "mileage": {
            "value": "510 km (MIDC)",
            "unit": "range"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "electric",
            "automatic_trans",
            "baas"
          ],
          "baas": {
            "available": true,
            "ratePerKm": 3.9,
            "minKmPerMonth": 1500,
            "minKmPublished": false,
            "tenureYears": 8,
            "exShowroomWithoutBattery": 1099000,
            "financiers": "Hyundai-tied lenders",
            "notes": "Hyundai has NOT published a minimum-km figure \u2014 the app assumes 1,500 km/month, CONFIRM WITH THE DEALER. Rates vary with CIBIL score and monthly usage. Loan tenure available up to 96 months (8 years) \u2014 be careful, that is a very long time to be paying for a battery. BaaS entry pricing is tied to the 42 kWh Executive; whether the 51.4 kWh long-range variants are BaaS-eligible is not published. Battery warranty 8 years / 1,60,000 km."
          },
          "priceEstimated": true
        },
        {
          "id": "hyundai-creta-ev-11",
          "name": "Excellence LR HC",
          "fuelType": "Electric",
          "engine": "Electric Motor, 51.4 kWh",
          "power": "171 PS / 200 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 2448000,
          "battery": "51.4 kWh",
          "mileage": {
            "value": "510 km (MIDC)",
            "unit": "range"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "electric",
            "automatic_trans",
            "baas"
          ],
          "baas": {
            "available": true,
            "ratePerKm": 3.9,
            "minKmPerMonth": 1500,
            "minKmPublished": false,
            "tenureYears": 8,
            "exShowroomWithoutBattery": 1099000,
            "financiers": "Hyundai-tied lenders",
            "notes": "Hyundai has NOT published a minimum-km figure \u2014 the app assumes 1,500 km/month, CONFIRM WITH THE DEALER. Rates vary with CIBIL score and monthly usage. Loan tenure available up to 96 months (8 years) \u2014 be careful, that is a very long time to be paying for a battery. BaaS entry pricing is tied to the 42 kWh Executive; whether the 51.4 kWh long-range variants are BaaS-eligible is not published. Battery warranty 8 years / 1,60,000 km."
          },
          "priceEstimated": true
        },
        {
          "id": "hyundai-creta-ev-12",
          "name": "Excellence LR HC Knight DT",
          "fuelType": "Electric",
          "engine": "Electric Motor, 51.4 kWh",
          "power": "171 PS / 200 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 2478000,
          "battery": "51.4 kWh",
          "mileage": {
            "value": "510 km (MIDC)",
            "unit": "range"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "electric",
            "automatic_trans",
            "baas"
          ],
          "baas": {
            "available": true,
            "ratePerKm": 3.9,
            "minKmPerMonth": 1500,
            "minKmPublished": false,
            "tenureYears": 8,
            "exShowroomWithoutBattery": 1099000,
            "financiers": "Hyundai-tied lenders",
            "notes": "Hyundai has NOT published a minimum-km figure \u2014 the app assumes 1,500 km/month, CONFIRM WITH THE DEALER. Rates vary with CIBIL score and monthly usage. Loan tenure available up to 96 months (8 years) \u2014 be careful, that is a very long time to be paying for a battery. BaaS entry pricing is tied to the 42 kWh Executive; whether the 51.4 kWh long-range variants are BaaS-eligible is not published. Battery warranty 8 years / 1,60,000 km."
          },
          "priceEstimated": true
        }
      ],
      "sourceNotes": "CarDekho, Sep 2026. Condensed from a 25-SKU options matrix \u2014 HC = heat-pump pack, LR = 51.4 kWh long range, DT = dual tone, Knight = blackout edition. Dec 2026: Hyundai up to Rs 8,000 (1 Dec 2026); modelled as +0.5% capped at Rs 8,000 applied as an ESTIMATE (company has not published a model-wise sheet); verify with a dealer quote.",
      "isElectric": true,
      "baasSummary": {
        "available": true,
        "ratePerKm": 3.9,
        "minKmPerMonth": 1500,
        "minKmPublished": false,
        "tenureYears": 8,
        "exShowroomWithoutBattery": 1099000,
        "financiers": "Hyundai-tied lenders",
        "notes": "Hyundai has NOT published a minimum-km figure \u2014 the app assumes 1,500 km/month, CONFIRM WITH THE DEALER. Rates vary with CIBIL score and monthly usage. Loan tenure available up to 96 months (8 years) \u2014 be careful, that is a very long time to be paying for a battery. BaaS entry pricing is tied to the 42 kWh Executive; whether the 51.4 kWh long-range variants are BaaS-eligible is not published. Battery warranty 8 years / 1,60,000 km."
      }
    },
    {
      "id": "citroen-ec3x",
      "brand": "Citroen",
      "model": "eC3X",
      "segment": "Hatchback (Electric)",
      "bodyType": "Hatchback",
      "seating": 5,
      "safety": {
        "agency": "Not crash-tested (2026 eC3X)",
        "adultStars": null,
        "childStars": null,
        "testYear": null,
        "notes": "SERIOUS CAVEAT: the 2026 eC3X has not been independently crash-tested. The closely-related earlier Citroen e-C3 scored 0 stars adult / 1 star child at Global NCAP in March 2024 \u2014 the worst result of any car in this dataset. Whether the eC3X's structure differs has not been verified. Do not assume it is safe."
      },
      "variants": [
        {
          "id": "citroen-ec3x-1",
          "name": "Live",
          "fuelType": "Electric",
          "engine": "Electric Motor, 29.2 kWh",
          "power": "57 PS / 143 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 1209000,
          "battery": "29.2 kWh",
          "mileage": {
            "value": "325 km (MIDC)",
            "unit": "range"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags",
            "electric",
            "automatic_trans",
            "baas"
          ],
          "baas": {
            "available": true,
            "ratePerKm": 2.26,
            "minKmPerMonth": 2000,
            "minKmPublished": true,
            "tenureYears": 5,
            "financiers": "Citroen-tied lenders",
            "notes": "Cheapest per-km rate of any BaaS scheme in India at Rs 2.26/km \u2014 BUT it carries the highest published minimum, 2,000 km/month (about Rs 4,520/month minimum whether you drive it or not). Usage beyond 2,000 km is billed on actual distance. If you drive under 2,000 km/month you are paying for kilometres you never use, which quietly raises your effective rate.",
            "exShowroomWithoutBattery": 689000
          },
          "priceEstimated": true
        },
        {
          "id": "citroen-ec3x-2",
          "name": "Live (O)",
          "fuelType": "Electric",
          "engine": "Electric Motor, 29.2 kWh",
          "power": "57 PS / 143 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 1245000,
          "battery": "29.2 kWh",
          "mileage": {
            "value": "325 km (MIDC)",
            "unit": "range"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "electric",
            "automatic_trans",
            "baas"
          ],
          "baas": {
            "available": true,
            "ratePerKm": 2.26,
            "minKmPerMonth": 2000,
            "minKmPublished": true,
            "tenureYears": 5,
            "financiers": "Citroen-tied lenders",
            "notes": "Cheapest per-km rate of any BaaS scheme in India at Rs 2.26/km \u2014 BUT it carries the highest published minimum, 2,000 km/month (about Rs 4,520/month minimum whether you drive it or not). Usage beyond 2,000 km is billed on actual distance. If you drive under 2,000 km/month you are paying for kilometres you never use, which quietly raises your effective rate.",
            "exShowroomWithoutBattery": 709000
          },
          "priceEstimated": true
        },
        {
          "id": "citroen-ec3x-3",
          "name": "Shine",
          "fuelType": "Electric",
          "engine": "Electric Motor, 29.2 kWh",
          "power": "57 PS / 143 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 1337000,
          "battery": "29.2 kWh",
          "mileage": {
            "value": "325 km (MIDC)",
            "unit": "range"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "electric",
            "automatic_trans",
            "baas"
          ],
          "baas": {
            "available": true,
            "ratePerKm": 2.26,
            "minKmPerMonth": 2000,
            "minKmPublished": true,
            "tenureYears": 5,
            "financiers": "Citroen-tied lenders",
            "notes": "Cheapest per-km rate of any BaaS scheme in India at Rs 2.26/km \u2014 BUT it carries the highest published minimum, 2,000 km/month (about Rs 4,520/month minimum whether you drive it or not). Usage beyond 2,000 km is billed on actual distance. If you drive under 2,000 km/month you are paying for kilometres you never use, which quietly raises your effective rate.",
            "exShowroomWithoutBattery": 830000
          },
          "priceEstimated": true
        }
      ],
      "sourceNotes": "Autocar India eC3X launch coverage, 2026. Dec 2026: no December revision announced; price is the Sep 2026 figure, not re-verified model-by-model. Dec 2026: scaled ~1% to match Autocar India's current min-max (estimate).",
      "isElectric": true,
      "baasSummary": {
        "available": true,
        "ratePerKm": 2.26,
        "minKmPerMonth": 2000,
        "minKmPublished": true,
        "tenureYears": 5,
        "priceMap": {
          "Live": 689000,
          "Live (O)": 709000,
          "Shine": 830000
        },
        "financiers": "Citroen-tied lenders",
        "notes": "Cheapest per-km rate of any BaaS scheme in India at Rs 2.26/km \u2014 BUT it carries the highest published minimum, 2,000 km/month (about Rs 4,520/month minimum whether you drive it or not). Usage beyond 2,000 km is billed on actual distance. If you drive under 2,000 km/month you are paying for kilometres you never use, which quietly raises your effective rate."
      }
    },
    {
      "id": "tata-punch-ev",
      "brand": "Tata",
      "model": "Punch EV",
      "segment": "Compact SUV (Electric)",
      "bodyType": "Micro-SUV",
      "seating": 5,
      "safety": {
        "agency": "Bharat NCAP",
        "adultStars": 5,
        "childStars": 5,
        "testYear": 2026,
        "notes": "5-star Bharat NCAP. The 2026 facelift was re-tested: Adult 31.09/32, Child 45/49."
      },
      "variants": [
        {
          "id": "tata-punch-ev-1",
          "name": "Smart 30",
          "fuelType": "Electric",
          "engine": "Electric Motor, 30 kWh",
          "power": "87 PS / 154 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 974000,
          "battery": "30 kWh",
          "mileage": {
            "value": "265 km (MIDC)",
            "unit": "range"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags",
            "electric",
            "automatic_trans",
            "baas"
          ],
          "baas": {
            "available": true,
            "ratePerKm": 3.6,
            "minKmPerMonth": 1300,
            "minKmPublished": false,
            "tenureYears": 5,
            "exShowroomWithoutBattery": 649000,
            "fixedMonthlyEmi": 4688,
            "financiers": "Tata Motors Finance",
            "notes": "Tata's own MD describes this as 'not really a service, it is a twin-EMI structure' \u2014 a fixed monthly battery payment around Rs 4,688, not a per-km meter. Neither the rate per km nor a minimum-km rule is officially published; the figures shown are derived from the monthly EMI and should be treated as indicative. Adoption has been low (about 2-3% of buyers)."
          },
          "priceEstimated": true
        },
        {
          "id": "tata-punch-ev-2",
          "name": "Smart Plus 30",
          "fuelType": "Electric",
          "engine": "Electric Motor, 30 kWh",
          "power": "87 PS / 154 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 1034000,
          "battery": "30 kWh",
          "mileage": {
            "value": "265 km (MIDC)",
            "unit": "range"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags",
            "electric",
            "automatic_trans",
            "baas"
          ],
          "baas": {
            "available": true,
            "ratePerKm": 3.6,
            "minKmPerMonth": 1300,
            "minKmPublished": false,
            "tenureYears": 5,
            "exShowroomWithoutBattery": 649000,
            "fixedMonthlyEmi": 4688,
            "financiers": "Tata Motors Finance",
            "notes": "Tata's own MD describes this as 'not really a service, it is a twin-EMI structure' \u2014 a fixed monthly battery payment around Rs 4,688, not a per-km meter. Neither the rate per km nor a minimum-km rule is officially published; the figures shown are derived from the monthly EMI and should be treated as indicative. Adoption has been low (about 2-3% of buyers)."
          },
          "priceEstimated": true
        },
        {
          "id": "tata-punch-ev-3",
          "name": "Smart Plus 40",
          "fuelType": "Electric",
          "engine": "Electric Motor, 40 kWh",
          "power": "127 PS / 154 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 1104000,
          "battery": "40 kWh",
          "mileage": {
            "value": "340 km (MIDC)",
            "unit": "range"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "electric",
            "automatic_trans",
            "baas"
          ],
          "baas": {
            "available": true,
            "ratePerKm": 3.6,
            "minKmPerMonth": 1300,
            "minKmPublished": false,
            "tenureYears": 5,
            "exShowroomWithoutBattery": 649000,
            "fixedMonthlyEmi": 4688,
            "financiers": "Tata Motors Finance",
            "notes": "Tata's own MD describes this as 'not really a service, it is a twin-EMI structure' \u2014 a fixed monthly battery payment around Rs 4,688, not a per-km meter. Neither the rate per km nor a minimum-km rule is officially published; the figures shown are derived from the monthly EMI and should be treated as indicative. Adoption has been low (about 2-3% of buyers)."
          },
          "priceEstimated": true
        },
        {
          "id": "tata-punch-ev-4",
          "name": "Adventure 40",
          "fuelType": "Electric",
          "engine": "Electric Motor, 40 kWh",
          "power": "127 PS / 154 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 1180000,
          "battery": "40 kWh",
          "mileage": {
            "value": "340 km (MIDC)",
            "unit": "range"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "electric",
            "automatic_trans",
            "baas"
          ],
          "baas": {
            "available": true,
            "ratePerKm": 3.6,
            "minKmPerMonth": 1300,
            "minKmPublished": false,
            "tenureYears": 5,
            "exShowroomWithoutBattery": 649000,
            "fixedMonthlyEmi": 4688,
            "financiers": "Tata Motors Finance",
            "notes": "Tata's own MD describes this as 'not really a service, it is a twin-EMI structure' \u2014 a fixed monthly battery payment around Rs 4,688, not a per-km meter. Neither the rate per km nor a minimum-km rule is officially published; the figures shown are derived from the monthly EMI and should be treated as indicative. Adoption has been low (about 2-3% of buyers)."
          },
          "priceEstimated": true
        },
        {
          "id": "tata-punch-ev-5",
          "name": "Empowered 40",
          "fuelType": "Electric",
          "engine": "Electric Motor, 40 kWh",
          "power": "127 PS / 154 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 1255000,
          "battery": "40 kWh",
          "mileage": {
            "value": "340 km (MIDC)",
            "unit": "range"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "electric",
            "automatic_trans",
            "baas"
          ],
          "baas": {
            "available": true,
            "ratePerKm": 3.6,
            "minKmPerMonth": 1300,
            "minKmPublished": false,
            "tenureYears": 5,
            "exShowroomWithoutBattery": 649000,
            "fixedMonthlyEmi": 4688,
            "financiers": "Tata Motors Finance",
            "notes": "Tata's own MD describes this as 'not really a service, it is a twin-EMI structure' \u2014 a fixed monthly battery payment around Rs 4,688, not a per-km meter. Neither the rate per km nor a minimum-km rule is officially published; the figures shown are derived from the monthly EMI and should be treated as indicative. Adoption has been low (about 2-3% of buyers)."
          },
          "priceEstimated": true
        },
        {
          "id": "tata-punch-ev-6",
          "name": "Empowered Plus S 40",
          "fuelType": "Electric",
          "engine": "Electric Motor, 40 kWh",
          "power": "127 PS / 154 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 1285000,
          "battery": "40 kWh",
          "mileage": {
            "value": "340 km (MIDC)",
            "unit": "range"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "electric",
            "automatic_trans",
            "baas"
          ],
          "baas": {
            "available": true,
            "ratePerKm": 3.6,
            "minKmPerMonth": 1300,
            "minKmPublished": false,
            "tenureYears": 5,
            "exShowroomWithoutBattery": 649000,
            "fixedMonthlyEmi": 4688,
            "financiers": "Tata Motors Finance",
            "notes": "Tata's own MD describes this as 'not really a service, it is a twin-EMI structure' \u2014 a fixed monthly battery payment around Rs 4,688, not a per-km meter. Neither the rate per km nor a minimum-km rule is officially published; the figures shown are derived from the monthly EMI and should be treated as indicative. Adoption has been low (about 2-3% of buyers)."
          },
          "priceEstimated": true
        }
      ],
      "sourceNotes": "CarDekho, 2026 facelift pricing. Dec 2026: Tata +0.5% avg (1 Dec 2026) applied as an ESTIMATE (company has not published a model-wise sheet); verify with a dealer quote.",
      "isElectric": true,
      "baasSummary": {
        "available": true,
        "ratePerKm": 3.6,
        "minKmPerMonth": 1300,
        "minKmPublished": false,
        "tenureYears": 5,
        "exShowroomWithoutBattery": 649000,
        "fixedMonthlyEmi": 4688,
        "financiers": "Tata Motors Finance",
        "notes": "Tata's own MD describes this as 'not really a service, it is a twin-EMI structure' \u2014 a fixed monthly battery payment around Rs 4,688, not a per-km meter. Neither the rate per km nor a minimum-km rule is officially published; the figures shown are derived from the monthly EMI and should be treated as indicative. Adoption has been low (about 2-3% of buyers)."
      }
    },
    {
      "id": "tata-tiago-ev",
      "brand": "Tata",
      "model": "Tiago EV",
      "segment": "Hatchback (Electric)",
      "bodyType": "Hatchback",
      "seating": 5,
      "safety": {
        "agency": "Not crash-tested by Bharat NCAP",
        "adultStars": null,
        "childStars": null,
        "testYear": null,
        "notes": "No Bharat NCAP rating. Global NCAP rated the Tiago platform 4 stars adult / 3 stars child under an older protocol \u2014 not directly comparable to current Bharat NCAP results."
      },
      "variants": [
        {
          "id": "tata-tiago-ev-1",
          "name": "Smart (MR)",
          "fuelType": "Electric",
          "engine": "Electric Motor, 19.2 kWh",
          "power": "61 PS / 110 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 702000,
          "battery": "19.2 kWh",
          "mileage": {
            "value": "226 km (MIDC)",
            "unit": "range"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags",
            "electric",
            "automatic_trans",
            "baas"
          ],
          "baas": {
            "available": true,
            "ratePerKm": 2.6,
            "minKmPerMonth": 1200,
            "minKmPublished": false,
            "tenureYears": 5,
            "exShowroomWithoutBattery": 469000,
            "financiers": "Tata Motors Finance",
            "notes": "Rs 2.6/km is published; the minimum-km rule is NOT published \u2014 the 1,200 km/month shown is an assumption, confirm with the dealer. Not published whether both battery packs (19.2 and 24 kWh) qualify for BaaS or only one."
          },
          "priceEstimated": true
        },
        {
          "id": "tata-tiago-ev-2",
          "name": "Pure Plus (MR)",
          "fuelType": "Electric",
          "engine": "Electric Motor, 19.2 kWh",
          "power": "61 PS / 110 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 853000,
          "battery": "19.2 kWh",
          "mileage": {
            "value": "226 km (MIDC)",
            "unit": "range"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "electric",
            "automatic_trans",
            "baas"
          ],
          "baas": {
            "available": true,
            "ratePerKm": 2.6,
            "minKmPerMonth": 1200,
            "minKmPublished": false,
            "tenureYears": 5,
            "exShowroomWithoutBattery": 469000,
            "financiers": "Tata Motors Finance",
            "notes": "Rs 2.6/km is published; the minimum-km rule is NOT published \u2014 the 1,200 km/month shown is an assumption, confirm with the dealer. Not published whether both battery packs (19.2 and 24 kWh) qualify for BaaS or only one."
          },
          "priceEstimated": true
        },
        {
          "id": "tata-tiago-ev-3",
          "name": "Pure Plus (LR)",
          "fuelType": "Electric",
          "engine": "Electric Motor, 24 kWh",
          "power": "75 PS / 114 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 954000,
          "battery": "24 kWh",
          "mileage": {
            "value": "285 km (MIDC)",
            "unit": "range"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "electric",
            "automatic_trans",
            "baas"
          ],
          "baas": {
            "available": true,
            "ratePerKm": 2.6,
            "minKmPerMonth": 1200,
            "minKmPublished": false,
            "tenureYears": 5,
            "exShowroomWithoutBattery": 469000,
            "financiers": "Tata Motors Finance",
            "notes": "Rs 2.6/km is published; the minimum-km rule is NOT published \u2014 the 1,200 km/month shown is an assumption, confirm with the dealer. Not published whether both battery packs (19.2 and 24 kWh) qualify for BaaS or only one."
          },
          "priceEstimated": true
        },
        {
          "id": "tata-tiago-ev-4",
          "name": "Creative Plus (LR)",
          "fuelType": "Electric",
          "engine": "Electric Motor, 24 kWh",
          "power": "75 PS / 114 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 1004000,
          "battery": "24 kWh",
          "mileage": {
            "value": "285 km (MIDC)",
            "unit": "range"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "electric",
            "automatic_trans",
            "baas"
          ],
          "baas": {
            "available": true,
            "ratePerKm": 2.6,
            "minKmPerMonth": 1200,
            "minKmPublished": false,
            "tenureYears": 5,
            "exShowroomWithoutBattery": 469000,
            "financiers": "Tata Motors Finance",
            "notes": "Rs 2.6/km is published; the minimum-km rule is NOT published \u2014 the 1,200 km/month shown is an assumption, confirm with the dealer. Not published whether both battery packs (19.2 and 24 kWh) qualify for BaaS or only one."
          },
          "priceEstimated": true
        }
      ],
      "sourceNotes": "CarDekho / Team-BHP, 2026 facelift. 15-year battery warranty applies to the 24 kWh pack. Dec 2026: Tata +0.5% avg (1 Dec 2026) applied as an ESTIMATE (company has not published a model-wise sheet); verify with a dealer quote.",
      "isElectric": true,
      "baasSummary": {
        "available": true,
        "ratePerKm": 2.6,
        "minKmPerMonth": 1200,
        "minKmPublished": false,
        "tenureYears": 5,
        "exShowroomWithoutBattery": 469000,
        "financiers": "Tata Motors Finance",
        "notes": "Rs 2.6/km is published; the minimum-km rule is NOT published \u2014 the 1,200 km/month shown is an assumption, confirm with the dealer. Not published whether both battery packs (19.2 and 24 kWh) qualify for BaaS or only one."
      }
    },
    {
      "id": "tata-tigor-ev",
      "brand": "Tata",
      "model": "Tigor EV",
      "segment": "Compact Sedan (Electric)",
      "bodyType": "Sedan",
      "seating": 5,
      "safety": {
        "agency": "Not crash-tested by Bharat NCAP",
        "adultStars": null,
        "childStars": null,
        "testYear": null,
        "notes": "No Bharat NCAP rating. Global NCAP 2021: 4 stars adult / 4 stars child, tested in base 2-airbag spec under an older protocol."
      },
      "variants": [
        {
          "id": "tata-tigor-ev-1",
          "name": "XE",
          "fuelType": "Electric",
          "engine": "Electric Motor, 26 kWh",
          "power": "75 PS / 170 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 1255000,
          "battery": "26 kWh",
          "mileage": {
            "value": "315 km",
            "unit": "range"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags",
            "electric",
            "automatic_trans"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-tigor-ev-2",
          "name": "XT",
          "fuelType": "Electric",
          "engine": "Electric Motor, 26 kWh",
          "power": "75 PS / 170 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 1305000,
          "battery": "26 kWh",
          "mileage": {
            "value": "315 km",
            "unit": "range"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "electric",
            "automatic_trans"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-tigor-ev-3",
          "name": "XZ Plus",
          "fuelType": "Electric",
          "engine": "Electric Motor, 26 kWh",
          "power": "75 PS / 170 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 1356000,
          "battery": "26 kWh",
          "mileage": {
            "value": "315 km",
            "unit": "range"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "electric",
            "automatic_trans"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-tigor-ev-4",
          "name": "XZ Plus Lux",
          "fuelType": "Electric",
          "engine": "Electric Motor, 26 kWh",
          "power": "75 PS / 170 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 1382000,
          "battery": "26 kWh",
          "mileage": {
            "value": "315 km",
            "unit": "range"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "electric",
            "automatic_trans"
          ],
          "priceEstimated": true
        }
      ],
      "sourceNotes": "CarDekho. WARNING: the Tigor EV has had minimal updates since 2023 and its continued availability could not be fully confirmed \u2014 check with a dealer before shortlisting it. Dec 2026: Tata +0.5% avg (1 Dec 2026) applied as an ESTIMATE (company has not published a model-wise sheet); verify with a dealer quote.",
      "isElectric": true
    },
    {
      "id": "byd-atto3",
      "brand": "BYD",
      "model": "Atto 3",
      "segment": "Compact SUV (Electric)",
      "bodyType": "SUV",
      "seating": 5,
      "safety": {
        "agency": "Not crash-tested by Bharat NCAP",
        "adultStars": null,
        "childStars": null,
        "testYear": null,
        "notes": "No Bharat NCAP rating. International-spec Atto 3 holds Euro NCAP 5 stars (Adult 91%, Child 89%) \u2014 indicative but not an India-specific test."
      },
      "variants": [
        {
          "id": "byd-atto3-1",
          "name": "Dynamic",
          "fuelType": "Electric",
          "engine": "Electric Motor, 49.92 kWh",
          "power": "201 PS / 310 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 2499000,
          "battery": "49.92 kWh",
          "mileage": {
            "value": "468 km (ARAI)",
            "unit": "range"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags",
            "electric",
            "automatic_trans"
          ]
        },
        {
          "id": "byd-atto3-2",
          "name": "Premium",
          "fuelType": "Electric",
          "engine": "Electric Motor, 60.48 kWh",
          "power": "201 PS / 310 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 3035000,
          "battery": "60.48 kWh",
          "mileage": {
            "value": "521 km (ARAI)",
            "unit": "range"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "electric",
            "automatic_trans"
          ]
        },
        {
          "id": "byd-atto3-3",
          "name": "Superior",
          "fuelType": "Electric",
          "engine": "Electric Motor, 60.48 kWh",
          "power": "201 PS / 310 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 3449000,
          "battery": "60.48 kWh",
          "mileage": {
            "value": "521 km (ARAI)",
            "unit": "range"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "electric",
            "automatic_trans"
          ]
        }
      ],
      "sourceNotes": "CarDekho, Sep 2026. Dec 2026: no December revision announced; price is the Sep 2026 figure, not re-verified model-by-model.",
      "isElectric": true
    },
    {
      "id": "byd-emax7",
      "brand": "BYD",
      "model": "eMAX 7",
      "segment": "MPV (Electric)",
      "bodyType": "MPV",
      "seating": 7,
      "safety": {
        "agency": "Not crash-tested by Bharat NCAP or Global NCAP",
        "adultStars": null,
        "childStars": null,
        "testYear": null,
        "notes": "No published crash-test rating from any agency."
      },
      "variants": [
        {
          "id": "byd-emax7-1",
          "name": "Premium 6-Seater",
          "fuelType": "Electric",
          "engine": "Electric Motor, 55.4 kWh",
          "power": "161 PS / 310 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 2690000,
          "battery": "55.4 kWh",
          "mileage": {
            "value": "420 km (NEDC)",
            "unit": "range"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags",
            "electric",
            "automatic_trans",
            "seven_seater"
          ]
        },
        {
          "id": "byd-emax7-2",
          "name": "Premium 7-Seater",
          "fuelType": "Electric",
          "engine": "Electric Motor, 55.4 kWh",
          "power": "161 PS / 310 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 2750000,
          "battery": "55.4 kWh",
          "mileage": {
            "value": "420 km (NEDC)",
            "unit": "range"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags",
            "electric",
            "automatic_trans",
            "seven_seater"
          ]
        },
        {
          "id": "byd-emax7-3",
          "name": "Comfort 6-Seater",
          "fuelType": "Electric",
          "engine": "Electric Motor, 71.8 kWh",
          "power": "161 PS / 310 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 2790000,
          "battery": "71.8 kWh",
          "mileage": {
            "value": "485 km (NEDC)",
            "unit": "range"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "electric",
            "automatic_trans",
            "seven_seater"
          ]
        },
        {
          "id": "byd-emax7-4",
          "name": "Superior 6-Seater",
          "fuelType": "Electric",
          "engine": "Electric Motor, 71.8 kWh",
          "power": "201 PS / 310 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 2930000,
          "battery": "71.8 kWh",
          "mileage": {
            "value": "530 km (NEDC)",
            "unit": "range"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "electric",
            "automatic_trans",
            "seven_seater"
          ]
        },
        {
          "id": "byd-emax7-5",
          "name": "Superior 7-Seater",
          "fuelType": "Electric",
          "engine": "Electric Motor, 71.8 kWh",
          "power": "201 PS / 310 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 2990000,
          "battery": "71.8 kWh",
          "mileage": {
            "value": "530 km (NEDC)",
            "unit": "range"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "electric",
            "automatic_trans",
            "seven_seater"
          ]
        }
      ],
      "sourceNotes": "CarDekho. Range is claimed on the older NEDC cycle, which is more optimistic than MIDC \u2014 discount it against other EVs here. Dec 2026: no December revision announced; price is the Sep 2026 figure, not re-verified model-by-model.",
      "isElectric": true
    },
    {
      "id": "renault-duster",
      "brand": "Renault",
      "model": "Duster (2026)",
      "segment": "Midsize SUV",
      "bodyType": "SUV",
      "seating": 5,
      "safety": {
        "agency": "Bharat NCAP",
        "adultStars": 5,
        "childStars": 5,
        "testYear": 2026,
        "notes": "5-star Bharat NCAP for both adult and child occupant protection."
      },
      "variants": [
        {
          "id": "renault-duster-1",
          "name": "Authentic 1.0 Turbo",
          "fuelType": "Turbo-Petrol",
          "engine": "999cc Turbo-Petrol",
          "power": "100 PS / 166 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1049000,
          "mileage": {
            "value": 19.41,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags"
          ]
        },
        {
          "id": "renault-duster-2",
          "name": "Evolution 1.0 Turbo",
          "fuelType": "Turbo-Petrol",
          "engine": "999cc Turbo-Petrol",
          "power": "100 PS / 166 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1169000,
          "mileage": {
            "value": 19.41,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls"
          ]
        },
        {
          "id": "renault-duster-3",
          "name": "Adventure 1.0 Turbo",
          "fuelType": "Turbo-Petrol",
          "engine": "999cc Turbo-Petrol",
          "power": "100 PS / 166 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1299000,
          "mileage": {
            "value": 19.41,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls"
          ]
        },
        {
          "id": "renault-duster-4",
          "name": "Evolution 1.3 Turbo",
          "fuelType": "Turbo-Petrol",
          "engine": "1333cc Turbo-Petrol",
          "power": "163 PS / 280 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1299000,
          "mileage": {
            "value": 17.75,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls"
          ]
        },
        {
          "id": "renault-duster-5",
          "name": "Techno 1.0 Turbo",
          "fuelType": "Turbo-Petrol",
          "engine": "999cc Turbo-Petrol",
          "power": "100 PS / 166 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1349000,
          "mileage": {
            "value": 19.41,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start"
          ]
        },
        {
          "id": "renault-duster-6",
          "name": "Adventure 1.3 Turbo",
          "fuelType": "Turbo-Petrol",
          "engine": "1333cc Turbo-Petrol",
          "power": "163 PS / 280 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1399000,
          "mileage": {
            "value": 17.75,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start"
          ]
        },
        {
          "id": "renault-duster-7",
          "name": "Evolution 1.3 Turbo DCT",
          "fuelType": "Turbo-Petrol",
          "engine": "1333cc Turbo-Petrol",
          "power": "163 PS / 280 Nm",
          "transmission": "6-Speed DCT",
          "exShowroomPrice": 1449000,
          "mileage": {
            "value": 18.45,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "automatic_trans"
          ]
        },
        {
          "id": "renault-duster-8",
          "name": "Techno 1.3 Turbo",
          "fuelType": "Turbo-Petrol",
          "engine": "1333cc Turbo-Petrol",
          "power": "163 PS / 280 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1449000,
          "mileage": {
            "value": 17.75,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start"
          ]
        },
        {
          "id": "renault-duster-9",
          "name": "Techno Plus 1.3 Turbo",
          "fuelType": "Turbo-Petrol",
          "engine": "1333cc Turbo-Petrol",
          "power": "163 PS / 280 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1529000,
          "mileage": {
            "value": 17.75,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers"
          ]
        },
        {
          "id": "renault-duster-10",
          "name": "Adventure 1.3 Turbo DCT",
          "fuelType": "Turbo-Petrol",
          "engine": "1333cc Turbo-Petrol",
          "power": "163 PS / 280 Nm",
          "transmission": "6-Speed DCT",
          "exShowroomPrice": 1539000,
          "mileage": {
            "value": 18.45,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "automatic_trans"
          ]
        },
        {
          "id": "renault-duster-11",
          "name": "Techno Plus 1.3 Turbo DCT",
          "fuelType": "Turbo-Petrol",
          "engine": "1333cc Turbo-Petrol",
          "power": "163 PS / 280 Nm",
          "transmission": "6-Speed DCT",
          "exShowroomPrice": 1669000,
          "mileage": {
            "value": 18.45,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans"
          ]
        },
        {
          "id": "renault-duster-12",
          "name": "Iconic 1.3 Turbo",
          "fuelType": "Turbo-Petrol",
          "engine": "1333cc Turbo-Petrol",
          "power": "163 PS / 280 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1699000,
          "mileage": {
            "value": 17.75,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers"
          ]
        },
        {
          "id": "renault-duster-13",
          "name": "Iconic Launch Edition",
          "fuelType": "Turbo-Petrol",
          "engine": "1333cc Turbo-Petrol",
          "power": "163 PS / 280 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1719000,
          "mileage": {
            "value": 17.75,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers"
          ]
        },
        {
          "id": "renault-duster-14",
          "name": "Iconic 1.3 Turbo DCT",
          "fuelType": "Turbo-Petrol",
          "engine": "1333cc Turbo-Petrol",
          "power": "163 PS / 280 Nm",
          "transmission": "6-Speed DCT",
          "exShowroomPrice": 1849000,
          "mileage": {
            "value": 18.45,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans"
          ]
        },
        {
          "id": "renault-duster-15",
          "name": "Iconic 1.3 Turbo DT DCT",
          "fuelType": "Turbo-Petrol",
          "engine": "1333cc Turbo-Petrol",
          "power": "163 PS / 280 Nm",
          "transmission": "6-Speed DCT",
          "exShowroomPrice": 1869000,
          "mileage": {
            "value": 18.45,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans"
          ]
        }
      ],
      "sourceNotes": "CarDekho variant table, Sep 2026. A 1.8L strong-hybrid Duster is expected around Oct 2026 \u2014 see the Upcoming tab. Dec 2026: no December revision announced; price is the Sep 2026 figure, not re-verified model-by-model."
    },
    {
      "id": "citroen-basalt",
      "brand": "Citroen",
      "model": "Basalt X",
      "segment": "Coupe SUV",
      "bodyType": "SUV Coupe",
      "seating": 5,
      "safety": {
        "agency": "Bharat NCAP",
        "adultStars": 4,
        "childStars": 4,
        "testYear": 2025,
        "notes": "4-star Bharat NCAP for adult occupant protection. Also crash-tested by Latin NCAP under a different protocol with a much lower score \u2014 Bharat NCAP is the relevant test for India-spec cars."
      },
      "variants": [
        {
          "id": "citroen-basalt-1",
          "name": "You",
          "fuelType": "Petrol",
          "engine": "1.2L NA Petrol",
          "power": "82 PS / 115 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 855000,
          "mileage": {
            "value": 18.0,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags"
          ]
        },
        {
          "id": "citroen-basalt-2",
          "name": "You Comfort Edition",
          "fuelType": "Petrol",
          "engine": "1.2L NA Petrol",
          "power": "82 PS / 115 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 875000,
          "mileage": {
            "value": 18.0,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags"
          ]
        },
        {
          "id": "citroen-basalt-3",
          "name": "Plus",
          "fuelType": "Petrol",
          "engine": "1.2L NA Petrol",
          "power": "82 PS / 115 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 999000,
          "mileage": {
            "value": 18.0,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls"
          ]
        },
        {
          "id": "citroen-basalt-4",
          "name": "Plus Comfort Edition",
          "fuelType": "Petrol",
          "engine": "1.2L NA Petrol",
          "power": "82 PS / 115 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 999000,
          "mileage": {
            "value": 18.0,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls"
          ]
        },
        {
          "id": "citroen-basalt-5",
          "name": "Plus Turbo",
          "fuelType": "Turbo-Petrol",
          "engine": "1.2L Turbo Petrol",
          "power": "110 PS / 190 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1142000,
          "mileage": {
            "value": 19.5,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start"
          ]
        },
        {
          "id": "citroen-basalt-6",
          "name": "Plus Turbo Comfort Edition",
          "fuelType": "Turbo-Petrol",
          "engine": "1.2L Turbo Petrol",
          "power": "110 PS / 190 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1157000,
          "mileage": {
            "value": 19.5,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start"
          ]
        },
        {
          "id": "citroen-basalt-7",
          "name": "Max Turbo",
          "fuelType": "Turbo-Petrol",
          "engine": "1.2L Turbo Petrol",
          "power": "110 PS / 190 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1262000,
          "mileage": {
            "value": 19.5,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers"
          ]
        },
        {
          "id": "citroen-basalt-8",
          "name": "Plus Turbo AT",
          "fuelType": "Turbo-Petrol",
          "engine": "1.2L Turbo Petrol",
          "power": "110 PS / 205 Nm",
          "transmission": "6AT",
          "exShowroomPrice": 1267000,
          "mileage": {
            "value": 18.7,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "automatic_trans"
          ]
        },
        {
          "id": "citroen-basalt-9",
          "name": "Max Turbo DT",
          "fuelType": "Turbo-Petrol",
          "engine": "1.2L Turbo Petrol",
          "power": "110 PS / 190 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1284000,
          "mileage": {
            "value": 19.5,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers"
          ]
        },
        {
          "id": "citroen-basalt-10",
          "name": "Max Turbo AT",
          "fuelType": "Turbo-Petrol",
          "engine": "1.2L Turbo Petrol",
          "power": "110 PS / 205 Nm",
          "transmission": "6AT",
          "exShowroomPrice": 1389000,
          "mileage": {
            "value": 18.7,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans"
          ]
        },
        {
          "id": "citroen-basalt-11",
          "name": "Max Turbo AT DT",
          "fuelType": "Turbo-Petrol",
          "engine": "1.2L Turbo Petrol",
          "power": "110 PS / 205 Nm",
          "transmission": "6AT",
          "exShowroomPrice": 1411000,
          "mileage": {
            "value": 18.7,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans"
          ]
        }
      ],
      "sourceNotes": "CarDekho variant table, Sep 2026. Dec 2026: no December revision announced; price is the Sep 2026 figure, not re-verified model-by-model.",
      "aliasNote": "You originally listed this as 'New Saltos' \u2014 the closest India-market model is the Citroen Basalt X coupe-SUV. Say the word if you meant a different car."
    },
    {
      "id": "maruti-fronx",
      "brand": "Maruti Suzuki",
      "model": "Fronx",
      "segment": "Compact SUV/Crossover",
      "bodyType": "Crossover",
      "seating": 5,
      "safety": {
        "agency": "Not crash-tested by Bharat NCAP (as of Sep 2026)",
        "adultStars": null,
        "childStars": null,
        "testYear": null,
        "notes": "Not Bharat NCAP tested. Tested under Japan NCAP (Level 5 frontal/side) and ASEAN NCAP with older-protocol scores that aren't directly comparable. Check bharatncap.in before relying on this for a safety decision."
      },
      "variants": [
        {
          "id": "maruti-fronx-1",
          "name": "Sigma MT",
          "fuelType": "Petrol",
          "engine": "1.2L NA Petrol",
          "power": "88 PS",
          "transmission": "5MT",
          "exShowroomPrice": 695000,
          "mileage": {
            "value": 21.79,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags"
          ],
          "priceEstimated": false
        },
        {
          "id": "maruti-fronx-2",
          "name": "Sigma CNG",
          "fuelType": "CNG",
          "engine": "1.2L NA Petrol CNG",
          "power": "76.4 PS (CNG)",
          "transmission": "5MT",
          "exShowroomPrice": 788000,
          "mileage": {
            "value": 28.51,
            "unit": "km/kg"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags",
            "cng"
          ],
          "priceEstimated": true
        },
        {
          "id": "maruti-fronx-3",
          "name": "Delta MT",
          "fuelType": "Petrol",
          "engine": "1.2L NA Petrol",
          "power": "88 PS",
          "transmission": "5MT",
          "exShowroomPrice": 772000,
          "mileage": {
            "value": 21.79,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls"
          ],
          "priceEstimated": true
        },
        {
          "id": "maruti-fronx-4",
          "name": "Delta AT",
          "fuelType": "Petrol",
          "engine": "1.2L NA Petrol",
          "power": "88 PS",
          "transmission": "AGS AT",
          "exShowroomPrice": 823000,
          "mileage": {
            "value": 22.89,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "automatic_trans"
          ],
          "priceEstimated": true
        },
        {
          "id": "maruti-fronx-5",
          "name": "Delta CNG",
          "fuelType": "CNG",
          "engine": "1.2L NA Petrol CNG",
          "power": "76.4 PS (CNG)",
          "transmission": "5MT",
          "exShowroomPrice": 862000,
          "mileage": {
            "value": 28.51,
            "unit": "km/kg"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "cng"
          ],
          "priceEstimated": true
        },
        {
          "id": "maruti-fronx-6",
          "name": "Delta Plus (O) MT",
          "fuelType": "Petrol",
          "engine": "1.2L NA Petrol",
          "power": "88 PS",
          "transmission": "5MT",
          "exShowroomPrice": 807000,
          "mileage": {
            "value": 21.79,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls"
          ],
          "priceEstimated": true
        },
        {
          "id": "maruti-fronx-7",
          "name": "Delta Plus MT",
          "fuelType": "Petrol",
          "engine": "1.2L NA Petrol",
          "power": "88 PS",
          "transmission": "5MT",
          "exShowroomPrice": 813000,
          "mileage": {
            "value": 21.79,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start"
          ],
          "priceEstimated": true
        },
        {
          "id": "maruti-fronx-8",
          "name": "Delta Plus AT",
          "fuelType": "Petrol",
          "engine": "1.2L NA Petrol",
          "power": "88 PS",
          "transmission": "AGS AT",
          "exShowroomPrice": 863000,
          "mileage": {
            "value": 22.89,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "automatic_trans"
          ],
          "priceEstimated": true
        },
        {
          "id": "maruti-fronx-9",
          "name": "Delta Plus Turbo MT",
          "fuelType": "Turbo-Petrol",
          "engine": "1.0L Turbo Petrol",
          "power": "99 PS",
          "transmission": "5MT",
          "exShowroomPrice": 895000,
          "mileage": {
            "value": 21.5,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start"
          ],
          "priceEstimated": true
        },
        {
          "id": "maruti-fronx-10",
          "name": "Delta Plus Opt AT",
          "fuelType": "Petrol",
          "engine": "1.2L NA Petrol",
          "power": "88 PS",
          "transmission": "AGS AT",
          "exShowroomPrice": 946000,
          "mileage": {
            "value": 22.89,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "automatic_trans"
          ],
          "priceEstimated": true
        },
        {
          "id": "maruti-fronx-11",
          "name": "Zeta Turbo MT",
          "fuelType": "Turbo-Petrol",
          "engine": "1.0L Turbo Petrol",
          "power": "99 PS",
          "transmission": "5MT",
          "exShowroomPrice": 974000,
          "mileage": {
            "value": 21.5,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start"
          ],
          "priceEstimated": true
        },
        {
          "id": "maruti-fronx-12",
          "name": "Alpha Turbo MT",
          "fuelType": "Turbo-Petrol",
          "engine": "1.0L Turbo Petrol",
          "power": "99 PS",
          "transmission": "5MT",
          "exShowroomPrice": 1059000,
          "mileage": {
            "value": 21.5,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers"
          ],
          "priceEstimated": true
        },
        {
          "id": "maruti-fronx-13",
          "name": "Zeta Turbo AT",
          "fuelType": "Turbo-Petrol",
          "engine": "1.0L Turbo Petrol",
          "power": "99 PS",
          "transmission": "6-Speed AT",
          "exShowroomPrice": 1102000,
          "mileage": {
            "value": 20.01,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans"
          ],
          "priceEstimated": true
        },
        {
          "id": "maruti-fronx-14",
          "name": "Alpha Turbo AT",
          "fuelType": "Turbo-Petrol",
          "engine": "1.0L Turbo Petrol",
          "power": "99 PS",
          "transmission": "6-Speed AT",
          "exShowroomPrice": 1194000,
          "mileage": {
            "value": 20.01,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans"
          ],
          "priceEstimated": false
        }
      ],
      "sourceNotes": "CarLelo variant table, Sep 2026. Dec 2026: Maruti Suzuki +0.31% avg (22 Nov 2026) applied as an ESTIMATE (company has not published a model-wise sheet); verify with a dealer quote. Anchor variants set to Autocar India's 4 Dec 2026 prices; the rest still carry the +0.31% estimate."
    },
    {
      "id": "hyundai-creta",
      "brand": "Hyundai",
      "model": "Creta",
      "segment": "Midsize SUV",
      "bodyType": "SUV",
      "seating": 5,
      "safety": {
        "agency": "Not crash-tested by Bharat NCAP",
        "adultStars": null,
        "childStars": null,
        "testYear": null,
        "notes": "Not Bharat NCAP tested. Global NCAP 2022 (older protocol): 3 stars adult / 3 stars child. The current facelift has not been re-tested \u2014 notable, given nearly every rival here now carries a 5-star Bharat NCAP result."
      },
      "variants": [
        {
          "id": "hyundai-creta-1",
          "name": "E",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "115 PS / 144 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1096000,
          "mileage": {
            "value": 17.4,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags"
          ],
          "priceEstimated": true
        },
        {
          "id": "hyundai-creta-2",
          "name": "EX",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "115 PS / 144 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1213000,
          "mileage": {
            "value": 17.4,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags"
          ],
          "priceEstimated": true
        },
        {
          "id": "hyundai-creta-3",
          "name": "E Diesel",
          "fuelType": "Diesel",
          "engine": "1.5L U2 CRDi",
          "power": "116 PS / 250 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1256000,
          "mileage": {
            "value": 21.8,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags",
            "diesel"
          ],
          "priceEstimated": true
        },
        {
          "id": "hyundai-creta-4",
          "name": "S(O)",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "115 PS / 144 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1428000,
          "mileage": {
            "value": 17.4,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls"
          ],
          "priceEstimated": true
        },
        {
          "id": "hyundai-creta-5",
          "name": "S(O) IVT",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "115 PS / 144 Nm",
          "transmission": "IVT",
          "exShowroomPrice": 1548000,
          "mileage": {
            "value": 17.7,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "automatic_trans"
          ],
          "priceEstimated": true
        },
        {
          "id": "hyundai-creta-6",
          "name": "SX",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "115 PS / 144 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1512000,
          "mileage": {
            "value": 17.4,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start"
          ],
          "priceEstimated": true
        },
        {
          "id": "hyundai-creta-7",
          "name": "SX Premium",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "115 PS / 144 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1642000,
          "mileage": {
            "value": 17.4,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start"
          ],
          "priceEstimated": true
        },
        {
          "id": "hyundai-creta-8",
          "name": "SX Diesel AT",
          "fuelType": "Diesel",
          "engine": "1.5L U2 CRDi",
          "power": "116 PS / 250 Nm",
          "transmission": "6AT",
          "exShowroomPrice": 1788000,
          "mileage": {
            "value": 19.1,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "automatic_trans",
            "diesel"
          ],
          "priceEstimated": true
        },
        {
          "id": "hyundai-creta-9",
          "name": "SX(O) Turbo DCT",
          "fuelType": "Turbo-Petrol",
          "engine": "1.5L Turbo GDi",
          "power": "160 PS / 253 Nm",
          "transmission": "7-Speed DCT",
          "exShowroomPrice": 1908000,
          "mileage": {
            "value": 18.4,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans"
          ],
          "priceEstimated": true
        },
        {
          "id": "hyundai-creta-10",
          "name": "SX(O) Diesel AT",
          "fuelType": "Diesel",
          "engine": "1.5L U2 CRDi",
          "power": "116 PS / 250 Nm",
          "transmission": "6AT",
          "exShowroomPrice": 1908000,
          "mileage": {
            "value": 19.1,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans",
            "diesel"
          ],
          "priceEstimated": true
        },
        {
          "id": "hyundai-creta-11",
          "name": "King",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "115 PS / 144 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1736000,
          "mileage": {
            "value": 17.4,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers"
          ],
          "priceEstimated": true
        },
        {
          "id": "hyundai-creta-12",
          "name": "King Turbo DCT DT",
          "fuelType": "Turbo-Petrol",
          "engine": "1.5L Turbo GDi",
          "power": "160 PS / 253 Nm",
          "transmission": "7-Speed DCT",
          "exShowroomPrice": 2014000,
          "mileage": {
            "value": 18.4,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans"
          ],
          "priceEstimated": true
        }
      ],
      "sourceNotes": "CarDekho, Sep 2026. No CNG option. Some mid-trim prices marked approximate in the source. Dec 2026: Hyundai up to Rs 8,000 (1 Dec 2026); modelled as +0.5% capped at Rs 8,000 applied as an ESTIMATE (company has not published a model-wise sheet); verify with a dealer quote."
    },
    {
      "id": "kia-seltos",
      "brand": "Kia",
      "model": "Seltos",
      "segment": "Midsize SUV",
      "bodyType": "SUV",
      "seating": 5,
      "safety": {
        "agency": "Bharat NCAP",
        "adultStars": 5,
        "childStars": 5,
        "testYear": 2026,
        "notes": "5-star Bharat NCAP \u2014 Adult 31.70/32, Child 45/49. Kia states it is the highest-scoring ICE vehicle Bharat NCAP has tested to date."
      },
      "variants": [
        {
          "id": "kia-seltos-1",
          "name": "HTE MT",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "115 PS / 144 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1099000,
          "mileage": {
            "value": 17.0,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags"
          ]
        },
        {
          "id": "kia-seltos-2",
          "name": "HTE MT Diesel",
          "fuelType": "Diesel",
          "engine": "1.5L Diesel",
          "power": "116 PS / 250 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1259000,
          "mileage": {
            "value": 20.7,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags",
            "diesel"
          ]
        },
        {
          "id": "kia-seltos-3",
          "name": "HTE(O) iMT Turbo",
          "fuelType": "Turbo-Petrol",
          "engine": "1.5L Turbo",
          "power": "160 PS / 253 Nm",
          "transmission": "6-iMT",
          "exShowroomPrice": 1289000,
          "mileage": {
            "value": 17.7,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags",
            "automatic_trans"
          ]
        },
        {
          "id": "kia-seltos-4",
          "name": "HTK MT",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "115 PS / 144 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1309000,
          "mileage": {
            "value": 17.0,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls"
          ]
        },
        {
          "id": "kia-seltos-5",
          "name": "HTK(O) CVT",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "115 PS / 144 Nm",
          "transmission": "CVT",
          "exShowroomPrice": 1549000,
          "mileage": {
            "value": 17.9,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "automatic_trans"
          ]
        },
        {
          "id": "kia-seltos-6",
          "name": "HTK AT Diesel",
          "fuelType": "Diesel",
          "engine": "1.5L Diesel",
          "power": "116 PS / 250 Nm",
          "transmission": "6AT",
          "exShowroomPrice": 1599000,
          "mileage": {
            "value": 19.1,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "automatic_trans",
            "diesel"
          ]
        },
        {
          "id": "kia-seltos-7",
          "name": "HTK(O) DCT Turbo",
          "fuelType": "Turbo-Petrol",
          "engine": "1.5L Turbo",
          "power": "160 PS / 253 Nm",
          "transmission": "7-Speed DCT",
          "exShowroomPrice": 1629000,
          "mileage": {
            "value": 17.9,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "automatic_trans"
          ]
        },
        {
          "id": "kia-seltos-8",
          "name": "HTX CVT",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "115 PS / 144 Nm",
          "transmission": "CVT",
          "exShowroomPrice": 1689000,
          "mileage": {
            "value": 17.9,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "automatic_trans"
          ]
        },
        {
          "id": "kia-seltos-9",
          "name": "HTX DCT Turbo",
          "fuelType": "Turbo-Petrol",
          "engine": "1.5L Turbo",
          "power": "160 PS / 253 Nm",
          "transmission": "7-Speed DCT",
          "exShowroomPrice": 1769000,
          "mileage": {
            "value": 17.9,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "automatic_trans"
          ]
        },
        {
          "id": "kia-seltos-10",
          "name": "HTX AT Diesel",
          "fuelType": "Diesel",
          "engine": "1.5L Diesel",
          "power": "116 PS / 250 Nm",
          "transmission": "6AT",
          "exShowroomPrice": 1849000,
          "mileage": {
            "value": 19.1,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "automatic_trans",
            "diesel"
          ]
        },
        {
          "id": "kia-seltos-11",
          "name": "GTX / X-Line DCT",
          "fuelType": "Turbo-Petrol",
          "engine": "1.5L Turbo",
          "power": "160 PS / 253 Nm",
          "transmission": "7-Speed DCT",
          "exShowroomPrice": 1919000,
          "mileage": {
            "value": 17.9,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans"
          ]
        },
        {
          "id": "kia-seltos-12",
          "name": "GTX(A) AT Diesel",
          "fuelType": "Diesel",
          "engine": "1.5L Diesel",
          "power": "116 PS / 250 Nm",
          "transmission": "6AT",
          "exShowroomPrice": 1999000,
          "mileage": {
            "value": 19.1,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans",
            "diesel"
          ]
        }
      ],
      "sourceNotes": "New-generation MY2026 Seltos, CarDekho launch pricing. Mileage figures were not published per-variant at launch \u2014 values shown are segment-typical estimates for the engine, flagged as approximate. Dec 2026: no December revision announced; price is the Sep 2026 figure, not re-verified model-by-model."
    },
    {
      "id": "maruti-grand-vitara",
      "brand": "Maruti Suzuki",
      "model": "Grand Vitara",
      "segment": "Midsize SUV",
      "bodyType": "SUV",
      "seating": 5,
      "safety": {
        "agency": "Bharat NCAP result not published",
        "adultStars": null,
        "childStars": null,
        "testYear": null,
        "notes": "The Grand Vitara underwent Bharat NCAP crash testing (images leaked mid-2024) but NO official star rating has ever been published. Never tested by Global NCAP either. An unpublished result after testing is worth asking your dealer about."
      },
      "variants": [
        {
          "id": "maruti-grand-vitara-1",
          "name": "Sigma",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "87 bhp / 121.5 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 1077000,
          "mileage": {
            "value": 21.11,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags"
          ],
          "priceEstimated": false
        },
        {
          "id": "maruti-grand-vitara-2",
          "name": "Delta",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "87 bhp / 121.5 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 1219000,
          "mileage": {
            "value": 21.11,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls"
          ],
          "priceEstimated": true
        },
        {
          "id": "maruti-grand-vitara-3",
          "name": "Delta CNG",
          "fuelType": "CNG",
          "engine": "1.5L Petrol+CNG",
          "power": "88 bhp / 121 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 1304000,
          "mileage": {
            "value": 26.6,
            "unit": "km/kg"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "cng"
          ],
          "priceEstimated": true
        },
        {
          "id": "maruti-grand-vitara-4",
          "name": "Delta AT",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "87 bhp / 121.5 Nm",
          "transmission": "6AT",
          "exShowroomPrice": 1354000,
          "mileage": {
            "value": 20.58,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "automatic_trans"
          ],
          "priceEstimated": true
        },
        {
          "id": "maruti-grand-vitara-5",
          "name": "Zeta",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "87 bhp / 121.5 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 1379000,
          "mileage": {
            "value": 21.11,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start"
          ],
          "priceEstimated": true
        },
        {
          "id": "maruti-grand-vitara-6",
          "name": "Zeta CNG",
          "fuelType": "CNG",
          "engine": "1.5L Petrol+CNG",
          "power": "88 bhp / 121 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 1465000,
          "mileage": {
            "value": 26.6,
            "unit": "km/kg"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "cng"
          ],
          "priceEstimated": true
        },
        {
          "id": "maruti-grand-vitara-7",
          "name": "Zeta AT",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "87 bhp / 121.5 Nm",
          "transmission": "6AT",
          "exShowroomPrice": 1515000,
          "mileage": {
            "value": 20.58,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "automatic_trans"
          ],
          "priceEstimated": true
        },
        {
          "id": "maruti-grand-vitara-8",
          "name": "Alpha",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "87 bhp / 121.5 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 1530000,
          "mileage": {
            "value": 21.11,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers"
          ],
          "priceEstimated": true
        },
        {
          "id": "maruti-grand-vitara-9",
          "name": "Delta+ Hybrid",
          "fuelType": "Hybrid",
          "engine": "1.5L Strong Hybrid",
          "power": "114 bhp / 141 Nm",
          "transmission": "e-CVT",
          "exShowroomPrice": 1673000,
          "mileage": {
            "value": 27.97,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "automatic_trans",
            "hybrid"
          ],
          "priceEstimated": true
        },
        {
          "id": "maruti-grand-vitara-10",
          "name": "Zeta+ Hybrid",
          "fuelType": "Hybrid",
          "engine": "1.5L Strong Hybrid",
          "power": "114 bhp / 141 Nm",
          "transmission": "e-CVT",
          "exShowroomPrice": 1803000,
          "mileage": {
            "value": 27.97,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "automatic_trans",
            "hybrid"
          ],
          "priceEstimated": true
        },
        {
          "id": "maruti-grand-vitara-11",
          "name": "Alpha AWD AT",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol AllGrip",
          "power": "87 bhp / 121.5 Nm",
          "transmission": "6AT AWD",
          "exShowroomPrice": 1811000,
          "mileage": {
            "value": 19.38,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans",
            "awd"
          ],
          "priceEstimated": true
        },
        {
          "id": "maruti-grand-vitara-12",
          "name": "Alpha+ Opt Hybrid",
          "fuelType": "Hybrid",
          "engine": "1.5L Strong Hybrid",
          "power": "114 bhp / 141 Nm",
          "transmission": "e-CVT",
          "exShowroomPrice": 1983000,
          "mileage": {
            "value": 27.97,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans",
            "hybrid"
          ],
          "priceEstimated": true
        }
      ],
      "sourceNotes": "CarDekho, Sep 2026. The strong hybrid's 27.97 kmpl is the best fuel economy of any petrol SUV in this dataset. Dec 2026: Maruti Suzuki +0.31% avg (22 Nov 2026) applied as an ESTIMATE (company has not published a model-wise sheet); verify with a dealer quote. Anchor variants set to Autocar India's 4 Dec 2026 prices; the rest still carry the +0.31% estimate."
    },
    {
      "id": "toyota-hyryder",
      "brand": "Toyota",
      "model": "Urban Cruiser Hyryder",
      "segment": "Midsize SUV",
      "bodyType": "SUV",
      "seating": 5,
      "safety": {
        "agency": "Not crash-tested by Bharat NCAP or Global NCAP",
        "adultStars": null,
        "childStars": null,
        "testYear": null,
        "notes": "No published crash-test rating. (The older, unrelated Toyota 'Urban Cruiser' \u2014 a rebadged Brezza \u2014 scored 4 stars at Global NCAP in 2022; that does NOT apply to the Hyryder.)"
      },
      "variants": [
        {
          "id": "toyota-hyryder-1",
          "name": "E",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "87 bhp / 121.5 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 1131000,
          "mileage": {
            "value": 21.12,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags"
          ]
        },
        {
          "id": "toyota-hyryder-2",
          "name": "S",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "87 bhp / 121.5 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 1270000,
          "mileage": {
            "value": 21.12,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls"
          ]
        },
        {
          "id": "toyota-hyryder-3",
          "name": "S CNG",
          "fuelType": "CNG",
          "engine": "1.5L Petrol+CNG",
          "power": "88 bhp / 121 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 1340000,
          "mileage": {
            "value": 26.6,
            "unit": "km/kg"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "cng"
          ]
        },
        {
          "id": "toyota-hyryder-4",
          "name": "G AT",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "87 bhp / 121.5 Nm",
          "transmission": "6AT",
          "exShowroomPrice": 1470000,
          "mileage": {
            "value": 20.58,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "automatic_trans"
          ]
        },
        {
          "id": "toyota-hyryder-5",
          "name": "G Opt",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "87 bhp / 121.5 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 1530000,
          "mileage": {
            "value": 21.12,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start"
          ]
        },
        {
          "id": "toyota-hyryder-6",
          "name": "V AT",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "87 bhp / 121.5 Nm",
          "transmission": "6AT",
          "exShowroomPrice": 1650000,
          "mileage": {
            "value": 20.58,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans"
          ]
        },
        {
          "id": "toyota-hyryder-7",
          "name": "G Hybrid",
          "fuelType": "Hybrid",
          "engine": "1.5L Strong Hybrid",
          "power": "114 bhp / 141 Nm",
          "transmission": "e-CVT",
          "exShowroomPrice": 1700000,
          "mileage": {
            "value": 27.97,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "automatic_trans",
            "hybrid"
          ]
        },
        {
          "id": "toyota-hyryder-8",
          "name": "V Hybrid",
          "fuelType": "Hybrid",
          "engine": "1.5L Strong Hybrid",
          "power": "114 bhp / 141 Nm",
          "transmission": "e-CVT",
          "exShowroomPrice": 1950000,
          "mileage": {
            "value": 27.97,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans",
            "hybrid"
          ]
        },
        {
          "id": "toyota-hyryder-9",
          "name": "V AWD Hybrid",
          "fuelType": "Hybrid",
          "engine": "1.5L Strong Hybrid E-4WD",
          "power": "114 bhp / 141 Nm",
          "transmission": "e-CVT AWD",
          "exShowroomPrice": 2000000,
          "mileage": {
            "value": 25.0,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans",
            "hybrid",
            "awd"
          ]
        },
        {
          "id": "toyota-hyryder-10",
          "name": "V Aero Black Edition Hybrid",
          "fuelType": "Hybrid",
          "engine": "1.5L Strong Hybrid",
          "power": "114 bhp / 141 Nm",
          "transmission": "e-CVT",
          "exShowroomPrice": 2031000,
          "mileage": {
            "value": 27.97,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans",
            "hybrid"
          ]
        }
      ],
      "sourceNotes": "CarDekho, Sep 2026. Mechanical twin of the Grand Vitara; several mid-trim prices approximate in source. Dec 2026: no December revision announced; price is the Sep 2026 figure, not re-verified model-by-model."
    },
    {
      "id": "mahindra-xuv3xo",
      "brand": "Mahindra",
      "model": "XUV 3XO",
      "segment": "Sub-4m Compact SUV",
      "bodyType": "SUV",
      "seating": 5,
      "safety": {
        "agency": "Bharat NCAP",
        "adultStars": 5,
        "childStars": 5,
        "testYear": 2024,
        "notes": "5-star Bharat NCAP \u2014 Adult 29.36/32, Child 43/49."
      },
      "variants": [
        {
          "id": "mahindra-xuv3xo-1",
          "name": "MX1",
          "fuelType": "Petrol",
          "engine": "1.2L Turbo mStallion",
          "power": "129 PS / 230 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 779000,
          "mileage": {
            "value": 18.89,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags"
          ]
        },
        {
          "id": "mahindra-xuv3xo-2",
          "name": "MX3",
          "fuelType": "Petrol",
          "engine": "1.2L Turbo mStallion",
          "power": "129 PS / 230 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 928500,
          "mileage": {
            "value": 18.89,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls"
          ]
        },
        {
          "id": "mahindra-xuv3xo-3",
          "name": "MX2 Pro Diesel",
          "fuelType": "Diesel",
          "engine": "1.5L Diesel",
          "power": "110 PS / 200 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 999901,
          "mileage": {
            "value": 20.6,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags",
            "diesel"
          ]
        },
        {
          "id": "mahindra-xuv3xo-4",
          "name": "AX5",
          "fuelType": "Petrol",
          "engine": "1.2L Turbo mStallion",
          "power": "129 PS / 230 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 1029900,
          "mileage": {
            "value": 18.89,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls"
          ]
        },
        {
          "id": "mahindra-xuv3xo-5",
          "name": "MX3 AT",
          "fuelType": "Petrol",
          "engine": "1.2L Turbo mStallion",
          "power": "129 PS / 230 Nm",
          "transmission": "6AT",
          "exShowroomPrice": 1084900,
          "mileage": {
            "value": 17.96,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "automatic_trans"
          ]
        },
        {
          "id": "mahindra-xuv3xo-6",
          "name": "MX3 Diesel AMT",
          "fuelType": "Diesel",
          "engine": "1.5L Diesel",
          "power": "110 PS / 200 Nm",
          "transmission": "AMT",
          "exShowroomPrice": 1122500,
          "mileage": {
            "value": 21.2,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "automatic_trans",
            "diesel"
          ]
        },
        {
          "id": "mahindra-xuv3xo-7",
          "name": "AX5 AT",
          "fuelType": "Petrol",
          "engine": "1.2L Turbo mStallion",
          "power": "129 PS / 230 Nm",
          "transmission": "6AT",
          "exShowroomPrice": 1188000,
          "mileage": {
            "value": 17.96,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "automatic_trans"
          ]
        },
        {
          "id": "mahindra-xuv3xo-8",
          "name": "AX5 Diesel AMT",
          "fuelType": "Diesel",
          "engine": "1.5L Diesel",
          "power": "110 PS / 200 Nm",
          "transmission": "AMT",
          "exShowroomPrice": 1219500,
          "mileage": {
            "value": 21.2,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "automatic_trans",
            "diesel"
          ]
        },
        {
          "id": "mahindra-xuv3xo-9",
          "name": "AX7 Turbo",
          "fuelType": "Petrol",
          "engine": "1.2L Turbo mStallion",
          "power": "129 PS / 230 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 1219500,
          "mileage": {
            "value": 20.1,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers"
          ]
        },
        {
          "id": "mahindra-xuv3xo-10",
          "name": "AX7 Diesel AMT",
          "fuelType": "Diesel",
          "engine": "1.5L Diesel",
          "power": "110 PS / 200 Nm",
          "transmission": "AMT",
          "exShowroomPrice": 1379500,
          "mileage": {
            "value": 21.2,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans",
            "diesel"
          ]
        },
        {
          "id": "mahindra-xuv3xo-11",
          "name": "AX7 L Diesel",
          "fuelType": "Diesel",
          "engine": "1.5L Diesel",
          "power": "110 PS / 200 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 1407500,
          "mileage": {
            "value": 20.6,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "diesel"
          ]
        },
        {
          "id": "mahindra-xuv3xo-12",
          "name": "AX7 L Turbo AT",
          "fuelType": "Petrol",
          "engine": "1.2L Turbo mStallion",
          "power": "129 PS / 230 Nm",
          "transmission": "6AT",
          "exShowroomPrice": 1503500,
          "mileage": {
            "value": 18.2,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans"
          ]
        }
      ],
      "sourceNotes": "CarDekho, Sep 2026. Dec 2026: no December revision announced; price is the Sep 2026 figure, not re-verified model-by-model."
    },
    {
      "id": "mahindra-scorpion",
      "brand": "Mahindra",
      "model": "Scorpio N",
      "segment": "Full-size SUV",
      "bodyType": "SUV",
      "seating": 7,
      "safety": {
        "agency": "Not crash-tested by Bharat NCAP",
        "adultStars": null,
        "childStars": null,
        "testYear": null,
        "notes": "Not Bharat NCAP tested. Global NCAP 2022 (updated protocol): 5 stars adult (29.25/34), but only 3 stars child (28.93/49) \u2014 the child score is the weak spot if you carry kids."
      },
      "variants": [
        {
          "id": "mahindra-scorpion-1",
          "name": "Z2 Petrol MT",
          "fuelType": "Turbo-Petrol",
          "engine": "2.0L mStallion Turbo",
          "power": "203 PS / 380 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1369000,
          "mileage": {
            "value": 12.0,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags",
            "seven_seater"
          ]
        },
        {
          "id": "mahindra-scorpion-2",
          "name": "Z2 Diesel MT",
          "fuelType": "Diesel",
          "engine": "2.2L mHawk",
          "power": "175 PS / 400 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1419000,
          "mileage": {
            "value": 15.0,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags",
            "diesel",
            "seven_seater"
          ]
        },
        {
          "id": "mahindra-scorpion-3",
          "name": "Z4 Petrol MT",
          "fuelType": "Turbo-Petrol",
          "engine": "2.0L mStallion Turbo",
          "power": "203 PS / 380 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1557000,
          "mileage": {
            "value": 12.0,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "seven_seater"
          ]
        },
        {
          "id": "mahindra-scorpion-4",
          "name": "Z4 Diesel 4WD MT",
          "fuelType": "Diesel",
          "engine": "2.2L mHawk",
          "power": "175 PS / 400 Nm",
          "transmission": "6MT 4WD",
          "exShowroomPrice": 1803000,
          "mileage": {
            "value": 14.0,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "diesel",
            "awd",
            "seven_seater"
          ]
        },
        {
          "id": "mahindra-scorpion-5",
          "name": "Z6 Diesel AT",
          "fuelType": "Diesel",
          "engine": "2.2L mHawk",
          "power": "175 PS / 400 Nm",
          "transmission": "6AT",
          "exShowroomPrice": 1880000,
          "mileage": {
            "value": 14.5,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "automatic_trans",
            "diesel",
            "seven_seater"
          ]
        },
        {
          "id": "mahindra-scorpion-6",
          "name": "Z8S Petrol AT",
          "fuelType": "Turbo-Petrol",
          "engine": "2.0L mStallion Turbo",
          "power": "203 PS / 380 Nm",
          "transmission": "6AT",
          "exShowroomPrice": 1926000,
          "mileage": {
            "value": 11.5,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "automatic_trans",
            "seven_seater"
          ]
        },
        {
          "id": "mahindra-scorpion-7",
          "name": "Z8T Diesel 4WD AT",
          "fuelType": "Diesel",
          "engine": "2.2L mHawk",
          "power": "175 PS / 400 Nm",
          "transmission": "6AT 4WD",
          "exShowroomPrice": 2300000,
          "mileage": {
            "value": 14.0,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans",
            "diesel",
            "awd",
            "seven_seater"
          ]
        },
        {
          "id": "mahindra-scorpion-8",
          "name": "Z8L 7-Seater Diesel AT",
          "fuelType": "Diesel",
          "engine": "2.2L mHawk",
          "power": "175 PS / 400 Nm",
          "transmission": "6AT",
          "exShowroomPrice": 2400000,
          "mileage": {
            "value": 14.5,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans",
            "diesel",
            "seven_seater"
          ]
        },
        {
          "id": "mahindra-scorpion-9",
          "name": "Z8L 7-Seater Diesel 4WD AT",
          "fuelType": "Diesel",
          "engine": "2.2L mHawk",
          "power": "175 PS / 400 Nm",
          "transmission": "6AT 4WD",
          "exShowroomPrice": 2549000,
          "mileage": {
            "value": 14.0,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans",
            "diesel",
            "awd",
            "seven_seater"
          ]
        }
      ],
      "sourceNotes": "CarDekho, Sep 2026. Mileage figures NOT published per-variant by Mahindra \u2014 values shown are typical real-world estimates for these engines and should be treated as indicative only. Dec 2026: no December revision announced; price is the Sep 2026 figure, not re-verified model-by-model."
    },
    {
      "id": "mahindra-thar-roxx",
      "brand": "Mahindra",
      "model": "Thar Roxx",
      "segment": "Lifestyle/Off-road SUV",
      "bodyType": "SUV",
      "seating": 5,
      "safety": {
        "agency": "Bharat NCAP",
        "adultStars": 5,
        "childStars": 5,
        "testYear": 2024,
        "notes": "5-star Bharat NCAP \u2014 Adult 31.09/32, Child 45/49. Mahindra states this is the highest ICE score Bharat NCAP had recorded at the time."
      },
      "variants": [
        {
          "id": "mahindra-thar-roxx-1",
          "name": "MX1 RWD Petrol",
          "fuelType": "Turbo-Petrol",
          "engine": "2.0L Turbo Petrol",
          "power": "160 PS / 330 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1252000,
          "mileage": {
            "value": 12.4,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags"
          ]
        },
        {
          "id": "mahindra-thar-roxx-2",
          "name": "MX1 RWD Diesel",
          "fuelType": "Diesel",
          "engine": "2.2L Diesel",
          "power": "150 PS / 330 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1423000,
          "mileage": {
            "value": 15.2,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags",
            "diesel"
          ]
        },
        {
          "id": "mahindra-thar-roxx-3",
          "name": "MX3 RWD AT",
          "fuelType": "Turbo-Petrol",
          "engine": "2.0L Turbo Petrol",
          "power": "160 PS / 330 Nm",
          "transmission": "6AT",
          "exShowroomPrice": 1528000,
          "mileage": {
            "value": 12.4,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "automatic_trans"
          ]
        },
        {
          "id": "mahindra-thar-roxx-4",
          "name": "MX5 RWD Petrol",
          "fuelType": "Turbo-Petrol",
          "engine": "2.0L Turbo Petrol",
          "power": "160 PS / 330 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1652000,
          "mileage": {
            "value": 12.4,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls"
          ]
        },
        {
          "id": "mahindra-thar-roxx-5",
          "name": "MX5 RWD Diesel",
          "fuelType": "Diesel",
          "engine": "2.2L Diesel",
          "power": "173 PS / 370 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1702000,
          "mileage": {
            "value": 15.2,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "diesel"
          ]
        },
        {
          "id": "mahindra-thar-roxx-6",
          "name": "AX3L RWD Diesel",
          "fuelType": "Diesel",
          "engine": "2.2L Diesel",
          "power": "173 PS / 370 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1728000,
          "mileage": {
            "value": 15.2,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "diesel"
          ]
        },
        {
          "id": "mahindra-thar-roxx-7",
          "name": "AX5L RWD Diesel AT",
          "fuelType": "Diesel",
          "engine": "2.2L Diesel",
          "power": "173 PS / 370 Nm",
          "transmission": "6AT",
          "exShowroomPrice": 1928000,
          "mileage": {
            "value": 15.2,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "automatic_trans",
            "diesel"
          ]
        },
        {
          "id": "mahindra-thar-roxx-8",
          "name": "AX7L RWD Diesel",
          "fuelType": "Diesel",
          "engine": "2.2L Diesel",
          "power": "173 PS / 370 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1952000,
          "mileage": {
            "value": 15.2,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "diesel"
          ]
        },
        {
          "id": "mahindra-thar-roxx-9",
          "name": "AX7L 4WD Diesel AT",
          "fuelType": "Diesel",
          "engine": "2.2L Diesel",
          "power": "173 PS / 370 Nm",
          "transmission": "6AT 4WD",
          "exShowroomPrice": 2352000,
          "mileage": {
            "value": 15.2,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans",
            "diesel",
            "awd"
          ]
        }
      ],
      "sourceNotes": "CarDekho, Sep 2026. Dec 2026: no December revision announced; price is the Sep 2026 figure, not re-verified model-by-model."
    },
    {
      "id": "tata-punch",
      "brand": "Tata",
      "model": "Punch",
      "segment": "Micro SUV",
      "bodyType": "SUV",
      "seating": 5,
      "safety": {
        "agency": "Bharat NCAP",
        "adultStars": 5,
        "childStars": 5,
        "testYear": 2026,
        "notes": "5-star Bharat NCAP on the 2026 facelift \u2014 Adult 30.58/32, Child 45/49."
      },
      "variants": [
        {
          "id": "tata-punch-1",
          "name": "Smart",
          "fuelType": "Petrol",
          "engine": "1.2L NA Petrol",
          "power": "88 PS / 115 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 577000,
          "mileage": {
            "value": 20.0,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-punch-2",
          "name": "Pure",
          "fuelType": "Petrol",
          "engine": "1.2L NA Petrol",
          "power": "88 PS / 115 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 667000,
          "mileage": {
            "value": 20.0,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-punch-3",
          "name": "Pure+",
          "fuelType": "Petrol",
          "engine": "1.2L NA Petrol",
          "power": "88 PS / 115 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 720000,
          "mileage": {
            "value": 20.0,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-punch-4",
          "name": "Pure+ AMT",
          "fuelType": "Petrol",
          "engine": "1.2L NA Petrol",
          "power": "88 PS / 115 Nm",
          "transmission": "AMT",
          "exShowroomPrice": 778000,
          "mileage": {
            "value": 20.0,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "automatic_trans"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-punch-5",
          "name": "Adventure",
          "fuelType": "Petrol",
          "engine": "1.2L NA Petrol",
          "power": "88 PS / 115 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 780000,
          "mileage": {
            "value": 20.0,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-punch-6",
          "name": "Pure+ CNG",
          "fuelType": "CNG",
          "engine": "1.2L NA Petrol CNG",
          "power": "73.5 PS / 103 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 823000,
          "mileage": {
            "value": 26.0,
            "unit": "km/kg"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "cng"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-punch-7",
          "name": "Adventure Turbo",
          "fuelType": "Turbo-Petrol",
          "engine": "1.2L Turbo Petrol",
          "power": "120 PS / 170 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 850000,
          "mileage": {
            "value": 18.5,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-punch-8",
          "name": "Accomplished",
          "fuelType": "Petrol",
          "engine": "1.2L NA Petrol",
          "power": "88 PS / 115 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 850000,
          "mileage": {
            "value": 20.0,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-punch-9",
          "name": "Accomplished+S",
          "fuelType": "Petrol",
          "engine": "1.2L NA Petrol",
          "power": "88 PS / 115 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 921000,
          "mileage": {
            "value": 20.0,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-punch-10",
          "name": "Adventure CNG AMT",
          "fuelType": "CNG",
          "engine": "1.2L NA Petrol CNG",
          "power": "73.5 PS / 103 Nm",
          "transmission": "AMT",
          "exShowroomPrice": 941000,
          "mileage": {
            "value": 26.0,
            "unit": "km/kg"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "automatic_trans",
            "cng"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-punch-11",
          "name": "Accomplished+S Turbo",
          "fuelType": "Turbo-Petrol",
          "engine": "1.2L Turbo Petrol",
          "power": "120 PS / 170 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1001000,
          "mileage": {
            "value": 18.5,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-punch-12",
          "name": "Accomplished+S AMT CNG",
          "fuelType": "CNG",
          "engine": "1.2L NA Petrol CNG",
          "power": "73.5 PS / 103 Nm",
          "transmission": "AMT",
          "exShowroomPrice": 1081000,
          "mileage": {
            "value": 26.0,
            "unit": "km/kg"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans",
            "cng"
          ],
          "priceEstimated": true
        }
      ],
      "sourceNotes": "V3Cars variant table (stamped 1 Sep 2026, after Tata's Sep rise) with the Dec 2026 +0.5% applied as an ESTIMATE. Earlier dataset prices were lower by up to ~Rs 20,000."
    },
    {
      "id": "maruti-brezza",
      "brand": "Maruti Suzuki",
      "model": "Brezza",
      "segment": "Sub-4m Compact SUV",
      "bodyType": "SUV",
      "seating": 5,
      "safety": {
        "agency": "Bharat NCAP",
        "adultStars": 5,
        "childStars": 5,
        "testYear": 2026,
        "notes": "5-star Bharat NCAP on the 2026 facelift \u2014 Adult 30.41/32, Child 43/49."
      },
      "variants": [
        {
          "id": "maruti-brezza-1",
          "name": "LXI Turbo",
          "fuelType": "Turbo-Petrol",
          "engine": "1.0L Turbo (mild-hybrid)",
          "power": "110 PS / 170 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 755000,
          "mileage": {
            "value": 20.47,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags"
          ],
          "priceEstimated": false
        },
        {
          "id": "maruti-brezza-2",
          "name": "LXI",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol (mild-hybrid)",
          "power": "103 PS / 139 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 833000,
          "mileage": {
            "value": 21.09,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags"
          ],
          "priceEstimated": true
        },
        {
          "id": "maruti-brezza-3",
          "name": "VXI Turbo",
          "fuelType": "Turbo-Petrol",
          "engine": "1.0L Turbo",
          "power": "110 PS / 170 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 858000,
          "mileage": {
            "value": 19.96,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls"
          ],
          "priceEstimated": true
        },
        {
          "id": "maruti-brezza-4",
          "name": "VXI",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "103 PS / 139 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 929000,
          "mileage": {
            "value": 21.09,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls"
          ],
          "priceEstimated": true
        },
        {
          "id": "maruti-brezza-5",
          "name": "LXI CNG",
          "fuelType": "CNG",
          "engine": "1.5L Petrol+CNG",
          "power": "88 PS / 121.5 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 933000,
          "mileage": {
            "value": 26.9,
            "unit": "km/kg"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags",
            "cng"
          ],
          "priceEstimated": true
        },
        {
          "id": "maruti-brezza-6",
          "name": "ZXI Turbo",
          "fuelType": "Turbo-Petrol",
          "engine": "1.0L Turbo",
          "power": "110 PS / 170 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 988000,
          "mileage": {
            "value": 19.96,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start"
          ],
          "priceEstimated": true
        },
        {
          "id": "maruti-brezza-7",
          "name": "VXI AT",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "103 PS / 139 Nm",
          "transmission": "6AT",
          "exShowroomPrice": 1064000,
          "mileage": {
            "value": 20.17,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "automatic_trans"
          ],
          "priceEstimated": true
        },
        {
          "id": "maruti-brezza-8",
          "name": "ZXI+ Turbo",
          "fuelType": "Turbo-Petrol",
          "engine": "1.0L Turbo",
          "power": "110 PS / 170 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1119000,
          "mileage": {
            "value": 19.96,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers"
          ],
          "priceEstimated": true
        },
        {
          "id": "maruti-brezza-9",
          "name": "ZXI AT",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "103 PS / 139 Nm",
          "transmission": "6AT",
          "exShowroomPrice": 1189000,
          "mileage": {
            "value": 20.17,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "automatic_trans"
          ],
          "priceEstimated": true
        },
        {
          "id": "maruti-brezza-10",
          "name": "ZXI+ AT",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "103 PS / 139 Nm",
          "transmission": "6AT",
          "exShowroomPrice": 1360000,
          "mileage": {
            "value": 20.17,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans"
          ],
          "priceEstimated": false
        }
      ],
      "sourceNotes": "CarDekho, 2026 facelift pricing. Dec 2026: Maruti Suzuki +0.31% avg (22 Nov 2026) applied as an ESTIMATE (company has not published a model-wise sheet); verify with a dealer quote. Anchor variants set to Autocar India's 4 Dec 2026 prices; the rest still carry the +0.31% estimate."
    },
    {
      "id": "hyundai-venue",
      "brand": "Hyundai",
      "model": "Venue",
      "segment": "Sub-4m Compact SUV",
      "bodyType": "SUV",
      "seating": 5,
      "safety": {
        "agency": "Bharat NCAP",
        "adultStars": 5,
        "childStars": 5,
        "testYear": 2026,
        "notes": "5-star Bharat NCAP \u2014 Adult 31.15/32, Child 44.46/49."
      },
      "variants": [
        {
          "id": "hyundai-venue-1",
          "name": "HX 2",
          "fuelType": "Petrol",
          "engine": "1.0L NA Petrol",
          "power": "82 bhp / 115 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 804000,
          "mileage": {
            "value": 18.5,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags"
          ],
          "priceEstimated": true
        },
        {
          "id": "hyundai-venue-2",
          "name": "HX 4",
          "fuelType": "Petrol",
          "engine": "1.0L NA Petrol",
          "power": "82 bhp / 115 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 904000,
          "mileage": {
            "value": 18.5,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags"
          ],
          "priceEstimated": true
        },
        {
          "id": "hyundai-venue-3",
          "name": "HX 5",
          "fuelType": "Petrol",
          "engine": "1.0L NA Petrol",
          "power": "82 bhp / 115 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 960000,
          "mileage": {
            "value": 18.5,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls"
          ],
          "priceEstimated": true
        },
        {
          "id": "hyundai-venue-4",
          "name": "HX 2 Diesel",
          "fuelType": "Diesel",
          "engine": "1.5L Diesel",
          "power": "114 bhp / 250 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1000000,
          "mileage": {
            "value": 20.99,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags",
            "diesel"
          ],
          "priceEstimated": true
        },
        {
          "id": "hyundai-venue-5",
          "name": "HX 6",
          "fuelType": "Petrol",
          "engine": "1.0L NA Petrol",
          "power": "82 bhp / 115 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 1048000,
          "mileage": {
            "value": 18.5,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start"
          ],
          "priceEstimated": true
        },
        {
          "id": "hyundai-venue-6",
          "name": "HX 6T Turbo",
          "fuelType": "Turbo-Petrol",
          "engine": "1.2L Turbo",
          "power": "120 bhp / 172 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1094000,
          "mileage": {
            "value": 18.5,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start"
          ],
          "priceEstimated": true
        },
        {
          "id": "hyundai-venue-7",
          "name": "HX 5 Turbo DCT",
          "fuelType": "Turbo-Petrol",
          "engine": "1.2L Turbo",
          "power": "120 bhp / 172 Nm",
          "transmission": "7-Speed DCT",
          "exShowroomPrice": 1097000,
          "mileage": {
            "value": 20.0,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "automatic_trans"
          ],
          "priceEstimated": true
        },
        {
          "id": "hyundai-venue-8",
          "name": "HX 5 Diesel AT",
          "fuelType": "Diesel",
          "engine": "1.5L Diesel",
          "power": "114 bhp / 250 Nm",
          "transmission": "6AT",
          "exShowroomPrice": 1194000,
          "mileage": {
            "value": 17.9,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "automatic_trans",
            "diesel"
          ],
          "priceEstimated": true
        },
        {
          "id": "hyundai-venue-9",
          "name": "HX 7 Diesel",
          "fuelType": "Diesel",
          "engine": "1.5L Diesel",
          "power": "114 bhp / 250 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1282000,
          "mileage": {
            "value": 20.99,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "diesel"
          ],
          "priceEstimated": true
        },
        {
          "id": "hyundai-venue-10",
          "name": "HX 8 Turbo DCT",
          "fuelType": "Turbo-Petrol",
          "engine": "1.2L Turbo",
          "power": "120 bhp / 172 Nm",
          "transmission": "7-Speed DCT",
          "exShowroomPrice": 1306000,
          "mileage": {
            "value": 20.0,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans"
          ],
          "priceEstimated": true
        },
        {
          "id": "hyundai-venue-11",
          "name": "HX 8 Diesel AT",
          "fuelType": "Diesel",
          "engine": "1.5L Diesel",
          "power": "114 bhp / 250 Nm",
          "transmission": "6AT",
          "exShowroomPrice": 1377000,
          "mileage": {
            "value": 17.9,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans",
            "diesel"
          ],
          "priceEstimated": true
        },
        {
          "id": "hyundai-venue-12",
          "name": "HX 10 Turbo DCT",
          "fuelType": "Turbo-Petrol",
          "engine": "1.2L Turbo",
          "power": "120 bhp / 172 Nm",
          "transmission": "7-Speed DCT",
          "exShowroomPrice": 1472000,
          "mileage": {
            "value": 20.0,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans"
          ],
          "priceEstimated": true
        },
        {
          "id": "hyundai-venue-13",
          "name": "HX 10 Diesel AT",
          "fuelType": "Diesel",
          "engine": "1.5L Diesel",
          "power": "114 bhp / 250 Nm",
          "transmission": "6AT",
          "exShowroomPrice": 1573000,
          "mileage": {
            "value": 17.9,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans",
            "diesel"
          ],
          "priceEstimated": true
        }
      ],
      "sourceNotes": "CarDekho, new-generation Venue, Sep 2026. Dec 2026: Hyundai up to Rs 8,000 (1 Dec 2026); modelled as +0.5% capped at Rs 8,000 applied as an ESTIMATE (company has not published a model-wise sheet); verify with a dealer quote."
    },
    {
      "id": "hyundai-exter",
      "brand": "Hyundai",
      "model": "Exter",
      "segment": "Micro SUV",
      "bodyType": "SUV",
      "seating": 5,
      "safety": {
        "agency": "Not crash-tested by Bharat NCAP or Global NCAP",
        "adultStars": null,
        "childStars": null,
        "testYear": null,
        "notes": "No published crash-test rating from any agency as of Sep 2026."
      },
      "variants": [
        {
          "id": "hyundai-exter-1",
          "name": "EX",
          "fuelType": "Petrol",
          "engine": "1.2L Kappa",
          "power": "83 hp / 113.8 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 577000,
          "mileage": {
            "value": 19.4,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags"
          ],
          "priceEstimated": true
        },
        {
          "id": "hyundai-exter-2",
          "name": "S",
          "fuelType": "Petrol",
          "engine": "1.2L Kappa",
          "power": "83 hp / 113.8 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 643000,
          "mileage": {
            "value": 19.4,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls"
          ],
          "priceEstimated": true
        },
        {
          "id": "hyundai-exter-3",
          "name": "S Plus",
          "fuelType": "Petrol",
          "engine": "1.2L Kappa",
          "power": "83 hp / 113.8 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 693000,
          "mileage": {
            "value": 19.4,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls"
          ],
          "priceEstimated": true
        },
        {
          "id": "hyundai-exter-4",
          "name": "EX CNG",
          "fuelType": "CNG",
          "engine": "1.2L Kappa+CNG",
          "power": "69 hp / 95 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 704000,
          "mileage": {
            "value": 27.1,
            "unit": "km/kg"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags",
            "cng"
          ],
          "priceEstimated": true
        },
        {
          "id": "hyundai-exter-5",
          "name": "S AMT",
          "fuelType": "Petrol",
          "engine": "1.2L Kappa",
          "power": "83 hp / 113.8 Nm",
          "transmission": "AMT",
          "exShowroomPrice": 724000,
          "mileage": {
            "value": 19.4,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "automatic_trans"
          ],
          "priceEstimated": true
        },
        {
          "id": "hyundai-exter-6",
          "name": "S Knight CNG",
          "fuelType": "CNG",
          "engine": "1.2L Kappa+CNG",
          "power": "69 hp / 95 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 784000,
          "mileage": {
            "value": 27.1,
            "unit": "km/kg"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "cng"
          ],
          "priceEstimated": true
        },
        {
          "id": "hyundai-exter-7",
          "name": "SX Smart",
          "fuelType": "Petrol",
          "engine": "1.2L Kappa",
          "power": "83 hp / 113.8 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 804000,
          "mileage": {
            "value": 19.4,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start"
          ],
          "priceEstimated": true
        },
        {
          "id": "hyundai-exter-8",
          "name": "SX Tech AMT",
          "fuelType": "Petrol",
          "engine": "1.2L Kappa",
          "power": "83 hp / 113.8 Nm",
          "transmission": "AMT",
          "exShowroomPrice": 894000,
          "mileage": {
            "value": 19.4,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "automatic_trans"
          ],
          "priceEstimated": true
        },
        {
          "id": "hyundai-exter-9",
          "name": "SX Knight",
          "fuelType": "Petrol",
          "engine": "1.2L Kappa",
          "power": "83 hp / 113.8 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 894000,
          "mileage": {
            "value": 19.4,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers"
          ],
          "priceEstimated": true
        },
        {
          "id": "hyundai-exter-10",
          "name": "SX Opt Connect",
          "fuelType": "Petrol",
          "engine": "1.2L Kappa",
          "power": "83 hp / 113.8 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 972000,
          "mileage": {
            "value": 19.4,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers"
          ],
          "priceEstimated": true
        }
      ],
      "sourceNotes": "CarDekho, Sep 2026. Several mid-trim prices approximate in source. Dec 2026: Hyundai up to Rs 8,000 (1 Dec 2026); modelled as +0.5% capped at Rs 8,000 applied as an ESTIMATE (company has not published a model-wise sheet); verify with a dealer quote."
    },
    {
      "id": "kia-sonet",
      "brand": "Kia",
      "model": "Sonet",
      "segment": "Sub-4m Compact SUV",
      "bodyType": "SUV",
      "seating": 5,
      "safety": {
        "agency": "India-spec not crash-tested",
        "adultStars": null,
        "childStars": null,
        "testYear": null,
        "notes": "IMPORTANT: the widely-reported '1-star Global NCAP' Sonet result is for the SOUTH AFRICA EXPORT spec (2 airbags, no ESC) and does NOT represent the India car, which gets 6 airbags and ESC as standard. The India-spec Sonet has no published Bharat NCAP or Global NCAP rating."
      },
      "variants": [
        {
          "id": "kia-sonet-1",
          "name": "HTE",
          "fuelType": "Petrol",
          "engine": "1.2L NA Petrol",
          "power": "88 hp / 115 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 741000,
          "mileage": {
            "value": 18.4,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags"
          ]
        },
        {
          "id": "kia-sonet-2",
          "name": "HTE(O)",
          "fuelType": "Petrol",
          "engine": "1.2L NA Petrol",
          "power": "88 hp / 115 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 784000,
          "mileage": {
            "value": 18.4,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags"
          ]
        },
        {
          "id": "kia-sonet-3",
          "name": "HTK(O)",
          "fuelType": "Petrol",
          "engine": "1.2L NA Petrol",
          "power": "88 hp / 115 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 885000,
          "mileage": {
            "value": 18.4,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls"
          ]
        },
        {
          "id": "kia-sonet-4",
          "name": "HTK Plus",
          "fuelType": "Petrol",
          "engine": "1.2L NA Petrol",
          "power": "88 hp / 115 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 924000,
          "mileage": {
            "value": 18.4,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls"
          ]
        },
        {
          "id": "kia-sonet-5",
          "name": "HTX Diesel",
          "fuelType": "Diesel",
          "engine": "1.5L Diesel",
          "power": "116 hp / 250 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1133000,
          "mileage": {
            "value": 24.1,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "diesel"
          ]
        },
        {
          "id": "kia-sonet-6",
          "name": "HTK iMT Turbo",
          "fuelType": "Turbo-Petrol",
          "engine": "1.0L Turbo GDi",
          "power": "120 hp / 172 Nm",
          "transmission": "6-iMT",
          "exShowroomPrice": 1150000,
          "mileage": {
            "value": 18.4,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "automatic_trans"
          ]
        },
        {
          "id": "kia-sonet-7",
          "name": "HTX Diesel AT",
          "fuelType": "Diesel",
          "engine": "1.5L Diesel",
          "power": "116 hp / 250 Nm",
          "transmission": "6AT",
          "exShowroomPrice": 1320000,
          "mileage": {
            "value": 19.0,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "automatic_trans",
            "diesel"
          ]
        },
        {
          "id": "kia-sonet-8",
          "name": "GTX Turbo DCT",
          "fuelType": "Turbo-Petrol",
          "engine": "1.0L Turbo GDi",
          "power": "120 hp / 172 Nm",
          "transmission": "7-Speed DCT",
          "exShowroomPrice": 1320000,
          "mileage": {
            "value": 18.4,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans"
          ]
        },
        {
          "id": "kia-sonet-9",
          "name": "GTX Plus Turbo DCT",
          "fuelType": "Turbo-Petrol",
          "engine": "1.0L Turbo GDi",
          "power": "120 hp / 172 Nm",
          "transmission": "7-Speed DCT",
          "exShowroomPrice": 1366000,
          "mileage": {
            "value": 18.4,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans"
          ]
        },
        {
          "id": "kia-sonet-10",
          "name": "GTX Plus Diesel AT",
          "fuelType": "Diesel",
          "engine": "1.5L Diesel",
          "power": "116 hp / 250 Nm",
          "transmission": "6AT",
          "exShowroomPrice": 1409000,
          "mileage": {
            "value": 19.0,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans",
            "diesel"
          ]
        }
      ],
      "sourceNotes": "CarDekho, Sep 2026. The HTX Diesel MT's 24.1 kmpl is the best diesel economy in this dataset. Dec 2026: no December revision announced; price is the Sep 2026 figure, not re-verified model-by-model."
    },
    {
      "id": "skoda-kylaq",
      "brand": "Skoda",
      "model": "Kylaq",
      "segment": "Sub-4m Compact SUV",
      "bodyType": "SUV",
      "seating": 5,
      "safety": {
        "agency": "Bharat NCAP",
        "adultStars": 5,
        "childStars": 5,
        "testYear": 2025,
        "notes": "5-star Bharat NCAP \u2014 Adult 30.88/32, Child 45/49."
      },
      "variants": [
        {
          "id": "skoda-kylaq-1",
          "name": "Classic",
          "fuelType": "Petrol",
          "engine": "1.0L TSI",
          "power": "114 bhp / 178 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 759000,
          "mileage": {
            "value": 19.68,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags"
          ]
        },
        {
          "id": "skoda-kylaq-2",
          "name": "Classic Plus MT",
          "fuelType": "Petrol",
          "engine": "1.0L TSI",
          "power": "114 bhp / 178 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 825000,
          "mileage": {
            "value": 19.68,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags"
          ]
        },
        {
          "id": "skoda-kylaq-3",
          "name": "Classic Plus AT",
          "fuelType": "Petrol",
          "engine": "1.0L TSI",
          "power": "114 bhp / 178 Nm",
          "transmission": "6AT",
          "exShowroomPrice": 925000,
          "mileage": {
            "value": 19.05,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "automatic_trans"
          ]
        },
        {
          "id": "skoda-kylaq-4",
          "name": "Signature MT",
          "fuelType": "Petrol",
          "engine": "1.0L TSI",
          "power": "114 bhp / 178 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 943000,
          "mileage": {
            "value": 19.68,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls"
          ]
        },
        {
          "id": "skoda-kylaq-5",
          "name": "Sportline MT",
          "fuelType": "Petrol",
          "engine": "1.0L TSI",
          "power": "114 bhp / 178 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1132000,
          "mileage": {
            "value": 19.68,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start"
          ]
        },
        {
          "id": "skoda-kylaq-6",
          "name": "Prestige MT",
          "fuelType": "Petrol",
          "engine": "1.0L TSI",
          "power": "114 bhp / 178 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1175000,
          "mileage": {
            "value": 19.68,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers"
          ]
        },
        {
          "id": "skoda-kylaq-7",
          "name": "Signature Plus AT",
          "fuelType": "Petrol",
          "engine": "1.0L TSI",
          "power": "114 bhp / 178 Nm",
          "transmission": "6AT",
          "exShowroomPrice": 1177000,
          "mileage": {
            "value": 19.05,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "automatic_trans"
          ]
        },
        {
          "id": "skoda-kylaq-8",
          "name": "Sportline AT",
          "fuelType": "Petrol",
          "engine": "1.0L TSI",
          "power": "114 bhp / 178 Nm",
          "transmission": "6AT",
          "exShowroomPrice": 1232000,
          "mileage": {
            "value": 19.05,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "automatic_trans"
          ]
        },
        {
          "id": "skoda-kylaq-9",
          "name": "Prestige AT",
          "fuelType": "Petrol",
          "engine": "1.0L TSI",
          "power": "114 bhp / 178 Nm",
          "transmission": "6AT",
          "exShowroomPrice": 1275000,
          "mileage": {
            "value": 19.05,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans"
          ]
        },
        {
          "id": "skoda-kylaq-10",
          "name": "Prestige Plus AT",
          "fuelType": "Petrol",
          "engine": "1.0L TSI",
          "power": "114 bhp / 178 Nm",
          "transmission": "6AT",
          "exShowroomPrice": 1299000,
          "mileage": {
            "value": 19.05,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans"
          ]
        }
      ],
      "sourceNotes": "CarDekho + Bharat NCAP official listing, Sep 2026. Dec 2026: no December revision announced; price is the Sep 2026 figure, not re-verified model-by-model."
    },
    {
      "id": "kia-syros",
      "brand": "Kia",
      "model": "Syros",
      "segment": "Compact SUV",
      "bodyType": "SUV",
      "seating": 5,
      "safety": {
        "agency": "Bharat NCAP",
        "adultStars": 5,
        "childStars": 5,
        "testYear": 2025,
        "notes": "5-star Bharat NCAP for adult and child occupant protection. Exact point scores not published in the sources checked."
      },
      "variants": [
        {
          "id": "kia-syros-1",
          "name": "HTE Turbo",
          "fuelType": "Turbo-Petrol",
          "engine": "1.0L Turbo GDi",
          "power": "118 bhp / 172 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 842000,
          "mileage": {
            "value": 18.2,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags"
          ]
        },
        {
          "id": "kia-syros-2",
          "name": "HTK Turbo",
          "fuelType": "Turbo-Petrol",
          "engine": "1.0L Turbo GDi",
          "power": "118 bhp / 172 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1050000,
          "mileage": {
            "value": 18.2,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls"
          ]
        },
        {
          "id": "kia-syros-3",
          "name": "HTK Diesel",
          "fuelType": "Diesel",
          "engine": "1.5L Diesel",
          "power": "114 bhp / 250 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1180000,
          "mileage": {
            "value": 20.7,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "diesel"
          ]
        },
        {
          "id": "kia-syros-4",
          "name": "HTK Turbo DCT",
          "fuelType": "Turbo-Petrol",
          "engine": "1.0L Turbo GDi",
          "power": "118 bhp / 172 Nm",
          "transmission": "7-Speed DCT",
          "exShowroomPrice": 1200000,
          "mileage": {
            "value": 17.7,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "automatic_trans"
          ]
        },
        {
          "id": "kia-syros-5",
          "name": "HTK Diesel AT",
          "fuelType": "Diesel",
          "engine": "1.5L Diesel",
          "power": "114 bhp / 250 Nm",
          "transmission": "6AT",
          "exShowroomPrice": 1350000,
          "mileage": {
            "value": 19.0,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "automatic_trans",
            "diesel"
          ]
        },
        {
          "id": "kia-syros-6",
          "name": "HTX Turbo DCT",
          "fuelType": "Turbo-Petrol",
          "engine": "1.0L Turbo GDi",
          "power": "118 bhp / 172 Nm",
          "transmission": "7-Speed DCT",
          "exShowroomPrice": 1400000,
          "mileage": {
            "value": 17.7,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "automatic_trans"
          ]
        },
        {
          "id": "kia-syros-7",
          "name": "HTX Diesel AT",
          "fuelType": "Diesel",
          "engine": "1.5L Diesel",
          "power": "114 bhp / 250 Nm",
          "transmission": "6AT",
          "exShowroomPrice": 1500000,
          "mileage": {
            "value": 19.0,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans",
            "diesel"
          ]
        },
        {
          "id": "kia-syros-8",
          "name": "HTX Opt Turbo DCT",
          "fuelType": "Turbo-Petrol",
          "engine": "1.0L Turbo GDi",
          "power": "118 bhp / 172 Nm",
          "transmission": "7-Speed DCT",
          "exShowroomPrice": 1550000,
          "mileage": {
            "value": 17.7,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans"
          ]
        },
        {
          "id": "kia-syros-9",
          "name": "HTX Opt Diesel AT",
          "fuelType": "Diesel",
          "engine": "1.5L Diesel",
          "power": "114 bhp / 250 Nm",
          "transmission": "6AT",
          "exShowroomPrice": 1582000,
          "mileage": {
            "value": 19.0,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans",
            "diesel"
          ]
        }
      ],
      "sourceNotes": "CarDekho, Sep 2026. Mileage NOT published per-variant \u2014 values shown are engine-typical estimates, treat as indicative. Several mid-trim prices approximate in source. Dec 2026: no December revision announced; price is the Sep 2026 figure, not re-verified model-by-model."
    },
    {
      "id": "tata-harrier",
      "brand": "Tata",
      "model": "Harrier",
      "segment": "Midsize SUV",
      "bodyType": "SUV",
      "seating": 5,
      "safety": {
        "agency": "Bharat NCAP",
        "adultStars": 5,
        "childStars": 5,
        "testYear": 2023,
        "notes": "5-star Bharat NCAP in the agency's maiden test round \u2014 Adult 30.08/32, Child 44.54/49."
      },
      "variants": [
        {
          "id": "tata-harrier-1",
          "name": "Smart Petrol",
          "fuelType": "Turbo-Petrol",
          "engine": "1.5L Turbo Hyperion",
          "power": "170 PS / 280 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1306000,
          "mileage": {
            "value": 13.0,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-harrier-2",
          "name": "Smart Diesel",
          "fuelType": "Diesel",
          "engine": "2.0L Kryotec Diesel",
          "power": "170 PS / 350 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1407000,
          "mileage": {
            "value": 16.5,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags",
            "diesel"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-harrier-3",
          "name": "Adventure X+ Petrol",
          "fuelType": "Turbo-Petrol",
          "engine": "1.5L Turbo Hyperion",
          "power": "170 PS / 280 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1769000,
          "mileage": {
            "value": 13.0,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-harrier-4",
          "name": "Pure X Petrol AT",
          "fuelType": "Turbo-Petrol",
          "engine": "1.5L Turbo Hyperion",
          "power": "170 PS / 280 Nm",
          "transmission": "6AT",
          "exShowroomPrice": 1844000,
          "mileage": {
            "value": 13.0,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "automatic_trans"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-harrier-5",
          "name": "Pure X Diesel AT",
          "fuelType": "Diesel",
          "engine": "2.0L Kryotec",
          "power": "170 PS / 350 Nm",
          "transmission": "6AT",
          "exShowroomPrice": 1910000,
          "mileage": {
            "value": 16.5,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "automatic_trans",
            "diesel"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-harrier-6",
          "name": "Adventure X+ Diesel AT",
          "fuelType": "Diesel",
          "engine": "2.0L Kryotec",
          "power": "170 PS / 350 Nm",
          "transmission": "6AT",
          "exShowroomPrice": 2010000,
          "mileage": {
            "value": 16.5,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "automatic_trans",
            "diesel"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-harrier-7",
          "name": "Fearless X Petrol AT",
          "fuelType": "Turbo-Petrol",
          "engine": "1.5L Turbo Hyperion",
          "power": "170 PS / 280 Nm",
          "transmission": "6AT",
          "exShowroomPrice": 2211000,
          "mileage": {
            "value": 13.0,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-harrier-8",
          "name": "Fearless X+ Diesel AT",
          "fuelType": "Diesel",
          "engine": "2.0L Kryotec",
          "power": "170 PS / 350 Nm",
          "transmission": "6AT",
          "exShowroomPrice": 2482000,
          "mileage": {
            "value": 16.5,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans",
            "diesel"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-harrier-9",
          "name": "Fearless Ultra Diesel AT",
          "fuelType": "Diesel",
          "engine": "2.0L Kryotec",
          "power": "170 PS / 350 Nm",
          "transmission": "6AT",
          "exShowroomPrice": 2563000,
          "mileage": {
            "value": 16.5,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans",
            "diesel"
          ],
          "priceEstimated": true
        }
      ],
      "sourceNotes": "CarDekho + Tata Motors, Sep 2026. Mileage figures are approximate ranges from the source. Dec 2026: Tata +0.5% avg (1 Dec 2026) applied as an ESTIMATE (company has not published a model-wise sheet); verify with a dealer quote."
    },
    {
      "id": "tata-safari",
      "brand": "Tata",
      "model": "Safari",
      "segment": "Midsize SUV (7-seat)",
      "bodyType": "SUV",
      "seating": 7,
      "safety": {
        "agency": "Bharat NCAP",
        "adultStars": 5,
        "childStars": 5,
        "testYear": 2023,
        "notes": "5-star Bharat NCAP alongside the Harrier \u2014 Adult 30.08/32, Child 44.54/49."
      },
      "variants": [
        {
          "id": "tata-safari-1",
          "name": "Smart Petrol",
          "fuelType": "Turbo-Petrol",
          "engine": "1.5L Turbo Hyperion",
          "power": "170 PS / 280 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1347000,
          "mileage": {
            "value": 12.5,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags",
            "seven_seater"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-safari-2",
          "name": "Smart Diesel",
          "fuelType": "Diesel",
          "engine": "2.0L Kryotec",
          "power": "170 PS / 350 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1492000,
          "mileage": {
            "value": 14.0,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags",
            "diesel",
            "seven_seater"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-safari-3",
          "name": "Pure X Diesel",
          "fuelType": "Diesel",
          "engine": "2.0L Kryotec",
          "power": "170 PS / 350 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1693000,
          "mileage": {
            "value": 14.0,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "diesel",
            "seven_seater"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-safari-4",
          "name": "Pure X Petrol",
          "fuelType": "Turbo-Petrol",
          "engine": "1.5L Turbo Hyperion",
          "power": "170 PS / 280 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1804000,
          "mileage": {
            "value": 12.5,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "seven_seater"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-safari-5",
          "name": "Adventure X+ Diesel AT",
          "fuelType": "Diesel",
          "engine": "2.0L Kryotec",
          "power": "170 PS / 350 Nm",
          "transmission": "6AT",
          "exShowroomPrice": 1824000,
          "mileage": {
            "value": 14.0,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "automatic_trans",
            "diesel",
            "seven_seater"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-safari-6",
          "name": "Adventure X+ Petrol AT",
          "fuelType": "Turbo-Petrol",
          "engine": "1.5L Turbo Hyperion",
          "power": "170 PS / 280 Nm",
          "transmission": "6AT",
          "exShowroomPrice": 1950000,
          "mileage": {
            "value": 12.5,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "automatic_trans",
            "seven_seater"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-safari-7",
          "name": "Accomplished X Diesel AT",
          "fuelType": "Diesel",
          "engine": "2.0L Kryotec",
          "power": "170 PS / 350 Nm",
          "transmission": "6AT",
          "exShowroomPrice": 2141000,
          "mileage": {
            "value": 14.0,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans",
            "diesel",
            "seven_seater"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-safari-8",
          "name": "Accomplished X Petrol AT",
          "fuelType": "Turbo-Petrol",
          "engine": "1.5L Turbo Hyperion",
          "power": "170 PS / 280 Nm",
          "transmission": "6AT",
          "exShowroomPrice": 2246000,
          "mileage": {
            "value": 12.5,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans",
            "seven_seater"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-safari-9",
          "name": "Accomplished Ultra Petrol AT",
          "fuelType": "Turbo-Petrol",
          "engine": "1.5L Turbo Hyperion",
          "power": "170 PS / 280 Nm",
          "transmission": "6AT",
          "exShowroomPrice": 2589000,
          "mileage": {
            "value": 12.5,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans",
            "seven_seater"
          ],
          "priceEstimated": true
        }
      ],
      "sourceNotes": "CarDekho, Sep 2026. Mileage figures approximate \u2014 source gave wide city/highway ranges. Dec 2026: Tata +0.5% avg (1 Dec 2026) applied as an ESTIMATE (company has not published a model-wise sheet); verify with a dealer quote."
    },
    {
      "id": "mahindra-xuv700",
      "brand": "Mahindra",
      "model": "XUV 7XO (XUV700)",
      "segment": "Full-size SUV",
      "bodyType": "SUV",
      "seating": 7,
      "safety": {
        "agency": "Not crash-tested by Bharat NCAP",
        "adultStars": null,
        "childStars": null,
        "testYear": null,
        "notes": "Not Bharat NCAP tested. Global NCAP 2021 (previous generation): 5 stars adult / 4 stars child, and won Global NCAP's 'Safer Choice' award."
      },
      "variants": [
        {
          "id": "mahindra-xuv700-1",
          "name": "AX Petrol MT",
          "fuelType": "Turbo-Petrol",
          "engine": "2.0L Turbo Petrol",
          "power": "200 PS / 380 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1366000,
          "mileage": {
            "value": 12.0,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags",
            "seven_seater"
          ]
        },
        {
          "id": "mahindra-xuv700-2",
          "name": "AX3 Diesel MT",
          "fuelType": "Diesel",
          "engine": "2.2L Diesel",
          "power": "185 PS / 450 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1500000,
          "mileage": {
            "value": 16.0,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags",
            "diesel",
            "seven_seater"
          ]
        },
        {
          "id": "mahindra-xuv700-3",
          "name": "AX5 Petrol AT",
          "fuelType": "Turbo-Petrol",
          "engine": "2.0L Turbo Petrol",
          "power": "200 PS / 380 Nm",
          "transmission": "6AT",
          "exShowroomPrice": 1750000,
          "mileage": {
            "value": 11.5,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "automatic_trans",
            "seven_seater"
          ]
        },
        {
          "id": "mahindra-xuv700-4",
          "name": "AX5 Diesel AT",
          "fuelType": "Diesel",
          "engine": "2.2L Diesel",
          "power": "185 PS / 450 Nm",
          "transmission": "6AT",
          "exShowroomPrice": 1850000,
          "mileage": {
            "value": 15.0,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "automatic_trans",
            "diesel",
            "seven_seater"
          ]
        },
        {
          "id": "mahindra-xuv700-5",
          "name": "AX7 Petrol AT",
          "fuelType": "Turbo-Petrol",
          "engine": "2.0L Turbo Petrol",
          "power": "200 PS / 380 Nm",
          "transmission": "6AT",
          "exShowroomPrice": 2050000,
          "mileage": {
            "value": 11.5,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "automatic_trans",
            "seven_seater"
          ]
        },
        {
          "id": "mahindra-xuv700-6",
          "name": "AX7 Diesel AT AWD",
          "fuelType": "Diesel",
          "engine": "2.2L Diesel",
          "power": "185 PS / 450 Nm",
          "transmission": "6AT AWD",
          "exShowroomPrice": 2250000,
          "mileage": {
            "value": 14.5,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "automatic_trans",
            "diesel",
            "awd",
            "seven_seater"
          ]
        },
        {
          "id": "mahindra-xuv700-7",
          "name": "AX7 T Diesel AT",
          "fuelType": "Diesel",
          "engine": "2.2L Diesel",
          "power": "185 PS / 450 Nm",
          "transmission": "6AT",
          "exShowroomPrice": 2350000,
          "mileage": {
            "value": 15.0,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans",
            "diesel",
            "seven_seater"
          ]
        },
        {
          "id": "mahindra-xuv700-8",
          "name": "AX7 L Diesel AT AWD",
          "fuelType": "Diesel",
          "engine": "2.2L Diesel",
          "power": "185 PS / 450 Nm",
          "transmission": "6AT AWD",
          "exShowroomPrice": 2492000,
          "mileage": {
            "value": 14.5,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans",
            "diesel",
            "awd",
            "seven_seater"
          ]
        }
      ],
      "sourceNotes": "CarDekho, Sep 2026. Mileage NOT published per-variant \u2014 indicative estimates. Several mid-trim prices approximate. Dec 2026: no December revision announced; price is the Sep 2026 figure, not re-verified model-by-model."
    },
    {
      "id": "maruti-swift",
      "brand": "Maruti Suzuki",
      "model": "Swift",
      "segment": "Premium Hatchback",
      "bodyType": "Hatchback",
      "seating": 5,
      "safety": {
        "agency": "Not crash-tested by Bharat NCAP",
        "adultStars": null,
        "childStars": null,
        "testYear": null,
        "notes": "The India-spec Swift has NO domestic crash-test rating. Abroad the current generation scored just 1 star at ANCAP (2024) and 3 stars at Euro NCAP (2024) \u2014 different market specs, but a weak showing overall. Worth weighing against the 5-star Bharat NCAP alternatives in this list."
      },
      "variants": [
        {
          "id": "maruti-swift-1",
          "name": "LXi",
          "fuelType": "Petrol",
          "engine": "1.2L Z-Series NA",
          "power": "82 PS / 112 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 584000,
          "mileage": {
            "value": 24.8,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags"
          ],
          "priceEstimated": false
        },
        {
          "id": "maruti-swift-2",
          "name": "VXi",
          "fuelType": "Petrol",
          "engine": "1.2L Z-Series NA",
          "power": "82 PS / 112 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 670000,
          "mileage": {
            "value": 24.8,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags"
          ],
          "priceEstimated": true
        },
        {
          "id": "maruti-swift-3",
          "name": "VXi AMT",
          "fuelType": "Petrol",
          "engine": "1.2L Z-Series NA",
          "power": "82 PS / 112 Nm",
          "transmission": "AMT",
          "exShowroomPrice": 715000,
          "mileage": {
            "value": 25.75,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "automatic_trans"
          ],
          "priceEstimated": true
        },
        {
          "id": "maruti-swift-4",
          "name": "VXi Opt AMT",
          "fuelType": "Petrol",
          "engine": "1.2L Z-Series NA",
          "power": "82 PS / 112 Nm",
          "transmission": "AMT",
          "exShowroomPrice": 741000,
          "mileage": {
            "value": 25.75,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "automatic_trans"
          ],
          "priceEstimated": true
        },
        {
          "id": "maruti-swift-5",
          "name": "VXi CNG",
          "fuelType": "CNG",
          "engine": "1.2L Z-Series+CNG",
          "power": "70 PS / 102 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 759000,
          "mileage": {
            "value": 32.85,
            "unit": "km/kg"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "cng"
          ],
          "priceEstimated": true
        },
        {
          "id": "maruti-swift-6",
          "name": "ZXi",
          "fuelType": "Petrol",
          "engine": "1.2L Z-Series NA",
          "power": "82 PS / 112 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 764000,
          "mileage": {
            "value": 24.8,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start"
          ],
          "priceEstimated": true
        },
        {
          "id": "maruti-swift-7",
          "name": "ZXi AMT",
          "fuelType": "Petrol",
          "engine": "1.2L Z-Series NA",
          "power": "82 PS / 112 Nm",
          "transmission": "AMT",
          "exShowroomPrice": 810000,
          "mileage": {
            "value": 25.75,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "automatic_trans"
          ],
          "priceEstimated": true
        },
        {
          "id": "maruti-swift-8",
          "name": "ZXi Plus",
          "fuelType": "Petrol",
          "engine": "1.2L Z-Series NA",
          "power": "82 PS / 112 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 832000,
          "mileage": {
            "value": 24.8,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers"
          ],
          "priceEstimated": true
        },
        {
          "id": "maruti-swift-9",
          "name": "ZXi CNG",
          "fuelType": "CNG",
          "engine": "1.2L Z-Series+CNG",
          "power": "70 PS / 102 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 854000,
          "mileage": {
            "value": 32.85,
            "unit": "km/kg"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "cng"
          ],
          "priceEstimated": true
        },
        {
          "id": "maruti-swift-10",
          "name": "ZXi Plus AMT DT",
          "fuelType": "Petrol",
          "engine": "1.2L Z-Series NA",
          "power": "82 PS / 112 Nm",
          "transmission": "AMT",
          "exShowroomPrice": 892000,
          "mileage": {
            "value": 25.75,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans"
          ],
          "priceEstimated": true
        }
      ],
      "sourceNotes": "CarDekho, Sep 2026. The CNG's 32.85 km/kg is the cheapest per-km running cost of any fuel car in this dataset. Dec 2026: Maruti Suzuki +0.31% avg (22 Nov 2026) applied as an ESTIMATE (company has not published a model-wise sheet); verify with a dealer quote. Anchor variants set to Autocar India's 4 Dec 2026 prices; the rest still carry the +0.31% estimate."
    },
    {
      "id": "maruti-baleno",
      "brand": "Maruti Suzuki",
      "model": "Baleno",
      "segment": "Premium Hatchback",
      "bodyType": "Hatchback",
      "seating": 5,
      "safety": {
        "agency": "Bharat NCAP",
        "adultStars": 4,
        "childStars": 3,
        "testYear": 2025,
        "notes": "4 stars adult / 3 stars child at Bharat NCAP. Adult score ranged 24.04/32 (2-airbag base) to 26.52/32 (6-airbag). Child 34.81/49 \u2014 the weakest child score among the rated cars here."
      },
      "variants": [
        {
          "id": "maruti-baleno-1",
          "name": "Sigma",
          "fuelType": "Petrol",
          "engine": "1.2L DualJet NA",
          "power": "90 hp / 113 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 599000,
          "mileage": {
            "value": 22.35,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags"
          ],
          "priceEstimated": false
        },
        {
          "id": "maruti-baleno-2",
          "name": "Delta",
          "fuelType": "Petrol",
          "engine": "1.2L DualJet NA",
          "power": "90 hp / 113 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 694000,
          "mileage": {
            "value": 22.35,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls"
          ],
          "priceEstimated": true
        },
        {
          "id": "maruti-baleno-3",
          "name": "Delta AMT",
          "fuelType": "Petrol",
          "engine": "1.2L DualJet NA",
          "power": "90 hp / 113 Nm",
          "transmission": "AMT",
          "exShowroomPrice": 744000,
          "mileage": {
            "value": 22.94,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "automatic_trans"
          ],
          "priceEstimated": true
        },
        {
          "id": "maruti-baleno-4",
          "name": "Delta CNG",
          "fuelType": "CNG",
          "engine": "1.2L DualJet+CNG",
          "power": "78 hp / 98.5 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 787000,
          "mileage": {
            "value": 30.61,
            "unit": "km/kg"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "cng"
          ],
          "priceEstimated": true
        },
        {
          "id": "maruti-baleno-5",
          "name": "Zeta",
          "fuelType": "Petrol",
          "engine": "1.2L DualJet NA",
          "power": "90 hp / 113 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 792000,
          "mileage": {
            "value": 22.35,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start"
          ],
          "priceEstimated": true
        },
        {
          "id": "maruti-baleno-6",
          "name": "Zeta AMT",
          "fuelType": "Petrol",
          "engine": "1.2L DualJet NA",
          "power": "90 hp / 113 Nm",
          "transmission": "AMT",
          "exShowroomPrice": 843000,
          "mileage": {
            "value": 22.94,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "automatic_trans"
          ],
          "priceEstimated": true
        },
        {
          "id": "maruti-baleno-7",
          "name": "Zeta CNG",
          "fuelType": "CNG",
          "engine": "1.2L DualJet+CNG",
          "power": "78 hp / 98.5 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 885000,
          "mileage": {
            "value": 30.61,
            "unit": "km/kg"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "cng"
          ],
          "priceEstimated": true
        },
        {
          "id": "maruti-baleno-8",
          "name": "Alpha",
          "fuelType": "Petrol",
          "engine": "1.2L DualJet NA",
          "power": "90 hp / 113 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 900000,
          "mileage": {
            "value": 22.35,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers"
          ],
          "priceEstimated": true
        },
        {
          "id": "maruti-baleno-9",
          "name": "Alpha AMT",
          "fuelType": "Petrol",
          "engine": "1.2L DualJet NA",
          "power": "90 hp / 113 Nm",
          "transmission": "AMT",
          "exShowroomPrice": 950000,
          "mileage": {
            "value": 22.94,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans"
          ],
          "priceEstimated": true
        }
      ],
      "sourceNotes": "CarDekho, Sep 2026. Dec 2026: Maruti Suzuki +0.31% avg (22 Nov 2026) applied as an ESTIMATE (company has not published a model-wise sheet); verify with a dealer quote. Anchor variants set to Autocar India's 4 Dec 2026 prices; the rest still carry the +0.31% estimate."
    },
    {
      "id": "tata-altroz",
      "brand": "Tata",
      "model": "Altroz",
      "segment": "Premium Hatchback",
      "bodyType": "Hatchback",
      "seating": 5,
      "safety": {
        "agency": "Bharat NCAP",
        "adultStars": 5,
        "childStars": 5,
        "testYear": 2025,
        "notes": "5-star Bharat NCAP across ALL powertrains (petrol, diesel and CNG) \u2014 Adult 29.65/32, Child 44.9/49. Marketed by Tata as India's safest hatchback."
      },
      "variants": [
        {
          "id": "tata-altroz-1",
          "name": "Smart",
          "fuelType": "Petrol",
          "engine": "1.2L Revotron NA",
          "power": "72.5 bhp / 103 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 602000,
          "mileage": {
            "value": 19.3,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-altroz-2",
          "name": "Pure",
          "fuelType": "Petrol",
          "engine": "1.2L Revotron NA",
          "power": "72.5 bhp / 103 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 718000,
          "mileage": {
            "value": 19.3,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-altroz-3",
          "name": "Smart CNG",
          "fuelType": "CNG",
          "engine": "1.2L Revotron+CNG",
          "power": "72.5 bhp / 103 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 733000,
          "mileage": {
            "value": 26.2,
            "unit": "km/kg"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags",
            "cng"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-altroz-4",
          "name": "Pure AMT",
          "fuelType": "Petrol",
          "engine": "1.2L Revotron NA",
          "power": "72.5 bhp / 103 Nm",
          "transmission": "5-AMT",
          "exShowroomPrice": 775000,
          "mileage": {
            "value": 19.3,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "automatic_trans"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-altroz-5",
          "name": "Creative",
          "fuelType": "Petrol",
          "engine": "1.2L Revotron NA",
          "power": "72.5 bhp / 103 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 813000,
          "mileage": {
            "value": 19.3,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-altroz-6",
          "name": "Pure Diesel",
          "fuelType": "Diesel",
          "engine": "1.5L Revotorq",
          "power": "90 PS / 200 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 833000,
          "mileage": {
            "value": 23.6,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "diesel"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-altroz-7",
          "name": "Creative S Diesel",
          "fuelType": "Diesel",
          "engine": "1.5L Revotorq",
          "power": "90 PS / 200 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 964000,
          "mileage": {
            "value": 23.6,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "diesel"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-altroz-8",
          "name": "Creative S DCA",
          "fuelType": "Petrol",
          "engine": "1.2L Revotron NA",
          "power": "72.5 bhp / 103 Nm",
          "transmission": "5-DCA",
          "exShowroomPrice": 969000,
          "mileage": {
            "value": 19.3,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "automatic_trans"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-altroz-9",
          "name": "Accomplished S Diesel",
          "fuelType": "Diesel",
          "engine": "1.5L Revotorq",
          "power": "90 PS / 200 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 1049000,
          "mileage": {
            "value": 23.6,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "diesel"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-altroz-10",
          "name": "Accomplished S DCA",
          "fuelType": "Petrol",
          "engine": "1.2L Revotron NA",
          "power": "72.5 bhp / 103 Nm",
          "transmission": "5-DCA",
          "exShowroomPrice": 1054000,
          "mileage": {
            "value": 19.3,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans"
          ],
          "priceEstimated": true
        },
        {
          "id": "tata-altroz-11",
          "name": "Accomplished Plus S DCA",
          "fuelType": "Petrol",
          "engine": "1.2L Revotron NA",
          "power": "72.5 bhp / 103 Nm",
          "transmission": "5-DCA",
          "exShowroomPrice": 1079000,
          "mileage": {
            "value": 19.3,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans"
          ],
          "priceEstimated": true
        }
      ],
      "sourceNotes": "CarDekho + Tata Motors, Sep 2026. Mileage NOT published per-variant for the new Altroz \u2014 engine-typical estimates shown, treat as indicative. Dec 2026: Tata +0.5% avg (1 Dec 2026) applied as an ESTIMATE (company has not published a model-wise sheet); verify with a dealer quote."
    },
    {
      "id": "hyundai-i20",
      "brand": "Hyundai",
      "model": "i20",
      "segment": "Premium Hatchback",
      "bodyType": "Hatchback",
      "seating": 5,
      "safety": {
        "agency": "Not crash-tested by Bharat NCAP",
        "adultStars": null,
        "childStars": null,
        "testYear": null,
        "notes": "Not Bharat NCAP tested. Global NCAP 2022 (older protocol): 3 stars adult / 3 stars child \u2014 same test round as the Creta."
      },
      "variants": [
        {
          "id": "hyundai-i20-1",
          "name": "Era",
          "fuelType": "Petrol",
          "engine": "1.2L Kappa NA",
          "power": "83 hp / 115 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 603000,
          "mileage": {
            "value": 16.0,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags"
          ],
          "priceEstimated": true
        },
        {
          "id": "hyundai-i20-2",
          "name": "Magna Executive",
          "fuelType": "Petrol",
          "engine": "1.2L Kappa NA",
          "power": "83 hp / 115 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 678000,
          "mileage": {
            "value": 16.0,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags"
          ],
          "priceEstimated": true
        },
        {
          "id": "hyundai-i20-3",
          "name": "Magna",
          "fuelType": "Petrol",
          "engine": "1.2L Kappa NA",
          "power": "83 hp / 115 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 703000,
          "mileage": {
            "value": 16.0,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls"
          ],
          "priceEstimated": true
        },
        {
          "id": "hyundai-i20-4",
          "name": "Sportz",
          "fuelType": "Petrol",
          "engine": "1.2L Kappa NA",
          "power": "83 hp / 115 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 784000,
          "mileage": {
            "value": 16.0,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls"
          ],
          "priceEstimated": true
        },
        {
          "id": "hyundai-i20-5",
          "name": "Asta",
          "fuelType": "Petrol",
          "engine": "1.2L Kappa NA",
          "power": "83 hp / 115 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 871000,
          "mileage": {
            "value": 16.0,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start"
          ],
          "priceEstimated": true
        },
        {
          "id": "hyundai-i20-6",
          "name": "Sportz IVT",
          "fuelType": "Petrol",
          "engine": "1.2L Kappa NA",
          "power": "88 hp / 115 Nm",
          "transmission": "IVT",
          "exShowroomPrice": 886000,
          "mileage": {
            "value": 20.0,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "automatic_trans"
          ],
          "priceEstimated": true
        },
        {
          "id": "hyundai-i20-7",
          "name": "Asta Opt",
          "fuelType": "Petrol",
          "engine": "1.2L Kappa NA",
          "power": "83 hp / 115 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 925000,
          "mileage": {
            "value": 16.0,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers"
          ],
          "priceEstimated": true
        },
        {
          "id": "hyundai-i20-8",
          "name": "Asta IVT",
          "fuelType": "Petrol",
          "engine": "1.2L Kappa NA",
          "power": "88 hp / 115 Nm",
          "transmission": "IVT",
          "exShowroomPrice": 965000,
          "mileage": {
            "value": 20.0,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "automatic_trans"
          ],
          "priceEstimated": true
        },
        {
          "id": "hyundai-i20-9",
          "name": "Asta Opt IVT",
          "fuelType": "Petrol",
          "engine": "1.2L Kappa NA",
          "power": "88 hp / 115 Nm",
          "transmission": "IVT",
          "exShowroomPrice": 1044000,
          "mileage": {
            "value": 20.0,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans"
          ],
          "priceEstimated": true
        }
      ],
      "sourceNotes": "CarDekho, Sep 2026. Turbo/N Line variants discontinued from the current lineup. Dec 2026: Hyundai up to Rs 8,000 (1 Dec 2026); modelled as +0.5% capped at Rs 8,000 applied as an ESTIMATE (company has not published a model-wise sheet); verify with a dealer quote."
    },
    {
      "id": "honda-city",
      "brand": "Honda",
      "model": "City",
      "segment": "Midsize Sedan",
      "bodyType": "Sedan",
      "seating": 5,
      "safety": {
        "agency": "Not crash-tested by Bharat NCAP",
        "adultStars": null,
        "childStars": null,
        "testYear": null,
        "notes": "Not Bharat NCAP tested. Global NCAP 2022 (4th-gen model, older protocol): 4 stars adult / 4 stars child."
      },
      "variants": [
        {
          "id": "honda-city-1",
          "name": "SV",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "121 PS / 145 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1200000,
          "mileage": {
            "value": 17.8,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags"
          ]
        },
        {
          "id": "honda-city-2",
          "name": "V MT",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "121 PS / 145 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1280000,
          "mileage": {
            "value": 17.8,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls"
          ]
        },
        {
          "id": "honda-city-3",
          "name": "V CVT",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "121 PS / 145 Nm",
          "transmission": "7-step CVT",
          "exShowroomPrice": 1400000,
          "mileage": {
            "value": 18.4,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "automatic_trans"
          ]
        },
        {
          "id": "honda-city-4",
          "name": "ZX MT",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "121 PS / 145 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1550000,
          "mileage": {
            "value": 17.8,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start"
          ]
        },
        {
          "id": "honda-city-5",
          "name": "ZX CVT",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "121 PS / 145 Nm",
          "transmission": "7-step CVT",
          "exShowroomPrice": 1650000,
          "mileage": {
            "value": 18.4,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "automatic_trans"
          ]
        },
        {
          "id": "honda-city-6",
          "name": "ZX Plus MT",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "121 PS / 145 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1750000,
          "mileage": {
            "value": 17.8,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers"
          ]
        },
        {
          "id": "honda-city-7",
          "name": "ZX Plus CVT",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "121 PS / 145 Nm",
          "transmission": "7-step CVT",
          "exShowroomPrice": 1850000,
          "mileage": {
            "value": 18.4,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans"
          ]
        },
        {
          "id": "honda-city-8",
          "name": "ZX Plus Hybrid",
          "fuelType": "Hybrid",
          "engine": "1.5L Strong Hybrid",
          "power": "126 PS / 253 Nm",
          "transmission": "e-CVT",
          "exShowroomPrice": 2100000,
          "mileage": {
            "value": 26.5,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans",
            "hybrid"
          ]
        }
      ],
      "sourceNotes": "CarDekho, 2026 facelift. Prices approximate for most trims \u2014 Honda had not published a full variant price list at the time of research. Mileage figures are engine-typical estimates. Dec 2026: no December revision announced; price is the Sep 2026 figure, not re-verified model-by-model."
    },
    {
      "id": "vw-virtus",
      "brand": "Volkswagen",
      "model": "Virtus",
      "segment": "Midsize Sedan",
      "bodyType": "Sedan",
      "seating": 5,
      "safety": {
        "agency": "Not crash-tested by Bharat NCAP",
        "adultStars": null,
        "childStars": null,
        "testYear": null,
        "notes": "Not Bharat NCAP tested, but Global NCAP 2023 (updated, current protocol): 5 stars adult AND 5 stars child \u2014 one of the strongest results India has recorded."
      },
      "variants": [
        {
          "id": "vw-virtus-1",
          "name": "Comfortline",
          "fuelType": "Turbo-Petrol",
          "engine": "1.0L TSI",
          "power": "115 PS / 178 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1050000,
          "mileage": {
            "value": 20.8,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags"
          ]
        },
        {
          "id": "vw-virtus-2",
          "name": "Highline MT",
          "fuelType": "Turbo-Petrol",
          "engine": "1.0L TSI",
          "power": "115 PS / 178 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1346000,
          "mileage": {
            "value": 19.4,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls"
          ]
        },
        {
          "id": "vw-virtus-3",
          "name": "Highline Plus MT",
          "fuelType": "Turbo-Petrol",
          "engine": "1.0L TSI",
          "power": "115 PS / 178 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1386000,
          "mileage": {
            "value": 19.4,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls"
          ]
        },
        {
          "id": "vw-virtus-4",
          "name": "GT Line MT",
          "fuelType": "Turbo-Petrol",
          "engine": "1.0L TSI",
          "power": "115 PS / 178 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1410000,
          "mileage": {
            "value": 19.4,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start"
          ]
        },
        {
          "id": "vw-virtus-5",
          "name": "Highline AT",
          "fuelType": "Turbo-Petrol",
          "engine": "1.0L TSI",
          "power": "115 PS / 178 Nm",
          "transmission": "6AT",
          "exShowroomPrice": 1466000,
          "mileage": {
            "value": 18.12,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "automatic_trans"
          ]
        },
        {
          "id": "vw-virtus-6",
          "name": "GT Plus DSG ES",
          "fuelType": "Turbo-Petrol",
          "engine": "1.5L TSI EVO",
          "power": "150 PS / 250 Nm",
          "transmission": "7-Speed DCT",
          "exShowroomPrice": 1880000,
          "mileage": {
            "value": 19.62,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans"
          ]
        },
        {
          "id": "vw-virtus-7",
          "name": "GT Plus Sport DSG",
          "fuelType": "Turbo-Petrol",
          "engine": "1.5L TSI EVO",
          "power": "150 PS / 250 Nm",
          "transmission": "7-Speed DCT",
          "exShowroomPrice": 1900000,
          "mileage": {
            "value": 19.62,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans"
          ]
        },
        {
          "id": "vw-virtus-8",
          "name": "Anniversary Edition",
          "fuelType": "Turbo-Petrol",
          "engine": "1.5L TSI EVO",
          "power": "150 PS / 250 Nm",
          "transmission": "7-Speed DCT",
          "exShowroomPrice": 1920000,
          "mileage": {
            "value": 19.62,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans"
          ]
        }
      ],
      "sourceNotes": "CarDekho, Sep 2026. The 1.5 TSI manual was discontinued in Jan 2026 \u2014 1.5L is DSG-only now. Dec 2026: no December revision announced; price is the Sep 2026 figure, not re-verified model-by-model."
    },
    {
      "id": "skoda-slavia",
      "brand": "Skoda",
      "model": "Slavia",
      "segment": "Midsize Sedan",
      "bodyType": "Sedan",
      "seating": 5,
      "safety": {
        "agency": "Not crash-tested by Bharat NCAP",
        "adultStars": null,
        "childStars": null,
        "testYear": null,
        "notes": "Not Bharat NCAP tested. Global NCAP 2023 (updated protocol): 5 stars adult / 5 stars child \u2014 same bodyshell and test batch as the Virtus."
      },
      "variants": [
        {
          "id": "skoda-slavia-1",
          "name": "Classic MT",
          "fuelType": "Petrol",
          "engine": "1.0L TSI Petrol",
          "power": "115 PS / 178 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 999000,
          "mileage": {
            "value": 20.8,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags"
          ],
          "priceEstimated": false
        },
        {
          "id": "skoda-slavia-2",
          "name": "Classic+ MT",
          "fuelType": "Petrol",
          "engine": "1.0L TSI Petrol",
          "power": "115 PS / 178 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1099000,
          "mileage": {
            "value": 19.4,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls"
          ],
          "priceEstimated": false
        },
        {
          "id": "skoda-slavia-3",
          "name": "Signature MT",
          "fuelType": "Petrol",
          "engine": "1.0L TSI Petrol",
          "power": "115 PS / 178 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1394000,
          "mileage": {
            "value": 19.4,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls"
          ],
          "priceEstimated": false
        },
        {
          "id": "skoda-slavia-4",
          "name": "Sportline MT",
          "fuelType": "Petrol",
          "engine": "1.0L TSI Petrol",
          "power": "115 PS / 178 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1434000,
          "mileage": {
            "value": 19.4,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start"
          ],
          "priceEstimated": false
        },
        {
          "id": "skoda-slavia-5",
          "name": "Prestige MT",
          "fuelType": "Petrol",
          "engine": "1.0L TSI Petrol",
          "power": "115 PS / 178 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1589000,
          "mileage": {
            "value": 19.4,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers"
          ],
          "priceEstimated": false
        },
        {
          "id": "skoda-slavia-6",
          "name": "Classic+ AT",
          "fuelType": "Petrol",
          "engine": "1.0L TSI Petrol",
          "power": "115 PS / 178 Nm",
          "transmission": "8AT",
          "exShowroomPrice": 1249000,
          "mileage": {
            "value": 18.1,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "automatic_trans"
          ],
          "priceEstimated": false
        },
        {
          "id": "skoda-slavia-7",
          "name": "Signature AT",
          "fuelType": "Petrol",
          "engine": "1.0L TSI Petrol",
          "power": "115 PS / 178 Nm",
          "transmission": "8AT",
          "exShowroomPrice": 1494000,
          "mileage": {
            "value": 18.1,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "automatic_trans"
          ],
          "priceEstimated": false
        },
        {
          "id": "skoda-slavia-8",
          "name": "Sportline AT",
          "fuelType": "Petrol",
          "engine": "1.0L TSI Petrol",
          "power": "115 PS / 178 Nm",
          "transmission": "8AT",
          "exShowroomPrice": 1534000,
          "mileage": {
            "value": 18.1,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "automatic_trans"
          ],
          "priceEstimated": false
        },
        {
          "id": "skoda-slavia-9",
          "name": "Prestige AT",
          "fuelType": "Petrol",
          "engine": "1.0L TSI Petrol",
          "power": "115 PS / 178 Nm",
          "transmission": "8AT",
          "exShowroomPrice": 1689000,
          "mileage": {
            "value": 18.1,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans"
          ],
          "priceEstimated": false
        },
        {
          "id": "skoda-slavia-10",
          "name": "Monte Carlo AT",
          "fuelType": "Petrol",
          "engine": "1.0L TSI Petrol",
          "power": "115 PS / 178 Nm",
          "transmission": "8AT",
          "exShowroomPrice": 1729000,
          "mileage": {
            "value": 18.1,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans"
          ],
          "priceEstimated": false
        },
        {
          "id": "skoda-slavia-11",
          "name": "Prestige DSG",
          "fuelType": "Petrol",
          "engine": "1.5L TSI Petrol",
          "power": "150 PS / 250 Nm",
          "transmission": "7-Speed DSG",
          "exShowroomPrice": 1859000,
          "mileage": {
            "value": 19.62,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans"
          ],
          "priceEstimated": false
        },
        {
          "id": "skoda-slavia-12",
          "name": "Monte Carlo DSG",
          "fuelType": "Petrol",
          "engine": "1.5L TSI Petrol",
          "power": "150 PS / 250 Nm",
          "transmission": "7-Speed DSG",
          "exShowroomPrice": 1884000,
          "mileage": {
            "value": 19.62,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans"
          ],
          "priceEstimated": false
        }
      ],
      "sourceNotes": "Facelift launch price list (Auto India Daily, AutoPunditz, TimesDrive), Dec 2026; CarWale still shows a Rs 10 L Classic. Power/mileage carried from the earlier dataset for the same engine: not re-verified. Trim feature flags are tier estimates.",
      "facelift_dec2026": true
    },
    {
      "id": "hyundai-verna",
      "brand": "Hyundai",
      "model": "Verna",
      "segment": "Midsize Sedan",
      "bodyType": "Sedan",
      "seating": 5,
      "safety": {
        "agency": "Not crash-tested by Bharat NCAP",
        "adultStars": null,
        "childStars": null,
        "testYear": null,
        "notes": "Not Bharat NCAP tested. Global NCAP 2023 (updated protocol): 5 stars adult / 5 stars child \u2014 but that was the pre-facelift generation; the 2026 facelift has not been separately rated."
      },
      "variants": [
        {
          "id": "hyundai-verna-1",
          "name": "HX 2",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "115 PS / 144 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1104000,
          "mileage": {
            "value": 18.6,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags"
          ],
          "priceEstimated": true
        },
        {
          "id": "hyundai-verna-2",
          "name": "HX 4",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "115 PS / 144 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1232000,
          "mileage": {
            "value": 18.6,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags"
          ],
          "priceEstimated": true
        },
        {
          "id": "hyundai-verna-3",
          "name": "HX 6",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "115 PS / 144 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1327000,
          "mileage": {
            "value": 18.6,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls"
          ],
          "priceEstimated": true
        },
        {
          "id": "hyundai-verna-4",
          "name": "HX 6+",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "115 PS / 144 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1389000,
          "mileage": {
            "value": 18.6,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls"
          ],
          "priceEstimated": true
        },
        {
          "id": "hyundai-verna-5",
          "name": "HX 6 IVT",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "115 PS / 144 Nm",
          "transmission": "IVT",
          "exShowroomPrice": 1448000,
          "mileage": {
            "value": 19.6,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "automatic_trans"
          ],
          "priceEstimated": true
        },
        {
          "id": "hyundai-verna-6",
          "name": "HX 6+ IVT",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "115 PS / 144 Nm",
          "transmission": "IVT",
          "exShowroomPrice": 1511000,
          "mileage": {
            "value": 19.6,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "automatic_trans"
          ],
          "priceEstimated": true
        },
        {
          "id": "hyundai-verna-7",
          "name": "HX 8 IVT",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "115 PS / 144 Nm",
          "transmission": "IVT",
          "exShowroomPrice": 1618000,
          "mileage": {
            "value": 19.6,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "automatic_trans"
          ],
          "priceEstimated": true
        },
        {
          "id": "hyundai-verna-8",
          "name": "HX 8 Turbo MT",
          "fuelType": "Turbo-Petrol",
          "engine": "1.5L Turbo GDi",
          "power": "160 PS / 253 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1637000,
          "mileage": {
            "value": 20.0,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers"
          ],
          "priceEstimated": true
        },
        {
          "id": "hyundai-verna-9",
          "name": "HX 10 IVT",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "115 PS / 144 Nm",
          "transmission": "IVT",
          "exShowroomPrice": 1724000,
          "mileage": {
            "value": 19.6,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans"
          ],
          "priceEstimated": true
        },
        {
          "id": "hyundai-verna-10",
          "name": "HX 8 Turbo DCT",
          "fuelType": "Turbo-Petrol",
          "engine": "1.5L Turbo GDi",
          "power": "160 PS / 253 Nm",
          "transmission": "7-Speed DCT",
          "exShowroomPrice": 1771000,
          "mileage": {
            "value": 20.0,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans"
          ],
          "priceEstimated": true
        },
        {
          "id": "hyundai-verna-11",
          "name": "HX 10 Turbo DCT",
          "fuelType": "Turbo-Petrol",
          "engine": "1.5L Turbo GDi",
          "power": "160 PS / 253 Nm",
          "transmission": "7-Speed DCT",
          "exShowroomPrice": 1834000,
          "mileage": {
            "value": 20.0,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans"
          ],
          "priceEstimated": true
        }
      ],
      "sourceNotes": "CarDekho, 2026 facelift. Diesel discontinued. Mileage NOT published per-variant for the facelift \u2014 engine-typical estimates shown. Dec 2026: Hyundai up to Rs 8,000 (1 Dec 2026); modelled as +0.5% capped at Rs 8,000 applied as an ESTIMATE (company has not published a model-wise sheet); verify with a dealer quote."
    },
    {
      "id": "maruti-dzire",
      "brand": "Maruti Suzuki",
      "model": "Dzire",
      "segment": "Sub-4m Compact Sedan",
      "bodyType": "Sedan",
      "seating": 5,
      "safety": {
        "agency": "Bharat NCAP",
        "adultStars": 5,
        "childStars": 5,
        "testYear": 2025,
        "notes": "India's first 5-star Bharat NCAP rated sedan \u2014 Adult 29.46/32, Child 41.57/49."
      },
      "variants": [
        {
          "id": "maruti-dzire-1",
          "name": "LXI",
          "fuelType": "Petrol",
          "engine": "1.2L Z-Series NA",
          "power": "69 bhp / 101.8 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 634000,
          "mileage": {
            "value": 24.79,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags"
          ],
          "priceEstimated": false
        },
        {
          "id": "maruti-dzire-2",
          "name": "VXI",
          "fuelType": "Petrol",
          "engine": "1.2L Z-Series NA",
          "power": "69 bhp / 101.8 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 729000,
          "mileage": {
            "value": 24.79,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags"
          ],
          "priceEstimated": true
        },
        {
          "id": "maruti-dzire-3",
          "name": "VXI AMT",
          "fuelType": "Petrol",
          "engine": "1.2L Z-Series NA",
          "power": "80 bhp / 111.7 Nm",
          "transmission": "AMT",
          "exShowroomPrice": 774000,
          "mileage": {
            "value": 25.71,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "automatic_trans"
          ],
          "priceEstimated": true
        },
        {
          "id": "maruti-dzire-4",
          "name": "VXI CNG",
          "fuelType": "CNG",
          "engine": "1.2L Z-Series+CNG",
          "power": "70 bhp / 102 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 821000,
          "mileage": {
            "value": 33.73,
            "unit": "km/kg"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "cng"
          ],
          "priceEstimated": true
        },
        {
          "id": "maruti-dzire-5",
          "name": "ZXI",
          "fuelType": "Petrol",
          "engine": "1.2L Z-Series NA",
          "power": "69 bhp / 101.8 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 831000,
          "mileage": {
            "value": 24.79,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start"
          ],
          "priceEstimated": true
        },
        {
          "id": "maruti-dzire-6",
          "name": "ZXI AMT",
          "fuelType": "Petrol",
          "engine": "1.2L Z-Series NA",
          "power": "80 bhp / 111.7 Nm",
          "transmission": "AMT",
          "exShowroomPrice": 876000,
          "mileage": {
            "value": 25.71,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "automatic_trans"
          ],
          "priceEstimated": true
        },
        {
          "id": "maruti-dzire-7",
          "name": "ZXI Plus",
          "fuelType": "Petrol",
          "engine": "1.2L Z-Series NA",
          "power": "69 bhp / 101.8 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 899000,
          "mileage": {
            "value": 24.79,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers"
          ],
          "priceEstimated": true
        },
        {
          "id": "maruti-dzire-8",
          "name": "ZXI CNG",
          "fuelType": "CNG",
          "engine": "1.2L Z-Series+CNG",
          "power": "70 bhp / 102 Nm",
          "transmission": "5MT",
          "exShowroomPrice": 922000,
          "mileage": {
            "value": 33.73,
            "unit": "km/kg"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "cng"
          ],
          "priceEstimated": true
        },
        {
          "id": "maruti-dzire-9",
          "name": "ZXI Plus AMT",
          "fuelType": "Petrol",
          "engine": "1.2L Z-Series NA",
          "power": "80 bhp / 111.7 Nm",
          "transmission": "AMT",
          "exShowroomPrice": 944000,
          "mileage": {
            "value": 25.71,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans"
          ],
          "priceEstimated": true
        }
      ],
      "sourceNotes": "CarDekho, Sep 2026. The CNG's 33.73 km/kg is the highest claimed efficiency of any car in this dataset. Dec 2026: Maruti Suzuki +0.31% avg (22 Nov 2026) applied as an ESTIMATE (company has not published a model-wise sheet); verify with a dealer quote. Anchor variants set to Autocar India's 4 Dec 2026 prices; the rest still carry the +0.31% estimate."
    },
    {
      "id": "hyundai-bayon",
      "brand": "Hyundai",
      "model": "Bayon",
      "segment": "Compact SUV (between Venue and Creta)",
      "bodyType": "SUV",
      "seating": 5,
      "safety": {
        "agency": "Bharat NCAP result not published",
        "adultStars": null,
        "childStars": null,
        "testYear": null,
        "notes": "No rating published as of Dec 2026."
      },
      "variants": [
        {
          "id": "hyundai-bayon-1",
          "name": "HX2",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "115 PS / 144 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 999900,
          "mileage": {
            "value": 17.2,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags"
          ],
          "priceEstimated": false,
          "officialConfirmed": true
        },
        {
          "id": "hyundai-bayon-2",
          "name": "HX3",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "115 PS / 144 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1089900,
          "mileage": {
            "value": 17.2,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls"
          ],
          "priceEstimated": false
        },
        {
          "id": "hyundai-bayon-3",
          "name": "HX3+",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "115 PS / 144 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1179900,
          "mileage": {
            "value": 17.2,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls"
          ],
          "priceEstimated": false
        },
        {
          "id": "hyundai-bayon-4",
          "name": "HX5",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "115 PS / 144 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1244900,
          "mileage": {
            "value": 17.2,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start"
          ],
          "priceEstimated": false
        },
        {
          "id": "hyundai-bayon-5",
          "name": "HX5 Dual-tone",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "115 PS / 144 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1259900,
          "mileage": {
            "value": 17.2,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start"
          ],
          "priceEstimated": false
        },
        {
          "id": "hyundai-bayon-6",
          "name": "HX6",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "115 PS / 144 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1356900,
          "mileage": {
            "value": 17.2,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start"
          ],
          "priceEstimated": false
        },
        {
          "id": "hyundai-bayon-7",
          "name": "HX6 Dual-tone",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "115 PS / 144 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1371900,
          "mileage": {
            "value": 17.2,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start"
          ],
          "priceEstimated": false
        },
        {
          "id": "hyundai-bayon-8",
          "name": "HX5 iVT",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "115 PS / 144 Nm",
          "transmission": "iVT (CVT)",
          "exShowroomPrice": 1384800,
          "mileage": {
            "value": 18.6,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "automatic_trans"
          ],
          "priceEstimated": false
        },
        {
          "id": "hyundai-bayon-9",
          "name": "HX5 iVT Dual-tone",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "115 PS / 144 Nm",
          "transmission": "iVT (CVT)",
          "exShowroomPrice": 1399800,
          "mileage": {
            "value": 18.6,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "automatic_trans"
          ],
          "priceEstimated": false
        },
        {
          "id": "hyundai-bayon-10",
          "name": "HX6 iVT",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "115 PS / 144 Nm",
          "transmission": "iVT (CVT)",
          "exShowroomPrice": 1496800,
          "mileage": {
            "value": 18.6,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "automatic_trans"
          ],
          "priceEstimated": false
        },
        {
          "id": "hyundai-bayon-11",
          "name": "HX8",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "115 PS / 144 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1509900,
          "mileage": {
            "value": 17.2,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers"
          ],
          "priceEstimated": false
        },
        {
          "id": "hyundai-bayon-12",
          "name": "HX6 iVT Dual-tone",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "115 PS / 144 Nm",
          "transmission": "iVT (CVT)",
          "exShowroomPrice": 1511800,
          "mileage": {
            "value": 18.6,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "automatic_trans"
          ],
          "priceEstimated": false
        },
        {
          "id": "hyundai-bayon-13",
          "name": "HX8 Dual-tone",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "115 PS / 144 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1524900,
          "mileage": {
            "value": 17.2,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers"
          ],
          "priceEstimated": false
        },
        {
          "id": "hyundai-bayon-14",
          "name": "HX8 iVT",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "115 PS / 144 Nm",
          "transmission": "iVT (CVT)",
          "exShowroomPrice": 1653900,
          "mileage": {
            "value": 18.6,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans"
          ],
          "priceEstimated": false
        },
        {
          "id": "hyundai-bayon-15",
          "name": "HX10",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "115 PS / 144 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1664900,
          "mileage": {
            "value": 17.2,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers"
          ],
          "priceEstimated": false
        },
        {
          "id": "hyundai-bayon-16",
          "name": "HX8 iVT Dual-tone",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "115 PS / 144 Nm",
          "transmission": "iVT (CVT)",
          "exShowroomPrice": 1668900,
          "mileage": {
            "value": 18.6,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans"
          ],
          "priceEstimated": false
        },
        {
          "id": "hyundai-bayon-17",
          "name": "HX10 Dual-tone",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "115 PS / 144 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1679900,
          "mileage": {
            "value": 17.2,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers"
          ],
          "priceEstimated": false
        },
        {
          "id": "hyundai-bayon-18",
          "name": "HX10 iVT",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "115 PS / 144 Nm",
          "transmission": "iVT (CVT)",
          "exShowroomPrice": 1799900,
          "mileage": {
            "value": 18.6,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans"
          ],
          "priceEstimated": false
        },
        {
          "id": "hyundai-bayon-19",
          "name": "HX10 iVT Dual-tone",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "115 PS / 144 Nm",
          "transmission": "iVT (CVT)",
          "exShowroomPrice": 1814900,
          "mileage": {
            "value": 18.6,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans"
          ],
          "priceEstimated": false
        }
      ],
      "sourceNotes": "Launched 26 Oct 2026 at introductory prices. All 19 variants (11 single-tone, 8 dual-tone) from Times Drive (updated 27 Oct 2026); the 11 single-tone prices match GaadiKey exactly. Mileage: V3Cars 17.2 MT / 18.6 CVT (other outlets 18.6-18.7). Introductory pricing may change. CNG due Jan 2027. Manufacturer-confirmed (hyundai.com/in, 5 Dec 2026): starting price Rs 9,99,900 (HX2), 1.5L MPi petrol, 6-speed manual with IVT on selected trims. Hyundai's variant price table loads only after choosing state/city/fuel and returned no rows for us, so the other 18 variant prices are third-party."
    },
    {
      "id": "tata-sierra-ev",
      "brand": "Tata",
      "model": "Sierra EV",
      "segment": "Midsize SUV (Electric)",
      "bodyType": "SUV",
      "seating": 5,
      "isElectric": true,
      "safety": {
        "agency": "Bharat NCAP",
        "adultStars": 5,
        "childStars": 5,
        "testYear": 2026,
        "notes": "5-star Bharat NCAP: Adult 30.62/32, Child 45/49."
      },
      "variants": [
        {
          "name": "Pure 63",
          "fuelType": "Electric",
          "engine": "Electric Motor, 63 kWh",
          "power": "~238 PS (175 kW rear motor, converted)",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 1879000,
          "battery": "63 kWh",
          "mileage": {
            "value": "535-565 km (MIDC)",
            "unit": "range"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "electric",
            "automatic_trans"
          ],
          "id": "tata-sierra-ev-1",
          "priceEstimated": false
        },
        {
          "name": "Pure S 63",
          "fuelType": "Electric",
          "engine": "Electric Motor, 63 kWh",
          "power": "~238 PS (175 kW rear motor, converted)",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 1999000,
          "battery": "63 kWh",
          "mileage": {
            "value": "535-565 km (MIDC)",
            "unit": "range"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "electric",
            "automatic_trans"
          ],
          "id": "tata-sierra-ev-2",
          "priceEstimated": false
        },
        {
          "name": "Adventure 75",
          "fuelType": "Electric",
          "engine": "Electric Motor, 75 kWh",
          "power": "~238 PS (175 kW rear motor, converted)",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 2219000,
          "battery": "75 kWh",
          "mileage": {
            "value": "665 km (MIDC)",
            "unit": "range"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "electric",
            "automatic_trans"
          ],
          "id": "tata-sierra-ev-3",
          "priceEstimated": false
        },
        {
          "name": "Empowered 75",
          "fuelType": "Electric",
          "engine": "Electric Motor, 75 kWh",
          "power": "~238 PS (175 kW rear motor, converted)",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 2379000,
          "battery": "75 kWh",
          "mileage": {
            "value": "665 km (MIDC)",
            "unit": "range"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "electric",
            "automatic_trans"
          ],
          "id": "tata-sierra-ev-4",
          "priceEstimated": false
        },
        {
          "name": "Empowered A 75",
          "fuelType": "Electric",
          "engine": "Electric Motor, 75 kWh",
          "power": "~238 PS (175 kW rear motor, converted)",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 2479000,
          "battery": "75 kWh",
          "mileage": {
            "value": "665 km (MIDC)",
            "unit": "range"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "electric",
            "automatic_trans"
          ],
          "id": "tata-sierra-ev-5",
          "priceEstimated": false
        },
        {
          "name": "Empowered A 75 QWD (AWD)",
          "fuelType": "Electric",
          "engine": "Electric Motor, 75 kWh",
          "power": "Dual motor: 175 kW rear + 103 kW front",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 2599000,
          "battery": "75 kWh",
          "mileage": {
            "value": "624 km (MIDC)",
            "unit": "range"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "electric",
            "automatic_trans"
          ],
          "id": "tata-sierra-ev-6",
          "priceEstimated": false
        }
      ],
      "sourceNotes": "Launched 30 Jun 2026 (Wikipedia, IndiaCarNews, Autocar India, V3Cars). Only the 6 variants with a sourced price are listed; the 63 kWh range up to Rs 22.79 L has more trims not listed. 63 kWh range sources differ (535 vs 565 km). Power in PS is converted from kW by us. Tata's battery-as-a-service (entry Rs 11.99 L) is not modelled: single source."
    },
    {
      "id": "maruti-e-vitara",
      "brand": "Maruti Suzuki",
      "model": "e Vitara",
      "segment": "Compact SUV (Electric)",
      "bodyType": "SUV",
      "seating": 5,
      "isElectric": true,
      "baasSummary": {
        "available": true,
        "ratePerKm": 4.39,
        "minKmPerMonth": 1000,
        "minKmPublished": false,
        "tenureYears": 5,
        "exShowroomWithoutBattery": 1199000,
        "financiers": "Maruti Suzuki / partner financiers",
        "notes": "Rs 4.39/km battery rental billed separately; minimum-km rule not found in sources, 1,000 km/month is an ASSUMPTION. Confirm with the dealer."
      },
      "safety": {
        "agency": "Not crash-tested by Bharat NCAP (as of Dec 2026; not verified)",
        "adultStars": null,
        "childStars": null,
        "testYear": null,
        "notes": "No Bharat NCAP rating found in sources."
      },
      "variants": [
        {
          "name": "Delta",
          "fuelType": "Electric",
          "engine": "Electric Motor, 49 kWh",
          "power": "Not confirmed in sources",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 1599000,
          "battery": "49 kWh",
          "mileage": {
            "value": "Range not confirmed in sources",
            "unit": "range"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "electric",
            "automatic_trans",
            "baas"
          ],
          "baas": {
            "available": true,
            "ratePerKm": 3.99,
            "minKmPerMonth": 1000,
            "minKmPublished": false,
            "tenureYears": 5,
            "exShowroomWithoutBattery": 1099000,
            "financiers": "Maruti Suzuki / partner financiers",
            "notes": "Rs 3.99/km battery rental billed separately; minimum-km rule not found in sources, 1,000 km/month is an ASSUMPTION. Confirm with the dealer."
          },
          "id": "maruti-e-vitara-1",
          "priceEstimated": false
        },
        {
          "name": "Zeta",
          "fuelType": "Electric",
          "engine": "Electric Motor, 61 kWh",
          "power": "Not confirmed in sources",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 1749000,
          "battery": "61 kWh",
          "mileage": {
            "value": "Range not confirmed in sources",
            "unit": "range"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "electric",
            "automatic_trans",
            "baas"
          ],
          "baas": {
            "available": true,
            "ratePerKm": 4.39,
            "minKmPerMonth": 1000,
            "minKmPublished": false,
            "tenureYears": 5,
            "exShowroomWithoutBattery": 1199000,
            "financiers": "Maruti Suzuki / partner financiers",
            "notes": "Rs 4.39/km battery rental billed separately; minimum-km rule not found in sources, 1,000 km/month is an ASSUMPTION. Confirm with the dealer."
          },
          "id": "maruti-e-vitara-2",
          "priceEstimated": false
        },
        {
          "name": "Alpha",
          "fuelType": "Electric",
          "engine": "Electric Motor, 61 kWh",
          "power": "Not confirmed in sources",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 1979000,
          "battery": "61 kWh",
          "mileage": {
            "value": "Range not confirmed in sources",
            "unit": "range"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "electric",
            "automatic_trans",
            "baas"
          ],
          "baas": {
            "available": true,
            "ratePerKm": 4.39,
            "minKmPerMonth": 1000,
            "minKmPublished": false,
            "tenureYears": 5,
            "exShowroomWithoutBattery": 1429000,
            "financiers": "Maruti Suzuki / partner financiers",
            "notes": "Rs 4.39/km battery rental billed separately; minimum-km rule not found in sources, 1,000 km/month is an ASSUMPTION. Confirm with the dealer."
          },
          "id": "maruti-e-vitara-3",
          "priceEstimated": false
        },
        {
          "name": "Alpha Dual Tone",
          "fuelType": "Electric",
          "engine": "Electric Motor, 61 kWh",
          "power": "Not confirmed in sources",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 2001000,
          "battery": "61 kWh",
          "mileage": {
            "value": "Range not confirmed in sources",
            "unit": "range"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "electric",
            "automatic_trans",
            "baas"
          ],
          "baas": {
            "available": true,
            "ratePerKm": 4.39,
            "minKmPerMonth": 1000,
            "minKmPublished": false,
            "tenureYears": 5,
            "exShowroomWithoutBattery": 1451000,
            "financiers": "Maruti Suzuki / partner financiers",
            "notes": "Rs 4.39/km battery rental billed separately; minimum-km rule not found in sources, 1,000 km/month is an ASSUMPTION. Confirm with the dealer."
          },
          "id": "maruti-e-vitara-4",
          "priceEstimated": false
        }
      ],
      "sourceNotes": "Prices from CarToQ / Autocar India (full ownership) and Maruti's BaaS list (price without battery + Rs/km). 91Wheels lists lower figures (Delta from Rs 11.19 L) which likely mean something else. Battery sizes: Delta 49 kWh, Zeta/Alpha 61 kWh. Range and power were not found."
    },
    {
      "id": "vinfast-vf6",
      "brand": "VinFast",
      "model": "VF 6",
      "segment": "Compact SUV (Electric)",
      "bodyType": "SUV",
      "seating": 5,
      "isElectric": true,
      "safety": {
        "agency": "Bharat NCAP",
        "adultStars": 5,
        "childStars": null,
        "testYear": 2026,
        "notes": "5-star reported by Bharat NCAP in Jan 2026; scores not captured here."
      },
      "variants": [
        {
          "name": "Earth",
          "fuelType": "Electric",
          "engine": "Electric Motor, 59.6 kWh",
          "power": "177-204 PS (by variant, sources differ)",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 1729000,
          "battery": "59.6 kWh",
          "mileage": {
            "value": "438-468 km (ARAI, sources differ)",
            "unit": "range"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "electric",
            "automatic_trans"
          ],
          "id": "vinfast-vf6-1",
          "priceEstimated": false
        },
        {
          "name": "Wind",
          "fuelType": "Electric",
          "engine": "Electric Motor, 59.6 kWh",
          "power": "177-204 PS (by variant, sources differ)",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 1869000,
          "battery": "59.6 kWh",
          "mileage": {
            "value": "438-468 km (ARAI, sources differ)",
            "unit": "range"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "electric",
            "automatic_trans"
          ],
          "id": "vinfast-vf6-2",
          "priceEstimated": false
        },
        {
          "name": "Wind Infinity",
          "fuelType": "Electric",
          "engine": "Electric Motor, 59.6 kWh",
          "power": "177-204 PS (by variant, sources differ)",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 1919000,
          "battery": "59.6 kWh",
          "mileage": {
            "value": "438-468 km (ARAI, sources differ)",
            "unit": "range"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "electric",
            "automatic_trans"
          ],
          "id": "vinfast-vf6-3",
          "priceEstimated": false
        }
      ],
      "sourceNotes": "Prices as revised in Jan 2026 (Autocar India); launch prices were up to Rs 1 L lower. Team-BHP still shows launch prices. Range figures conflict between sources."
    },
    {
      "id": "vinfast-vf7",
      "brand": "VinFast",
      "model": "VF 7",
      "segment": "Midsize SUV (Electric)",
      "bodyType": "SUV",
      "seating": 5,
      "isElectric": true,
      "safety": {
        "agency": "Bharat NCAP",
        "adultStars": 5,
        "childStars": null,
        "testYear": 2026,
        "notes": "5-star reported by Bharat NCAP in Jan 2026; scores not captured here."
      },
      "variants": [
        {
          "name": "Earth",
          "fuelType": "Electric",
          "engine": "Electric Motor, 59.6/70.8 kWh (mapping unconfirmed)",
          "power": "Not confirmed",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 2189000,
          "battery": "59.6/70.8 kWh (mapping unconfirmed)",
          "mileage": {
            "value": "438-532 km (ARAI)",
            "unit": "range"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "electric",
            "automatic_trans"
          ],
          "id": "vinfast-vf7-1",
          "priceEstimated": false
        },
        {
          "name": "Wind",
          "fuelType": "Electric",
          "engine": "Electric Motor, 59.6/70.8 kWh (mapping unconfirmed)",
          "power": "Not confirmed",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 2469000,
          "battery": "59.6/70.8 kWh (mapping unconfirmed)",
          "mileage": {
            "value": "438-532 km (ARAI)",
            "unit": "range"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "electric",
            "automatic_trans"
          ],
          "id": "vinfast-vf7-2",
          "priceEstimated": false
        },
        {
          "name": "Wind Infinity",
          "fuelType": "Electric",
          "engine": "Electric Motor, 59.6/70.8 kWh (mapping unconfirmed)",
          "power": "Not confirmed",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 2519000,
          "battery": "59.6/70.8 kWh (mapping unconfirmed)",
          "mileage": {
            "value": "438-532 km (ARAI)",
            "unit": "range"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "electric",
            "automatic_trans"
          ],
          "id": "vinfast-vf7-3",
          "priceEstimated": false
        },
        {
          "name": "Sky AWD",
          "fuelType": "Electric",
          "engine": "Electric Motor, 70.8 kWh",
          "power": "353.5 PS / 500 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 2619000,
          "battery": "70.8 kWh",
          "mileage": {
            "value": "510 km (ARAI)",
            "unit": "range"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "electric",
            "automatic_trans"
          ],
          "id": "vinfast-vf7-4",
          "priceEstimated": false
        },
        {
          "name": "Sky Infinity AWD",
          "fuelType": "Electric",
          "engine": "Electric Motor, 70.8 kWh",
          "power": "353.5 PS / 500 Nm",
          "transmission": "Single-Speed Automatic",
          "exShowroomPrice": 2679000,
          "battery": "70.8 kWh",
          "mileage": {
            "value": "510 km (ARAI)",
            "unit": "range"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "electric",
            "automatic_trans"
          ],
          "id": "vinfast-vf7-5",
          "priceEstimated": false
        }
      ],
      "sourceNotes": "Prices as revised in Jan 2026 (Autocar India). Which battery goes in Earth/Wind/Wind Infinity was not clear in the sources, so battery and range are shown as ranges."
    },
    {
      "id": "honda-elevate",
      "brand": "Honda",
      "model": "Elevate (2026 facelift)",
      "segment": "Compact SUV",
      "bodyType": "SUV",
      "seating": 5,
      "safety": {
        "agency": "Bharat NCAP result not published",
        "adultStars": null,
        "childStars": null,
        "testYear": null,
        "notes": "No Bharat NCAP rating for the facelift found as of Dec 2026."
      },
      "variants": [
        {
          "id": "honda-elevate-1",
          "name": "SV",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "121 PS / 145 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1180000,
          "mileage": {
            "value": 15.31,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_front",
            "central_locking",
            "dual_airbags"
          ],
          "priceEstimated": false,
          "officialConfirmed": true
        },
        {
          "id": "honda-elevate-2",
          "name": "V",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "121 PS / 145 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1229000,
          "mileage": {
            "value": 15.31,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls"
          ],
          "priceEstimated": false
        },
        {
          "id": "honda-elevate-3",
          "name": "V CVT",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "121 PS / 145 Nm",
          "transmission": "CVT",
          "exShowroomPrice": 1379000,
          "mileage": {
            "value": 16.61,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "automatic_trans"
          ],
          "priceEstimated": false
        },
        {
          "id": "honda-elevate-4",
          "name": "VX",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "121 PS / 145 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1393000,
          "mileage": {
            "value": 15.31,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start"
          ],
          "priceEstimated": false
        },
        {
          "id": "honda-elevate-5",
          "name": "VX CVT",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "121 PS / 145 Nm",
          "transmission": "CVT",
          "exShowroomPrice": 1539000,
          "mileage": {
            "value": 16.61,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "automatic_trans"
          ],
          "priceEstimated": false
        },
        {
          "id": "honda-elevate-6",
          "name": "ZX",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "121 PS / 145 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1539000,
          "mileage": {
            "value": 15.31,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers"
          ],
          "priceEstimated": false
        },
        {
          "id": "honda-elevate-7",
          "name": "ZX CVT",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "121 PS / 145 Nm",
          "transmission": "CVT",
          "exShowroomPrice": 1689000,
          "mileage": {
            "value": 16.61,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans"
          ],
          "priceEstimated": false
        },
        {
          "id": "honda-elevate-8",
          "name": "ZX+",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "121 PS / 145 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1680000,
          "mileage": {
            "value": 15.31,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers"
          ],
          "priceEstimated": false
        },
        {
          "id": "honda-elevate-9",
          "name": "ZX+ CVT",
          "fuelType": "Petrol",
          "engine": "1.5L NA Petrol",
          "power": "121 PS / 145 Nm",
          "transmission": "CVT",
          "exShowroomPrice": 1830000,
          "mileage": {
            "value": 16.61,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans"
          ],
          "priceEstimated": false
        }
      ],
      "sourceNotes": "Autocar India table (matches TimesBull, Sunday Guardian), launched at Rs 11.80 L. Sources differ on a few trims (VX manual 13.39 vs 13.93 L; ZX+ CVT 18.30 vs 18.40 L; CarWale V at 12.39 L): Autocar's figures used. Power is the 1.5 i-VTEC figure from the Honda City entry, not re-verified. ARAI mileage 15.31 MT / 16.61 CVT. Manufacturer-confirmed (hondacarindia.com/check-price, 5 Dec 2026): starts from Rs 11,80,000 (SV). Other variant prices are third-party."
    },
    {
      "id": "skoda-kushaq",
      "brand": "Skoda",
      "model": "Kushaq",
      "segment": "Compact SUV",
      "bodyType": "SUV",
      "seating": 5,
      "safety": {
        "agency": "Not crash-tested by Bharat NCAP",
        "adultStars": null,
        "childStars": null,
        "testYear": null,
        "notes": "Not Bharat NCAP tested. Global NCAP: 5 stars (reported for the facelift by CarWale/Autocar India)."
      },
      "variants": [
        {
          "id": "skoda-kushaq-1",
          "name": "Classic+ MT",
          "fuelType": "Petrol",
          "engine": "1.0L TSI Petrol",
          "power": "115 PS / 178 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1069000,
          "mileage": {
            "value": 19.66,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls"
          ],
          "priceEstimated": false
        },
        {
          "id": "skoda-kushaq-2",
          "name": "Signature MT",
          "fuelType": "Petrol",
          "engine": "1.0L TSI Petrol",
          "power": "115 PS / 178 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1379000,
          "mileage": {
            "value": 19.66,
            "unit": "kmpl"
          },
          "features": [
            "manual_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "dual_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls"
          ],
          "priceEstimated": false
        },
        {
          "id": "skoda-kushaq-3",
          "name": "Sportline MT",
          "fuelType": "Petrol",
          "engine": "1.0L TSI Petrol",
          "power": "115 PS / 178 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1489000,
          "mileage": {
            "value": 19.66,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start"
          ],
          "priceEstimated": false
        },
        {
          "id": "skoda-kushaq-4",
          "name": "Sportline AT",
          "fuelType": "Petrol",
          "engine": "1.0L TSI Petrol",
          "power": "115 PS / 178 Nm",
          "transmission": "6AT (TC)",
          "exShowroomPrice": 1589000,
          "mileage": {
            "value": 19.09,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "automatic_trans"
          ],
          "priceEstimated": false
        },
        {
          "id": "skoda-kushaq-5",
          "name": "Sportline DSG",
          "fuelType": "Petrol",
          "engine": "1.5L TSI Petrol",
          "power": "150 PS / 250 Nm",
          "transmission": "7-Speed DSG",
          "exShowroomPrice": 1699000,
          "mileage": {
            "value": 18.72,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "fabric_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "automatic_trans"
          ],
          "priceEstimated": false
        },
        {
          "id": "skoda-kushaq-6",
          "name": "Prestige MT",
          "fuelType": "Petrol",
          "engine": "1.0L TSI Petrol",
          "power": "115 PS / 178 Nm",
          "transmission": "6MT",
          "exShowroomPrice": 1694000,
          "mileage": {
            "value": 19.66,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers"
          ],
          "priceEstimated": false
        },
        {
          "id": "skoda-kushaq-7",
          "name": "Prestige AT",
          "fuelType": "Petrol",
          "engine": "1.0L TSI Petrol",
          "power": "115 PS / 178 Nm",
          "transmission": "6AT (TC)",
          "exShowroomPrice": 1779000,
          "mileage": {
            "value": 19.09,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans"
          ],
          "priceEstimated": false
        },
        {
          "id": "skoda-kushaq-8",
          "name": "Prestige DSG",
          "fuelType": "Petrol",
          "engine": "1.5L TSI Petrol",
          "power": "150 PS / 250 Nm",
          "transmission": "7-Speed DSG",
          "exShowroomPrice": 1899000,
          "mileage": {
            "value": 18.72,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans"
          ],
          "priceEstimated": false
        },
        {
          "id": "skoda-kushaq-9",
          "name": "Monte Carlo AT",
          "fuelType": "Petrol",
          "engine": "1.0L TSI Petrol",
          "power": "115 PS / 178 Nm",
          "transmission": "6AT (TC)",
          "exShowroomPrice": 1809000,
          "mileage": {
            "value": 19.09,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans"
          ],
          "priceEstimated": false
        },
        {
          "id": "skoda-kushaq-10",
          "name": "Monte Carlo DSG",
          "fuelType": "Petrol",
          "engine": "1.5L TSI Petrol",
          "power": "150 PS / 250 Nm",
          "transmission": "7-Speed DSG",
          "exShowroomPrice": 1919000,
          "mileage": {
            "value": 18.72,
            "unit": "kmpl"
          },
          "features": [
            "auto_ac",
            "leatherette_seats",
            "power_windows_all",
            "central_locking",
            "six_airbags",
            "large_touchscreen",
            "rear_camera",
            "steering_mounted_controls",
            "alloy_wheels",
            "cruise_control",
            "connected_car_tech",
            "push_button_start",
            "sunroof",
            "adas",
            "ventilated_seats",
            "wireless_charging",
            "premium_audio",
            "ambient_lighting",
            "tpms",
            "esc",
            "auto_headlamps",
            "rain_sensing_wipers",
            "automatic_trans"
          ],
          "priceEstimated": false
        }
      ],
      "sourceNotes": "Post-Oct-2026 hike prices from Newskarnataka (11 Oct 2026), cross-checked with CarWale family ranges and Autocar India (Classic+ MT 10.69, Prestige MT 16.94, Monte Carlo DCT 19.19 L). NOT Skoda-confirmed. Conflict: CarWale's Signature range starts at 14.69 L vs 13.79 L here. Missing (no price found): Classic+ AT and Signature AT. Mileage ARAI per engine (CarWale). Trim feature flags are tier estimates (Slavia ladder)."
    }
  ],
  "sources": [
    [
      "Tata +0.5% from 1 Dec 2026",
      "https://www.businesstoday.in/auto/story/tata-motors-to-hike-car-and-suv-prices-by-0-5-from-december-569230-2026-11-24"
    ],
    [
      "Hyundai up to Rs 8,000 from 1 Dec 2026",
      "https://www.autocarindia.com/car-news/hyundai-to-hike-prices-by-up-to-rs-8000-in-december-441404"
    ],
    [
      "December 2026 price hikes roundup (Maruti, Tata, Hyundai, Audi)",
      "https://www.carlelo.com/news/cars-and-suvs-to-get-expensive-from-december-1-2026"
    ],
    [
      "Upcoming launches December 2026 (Autocar India)",
      "https://www.autocarindia.com/car-news/upcoming-car-launches-and-debuts-in-december-2026-441438"
    ],
    [
      "Bharat NCAP: every car tested (Autocar India)",
      "https://www.autocarindia.com/auto-features-amp/every-car-tested-by-bharat-ncap-so-far-431936/"
    ],
    [
      "2026 Maruti Brezza Bharat NCAP 5-star",
      "https://www.autocarindia.com/car-news-amp/2026-maruti-brezza-scores-5-star-bharat-ncap-rating-440276"
    ],
    [
      "SBI auto loan rates (official)",
      "https://sbi.bank.in/web/interest-rates/interest-rates/loan-schemes-interest-rates/auto-loans"
    ],
    [
      "BankBazaar car loan rates 2026",
      "https://bankbazaar.com/car-loan-interest-rate.html"
    ],
    [
      "IRDAI four-layer motor insurance from 15 Dec 2026",
      "https://www.moneylife.in/article/4layer-motor-insurance-structure-from-15th-december-irdai-makes-customer-option-form-mandatory/82117.html"
    ],
    [
      "Third-party premium list 2026 (Zurich Kotak)",
      "https://www.zurichkotak.com/knowledge-center/car-insurance/safeguarding-your-ride-understanding-third-party-car-insurance-price-list"
    ],
    [
      "Karnataka ends EV road tax exemption",
      "https://www.angelone.in/news/economy/karnataka-govt-ends-ev-tax-exemptions-two-wheelers-remain-unaffected"
    ],
    [
      "UP EV exemption (Made-in-UP condition disputed)",
      "https://ackodrive.com/news/uttar-pradesh-s-ev-subsidy-revamp-only-made-in-up-vehicles-eligible-from-october-14/"
    ],
    [
      "RBI repo 5.25% (Feb 2026 hold)",
      "https://www.deccanherald.com/business/rbi-keeps-repo-rate-unchanged-at-525-3961248"
    ]
  ]
};
