// Founder's Five: glossary (T11). Plain ES module, no dependencies.
//
//   GLOSSARY            {term: {short, long}}   short = one sentence for hovers, long = Glossary page
//   term(name, label?)  -> HTML string: a keyboard-focusable span with a tooltip. Use it inside template
//                          literals that go through innerHTML.
//   termEl(name, label?) -> the same thing as a DOM element.
//   lookup(name)        -> {key, short, long} or null (case-insensitive, accepts aliases)
//
// Copy rules: plain, second person where it addresses the player, no advice.

export const GLOSSARY = {
  "Lockup": {
    short: "An agreement made at the IPO that bars insiders and employees from selling, pledging or hedging their shares until set dates.",
    long: "Underwriters usually ask insiders and employees to sign a lockup before an IPO. It bars selling, pledging and hedging the shares for a set period, and many lockups release the shares in steps. In the game every date comes from the card's 424B4 prospectus, and locked shares cannot be sold, hedged, pledged or contributed to an exchange fund."
  },
  "Tranche": {
    short: "One slice of a lockup release, such as 20% of your locked shares on a given date.",
    long: "A lockup that releases in steps is a ladder of tranches. Each tranche has a share of your locked stake and a trigger: a date, a number of days after the IPO, a number of trading days after an earnings release, or a price condition. The Method page lists every tranche on every card, with the prospectus quote and page."
  },
  "Trading window": {
    short: "The stretch of the calendar when a company's policy lets insiders and employees trade its stock.",
    long: "Most companies close the window around earnings. In the game the window is closed from 30 calendar days before each earnings release until the start of the second trading day after it. You can make discretionary sales and adopt plans or hedges only while it is open. The window dates use real 8-K Item 2.02 filing dates; the rule itself is a game term."
  },
  "Blackout": {
    short: "A period when the trading window is closed and you cannot make discretionary sales.",
    long: "During a blackout you cannot sell on your own, adopt a 10b5-1 plan or open a hedge. A plan that was adopted earlier and has finished its cooling-off keeps selling through a blackout, which is the main reason people use one."
  },
  "10b5-1 plan": {
    short: "A written plan, adopted while you hold no inside information, that sells shares on a preset schedule.",
    long: "SEC Rule 10b5-1 gives a defense against insider-trading claims for trades made under a plan adopted in good faith before you were aware of material nonpublic information. In the game you adopt a plan only in an open window, choose a share of your free stock to sell each month for 6, 12 or 18 months, and wait out a cooling-off period before the first trade. Only one plan can run at a time, and changing a plan starts a new one."
  },
  "Cooling-off": {
    short: "The waiting period between adopting a 10b5-1 plan and its first trade.",
    long: "For an early employee who is not an officer or director it is 30 days. For a director or officer it is the later of 90 days after adoption or two business days after the 10-Q or 10-K for the quarter of adoption, capped at 120 days (17 CFR 240.10b5-1(c)(1)(ii)(B)). The rail shows the date the first trade can happen."
  },
  "Affiliate": {
    short: "Someone who controls the company, is controlled by it, or is under common control with it, such as a founder, officer or director.",
    long: "Affiliates face extra limits when they resell stock under Rule 144: a volume cap, and in the game no sales before day 91 after the IPO. A non-affiliate who has held the shares for more than a year faces no Rule 144 volume cap. The Founder-CEO seat is an affiliate; the Early engineer seat is not."
  },
  "Rule 144": {
    short: "The SEC rule that sets conditions for reselling restricted and control shares, including a volume cap for affiliates.",
    long: "In any rolling three months, an affiliate's sales may not exceed the greater of 1% of shares outstanding or the average weekly trading volume over the prior four calendar weeks (17 CFR 230.144(e)). On a large IPO a $100 million stake never reaches the cap, and the game says so when it checks. The affiliate also cannot sell before the issuer has been reporting for 90 days."
  },
  "Zero-cost collar": {
    short: "A put you buy and a call you sell on the same shares, with strikes set so the call premium pays for the put.",
    long: "The put sets a floor under your shares and the call sets a cap above them, so nothing changes hands up front. You keep the shares, but you give up the gains above the call strike. In the game the put is at 80, 85 or 90% of today's close and the call strike is solved so the model price is zero. The band has to stay at a put of at most 90% and a call of at least 110%."
  },
  "Put": {
    short: "An option that gives you the right to sell shares at the strike price on or before its expiry.",
    long: "A put gains value as the stock falls below its strike, which is why it works as a floor. Its price depends on the stock price, the strike, the time left, the interest rate and implied volatility. The game prices puts with Black-Scholes."
  },
  "Call": {
    short: "An option that gives its holder the right to buy shares at the strike price on or before its expiry.",
    long: "In a collar you sell a call. If the stock finishes above the call strike you pay the difference per share, so your gains above that strike are capped. The premium you collect pays for the put."
  },
  "Implied volatility": {
    short: "The yearly volatility that makes an option-pricing model match an option's market price.",
    long: "Implied volatility is read backwards from option prices rather than measured from past returns. On the SpaceX card, a new collar priced on the latest data day takes each leg's implied volatility from listed options at that leg's strike and expiry, and the collar keeps the gap from the model volatility when it is marked later. Every other price, on every card, uses trailing realized volatility with a floor and a small skew."
  },
  "Securities-based line of credit": {
    short: "A loan secured by your securities that you can draw on as needed, usually barred from buying more securities.",
    long: "Lenders advance a percentage of the collateral's value and can call the loan when the value falls. FINRA notes that these lines are typically callable on demand and restricted from buying securities. In the game the advance is 25% of the pledged shares' value, the rate is SOFR plus 2.00%, and only released shares can be pledged."
  },
  "Loan-to-value": {
    short: "The loan balance divided by the current value of the collateral.",
    long: "At a 25% advance, a loan starts at 25% loan-to-value. As the shares fall, the ratio rises. In the game a maintenance call comes when it passes 35%, which happens after a fall of about 28.6% from the day you borrowed the full advance."
  },
  "Maintenance call": {
    short: "A demand from the lender to add collateral or repay when loan-to-value goes above the limit.",
    long: "In the game you get 3 trading days, through the deadline day's close. You can post cash to bring loan-to-value back to 25%, sell shares if the window is open, or let the bank sell. If the ratio is still above 35% at the next day's close, the bank sells enough pledged shares to bring the loan to 25% of what remains, ignoring the trading window, and the sale is taxable."
  },
  "Exchange fund": {
    short: "A private fund where many holders swap concentrated stock for shares in a diversified pool, without tax at the swap.",
    long: "You contribute shares and receive an interest in the pool; your tax basis carries over. Under the rules the game follows, leaving before seven years returns your own shares rather than a diversified payout, so there is no tax-free exit inside a five-year card. At the end of a card the game values the interest net of the embedded tax. The seven-year figure rests on secondary sources and is not confirmed at the statute."
  },
  "Sharpe ratio": {
    short: "Average return above the risk-free rate, divided by the volatility of that excess return, scaled to a year.",
    long: "The game uses daily returns with the day's spending added back, subtracts the daily risk-free rate from the 1-month Treasury yield, divides the mean by the sample standard deviation and multiplies by the square root of 252. It is shown to one decimal. One path is noisy, so the ratio is a comparison between strategies on the same card, not a forecast."
  },
  "Max drawdown": {
    short: "The largest fall from a peak to a later low in your spending-adjusted wealth.",
    long: "The game builds an index of your wealth that ignores the money your family spends, then finds the largest peak-to-trough fall and shows it as a percent with both dates. A deep drawdown matters for a concentrated holder because there is little else in the portfolio to offset it."
  },
  "IRR": {
    short: "The yearly rate that makes the present value of all your cash flows equal zero.",
    long: "The game uses XIRR on actual dates with a 365-day year. The flows are your starting wealth less the tax already built into the stake going in, each month's spending coming out, and your final wealth less tax on unrealized gains at the end, so both ends are after tax. It measures return with timing, so spending early costs more than spending late."
  },
  "Basis": {
    short: "What your shares are treated as costing you for tax; your taxable gain is the sale price less basis.",
    long: "Early employees and founders often hold shares with a very low basis. In the game it is 1% of the offer price per share, so almost all of a sale is taxable gain. Index fund purchases use their actual cost, averaged."
  },
  "Long-term capital gains": {
    short: "Gains on assets held more than a year, taxed at lower federal rates than ordinary income.",
    long: "The game treats every gain as long-term and applies 23.8% (the 20% top federal rate plus the 3.8% net investment income tax). State tax is not included. Tax accrues as you realize gains and is paid at the end of each calendar quarter; unpaid tax counts against your wealth."
  },
  "Constructive sale": {
    short: "A transaction the tax code treats as a sale of shares you still hold, because it removes substantially all risk and reward.",
    long: "Section 1259 of the Internal Revenue Code can tax a hedge as if you had sold. There is no safe harbor for collars, and Treasury never issued the regulations Congress expected, so the game uses a wide minimum band as a stated game term rather than a legal line."
  }
};

