const puppeteer = require("puppeteer-core");

async function delay(ms) {
  return new Promise((res) => setTimeout(res, ms));
}

async function saveCookies() {
  const browser = await puppeteer.launch({
    headless: false,
    executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    args: [
      "--disable-blink-features=AutomationControlled",
      "--no-sandbox",
      "--window-size=1300,900",
    ],
  });

  const page = await browser.newPage();
  await page.goto("https://x.com/login", {
    waitUntil: "networkidle2",
    timeout: 90000,
  });

  console.log("🔵 Giriş yap — giriş bittikten sonra ENTER'a bas");

  process.stdin.once("data", async () => {
    const cookies = await page.cookies();
    const fs = require("fs");
    fs.writeFileSync("cookies.json", JSON.stringify(cookies, null, 2));
    console.log("✅ Cookies kaydedildi → cookies.json");

    await browser.close();
    process.exit(0);
  });
}

saveCookies();
