import { ToolDecorator as Tool, z, ExecutionContext, Inject } from '@nitrostack/core';
import { TransactionPolicyService } from '../services/transaction-policy.service';
import { AuditLogService } from '../services/audit-log.service';

export class ValidateTransactionPolicyTool {
    constructor(
        @Inject(TransactionPolicyService)
        private readonly transactionPolicyService: TransactionPolicyService,

        @Inject(AuditLogService)
        private readonly auditLog: AuditLogService
    ) { }

    @Tool({
        name: 'validate_transaction_policy',
        description:
            'Validates whether a transaction complies with configured banking policies before execution. Checks transaction limits, velocity, merchant restrictions, and beneficiary trust score.',
        inputSchema: z.object({
            amount: z
                .number()
                .positive()
                .describe('Transaction amount'),

            dailyLimit: z
                .number()
                .positive()
                .describe('Maximum daily transaction limit'),

            transactionCountLastHour: z
                .number()
                .int()
                .min(0)
                .describe('Number of transactions performed during the last hour'),

            hourlyLimit: z
                .number()
                .int()
                .positive()
                .describe('Maximum allowed transactions per hour'),

            merchantBlacklisted: z
                .boolean()
                .describe('Whether the merchant is blacklisted'),

            beneficiaryTrustScore: z
                .number()
                .min(0)
                .max(1)
                .describe('Beneficiary trust score (0.0 - 1.0)')
        })
    })
    async validateTransactionPolicy(
        input: {
            amount: number;
            dailyLimit: number;
            transactionCountLastHour: number;
            hourlyLimit: number;
            merchantBlacklisted: boolean;
            beneficiaryTrustScore: number;
        },
        ctx: ExecutionContext
    ) {
        ctx.logger.info('Starting transaction policy validation');

        const result = this.transactionPolicyService.validate(input);

        this.auditLog.log('policy_validation', 'system', {
            input,
            result,
            timestamp: new Date().toISOString()
        });

        ctx.logger.info('Transaction policy validation completed', {
            allowed: result.allowed,
            recommendation: result.recommendation
        });

        return {
            success: true,
            allowed: result.allowed,
            violations: result.violations,
            recommendation: result.recommendation,
            validatedAt: new Date().toISOString()
        };
    }
}