// More terms, added with the Player's Guide (ui/guide.js) so a reader with no finance background can follow every screen.
// Same copy rules as above. Merged into GLOSSARY before the index is built, so tooltips and the Glossary page gain them too.
Object.assign(GLOSSARY, {
  "IPO": {
    short: "Initial public offering: the day a private company first sells shares to the public and its stock starts trading.",
    long: "Before an IPO, founders and early employees own shares that cannot easily be sold. At the IPO the company lists on an exchange, and those shares suddenly have a public price. Every card in the game starts on a real company's first trading day."
  },
  "Offer price": {
    short: "The price per share the underwriters sold the stock at in the IPO, set the night before trading starts.",
    long: "The stock often opens above or below this price on day one. The game sizes your stake from it: $100 million divided by the offer price gives your share count. On blind cards every price is indexed so the offer price reads as 100, which hides the company but keeps every return the same."
  },
  "Underwriter": {
    short: "The investment bank that runs an IPO, sells the shares to investors and asks insiders to sign a lockup.",
    long: "Underwriters want the stock to trade steadily after the IPO, so they ask insiders and employees not to sell for a while. That promise is the lockup."
  },
  "Prospectus (424B4)": {
    short: "The final offering document a company files with the SEC at its IPO. Form 424B4 holds the lockup terms.",
    long: "Every lockup date and percentage in the game comes from the card's 424B4 prospectus, read twice by separate readers and reconciled. The Method page quotes each clause with its page number."
  },
  "Close": {
    short: "The last price of the trading day. Every action in the game happens at that day's close.",
    long: "One tick of the clock is one trading day. When you sell, collar, borrow or deposit, the game uses that day's closing price. You cannot trade at prices inside the day."
  },
  "Trading day": {
    short: "A day the stock market is open. Weekends and market holidays are skipped.",
    long: "There are about 252 trading days in a year, so a five-year card is 1,260 trading days. On blind cards the date reads as Day 1, Day 2 and so on, so the calendar cannot give the company away."
  },
  "Free shares": {
    short: "Shares that have been released from the lockup and are not tied up in a collar, a pledge or the exchange fund.",
    long: "Only free shares can be sold, planned for sale, collared, protected with a put, pledged for a loan or put into the exchange fund. The certificate in the rail shows your shares as locked, free, collared, pledged, sold or in the exchange fund."
  },
  "Locked shares": {
    short: "Shares still under the lockup. You own them and their value counts, but you cannot use them for anything.",
    long: "Locked shares rise and fall with the stock like any other share, so they are pure exposure: you carry the risk and cannot act on it. Each release moves a slice of them to free."
  },
  "Insider": {
    short: "Someone with access to company information the public does not have, such as an officer, director or employee.",
    long: "Insiders may not trade on material nonpublic information. Companies limit when insiders can trade (the trading window), and the 10b5-1 plan exists so insiders can sell on a schedule set in advance."
  },
  "Material nonpublic information": {
    short: "Facts about a company that the public does not know and that would likely move the stock price, such as unreleased earnings.",
    long: "Trading while you know such facts is insider trading. That is why trading windows close before earnings, and why a 10b5-1 plan must be adopted while you know nothing material."
  },
  "Earnings release": {
    short: "The company's quarterly report of results. The trading window closes before it and reopens two trading days after.",
    long: "Earnings come out four times a year. The game uses the real filing dates (8-K Item 2.02). The price often jumps on the day after, which is exactly when insiders are not allowed to trade."
  },
  "8-K": {
    short: "A filing a public company makes with the SEC to announce a major event, such as quarterly results (Item 2.02).",
    long: "The game reads each card's earnings dates from these filings, and some lockup tranches release a set number of trading days after one."
  },
  "10-Q and 10-K": {
    short: "A public company's quarterly (10-Q) and annual (10-K) reports filed with the SEC.",
    long: "For the Founder-CEO, the 10b5-1 cooling-off can run until two business days after the 10-Q or 10-K for the quarter the plan was adopted in."
  },
  "Officer and director": {
    short: "A company's senior executives (officers) and board members (directors). Both count as affiliates.",
    long: "The Founder-CEO seat is both, so it faces the Rule 144 volume cap, no sales before day 91 and the longer 10b5-1 cooling-off."
  },
  "Concentrated position": {
    short: "When one stock makes up a large share of someone's total wealth.",
    long: "In the game you start with about 97% of your wealth in one stock. A concentrated holder is exposed to one company's bad news with little else to soften it. Most of the game is about choosing how fast, and with which tools, to reduce that exposure."
  },
  "Capital gain": {
    short: "The profit on something you sell: the price you get minus what it cost you (your basis).",
    long: "In the game every capital gain is taxed at 23.8%. Your shares cost you almost nothing, so nearly the whole sale price is capital gain."
  },
  "Exposure": {
    short: "How much of your wealth rises and falls with one thing, here the one stock you hold.",
    long: "Locked, free, pledged and unhedged shares are all exposure. Selling, collaring, buying puts and the exchange fund each reduce it in a different way."
  },
  "Hedge": {
    short: "A position that gains when your holding loses, so it softens a fall without selling. In the game: a collar or a put.",
    long: "Lockups bar hedging locked shares, and a 10b5-1 plan blocks new hedges while it is adopted. A hedge costs something: a premium (put) or the gains above a cap (collar)."
  },
  "Collateral": {
    short: "Something pledged to a lender that it can sell if a loan is not repaid. Here, your pledged shares.",
    long: "The credit line lends up to 25% of the collateral's value and calls the loan when the loan passes 35% of it."
  },
  "Leverage": {
    short: "Using borrowed money, which makes gains and losses on what you own count for more.",
    long: "If you borrow against shares and the shares fall, you lose on the shares and still owe the whole loan. That is why a fall can turn into a maintenance call."
  },
  "Liquidity": {
    short: "How quickly something can be turned into cash to pay a bill without a big loss.",
    long: "Cash is fully liquid; the index fund is nearly so (a withdrawal may be taxed). Locked, collared, pledged and exchange-fund shares cannot pay bills in the game."
  },
  "Listed options": {
    short: "Options traded on an exchange, whose public prices show what the market charges for protection.",
    long: "On the SpaceX card's latest day the game prices collars from listed SpaceX options, and the Street check compares the model's cap with what they imply."
  },
  "Diversification": {
    short: "Spreading money across many investments so that no single one can sink the whole portfolio.",
    long: "The index fund and the exchange fund are the game's two ways to diversify. Selling shares and depositing the cash in the index fund is direct; the exchange fund does it without a sale but locks the money up."
  },
  "Index fund": {
    short: "A fund that holds every stock in a market index. In the game it tracks the S&P 500 with dividends reinvested.",
    long: "You deposit cash and withdraw it at that day's value. A deposit is not taxed; a withdrawal is taxed at 23.8% on the gain over your average cost. It is where sale proceeds go if you want them to keep growing without riding on one company."
  },
  "S&P 500": {
    short: "An index of about 500 large US companies, a common yardstick for the US stock market.",
    long: "The game's index fund follows SPY, a fund that tracks it, using adjusted closes so dividends are included. The exchange fund follows the same index less a 1% yearly fee."
  },
  "Total return": {
    short: "Price change plus dividends, assuming dividends are reinvested.",
    long: "The index fund grows at the total return of the S&P 500, which is why it uses adjusted prices rather than the plain index level."
  },
  "Dividend": {
    short: "Cash a company pays its shareholders. Some cards pay one; it lands in your cash and is taxed at 23.8%.",
    long: "Most young companies pay none. When a card's stock pays a dividend, the game pays it on every share still on your certificate that day (locked, free, collared or pledged) and adds the tax to that quarter's bill."
  },
  "Realized gain": {
    short: "A gain that becomes taxable because something was sold or settled.",
    long: "Selling shares, a plan sale, a forced bank sale, a collar or put settling, a withdrawal from the index fund and a dividend all realize gains or losses. In the game, losses offset gains realized anywhere in the card, and 23.8% of the net is paid at quarter end. Tax already paid is never refunded."
  },
  "Unrealized gain": {
    short: "A gain on something you still hold. No tax is paid yet, but it is owed if you sell.",
    long: "Your shares start with a huge unrealized gain because your basis is tiny. The rail's net worth after tax subtracts the tax on every unrealized gain each day, and the final score charges it at the end, so holding never escapes the tax."
  },
  "Quarterly tax": {
    short: "Tax on gains realized during a quarter is paid on the quarter's last trading day.",
    long: "Until it is paid, it shows as tax owed and counts against your net worth. It is paid from cash, then the index fund (which can realize more gain), then the credit line, then the overdraft."
  },
  "Sale cost": {
    short: "0.25% of the money from every share sale, standing in for commissions and the price impact of a large sale.",
    long: "It comes off the proceeds and also reduces the taxable gain. Plan sales and forced bank sales pay it too."
  },
  "Option": {
    short: "A contract that gives the right, but not the duty, to buy (a call) or sell (a put) a stock at a set price until a set date.",
    long: "Options have a strike price, an expiry date and a price called a premium. The game uses them in two tools: the collar (buy a put, sell a call) and the protective put (buy a put). They are all cash-settled."
  },
  "Strike": {
    short: "The price written into an option. A put pays below its strike; a call pays above it.",
    long: "In the game you pick the put strike as 80%, 85% or 90% of today's close. For a collar the call strike is then solved so the collar costs nothing."
  },
  "Premium": {
    short: "The price paid for an option.",
    long: "A protective put's premium is paid up front from cash (then the index fund) and is gone if the put ends worthless. A collar's put premium is paid by the call premium, so the net is zero."
  },
  "Expiry": {
    short: "The date an option ends and is settled.",
    long: "Collars run 6, 12 or 24 months; puts run 6 or 12. At expiry the game settles them in cash at that day's close and taxes the result. A collar expiry pauses the clock and asks whether to roll it."
  },
  "Floor": {
    short: "The lowest value a hedge protects, set by the put strike.",
    long: "With an 85% floor on a $100 stock, the shares plus the put are worth at least $85 a share at expiry, however far the stock falls."
  },
  "Cap": {
    short: "The highest value a collar lets you keep, set by the call strike.",
    long: "Above the cap, every dollar the stock gains is paid away when the collar settles. The cap is the price of the free floor."
  },
  "Roll": {
    short: "Replacing an expiring collar with a new one at today's prices.",
    long: "After a fall the new floor and cap are lower; after a rise they are higher. A roll needs an open window and no 10b5-1 plan in place. If either blocks it, the shares come back free."
  },
  "Unwind": {
    short: "Ending a collar before expiry. The game charges 1% of the collared value on top of settling at the model price.",
    long: "Unwinding frees the shares. The game lets you unwind on any day, but selling the freed shares still needs an open window."
  },
  "Cash-settled": {
    short: "An option that pays the difference in cash instead of delivering shares.",
    long: "Every collar and put in the game settles in cash. Your shares never leave the certificate; you receive or pay the difference between the close and the strike, and that amount is taxed."
  },
  "Black-Scholes": {
    short: "The standard formula for pricing an option from the stock price, strike, time, interest rate and volatility.",
    long: "The game uses it for every collar and put, with the one-year Treasury yield as the rate. It is a model: a real dealer quoting a $100 million block would also charge a spread."
  },
  "Volatility": {
    short: "How much a stock's price swings, stated as a yearly percentage. Higher volatility makes options cost more.",
    long: "Away from the SpaceX card's latest day, the game measures the stock's swings over the last 60 trading days (or since the IPO, once it has at least 20), takes that or 30%, whichever is higher, and multiplies by 1.1. Puts then use 1.5 points more and calls 1.5 points less (a simple skew)."
  },
  "Skew": {
    short: "The pattern where puts are priced at a higher volatility than calls, because investors pay more for crash protection.",
    long: "Skew makes a zero-cost collar's cap lower than a flat model would say. The game uses a fixed 1.5-point skew each way, and the real option smile on SpaceX's latest day."
  },
  "Street check": {
    short: "A box on the SpaceX Collar tab comparing the model's cap with the cap that listed options imply.",
    long: "It shows how far a textbook model can sit from the market. Opening it earns the Street Smart seal."
  },
  "Mark": {
    short: "What a position is worth today at the model price, before it settles.",
    long: "Open collars and puts are marked every day and counted in your net worth. A collar's mark goes negative when the stock rises above the cap, because you would owe money if it settled then."
  },
  "Pledge": {
    short: "Hand free shares to the bank as collateral for a loan. You keep owning them.",
    long: "Pledged shares cannot be sold by you while pledged, but they still rise and fall in value. The bank can sell them only to meet a maintenance call. You can unpledge shares as long as the loan stays under 25% of what remains pledged."
  },
  "Advance rate": {
    short: "The share of pledged value a lender will lend. In the game it is 25%.",
    long: "Pledge $40 million of shares and you can borrow up to $10 million. Real lenders often lend less against a single volatile stock."
  },
  "SOFR": {
    short: "The Secured Overnight Financing Rate, a benchmark US interest rate that loans are priced from.",
    long: "The credit line charges SOFR plus 2.00% a year and the emergency overdraft SOFR plus 4.00%, using the real rate on each day. SOFR was near 0% in 2020 and 2021, around 5% in 2023 and 2024, and about 3.9% in late 2026, so the same loan costs very different amounts on different cards. The Credit tab shows the rate on the day. Example: $10 million at SOFR 3.9% plus 2% costs about $590,000 a year."
  },
  "Overdraft": {
    short: "Automatic emergency borrowing when a bill comes due and cash, the index fund and the credit line cannot cover it.",
    long: "It charges SOFR plus 4.00%, twice the credit line's margin. Any money that comes in pays it off first. It is the game's signal that you ran out of easy money."
  },
  "Treasury bill rate": {
    short: "The yield on short US government debt. Your cash earns the one-month rate.",
    long: "The game uses the real one-month Treasury yield (FRED series DGS1MO) on each day for cash interest and for the risk-free rate in the Sharpe ratio."
  },
  "Forced sale": {
    short: "When the bank sells your pledged shares because a maintenance call was not met in time.",
    long: "It happens at the close after the deadline, ignores the trading window, sells enough to bring the loan to 25% of what is left, and is taxed like any sale. It usually comes after a price fall, so it sells low."
  },
  "Carried-over basis": {
    short: "Your original tax basis moves with the shares into the exchange fund, so the tax is put off, not erased.",
    long: "When the game values your exchange fund at the end, it subtracts 23.8% of the gain over that carried-over basis."
  },
  "Stepped-up basis": {
    short: "In the US, heirs generally receive inherited stock at its value on the date of death, so earlier gains are never taxed.",
    long: "This is why some wealthy families borrow against stock rather than sell it. The game ends after five years, not at death, so it still charges the unpaid tax."
  },
  "Net worth after tax": {
    short: "Everything you own minus everything you owe, minus the tax you would owe if you sold it all today.",
    long: "Shares at today's close, plus the marks of open collars and puts, the index fund, the exchange fund and cash, less the loan, the overdraft, unpaid tax and the tax built into unrealized gains. It is the big number in the rail, and a sale never makes it drop by itself."
  },
  "Profit after tax": {
    short: "How much your net worth after tax has changed since day one. Switch the rail from Wealth to Profit to see it.",
    long: "Day one's figure already subtracts the tax built into your shares, so profit shows what your choices and the stock have done since then. Family spending lowers it month by month."
  },
  "After-tax family wealth": {
    short: "The score's headline: your final net worth after tax, plus everything your family spent along the way.",
    long: "Adding back spending means a family that paid for its life and its house is not punished for it compared with a hoard. Every player and rival spends the same, so the comparison is fair."
  },
  "Percentile": {
    short: "Where your result ranks among 500 random legal strategies run on the same card and seat.",
    long: "The 80th percentile means you beat 80% of them. It tells you whether a result came from your choices or from the card itself."
  },
  "Share code": {
    short: "A short code that replays your exact run on the same card, so someone else can see your scoreboard.",
    long: "It stores your moves, not your results, and the engine replays them to the cent. Nothing is uploaded; the code is the whole record."
  },
  "Blind card": {
    short: "A real IPO from 2019 to 2021 with the company's name hidden, prices indexed to 100 and dates shown as day numbers.",
    long: "You play five years of trading days without knowing the company, so hindsight cannot help. The company is revealed when the card ends."
  },
  "Live card": {
    short: "The SpaceX card: named, starting at its June 2026 IPO and growing by one trading day each night.",
    long: "It is short, so its numbers are not comparable with five-year cards. Only the Early engineer seat can play it: the founder's shares stay locked until June 2027."
  },
  "Reveal": {
    short: "At the end of a blind card the certificate flips to show which company it was.",
    long: "The reveal adds the company's name, ticker, dates and a short note on what happened to it."
  },
  "Debrief": {
    short: "Short paragraphs on the scoreboard that explain what the stock did, what each of your tools did, and how you compare with the rivals.",
    long: "Every number in it comes from your run. It is the best place to see which choices cost or saved you money."
  },
  "The Holder": {
    short: "A rival that never sells except what spending and the house need. No hedges, no loans.",
    long: "It shows what doing almost nothing would have produced. It wins when the stock soars and loses most when it falls."
  },
  "The Seller": {
    short: "A rival that sells every released share at the first open window and runs a 10% monthly plan through blackouts.",
    long: "It puts cash above a year of spending into the index fund each month. It shows what diversifying as fast as the rules allow would have produced, tax and all."
  },
  "The Playbook": {
    short: "A rival that, at each release, sells a third, collars a third and holds a third, and later runs a 5% monthly plan.",
    long: "It is a middle path built for the game, not any bank's stated advice. While its plan runs it cannot open new collars, so later releases are split between selling and holding."
  },
  "Seals": {
    short: "The game's twelve achievements, each tied to a lesson. They are saved in this browser.",
    long: "None reward borrowing or a forced sale. The Seals drawer in the rail lists every one and how to earn it."
  },
  "Family spending": {
    short: "Your family spends $2 million a year, taken as $166,667 on the first trading day of each month.",
    long: "It comes out of cash, then the index fund, then the credit line, then the overdraft. If you never sell anything, your $3 million of starting cash lasts about a year and a half."
  },
  "The house": {
    short: "At month 18 of a five-year card, $10 million is due for the family's house, and the clock stops until you choose how to pay.",
    long: "You can pay from cash and the index fund, draw the credit line, or sell shares (only if a sale is allowed that day). You pick one of the three; the amount cannot be split. Each has a different tax and risk effect, set out in the guide's section on the house."
  }
});

