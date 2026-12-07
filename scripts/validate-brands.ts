import { validateAllBrandPacks } from '../src/brands/index.js';

function main(): void {
  const results = validateAllBrandPacks();
  const failed = results.filter((entry) => !entry.ok);

  for (const entry of results) {
    const { inkPrimaryOnCanvas, inkPrimaryOnSurface, inkSecondaryOnCanvas } =
      entry.contrast.ratios;
    const status = entry.ok ? 'PASS' : 'FAIL';
    console.log(
      `[${status}] ${entry.id} | contrast primary/canvas=${inkPrimaryOnCanvas}:1 primary/surface=${inkPrimaryOnSurface}:1 secondary/canvas=${inkSecondaryOnCanvas}:1`,
    );
    for (const err of entry.errors) {
      console.error(`  - ${err}`);
    }
  }

  if (failed.length > 0) {
    process.exit(1);
  }

  console.log(`Brand Pack validation PASSED (${results.length} packs verified).`);
}

main();
