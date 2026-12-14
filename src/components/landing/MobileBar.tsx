import { APP_REGISTER_URL, TRIAL_LABEL } from "@/data/lumosData";

export function MobileBar() {
  return (
    <div className="lm-mbar">
      <a className="lm-btn lm-btn--full" href={APP_REGISTER_URL}>
        {TRIAL_LABEL}
      </a>
    </div>
  );
}