// Aliases: lowercase -> canonical key.
const ALIASES = {
  "10b5-1": "10b5-1 plan",
  "plan": "10b5-1 plan",
  "cooling off": "Cooling-off",
  "cooling-off period": "Cooling-off",
  "collar": "Zero-cost collar",
  "zero cost collar": "Zero-cost collar",
  "puts": "Put",
  "calls": "Call",
  "iv": "Implied volatility",
  "sblo": "Securities-based line of credit",
  "sbloc": "Securities-based line of credit",
  "line of credit": "Securities-based line of credit",
  "credit line": "Securities-based line of credit",
  "ltv": "Loan-to-value",
  "margin call": "Maintenance call",
  "call (maintenance)": "Maintenance call",
  "sharpe": "Sharpe ratio",
  "drawdown": "Max drawdown",
  "xirr": "IRR",
  "cost basis": "Basis",
  "ltcg": "Long-term capital gains",
  "capital gains": "Long-term capital gains",
  "window": "Trading window",
  "locked up": "Lockup",
  "tranches": "Tranche",
  "affiliates": "Affiliate",
  "section 1259": "Constructive sale"
};

const INDEX = new Map();
for (const key of Object.keys(GLOSSARY)) INDEX.set(key.toLowerCase(), key);
for (const [alias, key] of Object.entries(ALIASES)) INDEX.set(alias.toLowerCase(), key);

