SELECT
  blob1 AS bot,
  blob2 AS path,
  blob4 AS country,
  SUM(_sample_interval) AS requests
FROM sofia_bot_traffic
WHERE
  timestamp >= NOW() - INTERVAL '7' DAY
GROUP BY
  bot,
  path,
  country
ORDER BY
  requests DESC
LIMIT 100
