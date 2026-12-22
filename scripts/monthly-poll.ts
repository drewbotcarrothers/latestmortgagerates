import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';
import { envFlag, postToX, redactSecrets } from './x-client.ts';

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));

interface RawRate {
  lender_name: string;
  rate: number;
  rate_type: string;
  term_months: number;
}

function loadRates(): RawRate[] {
  const dataPath = path.join(SCRIPT_DIR, '..', 'data', 'rates.json');
  console.log(`📂 Loading rates from: ${dataPath}`);
  
  if (!fs.existsSync(dataPath)) {
    console.error(`❌ Rates file not found at ${dataPath}`);
    process.exit(1);
  }
  
  const data = fs.readFileSync(dataPath, 'utf8');
  const parsed = JSON.parse(data);
  const rates = Array.isArray(parsed) ? parsed : parsed.rates;
  
  console.log(`📈 Loaded ${rates.length} rates`);
  return rates;
}

function getBest5YearFixed(rates: RawRate[]): number | null {
  const fixed5Year = rates.filter(r => 
    r.rate_type === 'fixed' && r.term_months === 60
  );
  
  if (fixed5Year.length === 0) return null;
  
  fixed5Year.sort((a, b) => a.rate - b.rate);
  return fixed5Year[0].rate;
}

async function postMonthlyPoll() {
  try {
    // Load rates to get today's best rate
    const rates = loadRates();
    const bestRate = getBest5YearFixed(rates);
    
    const currentDate = new Date().toLocaleDateString('en-CA', { 
      month: 'short', 
      year: 'numeric' 
    });

    // Create poll text
    let pollText = `📊 Monthly Rate Check - ${currentDate}\n\n`;
    pollText += `What mortgage rate are you currently paying?\n\n`;
    
    if (bestRate) {
      pollText += `💡 Best 5-year fixed available: ${bestRate.toFixed(2)}%`;
    }

    console.log(`📝 Poll text (${pollText.length} chars):`);
    console.log(pollText);

    // Post poll - Twitter polls support 2-4 options, 25 chars max each
    await postToX({
      text: pollText,
      imageRef: process.env.IMAGE || process.env.IMAGE_PATH || process.env.IMAGE_URL,
      dryRun: envFlag('DRY_RUN'),
      poll: {
        options: [
          'Under 4%',
          '4% to 5%',
          '5% to 6%',
          'Over 6% 😬'
        ],
        duration_minutes: 7 * 24 * 60 // 7 days
      }
    });

  } catch (error) {
    console.error('❌ Error posting poll:', redactSecrets(error));
    process.exit(1);
  }
}

function isExecutedDirectly(): boolean {
  const entry = process.argv[1];
  if (!entry) return false;
  const thisFile = fileURLToPath(import.meta.url);
  return path.resolve(entry) === thisFile || /^monthly-poll\.(ts|js|mts|cts)$/.test(path.basename(entry));
}

// Run if called directly
if (isExecutedDirectly()) {
  postMonthlyPoll();
}

export { postMonthlyPoll };
