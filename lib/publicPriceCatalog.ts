// Public RU page commercial starting prices. Edit here; page and feed share these values.
export const publicPriceCatalog = {
  "version": 1,
  "currency": "VND",
  "combos": {
    "combo1": {
      "price": 2660000,
      "saving": 140000
    },
    "combo2": {
      "price": 2090000,
      "saving": 110000
    },
    "combo3": {
      "price": 3500000,
      "saving": 250000
    },
    "combo4": {
      "price": 3995000,
      "saving": 255000
    }
  },
  "tours": {
    "bana": {
      "adult": 1550000,
      "child": 1450000
    },
    "cham": {
      "adult": 950000,
      "child": null
    },
    "hoian": {
      "adult": 1250000,
      "child": 1000000
    },
    "hue": {
      "adult": 1450000,
      "child": 1250000
    }
  }
} as const;
type ComboId=keyof typeof publicPriceCatalog.combos;
type TourId=keyof typeof publicPriceCatalog.tours;
const fmt=(n:number)=>n.toLocaleString("en-US");
export const comboPriceText=(id:ComboId)=>fmt(publicPriceCatalog.combos[id].price)+" VND / человек";
export const comboUsdText=(id:ComboId)=>"≈ "+(publicPriceCatalog.combos[id].price/26000).toFixed(2)+" USD / человек";
export const comboSavingText=(id:ComboId)=>"Экономия "+fmt(publicPriceCatalog.combos[id].saving)+" VND";
export function tourPriceText(id:TourId, kind:"adult"|"child"){const n=publicPriceCatalog.tours[id][kind];return n===null?"уточняется":"от "+fmt(n)+" VND (~$"+Math.round(n/26000)+")"+(id==="cham"?" / чел.":"");}
