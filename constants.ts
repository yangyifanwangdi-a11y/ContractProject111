import { ContractType, ComparisonData, TabCategory } from './types';

export const CONTRACT_TYPES: ContractType[] = [
  { id: 1, name: "Employment Contract", description: "Know your salary, role, and benefits.", icon: "briefcase" },
  { id: 2, name: "Freelance Agreement", description: "Ensure deliverables and payments are clear.", icon: "pen-tool" },
  { id: 3, name: "NDA", description: "Protect confidential info for the agreed period.", icon: "lock" },
  { id: 4, name: "Lease Contract", description: "Understand tenant and landlord duties.", icon: "home" },
  { id: 5, name: "Partnership Deal", description: "Define roles, profits, and exit plans.", icon: "users" },
  { id: 6, name: "Service Contract", description: "Confirm obligations, fees, and quality.", icon: "file-text" },
  { id: 7, name: "Sales Agreement", description: "Check delivery, warranties, and liabilities.", icon: "shopping-bag" },
  { id: 8, name: "Software License", description: "Clarify usage rights and restrictions.", icon: "code" },
  { id: 9, name: "Consulting Deal", description: "Safeguard IP and payment terms.", icon: "message-square" },
  { id: 10, name: "Contractor Agreement", description: "Set work scope and tax duties.", icon: "hammer" },
  { id: 11, name: "Loan Contract", description: "Understand rates, repayment, and penalties.", icon: "dollar-sign" },
  { id: 12, name: "Investment Deal", description: "Know risks and shareholder rights.", icon: "trending-up" },
  { id: 13, name: "M&A Agreement", description: "Verify obligations and liabilities.", icon: "git-merge" },
  { id: 14, name: "Shareholder Deal", description: "Clarify voting and profit distribution.", icon: "pie-chart" },
  { id: 15, name: "Confidentiality Clause", description: "Keep sensitive info safe.", icon: "shield" },
  { id: 16, name: "SLA", description: "Ensure service standards and remedies.", icon: "activity" },
  { id: 17, name: "Joint Venture", description: "Define duties, profits, and exits.", icon: "shake" },
  { id: 18, name: "Franchise Deal", description: "Check fees, territory, and rules.", icon: "map" },
  { id: 19, name: "Licensing Agreement", description: "Verify IP use and royalties.", icon: "award" },
  { id: 20, name: "Settlement Deal", description: "Confirm dispute resolution terms.", icon: "gavel" },
  { id: 21, name: "Termination Agreement", description: "Ensure fair severance and clauses.", icon: "x-circle" },
  { id: 22, name: "Purchase Contract", description: "Check payments, delivery, and warranty.", icon: "truck" },
  { id: 23, name: "Supplier Contract", description: "Confirm pricing and delivery obligations.", icon: "package" },
  { id: 24, name: "Distribution Deal", description: "Set rights, responsibilities, and territory.", icon: "globe" },
  { id: 25, name: "Amendment Review", description: "Assess proposed contract changes.", icon: "edit-3" },
  { id: 26, name: "Renewal Check", description: "Verify terms before extending deals.", icon: "refresh-cw" },
  { id: 27, name: "Subscription Agreement", description: "Know fees, termination, auto-renewal.", icon: "calendar" },
  { id: 28, name: "Website T&C", description: "Protect users and limit liability.", icon: "layout" },
  { id: 29, name: "Data Processing Agreement", description: "Ensure GDPR/data compliance.", icon: "database" },
  { id: 30, name: "IP Assignment", description: "Confirm ownership transfer is clear.", icon: "cpu" },
  { id: 31, name: "Event Contract", description: "Check venue, payments, cancellations.", icon: "music" },
  { id: 32, name: "Construction Contract", description: "Assess scope, timelines, liabilities.", icon: "hard-hat" },
  { id: 33, name: "Insurance Policy", description: "Know coverage, exclusions, claims.", icon: "umbrella" },
  { id: 34, name: "Settlement Offer", description: "Ensure fair legal resolution.", icon: "check-square" },
  { id: 35, name: "Privacy Policy", description: "Confirm legal compliance.", icon: "eye-off" },
  { id: 36, name: "EULA", description: "Clarify software rights and limitations.", icon: "monitor" },
  { id: 37, name: "Affiliate Agreement", description: "Set commission, duties, termination.", icon: "link" },
  { id: 38, name: "Consultation Deal", description: "Protect IP and payments.", icon: "user-check" },
  { id: 39, name: "Prenup", description: "Clarify asset division and responsibilities.", icon: "heart" },
  { id: 40, name: "Will & Testament", description: "Ensure legal validity and beneficiaries.", icon: "file" },
];

