const puppeteer = require("puppeteer-core");
const fs = require("fs");

async function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function run() {
  const cookies = JSON.parse(fs.readFileSync("cookies.json"));

  const browser = await puppeteer.launch({
    headless: false,
    executablePath:
      "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    args: ["--no-sandbox", "--window-size=1200,800"],
  });

  const page = await browser.newPage();
  await page.setCookie(...cookies);

  await page.goto("https://x.com/home", { waitUntil: "networkidle2" });

  // Tweet kutusuna tıkla
  await page.waitForSelector('div[aria-label="Post metni"]');
  await page.click('div[aria-label="Post metni"]');

  await delay(500);

  // Tweet yaz
  await page.keyboard.type("Cookie yöntemi ile otomatik tweet atıldı! 🚀");

  await delay(500);

  // Tweet butonu
  await page.waitForSelector('div[data-testid="tweetButtonInline"]');
  await page.click('div[data-testid="tweetButtonInline"]');

  await delay(2000);
  await browser.close();
}

run();
