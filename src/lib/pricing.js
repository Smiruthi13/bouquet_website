import { FLOWERS_CONFIG, BOUQUET_STYLES_CONFIG } from '../config/flowers.config';
import { FOLIAGE_CONFIG } from '../config/foliage.config';
import { WRAPPING_CONFIG, RIBBONS_CONFIG } from '../config/wrapping.config';
import {
  CAKE_STYLES,
  CAKE_SIZES,
  SPONGES_CONFIG,
  CREAMS_CONFIG,
  TOPPINGS_CONFIG,
  CUPCAKE_CONFIG,
} from '../config/dessert.config';
import { HAMPER_CONFIG, HAMPER_ITEMS_CONFIG } from '../config/hamper.config';

export function formatPrice(amount) {
  const safe = Number.isFinite(Number(amount)) ? Math.round(Number(amount)) : 0;
  return `₹${safe.toLocaleString('en-IN')}`;
}

export function calculateBouquetPricing({
  flowers = [],
  foliageId = 'eucalyptus',
  wrappingId = 'classic_kraft',
  ribbonId = 'satin_blush',
  arrangementStyle = 'round',
} = {}) {
  const flowerLines = flowers
    .filter((item) => item && item.qty > 0)
    .map((item) => {
      const cfg = FLOWERS_CONFIG.find((f) => f.id === item.id);
      const unitPrice = cfg?.price ?? 85;
      const lineTotal = unitPrice * item.qty;
      return {
        id: item.id,
        label: `${cfg?.name || item.id} × ${item.qty}`,
        amount: lineTotal,
      };
    });

  const foliageCfg = FOLIAGE_CONFIG.find((f) => f.id === foliageId);
  const wrappingCfg = WRAPPING_CONFIG.find((w) => w.id === wrappingId);
  const ribbonCfg = RIBBONS_CONFIG.find((r) => r.id === ribbonId);
  const styleCfg = BOUQUET_STYLES_CONFIG.find((s) => s.id === arrangementStyle);

  const foliagePrice = foliageCfg?.price ?? 120;
  const wrappingPrice = wrappingCfg?.price ?? 140;
  const ribbonPrice = ribbonCfg?.price ?? 60;
  const stylePrice = styleCfg?.price ?? 0;

  const breakdown = [
    ...flowerLines,
    { id: 'foliage', label: `Foliage (${foliageCfg?.name || 'Greenery'})`, amount: foliagePrice },
    { id: 'wrapping', label: `Wrap (${wrappingCfg?.name || 'Atelier Paper'})`, amount: wrappingPrice },
    { id: 'ribbon', label: `Ribbon (${ribbonCfg?.name || 'Silk'})`, amount: ribbonPrice },
  ];

  if (stylePrice > 0) {
    breakdown.push({
      id: 'arrangementStyle',
      label: `Styling (${styleCfg?.name})`,
      amount: stylePrice,
    });
  }

  const total = breakdown.reduce((sum, item) => sum + item.amount, 0);
  return { total, breakdown };
}

export function calculateCakePricing({
  styleId = 'round',
  sizeId = 'classic_6',
  layers = 2,
  spongeId = 'chocolate',
  fillingId = 'vanilla_buttercream',
  creamId = 'vanilla_buttercream',
  toppings = [],
  floralDecor = [],
  candleCount = 0,
  standStyleId = 'pedestal_stand',
} = {}) {
  const styleCfg = CAKE_STYLES.find((s) => s.id === styleId) || CAKE_STYLES[0];
  const sizeCfg = CAKE_SIZES.find((z) => z.id === sizeId) || CAKE_SIZES[1];
  const spongeCfg = SPONGES_CONFIG.find((sp) => sp.id === spongeId);
  const fillingCfg = CREAMS_CONFIG.find((c) => c.id === fillingId);
  const creamCfg = CREAMS_CONFIG.find((c) => c.id === creamId);
  const standCfg = HAMPER_CONFIG.styles.find((st) => st.id === standStyleId);

  const extraLayers = Math.max(0, (Number(layers) || 2) - 2);
  const layerCost = extraLayers * 220;

  const toppingCost = toppings.reduce((sum, id) => {
    const t = TOPPINGS_CONFIG.find((cfg) => cfg.id === id);
    return sum + (t?.price ?? 75);
  }, 0);

  const floralCost = (floralDecor || []).reduce((sum, id) => {
    const f = FLOWERS_CONFIG.find((fl) => fl.id === id);
    return sum + (f ? Math.round(f.price * 0.8) : 65);
  }, 0);

  const candleCost = (Number(candleCount) || 0) * 20;
  const baseTotal = Math.round((styleCfg.basePrice || 850) * (sizeCfg.multiplier || 1));

  const breakdown = [
    { id: 'base', label: `${styleCfg.name} (${sizeCfg.name})`, amount: baseTotal },
    ...(layerCost > 0 ? [{ id: 'layers', label: `${layers} Sponge Tiers (+${extraLayers} extra)`, amount: layerCost }] : []),
    ...(spongeCfg?.premiumPrice ? [{ id: 'sponge', label: `${spongeCfg.name} Sponge`, amount: spongeCfg.premiumPrice }] : []),
    ...(fillingCfg?.premiumPrice ? [{ id: 'filling', label: `${fillingCfg.name} Filling`, amount: fillingCfg.premiumPrice }] : []),
    ...(creamCfg?.premiumPrice ? [{ id: 'frosting', label: `${creamCfg.name} Frosting`, amount: creamCfg.premiumPrice }] : []),
    ...(toppingCost > 0 ? [{ id: 'toppings', label: `${toppings.length} Patisserie Toppings`, amount: toppingCost }] : []),
    ...(floralCost > 0 ? [{ id: 'florals', label: `${floralDecor.length} Botanical Florals`, amount: floralCost }] : []),
    ...(candleCost > 0 ? [{ id: 'candles', label: `${candleCount} Beeswax Candles`, amount: candleCost }] : []),
    ...(standCfg?.price ? [{ id: 'stand', label: standCfg.name, amount: standCfg.price }] : []),
  ];

  const total = breakdown.reduce((sum, item) => sum + item.amount, 0);
  return { total, breakdown };
}

