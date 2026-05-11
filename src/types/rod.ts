export interface RodWeight {
  /** 尺寸（米） */
  length: number;
  /** 自重（克） */
  weight: number;
  /** 收缩长度（厘米） */
  closedLength: number;
  /** 节数 */
  sections: number;
  /** 先径（毫米） */
  tipDiameter?: number;
  /** 元径（毫米） */
  buttDiameter?: number;
}

export interface Rod {
  id: string;
  brand: string;
  brandId: string;
  series: string;
  model: string;
  /** 调性：19调/28调/37调/46调/55调 */
  action: string;
  /** 硬度：H/2H/3H/4H/5H/6H */
  hardness: string;
  /** 碳素含量（%） */
  carbonContent?: number;
  /** 材质描述 */
  material: string;
  /** 价格（元） */
  price: number;
  /** 价位段 */
  priceRange: "budget" | "mid" | "high" | "premium";
  /** 各尺寸规格 */
  specs: RodWeight[];
  /** 适用场景 */
  scenarios: string[];
  /** 目标鱼种 */
  targetFish: string[];
  /** 特点/卖点 */
  features: string[];
  /** 数据来源 */
  dataSource: "official" | "review" | "community";
  /** 上市年份 */
  releaseYear?: number;
  /** 图片URL */
  image?: string;
}

export interface Brand {
  id: string;
  name: string;
  country: string;
  description: string;
}