export const COMPARISON_DATA: Record<TabCategory, ComparisonData> = {
  [TabCategory.Employment]: {
    category: TabCategory.Employment,
    before: "Employee agrees not to work for any competitor anywhere in the world for 5 years after leaving the company.",
    beforeReason: "This clause is overly broad in scope and duration. In most U.S. states, such restrictions are considered unreasonable and therefore unenforceable.",
    after: "Employee agrees not to work for any direct competitor within the United States for a period of 12 months after leaving the company, and only in roles substantially similar to their position at the Company.",
    afterReason: "The revised clause limits geography, time, and job scope, making it more likely to be enforceable while still protecting the company’s legitimate business interests.",
  },
  [TabCategory.IP]: {
    category: TabCategory.IP,
    before: "Any inventions created by Employee are the property of Employee.",
    beforeReason: "This language allows the employee to retain ownership of work created for the company, which may result in the company losing rights to its core products or technology.",
    after: "Any inventions, software, designs, or other work product developed by Employee during employment and within the scope of their duties shall be the sole property of the Company.",
    afterReason: "It clearly assigns ownership of work created within employment to the company, which aligns with standard industry and legal practice.",
  },
  [TabCategory.Freelance]: {
    category: TabCategory.Freelance,
    before: "Freelancer will complete work as requested.",
    beforeReason: "This clause is vague and provides no clear definition of deliverables, deadlines, or limits on scope, increasing the risk of disputes.",
    after: "Freelancer will deliver the agreed deliverables outlined in Exhibit A by the specified deadlines. Any additional work requires written approval and may incur additional fees.",
    afterReason: "It defines scope, deliverables, and compensation more precisely, reducing ambiguity and protecting both parties.",
  },
  [TabCategory.Housing]: {
    category: TabCategory.Housing,
    before: "Tenant may terminate the lease at any time without notice.",
    beforeReason: "This gives the tenant unrestricted exit rights and exposes the landlord to financial risk without any protection.",
    after: "Tenant may terminate the lease early only with 30 days’ written notice and subject to forfeiture of the security deposit, unless the landlord agrees otherwise in writing.",
    afterReason: "It balances flexibility with predictability and protects the landlord’s financial interests.",
  },
  [TabCategory.Family]: {
    category: TabCategory.Family,
    before: "All assets acquired before and during marriage belong to the individual who earned them.",
    beforeReason: "This clause ignores marital property laws and may be deemed unfair or invalid by a court.",
    after: "All assets acquired before marriage remain separate property. Assets acquired during marriage shall be considered marital property unless specifically excluded in writing.",
    afterReason: "It aligns with family law principles and clearly distinguishes between separate and marital property.",
  },
  [TabCategory.Finance]: {
    category: TabCategory.Finance,
    before: "Borrower shall repay the loan at their convenience.",
    beforeReason: "This clause lacks any enforceable repayment schedule, making it legally weak and risky for the lender.",
    after: "Borrower shall repay the loan in equal monthly installments of $500 over 12 months. Late payments incur interest at 1.5% per month or the maximum allowed by law.",
    afterReason: "It clearly defines repayment terms and consequences for delay, making the agreement enforceable.",
  },
  [TabCategory.Memberships]: {
    category: TabCategory.Memberships,
    before: "Member may cancel membership anytime.",
    beforeReason: "It does not address notice requirements, renewal terms, or liability, which can lead to disputes and regulatory issues.",
    after: "Member may cancel membership with 30 days’ written notice. Membership automatically renews monthly unless canceled. Liability is limited to cases of gross negligence or willful misconduct.",
    afterReason: "It clarifies cancellation, renewal, and liability, ensuring transparency and legal compliance.",
  },
  [TabCategory.Insurance]: {
    category: TabCategory.Insurance,
    before: "Insurer is not responsible for any claims.",
    beforeReason: "A clause that fully excludes all liability defeats the purpose of insurance and is generally unenforceable.",
    after: "Insurer covers claims as specified in the policy. Claims arising from fraud, gross negligence, or intentional acts are excluded.",
    afterReason: "It defines coverage and exclusions clearly, preserving fairness and legal validity.",
  },
};

