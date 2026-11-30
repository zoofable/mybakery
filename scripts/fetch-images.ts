import fs from "fs";
import path from "path";

const envPath = path.join(__dirname, "..", ".env.local");
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, "utf-8").split("\n")) {
    const match = line.match(/^([^#=]+)=(.*)$/);
    if (match) process.env[match[1].trim()] = match[2].trim();
  }
}

const ACCESS_KEY = process.env.UNSPLASH_ACCESS_KEY;
if (!ACCESS_KEY) {
  console.error("Missing UNSPLASH_ACCESS_KEY in environment. Add it to .env.local");
  process.exit(1);
}

const PRODUCTS_PATH = path.join(__dirname, "..", "src", "data", "products.ts");

const searchQueries: Record<string, string> = {
  "cake-strawberry-cloud": "strawberry cake pink",
  "cake-vanilla-bean-dream": "vanilla cake cream",
  "cake-peach-melba": "peach cake dessert",
  "cake-choco-blush": "chocolate cake drip",
  "cupcake-vanilla-swirl": "vanilla cupcake frosting",
  "cupcake-strawberry-kiss": "strawberry cupcake pink",
  "cupcake-peach-fizz": "peach cupcake",
  "cupcake-red-velvet": "red velvet cupcake",
  "cookie-vanilla-heart": "heart shaped cookies",
  "cookie-pink-macaron": "pink macarons",
  "cookie-choco-chip": "chocolate chip cookies",
  "cookie-honeybun-shortbread": "shortbread cookies",
  "ice-strawberry-swirl": "strawberry ice cream",
  "ice-vanilla-bean": "vanilla ice cream scoop",
  "ice-peach-sorbet": "peach sorbet",
  "pastry-cream-puff": "cream puffs pastry",
  "pastry-strawberry-tart": "strawberry tart",
  "pastry-peach-danish": "peach danish pastry",
};

async function fetchPhoto(query: string): Promise<string | null> {
  const url = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&per_page=3&orientation=squarish`;
  const res = await fetch(url, {
    headers: { Authorization: `Client-ID ${ACCESS_KEY}` },
  });

  if (!res.ok) {
    console.error(`  Unsplash API error ${res.status}: ${await res.text()}`);
    return null;
  }

  const data = await res.json();
  if (!data.results || data.results.length === 0) {
    console.error(`  No results for "${query}"`);
    return null;
  }

  return data.results[0].urls.regular;
}

function sleep(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

async function main() {
  console.log("Reading products.ts...");
  let source = fs.readFileSync(PRODUCTS_PATH, "utf-8");

  const ids = Object.keys(searchQueries);
  console.log(`Fetching images for ${ids.length} products from Unsplash...\n`);

  let updated = 0;
  for (const id of ids) {
    const query = searchQueries[id];
    console.log(`[${id}] Searching: "${query}"`);

    const photoUrl = await fetchPhoto(query);
    if (!photoUrl) {
      console.log(`  SKIPPED — keeping placeholder\n`);
      await sleep(1000);
      continue;
    }

    const regex = new RegExp(
      `(id:\\s*"${id}"[\\s\\S]*?image:\\s*)"[^"]*"`,
    );

    if (regex.test(source)) {
      source = source.replace(regex, `$1"${photoUrl}"`);
      console.log(`  Done\n`);
      updated++;
    } else {
      console.log(`  WARNING: Could not find image field for ${id}\n`);
    }

    await sleep(1000);
  }

  fs.writeFileSync(PRODUCTS_PATH, source, "utf-8");
  console.log(`Done! Updated ${updated}/${ids.length} product images.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
