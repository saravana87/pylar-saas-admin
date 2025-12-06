import dotenv from 'dotenv';
dotenv.config();

/**
 * SaaS Admin Companion - Client
 * 
 * This script simulates the "Companion" asking questions to the Pylar AI layer.
 * In a real scenario, this would use the official MCP SDK to connect to your Pylar URL.
 * Since we are in a demo environment without a live Pylar instance, we simulate the responses
 * based on the SQL views we defined.
 */

interface PylarTool {
    name: string;
    description: string;
    execute: (args: any) => Promise<any>;
}

// SIMULATON: These simulates the MCP tools Pylar would generate from your SQL views
const availableTools: PylarTool[] = [
    {
        name: 'get_wp_health',
        description: 'Get current WordPress system status (posts, pending comments)',
        execute: async () => ({
            published_posts: 124,
            draft_posts: 3,
            pending_comments: 5, // Alert!
            total_users: 12,
            status: 'HEALTHY'
        })
    },
    {
        name: 'get_recent_errors',
        description: 'Get recent distinct application errors from the last 24h',
        execute: async () => ([
            { error_code: '500', error_summary: 'Connection timeout in payment gateway', frequency: 2, last_seen: '10 mins ago' },
            { error_code: '404', error_summary: 'Missing asset /images/logo.png', frequency: 15, last_seen: '1 min ago' }
        ])
    }
];

async function runAgent(userQuestion: string) {
    console.log(`\n🤖 User asks: "${userQuestion}"`);
    console.log(`... Connecting to Pylar MCP Layer ...`);

    // Simple keyword matching to simulate LLM tool selection
    if (userQuestion.toLowerCase().includes('status') || userQuestion.toLowerCase().includes('health')) {
        console.log(`... Agent selected tool: [get_wp_health] ...`);
        const result = await availableTools[0].execute({});
        console.log(`\n✅ Companion Report:\n`);
        console.log(`Your WordPress site is ${result.status}.`);
        console.log(`- You have ${result.pending_comments} comments waiting for approval.`);
        console.log(`- Total Published: ${result.published_posts} posts.`);
    }

    else if (userQuestion.toLowerCase().includes('error') || userQuestion.toLowerCase().includes('bug')) {
        console.log(`... Agent selected tool: [get_recent_errors] ...`);
        const result = await availableTools[1].execute({});
        console.log(`\n🚨 Companion Alert:\n`);
        console.log(`I found ${result.length} active error patterns in the logs.`);
        console.log(`1. Critical: ${result[0].error_summary} (Happened ${result[0].frequency} times)`);
        console.log(`2. Minor: ${result[1].error_summary}`);
    } else {
        console.log("I'm not sure how to answer that with the current governed views.");
    }
}

// Run the demo
(async () => {
    console.log("--- SaaS Admin Companion (Pylar Demo) ---");

    // Scenario 1: Morning Check
    await runAgent("What is the system status today?");

    // Scenario 2: Debugging
    await runAgent("Show me recent errors.");
})();
