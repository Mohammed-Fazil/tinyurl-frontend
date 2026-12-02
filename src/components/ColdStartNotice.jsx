import { ClockIcon } from "./icons";

function ColdStartNotice() {
  return (
    <div className="notice" role="note">
      <ClockIcon size={16} />
      <p>
        <strong>Demo backend on Render.</strong> It sleeps when idle, so the
        first request can take 3–5 minutes to wake up.
      </p>
    </div>
  );
}

export default ColdStartNotice;
