/* Illustrative product mock-ups (vector). Zorfly has no screenshots supplied, so every screen here is labelled
   "Illustrative" where it is shown and carries no real names, figures or results. */

export function TestMock({ big = false }: { big?: boolean }) {
  return (
    <div className={`zm${big ? " zm-big" : ""}`} role="img" aria-label="Illustrative mistake finding test: a short passage with a spelling mistake, a grammar mistake and a formatting mistake highlighted">
      <div className="zm-head"><b>Find the mistakes</b><span className="zm-tag">Illustrative example</span></div>
      <p className="zm-passage" aria-hidden="true">
        Please send the <mark className="zm-m zm-s">recieved</mark> invoices to the finance team by <mark className="zm-m zm-a">fryday</mark>.{" "}
        <mark className="zm-m zm-g">Their</mark> is <mark className="zm-m zm-f">no  need</mark> to attach the draft.
      </p>
      <div className="zm-row" aria-hidden="true"><span className="zm-s">Spelling</span><span className="zm-g">Grammar</span><span className="zm-f">Formatting</span></div>
    </div>
  );
}
