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
  rule: number | null;
  reward_type: CampaignRewardType;
  original_amount: string | null;
  final_amount: string | null;
  product_name: string;
  multiplier_applied: string;
  status: CampaignRewardStatus;
  achieved_at: string;
};

export type ApiGetCampaignRewards = {
  rewards: CampaignReward[];
};
