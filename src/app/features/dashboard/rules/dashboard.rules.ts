import { MatchRule } from "../../../shared/utils/global-matcher.util";
import { ProjectCategory, ProjectClient } from "../../../shared/enums/dashboard.enum";

export const CATEGORY_RULES: MatchRule<ProjectCategory>[] = [
  { patterns: ['amc', 'support'], value: ProjectCategory.AMC_SUPPORT, requireAllPatterns: true },
  { patterns: ['development', 'portal', 'app', 'software'], value: ProjectCategory.DEVELOPMENT },
  { patterns: ['amc', 'maintenance'], value: ProjectCategory.AMC },
  { patterns: ['support', 'helpdesk'], value: ProjectCategory.SUPPORT },
  { patterns: ['rnd', 'research', 'innovation'], value: ProjectCategory.RND },
];

export const CLIENT_RULES: MatchRule<ProjectClient>[] = [
  { patterns: ['brac'], value: ProjectClient.BRAC },
  { patterns: ['microfinance'], value: ProjectClient.MICROFINANCE },
  { patterns: ['enterprise'], value: ProjectClient.ENTERPRISE },
];
