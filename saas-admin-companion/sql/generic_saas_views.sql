-- Generic SaaS Governed Views for Pylar AI
-- Useful for React/Node.js apps using Postgres or MySQL

-- 1. Daily Active Users (Trend)
-- Shows activity trends without exposing WHO is active
CREATE OR REPLACE VIEW view_daily_active_users AS
SELECT
    DATE(last_login_at) as login_date,
    COUNT(DISTINCT user_id) as active_user_count
FROM users
WHERE last_login_at >= DATE_SUB(NOW(), INTERVAL 30 DAY) -- MySQL syntax (use NOW() - INTERVAL '30 days' for Postgres)
GROUP BY DATE(last_login_at)
ORDER BY login_date DESC;

-- 2. Safe Error Log Summary
-- Groups errors by type/message so AI can debug without seeing specific user IDs involved
CREATE OR REPLACE VIEW view_safe_error_logs AS
SELECT
    error_code,
    SUBSTRING(error_message, 1, 100) as error_summary, -- Truncate to avoid leaking PII in long stack traces
    COUNT(*) as frequency,
    MAX(created_at) as last_seen_at
FROM app_logs
WHERE level = 'ERROR'
GROUP BY error_code, SUBSTRING(error_message, 1, 100)
ORDER BY last_seen_at DESC;
