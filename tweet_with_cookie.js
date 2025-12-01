const puppeteer = require("puppeteer-core");
const fs = require("fs");

async function delay(ms) {
  return new Promise((res) => setTimeout(res, ms));
}

function getNextTweet() {
  const path = "tweets.txt";

  const tweets = fs
    .readFileSync(path, "utf8")
    .split("\n")
    .map((t) => t.trim())
    .filter((t) => t.length > 0);

  if (tweets.length === 0) {
    console.log("❌ tweets.txt dosyasında tweet kalmadı!");
    process.exit();
  }

  const nextTweet = tweets[0];

  // İlk tweet'i listeden sil → sıradaki kaldığı yerden devam etsin
  fs.writeFileSync(path, tweets.slice(1).join("\n"));

  return nextTweet;
}

async function tweet(message) {
  const cookies = JSON.parse(fs.readFileSync("cookies.json"));

  const browser = await puppeteer.launch({
    headless: false,
    executablePath:
      "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    args: [
      "--disable-blink-features=AutomationControlled",
      "--no-sandbox",
      "--window-size=1300,900",
    ],
  });

  const page = await browser.newPage();
  await page.setCookie(...cookies);

  await page.goto("https://x.com/home", {
    waitUntil: "networkidle2",
    timeout: 120000,
  });

  const editorSelector =
    "div.public-DraftEditor-content, div.public-DraftEditorPlaceholder-root, div.DraftEditor-root";

  await page.waitForSelector(editorSelector, { timeout: 90000 });
  await page.click(editorSelector);
  await delay(1500);

  await page.keyboard.type(message, { delay: 40 });
  await delay(1500);

  const tweetButtons = [
    'div[data-testid="tweetButtonInline"]',
    'button[data-testid="tweetButtonInline"]',
    'button[data-testid="tweetButton"]',
    'div[data-testid="tweetButton"]',
    'button[aria-label="Tweet"]',
  ];

  for (const selector of tweetButtons) {
    try {
      await page.waitForSelector(selector, { timeout: 4000 });
      await page.click(selector);
      console.log("✅ Tweet gönderildi:", message);
      break;
    } catch (_) {}
  }

  await delay(3000);
  await browser.close();
}

const next = getNextTweet();
tweet(next);
