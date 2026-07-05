import { Modal, ModalHeader, ModalBody, ModalFooter, Button } from 'reactstrap';

export default function WalletAddressModal({ isOpen, address, onClose }) {
  return (
    <Modal isOpen={isOpen} toggle={onClose} centered role="dialog">
      <ModalHeader toggle={onClose} className="bg-info text-white">
        ℹ️ Wallet connected
      </ModalHeader>
      <ModalBody>
        <p className="mb-1">Your connected wallet address:</p>
        <code className="d-block p-2 bg-light rounded text-break">{address}</code>
      </ModalBody>
      <ModalFooter>
        <Button color="info" onClick={onClose}>Close</Button>
      </ModalFooter>
    </Modal>
  );
}
