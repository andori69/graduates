import { Link } from 'react-router-dom';
import { ArrowLeft, FileText, CheckSquare } from 'lucide-react';

const Questionnaire = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="gradient-hero py-20 pt-24">
        <div className="container mx-auto px-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-primary-foreground/70 hover:text-accent transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 rounded-2xl bg-gold/20 flex items-center justify-center">
              <FileText className="w-8 h-8 text-gold" />
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground">
              Questionnaire
            </h1>
          </div>
          <p className="text-primary-foreground/80 text-lg max-w-2xl">
            Please answer the following questions honestly. Put a check mark (✔) on the space allocated before each item for those questions requiring a check mark which would correspond to your answer.
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-5xl mx-auto">
          <div className="bg-card border border-border rounded-2xl p-8 md:p-12 space-y-10 shadow-lg">
            
            {/* General Information */}
            <section className="relative">
              <div className="absolute -left-4 top-0 w-1 h-full bg-gradient-to-b from-primary to-gold rounded-full"></div>
              <h2 className="font-display text-2xl font-bold text-foreground mb-6 pb-3 border-b-2 border-primary/20 flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <span className="text-primary font-bold">GI</span>
                </div>
                General Information
              </h2>
              <div className="space-y-4 text-sm">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-foreground mb-2 font-medium">Name:</label>
                    <div className="min-h-[24px] text-muted-foreground/60">____________________________________</div>
                  </div>
                  <div>
                    <label className="block text-foreground mb-2 font-medium">Year Graduated:</label>
                    <div className="min-h-[24px] text-muted-foreground/60">__________</div>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-foreground mb-2 font-medium">Date of Birth:</label>
                    <div className="min-h-[24px] text-muted-foreground/60">______________________________</div>
                  </div>
                  <div>
                    <label className="block text-foreground mb-2 font-medium">Place of Birth:</label>
                    <div className="min-h-[24px] text-muted-foreground/60">_____________</div>
                  </div>
                </div>
                <div>
                  <label className="block text-foreground mb-2 font-medium">Permanent Address:</label>
                  <div className="min-h-[24px] text-muted-foreground/60">__________________________________________________</div>
                </div>
                <div className="flex flex-wrap gap-6 items-center">
                  <label className="text-foreground font-medium">Sex:</label>
                  <label className="flex items-center gap-2 cursor-pointer hover:text-primary transition-colors">
                    <span className="w-4 h-4 border-2 border-muted-foreground rounded hover:border-primary transition-colors"></span>
                    <span>Male</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer hover:text-primary transition-colors">
                    <span className="w-4 h-4 border-2 border-muted-foreground rounded hover:border-primary transition-colors"></span>
                    <span>Female</span>
                  </label>
                </div>
                <div>
                  <label className="block text-foreground mb-2 font-medium">Civil Status:</label>
                  <div className="flex flex-wrap gap-4 mt-2">
                    {['Single', 'Married', 'Widow', 'Separated', 'Single Parent'].map((status) => (
                      <label key={status} className="flex items-center gap-2 cursor-pointer hover:text-primary transition-colors">
                        <span className="w-4 h-4 border-2 border-muted-foreground rounded hover:border-primary transition-colors"></span>
                        <span>{status}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-foreground mb-2 font-medium">If married, how many children:</label>
                  <div className="min-h-[24px] inline-block w-32 text-muted-foreground/60">__________</div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-foreground mb-2 font-medium">Telephone Number:</label>
                    <div className="min-h-[24px] text-muted-foreground/60">__________________</div>
                  </div>
                  <div>
                    <label className="block text-foreground mb-2 font-medium">Mobile Number:</label>
                    <div className="min-h-[24px] text-muted-foreground/60">________________</div>
                  </div>
                </div>
                <div>
                  <label className="block text-foreground mb-2 font-medium">Email Address:</label>
                  <div className="min-h-[24px] text-muted-foreground/60">_______________________________________________________</div>
                </div>
              </div>
            </section>

            {/* Employment Status */}
            <section className="relative">
              <div className="absolute -left-4 top-0 w-1 h-full bg-gradient-to-b from-emerald-light to-primary rounded-full"></div>
              <h2 className="font-display text-2xl font-bold text-foreground mb-8 pb-3 border-b-2 border-primary/20 flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-light/10 flex items-center justify-center">
                  <span className="text-emerald-light font-bold">ES</span>
                </div>
                Employment Status
              </h2>
              <div className="space-y-8">
                {/* Question 1 */}
                <div className="bg-secondary/20 rounded-xl p-6 border-l-4 border-primary">
                  <label className="block text-foreground mb-4 font-semibold text-base">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold mr-3">1</span>
                    Are you presently employed?
                  </label>
                  <div className="flex gap-6 ml-11">
                    <label className="flex items-center gap-2 cursor-pointer hover:text-primary transition-colors group">
                      <span className="w-5 h-5 border-2 border-muted-foreground rounded group-hover:border-primary transition-colors"></span>
                      <span>Yes</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer hover:text-primary transition-colors group">
                      <span className="w-5 h-5 border-2 border-muted-foreground rounded group-hover:border-primary transition-colors"></span>
                      <span>No</span>
                    </label>
                  </div>
                </div>

                {/* Question 2 */}
                <div className="bg-secondary/20 rounded-xl p-6 border-l-4 border-primary">
                  <label className="block text-foreground mb-4 font-semibold text-base">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold mr-3">2</span>
                    Are you working in a:
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 ml-11">
                    {['company', 'public school', 'private school', 'industry', 'others (specify)'].map((option) => (
                      <label key={option} className="flex items-center gap-2 cursor-pointer hover:text-primary transition-colors group">
                        <span className="w-5 h-5 border-2 border-muted-foreground rounded group-hover:border-primary transition-colors"></span>
                        <span>{option}</span>
                        {option === 'others (specify)' && (
                          <div className="min-h-[20px] inline-block w-32 ml-2 text-muted-foreground/60">______________</div>
                        )}
                      </label>
                    ))}
                  </div>
                </div>

                {/* Question 3 */}
                <div className="bg-secondary/20 rounded-xl p-6 border-l-4 border-primary">
                  <label className="block text-foreground mb-4 font-semibold text-base">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold mr-3">3</span>
                    What kind of work do you have as of now?
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 ml-11">
                    {['Teacher', 'Researcher', 'Call Center', 'Sales Lady', 'Self-tutor', 'Advertiser', 'others (specify)'].map((option) => (
                      <label key={option} className="flex items-center gap-2 cursor-pointer hover:text-primary transition-colors group">
                        <span className="w-5 h-5 border-2 border-muted-foreground rounded group-hover:border-primary transition-colors"></span>
                        <span>{option}</span>
                        {option === 'others (specify)' && (
                          <div className="min-h-[20px] inline-block w-32 ml-2 text-muted-foreground/60">_________________</div>
                        )}
                      </label>
                    ))}
                  </div>
                </div>

                {/* Question 4 */}
                <div className="bg-secondary/20 rounded-xl p-6 border-l-4 border-primary">
                  <label className="block text-foreground mb-4 font-semibold text-base">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold mr-3">4</span>
                    How did you find work?
                  </label>
                  <div className="flex gap-6 ml-11">
                    <label className="flex items-center gap-2 cursor-pointer hover:text-primary transition-colors group">
                      <span className="w-5 h-5 border-2 border-muted-foreground rounded group-hover:border-primary transition-colors"></span>
                      <span>Difficult</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer hover:text-primary transition-colors group">
                      <span className="w-5 h-5 border-2 border-muted-foreground rounded group-hover:border-primary transition-colors"></span>
                      <span>Not Difficult</span>
                    </label>
                  </div>
                </div>

                {/* Question 5 */}
                <div className="bg-secondary/20 rounded-xl p-6 border-l-4 border-primary">
                  <label className="block text-foreground mb-4 font-semibold text-base">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold mr-3">5</span>
                    Do you have difficulties in your work?
                  </label>
                  <div className="flex gap-6 mb-4 ml-11">
                    <label className="flex items-center gap-2 cursor-pointer hover:text-primary transition-colors group">
                      <span className="w-5 h-5 border-2 border-muted-foreground rounded group-hover:border-primary transition-colors"></span>
                      <span>Yes</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer hover:text-primary transition-colors group">
                      <span className="w-5 h-5 border-2 border-muted-foreground rounded group-hover:border-primary transition-colors"></span>
                      <span>No</span>
                    </label>
                  </div>
                  <div className="ml-11 pl-4 border-l-2 border-primary/30">
                    <label className="block text-foreground mb-3 text-sm font-medium">If Yes, name one major difficulty:</label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {['Time Management issues', 'Behavior of the students', 'Paper works', 'Health problems', 'Communication', 'Interaction of new technology', 'Others, please specify'].map((option) => (
                        <label key={option} className="flex items-center gap-2 cursor-pointer hover:text-primary transition-colors group text-sm">
                          <span className="w-4 h-4 border-2 border-muted-foreground rounded group-hover:border-primary transition-colors"></span>
                          <span>{option}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Question 6 */}
                <div className="bg-secondary/20 rounded-xl p-6 border-l-4 border-primary">
                  <label className="block text-foreground mb-4 font-semibold text-base">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold mr-3">6</span>
                    Present Employment Status
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 ml-11">
                    {['Regular or Permanent', 'Temporary', 'Casual', 'Contractual', 'Self-employed', 'Unemployed', 'Job Order'].map((option) => (
                      <label key={option} className="flex items-center gap-2 cursor-pointer hover:text-primary transition-colors group">
                        <span className="w-5 h-5 border-2 border-muted-foreground rounded group-hover:border-primary transition-colors"></span>
                        <span>{option}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Question 7 */}
                <div className="bg-secondary/20 rounded-xl p-6 border-l-4 border-primary">
                  <label className="block text-foreground mb-4 font-semibold text-base">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold mr-3">7</span>
                    What were the works you landed after graduation and specify the length of service.
                  </label>
                  <div className="ml-11 overflow-x-auto">
                    <table className="w-full border border-border text-sm">
                      <thead>
                        <tr className="bg-primary/10">
                          <th className="border border-border p-3 text-left font-semibold">Work</th>
                          <th className="border border-border p-3 text-left font-semibold">Kind of Work</th>
                          <th className="border border-border p-3 text-left font-semibold">Length of Service</th>
                          <th className="border border-border p-3 text-left font-semibold">Place of Work</th>
                        </tr>
                      </thead>
                      <tbody>
                        {['First Work', 'Second Work', 'Third Work', 'Fourth Work', 'Fifth Work'].map((work) => (
                          <tr key={work} className="hover:bg-secondary/30 transition-colors">
                            <td className="border border-border p-3 font-medium">{work}</td>
                            <td className="border border-border p-3">
                              <div className="min-h-[24px] text-muted-foreground/60">___________</div>
                            </td>
                            <td className="border border-border p-3">
                              <div className="min-h-[24px] text-muted-foreground/60">_____________</div>
                            </td>
                            <td className="border border-border p-3">
                              <div className="min-h-[24px] text-muted-foreground/60">____________</div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Question 8 */}
                <div className="bg-secondary/20 rounded-xl p-6 border-l-4 border-primary">
                  <label className="block text-foreground mb-4 font-semibold text-base">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold mr-3">8</span>
                    Were your jobs related to your course, BSEd Biology?
                  </label>
                  <div className="flex gap-6 ml-11">
                    <label className="flex items-center gap-2 cursor-pointer hover:text-primary transition-colors group">
                      <span className="w-5 h-5 border-2 border-muted-foreground rounded group-hover:border-primary transition-colors"></span>
                      <span>Yes</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer hover:text-primary transition-colors group">
                      <span className="w-5 h-5 border-2 border-muted-foreground rounded group-hover:border-primary transition-colors"></span>
                      <span>No</span>
                    </label>
                  </div>
                </div>

                {/* Question 9 */}
                <div className="bg-secondary/20 rounded-xl p-6 border-l-4 border-primary">
                  <label className="block text-foreground mb-4 font-semibold text-base">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold mr-3">9</span>
                    How long did it take you to land your first job?
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 ml-11">
                    {['less than a month', '1 to 6 months', '7 to 11 months', 'a year', 'a year to less than 2 years', '2 years to less than 3 years', '3 years to less than 4 years', 'Others, please specify'].map((option) => (
                      <label key={option} className="flex items-center gap-2 cursor-pointer hover:text-primary transition-colors group">
                        <span className="w-5 h-5 border-2 border-muted-foreground rounded group-hover:border-primary transition-colors"></span>
                        <span>{option}</span>
                        {option === 'Others, please specify' && (
                          <div className="min-h-[20px] inline-block w-32 ml-2 text-muted-foreground/60">_______________</div>
                        )}
                      </label>
                    ))}
                  </div>
                </div>

                {/* Question 10 */}
                <div className="bg-secondary/20 rounded-xl p-6 border-l-4 border-primary">
                  <label className="block text-foreground mb-4 font-semibold text-base">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold mr-3">10</span>
                    Did you need any social connections when hunting for your work?
                  </label>
                  <div className="flex gap-6 mb-4 ml-11">
                    <label className="flex items-center gap-2 cursor-pointer hover:text-primary transition-colors group">
                      <span className="w-5 h-5 border-2 border-muted-foreground rounded group-hover:border-primary transition-colors"></span>
                      <span>Yes</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer hover:text-primary transition-colors group">
                      <span className="w-5 h-5 border-2 border-muted-foreground rounded group-hover:border-primary transition-colors"></span>
                      <span>No</span>
                    </label>
                  </div>
                  <div className="ml-11 pl-4 border-l-2 border-primary/30">
                    <label className="block text-foreground mb-3 text-sm font-medium">If Yes, then check in the space provided your social connection</label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {['Family', 'Friends', 'Relatives', 'referral from the employees', 'recommendation from a politician', 'Others, please specify'].map((option) => (
                        <label key={option} className="flex items-center gap-2 cursor-pointer hover:text-primary transition-colors group text-sm">
                          <span className="w-4 h-4 border-2 border-muted-foreground rounded group-hover:border-primary transition-colors"></span>
                          <span>{option}</span>
                          {option === 'Others, please specify' && (
                            <div className="min-h-[20px] inline-block w-32 ml-2 text-muted-foreground/60">________________</div>
                          )}
                        </label>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Question 11 */}
                <div className="bg-secondary/20 rounded-xl p-6 border-l-4 border-primary">
                  <label className="block text-foreground mb-4 font-semibold text-base">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold mr-3">11</span>
                    Do you think your course answers the societal demand?
                  </label>
                  <div className="flex gap-6 ml-11">
                    <label className="flex items-center gap-2 cursor-pointer hover:text-primary transition-colors group">
                      <span className="w-5 h-5 border-2 border-muted-foreground rounded group-hover:border-primary transition-colors"></span>
                      <span>Yes</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer hover:text-primary transition-colors group">
                      <span className="w-5 h-5 border-2 border-muted-foreground rounded group-hover:border-primary transition-colors"></span>
                      <span>No</span>
                    </label>
                  </div>
                </div>

                {/* Question 12 */}
                <div className="bg-secondary/20 rounded-xl p-6 border-l-4 border-primary">
                  <label className="block text-foreground mb-4 font-semibold text-base">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold mr-3">12</span>
                    Was it difficult to land a job?
                  </label>
                  <div className="flex gap-6 ml-11">
                    <label className="flex items-center gap-2 cursor-pointer hover:text-primary transition-colors group">
                      <span className="w-5 h-5 border-2 border-muted-foreground rounded group-hover:border-primary transition-colors"></span>
                      <span>Yes</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer hover:text-primary transition-colors group">
                      <span className="w-5 h-5 border-2 border-muted-foreground rounded group-hover:border-primary transition-colors"></span>
                      <span>No</span>
                    </label>
                  </div>
                </div>

                {/* Question 13 */}
                <div className="bg-secondary/20 rounded-xl p-6 border-l-4 border-primary">
                  <label className="block text-foreground mb-4 font-semibold text-base">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold mr-3">13</span>
                    Have you attended seminars and trainings during college up to the present?
                  </label>
                  <p className="text-sm text-muted-foreground mb-4 ml-11 italic">You may check more than one answer.</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 ml-11">
                    {['Personal Development', 'Values Assessment', 'Environmental Awareness', 'Safety and Precautions', 'Scouting', 'Professional Education', 'Information and Communication Technology', 'Job Fair'].map((option) => (
                      <label key={option} className="flex items-center gap-2 cursor-pointer hover:text-primary transition-colors group">
                        <span className="w-5 h-5 border-2 border-muted-foreground rounded group-hover:border-primary transition-colors"></span>
                        <span>{option}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Question 14 */}
                <div className="bg-secondary/20 rounded-xl p-6 border-l-4 border-primary">
                  <label className="block text-foreground mb-4 font-semibold text-base">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold mr-3">14</span>
                    Did your attendance (refer to #13) help you in landing a job?
                  </label>
                  <div className="flex gap-6 ml-11">
                    <label className="flex items-center gap-2 cursor-pointer hover:text-primary transition-colors group">
                      <span className="w-5 h-5 border-2 border-muted-foreground rounded group-hover:border-primary transition-colors"></span>
                      <span>Yes</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer hover:text-primary transition-colors group">
                      <span className="w-5 h-5 border-2 border-muted-foreground rounded group-hover:border-primary transition-colors"></span>
                      <span>No</span>
                    </label>
                  </div>
                </div>

                {/* Question 15 */}
                <div className="bg-secondary/20 rounded-xl p-6 border-l-4 border-primary">
                  <label className="block text-foreground mb-4 font-semibold text-base">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold mr-3">15</span>
                    Are you a LET passer?
                  </label>
                  <div className="flex gap-6 ml-11">
                    <label className="flex items-center gap-2 cursor-pointer hover:text-primary transition-colors group">
                      <span className="w-5 h-5 border-2 border-muted-foreground rounded group-hover:border-primary transition-colors"></span>
                      <span>Yes</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer hover:text-primary transition-colors group">
                      <span className="w-5 h-5 border-2 border-muted-foreground rounded group-hover:border-primary transition-colors"></span>
                      <span>No</span>
                    </label>
                  </div>
                </div>

                {/* Question 16 */}
                <div className="bg-secondary/20 rounded-xl p-6 border-l-4 border-primary">
                  <label className="block text-foreground mb-4 font-semibold text-base">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold mr-3">16</span>
                    Are you a PBET passer?
                  </label>
                  <div className="flex gap-6 ml-11">
                    <label className="flex items-center gap-2 cursor-pointer hover:text-primary transition-colors group">
                      <span className="w-5 h-5 border-2 border-muted-foreground rounded group-hover:border-primary transition-colors"></span>
                      <span>Yes</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer hover:text-primary transition-colors group">
                      <span className="w-5 h-5 border-2 border-muted-foreground rounded group-hover:border-primary transition-colors"></span>
                      <span>No</span>
                    </label>
                  </div>
                </div>

                {/* Question 17 */}
                <div className="bg-secondary/20 rounded-xl p-6 border-l-4 border-primary">
                  <label className="block text-foreground mb-4 font-semibold text-base">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold mr-3">17</span>
                    If yes (refer to #15), did it help you in landing a job?
                  </label>
                  <div className="flex gap-6 ml-11">
                    <label className="flex items-center gap-2 cursor-pointer hover:text-primary transition-colors group">
                      <span className="w-5 h-5 border-2 border-muted-foreground rounded group-hover:border-primary transition-colors"></span>
                      <span>Yes</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer hover:text-primary transition-colors group">
                      <span className="w-5 h-5 border-2 border-muted-foreground rounded group-hover:border-primary transition-colors"></span>
                      <span>No</span>
                    </label>
                  </div>
                </div>

                {/* Question 18 */}
                <div className="bg-secondary/20 rounded-xl p-6 border-l-4 border-primary">
                  <label className="block text-foreground mb-4 font-semibold text-base">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold mr-3">18</span>
                    Do you have any Civil Service eligibility?
                  </label>
                  <div className="flex gap-6 ml-11">
                    <label className="flex items-center gap-2 cursor-pointer hover:text-primary transition-colors group">
                      <span className="w-5 h-5 border-2 border-muted-foreground rounded group-hover:border-primary transition-colors"></span>
                      <span>Yes</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer hover:text-primary transition-colors group">
                      <span className="w-5 h-5 border-2 border-muted-foreground rounded group-hover:border-primary transition-colors"></span>
                      <span>No</span>
                    </label>
                  </div>
                </div>

                {/* Question 19 */}
                <div className="bg-secondary/20 rounded-xl p-6 border-l-4 border-primary">
                  <label className="block text-foreground mb-4 font-semibold text-base">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold mr-3">19</span>
                    If yes (refer to #17), did it help you in landing a job?
                  </label>
                  <div className="flex gap-6 ml-11">
                    <label className="flex items-center gap-2 cursor-pointer hover:text-primary transition-colors group">
                      <span className="w-5 h-5 border-2 border-muted-foreground rounded group-hover:border-primary transition-colors"></span>
                      <span>Yes</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer hover:text-primary transition-colors group">
                      <span className="w-5 h-5 border-2 border-muted-foreground rounded group-hover:border-primary transition-colors"></span>
                      <span>No</span>
                    </label>
                  </div>
                </div>

                {/* Question 20 */}
                <div className="bg-secondary/20 rounded-xl p-6 border-l-4 border-primary">
                  <label className="block text-foreground mb-4 font-semibold text-base">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold mr-3">20</span>
                    Were you active in extracurricular activities while in school?
                  </label>
                  <div className="flex gap-6 mb-4 ml-11">
                    <label className="flex items-center gap-2 cursor-pointer hover:text-primary transition-colors group">
                      <span className="w-5 h-5 border-2 border-muted-foreground rounded group-hover:border-primary transition-colors"></span>
                      <span>Yes</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer hover:text-primary transition-colors group">
                      <span className="w-5 h-5 border-2 border-muted-foreground rounded group-hover:border-primary transition-colors"></span>
                      <span>No</span>
                    </label>
                  </div>
                  <div className="ml-11 pl-4 border-l-2 border-primary/30">
                    <label className="block text-foreground mb-3 text-sm font-medium">If Yes, what were your inclinations? You may check more than one answer.</label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {['Leadership', 'Music', 'Dance', 'Theatre Arts', 'Drama', 'Sports', 'Journalism', 'Others, please specify'].map((option) => (
                        <label key={option} className="flex items-center gap-2 cursor-pointer hover:text-primary transition-colors group text-sm">
                          <span className="w-4 h-4 border-2 border-muted-foreground rounded group-hover:border-primary transition-colors"></span>
                          <span>{option}</span>
                          {option === 'Others, please specify' && (
                            <div className="min-h-[20px] inline-block w-32 ml-2 text-muted-foreground/60">_________________</div>
                          )}
                        </label>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Question 21 */}
                <div className="bg-secondary/20 rounded-xl p-6 border-l-4 border-primary">
                  <label className="block text-foreground mb-4 font-semibold text-base">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold mr-3">21</span>
                    If you engaged in extracurricular activities while in school, did it help you to land a job?
                  </label>
                  <div className="flex gap-6 ml-11">
                    <label className="flex items-center gap-2 cursor-pointer hover:text-primary transition-colors group">
                      <span className="w-5 h-5 border-2 border-muted-foreground rounded group-hover:border-primary transition-colors"></span>
                      <span>Yes</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer hover:text-primary transition-colors group">
                      <span className="w-5 h-5 border-2 border-muted-foreground rounded group-hover:border-primary transition-colors"></span>
                      <span>No</span>
                    </label>
                  </div>
                </div>

                {/* Question 22 */}
                <div className="bg-secondary/20 rounded-xl p-6 border-l-4 border-primary">
                  <label className="block text-foreground mb-4 font-semibold text-base">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold mr-3">22</span>
                    Was the course you had in college pertinent to your previous and present job?
                  </label>
                  <div className="flex gap-6 ml-11">
                    <label className="flex items-center gap-2 cursor-pointer hover:text-primary transition-colors group">
                      <span className="w-5 h-5 border-2 border-muted-foreground rounded group-hover:border-primary transition-colors"></span>
                      <span>Yes</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer hover:text-primary transition-colors group">
                      <span className="w-5 h-5 border-2 border-muted-foreground rounded group-hover:border-primary transition-colors"></span>
                      <span>No</span>
                    </label>
                  </div>
                </div>

                {/* Question 23 */}
                <div className="bg-secondary/20 rounded-xl p-6 border-l-4 border-primary">
                  <label className="block text-foreground mb-4 font-semibold text-base">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold mr-3">23</span>
                    What skill/s you learned in college did you find useful in your work?
                  </label>
                  <p className="text-sm text-muted-foreground mb-4 ml-11 italic">You may check more than one answer.</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 ml-11">
                    {['Critical Thinking', 'Communication Skills', 'Information Technology Skills', 'Human Relation Skills', 'Entrepreneurial Skills', 'Problem-solving Skills', 'Other skills, please specify'].map((option) => (
                      <label key={option} className="flex items-center gap-2 cursor-pointer hover:text-primary transition-colors group">
                        <span className="w-5 h-5 border-2 border-muted-foreground rounded group-hover:border-primary transition-colors"></span>
                        <span>{option}</span>
                        {option === 'Other skills, please specify' && (
                          <div className="min-h-[20px] inline-block w-32 ml-2 text-muted-foreground/60">___________________</div>
                        )}
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Job Satisfaction */}
            <section className="relative">
              <div className="absolute -left-4 top-0 w-1 h-full bg-gradient-to-b from-gold to-emerald-light rounded-full"></div>
              <h2 className="font-display text-2xl font-bold text-foreground mb-6 pb-3 border-b-2 border-primary/20 flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center">
                  <span className="text-gold font-bold">JS</span>
                </div>
                Job Satisfaction
              </h2>
              <p className="text-sm text-muted-foreground mb-6 italic">Check one response per qualification.</p>
              <div className="overflow-x-auto">
                <table className="w-full border border-border text-sm">
                  <thead>
                    <tr className="bg-gradient-to-r from-primary/10 to-gold/10">
                      <th className="border border-border p-3 text-left font-semibold">Qualification</th>
                      <th className="border border-border p-3 text-center font-semibold">Strongly Disagree</th>
                      <th className="border border-border p-3 text-center font-semibold">Disagree</th>
                      <th className="border border-border p-3 text-center font-semibold">Undecided</th>
                      <th className="border border-border p-3 text-center font-semibold">Agree</th>
                      <th className="border border-border p-3 text-center font-semibold">Strongly Agree</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      'Salary',
                      'Location of Work',
                      'Job security',
                      'Flexibility in scheduling',
                      'Number of working hours per week',
                      'Leave with pay',
                      'Relationship(s) with your supervisors',
                      'Recognition of work accomplished',
                      'Variety of job responsibilities',
                      'Degree of independence associated with your work roles',
                      'Adequate opportunity for period changes in duties',
                      'Opportunity to utilize your skills and talents',
                      'Opportunity to learn new skills',
                      'Support for additional training and education',
                      'Relationship(s) with your coworkers',
                      'Benefits (health insurance, life insurance, etc.)'
                    ].map((qualification) => (
                      <tr key={qualification} className="hover:bg-secondary/20 transition-colors">
                        <td className="border border-border p-3 font-medium">{qualification}</td>
                        {[1, 2, 3, 4, 5].map((col) => (
                          <td key={col} className="border border-border p-3 text-center">
                            <span className="w-5 h-5 border-2 border-muted-foreground rounded inline-block hover:border-primary transition-colors cursor-pointer"></span>
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Questionnaire;
