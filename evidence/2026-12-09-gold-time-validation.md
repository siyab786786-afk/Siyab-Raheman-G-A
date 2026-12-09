# SRBMPR™ — Gold Time Validation | Public Evidence Exhibit 001

**09 December 2026 | Bybit XAUUSDT linear perpetual | UTC | USDT**

This extract shows two exact hourly price repeats, two completed daily candles, and the scope of the historical count. It does not include the SRBMPR research engine or private methodology.

## 1. Why these times were given

They are boundaries of the requested UTC reporting windows, not times inferred from price patterns. The weekly windows start on Monday. Dubai and India are display conversions of the same instants. The December 2026 and 2026 annual windows share a boundary. Actual future closing prices remain pending. XAUUSDT is perpetual; the reporting boundaries are not contract expiry dates.

## 2. What repeated in the archived candles

Recounted from archived Bybit candles, frozen at **8 December 2026 11:00 UTC**:

| Interval | Completed candle starts covered (UTC) | Consecutive pairs | Prior High within next range | Prior Low within next range | Prior High equal to any next OHLC field | Prior Low equal to any next OHLC field |
|---|---|---:|---:|---:|---:|---:|
| 1 hour | 5 Aug 11:00 to 8 Dec 10:00 | 2,999 | 1,414 | 1,452 | 74 | 55 |
| 4 hour | 24 Jun 20:00 to 8 Dec 04:00 | 998 | 467 | 468 | 11 | 3 |
| Daily | 11 Aug to 7 Dec (00:00 starts) | 118 | 54 | 67 | 0 | 0 |

A range match is not an exact quote match. An OHLC match is not evidence that every movement repeated, not an order fill, and not proof of a future price. These are same-exchange historical counts, not independent validation of the proprietary research framework.

## 3. Check the witness candles yourself

| Candle start (UTC) | Interval | Open | High | Low | Close |
|---|---|---:|---:|---:|---:|
| 06 Dec 2026 05:00 | 1h | 3793.40 | **3794.11** | 3792.77 | 3794.11 |
| 06 Dec 2026 06:00 | 1h | **3794.11** | 3794.76 | 3793.59 | 3794.27 |
| 01 Dec 2026 17:00 | 1h | 3617.17 | 3620.54 | **3604.14** | 3604.14 |
| 01 Dec 2026 18:00 | 1h | **3604.14** | 3617.42 | 3602.90 | 3614.34 |
| 07 Dec 2026 00:00 | D | 3815.89 | 3828.45 | 3750.64 | 3781.94 |
| 08 Dec 2026 00:00 | D | 3781.94 | 3804.91 | 3755.74 | 3757.31 |

1. Open the exchange query for the pair you want to check: [06 Dec hourly High → Open](https://api.bybit.com/v5/market/kline?category=linear&symbol=XAUUSDT&interval=60&start=1796533200000&end=1796540399999&limit=2), [01 Dec hourly Low → Open](https://api.bybit.com/v5/market/kline?category=linear&symbol=XAUUSDT&interval=60&start=1796144400000&end=1796151599999&limit=2), or [07–08 Dec daily candles](https://api.bybit.com/v5/market/kline?category=linear&symbol=XAUUSDT&interval=D&start=1796601600000&end=1796774399999&limit=2). The Bybit API is subject to exchange and region access rules.
2. Match the UTC start and the four OHLC values. The first timestamp identifies the candle start, not the exact trade time of its high or low. An exact trade time or transaction ID is **unresolved** without the relevant raw trade record.
3. For the full count, request the interval and UTC span in the table (page historical API results as needed). Sort by start time, compare completed adjacent pairs only, and count equality to the next candle's Open, High, Low, or Close once per prior extreme. Keep range matches separate. [Bybit field definitions and pagination parameters](https://bybit-exchange.github.io/docs/v5/market/kline).

**Who validates the validator?** Use the same instrument, time window, and source. If your result differs, identify the first source row or field where it diverges.

Siyab Raheman | SRBMPR™ — The Market News
