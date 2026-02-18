import { useMemo } from "react";
import { useReadContract } from "wagmi";
import { formatUnits } from "viem";
import { manager, managerAbi } from "@/helper/Contracts";
import { properties as mockProperties, Property } from "@/data/mockData";

export function useAllProperties() {
  const { data, isLoading, error } = useReadContract({
    address: manager as `0x${string}`,
    abi: managerAbi,
    functionName: "getAllRWAsWithData",
    query: {
      staleTime: 30_000,
    },
  });

  const mappedProperties: Property[] = useMemo(() => {
    if (!data || !Array.isArray(data)) return [];

    const mockMap = new Map(
      mockProperties.map((p) => [p.id, p])
    );

    return data
      .map((rwa) => {
        const mock = mockMap.get(rwa.assetId.toString());
        if (!mock) return null;

        const totalTokens = Number(formatUnits(rwa.cap, 18));
        const availableTokens = Number(
          formatUnits(BigInt(rwa.cap) - BigInt(rwa.totalSupply), 18)
        );

        const fundedPercent =
          rwa.cap > 0n
            ? Number((rwa.totalSupply * 100n) / rwa.cap)
            : 0;

        const investmentStatus =
          availableTokens > 0 ? "open" : "sold";

        const rentStatus =
          rwa.status === 1 ? "rented" : "vacant";

        return {
          ...mock,

          id: rwa.assetId.toString(),
          name: rwa.name,

          tokenPrice: Number(formatUnits(rwa.price, 18)),
          totalTokens,
          availableTokens,
          fundedPercent,

          investmentStatus,
          rentStatus,
        };
      }).filter(Boolean) as Property[];
  }, [data]);

  return {
    data: mappedProperties,
    isLoading,
    error,
  };
}