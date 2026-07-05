import { useWallet } from '../../hooks/useWallet';

const shorten = (addr) => `${addr.slice(0, 6)}…${addr.slice(-4)}`;

export default function ConnectWalletButton({
  className = 'btn',   // desktop by default
  onClick,             // optional
  ...rest              //
}) {
  const { account, error, connect } = useWallet();

  const handleClick = async () => {
    onClick?.();
    await connect();
  };

  return (
    <>
      <button
        type="button"
        className={className}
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
