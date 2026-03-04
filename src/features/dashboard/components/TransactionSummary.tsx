import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { getCoinDetails } from '@/lib/helpers/getCoinDetails';
import { truncateTransactionId } from '@/lib/helpers/truncateTransactionId';
import { toBlob } from 'html-to-image';
import { useEffect, useRef, useState } from 'react';
import { FiArrowUpRight } from 'react-icons/fi';
import { IoShareSocialOutline } from 'react-icons/io5';
import { MdOutlineFileDownload } from 'react-icons/md';

interface WithdrawalTransactionSummaryProps {
  selectedWithdrawalType?: 'external' | 'username' | 'default-bank' | null;
  withdrawalDetails?: ConfirmTransactionData & {
    network: AssetNetworkValue;
    coin: CoinType;
    address?: string;
    username?: string;
    recipientFullname?: string;
    gasFee?: GasFee;
    total?: number;
    transferNote?: string;
  };
}

export default function WithdrawalTransactionSummary({
  withdrawalDetails,
  selectedWithdrawalType,
}: WithdrawalTransactionSummaryProps) {
  const coinDetails = getCoinDetails(withdrawalDetails?.coin);
  const [isSharing, setIsSharing] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [shouldRenderHidden, setShouldRenderHidden] = useState(false);

  const { toast } = useToast();

  const visibleRef = useRef<HTMLDivElement>(null);
  const hiddenRef = useRef<HTMLDivElement>(null);
  const styleElementRef = useRef<HTMLStyleElement | null>(null);

  const cleanupTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const printContainerRef = useRef<HTMLDivElement | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  const cleanupElements = () => {
    if (printContainerRef.current && document.body.contains(printContainerRef.current)) {
      document.body.removeChild(printContainerRef.current);
      printContainerRef.current = null;
    }
    if (styleElementRef.current && document.head.contains(styleElementRef.current)) {
      document.head.removeChild(styleElementRef.current);
      styleElementRef.current = null;
    }
  };

  // Clean up effect when the component unmount
  useEffect(() => {
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }

      if (cleanupTimeoutRef.current) {
        clearTimeout(cleanupTimeoutRef.current);
      }

      cleanupElements();
    };
  }, []);

  const handleDownload = () => {
    if (isDownloading) return;

    setIsDownloading(true);

    const logoSrc = '/images/bonuspay-logo-blue.svg';
    const receiptElement = visibleRef.current;
    if (!receiptElement) {
      setIsDownloading(false);
      return;
    }

    const img = new Image();
    img.src = logoSrc;

    img.onload = () => {
      if (cleanupTimeoutRef.current) {
        clearTimeout(cleanupTimeoutRef.current);
      }

      cleanupElements();

      const setupPrint = () => {
        const printContainer = document.createElement('div');
        printContainer.id = 'print-container';
        printContainerRef.current = printContainer;

        const headerDiv = document.createElement('div');
        headerDiv.innerHTML = `
        <div class="pdf-header">
          <div class="logo-container">
             <img src="${logoSrc}" alt="Bpayex" class="pdf-logo" />
          </div>
          <h2 class="pdf-title">Transaction Summary</h2>
          <p class="pdf-date">${new Date().toLocaleString()}</p>
        </div>
        <hr class="pdf-divider" />
      `;

        const clone = receiptElement.cloneNode(true) as HTMLElement;

        printContainer.appendChild(headerDiv);
        printContainer.appendChild(clone);

        // Prevents blocking UI thread
        requestAnimationFrame(() => {
          document.body.appendChild(printContainer);

          const style = document.createElement('style');
          styleElementRef.current = style;
          style.innerHTML = `
          #print-container { display: none; }
          @media print {
            @page { size: portrait; margin: 20mm; }
            body > *:not(#print-container) { display: none !important; }
            #print-container {
              display: block !important;
              position: absolute;
              top: 0; left: 0; width: 100%;
              font-family: sans-serif;
              color: black;
              background: white;
            }

            .pdf-header { text-align: center; margin-bottom: 30px; }

            
            .pdf-logo {
              width: 150px;  
              height: auto;
              display: block;
              margin: 0 auto;
            }

            .pdf-title { font-size: 16px; font-weight: 600; margin-top: 10px; color: #555; text-transform: uppercase; letter-spacing: 1px; }
            .pdf-date { font-size: 10px; color: #888; margin-top: 5px; }
            .pdf-divider { border: none; border-top: 1px dashed #ccc; margin-bottom: 30px; }

            #print-container > div:last-child { max-width: 500px; margin: 0 auto; }
            #print-container * { color: black !important; visibility: visible !important; }
            #print-container .primary-border { border: 1px solid #ddd !important; }

            #print-container .bg-tertiary-green {
              background-color: #10B981 !important;
              color: white !important;
              -webkit-print-color-adjust: exact;
              print-color-adjust: exact;
            }
            #print-container .bg-tertiary-green svg { fill: white !important; stroke: white !important; }
          }
        `;

          document.head.appendChild(style);

          window.print();

          cleanupTimeoutRef.current = setTimeout(() => {
            cleanupElements();
            cleanupTimeoutRef.current = null;
            setIsDownloading(false);
          }, 1000);
        });
      };

      if ('requestIdleCallback' in window) {
        requestIdleCallback(setupPrint);
      } else {
        setupPrint();
      }
    };

    img.onerror = () => {
      setIsDownloading(false);
      toast({
        description: 'Logo could not be loaded, printing without it.',
      });
    };
  };

  const handleShare = async () => {
    if (isSharing) return;

    if (!shouldRenderHidden) {
      setShouldRenderHidden(true);
      await new Promise((resolve) => {
        setTimeout(resolve, 100);
      });
    }

    if (!hiddenRef.current) return;
    setIsSharing(true);

    // To cancel async image generation if user navigates away
    abortControllerRef.current = new AbortController();
    const { signal } = abortControllerRef.current;

    try {
      if (signal.aborted) throw new Error('Operation aborted');

      const fontTimeout = new Promise((resolve) => {
        setTimeout(resolve, 5000);
      });
      await Promise.race([document.fonts.ready, fontTimeout]);

      if (signal.aborted) throw new Error('Operation aborted');

      const blob = await toBlob(hiddenRef.current, {
        cacheBust: true,
        pixelRatio: 2,
        backgroundColor: '#ffffff',

        style: {
          display: 'block',
          opacity: '1',
          visibility: 'visible',
        },
      });

      if (signal.aborted) throw new Error('Operation aborted');

      if (!blob) throw new Error('Failed to generate image');

      const file = new File([blob], `receipt-${Date.now()}.png`, { type: 'image/png' });

      const shareData = {
        title: 'Withdrawal Receipt',
        text: `Withdrawal of ${withdrawalDetails?.amount} ${withdrawalDetails?.coin.toUpperCase()} via Bpayex`,
        files: [file],
      };

      if (navigator.canShare && navigator.canShare(shareData)) {
        await navigator.share(shareData);
      } else {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `receipt-${Date.now()}.png`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        toast({
          description: 'Sharing files not supported on this browser. Receipt downloaded instead.',
        });
      }
    } catch (err) {
      if (err instanceof Error && err.message === 'Operation aborted') {
        return;
      }

      // eslint-disable-next-line no-console
      console.error('Error sharing:', err);
      toast({
        variant: 'destructive',
        description: 'Failed to share receipt.',
      });
    } finally {
      setIsSharing(false);
      abortControllerRef.current = null;
    }
  };

  return (
    <div className="space-y-2">
      <div ref={visibleRef} className="space-y-2">
        <div className="rounded-10 primary-border border p-3">
          <div className="relative w-fit">
            <coinDetails.CoinLogo />
            <div className="absolute -bottom-1 right-0 rounded-full border-[2.5px] border-white bg-white text-[8px]">
              <FiArrowUpRight className="rounded-full bg-tertiary-green text-white" />
            </div>
          </div>
          <p className="text-sm text-grey-3">
            Withdraw {withdrawalDetails?.coin.toUpperCase()} ({coinDetails.coinNetwork})
          </p>
          <p className="text-sm font-bold leading-6">
            {withdrawalDetails?.amount} {withdrawalDetails?.coin.toUpperCase()}
          </p>
        </div>

        <ul className="space-y-2">
          <li>
            <p className="text-sm text-grey-3">Amount in USD</p>
            <p className="text-sm font-semibold leading-6">
              ${withdrawalDetails?.amountUSD.toLocaleString()}
            </p>
          </li>
          <li>
            <p className="text-sm text-grey-3">Withdraw to:</p>
            <div className="text-sm font-semibold leading-6">
              {withdrawalDetails?.address ? (
                <span>{truncateTransactionId(withdrawalDetails.address)}</span>
              ) : (
                <>
                  <span>{`@${withdrawalDetails?.username}`}</span>{' '}
                  <span>({withdrawalDetails?.recipientFullname})</span>
                </>
              )}
            </div>
          </li>

          {selectedWithdrawalType !== 'username' && (
            <>
              <li>
                <p className="text-sm text-grey-3">Network:</p>
                <p className="text-sm font-semibold leading-6">{withdrawalDetails?.network}</p>
              </li>

              <li>
                <p className="text-sm text-grey-3">Transaction Fees:</p>
                <p className="text-sm font-semibold leading-6">
                  {(withdrawalDetails?.gasFee && withdrawalDetails?.gasFee.bpayexGasFee) || 0}{' '}
                  {withdrawalDetails?.coin.toUpperCase()}
                </p>
              </li>
            </>
          )}
        </ul>

        <div className="flex flex-col gap-y-4">
          <div className="rounded-10 primary-border border p-3">
            <p className="text-sm text-grey-3">You received</p>
            <p className="text-xl font-extrabold leading-6">
              {withdrawalDetails?.amount} {withdrawalDetails?.coin.toUpperCase()}
            </p>
            <div className="pt-4">
              <p className="text-sm text-grey-3">Total Withdrawal</p>
              <p className="text-lg font-medium leading-6">
                {selectedWithdrawalType === 'username'
                  ? withdrawalDetails?.amount
                  : withdrawalDetails?.total}{' '}
                {withdrawalDetails?.coin.toUpperCase()}
              </p>
            </div>
          </div>

          {withdrawalDetails?.transferNote && (
            <div className="w-full border border-x-white/10 py-2">
              <p className="text-sm text-grey-3">Transfer Note:</p>
              <p className="text-sm leading-6">{withdrawalDetails?.transferNote}</p>
            </div>
          )}
        </div>
      </div>

      {shouldRenderHidden && (
        <div className="fixed left-[-200vw] top-0 h-auto w-auto overflow-hidden">
          <div ref={hiddenRef} className="w-[450px] bg-white text-black/80">
            <div className="border border-gray-100 bg-white p-8">
              <div className="mb-6 flex flex-col items-center justify-center text-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/bonuspay-logo-blue.svg"
                  alt="Bpayex"
                  className="mb-3 h-auto w-32 object-contain"
                />
                <h2 className="text-[16px] font-semibold uppercase tracking-wide text-gray-700">
                  Transaction Summary
                </h2>
                <p className="mt-1 text-xs text-gray-400">{new Date().toLocaleString()}</p>
              </div>

              <hr className="mb-6 border-dashed border-gray-300" />

              <div>
                <div className="rounded-10 primary-border border p-3">
                  <div className="relative w-fit">
                    <coinDetails.CoinLogo />
                    <div className="absolute -bottom-1 right-0 rounded-full border-[2.5px] border-white bg-white text-[8px]">
                      <FiArrowUpRight className="rounded-full bg-tertiary-green text-white" />
                    </div>
                  </div>
                  <p className="text-sm text-grey-3">
                    Withdraw {withdrawalDetails?.coin.toUpperCase()} ({coinDetails.coinNetwork})
                  </p>
                  <p className="text-sm font-bold leading-6">
                    {withdrawalDetails?.amount} {withdrawalDetails?.coin.toUpperCase()}
                  </p>
                </div>

                <ul className="space-y-2">
                  <li>
                    <p className="text-sm text-grey-3">Amount in USD</p>
                    <p className="text-sm font-semibold leading-6">
                      ${withdrawalDetails?.amountUSD.toLocaleString()}
                    </p>
                  </li>
                  <li>
                    <p className="text-sm text-grey-3">Withdraw to:</p>
                    <div className="text-sm font-semibold leading-6">
                      {withdrawalDetails?.address ? (
                        <span>{truncateTransactionId(withdrawalDetails.address)}</span>
                      ) : (
                        <>
                          <span>{`@${withdrawalDetails?.username}`}</span>{' '}
                          <span>({withdrawalDetails?.recipientFullname})</span>
                        </>
                      )}
                    </div>
                  </li>

                  {selectedWithdrawalType !== 'username' && (
                    <>
                      <li>
                        <p className="text-sm text-grey-3">Network:</p>
                        <p className="text-sm font-semibold leading-6">
                          {withdrawalDetails?.network}
                        </p>
                      </li>

                      <li>
                        <p className="text-sm text-grey-3">Transaction Fees:</p>
                        <p className="text-sm font-semibold leading-6">
                          {(withdrawalDetails?.gasFee && withdrawalDetails?.gasFee.bpayexGasFee) ||
                            0}{' '}
                          {withdrawalDetails?.coin.toUpperCase()}
                        </p>
                      </li>
                    </>
                  )}
                </ul>

                <div className="flex flex-col gap-y-4">
                  <div className="rounded-10 primary-border border p-3">
                    <p className="text-sm text-grey-3">You received</p>
                    <p className="text-xl font-extrabold leading-6">
                      {withdrawalDetails?.amount} {withdrawalDetails?.coin.toUpperCase()}
                    </p>
                    <div className="pt-4">
                      <p className="text-sm text-grey-3">Total Withdrawal</p>
                      <p className="text-lg font-medium leading-6">
                        {selectedWithdrawalType === 'username'
                          ? withdrawalDetails?.amount
                          : withdrawalDetails?.total}{' '}
                        {withdrawalDetails?.coin.toUpperCase()}
                      </p>
                    </div>
                  </div>

                  {withdrawalDetails?.transferNote && (
                    <div className="w-full border border-x-white/10 py-2">
                      <p className="text-sm text-grey-3">Transfer Note:</p>
                      <p className="text-sm leading-6">{withdrawalDetails?.transferNote}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="flex justify-end gap-2.5">
        <Button
          onClick={handleDownload}
          variant="outline"
          disabled={isDownloading}
          className="mt-5 w-full sm:w-[10.063rem]"
        >
          <MdOutlineFileDownload className="size-4" /> <span>Download</span>
        </Button>
        <Button
          onClick={handleShare}
          disabled={isSharing}
          className="mt-5 block w-full sm:w-[10.063rem]"
        >
          <IoShareSocialOutline className="size-4" /> <span>Share</span>
        </Button>
      </div>
    </div>
  );
}
