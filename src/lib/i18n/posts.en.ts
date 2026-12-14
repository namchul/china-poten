import type { PostTranslation } from "./types";

/**
 * 한국어 원문 글의 영어 번역. key는 원문 글 UUID.
 * 원문에 없는 사실·수치를 더하지 않고, 금액·날짜·비율·고유명사는 원문 그대로 옮겼다.
 * 본문 문단 구분은 \n\n (사이트가 whitespace-pre-wrap으로 렌더).
 */
export const postsEn: Record<string, PostTranslation> = {
  "045336a8-e92e-41a8-badc-47cff16d6ed9": {
    title: "Cheap Korea–China flights: December–January booking timing",
    summary:
      "Notes from six or seven Korea–China trips a year: mid-December to early January is cheaper, weekday departures cost 15–25% less, and booking three to five weeks ahead often beats booking early. Check refund rules on low-cost tickets.",
    body: `I fly Incheon–Shanghai and Incheon–Beijing six or seven times a year. Here is what I have noticed.

1) Mid-December to early January is cheaper than you would expect. Around Spring Festival in late January, fares are two to three times higher.
2) Weekday departures (Tuesday and Wednesday) are 15–25% cheaper than weekends.
3) If Korean Air or Asiana direct flights are expensive, look at China Eastern, China Southern, or Shandong Airlines. If you would rather not connect, Shandong Airlines' direct route is good value.
4) Miles: on some days you can book a one-way Incheon–Shanghai ticket for around 10,000 Korean Air miles. There are no seats in peak season, so look early.
5) Always check the refund policy. On low-cost tickets the cancellation fee is close to the full fare.

In practice I booked a round trip Incheon–Shanghai in the second week of December for 210,000 won, three weeks ahead. Booking three to five weeks before departure was often cheaper than booking much earlier.`,
  },

  "21dd56cd-81a5-44c2-9659-972842ce6712": {
    title: "Alipay & WeChat Pay: registering and avoiding the 3% fee",
    summary:
      "A practical guide to linking a Korean card in Alipay or WeChat Pay, completing passport verification, and staying under the 200 CNY line where the 3% platform fee starts. Limits and the WeChat Pay waiver through 31 December 2026 are included.",
    body: `With visa-free entry for Koreans extended, more people are preparing Alipay and WeChat Pay registrations before they fly. This is a summary of how to register an overseas card and what limits apply, based on the Shanghai municipal government's official guidance and People's Bank of China (PBOC) rules as of December 2026, along with WeChat Pay notices and Korean financial press. It also covers how to avoid the 3% fee in practice.

1. Registering an overseas card and passport verification
Both apps let you sign up with a Korean mobile number (+82) and link Visa, Mastercard, JCB, and overseas-issued UnionPay cards. American Express is narrower: Alipay accepts only cards issued directly by Amex, while WeChat Pay also takes bank co-branded Amex cards. When you add a card, the name in English must match the card and the passport letter for letter, or registration fails.

Complete passport scanning and face verification (real-name verification) inside the app before departure. If you skip passport verification, Alipay allows only a single small payment, and WeChat Pay applies its standard tier limits (6,500 CNY per transaction, 50,000 CNY per month, 65,000 CNY per year). Once passport verification is done, both apps open up to the equivalent of 5,000 USD per transaction and 50,000 USD per year under PBOC rules (Alipay still applies a daily cap of about 10,000 CNY).

2. The key number is 200 CNY: above it, 3% on the whole amount
The part most people miss is the platform fee on overseas cards.

- 200 CNY or less per transaction: no platform fee (0%)
- More than 200 CNY per transaction: 3% on the full payment amount, not only on the excess

A coffee, taxi, subway ride, or convenience store purchase under 200 CNY carries no fee. A 500 CNY meal or shopping purchase paid with an overseas card on Alipay adds 15 CNY, which is 3% of the full 500 CNY.

For reference, under a support policy announced on 27 May 2026, WeChat Pay waives the 3% fee for users who register an overseas card for the first time, for 90 days from their first payment and within a 1,000 CNY daily limit, through 31 December 2026. Check the fee shown on the payment screen just before paying, in case the schedule changes.

3. What this means for travellers and cross-border shoppers
The practical rule is to keep the 200 CNY line in mind and split the apps. Pay small amounts of 200 CNY or less (about 40,000 won) with Alipay or WeChat Pay, which are accepted almost everywhere. For restaurants, department stores, duty-free shops, and malls above 200 CNY, try Naver Pay, Kakao Pay, or Toss Pay first, which run on Alipay+ or the UnionPay QR network. Korean simple-payment apps do not add the 3% platform fee (only the exchange rate differs), so on a 1,000,000 won payment you save roughly 30,000 won. Small neighbourhood shops and personal QR codes sometimes block Korean apps, so the safest approach is to complete passport verification on both Alipay and WeChat Pay and carry both, one for small payments and one as backup.

(Basis date: 11 December 2026. Sources: Shanghai municipal government official guidance, WeChat Pay notice of 27 May 2026, Financial News report of 7 December 2026.)`,
  },

  "30e1b1cb-6420-4e69-bfc8-d9ae7f304545": {
    title: "BYD makes 'God's Eye' driver assist standard and free",
    summary:
      "BYD says its God's Eye driver-assist software is standard on every model with no subscription, charging only 12,000 CNY for lidar hardware on some trims. Tesla charges 64,000 CNY once, NIO 380 CNY a month.",
    body: `BYD, China's largest electric vehicle maker, has stated that its intelligent driving assistance software, God's Eye, comes standard on its entire model line with no subscription fee. According to Global Economic and Chinese auto outlet Gasgoo (report of 10 December) on 11 December 2026, BYD brand public relations vice president Du Guozhong confirmed the policy on Weibo on 9 December.

■ A "free software" statement that defused the backlash
The announcement came right after a hashtag claiming that some automakers would start charging for intelligent driving features spread on Chinese social media on 8 December and consumer complaints grew. Du stated clearly that the software and related functions of God's Eye versions A, B and C are all standard vehicle equipment, and that owners are not charged usage or monthly subscription fees.

■ Software is free; only the lidar hardware costs 12,000 CNY
Instead of charging for software, BYD made only the hardware side, additional sensors and chips, a paid option.
- Yangwang (premium brand): top A version standard
- Denza: B version standard
- Formula Leopard and BYD brand: B version optional (cars with the standard C version can add the B version's laser lidar for 12,000 CNY at purchase)

At the PBOC reference rate of 198.97 won per yuan on 11 December, 12,000 CNY is about 2.38 million won. The B version adds a lidar sensor and an Nvidia Orin-X chip that processes 254 trillion operations per second (254 TOPS), enabling urban navigation-assisted driving. BYD chairman Wang Chuanfu said the hardware and software specification of the B version is identical in both standard and optional configurations.

■ 4.19 million vehicles of data versus rivals' paid strategies
BYD can push the free-software strategy because of its scale. More than 4.19 million BYD vehicles with driver assistance have been sold, and the God's Eye system collects more than 260 million km of driving data a day.

Competitors, by contrast, are clearly diverging on monetisation.
- Tesla (China): 64,000 CNY (about 12.73 million won) one-time for the driver-assist kit
- NIO: NOP+ driver assistance at 380 CNY (about 75,600 won) per month by subscription
- XPeng: has said buyers of new cars will move to a paid "Turing AI" subscription from the second quarter of 2027
- Li Auto: highway and urban assisted driving and automatic parking stay free, with no plan to change pricing

■ What it means for readers
For Korean consumers and EV investors, the announcement marks a turning point where driver-assistance features move from paid options to standard equipment. While Tesla, NIO and XPeng try to defend profitability with software subscriptions, BYD, which controls costs through vertical integration, has chosen to give software away to grow both adoption speed and driving data. As China's car offensive, which opened an era of 10 million exports amid a domestic price war, extends from price to pressure for "standard" intelligent driving, Tesla and global automakers may need to rethink their option and subscription price lists.`,
  },

  "3d32647a-da81-4a5e-b4cc-b5676bab434b": {
    title: "China extends visa-free entry for Koreans to end-2028",
    summary:
      "China extended visa-free entry for Korean passport holders and 49 other countries by two years, to the end of 2028, with stays of up to 30 days. About 40 million foreigners are expected this year, four in five arriving visa-free.",
    body: `The Chinese government has extended visa-free entry for Korea and 49 other countries by two more years, to the end of 2028.

Here are the key points.

1. Conditions of visa-free stay
- Korean passport holders can stay in China for up to 30 days for tourism, business or visits without a visa.
- According to recent foreign reports including The Economist, foreign visitors to China are expected to reach about 40 million this year, and four out of five of them enter visa-free.

2. What to prepare before a China trip
- Even with visa-free entry, you must show your physical passport to board high-speed trains, check into hotels, and enter major museums and attractions. Carry your passport whenever you go out.
- Some special or sensitive regions, such as Tibet, may require prior permission or separate rules, so check your itinerary in advance.
- Unlike the polished night-view videos on social media, older districts and regional cities vary widely in toilets and facilities, so basic medicine and tissue are useful to pack.

With visa costs and paperwork out of the way for the next two years, Shanghai, Beijing, Chengdu and Qingdao are easier to reach. Keep this in mind when planning a China trip or market research for next year's holidays.`,
  },

  "4c57acf3-3c83-47bf-9611-e179a80c4fd9": {
    title: "Beijing in five days: payment, internet and transport notes",
    summary:
      "What actually mattered on a five-day Beijing trip: Alipay with a Korean card covers most payments but small vendors want cash, Google and Kakao need a VPN, and the subway takes an Alipay QR code. Pack a passport copy and cold-weather supplies.",
    body: `I spent five days in Beijing in late November. Here are the things first-time visitors ask about most.

1) Payment
- I registered a Korean card (Visa or Mastercard) in Alipay and that covered most of it. Convenience stores, the subway and restaurants all worked.
- Some small stalls and attraction ticket offices took cash only. Carry about 500 CNY in cash.

2) Internet
- Korean SIM roaming blocks Google and Kakao. Install a VPN app before you go.
- Hotel Wi-Fi has the same restrictions, so without a VPN it is frustrating.

3) Transport
- The subway accepts an Alipay QR code. I did not need to buy a transit card at the airport.
- Watch out for unlicensed taxis. DiDi shows the price up front and is easier.

4) What to pack
- A passport copy, basic medicine (cold medicine and digestive tablets), masks, and a power bank (under 20,000mAh for cabin baggage).
- December is dry and cold. Bring moisturiser.

Leave a comment if you have questions. I will answer within what I know.`,
  },

  "524ab36e-0bb0-4636-b10e-a18abe095560": {
    title: "China's car exports pass 10 million for the first time",
    summary:
      "China exported 10.92 million vehicles in January–November, up 49% from a year earlier, with new energy vehicles near half the total. Domestic retail sales fell 22.4%, pushing makers to export a third of wholesale volume.",
    body: `According to releases today (10 December) from China's General Administration of Customs and the China Passenger Car Association (CPCA), China's vehicle exports reached 10.92 million units in January–November, passing 10 million in a year for the first time.

📌 Key numbers
• January–November exports: 10.92 million units (+49% year on year)
• November alone: 1.186 million units (+46%)
• January–November export value: 190.6 billion USD (about 274 trillion won, +52%)
• About 3.9 times Korea's full-year forecast of 2.81 million units

⚡ Why the jump
1. New energy vehicles took a much larger share.
New energy vehicle exports reached 4.612 million units in January–October, 2.3 times a year earlier, and about 50% of all vehicle exports.

2. Weak domestic demand pushed makers overseas.
Domestic passenger car retail sales fell 22.4% to 16.7 million units in January–November. With fiercer competition at home, makers turned to higher-margin markets (Russia, Brazil, the UK, Belgium, Southeast Asia and Latin America) and exported 33% of wholesale volume in November, one car in three.

💬 Outlook
The CPCA expects China's vehicle export value to exceed 200 billion USD this year, with new energy vehicle exports alone above 110 billion USD. Price and electrification competition with Hyundai, Kia and other global makers is likely to intensify further.

Sources: Yonhap News, General Administration of Customs of China, CPCA (10 December 2026)`,
  },

  "56212438-e96c-4afc-b188-4dedaea5b036": {
    title: "Three months in a Hang Seng Tech ETF: what I noticed",
    summary:
      "A personal note, not a recommendation, after three months in a Hang Seng Tech ETF: daily swings of 3–4% are normal, the yuan and Hong Kong dollar shape returns, and Hong Kong trading hours make mornings hard to check. Buying in several steps helped.",
    body: `I have held a Hang Seng Tech ETF for about three months as my interest in Chinese markets grew. This is experience, not a stock recommendation. Make your own investment decisions.

[What I noticed]
- Volatility is high. Moves of 3–4% in a day are common, and managing your nerves is the hardest part.
- Currency matters too (yuan and Hong Kong dollar). There were times when the index rose but the exchange rate cut the return.
- Trading hours differ from Korea (Hong Kong market), so it is hard to check in the morning.
- There is almost no dividend. This product bets on growth expectations.

[What I think now]
Without buying in stages, I would have been shaken badly. Rather than going in at once, I recommend three or four separate purchases. Doing that gave me a reasonable average cost.

The ETF reacts sharply to Chinese policy news (stimulus and regulation), so keep following the news.`,
  },

  "69c7476c-6b45-4f49-a4c9-3d8f7d174947": {
    title: "China trip duty-free limits: $800, 2L liquor, 100ml perfume",
    summary:
      "Korea's duty-free allowance is 800 USD per person and families cannot pool it, while liquor, tobacco and perfume count separately. Liquor is capped at 2 litres and 400 USD, cigarettes at 200 sticks, perfume at 100 ml.",
    body: `A bottle of Moutai, a perfume, and a bag of tea are common souvenirs from a China trip. Yet many people stop at the customs declaration desk at the airport wondering, "Do I need to declare this?" This is a summary checked against Article 48 of the Enforcement Rules of the Customs Act and the Korea Customs Service notice on clearance of traveller and crew baggage (in force from 1 April 2026), as of 10 December 2026.

## The basic allowance is 800 USD per person; families cannot combine

Goods bought abroad, goods received as gifts, and goods bought at departure-hall, downtown or arrival-hall duty-free shops are all added together, and duty is waived up to 800 USD per person. Personal effects you took out, such as clothes and bags you were already using, are excluded from this amount.

Watch the family rule. If two people bring back one item worth 1,500 USD together, the full 700 USD above the 800 USD allowance is taxable. Article 22 of the notice provides that when two or more family members travelling together bring in one item or one set worth more than 800 USD, it is treated as brought in by one person. The allowance does not double.

## Liquor, tobacco and perfume are counted separately from the 800 USD

These three categories are calculated separately from the basic 800 USD allowance (Article 18③). The conditions are:

- Liquor: total volume of 2 litres or less and total price of 400 USD or less. The bottle-count limit (2 bottles) was abolished in February 2025, so four 500 ml bottles of Moutai (2 L) are duty-free as long as volume and price fit.
- Tobacco: up to 200 cigarettes (one carton). If you bring more than one kind, only one kind is duty-free.
- Perfume: total volume of 100 ml, regardless of the number of bottles.

Anyone under 19 gets no liquor or tobacco allowance at all. Liquor carried in a child's name is fully taxable.

## Tea and dried fruit are subject to quarantine, 40 kg and 100,000 won

Tea, dried fruit and nuts bought in China are classified as agricultural, forestry and livestock products. Article 20 of the notice sets the duty-free range at 40 kg in total and 100,000 won in total overseas acquisition price, and requires quarantine for some items. Some products, such as meat and fresh fruit, cannot be brought in at all, so check before you pack.

## Over the limit: 30% off for voluntary declaration, 40% added for no declaration

Above 800 USD, the simplified tariff rate applies to the amount remaining after subtracting 800 USD. Clothing, shoes and leather goods are 18%, and other goods 15%. If you declare voluntarily at customs, 30% of the duty (up to 200,000 won) is reduced (Customs Act Article 96②). If you do not declare and are caught in an inspection, 40% of the tax due is added, rising to 60% if caught twice within two years (Customs Act Article 241⑤).

## What this means for me

Remember one thing, that liquor, tobacco and perfume are separate from the 800 USD, and the calculation gets easy. For example, if you bring back 700 USD of goods, four 500 ml bottles of Moutai (2 L, 400 USD or less), 100 ml of perfume, and 50,000 won of tea, all four are within the allowance and the tax is zero.

If you add a 1,000 USD item on top, the full 1,000 USD above the 800 USD becomes taxable. One expensive item over the limit means tax on the whole remaining amount, not just the excess, so recalculate the total before you pay.`,
  },

  "6fdb2ef4-2f62-4c73-88d9-877cfd7f3285": {
    title: "Korea's personal customs code now expires after a year",
    summary:
      "Since 2026 the personal customs clearance code used for overseas orders is valid for one year, and codes issued earlier expire on the holder's 2027 birthday. Renewal is free and takes about 30 seconds, but reissue and cancellation are capped at five times a year.",
    body: `When year-end shopping seasons overlap, such as the AliExpress year-end sale (to 13 December) or the Merry Winter Sale (15–18 December), payments sometimes get stuck at the checkout. The cause is not the product but the personal customs clearance code issued by Korea Customs Service. Since the one-year validity system began in 2026, more people are finding that a code they obtained once and kept using has expired, or that delivery-address details no longer match and clearance is delayed. This is a summary checked against Korea Customs Service press releases and the e-commerce clearance portal as of 11 December 2026.

■ Codes issued before 2026 expire on your 2027 birthday
Korea Customs Service introduced the validity system by amending the notice on registration and management of clearance codes and overseas partner codes on 18 June 2025, and the provision took effect on 1 January 2026.
- New codes issued from 2026: one year from the issue date
- Codes issued before 2026: expiry on your birthday in 2027
- Renewal window: 30 days before and 30 days after the expiry date, 60 days in total
- If you do not renew in that window, the code is cancelled automatically
- Changing your personal details within the validity period extends it one year from the approval date; reissuing extends it one year from the reissue date
In other words, if you are in your forties now, your code may quietly stop around your 2027 birthday. The problem is that people who order less often notice the expiry only after they have already paid for something.

■ Two new checks added in 2026
First, delivery postcode matching. From 2 February 2026, Korea Customs Service also checks the postcode of the delivery address along with the code holder's details. A stolen name and phone number can be used, but the parcel has to go to the thief's own address, so matching the postcode catches the theft. The check applies first to codes newly issued or changed after 21 November 2025, and expands as renewals proceed. If you also receive parcels at an office or a family home, register those addresses in the clearance portal in advance. Up to 20 can be registered.
Second, a one-time verification number. This took effect on 28 August 2026 and applies to codes newly issued or changed or renewed after that date. When ordering, you must enter the six-digit verification number that Korea Customs Service sends to your registered email, along with the code, for clearance to be accepted. People still using an existing code enter only the code until they renew. Shopping malls designated as "cooperative partners" by Korea Customs Service handle this step themselves, so if the checkout does not ask for a verification number, that mall is likely a designated partner.

■ Renewal takes 30 seconds and is free
The Korea Customs Service e-commerce clearance portal, opened on 28 August 2026, handles code issuance, renewal, detail changes, cancellation, theft reports, clearance history, tax due and refund applications in one place. After identity verification, change the usage item in your issuance record to reissue and save; there is no fee. Reissue and new issuance after cancellation are limited to five times a year in total, and cases such as identity theft that are not your fault are not counted.

■ What it means for readers
For people ordering from China, it means the idea of "a number you get once and use for life" no longer holds. In particular, if you got a code before 2026 and saved the old code and old address on AliExpress, Temu or a 1688 forwarder, your payment may go through but clearance stops and delivery is delayed for days. Before ordering in the year-end sales, check your code's expiry date and registered delivery postcodes in the clearance portal, and turn on overseas-order clearance notifications in the government notification service so you know the moment a clearance is filed in your name.`,
  },

  "7ee831d4-986d-4880-88c5-c2354d0e82a2": {
    title: "Chongqing hotpot with a 6-year-old: recommendations?",
    summary:
      "A family with a six-year-old is looking for Chongqing hotpot places that can dial down the heat, ideally walking distance from Jiefangbei. They liked a paper-pot (纸锅) restaurant before and want to know which popular spots welcome children and whether booking is needed.",
    body: `We will stay in Chongqing for about three days at the end of December. Our child is six, so very spicy places are too much, and we are looking for somewhere that can adjust the heat.

We once went to a paper-pot (纸锅) hotpot restaurant and liked how mild it was. Are there any well-known places in Chongqing that are suitable with a child?

Our hotel is near Jiefangbei, so somewhere within walking distance would be better. It would also help to know whether a reservation is needed.`,
  },

  "959dcc90-8831-46fd-8d8a-291089b9fdff": {
    title: "Three months sourcing on 1688: four forwarders compared",
    summary:
      "Notes from three months of buying kitchen and bathroom supplies on 1688 for a small shop: four forwarders priced from 3,900 to 5,000 won per kilogram, and the trade-offs were storage days, inspection photos and minimum weight. Logistics came to about 11% of revenue.",
    body: `This is a record of sourcing consumables (kitchen items and bathroom accessories) on 1688 for three months while running a small online shop. Not an advertisement, just notes.

[Forwarder comparison]
Company A: 4,500 won per kg, 7 days free warehouse storage. Careful packing, but dispatch is a day late.
Company B: 4,200 won per kg, 3 days storage. Cheaper, but damage claims were handled slowly.
Company C: 5,000 won per kg, provides inspection photos. The easiest for small quantities of many kinds.
Company D: 3,900 won per kg, but a 20 kg minimum.

[Sourcing tips]
- Minimum order quantities often differ from what is displayed. Always confirm in chat.
- Judge from the real-use photos in the product detail images. Studio shots differ a lot from the real thing.
- Order one or two samples first, then place the main order. The sample cost is worth it.
- Customs: even for consumables, orders above 150 USD are subject to VAT. Check whether list clearance applies.

[Conclusion]
For small quantities of many kinds, Company C is better; for larger volumes, Company D. Over three months, logistics costs came to about 11% of revenue.`,
  },

  "9610d334-2ded-4a36-acf7-f2cec91dd178": {
    title: "Central Economic Work Conference: 'stability' 26 times",
    summary:
      "China's Central Economic Work Conference closed on 10 December with 'stability' appearing 26 times and 'employment' 14 times, up from 4 a year earlier. Fiscal policy is called more proactive and monetary policy moderately loose, with next year's growth target due in March.",
    body: `The Central Economic Work Conference, which sets the framework for China's economy next year, was held in Beijing from 9 to 10 December 2026 with President Xi Jinping attending, and closed today (10 December). (Checked 10 December 2026. Sources: Xinhua, CCTV, Yonhap News, JoongAng Ilbo, NewsPim)

### 1. The keywords: "stability" 26 times and "employment" 14 times
The most striking part of the communique reported by state-run Xinhua is word frequency. "Stability" (穩) appeared 26 times in total, well above last year's 18, and "employment" rose from 4 times last year to 14 this year, more than three times. The authorities placed the strategy of expanding domestic demand and prioritising employment at the front of next year's economic agenda, and stated that the impact of artificial intelligence on employment will be monitored and addressed continuously.

### 2. Macro policy: "more proactive and effective" fiscal, "moderately loose" monetary
Fiscal policy was set as "a more proactive and effective fiscal policy", and monetary policy as "a moderately loose monetary policy" using reserve requirement ratio and interest rate cuts. However, the aggressive stimulus signal ("counter-cyclical adjustment") that appeared in the past two years' communiques was removed, and the tone was adjusted toward "maintaining" an appropriate fiscal deficit and debt level and spending intensity. The specific growth target and deficit ratio for next year will be published at the National People's Congress in March, as usual.

Meanwhile, China's November consumer price index published today rose 0.6% year on year (-0.2% from the previous month), and the producer price index rose 5.3% year on year (-0.3% from the previous month), confirming that the recovery in prices is not yet solid.

### 3. Real estate, the stock market, and the mainland market on 10 December
Real estate moved up from the eighth risk-management item last year to the second transition-and-development item this year, and on the stock market, "improving the capital market stabilisation mechanism" was emphasised again. On 10 December, mainland Chinese stocks closed higher on expectations of domestic demand support combined with expectations of import substitution following US restrictions on semiconductor equipment for China (such as the MATCH Act). The Shanghai Composite closed at 3,652.71 (+0.49%), the Shenzhen Component at 10,795.10 (+1.20%), and the ChiNext at 2,339.31 (+1.52%). The PBOC reference rate was 6.7053 yuan per dollar, with the yuan 0.04% firmer than the previous day.

### 4. What this means for readers
First, if you follow Chinese stocks or related ETFs, lower expectations for a large-scale cash-splashing "bazooka" stimulus and narrow your focus to consumer goods and appliances covered by the trade-in programme, to stocks benefiting from capital market stability policy, and to semiconductor equipment import substitution amid US-China tension. Second, in cross-border shopping and trade, the authorities have pledged to clean up excessive cut-throat competition ("involutionary competition"), so the centre of gravity may shift from ultra-low prices toward quality and brand competition. Third, with the yuan holding firm around 6.70 per dollar, when paying on AliExpress or 1688 it is better to compare the dollar and yuan exchange rates and choose your payment currency accordingly.`,
  },

  "96ba0307-6665-436d-b90b-b48f9105f1c1": {
    title: "Korea F-6 marriage visa document checklist (December 2026)",
    summary:
      "The documents a Korean spouse and a Chinese spouse each need for an F-6 marriage visa, based on one applicant's own filing: marriage and family certificates, income proof, health checks, and a notarised marriage certificate for the Chinese side. Income proof is the usual sticking point.",
    body: `My wife is Chinese, and this is the list I put together while preparing an F-6 visa. Embassy and immigration requirements change little by little, so check again before you submit.

[Korean spouse]
- Marriage relationship certificate (detailed), basic certificate (detailed)
- Resident registration copy, family relationship certificate
- Employment certificate plus income amount certificate (last year)
- Health check certificate (within the last 3 months)
- Guarantee of identity, letter of invitation
- Proof of residence (lease contract or property register copy)

[Chinese spouse]
- Passport, ID photo
- Marriage notarisation (Chinese notary office → Ministry of Foreign Affairs → Korean consular authentication)
- Criminal record certificate (notarisation required)
- Health check certificate

[If self-employed]
- Business registration certificate, value-added tax taxable base certificate
- I prepared the income amount certificate on a sole-proprietor basis.

The key point was proof of income. Freelancers and business owners are sometimes asked for three years, so prepare with room to spare. The application is filed at local immigration in China; I did it myself without an agent. It took about three weeks after the documents were complete.

Leave questions in the comments. I will answer what I know.`,
  },

  "a22e5e66-d63e-48dc-a29a-6d836d050a41": {
    title: "QCY VN200 Pro gaming headset at 18,531 won until Dec 13",
    summary:
      "QCY's VN200 Pro wired gaming headset is listed at 18,531 won on AliExpress, down from 29,360 won, with free delivery expected 16–21 December and a limit of one per person until 23:59 on 13 December. Coupon codes need a 50,000 won cart.",
    body: `The AliExpress year-end sale is in its final stretch. These are the prices I checked directly on the QCY official store product page on the afternoon of 11 December 2026. The QCY VN200 Pro wired gaming headset is listed at 18,531 won, with a list price of 29,360 won, a discount of 10,829 won (36.9%). The promotion ends at 23:59 on 13 December, as shown on the page.

■ What I checked (afternoon of 11 December 2026)
- Product: QCY VN200 Pro wired gaming headset (40 mm driver, virtual 7.1 surround)
- Price: 18,531 won / list price 29,360 won / discount 10,829 won
- Delivery: free, expected 16–21 December
- Seller: QCY Official Store (97.5% positive feedback)
- Rating: 4.8, 32 reviews, 284 sold in total
- Conditions: up to one per person at this price, ends 23:59 on 13 December
- Returns: free returns noted on the product page

■ Specs and limits
It is USB-A wired only. No charging, no pairing, no latency. The microphone is built in and not detachable, and the cable is 2.2 m. It has RGB lighting and a microphone mute button, and connects to PC, PS4 and PS5. In a Korean review outlet's gaming headset comparison in August 2026, the VN200 Pro was summarised as "the cheapest wired-only model, a calmer balance rather than boosted bass, satisfying microphone, though the cable can get messy". If you want wireless or noise cancelling, this is not the model.

■ Compared with prices at home and abroad
The lowest European price for the same model was about 22.20 euros on 11 December (Poland, HotEUDeals), which is in the 30,000 won range. There is almost no official domestic distribution in Korea, so a one-to-one comparison with a Korean lowest price is hard, but the 18,000 won range paid with a Korean card is lower than that. If you are looking for a wired gaming headset under 20,000 won, there are not many candidates, and that is the value here.

■ How to pay less
Year-end sale coupon codes go in a single coupon field on the order form, and the threshold starts at 50,000 won (6,000 won off above 50,000 won with HGKI04, for example). With only this product in the cart you are under the threshold and the code will not apply. Add a cable or household items to pass 50,000 won and 6,000 won comes off; above 60,000 won, Kakao Pay takes another 3,000 won off. Do not force the cart over the threshold with things you do not need, since that costs more than it saves; this only works when you have something else to buy.

■ Before you pay
- Prices are shown in won. Set the currency to won to avoid card double-conversion (DCC) fees.
- It is under 150 USD, so no customs duty or VAT applies.
- The one-per-person limit and the price can change at any time, so check the final amount on the payment screen.
- Delivery is expected 16–21 December, which leaves little room for a Christmas gift. Allow for delays.
- Overseas returns are more trouble than domestic ones. Filming the product on the day it arrives helps if there is a defect.

■ One line
If you need a wired gaming headset under 20,000 won, order before 23:59 on 13 December. If you need wireless, look at another model. If the link opens a different product, search "QCY VN200 Pro" on AliExpress.

Price, stock and delivery dates are set by the payment screen. This post is not affiliated with the seller and summarises only information published on the product page.`,
  },

  "b934240a-535a-403f-a3f8-85079063f44c": {
    title: "Signing up for Alipay and WeChat Pay from Korea",
    summary:
      "How one user set up Alipay and WeChat Pay before a China trip: sign up with a Korean number, verify the passport, add a Visa or Mastercard, then pay by QR. Payments under 200 CNY carry no platform fee, and card payment is the practical route.",
    body: `Setting these up before you go to China makes things easier on the ground. This is the method I used, as of December 2026.

[Alipay]
1. Install the app and sign up with a Korean mobile number
2. Complete passport verification (identity check) — optional, but it raises your limit
3. Add a Visa or Mastercard under "Add international card"
4. Pay by showing a QR code or scanning the shop's code

[WeChat Pay]
- Sign up for WeChat, then Wallet > Add international card. Fewer merchants accept it than Alipay, but it is enough at tourist sites.
- Topping up from Korea is practically impossible. Paying directly by card is the standard way.

[Fees]
- Payments of 200 CNY or less have no platform fee; above that, about 3%. Card issuer overseas fees are separate.
- The exchange rate follows the card issuer and can be slightly worse than a money changer.

[Notes]
- If you only register without identity verification, the daily limit is low (around 1,000 CNY).
- Accounts are sometimes suspended, so keeping a passport copy in the app is useful.

Exact limits and fees change often, so check the app notice once more before departure.`,
  },

  "cc2be1a3-8377-4914-9663-69270f94848a": {
    title: "Bebesup Origin baby wipes: a repeat buy with next-day delivery",
    summary:
      "After trying several wipes brands with a second child, this one came back for being thick enough to use one sheet per change and nearly fragrance-free. The same pack is used for the table, toys and shoe cabinet, and next-day delivery means no stockpile.",
    body: `After our second child was born, our wipe use went up sharply, and we tried several products before coming back to Bebesup Origin. Two reasons: thickness and no fragrance.

1) One sheet is thick and does not tear
Thin wipes tear on your hand during a nappy change, so you end up using two at a time. Origin does not give way with one sheet, so there is less waste. One sheet for a nappy change and one to wipe around the mouth after a meal is enough.

2) No fragrance, so less worry on the face
Fragranced products make you think twice when they touch a baby's mouth. Origin has almost no scent, so we use it as is for hands and around the mouth.

3) We use it for the house too
Wiping the table, toys, and dust in the shoe cabinet, one open pack gets used everywhere. So instead of buying baby wipes and household wipes separately, we settled on the same product.

4) Next-day delivery means we can restock when it runs out
Running out of wipes is always urgent, but with next-day delivery you can order after you finish the last pack. The heavy box arriving at the door is a big plus.

Purchase link: https://link.coupang.com/a/jKiWqM2DW8

Please note that prices and delivery conditions can change at the seller, so check the final amount before paying.

This post is part of the Coupang Partners programme, and we receive a small commission from it.`,
  },

  "d1e34606-6823-47f2-a97c-411fe858d92d": {
    title: "AliExpress year-end sale: codes GONG04–41 before Dec 13",
    summary:
      "AliExpress's year-end sale runs to 23:59 on 13 December with codes from 4 USD off at 34 USD up to 41 USD off at 374 USD, and Kakao Pay adds 3,000 or 13,000 won off above 60,000 or 160,000 won. One code per order; orders above 150 USD face duty.",
    body: `The AliExpress year-end sale ends at 23:59 on 13 December. If you missed Singles' Day in November and Black Friday, this is the last big discount window of the year, so here is how to stack coupon codes and payment discounts.

■ Sale period
- Selling period: 00:00 on 7 December to 23:59 on 13 December 2026 (Korea time)
- Up to 60% off. Codes can close early before the period ends once the allocated quantity runs out.

■ Four coupon codes (based on the cart total)
- Spend 34 USD or more → 4 USD off instantly: KLPB04 / GONG04
- Spend 84 USD or more → 10 USD off instantly: KLPB10 / GONG10
- Spend 149 USD or more → 16 USD off instantly: KLPB16 / GONG16
- Spend 374 USD or more → 41 USD off instantly: KLPB41 / GONG41

The codes differ only in name by channel (community boards, app downloads) and share the same amount tiers. Usually only one code applies per order, so pick the single tier that fits your total. Special-price items, Big Save items and some digital products may be excluded, so check the deducted amount on the payment screen.

■ Kakao Pay instant discount (stackable with a code)
- Payments of 60,000 won or more → 3,000 won off instantly
- Payments of 160,000 won or more → 13,000 won off instantly

For example, with 149 USD or more in the cart, take 16 USD off with GONG16 first; if the final amount after the code is above 160,000 won, you also get 13,000 won off with Kakao Pay. But if the code brings the amount below 160,000 won, it drops to the 3,000 won tier, so check whether the discount shown on the payment screen is 13,000 won or 3,000 won before approving.

■ Getting a little more out of the codes
- Codes are based on the combined amount. When you are 1–2 USD short, such as 33 USD, add one small item like a cable or household goods to pass 34 USD; you get the 4 USD off and the total actually goes down.
- Kakao Pay discounts require the app's currency setting to be won (KRW) for the won tiers (60,000 and 160,000 won) to apply correctly.
- If you pay with an overseas-use credit card instead, paying in won can add the card issuer's double-conversion (DCC) fee, so switching the currency to USD is better.

■ Duty and delivery checks
- If a single payment totals more than 150 USD, it exceeds the list-clearance limit and customs duty and VAT apply. If you are aiming for the high-value codes (149 and 374 USD tiers), calculate the tax too.
- First check whether the item ships from a Korean warehouse (K-Venue) or from China. K-Venue is faster, but some of its products do not accept codes.
- For winter goods, check the power method (USB 5V or 220V) and power consumption. Plugging several electric blankets or heaters into one power strip risks overheating.
- Heated vests and hand warmers with lithium batteries can take a few extra days because of air transport rules.
- Clothing and shoes use Asian sizes, so going one size up from your Korean size is safer.

■ What is worth buying now
To be ready for the coldest period, order within the second week of December. Prefer K-Venue or Korean-warehouse items over long-haul overseas orders, and use the codes before 23:59 on 13 December.

Opening the sale page in the app shows codes and coupons together. I will leave the link in the comments.

Prices, stock and remaining code quantities change often, so check the final payment screen. This post is not affiliated with any seller and summarises only publicly announced sale information.`,
  },
  "433345b9-d471-4c7f-aadd-eab3577d6967": {
    title: "China's $1.16T Trade Surplus Driven by Chip Prices",
    summary: "China's cumulative trade surplus reached $1.15951 trillion in Jan-Nov 2026 as November exports rose 30.2% and imports surged 41.8%. Higher integrated-circuit unit prices, not volume, drove the gain while domestic retail sales grew just 0.4%.",
    body: `November trade figures released by China's General Administration of Customs on December 8, 2026, have become the most cited Chinese economic numbers at year-end. This summary is cross-checked against Reuters, Yonhap News, Money Today, and Caixin reports as of December 11, 2026. In short, China is approaching a record annual trade surplus, driven not by consumer demand but by AI semiconductor prices.

■ November Exports Up 30.2%, Imports Up 41.8%, Surplus $117.5B
In dollar terms, November exports totaled $429.73 billion, up 30.2% year-on-year. Growth slowed from October's 35.2% and slightly missed the Reuters consensus forecast of 30.5%. Imports jumped 41.8% to $312.19 billion, beating both October (41.6%) and the 40.0% forecast, marking the steepest rise in over five years since May 2021.
- November single-month trade surplus: $117.54 billion (October: $105.3 billion)
- Jan-Nov cumulative surplus: $1.15951 trillion, up 7.8% year-on-year
- About $30 billion shy of last year's full-year record ($1.18898 trillion)
- Jan-Nov exports $4.21 trillion (+23.4%), imports $3.05 trillion (+30.2%)

■ Unit Prices, Not Volume, Created the Surplus
The standout figure is integrated circuits (semiconductors). Jan-Nov IC export value surged 112.1% year-on-year to $381.78 billion, while export volume rose only 3.1% over the same period. In November alone, export value climbed 122.1% while volume grew 2.4%. In other words, China did not ship twice as many chips—unit prices nearly doubled as AI data-center investment tightened memory supply.

Rare earths moved in the same direction. Export volume fell 6.6%, yet export value jumped 55.9% as China's export controls restricted supply and pushed up prices. Meanwhile, November auto exports rose 46.7% while domestic auto sales fell 23.1%, showing weak home demand pushing supply abroad.

■ Surging Imports Do Not Mean Domestic Recovery
The 41.8% jump in imports should not be read as a revival in Chinese consumer spending. Bloomberg noted the surge stemmed from higher oil and metal prices, rising semiconductor costs, and gold demand. Crude oil import volume slipped 1.2%, while import value rose 74.7%—meaning China paid far more per barrel.

Domestic indicators point the other way. China's October 2026 retail sales grew only 0.4%, and October youth unemployment stood at 17.2%. For a full year now, exports have carried growth while domestic demand stayed flat.

■ Numbers for Korea: Exports to Korea +68.2%, Imports +105.2%
In Reuters' November country breakdown, China posted a $14.1 billion trade deficit with South Korea. China's exports to South Korea grew 68.2%, while imports from South Korea surged 105.2% as higher chip prices doubled what China pays for Korean parts and equipment.
- Exports to the US: +40.2%, surplus $33.0 billion
- Exports to the EU: +24.6%, surplus $34.8 billion (monthly record high)
- Exports to ASEAN: +44.6%

For South Korea, higher semiconductor prices boost export figures, but those higher costs can pass through into Chinese manufacturing costs and consumer goods prices.

■ Next Key Date: January 10, 2027
The US-China trade truce expires on January 10, 2027. President Xi Jinping and US President Donald Trump are scheduled to meet in Miami on the sidelines of this month's G20—their fourth face-to-face meeting this year. The US has signaled tighter limits on semiconductor equipment sales and maintenance to China, while China holds rare earths as leverage. Since December 1, the EU has applied annual country quotas of 350,000 units on certain hybrid vehicles alongside existing countervailing duties on Chinese EVs.

Goldman Sachs expects foreign pushback to slow rather than reverse China's export growth, while BNP Paribas forecasts exports will remain China's strongest growth engine in 2027. Barclays estimates China's 2026 full-year surplus could reach about $1.25 trillion.

■ What These Numbers Mean for Readers
First, overseas shoppers buying from China should watch exchange rates. Dollar-denominated export growth (23.4%) outpaced yuan-denominated growth (18.1%), showing the yuan strengthened against the dollar over the past year. Final KRW checkout totals on AliExpress, Temu, and 1688 can swing more on exchange rates than sticker prices, so check the won amount right before paying during year-end sales.

Second, for Korean investors, these figures show chip prices are propping up China's exports. Today's 5.36% drop in the KOSPI also came from doubts over AI investment funding. If semiconductor unit prices turn down, both China's surplus and Korea's exports will feel the impact together.

Third, China has made "expanding imports" and "trade balance" official policy goals for next year. With domestic demand weak, Beijing is not abandoning its manufacturing-led model, and concrete import measures will take shape at the Two Sessions in March 2027. Korean consumer and intermediate-goods exporters have until then to prepare.`,
  },


  "41072455-c876-4b8f-8767-0d9c6926009a": {
    title: "China Reopens Property Bonds: 76.6B Yuan for Housing",
    summary:
      "On 11 December 2026, China's three exchanges allowed property developers to use corporate bond proceeds for housing construction and acquisitions, ending an eight-year restriction. Four major state-backed developers have already lined up 76.6 billion yuan.",
    body: `A funding channel in China's property market that had been largely closed for nearly eight years has reopened. On the evening of 11 December 2026, the Shanghai, Shenzhen, and Beijing stock exchanges simultaneously issued a notice on corporate bond issuance by real estate enterprises, and Hong Kong-listed Chinese property stocks rallied on 14 December as domestic financial media reported the move.

## 11 December Night: The Door Reopens

The Shanghai Stock Exchange document (Shangzhengfa [2026] No. 114) took effect immediately upon release. The core change is straightforward: housing developers may now use proceeds from corporate bonds not only to refinance existing debt, but also to build and acquire residential housing projects. Since 2018, public corporate bonds issued by Chinese developers had effectively been limited to debt rollovers, and funds raised by large state-owned enterprises over the past two years mostly went toward replacing high-cost debt with cheaper debt. The new notice widens eligible uses to active project sites (based on the 2026-12-11 joint exchange notice and 2026-12-14 Newsis and Financial News reports citing HKET, Wen Wei Po, and Hong Kong Economic Journal).

However, strict conditions apply to new issuance:

- Issuers must disclose six metrics as of the latest year-end: net assets, share of projects in Tier-1 and Tier-2 cities, asset-liability ratio excluding contract liabilities, share of non-standard debt in interest-bearing debt, net profit attributable to parent shareholders, and cash-to-short-term-debt ratio.
- Proceeds may be used only for: (1) construction and acquisition of residential projects, (2) repayment of interest-bearing debt tied to residential projects, (3) working capital replenishment (capped at 20% of total proceeds), and (4) other uses recognized by the CSRC and exchanges.
- Bonds with maturities over 3 years must include installment repayment terms, leaving no more than 50% unpaid at maturity.
- Projects must hold all four required permits (State-owned Land Use Certificate, Construction Land Planning Permit, Construction Project Planning Permit, and Construction Commencement Permit), and the city's housing inventory absorption period must be within a reasonable range. Proceeds cannot exceed the project's funding gap and cannot be used to pay land transfer fees.

Approval criteria have shifted from corporate creditworthiness to whether individual projects are viable, putting large state-owned developers with clean balance sheets and core-city projects first in line ahead of cash-strapped private builders.

## 76.6 Billion Yuan Already Lined Up Across Four Firms

Capital had already begun moving before the rules were published:

- China Merchants Shekou (招商蛇口): 16.6 billion yuan approved, with 12.01 billion yuan (120.1 hundred million yuan, 72.3% of the quota) already issued across three tranches.
- China Resources Land (華潤置地): 20 billion yuan CSRC registration completed, with 11.5 billion yuan for maturing debt repayment and 8.5 billion yuan for housing projects in Beijing, Shanghai, Hangzhou, and other core cities.
- Poly Developments (保利發展): 20 billion yuan bond plan approved by its board on 25 November, with maturities within 10 years.
- China Overseas Land & Investment (中海): applied to register 20 billion yuan in public corporate bonds.

Together, the four firms total 76.6 billion yuan (766 hundred million yuan). Of the 56.6 billion yuan filed by CR Land, China Merchants, and COLI, 23.35 billion yuan (41.3%) is allocated directly to 21 projects across 8 cities including Beijing, Shanghai, and Hangzhou: 8.5 billion yuan at CR Land (9 projects in 7 cities), 5.55 billion yuan at China Merchants (7 projects in 4 cities), and 9.3 billion yuan at COLI (5 projects in 3 cities) (Securities Times 2026-12-11, CRIC Research, and CR Group announcements).

## 14 December Market Reaction

On the morning of 14 December, mainland property stocks in Hong Kong rose across the board: Ronshine China +13.64%, Sunac China +6.06%, Country Garden +3.70%, Longfor +3% to 5%, Vanke +2.90%, and Shenzhen Investment surged over 29% intraday. The Shanghai Composite closed up 0.10% at 3,632.59, while the PBOC set the yuan midpoint at 6.7057 per US dollar (+0.046%, or 1 yuan = 197.92 won).

Morgan Stanley noted that reopening funding channels will ease liquidity pressure but will not offset slower asset turnover or declining development investment, adding that large state-owned firms will benefit most as industry consolidation accelerates. Stocks rallied on renewed financing access rather than stronger home sales.

## What This Means for Readers

Restarting construction in China implies potential demand for steel, copper, aluminum, and cement, which matters for Korean steel, chemical, and machinery exports. Still, opening the lending window does not guarantee home sales. Actual starts and sales should be checked on 15 December at 10:30 KST when the National Bureau of Statistics releases November industrial output, retail sales, fixed-asset investment, and 70-city home prices (in October, new home prices rose in 14 cities, fell in 49, and were flat in 7; existing home prices rose in 7 and fell in 58). Chasing Hong Kong property stocks after a policy-driven spike carries risk, while 197.92 won per yuan serves as a reference rate for direct China purchases and travel budgets.`,
  },

  "b645e0a8-bead-4427-bec4-5dac31f17245": {
    title: "4 Shower Filters for 9,900 Won on Coupang vs 14,900 on Kurly",
    summary:
      "A 4-pack of Daelim Bath D-Clean replacement shower filters costs 9,900 won (2,475 won each) with free shipping on Coupang, saving 8,000 won including shipping compared to Market Kurly. Compatibility is strictly limited to D-Clean showerheads.",
    body: `Shower filters are consumables that need replacing roughly every two months, yet the exact same 4-pack of Daelim Bath D-Clean refill filters varies by over 5,000 won across stores. These terms were checked directly on the Coupang product page on 14 December 2026.

## 1. Coupang 9,900 Won vs Market Kurly 14,900 Won

As of 19:55 KST on 14 December 2026, the Coupang listing for Daelim Bath D-Clean water-pressure boosting refill filters (4-pack) is **9,900 won**, or **2,475 won** per filter. Shipping is free, with Wow delivery arriving before 7:00 AM on Tuesday, 15 December. The listing shows 1,846 cumulative reviews and "700+ bought in the past month."

By comparison, the same 4-pack checked on Market Kurly on 13 December 2026 was 14,900 won (list price 17,900 won). Adding Kurly's 3,000 won shipping fee (free over 40,000 won) brings a 4-pack-only order to 17,900 won, making Coupang **8,000 won** cheaper delivered.

Bundle pricing on Coupang: 4-pack 9,900 won, 8-pack 19,800 won, 12-pack 29,700 won, and 16-pack 36,300 won (saving 3,300 won more, dropping unit cost from 2,475 won to 2,269 won).

## 2. Size and Compatibility — Check This First

Listed specs are 110mm length, 19mm diameter, ABS body, with sediment and water-softening filtration. Crucially, this filter fits **only D-Clean showerheads**. It does not fit other brands, and "D-Clean Multi-Filter Antibacterial Plus" is a separate product. This deal only makes sense if you already use a D-Clean showerhead.

At a roughly 2-month replacement cycle, one 4-pack covers about 8 months—around 1,200 won per month at 2,475 won per filter.

## 3. Signs It Is Time to Replace

Noticeably weaker water pressure usually means a clogged filter. Removing it often reveals brown or yellow discoloration from rust and dissolved iron in the pipes. Leaving a clogged filter in place reduces flow and affects water quality on the skin.

Compared with buying a whole new showerhead kit (30,000 to 50,000 won range), replacing just the filter at 9,900 won is far cheaper as long as your showerhead itself is intact.

## What This Means for You

If you already own a D-Clean showerhead, stocking an 8-month supply for 9,900 won cuts both cost and repeat shipping hassle. If you use another brand, verify your showerhead model first. Links in this post are Coupang Partners affiliate links, meaning a small commission supports this site at no extra cost to you.

A quick spec comparison is also posted on YouTube Shorts: https://youtube.com/shorts/029k4YQEQ8Y.

This post is part of Coupang Partners activities and receives a commission accordingly.

[Verification Date & Sources]
- Checked: 14 December 2026, 19:55 KST
- Source: Coupang product page (https://link.coupang.com/a/jtrnvVn6Rg, item 6653422880 - 15253434811) — 4-pack 9,900 won (2,475 won each), 1,846 reviews, 15 Dec early-morning delivery, 110mm x 19mm ABS, 8-pack 19,800 / 12-pack 29,700 / 16-pack 36,300 won
- Comparison: Market Kurly same 4-pack 14,900 won (list 17,900 won, 3,000 won shipping / free over 40,000 won), checked 13 December 2026`,
  },

  "5641c83f-d5df-43db-9c42-42cbb03992b4": {
    title: "Philips GC026 Lint Remover 9,810 Won: Coupang Coupon",
    summary:
      "Checked on 14 December 2026, the Philips GC-026 fabric shaver drops from 11,900 won to 9,810 won on Coupang when applying the 2,090 won coupon. Avoid using it on loose knits, linen, or embroidery.",
    body: `Pulling winter knits and coats out of storage often reveals heavy pilling around the elbows and underarms. Rather than buying new clothes, a budget fabric shaver under 10,000 won can clean them up. Here are the verified Coupang pricing terms.

## 1. Verified Coupang Checkout Terms (14 December 2026)

Checked directly at 19:50 KST on 14 December 2026, the Philips Fabric Shaver (model GC-026, blue) is priced as follows:

- Listed original price 25,000 won → sale price **11,900 won** (60% off shown on page).
- Clicking "Claim Coupon" at the top applies a **2,090 won coupon**, bringing checkout to **9,810 won**.
- Wow members get free delivery before 7:00 AM on Tuesday, 15 December 2026, plus free returns.
- Cumulative reviews stand at **43,181**, with "20,000+ bought in the past month" displayed.

Compared with generic models under 10,000 won, the main difference is the blade and upkeep: it uses triple cutting blades spinning at 8,800 RPM, has a detachable lint container, and runs on 2 AA batteries with no charging cable needed.

## 2. Two Things to Know Before Buying

First, **this is a reliable entry-level option, not magic.** Heavy pilling on old sweaters requires multiple light passes; pressing hard can stretch the fabric.

Second, **do not use it on loose weaves or embroidery.** Linen, lace, thin summer knits, and embroidered sweatshirts can snag on the blades and tear. Lay garments flat on a desk and glide gently without pressing down.

## 3. Check the Coupon Step Before Paying

Discount rates on this item change frequently. Before paying, check (1) the listed price, (2) whether the coupon is active, and (3) Wow delivery status. Without the coupon, checkout is 11,900 won; with it, 9,810 won—a 2,090 won difference on the same item.

## What This Means for You

If cleaning five or six winter sweaters lets you wear them another season instead of buying a new 30,000 to 60,000 won knit, under 10,000 won pays for itself quickly. If your wardrobe rarely pills, you can skip it. Purchases via this link earn this site a small Coupang Partners commission at no extra cost to you.

This post is part of Coupang Partners activities and receives a commission accordingly.

[Verification Date & Sources]
- Checked: 14 December 2026, 19:50 KST
- Source: Coupang product page (https://link.coupang.com/a/jtrflVG94S, item 4947594003 - 6529631478) — list 25,000 won, sale 11,900 won, 9,810 won with 2,090 won coupon, 43,181 reviews, 15 Dec early-morning delivery, triple blade / AA battery / 8,800 RPM, listed release March 2014`,
  },

  "fa178945-c2da-4a6a-a6e0-0f7c8de686ef": {
    title: "China Warns of AI Data Center Bubble: Xi's Remarks",
    summary:
      "Chinese leaders have warned against disorderly AI data center overinvestment and potential US AI investment pullbacks, citing idle local facilities. Tech indexes lost $1.7 trillion from June to November 2026 ahead of 15 December data.",
    body: `Chinese leaders are simultaneously warning of a potential drop in US AI investment and overbuilding in domestic data centers, according to Yonhap News on 14 December 2026 citing a 13 December Bloomberg report. Coming from one side of the global AI boom, the shift in official tone itself is a market signal.

## 1. A Shift in Tone Over Ten Months

The turning point was President Xi Jinping's October 2026 inspection of Inner Mongolia, where national computing infrastructure projects are underway. Xi warned against "disorderly development," pointing to situations where "everyone rushes in at once and eventually rushes out together."
In the same month, PBOC Governor Pan Gongsheng noted that AI firms in "some countries" rely on high-risk borrowing and shadow banking, while Premier Li Qiang warned that excessive capital concentration could create systemic global economic risk. People's Daily urged curbing bubbles and overinvestment, and Study Times wrote that building data centers is easy, while the real challenge is putting them to practical use.

## 2. China's AI Infrastructure in Numbers

- About one-third of China's data center investment is funded by government money (Rhodium Group), with idle capacity concentrated in facilities built by local government financing vehicles using lower-end chips.
- Fitch Ratings warned of rising vacancy risks as local government-backed entities build data centers before securing tenant demand.
- From June to November 2026, firms in three major Chinese tech-heavy stock indexes lost $1.7 trillion in market value.
- Amid weak consumption and AI spending exceeding revenue growth, Tencent posted two consecutive quarters of negative free cash flow (FCF) for the first time in years.
- Still, China's total AI infrastructure buildout is roughly 15–20% the size of the US, and relies more on internal cash, equity issuance, and bank loans, making its financing structure simpler.

## 3. Where It Touches South Korea

China's AI capex trajectory directly affects Korean earnings. Slower server orders from Chinese cloud firms can cool demand for HBM, server DRAM, optical modules, and power equipment. Conversely, weeding out low-grade facilities in favor of advanced hardware concentrates orders among larger players.
Markets were mixed on 14 December: the Shanghai Composite rose 0.10% to 3,632.59 and the Shenzhen Component added 0.60% to 10,748.88, while the STAR 50 fell 1.10% as autos and power equipment gained and chips and software slid. The PBOC yuan midpoint firmed by 0.0031 yuan to 6.7057 per dollar (+0.05%).

## 4. What to Watch Next

On 15 December, China's National Bureau of Statistics releases November industrial production, retail sales, and fixed-asset investment. After October retail sales grew just 0.4%, the focus is on domestic demand recovery and AI/data center investment figures.

## What This Means for Readers

Reading China's AI warnings as either "China is flush with cash" or "China is about to collapse" misses the point. Beijing is trying to filter out speculative capacity without verified demand and steer capital toward high-utilization infrastructure. For investors watching AI chip and equipment names, tracking Chinese cloud capex guidance and utilization rates matters; for workers, competition among generative AI tools on price and performance looks set to stay intense.

[Verification Date & Sources]
- Checked: 14 December 2026
- Sources: Yonhap News (2026-12-14, citing Bloomberg 2026-12-13), NewsPim & Aju Business Daily (2026-12-14 China market close: Shanghai 3,632.59 +0.10%, Shenzhen 10,748.88 +0.60%, ChiNext 2,322.64 +0.25%, STAR 50 1,333.12 -1.10%, PBOC midpoint 6.7057), Hong Kong Han Times (2026-12-14: October retail sales 0.4%, 15 December November data release)`,
  },

  "c440c3e3-029b-4cb9-8ae0-63131666e90d": {
    title: "UGREEN 160W GaN Charger: AliExpress vs 78,900 Won in Korea",
    summary:
      "UGREEN's 160W 4-port GaN charger (X763, KR plug) lists at 62,461 won on AliExpress and drops to around 33.33 USD (44,000 won range) with stacked codes, versus 78,900 won locally. Check final cart pricing and KC certification details.",
    body: `The UGREEN 160W 4-port GaN charger (model X763, Korean KR plug), popular with MacBook Pro and multi-device users, is discounted on UGREEN's official AliExpress store. Here is how it compares with the lowest Korean domestic prices.

## 1. AliExpress vs Korean Price (Checked 14 December 2026)

Checked at 12:35 KST on 14 December 2026 on AliExpress Ugreen Official Store (98.6% positive feedback, 3,000+ sold, 4.9 rating across 360 reviews):
The KR GaN 160W option lists an original price of 75,994 won and a current page price of 62,461 won for new users (with a 4,076 won off over 4,090 won banner). Stacking an AliExpress promo code (HGKI04, $4 off), seller auto-discount ($4), store coupon (BKNHAN, $3), and coin discounts reported by Ppomppu users on 13 December brings effective checkout down to roughly $33.33 (mid-44,000 won range). Standard free shipping estimates delivery between 19 and 28 December.

On the same day, Enuri (updated 14 December 2026), Danawa, and Pricestory showed the lowest Korean retail price at **78,900 won** (free shipping) via Ugreen Shop, Gmarket, and Auction—a level unchanged for three months. When codes apply cleanly, AliExpress saves roughly 34,000 won (about 43%).

## 2. Specs, KC Certification, and Plug Notes

It features 3 USB-C ports and 1 USB-A port for up to 160W total output (single-port max PD 3.1 140W), supporting PPS, QC 4.0, AFC, and SCP. Using GaN tech, it measures 107×70×33mm with a grounded plug.
Selecting the KR GaN 160W option provides a Korean 220V plug, and the spec page lists Korea KC conformity number R-R-ugL-X763. Note that no cable is included by default (select KR 2M 240W Cable separately if needed for 100W+ charging), purchase is limited to 1 per person, and Korean official local warranty does not cover direct imports.

## What This Means for You

If you need fast delivery tomorrow and local warranty, paying 78,900 won domestically is simpler. If you can wait 7–10 days for a grounded 160W multi-charger in the 40,000–50,000 won range, AliExpress offers clear savings. Since promo codes can run out and AliExpress's Merry Winter Sale begins on 15 December, verify that the final checkout total drops below 50,000 won before paying.

[Verification Date & Sources]
- Checked: 14 December 2026
- Sources: AliExpress Ugreen Official Store page (2026-12-14), Enuri (updated 2026-12-14), Danawa & Pricestory (2026-12-13), Ppomppu AliPpomppu (2026-12-13)`,
  },

  "e7cf7857-af35-43b1-bd91-4f652d3441b6": {
    title: "China Travel eSIM vs Roaming: KakaoTalk & Google (2026)",
    summary:
      "With Korea–China air passengers hitting a record 19.03 million in Jan–Nov 2026, choosing a Hong Kong or Singapore-routed eSIM (17,000 won for 4 days unlimited) beats carrier roaming (25,000–39,000 won) while keeping KakaoTalk and Google working.",
    body: `According to Korea's Ministry of Land, Infrastructure and Transport on 14 December 2026, passengers on Korea–China routes reached a record 19.03 million from January to November—up 23.3% year-on-year and on track to pass 20 million for the year. Yet many travelers still find KakaoTalk and Google Maps blocked right after landing.

## 1. The Rule for Using KakaoTalk and Google: Offshore Routing

Because of mainland China's firewall, hotel/airport Wi-Fi and local mainland SIM cards (+86 numbers) block KakaoTalk, Naver, Google Maps, YouTube, and Instagram. To use your usual apps without a separate VPN app, data must route outside mainland China.
Korean carrier roaming (SKT, KT, LG U+) routes through Korea, so apps work immediately. Travel eSIMs and SIMs must explicitly say "Hong Kong routed," "Singapore routed," "roaming network," or "No VPN Necessary." Note that Hong Kong-routed lines may restrict TikTok and AI apps like ChatGPT or Claude—pick Singapore or Japan routing if you need those. Also turn off Wi-Fi in hotels and cafes, as connecting puts you back behind the local firewall.

## 2. 4-Day and 6-Day Price Comparison: eSIM vs Carrier Roaming

Comparing major eSIM sellers and Korean carriers as of November 2026:
For eSIMs (USIMSA pricing), 4 days (3 nights) unlimited is 17,000 won, or 1GB/day is 6,200 won; 6 days (5 nights) unlimited is 24,700 won, or 1GB/day is 9,000 won (throttled to 384kbps after daily cap).
Carrier roaming runs 20,000–39,000 won: KT China/Japan budget roaming is 25,000 won for 5 days (3GB + 30 min voice); SKT baro is 29,000 won (3GB) or 39,000 won (8GB) for 30 days (14,500 won for 3GB on Youth 0 plans aged 34 or under); LG U+ Asia Roaming Pass is 39,000 won for 7GB up to 30 days. On a standard 4-day trip, an unlimited eSIM (17,000 won) saves 8,000 won over KT (25,000 won) and 12,000 won over SKT (29,000 won), though SKT youth discounts or short business trips needing Korean voice calls can favor roaming.

## 3. Setup and Korean SMS Verification Tips

Travel eSIMs are mostly data-only, but you can still receive Korean bank/card SMS codes: set "Cellular Data" to the China eSIM and keep your Korean SIM as the default for "Voice & SMS," with **Data Roaming turned OFF** on the Korean line (receiving SMS is free). Install the eSIM QR code on Wi-Fi at home before departure, then turn on Data Roaming only on the eSIM after landing.

## What This Means for You

For a 3–6 day independent trip, a Hong Kong or Singapore-routed eSIM (1–2GB/day or unlimited) balances price and convenience best. For parents traveling alone, short business trips needing voice calls, or SKT users under 34, carrier roaming is easier. Either way, finish setup at home before leaving so Amap and Alipay/WeChat Pay work the moment you land.

[Verification Date & Sources]
- Checked: 14 December 2026
- Sources: MOLIT Aviation Portal (2026-12-14, 19.03M passengers Jan–Nov), SKT/KT/LG U+ official roaming rates & major eSIM pricing (November 2026)`,
  },

  "7ef53732-0bb5-46b3-8855-38aec3dfd143": {
    title: "China Online Arrival Card Guide: Watch Out for Paid Scams",
    summary:
      "China's National Immigration Administration has rolled out online Arrival Card submission free of charge since 20 November 2025. Visa-free Korean travelers still must submit it, and any site asking for payment is a scam.",
    body: `If you are flying to China for tourism or business, paper arrival cards filled out with a borrowed pen on the plane are no longer the only way. China's National Immigration Administration (NIA) implemented online Arrival Card submission nationwide on 20 November 2025. Completing it before departure and saving the QR code can significantly cut airport immigration wait times.

## 1. Official Channels and 4-Step Process (0 Won Fee)

Submit your form only through the official NIA website (https://s.nia.gov.cn/ArrivalCardFillingPC/), the "NIA 12367" app, or official mini-programs inside WeChat and Alipay.
The steps are simple: (1) Select your preferred language including Korean; (2) Enter passport details, flight number, China stay address (hotel name and address), and contact info; (3) Review and sign electronically; (4) Save the generated QR code image to your phone or email it to yourself to present with your passport at immigration.
If you miss doing it before takeoff, you will not be denied entry—you can scan an on-site QR code, use kiosks at the airport, or still fill out a paper arrival card.

## 2. "A Payment Screen Means 100% Scam" — Fake Site Warning

Right after the online system launched, fake agency websites mimicking the official portal began targeting travelers. On 2 December 2025, the Korean Embassy in China issued a safety notice warning of overseas illegal sites posing as China's arrival card portal to extort fees.
The official NIA online arrival card is 100% free. If a page at the top of search ads asks for a credit card number or service fee, close it immediately and verify the domain ends in .gov.cn.

## 3. Do Visa-Free Travelers Need It? 7 Exemptions

Many assume visa-free entry means skipping the arrival card, but ordinary Korean individual travelers (including short-term visa-free visitors) must submit one. The NIA lists only 7 exemptions:
(1) Foreign Permanent Resident ID holders; (2) Non-Chinese Hong Kong/Macau residents holding Mainland Travel Permits; (3) Group visa or group visa-free tour travelers; (4) Direct 24-hour transit passengers staying within the restricted area; (5) Cruise passengers entering and leaving on the same vessel; (6) Registered automated fast-track travelers; (7) Foreign crew on international flights or vessels.

## What This Means for You

Most Korean tourists and business travelers enter individually under visa-free rules and need the arrival card. To avoid paid scam sites while rushing at the airport, bookmark s.nia.gov.cn, fill it out while packing at home, and screenshot the QR code so you can clear immigration smoothly even if airport Wi-Fi or roaming is slow.

[Verification Date & Sources]
- Checked: 13 December 2026
- Sources: China NIA official notice, Consulate General of China in Gwangju (2025-11-28), Embassy of the Republic of Korea in China consular news (2025-12-02), Shanghai Municipal Government portal`,
  },

  "b7426596-880b-4cf8-b718-11ad5552a823": {
    title: "CATL Ships First Sodium-Ion ESS: 20-Year Lifespan",
    summary:
      "On 10 December 2026, CATL began batch shipments of its sodium-ion energy storage system to a 100MW/400MWh demonstration project in Hebei. Rated at 15,000 cycles (20 years), it pairs with LFP cells as a hedge against lithium price swings.",
    body: `Chinese battery giant CATL has begun mass-producing and shipping sodium-ion battery energy storage systems (ESS). On 10 December 2026, the company announced that its sodium-ion ESS rolled off the line in batches, entering full-station delivery ahead of grid connection—moving lithium-free storage from lab demos to commercial delivery.

■ Where It Is Deployed
The first shipment went to the 100MW/400MWh "Zhihong" standalone storage demonstration project in Renqiu, Hebei, owned by Cangzhou Financial Holdings. The site uses a hybrid setup mixing LFP and sodium-ion batteries within the same system, using CATL's identical form-factor modules so cells can be swapped based on project needs.

■ Specs in Numbers
CATL highlighted three figures: up to 15,000 charge-discharge cycles, up to 20 years of system life at one cycle per day, and stable performance in extreme heat and cold. This year, CATL resolved moisture control in hard-carbon anodes and internal gas generation to stabilize mass production. It unveiled its "Tener Sodium" ESS on 22 June and signed a 3-year, 60GWh sodium battery supply deal with HyperStrong in April.

■ Why Sodium Now
Sodium is abundant worldwide, avoiding single-country lithium supply bottlenecks while offering lower raw-material costs, strong cold-weather output, and safety advantages. Its lower energy density—meaning less energy per unit weight—suits stationary ESS sites with ample space better than weight-sensitive EVs, acting as an insurance policy when lithium prices swing.

■ What This Means for Readers
ESS stores solar and wind power and increasingly backs up data center electricity demand. Lower storage costs affect renewable generation costs and industrial power rates. While Korean battery makers have expanded LFP lines for ESS, sodium-ion could set a new cost benchmark—though it remains at the demonstration stage and requires a larger physical footprint per unit of capacity.

Verified: 13 December 2026. Sources: CATL (2026-12-10), CNEVPost (2026-12-10), China Securities Journal (2026-12-10), SCMP (2026-12-11), BusinessPost (2026-12-11).`,
  },

  "9a043737-d481-42ca-8856-1e1a1f1871ed": {
    title: "Baseus BH1 NC LITE: 36,812 Won vs 37,910 Won Local",
    summary:
      "At 36,812 won on AliExpress Choice versus 37,910 won on Gmarket (a 1,098 won gap), buying the Baseus BH1 NC LITE single unit overseas makes little sense. Only bundling with $4 codes or picking the 31,400 won seller beats local.",
    body: `## Year-End Sale Finale: Checking Actual Checkout Prices

AliExpress's December Year-End Sale wraps up at 23:59 on 13 December 2026. We compared the popular budget wireless headphones **Baseus BH1 NC LITE** across ko.aliexpress.com and Korean shopping sites as of the afternoon of 13 December.

While morning price-tracker PriceGap showed 28,650 won, opening the live AliExpress Choice page at 12:35 KST on 13 December showed both black and white options at **36,812 won** (23,134 won off the 59,946 won list price, free shipping, limit 1 per person)—a typical example of prices shifting by stock and hourly promos.

## Local Price (37,910 Won) vs Other AliExpress Sellers

Checking the same model on Korean Gmarket on 13 December 2026 showed a **coupon price of 37,910 won** (free shipping, shipping 14 Dec, arriving 15 Dec)—only **1,098 won** more than the AliExpress Choice page (36,812 won).

- **AliExpress Choice default**: 36,812 won (ends 12/13 23:59, free shipping)
- **AliExpress related seller Alttuel Mart**: 31,400 won (free shipping, arriving 18–24 Dec, 784 sold, 4.7 rating)
- **Higher-tier Baseus BH1 NC (45dB ANC, LDAC)**: 31,736 won on AliExpress (27,108 won after discount, 2,000+ sold)
- **Gmarket Korea**: 37,910 won (free shipping, KC certified R-R-B6s-A0203E)

Specs for BH1 NC LITE: Bluetooth 6.0, 40mm drivers, up to 80 hours playback (ANC off), 600mAh battery, ~242g over-ear design.

## Should You Buy Now?

At 36,812 won alone, **there is little reason to wait for overseas shipping** when local Gmarket is 37,910 won with 2-day delivery and easy returns.

To come out ahead on AliExpress, either switch to the **31,400 won Alttuel Mart listing** or the cheaper, higher-spec **BH1 NC (high-20,000 to low-30,000 won range)**, or bundle items to **$34 (~54,000 won)+** before 23:59 using promo codes KLPB04 or GONG04 ($4 off) or KakaoPay's 3,000 won instant discount over 60,000 won.

- **Verified**: 13 December 2026, 12:35 KST on AliExpress (BASEUS Co.,Ltd. Store), Gmarket (4810547959), PriceGap 64-day history (2026-10-10 to 12-13: low 23,172 won / avg 29,637 won).`,
  },

  "a19d4f99-3fc8-4579-9735-7f563a4305a8": {
    title: "AliExpress Tracking Stuck? UNI-PASS 4-Step Guide (2026)",
    summary:
      "AliExpress shipping spans four stages, and Korean customs UNI-PASS only shows parcels after arrival in Korea via the H B/L field. Remember the $150 duty-free line ($200 from the US) and the 1-year validity for newly issued PCCC codes in 2026.",
    body: `Checking only the AliExpress app when a parcel seems stuck can be frustrating—the app says "Shipped," while Korean domestic couriers show nothing. That happens because AliExpress delivery runs across four separate stages, each tracked in a different place. Here is the step-by-step guide based on October 2026 AliExpress Help and Korea Customs Service guidance.

■ Step 1: Paid, Not Yet Shipped
No tracking number exists yet. Open [My Orders] → "Order Details" in the AliExpress app to check payment and processing. If you entered the wrong address, fix it here: recipient name, phone, and street details can be edited before shipment, but country, province, city, and postal code cannot—double-check the postal code before paying since customs matches it later.

■ Step 2: In Transit from Overseas
Once shipped, [My Orders] → "Track Order" shows the tracking number and "More" shows full history. At this stage, the AliExpress screen is most accurate; UNI-PASS will not show anything until the parcel reaches Korea and is declared to customs. Note that consolidated orders may get a new shared tracking number, so always use the latest number shown in the app.

■ Step 3: Inside Korean Customs (UNI-PASS)
Visit unipass.customs.go.kr, select "M B/L - H B/L" under Cargo Progress Information on the front page, leave the first box blank, enter your tracking number in the second **H B/L** box, and verify the query year (no login required; also available on the Korea Customs mobile app).
Stages typically run: Arrival/Unloading → Warehousing (customs warehouse) → List Clearance or Import Declaration → Acceptance → Release. Clearance is complete only when **Release (반출)** appears. If it stalls at Warehousing for days, tap the express carrier name at the top of the screen for their contact or customs broker info.

■ Step 4: Domestic Delivery
After Release, track the newly issued domestic waybill number with the assigned Korean courier shown on AliExpress.

■ The $150 Duty-Free Line and 2026 PCCC Rule
Goods valued at $150 or less ($200 from the US) qualify for simplified list clearance without formal import declaration; $150–$2,000 requires simplified declaration, and over $2,000 requires general declaration. Excluded items (medicine, supplements, food/alcohol/tobacco, functional cosmetics, quarantine items) require formal import declaration even under $150, taking longer. Orders arriving from the same country on the same day can be combined for tax purposes.
Check all imports under your name at ecos.customs.go.kr (identity verification required) to spot unauthorized PCCC use. From 2026, newly issued Personal Customs Clearance Codes (PCCC) carry a 1-year validity and must be renewed within 30 days before or after expiration.

■ Troubleshooting Missing Results
Check whether (1) it has arrived in Korea yet, (2) you used the H B/L field, (3) the year is right, or (4) it is arriving via Korea Post (check Postal Clearance Progress with the mail number). If you receive a message demanding tax or fees, verify it on the customs portal or call Korea Customs Support (125) before paying.

■ What This Means for Readers
During year-end shipping rushes, knowing whether your parcel is overseas, in customs, or with a domestic courier tells you immediately where to check—and when to open a refund dispute without wasting days waiting on seller replies.

Verified: 13 December 2026. Sources: AliExpress Help Center, Korea Customs Service UNI-PASS & e-Commerce Clearance Portal guides, Notice on Express Cargo Import Clearance Articles 8–9, Customs Act Article 254-2.`,
  },

  "852c0ed7-baa4-47ff-941c-d5ac999b5ad5": {
    title: "DeepSeek Eyes $250B IPO, China's AI Chip Bottleneck",
    summary:
      "DeepSeek is reportedly targeting a ~$250 billion Shanghai IPO in early 2027, tripling its valuation in three months. Yet Counterpoint Research notes China's AI bottleneck lies in 7nm foundry capacity and HBM manufacturing, lagging Nvidia by 2–3 years.",
    body: `Chinese AI startup DeepSeek is reportedly preparing for a Shanghai stock market listing targeting a valuation near $250 billion. Yet semiconductor reports released the same week point to a deeper constraint: China's AI bottleneck is not capital, but advanced chip manufacturing.

■ DeepSeek's $250B IPO Push and Surging AI Capex
According to Reuters and SCMP reports on 10 December 2026, DeepSeek is sounding out a valuation of roughly $250 billion (around 330 trillion won) ahead of a planned Shanghai IPO filing in early February next year—nearly triple its 600 billion yuan (~$90 billion) valuation from October when it raised over 100 billion yuan.
Spending is accelerating too: Rhodium Group and foreign media reported on 11 December that 13 listed Chinese AI firms doubled annual capex to ~932 billion yuan this year, with Alibaba committing at least 380 billion yuan through 2029. Heavy outlays have strained cash flow, turning combined free cash flow at Alibaba, Tencent, and Baidu from a 170 billion yuan surplus in 2025 to a 16 billion yuan deficit in H1 2026.

■ 2–4 Months Behind in Models, 2–3 Years Behind in Fab Mass Production
On 10 December 2026, Counterpoint Research (cited by ChosunBiz) assessed that while Chinese AI model developers have narrowed the gap with US leaders to 2–4 months, self-reliance in AI chips is held back by fabrication, yield, and packaging rather than design.
Blocked from TSMC and EUV lithography tools by US export controls, SMIC faces 7nm capacity shortages extending into late 2028. In HBM, ChangXin Memory remains at HBM3 trial production—far behind Samsung Electronics and SK Hynix moving into 12- and 16-high HBM4—making it hard to match Nvidia's single-chip performance and cost within 2–3 years.

■ Remote Compute Curbs Lift Black-Market Server Prices 30%
Yonhap News (11 December 2026, citing WSJ and Bloomberg) noted that after the US added remote rental of advanced US chips at overseas data centers to licensing rules on 19 November, domestic black-market quotes for Nvidia B300 servers jumped ~30% from $2.1 million in May to $2.7 million in early December. DeepSeek has open-sourced its DeepInfer inference framework tuned for Huawei Ascend chips, though building massive domestic training clusters still takes time.

■ What This Means for Readers
Investors watching Korean semiconductor stocks or Chinese tech names should separate model-level catch-up from chip manufacturing reality: as long as HBM and leading-edge foundry bottlenecks persist, the strategic value of Korean and Taiwanese memory and packaging ecosystems stays intact, even as Chinese big tech optimizes software around Huawei chips.`,
  },

  "8752442d-9574-443d-a2f5-60b270e3c1b9": {
    title: "UGREEN Qi2 Power Bank 63,300 vs 62,400 Won Official",
    summary:
      "UGREEN's MagFlow Qi2 25W 10,000mAh power bank is 63,300 won on AliExpress versus 62,400 won at UGREEN's Korean official store with KC certification. Unless stacked codes bring checkout to ~$31.30, buying locally is cheaper and faster.",
    body: `AliExpress's Year-End Sale ends at 23:59 on 13 December. Checking one eye-catching deal over its final weekend leads to a clear conclusion: buying this power bank on AliExpress costs more than buying it from UGREEN's Korean official store at 62,400 won.

■ AliExpress Terms (Checked 12 Dec 2026, 12:40 KST on ko.aliexpress.com)
- Product: UGREEN MagFlow Qi2 25W PD 45W 10000mAh Power Bank
- Price: 63,300 won (down 6,374 won from 69,674 won)
- Extras: 4% off 2+, 6,000 won coupon banner over 50,000 won; ends 13 Dec 23:59
- Delivery: Free shipping, arriving 28 Dec – 7 Jan
- Seller: Ugreen Official Store (98.6% positive, 2.6M followers, 4.9 rating, 15 reviews, 225 sold, 33 left)
- Specs: Qi2 25W wireless, USB-C PD 30W (45W max input), USB-A 45W, digital display, CE certified (2 reviews note bulky size)

■ Korean Domestic Prices (Checked 12 Dec 2026)
- UGREEN Korea Official Store (kr.ugreen.com): 62,400 won, free shipping, KC certified
- Coupang: 69,250 won (Fallcent tracker on 12 Dec)
- Gmarket / Enuri lowest: 72,900 won (updated 12 Dec)

AliExpress at 63,300 won is 900 won pricier than Korea's official store and takes 2–3 weeks to arrive (28 Dec–7 Jan).

■ When AliExpress Could Still Be Cheaper
Ppomppu posts show stacking a $4 store coupon, $5 promo code (PTFM05), $4 seller discount, and $0.90 coins to reach ~$31.30 (~40,000 won range), though that is not guaranteed at checkout if codes run out.

■ Flight Rules & Customs
At 37Wh (10,000mAh at 3.7V), up to five under-100Wh power banks are allowed in carry-on—never checked baggage, and from 1 March 2025 they must stay on your person or seat pocket, not overhead bins, with terminals taped/bagged and no in-flight charging (MOLIT 13 Feb 2025 / IIAC 3 Mar 2025). Duty-free limit is $150.

■ Summary
Skip AliExpress at 63,300 won; the Korean official store is 900 won cheaper with KC certification and local warranty.`,
  },

  "9c8dd573-6e51-4a92-abe9-d4916fb316a8": {
    title: "AliExpress Merry Winter Sale 15 Dec: $30 Lotte Visa Off",
    summary:
      "AliExpress runs its Merry Winter Sale from 15 to 18 December 2026 with tiered codes ($3–$41 off) and a $30 instant discount on $100+ overseas purchases paid with a Lotte Visa card.",
    body: `Following its Year-End Sale, AliExpress is running a four-day "Merry Winter Sale" starting 15 December. Official promo details released on 11 December highlight both tiered coupon codes and a $30 instant Lotte Visa discount for overseas purchases.

## 1. Schedule and Promo Codes

The Merry Winter Sale runs from 00:00 KST on 15 December 2026 to 23:59 on 18 December 2026. Tiered codes (some exclusions apply):
- $3 off $29+: KLBP03 (or GONB03)
- $4 off $38+: KLBP04 (or GONB04)
- $7 off $66+: KLBP07 (or GONB07)
- $11 off $104+: KLBP11 (or GONB11)
- $16 off $149+ (OPTW16) and $41 off $374+ tiers are also listed.

## 2. Highlight: $30 Off with Lotte Visa

For overseas direct-shipped items, paying with a Lotte Visa card on orders of $100 or more gives a **$30 instant discount**. On carts over $104, check the final checkout screen to see whether the $11 promo code stacks with the card discount.

## 3. Buy Before 13 Dec or Wait Until 15 Dec?

The 7–13 December Year-End Sale focuses on KakaoPay (3,000 won off 60,000+ won; 13,000 won off 160,000+ won), whereas the 15–18 December Merry Winter Sale favors $100+ carts with a Lotte Visa card ($30 off). If you hold a Lotte Visa and plan a ~$100 overseas purchase, waiting for 15 December makes sense; otherwise, lock in KakaoPay or limited-stock items before 13 December ends.

Source: AliExpress official promo notice (11–12 Dec 2026, via Ppomppu AliPpomppu).`,
  },
};
