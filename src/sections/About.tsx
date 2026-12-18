import { aboutParagraphs } from '../data/portfolio';
import SectionHeader from '../components/SectionHeader';

export default function About() {
  const [lead, ...rest] = aboutParagraphs;
  return (
    <section id="about" aria-labelledby="about-title" className="page py-16 lg:py-20">
      <SectionHeader
        titleId="about-title"
        title="About"
        intro={
          <>
            <p className="font-serif text-[1.45rem] leading-[1.45] text-ink sm:text-[1.6rem]">{lead}</p>
            {rest.map((p) => (
              <p key={p} className="mt-5">
                {p}
              </p>
            ))}
          </>
        }
      />
    </section>
  );
}
