# SRBMPR 00013 — Heartbeat Candle Measurements

Actual source R-wave relative timestamps and R-R intervals are aggregated into mathematical OHLC candles at 1 ms, 1 s, 5 s, 10 s, 1 min, 2 min, 3 min and 5 min. Python and independent SQLite aggregation verify 5,189 occupied bins. Seven empty 1-second bins are stored with null values. SHA-256 chains cover all 5,196 stored rows. Sparse 1ms data represent 3,191 occupied bins; absent event slots are not synthetic beats.

The original recording scope is five independent five-minute fetal ECG records during labour. Each timeframe contains the same 3,191 original markers and 3,186 measured intervals. These are aggregate observations, not physiological transfer or proof of a universal clinical clock.

Source: PhysioNet Abdominal and Direct Fetal ECG Database (adfecgdb v1.0.0), DOI 10.13026/C2RP4B, https://physionet.org/content/adfecgdb/1.0.0/ . Jezewski et al. 2012, DOI 10.1515/bmt-2011-0130. Open Data Commons Attribution v1.0.

Raziya Raheman — Co-Founder, Time Researcher & Genesis Project Originator  
Siyab Raheman — Creator & Framework Developer
