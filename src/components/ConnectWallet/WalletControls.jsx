import { useState, useEffect } from 'react';
import { useAtom } from 'jotai';
import { Button } from 'reactstrap';
import { useWallet } from '../../hooks/useWallet';
import { justConnectedAtom } from '../../atoms/walletAtoms';
import WalletErrorModal from '../modals/WalletErrorModal';
import WalletAddressModal from '../modals/WalletAddressModal';

export default function WalletControls() {
  const { account } = useWallet();
  const [justConnected, setJustConnected] = useAtom(justConnectedAtom);
  const [showAddress, setShowAddress] = useState(false);

  useEffect(() => {
    if (justConnected && account) {
      setShowAddress(true);
      setJustConnected(false);
    }
  }, [justConnected, account, setJustConnected]);

  return (
    <>
      {account && (
        <Button color="link" size="sm" onClick={() => setShowAddress(true)}>
          View address
        </Button>
      )}

      <WalletAddressModal
        isOpen={showAddress}
        address={account}
        onClose={() => setShowAddress(false)}
      />
      <WalletErrorModal />
    </>
  );
}
