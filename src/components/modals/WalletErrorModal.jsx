import { createPortal } from 'react-dom';
import { useAtom } from 'jotai';
import { walletErrorAtom } from '../../atoms/walletAtoms';

export default function WalletErrorModal() {
  const [error, setError] = useAtom(walletErrorAtom);
  if (!error) return null;
  const close = () => setError(null);

  return createPortal(
    <div
      className="fixed inset-0 z-[1050] flex items-center justify-center p-4"
      role="alertdialog"
      aria-modal="true"
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50" onClick={close} aria-hidden="true" />

      {/* Dialog */}
      <div className="relative glass-card w-full max-w-md shadow-glass-xl">
        <div className="flex items-center justify-between px-4 py-3 bg-amber-50 border-b border-amber-200 rounded-t-2xl">
          <h5 className="font-semibold text-amber-800 m-0">⚠️ Wallet connection error</h5>
          <button
            onClick={close}
            aria-label="Close"
            className="text-amber-700 hover:text-amber-900 text-2xl font-bold leading-none"
          >
            &times;
          </button>
        </div>
        <div className="px-4 py-4">
          <p role="alert" className="text-red-600 m-0">{error}</p>
        </div>
        <div className="flex justify-end px-4 py-3 border-t border-platinum-200">
          <button onClick={close} className="btn-secondary">Close</button>
        </div>
      </div>
    </div>,
    document.body
  );
}
