# Overhead per bid: scope mix decides profitability before production starts

A bid-based business pays for estimating, sales, coordination, and billing on every bid it sends, win or lose. Those pre-production hours are roughly constant per bid regardless of job size: pricing a large window package and pricing a small shower enclosure walk through the same steps. What varies is what a win returns. This piece works out that arithmetic for one company, scope by scope, from its bid ledger: the fully loaded cost of an overhead hour, the hours a bid consumes, the bids a win requires, and the gross profit that remains after all of it.

The company is the subject of my [construction-erp-case-study](https://github.com/brandongourley/construction-erp-case-study). The bid ledger is the same one behind [bid-win-probability-backtest](https://github.com/brandongourley/bid-win-probability-backtest) and [gc-priority-analysis](https://github.com/brandongourley/gc-priority-analysis). Those pieces ask whether the history predicts the next bid and which customers deserve the next estimating hour. This one asks which product lines deserve it.

**Data vintage and anonymization.** Frozen snapshot. Win rates come from a trailing-24-month send cohort at the opportunity grain (one job scope priced to one or more GCs counts once), with outcomes as of the snapshot. Dollar amounts are uniformly rescaled by an undisclosed constant and rounded for display, margins are uniformly rescaled, and gross-profit figures stay in exact proportion to overhead figures, so every ratio and every sign in this piece is real. Hours per bid are operator estimates, not measurements, and get a sensitivity section below. All time references are relative.

## The inputs

**The overhead rate.** Total pre-production overhead cost (salaries for estimating, sales, coordination, and finance, plus rent, vehicles, insurance, and software) divided by total overhead hours gives a fully loaded rate of about **$69 per hour**. Every hour an overhead employee spends on anything costs that much, whether the bid wins or not. This is a company-wide average, not an activity-based allocation; the limitations section returns to that.

**Hours per bid, by scope** (estimates):

| Scope | Hours per bid |
|---|---|
| Commercial windows | 8 |
| Commercial showers | 8 |
| Storefront | 10 |
| Commercial mirrors | 6 |
| Single-family windows | 5 |
| Single-family showers | 5 |
| Single-family mirrors | 4 |

**Win rates, from the ledger.** An earlier internal version of this analysis applied one blended win rate to every scope. The ledger says the blended figure hides the whole spread: the cohort's blended count rate is 12.3%, but scope-level rates run from 8.2% to 31.3%. Both rates for each scope are below; the cost model uses the **count rate**, because a bid consumes roughly the same hours whether it is large or small, so the count of bids is what prices the effort.

| Scope | Bids | Wins | Count rate | Dollar rate | Median win (revenue) | Median GP per win | Total GP from wins |
|---|---|---|---|---|---|---|---|
| Commercial windows | 377 | 31 | 8.2% | 6.2% | $93K | $25,058 | $1.9M |
| Commercial showers | 115 | 13 | 11.3% | 12.5% | $108K | $44,977 | $633K |
| Storefront | 236 | 31 | 13.1% | 7.1% | $40K | $11,984 | $604K |
| Commercial mirrors | 261 | 25 | 9.6% | 10.7% | $26K | $9,540 | $323K |
| Single-family windows | 154 | 35 | 22.7% | 11.8% | $6K | $1,200 | $85K |
| Single-family showers | 16 | 5 | 31.3% | 5.7% | $999 | $312 | $3K |
| Single-family mirrors | 16 | 4 | 25.0% | 25.8% | $1K | $458 | $8K |

Two window notes. First, the cohort is 24 months rather than 12 because commercial awards lag sends by several months; a 12-month cohort leaves so many outcomes unresolved that the commercial windows rate reads 3.9% instead of 8.2%. Second, some recent sends in the 24-month cohort are still open and count as not won, so the rates are slightly conservative. The single-family program's history is shorter than the window, so its rows are effectively its full history.

## Cost to win one job

Cost per bid is hours times the rate. Bids to win one is the reciprocal of the count rate. Cost to win is their product: every losing bid a win has to carry.

| Scope | Hrs/bid | Cost/bid | Bids to win 1 | Cost to win | Median GP per win | GP remaining |
|---|---|---|---|---|---|---|
| Commercial windows | 8 | $552 | 12.2 | $6,718 | $25,058 | **$18,341** |
| Commercial showers | 8 | $552 | 8.8 | $4,886 | $44,977 | **$40,091** |
| Storefront | 10 | $690 | 7.6 | $5,256 | $11,984 | **$6,727** |
| Commercial mirrors | 6 | $414 | 10.4 | $4,325 | $9,540 | **$5,214** |
| Single-family windows | 5 | $345 | 4.4 | $1,519 | $1,200 | **-$319** |
| Single-family showers | 5 | $345 | 3.2 | $1,105 | $312 | **-$793** |
| Single-family mirrors | 4 | $276 | 4.0 | $1,105 | $458 | **-$647** |

"GP remaining" is what a median win has left for production, field supervision, installation coordination, warranty, and profit after pre-production overhead alone. Nothing in this table has touched a production cost yet.

Replacing the blended rate with scope-specific rates moves the conclusions in both directions. At the blended 12.3% rate, winning a commercial windows job appears to cost $4,507; at its actual 8.2% rate it costs $6,718. The single-family scopes convert far above the blended rate (22.7% for single-family windows), which cuts their cost to win, but their median GP per win is so small that the extra conversion barely helps: a median single-family windows win returns $1,200 against $1,519 of pre-production cost. High win rates cannot rescue small jobs from fixed overhead.

## Total invested against total returned

The same arithmetic across every bid in the cohort, not just the median win:

| Scope | Bids | Overhead invested | Wins | Total GP from wins | Net return |
|---|---|---|---|---|---|
| Commercial windows | 377 | $208K | 31 | $1.9M | **$1.7M** |
| Commercial showers | 115 | $64K | 13 | $633K | **$569K** |
| Storefront | 236 | $163K | 31 | $604K | **$441K** |
| Commercial mirrors | 261 | $108K | 25 | $323K | **$215K** |
| Single-family windows | 154 | $53K | 35 | $85K | **$32K** |
| Single-family showers | 16 | $6K | 5 | $3K | **-$3K** |
| Single-family mirrors | 16 | $4K | 4 | $8K | **$4K** |

![Median GP per win against total net return](charts/scatter.svg)

The two axes answer different questions. Per win, commercial showers return the most: fewer bids to a win and large GP when it lands. In total contribution, commercial windows dominate: the volume of opportunities is several times any other scope, so it earns more net return than every other scope combined. Storefront and commercial mirrors are profitable but an order of magnitude smaller. The three single-family scopes cluster at the origin: high win rates, small jobs, roughly break-even before production.

## Gross profit per overhead hour

The ranking metric this piece argues for is neither margin percent nor win rate. It is gross-profit dollars returned per overhead hour invested:

| Scope | GP per overhead hour |
|---|---|
| Commercial showers | $688 |
| Commercial windows | $645 |
| Storefront | $256 |
| Commercial mirrors | $206 |
| Single-family mirrors | $127 |
| Single-family windows | $110 |
| Single-family showers | $32 |

![GP per overhead hour by scope](charts/gp-per-hour.svg)

A scope below the $69 line cannot cover its own pre-production cost. The margin-percent habit points the other way: the small scopes here carry the highest margin percentages in the ledger and the lowest GP per hour. A $368K windows job at a 22% margin produces $83K of gross profit; a $37K mirror job at 31% produces $12K. They cost roughly the same overhead to pursue.

## Material-only work

Turnkey scopes carry coordination, field supervision, and rework risk after the win. Supply-only work does not. A ledger comparison of one representative supply-only order against a typical turnkey mirror job:

| | Material-only (supply) | Turnkey mirror |
|---|---|---|
| Gross profit | $25,778 | $7,620 |
| Estimating hours | 1 | 6 |
| Sales hours | 3 | 2 |
| Coordination hours | 0 | 5+ |
| Field supervision hours | 0 | 5+ |
| Billing and finance hours | 2 | 3 |
| Rework and callbacks | none | frequent |
| Total overhead hours | ~6 | 20+ |
| Overhead cost | ~$414 | ~$1,381 |
| **GP after overhead** | **$25,363** | **$6,239** |

The ledger's material-only cohort is thin (20 bids, 6 wins), so treat its 30.0% count rate and 49.3% dollar rate as indicative rather than precise. The structural point does not depend on the sample: with no installation there is no field overhead and no rework tail, so nearly all of the gross profit survives. On this model the product does not matter; the only question is whether the GP dollars clear the overhead the order consumes.

## A decision rule: minimum GP dollars per job

The cost-to-win table implies a floor. If a scope's pre-production cost to win is C, any job whose GP is below C loses money before production begins, and a healthy floor sits well above C to leave room for production overhead. As a rule of thumb from these numbers: turnkey commercial work wants a GP minimum around 1.5 times its cost to win (roughly $10K for the windows profile here), single-family turnkey work a smaller absolute floor, and supply-only work a floor of a few multiples of its per-order overhead ($414 to $829 here, so a floor near $2K). For production-builder master agreements that award a volume of homes per year, the floor applies to the annual GP of the relationship rather than to each house, with very small purchase orders inside the relationship still scrutinized.

A floor like this prices the company out of small work on purpose. A declined job below the floor is not a lost opportunity; it is overhead saved from earning less than it costs.

## Sensitivity: do the conclusions survive the hours estimates?

Hours per bid are the softest input in the model, so every scope's hours are swept from half to one and a half times the estimate. Two readouts per scope: GP remaining on a median win, and GP per overhead hour.

| Scope | GP left, 0.5x hrs | 1.0x | 1.5x | GP/hr, 0.5x hrs | 1.0x | 1.5x |
|---|---|---|---|---|---|---|
| Commercial windows | $21,700 | $18,341 | $14,982 | $1,290 | $645 | $430 |
| Commercial showers | $42,534 | $40,091 | $37,648 | $1,375 | $688 | $458 |
| Storefront | $9,356 | $6,727 | $4,099 | $512 | $256 | $171 |
| Commercial mirrors | $7,377 | $5,214 | $3,052 | $413 | $206 | $138 |
| Single-family windows | $441 | -$319 | -$1,078 | $221 | $110 | $74 |
| Single-family showers | -$240 | -$793 | -$1,345 | $65 | $32 | $22 |
| Single-family mirrors | -$95 | -$647 | -$1,200 | $253 | $127 | $84 |

What survives and what does not:

- Commercial windows, Commercial showers, Storefront, Commercial mirrors stay positive across the whole band. The commercial conclusions do not depend on the hours estimates.
- Single-family showers, Single-family mirrors stay negative across the whole band: even at half the estimated hours, a median win does not cover its pre-production cost.
- Single-family windows flips sign inside the band. The break-even verdict on the smallest turnkey scopes is inside the error bars of the hours estimates, and measuring actual hours is what would settle it.
- On GP per hour, the top two commercial scopes swap places within the band (each leads if its own hours land low), and the middle pair can interleave. The tier structure does not: at every point in the band, the worst case of the two commercial majors ($430/hr) stays above the best case of any single-family scope ($253/hr).

## Limitations

- **Hours per bid are estimates, not measurements.** The sensitivity band above is the honest bound on everything derived from them. Time tracking on estimating and coordination would replace this section with data.
- **Pre-production only.** No production labor, field supervision, warranty, or rework appears here. The scopes with the weakest pre-production economics also carry heavier production problem loads in this ledger's experience, so including production costs would widen the gaps, not close them.
- **GP figures come from bid data, not job costing.** Total GP from wins uses each winning bid's margin at award, not the margin the job finally produced.
- **The overhead rate is a company-wide average.** Activity-based costing would price an estimating hour and a billing hour differently, and would likely charge complex scopes more per hour, not less.
- **One company, one trade, one window.** The structure (constant cost per bid, wildly variable return per bid) is general to bid-based businesses; the specific rates and rankings are not.
- **Open bids in the cohort count as not won**, which understates rates slightly, and the single-family program is younger than the 24-month window.

## Reproduce

```
node src/overhead.mjs         # every table above, from data/scope_metrics.csv
node src/overhead.mjs 0.5     # the sensitivity band's low end (try 1.5 for the high end)
```

No dependencies; Node >= 18. `data/scope_metrics.csv` is the scope-level dataset (data dictionary in the header of `src/overhead.mjs`). Dollar columns are uniformly rescaled; ratios and signs are exact. The raw bid rows and the scaling constants stay private.

---

*Part of a set on a production construction ERP: [the system itself](https://github.com/brandongourley/construction-erp-case-study), [a walk-forward backtest of its win-probability model](https://github.com/brandongourley/bid-win-probability-backtest), and [a customer-grading analysis of the same bid ledger](https://github.com/brandongourley/gc-priority-analysis).*
