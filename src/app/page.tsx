import Image from 'next/image'
import { WaitlistForm } from '@/components/waitlist-form'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Activity, Award, Github, Twitter, Linkedin } from 'lucide-react'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      {/* Navigation */}
      <nav className="border-b border-slate-800 bg-slate-950/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Image src="/logo.png" alt="EcoDeploy" width={36} height={36} className="rounded" />
            <span className="text-xl font-bold text-white">EcoDeploy</span>
          </div>
          <Badge variant="secondary" className="bg-emerald-950 text-emerald-400 border-emerald-800">
            Phase 1: Waitlist
          </Badge>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 md:py-32">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <Badge className="bg-emerald-950 text-emerald-400 border-emerald-800 text-sm px-4 py-1">
            🌍 Carbon-Neutral Cloud PaaS
          </Badge>
          
          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
            Deploy Code.
            <br />
            <span className="text-emerald-500">Not Carbon.</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-slate-400 max-w-2xl mx-auto">
            The first deployment platform that optimizes for{' '}
            <span className="text-emerald-400 font-semibold">Software Carbon Intensity (SCI)</span>.
            Build faster, deploy smarter, and reduce your environmental impact.
          </p>

          <div className="pt-8">
            <WaitlistForm />
          </div>

          <p className="text-sm text-slate-500">
            Join <span className="text-emerald-400 font-semibold">500+</span> developers building the sustainable future
          </p>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Why EcoDeploy?
            </h2>
            <p className="text-lg text-slate-400">
              Deploy with confidence. Reduce emissions without compromising performance.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <Card className="bg-slate-900/50 border-slate-800 hover:border-emerald-800 transition-colors">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-emerald-950 flex items-center justify-center mb-4">
                  <Activity className="h-6 w-6 text-emerald-500" />
                </div>
                <CardTitle className="text-white">Carbon-Aware Scheduling</CardTitle>
                <CardDescription className="text-slate-400">
                  Automatically deploy during low-carbon grid hours. Our AI engine analyzes real-time
                  electricity data to minimize your deployment&apos;s carbon footprint.
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Feature 2 */}
            <Card className="bg-slate-900/50 border-slate-800 hover:border-emerald-800 transition-colors">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-emerald-950 flex items-center justify-center mb-4">
                  <Image src="/logo.png" alt="EcoDeploy feature" width={24} height={24} />
                </div>
                <CardTitle className="text-white">Real-time SCI Tracking</CardTitle>
                <CardDescription className="text-slate-400">
                  Monitor your Software Carbon Intensity in real-time. Get actionable insights and
                  recommendations to reduce emissions across your entire infrastructure.
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Feature 3 */}
            <Card className="bg-slate-900/50 border-slate-800 hover:border-emerald-800 transition-colors">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-emerald-950 flex items-center justify-center mb-4">
                  <Award className="h-6 w-6 text-emerald-500" />
                </div>
                <CardTitle className="text-white">Green Badge Certification</CardTitle>
                <CardDescription className="text-slate-400">
                  Earn verified carbon-neutral badges for your projects. Show your users you care
                  about sustainability with transparent, auditable metrics.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="container mx-auto px-4 py-20 border-t border-slate-800">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Built with Modern Tech
            </h2>
            <p className="text-lg text-slate-400">
              Powered by cutting-edge technologies and sustainability frameworks
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {['Next.js 15', 'TypeScript', 'Supabase', 'Carbon Aware SDK'].map((tech) => (
              <div
                key={tech}
                className="bg-slate-900/50 border border-slate-800 rounded-lg p-6 text-center hover:border-emerald-800 transition-colors"
              >
                <p className="text-white font-semibold">{tech}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-3xl mx-auto text-center space-y-8 bg-gradient-to-r from-emerald-950/50 to-slate-900/50 border border-emerald-800/50 rounded-2xl p-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Ready to Deploy Sustainably?
          </h2>
          <p className="text-lg text-slate-400">
            Join the waitlist and be among the first to experience carbon-neutral deployments.
          </p>
          <WaitlistForm />
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950/50">
        <div className="container mx-auto px-4 py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-2">
              <Image src="/logo.png" alt="EcoDeploy" width={20} height={20} className="rounded" />
              <span className="text-white font-semibold">EcoDeploy</span>
              <span className="text-slate-500">© 2026</span>
            </div>
            
            <div className="flex items-center gap-6">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-emerald-400 transition-colors"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-emerald-400 transition-colors"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-emerald-400 transition-colors"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>
          
          <div className="mt-8 text-center text-sm text-slate-500">
            <p>Building the world&apos;s first carbon-aware scheduling engine.</p>
            <p className="mt-2">Powered by renewable energy and sustainable practices.</p>
          </div>
        </div>
      </footer>
    </main>
  )
}