export function calculateCupcakePricing({
  boxSize = 6,
  cupcakes = [],
  packagingId = 'tiered_stand',
} = {}) {
  const count = Number(boxSize) || 6;
  const activeCupcakes = cupcakes.slice(0, count);
  const standCfg = CUPCAKE_CONFIG.standSizes.find((s) => s.count === count);
  const packagingCfg = CUPCAKE_CONFIG.packagingOptions?.find((p) => p.id === packagingId);

  const perCupcakeBase = 135;
  let gourmetToppings = 0;
  let floralCount = 0;

  activeCupcakes.forEach((cup) => {
    const t = TOPPINGS_CONFIG.find((cfg) => cfg.id === cup?.toppingId);
    gourmetToppings += t?.price ? Math.round(t.price * 0.45) : 30;
    if (cup?.floralAccentId) floralCount += 1;
  });

  const baseSum = count * perCupcakeBase;
  const standFee = standCfg?.standFee ?? 180;
  const packagingFee = packagingCfg?.price ?? 0;
  const floralFee = floralCount * 45;

  const breakdown = [
    { id: 'cupcakes', label: `${count} Artisanal Cupcake${count > 1 ? 's' : ''}`, amount: baseSum },
    { id: 'toppings', label: 'Piping & Crown Toppings', amount: gourmetToppings },
    ...(floralFee > 0 ? [{ id: 'florals', label: `Botanical Petals (×${floralCount})`, amount: floralFee }] : []),
    { id: 'stand', label: standCfg?.name || 'Porcelain Stand', amount: standFee },
    ...(packagingFee > 0 ? [{ id: 'packaging', label: packagingCfg.name, amount: packagingFee }] : []),
  ];

  const total = breakdown.reduce((sum, item) => sum + item.amount, 0);
  return { total, breakdown };
}

export function calculateHamperPricing({
  boxStyleId = 'keepsake_chest',
  selectedFlowers = [],
  includeCake = false,
  cakeStyle = 'bento',
  cupcakeCount = 0,
  selectedTreats = [],
  wrappingId = 'linen_silk',
  ribbonId = 'satin_blush',
  decorations = [],
} = {}) {
  const boxCfg = HAMPER_CONFIG.boxes.find((b) => b.id === boxStyleId) || HAMPER_CONFIG.boxes[0];
  const wrapCfg = WRAPPING_CONFIG.find((w) => w.id === wrappingId);
  const ribCfg = RIBBONS_CONFIG.find((r) => r.id === ribbonId);

  const flowerTotal = (selectedFlowers || []).reduce((sum, item) => {
    const fl = FLOWERS_CONFIG.find((f) => f.id === item.id);
    return sum + (fl?.price ?? 85) * (item.qty || 1);
  }, 0);

  const cakePrice = includeCake ? (cakeStyle === 'round' ? 980 : 690) : 0;
  const cupcakesPrice = (Number(cupcakeCount) || 0) * 145;

  const treatsPrice = (selectedTreats || []).reduce((sum, id) => {
    const item = HAMPER_ITEMS_CONFIG.find((it) => it.id === id);
    return sum + (item?.price ?? 180);
  }, 0);

  const decorPrice = (decorations || []).reduce((sum, id) => {
    const d = HAMPER_CONFIG.decorations.find((dc) => dc.id === id);
    return sum + (d?.price ?? 80);
  }, 0);

  const breakdown = [
    { id: 'vessel', label: boxCfg.name, amount: boxCfg.price || 480 },
    ...(flowerTotal > 0 ? [{ id: 'flowers', label: 'Fresh Botanical Stems', amount: flowerTotal }] : []),
    ...(cakePrice > 0 ? [{ id: 'cake', label: cakeStyle === 'round' ? '6" Signature Cake' : 'Petite Bento Cake', amount: cakePrice }] : []),
    ...(cupcakesPrice > 0 ? [{ id: 'cupcakes', label: `${cupcakeCount} Patisserie Cupcakes`, amount: cupcakesPrice }] : []),
    ...(treatsPrice > 0 ? [{ id: 'treats', label: `${selectedTreats.length} Artisan Additions`, amount: treatsPrice }] : []),
    { id: 'wrapping', label: `Lining & Wrap (${wrapCfg?.name || 'Silk'})`, amount: wrapCfg?.price ?? 120 },
    { id: 'ribbon', label: `Ribbon (${ribCfg?.name || 'Satin'})`, amount: ribCfg?.price ?? 75 },
    ...(decorPrice > 0 ? [{ id: 'decor', label: `${decorations.length} Finishing Accents`, amount: decorPrice }] : []),
  ];

  const total = breakdown.reduce((sum, item) => sum + item.amount, 0);
  return { total, breakdown };
}
