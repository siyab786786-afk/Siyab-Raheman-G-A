SELECT record, COUNT(*) AS beat_count, COUNT(rr_ms) AS interval_count,
       MIN(elapsed_ms) AS first_ms, MAX(elapsed_ms) AS last_ms,
       MIN(rr_ms) AS shortest_interval_ms, MAX(rr_ms) AS longest_interval_ms,
       ROUND(AVG(rr_ms),3) AS mean_interval_ms
FROM beats GROUP BY record ORDER BY record;
-- per minute
SELECT record, CAST(elapsed_ms/60000 AS INTEGER) AS elapsed_minute,
       COUNT(*) AS beat_count
FROM beats GROUP BY record, elapsed_minute ORDER BY record, elapsed_minute;
-- gaps
WITH computed AS (
  SELECT record, event_id, rr_ms,
         elapsed_ms - LAG(elapsed_ms) OVER(PARTITION BY record ORDER BY event_id) AS computed_rr
  FROM beats
)
SELECT COUNT(*) AS total_markers, COUNT(rr_ms) AS recorded_intervals,
       SUM(CASE WHEN rr_ms IS NOT computed_rr THEN 1 ELSE 0 END) AS interval_mismatches,
       SUM(CASE WHEN rr_ms < 200 OR rr_ms > 1000 THEN 1 ELSE 0 END) AS flagged_source_intervals
FROM computed;
