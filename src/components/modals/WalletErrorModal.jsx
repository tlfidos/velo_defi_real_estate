import { Modal, ModalHeader, ModalBody, ModalFooter, Button } from 'reactstrap';
import { useAtom } from 'jotai';
import { walletErrorAtom } from '../../atoms/walletAtoms';

export default function WalletErrorModal() {
  const [error, setError] = useAtom(walletErrorAtom);
  const isOpen = Boolean(error);
  const close = () => setError(null);

  return (
    <Modal isOpen={isOpen} toggle={close} centered role="alertdialog">
      <ModalHeader toggle={close} className="bg-warning text-dark">
        ⚠️ Wallet connection error
      </ModalHeader>
      <ModalBody>
        <p role="alert" className="mb-0 text-danger">{error}</p>
      </ModalBody>
      <ModalFooter>
        <Button color="warning" onClick={close}>Close</Button>
      </ModalFooter>
    </Modal>
  );
}
