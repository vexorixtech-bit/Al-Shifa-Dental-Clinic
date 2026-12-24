
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'

const treatmentResults = [
  {
    title: 'Orthodontic Treatment',
    before: '/images/reviews/orthodontic-before.jpeg',
    after: '/images/reviews/orthodontic-after.jpeg',
  },
  {
    title: 'Smile Transformation',
    before: '/images/reviews/smile-result-before.jpeg',
    after: '/images/reviews/smile-result-after.jpeg',
  },
  {
    title: 'Patient Treatment',
    before: '/images/reviews/patient-teeth.jpeg',
    after: '/images/reviews/patient-braces.jpeg',
  },
]

export default function Reviews() {
  return (
    <section
      id="reviews"
      className="relative overflow-hidden bg-mist py-16 lg:py-20"
    >
      <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-10">

        <Reveal>
          <SectionHeading
            align="center"
            label="Patient Results"
            title={
              <>
                Real smiles,
                <span className="italic text-brand-700">
                  {' '}beautiful transformations.
                </span>
              </>
            }
            description="Explore patient treatment photographs from Al Shifa Dental Clinic."
          />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {treatmentResults.map((item, index) => (
            <Reveal key={item.title} delay={index * 100}>
              <article className="h-full overflow-hidden rounded-2xl border border-brand-900/10 bg-white shadow-sm">

                {/* Before and After Images */}
                <div className="grid grid-cols-2 gap-1 bg-brand-50 p-2">

                  <div className="min-w-0">
                    <span className="mb-2 block text-center text-[10px] font-bold uppercase tracking-wider text-brand-900">
                      Before
                    </span>

                    <img
                      src={item.before}
                      alt={`${item.title} before treatment`}
                      className="h-40 w-full rounded-lg bg-white object-contain"
                      loading="lazy"
                    />
                  </div>

                  <div className="min-w-0">
                    <span className="mb-2 block text-center text-[10px] font-bold uppercase tracking-wider text-brand-900">
                      After
                    </span>

                    <img
                      src={item.after}
                      alt={`${item.title} after treatment`}
                      className="h-40 w-full rounded-lg bg-white object-contain"
                      loading="lazy"
                    />
                  </div>

                </div>

                {/* Card Details */}
                <div className="p-4">
                  <h3 className="font-display text-lg font-semibold text-brand-950">
                    {item.title}
                  </h3>

                  <p className="mt-1 text-xs text-slate-600">
                    Before and after comparison
                  </p>
                </div>

              </article>
            </Reveal>
          ))}

        </div>
      </div>
    </section>
  )
}