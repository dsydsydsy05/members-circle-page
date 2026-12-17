const faqs = [
  ["Is there an age requirement?", "No. You must be 18+ to sign the lease, and that's the only requirement."],
  ["Do I need to be a student at a Boston school?", "No. Students from any school are welcome, and so are people who aren't students."],
  ["What stage does my startup need to be at?", "Any stage, as long as you're actively building."],
  ["Can my co-founder and I both apply?", "Yes. Each person submits their own application."],
  ["What does the ~$2,000/month cover?", "Your room, 5 chef-cooked dinners a week, studio access, and all house programming. [Details to be confirmed]"],
  ["Is it a full-year commitment?", "Yes. 12 months, starting May 2027."],
  ["Do I have to be on camera?", "No. Tell us how comfortable you are in the application."],
];

/** What follows the tour, out on the snow: the FAQ as a slim closed accordion. */
export function HackerHouseIntroduction() {
  return (
    <section className="hh-content hh-snow-faq" aria-labelledby="hh-faq">
      <h2 id="hh-faq">FAQ</h2>
      <div className="hh-faq">
        {faqs.map(([question, answer]) => (
          <details key={question}>
            <summary>
              {question}
              <span aria-hidden="true">+</span>
            </summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
