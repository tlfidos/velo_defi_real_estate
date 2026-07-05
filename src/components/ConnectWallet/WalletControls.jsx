import { useState } from 'react';
import { Button } from 'reactstrap';
import { useWallet } from '../../hooks/useWallet';
import WalletErrorModal from '../modals/WalletErrorModal';
import WalletAddressModal from '../modals/WalletAddressModal';

export default function WalletControls() {
  const { account } = useWallet();
  const [showAddress, setShowAddress] = useState(false);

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
