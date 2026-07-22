// Animated ECG/pulse line — the product signature.
export default function Ecg({ color }) {
  const stroke = color || "var(--mint)";
  return (
    <svg className="ecg" viewBox="0 0 1200 40" preserveAspectRatio="none" aria-hidden="true">
      <path
        style={{ stroke }}
        d="M0,20 L120,20 L150,20 L165,8 L180,32 L195,20 L320,20 L340,20 L355,4 L372,36 L388,20 L520,20
           L545,20 L560,10 L575,30 L590,20 L720,20 L742,20 L757,6 L773,34 L789,20 L920,20
           L945,20 L960,9 L975,31 L990,20 L1120,20 L1200,20"
      />
    </svg>
  );
}
