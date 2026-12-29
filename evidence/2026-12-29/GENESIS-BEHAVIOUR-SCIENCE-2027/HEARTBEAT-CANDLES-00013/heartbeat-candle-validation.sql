WITH b AS (
SELECT record, CAST(t_ms / :width AS INTEGER) * :width AS start_ms, serial,t_ms,rr_ms
FROM events
), r AS (
SELECT *,ROW_NUMBER() OVER(PARTITION BY record,start_ms ORDER BY CASE WHEN rr_ms IS NULL THEN 1 ELSE 0 END, t_ms,serial) AS first_valid,
ROW_NUMBER() OVER(PARTITION BY record,start_ms ORDER BY CASE WHEN rr_ms IS NULL THEN 1 ELSE 0 END, t_ms DESC,serial DESC) AS last_valid
FROM b
)
SELECT record,start_ms,COUNT(*) AS beat_count,COUNT(rr_ms) AS rr_count,
MIN(serial) AS first_event,MAX(serial) AS last_event,
MIN(t_ms) AS first_event_ms,MAX(t_ms) AS last_event_ms,
MAX(CASE WHEN first_valid=1 THEN rr_ms END) AS open_rr_ms,
MAX(rr_ms) AS high_rr_ms,MIN(rr_ms) AS low_rr_ms,
MAX(CASE WHEN last_valid=1 THEN rr_ms END) AS close_rr_ms
FROM r GROUP BY record,start_ms ORDER BY record,start_ms;