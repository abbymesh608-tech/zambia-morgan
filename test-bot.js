require('dotenv').config();
const dns = require('dns');

// FORCE NODE.JS TO USE IPV4 (Fixes the silent network bug on Windows)
dns.setDefaultResultOrder('ipv4first');

const token = process.env.TELEGRAM_BOT_TOKEN;
console.log("Using Token:", token ? token.substring(0, 10) + "..." : "MISSING");

async function run() {
    console.log("Deleting webhook...");
    await fetch(`https://api.telegram.org/bot${token}/deleteWebhook?drop_pending_updates=true`);
    
    console.log("Waiting for you to send a message... (Send 'hello' to the bot NOW)");
    
    // Check every 2 seconds
    setInterval(async () => {
        try {
            const res = await fetch(`https://api.telegram.org/bot${token}/getUpdates`);
            const data = await res.json();
            
            if (data.result && data.result.length > 0) {
                console.log("✅ NODE.JS RECEIVED A MESSAGE!");
                console.log(JSON.stringify(data.result, null, 2));
            } else {
                process.stdout.write(".");
            }
        } catch (e) {
            console.log("\n❌ NETWORK ERROR:", e.message);
        }
    }, 2000);
}

run();