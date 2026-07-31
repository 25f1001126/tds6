const { chromium } = require("playwright");

const seeds = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  let grandTotal = 0;

  for (const seed of seeds) {
    const url = `https://sanand0.github.io/tdsdata/js_table/?seed=${seed}`;
    await page.goto(url, { waitUntil: "networkidle" });

    const cellTexts = await page.$$eval("table td, table th", (cells) =>
      cells.map((c) => c.textContent.trim())
    );

    let seedTotal = 0;
    for (const text of cellTexts) {
      const cleaned = text.replace(/,/g, "");
      const num = Number(cleaned);
      if (cleaned !== "" && !Number.isNaN(num)) {
        seedTotal += num;
      }
    }

    console.log(`Seed ${seed}: sum = ${seedTotal}`);
    grandTotal += seedTotal;
  }

  console.log(`GRAND TOTAL across all seeds: ${grandTotal}`);

  await browser.close();
})();
