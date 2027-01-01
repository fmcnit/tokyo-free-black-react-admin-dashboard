export type CampaignStatus = 'draft' | 'active' | 'finished';

export type CampaignPeriodType = 'custom' | 'monthly';

export type CampaignRewardType = 'money' | 'product' | 'multiplier';

export type CampaignRule = {
  id: number;
  name: string;
  sales_required: number;
  rp_required: number;
  reward_amount: string | null;
  minimum_period_sales: number;
  product_name: string | null;
  multiplier: string | null;
  accepts_multiplier: boolean;
};

export type Campaigns = {
  id: number;
  enterprise: number;
  commercial_period: number;
  name: string;
  description: string | null;
  period_type: CampaignPeriodType;
  reward_type: CampaignRewardType;
  start_date: string;
  end_date: string;
  status: CampaignStatus;
  rules: CampaignRule[];
};

export type ApiGetCampaigns = {
  campaigns: Campaigns[];
};

export type ApiGetOneCampaign = {
  campaign: Campaigns;
};

export type CampaignRewardStatus = 'active' | 'cancelled';

export type CampaignReward = {
  id: number;
  employee: number;
  campaign: number;
  campaign_name: string;
  rule: number | null;
  reward_type: CampaignRewardType;
  original_amount: string | null;
  final_amount: string | null;
  product_name: string;
  multiplier_applied: string;
  commercial_period: number | null;
  status: CampaignRewardStatus;
  achieved_at: string;
};

export type ApiGetCampaignRewards = {
  rewards: CampaignReward[];
};

export type CommercialPeriod = {
  id: number;
  enterprise: number;
  name: string;
  start_date: string;
  end_date: string;
  created_at: string;
};

export type ApiGetCommercialPeriods = {
  commercial_periods: CommercialPeriod[];
};


export type CampaignRulePayload = {
  id?: number;
  name: string;
  sales_required: number;
  rp_required: number;
  reward_amount: string | null;
  product_name: string;
  multiplier: string | null;
  accepts_multiplier: boolean;
  minimum_period_sales: number;
};

export type CampaignPayload = {
  commercial_period: number;
  name: string;
  description: string | null;
  period_type: CampaignPeriodType;
  reward_type: CampaignRewardType;
  start_date: string;
  end_date: string;
  status: CampaignStatus;
  rules: CampaignRulePayload[];
};
