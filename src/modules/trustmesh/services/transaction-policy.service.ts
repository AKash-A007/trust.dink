export interface PolicyInput {
    amount: number;
    dailyLimit: number;
    transactionCountLastHour: number;
    hourlyLimit: number;
    merchantBlacklisted: boolean;
    beneficiaryTrustScore: number;
}

export class TransactionPolicyService {
    validate(input: PolicyInput) {
        const violations: string[] = [];

        if (input.amount > input.dailyLimit) {
            violations.push("Daily transaction limit exceeded");
        }

        if (
            input.transactionCountLastHour >
            input.hourlyLimit
        ) {
            violations.push("Velocity limit exceeded");
        }

        if (input.merchantBlacklisted) {
            violations.push("Merchant is blacklisted");
        }

        if (input.beneficiaryTrustScore < 0.5) {
            violations.push("Beneficiary trust score too low");
        }

        return {
            allowed: violations.length === 0,
            violations,
            recommendation:
                violations.length === 0
                    ? "APPROVE"
                    : "REQUIRE_HUMAN_APPROVAL"
        };
    }
}
