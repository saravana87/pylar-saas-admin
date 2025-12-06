-- WordPress Governed Views for Pylar AI
-- These views expose safe, aggregated data for AI agents while hiding sensitive columns like user_pass or user_email.

-- 1. System Health Monitor
-- Helper view to see overall content stats without seeing content itself.
CREATE OR REPLACE VIEW view_wp_health_monitor AS
SELECT
    (SELECT COUNT(*) FROM wp_posts WHERE post_status = 'publish') as published_posts,
    (SELECT COUNT(*) FROM wp_posts WHERE post_status = 'draft') as draft_posts,
    (SELECT COUNT(*) FROM wp_comments WHERE comment_approved = '0') as pending_comments,
    (SELECT COUNT(*) FROM wp_users) as total_users,
    NOW() as report_generated_at;

-- 2. Recent Activity Log
-- Shows who did what recently, but masks the user's email and sensitive info.
CREATE OR REPLACE VIEW view_wp_recent_activity AS
SELECT
    p.ID as post_id,
    SUBSTRING(p.post_title, 1, 30) as title_snippet, -- Only show first 30 chars
    p.post_status,
    p.post_modified,
    u.display_name as author_name -- SAFE: Display name is public, unlike user_login/user_email
FROM wp_posts p
JOIN wp_users u ON p.post_author = u.ID
WHERE p.post_type = 'post'
ORDER BY p.post_modified DESC
LIMIT 10;
