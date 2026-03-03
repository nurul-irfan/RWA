import { legalRegistry, legalRegistryAbi, manager, managerAbi } from "@/helper/Contracts";
import { useQuery } from "@tanstack/react-query";
import { multicall, MulticallParameters } from '@wagmi/core'
import { wagmiAdapter } from "@/providers/WalletProvider";


const API_BASE_URL =
    (typeof import.meta !== "undefined" &&
        import.meta.env?.VITE_API_BASE_URL) ||
    "";

const getAuthToken = () => {
    if (typeof window === "undefined") return "";
    return (
        localStorage.getItem("token") ||
        localStorage.getItem("access_token") ||
        ""
    );
};

const fetchOnchainAssetsMulticall = async (properties) => {
    try {
        const withBlockchain = properties.filter(
            (p) => p?.blockchain_id
        );

        if (!withBlockchain.length) return properties;

        const assetCalls = withBlockchain.map((p) => ({
            address: legalRegistry,
            abi: legalRegistryAbi,
            functionName: "getAsset",
            args: [BigInt(p.blockchain_id)],
        }));

        const rwaByAssetCalls = withBlockchain.map((p) => ({
            address: manager,
            abi: managerAbi,
            functionName: "getRwaWithDataByAddetId",
            args: [BigInt(p.blockchain_id)],
        }));

        const assetResults = await multicall(wagmiAdapter.wagmiConfig, {
            contracts: assetCalls,
        } as MulticallParameters);

        const rwaByAssetResults = await multicall(wagmiAdapter.wagmiConfig, {
            contracts: rwaByAssetCalls,
        } as MulticallParameters);

        const onchainMap = {};

        withBlockchain.forEach((property, index) => {
            const asset = assetResults[index]?.result;
            const rwaToken = rwaByAssetResults[index]?.result;

            if (!asset) return;

            onchainMap[property.blockchain_id] = {
                propertyOwner: asset[0],
                countryCodes: asset[1],
                documentURI: asset[2],
                status: Number(asset[3]),
                rwaToken: rwaToken,
            };
        });

        return properties.map((property) => {
            if (!property?.blockchain_id) return property;

            return {
                ...property,
                onchain:
                    onchainMap[property.blockchain_id] || null,
            };
        });
    } catch (error) {
        console.error("Multicall failed:", error);
        return properties;
    }
};

const fetchSingleOnchainAsset = async (blockchainId) => {
    try {
        const [assetResult, approvalResult] = await multicall(
            wagmiAdapter.wagmiConfig,
            {
                contracts: [
                    {
                        address: legalRegistry,
                        abi: legalRegistryAbi,
                        functionName: "getAsset",
                        args: [BigInt(blockchainId)],
                    },
                    {
                        address: manager,
                        abi: managerAbi,
                        functionName: "getRwaWithDataByAddetId",
                        args: [BigInt(blockchainId)],
                    },
                ],
            } as unknown as MulticallParameters
        );

        const asset = assetResult?.result;
        const approved = approvalResult?.result;

        if (!asset) return null;

        return {
            propertyOwner: asset[0],
            countryCodes: asset[1],
            documentURI: asset[2],
            status: Number(asset[3]),
            isApproved: approved,
        };
    } catch (error) {
        console.error("Single multicall failed:", error);
        return null;
    }
};

export const useGetAllProperties = () =>
    useQuery({
        queryKey: ["allProperties"],
        staleTime: 60_000,
        queryFn: async () => {
            const res = await fetch(
                `${API_BASE_URL}/api/property/getAllProperties`,
                {
                    headers: {
                        Authorization: `Bearer ${getAuthToken()}`,
                    },
                }
            );

            if (!res.ok)
                throw new Error("Failed to fetch properties");

            const properties = await res.json();

            return await fetchOnchainAssetsMulticall(
                properties.data
            );
        },
    });



export const useGetPropertyById = (id) =>
    useQuery({
        queryKey: ["propertyById", id],
        enabled: !!id,
        staleTime: 60_000,
        queryFn: async () => {
            const res = await fetch(
                `${API_BASE_URL}/api/property/getPropertyById/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${getAuthToken()}`,
                    },
                }
            );

            if (!res.ok)
                throw new Error("Failed to fetch property");

            const property = await res.json();

            console.log({property:property.data.blockchain_id})
            if (!property?.data?.blockchain_id) {
                return property.data;
            }


            const onchain =
                await fetchSingleOnchainAsset(
                    property?.data?.blockchain_id
                );

            return { ...property.data, onchain };
        },
    });
