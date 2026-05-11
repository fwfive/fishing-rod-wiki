import { readFileSync } from "fs";
import { resolve } from "path";
import type { Rod, Brand } from "../src/types/rod";

const rodsPath = resolve(__dirname, "../src/data/rods/rods.json");
const brandsPath = resolve(__dirname, "../src/data/rods/brands.json");

const rods: Rod[] = JSON.parse(readFileSync(rodsPath, "utf-8"));
const brands: Brand[] = JSON.parse(readFileSync(brandsPath, "utf-8"));

let errors = 0;

function error(msg: string) {
  console.error(`❌ ${msg}`);
  errors++;
}

function info(msg: string) {
  console.log(`✅ ${msg}`);
}

// 校验品牌列表
const brandIds = new Set(brands.map((b) => b.id));
info(`品牌数量: ${brands.length}`);

// 校验鱼竿数据
info(`鱼竿数量: ${rods.length}`);

const rodIds = new Set<string>();

for (const rod of rods) {
  if (!rod.id) error(`缺少 id`);
  if (rodIds.has(rod.id)) error(`重复 id: ${rod.id}`);
  rodIds.add(rod.id);

  if (!rod.brand) error(`${rod.id}: 缺少 brand`);
  if (!rod.brandId) error(`${rod.id}: 缺少 brandId`);
  if (!brandIds.has(rod.brandId)) error(`${rod.id}: brandId "${rod.brandId}" 不在品牌列表中`);
  if (!rod.series) error(`${rod.id}: 缺少 series`);
  if (!rod.action) error(`${rod.id}: 缺少 action`);
  if (!rod.hardness) error(`${rod.id}: 缺少 hardness`);
  if (!rod.material) error(`${rod.id}: 缺少 material`);
  if (typeof rod.price !== "number" || rod.price <= 0) error(`${rod.id}: price 无效`);
  if (!["budget", "mid", "high", "premium"].includes(rod.priceRange)) error(`${rod.id}: priceRange 无效`);

  if (!rod.specs || rod.specs.length === 0) {
    error(`${rod.id}: 缺少 specs`);
  } else {
    for (const spec of rod.specs) {
      if (!spec.length || !spec.weight || !spec.closedLength || !spec.sections) {
        error(`${rod.id}: specs 中有不完整的规格数据`);
      }
    }
  }

  if (!rod.scenarios || rod.scenarios.length === 0) error(`${rod.id}: 缺少 scenarios`);
  if (!rod.targetFish || rod.targetFish.length === 0) error(`${rod.id}: 缺少 targetFish`);
  if (!rod.features || rod.features.length === 0) error(`${rod.id}: 缺少 features`);
  if (!rod.dataSource) error(`${rod.id}: 缺少 dataSource`);
}

console.log("\n---");
if (errors === 0) {
  info("数据校验全部通过!");
} else {
  console.error(`\n共 ${errors} 个错误`);
  process.exit(1);
}