export const SECURITY_PRIVACY_TEXT = `Security & Privacy
Your contracts are yours — and only yours.
We are committed to keeping your data private, secure, and temporary. Security and privacy are not optional features — they are the foundation of our service.

1. Data Ownership
You retain full ownership of your documents.
All contracts, annotations, and generated outputs belong to you. We do not claim any rights over your content. Everything you upload remains your intellectual property at all times.

2. Data Usage
We use your documents strictly to provide the contract analysis service you requested.
We do not:
* Store your files beyond the auto-deletion window
* Use your documents to train AI models
* Sell or share your data with third parties
Your documents are processed solely to generate your analysis results.

3. Automatic Deletion
All uploaded contracts are automatically deleted within 24 hours.
* No files are permanently stored on our servers
* Temporary backups are encrypted and purged within the same 24-hour window
* After deletion, your data cannot be recovered or accessed by anyone, including us
You can also manually delete your uploaded files before the 24-hour window expires.

4. Encryption & Secure Infrastructure
We protect your data at every step using industry-standard practices:
* Encryption in transit: TLS/HTTPS for all uploads and downloads
* Encryption at rest: temporary files stored encrypted
* Strict access control with logged and audited administrative access
* Regular vulnerability scanning and security updates
Only authorized personnel with operational need can access the system — strictly for service operation and security monitoring.

5. AI Processing & Model Boundaries
When you upload a contract:
* It is processed only to generate your requested analysis
* It is never stored permanently
* It is never used to train public or general-purpose AI models
* It is never shared with other users
Your content is isolated at every stage and deleted automatically within 24 hours.

6. Compliance & Legal Standards
We aim to comply with major international privacy standards, including:
* GDPR (EU)
* CCPA / CPRA (California)
Your rights under these frameworks are fully respected, including access, correction, deletion, and data export.
Contact us at privacy@contract.ai to exercise your rights.

7. Breach Handling
We maintain a robust incident response plan. In the unlikely event of a security breach:
* We investigate and contain the incident immediately
* Notify affected users promptly
* Cooperate with relevant regulatory authorities
Even though your data is temporary, we take every precaution to protect it while it exists.

8. Changes to This Policy
If we make material changes to our security or privacy practices:
* We will notify users in advance
* We will update this page with a clear revision date
* Protections for temporary storage and 24-hour deletion will never be weakened

9. Contact
Questions or concerns?
Email privacy@contract.ai — we respond within 72 hours.`;

export const LEGAL_COMPLIANCE_TEXT = `Legal Compliance
Our service is designed to help you identify potential risks in contracts — it is not legal advice. By using our platform, you agree to our terms and understand the following commitments and limitations.

1. Scope of Service
* Our AI-powered contract review tool provides risk triage, clause analysis, and suggested improvements for common business contracts.
* We support contracts in the following categories:
    * NDA / Confidentiality Agreements
    * SaaS Agreements
    * Service Agreements
    * Employment / Consulting / Sales / Vendor / Partnership Agreements
    * Investment Term Sheets / Loan Agreements / Stock Option Plans
    * Other standard commercial contracts for SMBs in US, UK & EU jurisdictions
* Not suitable for:
    * M&A agreements, securities filings, highly regulated industries, or litigation documents
    * Local legal compliance outside the jurisdictions listed above
    * Tax, accounting, or other specialized professional advice

2. No Legal Advice Disclaimer
* The platform does not provide legal advice.
* Results are automated analyses and suggestions only.
* Users must consult a qualified attorney for final review, legal decisions, or enforcement.
* The tool is intended to assist with risk awareness, negotiation preparation, and contract understanding, not replace professional counsel.

3. Jurisdiction & Governing Law
* Our service is designed for contracts governed under US (Common Law), UK, and EU legal systems.
* We do not guarantee compliance with laws outside these jurisdictions.
* Users are responsible for ensuring contracts comply with local laws, regulations, and company policies.

4. Data Protection & Privacy Compliance
* All data handling aligns with international privacy regulations:
    * GDPR (EU)
    * CCPA / CPRA (California, USA)
* Users retain full ownership of uploaded contracts and generated outputs.
* Files are encrypted, processed for analysis only, and auto-deleted within 24 hours.
* No content is used for AI training or shared with third parties.
* Users may contact us to exercise rights to access, correction, deletion, or data export.

5. Liability Limitations
* We do not assume responsibility for:
    * Financial loss, legal claims, or damages arising from contract execution
    * Errors, omissions, or misinterpretation of AI-generated analysis
* Users accept full responsibility for their decisions based on the tool’s output.

6. Security & Integrity Assurance
* While using the platform, we maintain strict operational security:
    * Encrypted communications (TLS/HTTPS)
    * Controlled access with logs and audits
    * Regular vulnerability scans and updates
* All uploaded documents are processed in isolation and deleted automatically within 24 hours.

7. Updates & Changes
* We may update this page to reflect new regulations, legal standards, or service improvements.
* Material changes affecting legal compliance or data handling will be communicated to users.
* The commitment to privacy, confidentiality, and 24-hour deletion will never be weakened.

8. Contact & Assistance
For questions regarding legal compliance, disclaimers, or jurisdictional guidance:
Email: legal@contract.ai
Response time: within 72 hours`;