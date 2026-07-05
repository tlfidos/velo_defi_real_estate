# List of changes in the project with a reasoning and further development proposals
## What has been changed
1. Implemented a simple app internal state with jotai's atoms (see `src\atoms\walletAtoms`).
2. Added a custom hook that handles connection, account changes and errors (`src\hooks\useWallet`).
3. Added two portals in order to handle account address informing and potential connection errors (`src\components\modals`). They're called in a wrapping container `src\components\ConnectWallet\WalletControls.jsx`.
4. Implemented a custom button component used for a connection (`src\components\ConnectWallet\ConnectWalletButton.jsx`) whose props let to adjust styling depending on a screen resolution.
5. Applied the portals and the custom button in a navbar component (`src\components\layout\Navbar.jsx`) fixing its responsiveness, too.
6. [BACKEND] Removed a suspicious import and code execution from auth controller.
## Design decisions
1. Separating a connection handling logic from presentation components, ie the custom connection button so as the presentation layer is independent from the connection logic, also in case of changing a chain provider.
2. Moving forward with Bootstrap for styling, see the error & address info portals, in order not to mix Tailwind and Bootstrap and keep close to React-centered tools like react-dom lib etc.
3. Usage of detectEthereumProvider class for a connection handling instead of simple window.ethereum for the security concerns (window.ethereum can be overwritten).
4. Style choice in ConnectWalletButton through a `variant` prop instead of passing a class - more declarative way that gives more control over the styling.
## What else should be done
1. There's still Tailwind used for styling of mobile - inconsistent.
2. chainId verifiaction - in order to avoid sending a transaction to a wrong chain.
3. Personal signature implementation - an address presented on the front shouldn't be accepted without a authentication, because a connected address can be replaced maliciously.
4. Backend-side: input validation (agains NoSQL injection); JWT check + cookie usage (httpOnly, secure, sameSite) implementation.