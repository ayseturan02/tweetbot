const puppeteer = require("puppeteer-core");

async function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function sendTweet() {
  const browser = await puppeteer.launch({
    headless: false,
    executablePath:
      "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    args: [
      "--no-sandbox",
      "--disable-infobars",
      "--disable-blink-features=AutomationControlled",
      "--window-size=1200,800",
      "--user-agent=Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    ],
  });

  const page = await browser.newPage();
  await page.goto("https://x.com/login", {
    waitUntil: "networkidle2",
    timeout: 60000,
  });

  // 1) Login popup içindeki inputu yakala
  const loginInputSelector = 'input[autocomplete="username"]';

  await page.waitForSelector(loginInputSelector, { timeout: 30000 });
  await page.type(loginInputSelector, "ayse0025turan@gmail.com");
  await delay(1000);

  // 2) İleri butonuna bas
  await page.click('div[role="button"] span:contains("İleri")').catch(() => {});
  await delay(3000);

  // 3) Şifre alanı
  const passwordSelector = 'input[name="password"]';

  await page.waitForSelector(passwordSelector, { timeout: 30000 });
  await page.type(passwordSelector, "At.13714375");
  await delay(500);

  await page.keyboard.press("Enter");
  await delay(5000);

  // 4) Tweet alanı
  await page.waitForSelector('div[aria-label="Post text"]', { timeout: 40000 });
  await page.click('div[aria-label="Post text"]');
  await delay(1000);

  await page.keyboard.type("Bu tweet otomatik gönderildi! 🚀");
  await delay(1000);

  // 5) Tweet butonuna bas
  await page.waitForSelector('div[data-testid="tweetButtonInline"]', {
    timeout: 40000,
  });
  await page.click('div[data-testid="tweetButtonInline"]');

  await delay(3000);
  await browser.close();
}

sendTweet();
