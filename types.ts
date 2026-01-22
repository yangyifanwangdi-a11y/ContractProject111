export interface ContractType {
  id: number;
  name: string;
  description: string;
  icon: string;
}

export interface ComparisonData {
  category: string;
  before: string;
  beforeReason: string;
  after: string;
  afterReason: string;
}

export interface BlogPost {
  title: string;
  description: string;
  image: string;
}

export enum TabCategory {
  Employment = "Employment",
  IP = "Intellectual Property",
  Freelance = "Freelance",
  Housing = "Housing",
  Family = "Family",
  Finance = "Personal Finance",
  Memberships = "Memberships",
  Insurance = "Insurance",
}
