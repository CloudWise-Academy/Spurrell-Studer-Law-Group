import { Card } from "@/components/ui/card";

const attorneys = [
  {
    name: "Donald E. Spurrell",
    title: "Attorney",
    specialization: "Criminal Defense, Personal Injury, Civil Litigation",
    bio: "Donald E. Spurrell received his law degree from Nashville School of Law and has practiced in the Tri-Cities area since 1987. His comprehensive training as a trial attorney has included graduation from the National Criminal Defense College and years of concentrated training in Federal and Tennessee state civil and criminal practice areas, including appellate practice in both state and federal courts. He is a capital case qualified lawyer and has been trial counsel in numerous capital murder and first degree murder cases. He has tried over a hundred jury trials in a broad spectrum of civil and criminal cases in both federal and state courts. He has handled thousands more cases ranging from serious injury, wrongful death, police and jail abuse cases, medical negligence, criminal sentencing, civil forfeiture to business litigation. When he isn't practicing law, you might find him building a wooden boat, playing a game of tennis, or spending time with his family on the St. Lawrence River.",
  },
  {
    name: "Grace E. Studer",
    title: "Attorney",
    specialization: "Personal Injury, Family Law, Civil Litigation",
    bio: "Grace E. Studer received her law degree from Charleston School of Law in 2017 where she graduated with magna cum laude honors. During her time at law school, Grace was selected for Charleston Law Review where she held the position of Associate Managing Editor. Prior to moving back home to East Tennessee, Grace defended top clients in Washington State against accident and injury claims and volunteered her legal services to a legal aid clinic defending individuals facing evictions. Grace and her father, Don Spurrell, formed Spurrell & Studer Law Group, PLLC, to bring high-quality legal services to their hometown. The father-daughter team handles injury and accident cases, including wrongful death and medical malpractice claims, and complex criminal cases in both state and federal court. Grace also handles family law cases, including divorces and custody disputes, and other complex civil litigation including defamation and Title IX matters. She is known for her dedication to her clients and their cases and her caring but strong approach. When she isn't practicing law, you can find her hiking with her husband and two dogs, traveling, or crafting.",
  },
];

export const AttorneyTeam = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container px-4 mx-auto">
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {attorneys.map((attorney, index) => (
            <Card
              key={index}
              className="overflow-hidden hover-lift border-border/50"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="aspect-[4/3] bg-gradient-to-br flex items-center justify-center" style={{ background: 'linear-gradient(to bottom right, #e8dfd6, #d4c5b9)' }}>
                <div className="text-center">
                  <div className="w-24 h-24 mx-auto mb-3 rounded-full flex items-center justify-center" style={{ backgroundColor: 'rgba(212, 197, 185, 0.5)' }}>
                    <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 20 20" style={{ color: '#8b7d6b' }}>
                      <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="font-medium" style={{ color: '#8b7d6b' }}>Photo Coming Soon</p>
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-3xl font-semibold mb-2" style={{ color: '#1a5f7a' }}>{attorney.name}</h3>
                <p className="font-medium mb-2" style={{ color: '#2d8a9e' }}>{attorney.title}</p>
                <p className="text-sm text-muted-foreground mb-4 font-semibold">{attorney.specialization}</p>
                <p className="text-foreground/80 leading-relaxed">{attorney.bio}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
