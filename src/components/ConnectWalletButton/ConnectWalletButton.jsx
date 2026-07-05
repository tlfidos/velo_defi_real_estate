import { useWallet } from '../../hooks/useWallet';

const shorten = (addr) => `${addr.slice(0, 6)}…${addr.slice(-4)}`;

export default function ConnectWalletButton() {
  const { account, error, connect } = useWallet();

  return (
    <>
      <button type="button" className="btn btn-primary" onClick={connect}>
        {account ? shorten(account) : 'Connect Wallet'}
      </button>
      {error && <p role="alert" className="text-danger mt-2">{error}</p>}
    </>
  );
}
