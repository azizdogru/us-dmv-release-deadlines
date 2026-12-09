# US DMV Notice of Transfer & Release of Liability Deadlines (50 States + D.C.)

An open-source, MIT-licensed structured dataset covering all **51 US motor vehicle jurisdictions** (50 states + Washington, D.C.) for private vehicle sale reporting deadlines, statutory citations, official state form numbers, license plate retention rules, and title notarization requirements.

Maintained as structured public reference data by [DMVReleaseForm.com](https://dmvreleaseform.com) — you can also browse the interactive state deadline matrix at [DMV Deadlines by State](https://dmvreleaseform.com/dmv-deadlines-by-state).

---

## Why This Dataset Exists

When selling a car, truck, or motorcycle privately in the United States, state filing windows vary dramatically — from **5 calendar days** in California (`Cal. Veh. Code § 5602`) and **5 business days** in Washington (`RCW 46.12.650`) to **30 days** in Texas (`Tex. Transp. Code § 501.147`) and Florida (`Fla. Stat. § 319.22`), and **45 days** in South Carolina. License plate rules also diverge between **plate-to-owner** states (most states, including KY, OK, TX seller protection) and **plate-to-vehicle** states (CA, MN, OR).

This repository provides clean JSON, CSV, and JavaScript/TypeScript bindings for legaltech builders, civic developers, and automotive marketplaces.

---

## Dataset Formats

* JSON: [`data/dmv-release-deadlines.json`](./data/dmv-release-deadlines.json)
* CSV: [`data/dmv-release-deadlines.csv`](./data/dmv-release-deadlines.csv)
* CommonJS / TypeScript definitions: [`index.js`](./index.js) & [`index.d.ts`](./index.d.ts)

### Quick Usage (Node.js)

```js
const { getStateDmvRule, listStatesByDeadline } = require("./index");

console.log(getStateDmvRule("california"));
// => { statutoryDeadlineDays: 5, officialFormDesignation: "Form REG 138 ...", ... }

console.log(listStatesByDeadline(7).map((s) => s.state));
// => States with <= 7-day statutory transfer deadlines
```

---

## 51-Jurisdiction Reference Table

| State | Deadline | Official Form | Governing Statute | License Plate Rule | Title Notarization | Primary Source |
| :--- | :---: | :--- | :--- | :--- | :--- | :---: |
| **Alabama** | 10 days | Form MVT 5-13 (Notice of Sale) | `Ala. Code § 32-8-44` | Seller removes plate | Not required for NRL | [Statutes](https://alison.legislature.state.al.us/code-of-alabama) |
| **Alaska** | 10 days | Form 824 (Notice of Transfer of Pending Lien) | `Alaska Stat. § 28.10.271` | Seller removes plate | Not required for NRL | [Statutes](https://www.akleg.gov/basis/statutes.asp) |
| **Arizona** | 10 days | Form 96-0175 (Sold Notice) | `A.R.S. § 28-2058` | Seller removes plate | Required on title | [Statutes](https://www.azleg.gov/arstitle/) |
| **Arkansas** | 10 days | Form 10-381 (Notice of Transfer of Ownership) | `Ark. Code § 27-14-913` | Seller removes plate | Not required for NRL | [Statutes](https://www.arkleg.state.ar.us/) |
| **California** | 5 days | Form REG 138 (Notice of Transfer and Release of Liability) | `Cal. Veh. Code §§ 5602, 5900` | Stays with vehicle | Not required for NRL | [Statutes](https://leginfo.legislature.ca.gov/faces/codes.xhtml) |
| **Colorado** | 5 days | Form DR 2489 (Notice of Transfer / Bill of Sale) | `C.R.S. § 42-6-109` | Seller removes plate | Not required for NRL | [Statutes](https://leg.colorado.gov/agencies/office-legislative-legal-services/colorado-revised-statutes) |
| **Connecticut** | 10 days | Form H-31 (Bill of Sale & Notice of Transfer) | `Conn. Gen. Stat. § 14-16` | Seller removes plate | Not required for NRL | [Statutes](https://www.cga.ct.gov/current/pub/titles.htm) |
| **Delaware** | 30 days | Form MV-212 (Notice of Sale & Assignment of Title) | `21 Del. C. § 2506` | Seller removes plate | Not required for NRL | [Statutes](https://delcode.delaware.gov/) |
| **Florida** | 30 days | Form HSMV 82050 (Notice of Sale and/or Bill of Sale) | `Fla. Stat. § 319.22(2)` | Seller removes plate | Not required for NRL | [Statutes](http://www.leg.state.fl.us/statutes/) |
| **Georgia** | 10 days | Form T-107 (Notice of Transfer & Affidavit) | `O.C.G.A. § 40-3-32` | Seller removes plate | Not required for NRL | [Statutes](https://www.legis.ga.gov/) |
| **Hawaii** | 10 days | Form CS-L(MVR) 53 (Notice of Transfer) | `Haw. Rev. Stat. § 286-52` | Seller removes plate | Not required for NRL | [Statutes](https://www.capitol.hawaii.gov/hrscurrent/) |
| **Idaho** | 10 days | Form ITD 3120 (Notice of Release of Liability) | `Idaho Code § 49-509` | Seller removes plate | Not required for NRL | [Statutes](https://legislature.idaho.gov/statutesrules/idstat/) |
| **Illinois** | 20 days | Form VSD-703 (Seller Report of Sale) | `625 ILCS 5/3-112` | Seller removes plate | Not required for NRL | [Statutes](https://www.ilga.gov/legislation/ilcs/ilcs.asp) |
| **Indiana** | 30 days | Form 44237 (Bill of Sale & Liability Notification) | `Ind. Code § 9-17-3-3` | Seller removes plate | Not required for NRL | [Statutes](https://iga.in.gov/laws/2025/ic/titles/1) |
| **Iowa** | 30 days | Form 411107 (Notice of Sale of Motor Vehicle) | `Iowa Code § 321.49` | Seller removes plate | Not required for NRL | [Statutes](https://www.legis.iowa.gov/law/statutory) |
| **Kansas** | 10 days | Form TR-216 (Seller’s Notification of Sale) | `Kan. Stat. Ann. § 8-135` | Seller removes plate | Not required for NRL | [Statutes](https://www.kslegislature.gov/li/statute/) |
| **Kentucky** | 15 days | Form TC 96-182 (Application for Title/Registration & Seller Statement) | `KRS 186A.215` | Seller removes plate | Required on title | [Statutes](https://apps.legislature.ky.gov/law/statutes/) |
| **Louisiana** | 15 days | Form DPSMV 1697 (Notice of Vehicle Transfer) | `La. R.S. § 32:705` | Seller removes plate | Required on title | [Statutes](https://www.legis.la.gov/) |
| **Maine** | 14 days | Form MVT-16 (Notice of Transfer of Ownership) | `29-A M.R.S. § 653` | Seller removes plate | Not required for NRL | [Statutes](https://legislature.maine.gov/statutes/) |
| **Maryland** | 30 days | Form VR-181 (Notice of Transfer & Bill of Sale) | `Md. Code, Transp. § 13-113` | Seller removes plate | Not required for NRL | [Statutes](https://mgaleg.maryland.gov/mgawebsite/Laws/Statutes) |
| **Massachusetts** | 7 days | RMV Bill of Sale & Registration Cancellation Form | `Mass. Gen. Laws ch. 90D, § 15` | Seller removes plate | Not required for NRL | [Statutes](https://malegislature.gov/Laws/GeneralLaws) |
| **Michigan** | 10 days | Form TR-208 (Notice of Abandonment & Sale Record) | `MCL 257.240` | Seller removes plate | Not required for NRL | [Statutes](https://www.legislature.mi.gov/) |
| **Minnesota** | 10 days | Form PS2000 (Report of Sale) | `Minn. Stat. § 168A.10` | Stays with vehicle | Not required for NRL | [Statutes](https://www.revisor.mn.gov/statutes/) |
| **Mississippi** | 7 days | Form 78-015 (Fast Track Assignment & Transfer) | `Miss. Code § 63-21-31` | Seller removes plate | Not required for NRL | [Statutes](https://www.legislature.ms.gov/) |
| **Missouri** | 30 days | Form 5049 (Notice of Sale) | `Mo. Rev. Stat. § 301.196` | Seller removes plate | Not required for NRL | [Statutes](https://revisor.mo.gov/main/Home.aspx) |
| **Montana** | 20 days | Form MV-24 (Notice of Security Interest / Sale) | `Mont. Code Ann. § 61-3-220` | Seller removes plate | Required on title | [Statutes](https://leg.mt.gov/bills/mca/) |
| **Nebraska** | 30 days | Form DMV-06 (Notification of Vehicle Sale) | `Neb. Rev. Stat. § 60-149` | Seller removes plate | Not required for NRL | [Statutes](https://nebraskalegislature.gov/laws/statutes.php) |
| **Nevada** | 5 days | Form VP-104 (Bill of Sale & Release of Liability) | `NRS 482.399` | Seller removes plate | Not required for NRL | [Statutes](https://www.leg.state.nv.us/NRS/) |
| **New Hampshire** | 10 days | Form TDMV 22A (Notice of Sale) | `N.H. Rev. Stat. § 261:14` | Seller removes plate | Not required for NRL | [Statutes](https://www.gencourt.state.nh.us/rsa/html/indexes/default.html) |
| **New Jersey** | 10 days | NJMVC Universal Title Transfer Notice | `N.J.S.A. 39:10-9` | Seller removes plate | Not required for NRL | [Statutes](https://www.njleg.state.nj.us/) |
| **New Mexico** | 30 days | Form MVD-10048 (Notice of Vehicle Sold) | `N.M. Stat. Ann. § 66-3-101` | Seller removes plate | Not required for NRL | [Statutes](https://www.nmlegis.gov/) |
| **New York** | 10 days | Form MV-912 (Vehicle Bill of Sale & Statement of Transaction) | `N.Y. Veh. & Traf. Law § 420` | Seller removes plate | Not required for NRL | [Statutes](https://www.nysenate.gov/legislation/laws/CONSOLIDATED) |
| **North Carolina** | 28 days | Form MVR-180 (Notice of Transfer of Vehicle) | `N.C. Gen. Stat. § 20-72` | Seller removes plate | Required on title | [Statutes](https://www.ncleg.gov/Laws/GeneralStatutes) |
| **North Dakota** | 30 days | Form SFN 2872 (Notice of Transfer of Vehicle) | `N.D. Cent. Code § 39-05-17` | Seller removes plate | Not required for NRL | [Statutes](https://ndlegis.gov/general-information/north-dakota-century-code) |
| **Ohio** | 30 days | Form BMV 3774 (Customer Request to Cancel Vehicle Registration) | `Ohio Rev. Code § 4505.03` | Seller removes plate | Required on title | [Statutes](https://codes.ohio.gov/) |
| **Oklahoma** | 30 days | Form 773 (Notice of Transfer of Ownership) | `47 Okla. Stat. § 1107` | Seller removes plate | Required on title | [Statutes](https://www.oklegislature.gov/) |
| **Oregon** | 10 days | Form 735-6890 (Notice of Sale or Transfer of a Vehicle) | `ORS 803.112` | Stays with vehicle | Not required for NRL | [Statutes](https://www.oregonlegislature.gov/bills_laws/Pages/ORS.aspx) |
| **Pennsylvania** | 10 days | Form MV-4ST (Vehicle Sales and Use Tax Return / Transfer Record) | `75 Pa.C.S. § 1111` | Seller removes plate | Required on title | [Statutes](https://www.legis.state.pa.us/) |
| **Rhode Island** | 10 days | Form T-334 (Notice of Sale) | `R.I. Gen. Laws § 31-4-1` | Seller removes plate | Not required for NRL | [Statutes](https://webserver.rilegislature.gov/Statutes/) |
| **South Carolina** | 45 days | Form 416 (Notice of Vehicle Sold) | `S.C. Code Ann. § 56-19-360` | Seller removes plate | Not required for NRL | [Statutes](https://www.scstatehouse.gov/code/statmast.php) |
| **South Dakota** | 45 days | Form MV-2200 (Seller’s Report of Sale) | `SDCL 32-3-26` | Seller removes plate | Not required for NRL | [Statutes](https://sdlegislature.gov/Statutes/Codified_Laws) |
| **Tennessee** | 30 days | Form RV-F1315801 (Notice of Sale of a Motor Vehicle) | `Tenn. Code Ann. § 55-4-101` | Seller removes plate | Not required for NRL | [Statutes](https://www.capitol.tn.gov/) |
| **Texas** | 30 days | Form VTR-346 (Texas Motor Vehicle Transfer Notification) | `Tex. Transp. Code § 501.147` | Seller removes plate | Not required for NRL | [Statutes](https://statutes.capitol.texas.gov/) |
| **Utah** | 10 days | Form TC-839 (Notice of Sale) | `Utah Code § 41-1a-701` | Seller removes plate | Not required for NRL | [Statutes](https://le.utah.gov/xcode/code.html) |
| **Vermont** | 10 days | Form VD-119 (Vehicle Transfer & Tax Form) | `23 V.S.A. § 2023` | Seller removes plate | Not required for NRL | [Statutes](https://legislature.vermont.gov/statutes/) |
| **Virginia** | 10 days | Form SUT-1 (Vehicle Transfer Notification) | `Va. Code Ann. § 46.2-618` | Seller removes plate | Not required for NRL | [Statutes](https://lis.virginia.gov/) |
| **Washington** | 5 days | Form TD-420-040 (Vehicle Report of Sale) | `RCW 46.12.650` | Seller removes plate | Not required for NRL | [Statutes](https://app.leg.wa.gov/rcw/) |
| **West Virginia** | 10 days | Form DMV-4-TR (Notice of Vehicle Transfer) | `W. Va. Code § 17A-4-1` | Seller removes plate | Not required for NRL | [Statutes](https://code.wvlegislature.gov/) |
| **Wisconsin** | 30 days | Form MV2459 (Seller’s Notification of Sale) | `Wis. Stat. § 342.15` | Seller removes plate | Not required for NRL | [Statutes](https://legis.wisconsin.gov/) |
| **Wyoming** | 30 days | Form MV-600 (Notice of Sale) | `Wyo. Stat. § 31-2-104` | Seller removes plate | Required on title | [Statutes](https://www.wyoleg.gov/StateStatutes/StatutesConstitution) |
| **District of Columbia** | 5 days | DC DMV Notice of Transfer & Tag Surrender Certificate | `D.C. Mun. Regs. tit. 18, § 411` | Seller removes plate | Not required for NRL | [Statutes](https://code.dccouncil.gov/) |

---

## Disclaimer & License

Released under the [MIT License](./LICENSE). This dataset is provided strictly for informational and software development purposes and does not constitute legal advice. Verify county-level tag office procedures with your state Department of Motor Vehicles or [DMVReleaseForm.com](https://dmvreleaseform.com/about) before filing.
