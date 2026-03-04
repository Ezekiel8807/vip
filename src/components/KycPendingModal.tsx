import StatusModal from './StatusModal';

interface KycPendingModalProps {
  showKycPendingModal: boolean;
  setShowKycPendingModal: (show: boolean) => void;
}

export default function KycPendingModal({
  showKycPendingModal,
  setShowKycPendingModal,
}: KycPendingModalProps) {
  return (
    <StatusModal
      open={showKycPendingModal}
      type="info"
      onClose={() => setShowKycPendingModal(false)}
      description="Your KYC is pending. You will receive an email once it has been verified."
    />
  );
}
