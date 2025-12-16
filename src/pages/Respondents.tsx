import { Link } from 'react-router-dom';
import { ArrowLeft, Users, CheckCircle, XCircle, BarChart3, GraduationCap, Briefcase } from 'lucide-react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart';

const Respondents = () => {
  const totalRespondents = 80;
  const totalEmployed = 60;
  const totalUnemployed = 20;
  const employmentRate = 75;
  const responseRate = 100;

  // Sex Distribution
  const sexData = [
    { name: 'Female', value: 58, percentage: 72.5, color: '#ec4899' },
    { name: 'Male', value: 22, percentage: 27.5, color: '#3b82f6' },
  ];

  // Civil Status
  const civilStatusData = [
    { name: 'Single', value: 69, percentage: 86.3, color: '#10b981' },
    { name: 'Married', value: 10, percentage: 12.5, color: '#f59e0b' },
    { name: 'Single Parent', value: 1, percentage: 1.3, color: '#ef4444' },
  ];

  // Extracurricular Activities
  const extracurricularData = [
    { name: 'Leadership', value: 18, percentage: 22.5 },
    { name: 'Journalism', value: 9, percentage: 11.25 },
    { name: 'Music', value: 7, percentage: 8.75 },
    { name: 'Sports', value: 6, percentage: 7.5 },
    { name: 'Dance', value: 1, percentage: 1.25 },
    { name: 'Theater Arts', value: 1, percentage: 1.25 },
    { name: 'Volunteer Teaching', value: 1, percentage: 1.25 },
  ];

  // Seminars and Trainings
  const seminarsData = [
    { name: 'Professional Education', value: 67, percentage: 26.4 },
    { name: 'Personal Development', value: 55, percentage: 21.7 },
    { name: 'ICT', value: 42, percentage: 16.5 },
    { name: 'Job Fairs', value: 36, percentage: 14.2 },
    { name: 'Environmental Awareness', value: 33, percentage: 13.0 },
    { name: 'Values Assessment', value: 21, percentage: 8.3 },
    { name: 'Safety and Precautions', value: 17, percentage: 6.7 },
    { name: 'Scouting', value: 4, percentage: 1.6 },
  ];

  // LET Status
  const letData = [
    { name: 'LET Passer', value: 68, percentage: 85, color: '#10b981' },
    { name: 'Did not take', value: 12, percentage: 15, color: '#ef4444' },
  ];

  // Special Skills
  const skillsData = [
    { name: 'Communication Skills', value: 77 },
    { name: 'Critical Thinking', value: 74 },
    { name: 'IT Skills', value: 69 },
    { name: 'Human Relations', value: 50 },
    { name: 'Problem-solving', value: 50 },
    { name: 'Entrepreneurial', value: 23 },
  ];

  // Social Connections
  const socialConnectionsData = [
    { name: 'Friends', value: 20, percentage: 25 },
    { name: 'Employee Referral', value: 14, percentage: 17.5 },
    { name: 'Family', value: 11, percentage: 13.75 },
    { name: 'Relatives', value: 9, percentage: 11.25 },
    { name: 'Political Referral', value: 1, percentage: 1.25 },
    { name: 'Social Media', value: 1, percentage: 1.25 },
  ];

  // Type of Work
  const typeOfWorkData = [
    { name: 'Teacher', value: 46, percentage: 67.6 },
    { name: 'Self-tutor', value: 5, percentage: 7.4 },
    { name: 'Researcher', value: 4, percentage: 5.9 },
    { name: 'Call Center', value: 2, percentage: 2.9 },
    { name: 'Sales', value: 1, percentage: 1.5 },
    { name: 'Others', value: 2, percentage: 2.9 },
  ];

  // Type of Workplace
  const workplaceData = [
    { name: 'Public School', value: 21, percentage: 35.0 },
    { name: 'Private School', value: 20, percentage: 33.3 },
    { name: 'Company', value: 11, percentage: 18.3 },
    { name: 'Industry', value: 3, percentage: 5.0 },
    { name: 'Others', value: 5, percentage: 8.3 },
  ];

  // Employment Status
  const employmentStatusData = [
    { name: 'Regular', value: 27, percentage: 34.62 },
    { name: 'Contractual', value: 24, percentage: 30.77 },
    { name: 'Unemployed', value: 20, percentage: 25.64 },
    { name: 'Self-employed', value: 4, percentage: 5.13 },
    { name: 'Casual', value: 1, percentage: 1.28 },
    { name: 'Job Order', value: 1, percentage: 1.28 },
    { name: 'Temporary', value: 1, percentage: 1.28 },
  ];

  // Employment Rate
  const employmentRateData = [
    { name: 'Employed', value: 60, percentage: 75, color: '#10b981' },
    { name: 'Unemployed', value: 20, percentage: 25, color: '#ef4444' },
  ];

  const colors = [
    '#3b82f6', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6',
    '#06b6d4', '#f97316', '#84cc16', '#eab308', '#14b8a6'
  ];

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
          <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
            Respondents
          </h1>
          <p className="text-primary-foreground/80 text-lg max-w-2xl">
            Presentation and analysis of data gathered from the questionnaire responses of BSEd Biology graduates (2018-2024).
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-12 space-y-10">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-card border border-border rounded-2xl p-6 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
              <Users className="w-6 h-6 text-primary" />
            </div>
            <p className="text-3xl font-display font-bold text-foreground mb-1">
              {totalRespondents}
            </p>
            <p className="text-muted-foreground">Total Respondents</p>
            <p className="text-sm text-primary mt-2">
              BSEd Biology graduates 2018-2024
            </p>
          </div>

          <div className="bg-card border border-border rounded-2xl p-6 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center mb-4">
              <BarChart3 className="w-6 h-6 text-gold" />
            </div>
            <p className="text-3xl font-display font-bold text-foreground mb-1">
              {responseRate}%
            </p>
            <p className="text-muted-foreground">Response Rate</p>
          </div>

          <div className="bg-card border border-border rounded-2xl p-6 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 rounded-xl bg-emerald-light/10 flex items-center justify-center mb-4">
              <CheckCircle className="w-6 h-6 text-emerald-light" />
            </div>
            <p className="text-3xl font-display font-bold text-foreground mb-1">
              {totalEmployed}
            </p>
            <p className="text-muted-foreground">Employed</p>
            <p className="text-sm text-emerald-light mt-2">
              {employmentRate}%
            </p>
          </div>

          <div className="bg-card border border-border rounded-2xl p-6 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 rounded-xl bg-destructive/10 flex items-center justify-center mb-4">
              <XCircle className="w-6 h-6 text-destructive" />
            </div>
            <p className="text-3xl font-display font-bold text-foreground mb-1">
              {totalUnemployed}
            </p>
            <p className="text-muted-foreground">Unemployed</p>
            <p className="text-sm text-destructive mt-2">
              {((totalUnemployed / totalRespondents) * 100).toFixed(1)}%
            </p>
          </div>
        </div>

        {/* Graphs Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Figure 4: Sex Distribution */}
          <div className="bg-card border border-border rounded-2xl p-6 hover:shadow-lg transition-shadow">
            <h2 className="font-display text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
              <Users className="w-5 h-5 text-primary" />
              Figure 4. Distribution According to Sex
            </h2>
            <ChartContainer config={{}} className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={sexData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    label={({ name, percentage }) => `${name}: ${percentage}%`}
                  >
                    {sexData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <ChartTooltip content={<ChartTooltipContent />} />
                </PieChart>
              </ResponsiveContainer>
            </ChartContainer>
            <div className="mt-4 space-y-2 text-sm">
              {sexData.map((item) => (
                <div key={item.name} className="flex justify-between items-center">
                  <span className="text-muted-foreground">{item.name}:</span>
                  <span className="font-semibold">{item.value} ({item.percentage}%)</span>
                </div>
              ))}
            </div>
          </div>

          {/* Figure 5: Civil Status */}
          <div className="bg-card border border-border rounded-2xl p-6 hover:shadow-lg transition-shadow">
            <h2 className="font-display text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
              <Users className="w-5 h-5 text-primary" />
              Figure 5. Distribution According to Civil Status
            </h2>
            <ChartContainer config={{}} className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={civilStatusData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    label={({ name, percentage }) => `${name}: ${percentage}%`}
                  >
                    {civilStatusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <ChartTooltip content={<ChartTooltipContent />} />
                </PieChart>
              </ResponsiveContainer>
            </ChartContainer>
            <div className="mt-4 space-y-2 text-sm">
              {civilStatusData.map((item) => (
                <div key={item.name} className="flex justify-between items-center">
                  <span className="text-muted-foreground">{item.name}:</span>
                  <span className="font-semibold">{item.value} ({item.percentage}%)</span>
                </div>
              ))}
            </div>
          </div>

          {/* Figure 6: Extracurricular Activities */}
          <div className="bg-card border border-border rounded-2xl p-6 hover:shadow-lg transition-shadow">
            <h2 className="font-display text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-primary" />
              Figure 6. Distribution Based on Extracurricular Activity
            </h2>
            <ChartContainer config={{}} className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={extracurricularData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} />
                  <XAxis type="number" />
                  <YAxis dataKey="name" type="category" width={100} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="value" fill="#3b82f6" radius={[0, 8, 8, 0]}>
                    {extracurricularData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </div>

          {/* Figure 7: Seminars and Trainings */}
          <div className="bg-card border border-border rounded-2xl p-6 hover:shadow-lg transition-shadow">
            <h2 className="font-display text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-primary" />
              Figure 7. Distribution Based on Seminars and Trainings Attended
            </h2>
            <ChartContainer config={{}} className="h-[350px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={seminarsData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} />
                  <XAxis type="number" />
                  <YAxis dataKey="name" type="category" width={140} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="value" fill="#10b981" radius={[0, 8, 8, 0]}>
                    {seminarsData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </div>

          {/* Figure 8: LET Status */}
          <div className="bg-card border border-border rounded-2xl p-6 hover:shadow-lg transition-shadow">
            <h2 className="font-display text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-primary" />
              Figure 8. Distribution Based on LET Status
            </h2>
            <ChartContainer config={{}} className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={letData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    label={({ name, percentage }) => `${name}: ${percentage}%`}
                  >
                    {letData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <ChartTooltip content={<ChartTooltipContent />} />
                </PieChart>
              </ResponsiveContainer>
            </ChartContainer>
            <div className="mt-4 space-y-2 text-sm">
              {letData.map((item) => (
                <div key={item.name} className="flex justify-between items-center">
                  <span className="text-muted-foreground">{item.name}:</span>
                  <span className="font-semibold">{item.value} ({item.percentage}%)</span>
                </div>
              ))}
            </div>
          </div>

          {/* Figure 9: Special Skills */}
          <div className="bg-card border border-border rounded-2xl p-6 hover:shadow-lg transition-shadow">
            <h2 className="font-display text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-primary" />
              Figure 9. Distribution Based on Special Skills Acquired
            </h2>
            <ChartContainer config={{}} className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={skillsData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} />
                  <XAxis type="number" />
                  <YAxis dataKey="name" type="category" width={140} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="value" fill="#8b5cf6" radius={[0, 8, 8, 0]}>
                    {skillsData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </div>

          {/* Figure 10: Social Connections */}
          <div className="bg-card border border-border rounded-2xl p-6 hover:shadow-lg transition-shadow">
            <h2 className="font-display text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
              <Users className="w-5 h-5 text-primary" />
              Figure 10. Distribution Based on Social Connections
            </h2>
            <ChartContainer config={{}} className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={socialConnectionsData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="value" fill="#f59e0b" radius={[8, 8, 0, 0]}>
                    {socialConnectionsData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </div>

          {/* Figure 11: Type of Work */}
          <div className="bg-card border border-border rounded-2xl p-6 hover:shadow-lg transition-shadow">
            <h2 className="font-display text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-primary" />
              Figure 11. Distribution Based on Type of Work
            </h2>
            <ChartContainer config={{}} className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={typeOfWorkData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="value" fill="#ec4899" radius={[8, 8, 0, 0]}>
                    {typeOfWorkData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </div>

          {/* Figure 12: Type of Workplace */}
          <div className="bg-card border border-border rounded-2xl p-6 hover:shadow-lg transition-shadow">
            <h2 className="font-display text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-primary" />
              Figure 12. Distribution According to Type of Workplace
            </h2>
            <ChartContainer config={{}} className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={workplaceData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="value" fill="#06b6d4" radius={[8, 8, 0, 0]}>
                    {workplaceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </div>

          {/* Figure 13: Employment Rate */}
          <div className="bg-card border border-border rounded-2xl p-6 hover:shadow-lg transition-shadow">
            <h2 className="font-display text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-primary" />
              Figure 13. Distribution Based on Employment Rate
            </h2>
            <ChartContainer config={{}} className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={employmentRateData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    label={({ name, percentage }) => `${name}: ${percentage}%`}
                  >
                    {employmentRateData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <ChartTooltip content={<ChartTooltipContent />} />
                </PieChart>
              </ResponsiveContainer>
            </ChartContainer>
            <div className="mt-4 space-y-2 text-sm">
              {employmentRateData.map((item) => (
                <div key={item.name} className="flex justify-between items-center">
                  <span className="text-muted-foreground">{item.name}:</span>
                  <span className="font-semibold">{item.value} ({item.percentage}%)</span>
                </div>
              ))}
            </div>
          </div>

          {/* Figure 14: Employment Status */}
          <div className="bg-card border border-border rounded-2xl p-6 hover:shadow-lg transition-shadow">
            <h2 className="font-display text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-primary" />
              Figure 14. Distribution According to Employment Status
            </h2>
            <ChartContainer config={{}} className="h-[350px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={employmentStatusData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} />
                  <XAxis type="number" />
                  <YAxis dataKey="name" type="category" width={120} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="value" fill="#f97316" radius={[0, 8, 8, 0]}>
                    {employmentStatusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Respondents;
