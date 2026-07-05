import { useWallet } from '../../hooks/useWallet';
import { CONNECT_WALLET_VARIANTS } from './ConnectWalletVariants';

const shorten = (addr) => `${addr.slice(0, 6)}…${addr.slice(-4)}`;

export default function ConnectWalletButton({
  variant = 'desktop',   // 'desktop' | 'mobile' | 'tablet'
  className = '',         // optional
  onClick,                // optional
  ...rest
}) {
  const { account, error, connect } = useWallet();

  // fallback to desktop
  const base = CONNECT_WALLET_VARIANTS[variant] ?? CONNECT_WALLET_VARIANTS.desktop;
  const finalClassName = `${base} ${className}`.trim();

    const handleClick = async () => {
        onClick?.();
        await connect();
    };

  return (
    <>
      <button
        type="button"
        className={finalClassName}
        onClick={handleClick}
        aria-label={account ? `Connected wallet ${account}` : 'Connect wallet'}
        {...rest}
      >
        {account ? shorten(account) : 'Connect'}
      </button>
      {error && <p role="alert" className="text-danger mt-2">{error}</p>}
    </>
  );
}
