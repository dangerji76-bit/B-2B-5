import { Info } from 'lucide-react';

export default function DisclaimerBanner() {
  return (
    <div className="disclaimer-bar" role="region" aria-label="Independence Disclosure">
      <div className="container">
        <Info size={16} aria-hidden="true" />
        <span>
          <strong>Independent Educational Resource:</strong> PrintCare Hub is not affiliated with,
          endorsed by, or an authorized service center for Canon, HP, or Epson.
        </span>
      </div>
    </div>
  );
}
