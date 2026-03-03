import { Copy } from "lucide-react";
import { toast } from "sonner";
import React, { CSSProperties } from "react";

type AddressProps = {
  address?: `0x${string}` | string;
  explorerBaseUrl?: string;
  className?: string;
  textClassName?: string;
  buttonClassName?: string;
  linkClassName?: string;
  iconClassName?: string;
  iconSize?: number;
  style?: CSSProperties;
  showCopy?: boolean;
  showLink?: boolean;
  target?: React.HTMLAttributeAnchorTarget;
};

const Address: React.FC<AddressProps> = ({
  address,
  explorerBaseUrl = "https://testnet.bscscan.com/address/",
  className = "",
  textClassName = "",
  buttonClassName = "",
  linkClassName = "",
  iconClassName = "",
  iconSize = 16,
  style = {},
  showCopy = true,
  showLink = true,
  target = "_blank",
}) => {
  if (!address) return null;

  const shortenAddress = (addr: string) =>
    `${addr.slice(0, 6)}...${addr.slice(-4)}`;

  const handleCopy = async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText(address);
      toast.success("Address copied successfully");
    } catch (err) {
      console.error("Copy failed", err);
      toast.error("Copy failed");
    }
  };

  return (
    <div
      className={`flex items-center gap-2 ${className}`}
      style={style}
    >
      {showLink ? (
        <a
          href={`${explorerBaseUrl}${address}`}
          target={target}
          rel="noopener noreferrer"
          className={`inline-flex items-center ${linkClassName}`}
        >
          <span className={textClassName}>
            {shortenAddress(address)}
          </span>
        </a>
      ) : (
        <span className={textClassName}>
          {shortenAddress(address)}
        </span>
      )}

      {showCopy && (
        <button
          onClick={handleCopy}
          type="button"
          className={`inline-flex items-center justify-center ${buttonClassName}`}
        >
          <Copy
            size={iconSize}
            className={`align-middle ${iconClassName}`}
          />
        </button>
      )}
    </div>
  );
};

export default Address;