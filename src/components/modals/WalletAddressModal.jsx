import { createPortal } from 'react-dom';

export default function WalletAddressModal({ isOpen, address, onClose }) {
  if (!isOpen) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[1050] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50" onClick={onClose} aria-hidden="true" />

      {/* Dialog */}
      <div className="relative glass-card w-full max-w-md shadow-glass-xl">
        <div className="flex items-center justify-between px-4 py-3 bg-blue-50 border-b border-blue-200 rounded-t-2xl">
          <h5 className="font-semibold text-blue-800 m-0">ℹ️ Wallet connected</h5>
          <button
            onClick={onClose}
            aria-label="Close"
            className="text-blue-700 hover:text-blue-900 text-2xl font-bold leading-none"
          >
            &times;
          </button>
        </div>
        <div className="px-4 py-4">
          <p className="mb-2 text-sapphire-700">Your connected wallet address:</p>
          <code className="block p-2 bg-platinum-50 rounded-xl text-sm break-all text-sapphire-800 border border-platinum-200">
            {address}
          </code>
        </div>
        <div className="flex justify-end px-4 py-3 border-t border-platinum-200">
          <button onClick={onClose} className="btn">Close</button>
        </div>
      </div>
    </div>,
    document.body
  );
}
