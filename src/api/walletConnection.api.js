import detectEthereumProvider from '@metamask/detect-provider';
import { ethers } from 'ethers';

async function connectWallet() {
  const eth = await detectEthereumProvider({ silent: true });
  if (!eth) throw new Error('MetaMask not installed');

  const provider = new ethers.providers.Web3Provider(eth);
  const accounts = await provider.send('eth_requestAccounts', []);
  const signer = provider.getSigner();
  return {
    address: accounts[0],
    signer
  };
}
