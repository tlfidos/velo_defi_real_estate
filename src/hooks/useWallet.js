import { useCallback, useEffect } from 'react';
import { useAtom } from 'jotai';
import { ethers } from 'ethers';
import detectEthereumProvider from '@metamask/detect-provider';
import { accountAtom, chainIdAtom, walletErrorAtom, justConnectedAtom } from '../atoms/walletAtoms';

export function useWallet() {
  const [account, setAccount] = useAtom(accountAtom);
  const [chainId, setChainId] = useAtom(chainIdAtom);
  const [error, setError] = useAtom(walletErrorAtom);
  const [, setJustConnected] = useAtom(justConnectedAtom);

  const connect = useCallback(async () => {
    setError(null);
    try {
      const eth = await detectEthereumProvider({ silent: true });
      if (!eth || !eth.isMetaMask) {
        setError('MetaMask is not installed. Install it from metamask.io.');
        return;
      }
      const provider = new ethers.providers.Web3Provider(eth);
      const accounts = await provider.send('eth_requestAccounts', []);
      const net = await provider.getNetwork();
      setAccount(accounts.length ? accounts[0] : null);
      setChainId('0x' + net.chainId.toString(16));
      setJustConnected(true);
    } catch (err) {
      // 4001 = user rejected; -32002 = request pending
      if (err.code === 4001) setError('Connection rejected by user.');
      else if (err.code === -32002) setError('Connection request already pending in MetaMask.');
      else setError(err.message || 'Failed to connect wallet.');
    }
  }, [setAccount, setChainId, setError]);

  useEffect(() => {
    const eth = window.ethereum;
    if (!eth) return;

    const handleAccounts = (accounts) => {
      setAccount(accounts.length ? accounts[0] : null);
    };
    const handleChain = (cid) => setChainId(cid);

    eth.on('accountsChanged', handleAccounts);
    eth.on('chainChanged', handleChain);

    return () => {
      eth.removeListener('accountsChanged', handleAccounts);
      eth.removeListener('chainChanged', handleChain);
    };
  }, [setAccount, setChainId]);

  return { account, chainId, error, connect };
}