export function lookup(name) {
  if (name == null) return null;
  const key = INDEX.get(String(name).trim().toLowerCase());
  return key ? { key, ...GLOSSARY[key] } : null;
}

export function glossaryKeys() {
  return Object.keys(GLOSSARY).sort((a, b) => a.localeCompare(b, "en", { sensitivity: "base" }));
}

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

let uid = 0;

/** HTML string for a hoverable, focusable term. `label` overrides the visible text. */
export function term(name, label) {
  const hit = lookup(name);
  const text = label == null ? String(name) : String(label);
  if (!hit) return esc(text);
  const id = `ff-tip-${++uid}`;
  return (
    `<span class="ff-term" tabindex="0" data-term="${esc(hit.key)}" aria-describedby="${id}">` +
    `${esc(text)}<span class="ff-tip" role="tooltip" id="${id}">${esc(hit.short)}</span></span>`
  );
}

/** Same as term(), as a DOM element. */
export function termEl(name, label) {
  const tpl = document.createElement("template");
  tpl.innerHTML = term(name, label);
  return tpl.content.firstElementChild || document.createTextNode(String(label == null ? name : label));
}

// Keep tooltips on screen, and let Escape dismiss them (WCAG 1.4.13). Runs once per page load.
function placeTip(termEl_) {
  const tip = termEl_.querySelector(":scope > .ff-tip");
  if (!tip) return;
  termEl_.style.setProperty("--tip-shift", "0px");
  const r = tip.getBoundingClientRect();
  const vw = document.documentElement.clientWidth || window.innerWidth;
  let shift = 0;
  if (r.right > vw - 8) shift = vw - 8 - r.right;
  if (r.left + shift < 8) shift = 8 - r.left;
  termEl_.style.setProperty("--tip-shift", `${Math.round(shift)}px`);
}

if (typeof document !== "undefined" && !globalThis.__ffGlossaryBound) {
  globalThis.__ffGlossaryBound = true;
  const onShow = (e) => {
    const t = e.target && e.target.closest ? e.target.closest(".ff-term") : null;
    if (t) { t.classList.remove("ff-term-dismissed"); placeTip(t); }
  };
  document.addEventListener("pointerover", onShow);
  document.addEventListener("focusin", onShow);
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const t = document.activeElement && document.activeElement.closest ? document.activeElement.closest(".ff-term") : null;
    if (t) t.classList.add("ff-term-dismissed");
    else document.querySelectorAll(".ff-term:hover").forEach((n) => n.classList.add("ff-term-dismissed"));
  });
}
