import { useMutation } from "@tanstack/react-query";
import { writeContract, waitForTransactionReceipt, WriteContractParameters } from "@wagmi/core";
import { rwaTokenAbi } from "@/helper/Contracts";
import { wagmiAdapter } from "@/providers/WalletProvider";

type InvestParams = {
    rwaToken: `0x${string}`;
    account: `0x${string}`;
    buyAmount: bigint;
    value?: bigint;
};

export const useInvest = () => {
    return useMutation({
        mutationFn: async ({
            rwaToken,
            account,
            buyAmount,
            value = 0n,
        }: InvestParams) => {

            if (!account) throw new Error("Account required");
            if (!buyAmount || buyAmount <= 0n)
                throw new Error("Invalid buy amount");

            const hash = await writeContract(wagmiAdapter.wagmiConfig, {
                abi: rwaTokenAbi,
                address: rwaToken,
                functionName: "invest",
                args: [account, buyAmount],
                value,
                chain: undefined,
                account
            });

            const receipt = await waitForTransactionReceipt(
                wagmiAdapter.wagmiConfig,
                { hash }
            );

            if (receipt.status !== "success")
                throw new Error("Transaction failed");

            return receipt;
        },
    });
};