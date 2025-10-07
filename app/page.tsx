import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles, Users, Rocket, Award } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-black">
      <nav className="border-b border-gray-800 bg-black/50 backdrop-blur-sm fixed w-full z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <Sparkles className="h-6 w-6 text-cyan-500" />
              <span className="text-xl font-bold text-white">Makerz Academy</span>
            </div>
            <div className="flex gap-4">
              <Link href="/projects">
                <Button variant="ghost" className="text-white hover:text-cyan-500">
                  Projects
                </Button>
              </Link>
              <Link href="/register">
                <Button className="bg-cyan-500 hover:bg-cyan-600 text-white">
                  Join Now
                </Button>
              </Link>
              <Link href="/admin">
                <Button variant="outline" className="border-cyan-500 text-cyan-500 hover:bg-cyan-500 hover:text-white">
                  Sign In
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            Discover, Build, Inspire
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto">
            Explore innovative projects crafted by talented makers from Makerz Academy.
            Join our community and showcase your creations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/projects">
              <Button size="lg" className="bg-cyan-500 hover:bg-cyan-600 text-white text-lg px-8">
                View Projects
              </Button>
            </Link>
            <Link href="/register">
              <Button size="lg" variant="outline" className="border-cyan-500 text-cyan-500 hover:bg-cyan-500 hover:text-white text-lg px-8">
                Join & Submit Project
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-gradient-to-b from-black to-gray-950">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-12">
            Why Join Makerz Academy?
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="bg-gray-900 border-gray-800 hover:border-cyan-500 transition-all duration-300 hover:scale-105">
              <CardHeader>
                <Users className="h-10 w-10 text-cyan-500 mb-2" />
                <CardTitle className="text-white">Community</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-400">
                  Connect with fellow makers, share knowledge, and collaborate on exciting projects.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="bg-gray-900 border-gray-800 hover:border-cyan-500 transition-all duration-300 hover:scale-105">
              <CardHeader>
                <Rocket className="h-10 w-10 text-cyan-500 mb-2" />
                <CardTitle className="text-white">Launch</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-400">
                  Showcase your work to a global audience and get valuable feedback from the community.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="bg-gray-900 border-gray-800 hover:border-cyan-500 transition-all duration-300 hover:scale-105">
              <CardHeader>
                <Sparkles className="h-10 w-10 text-cyan-500 mb-2" />
                <CardTitle className="text-white">Innovate</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-400">
                  Learn cutting-edge technologies and build projects that push the boundaries.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="bg-gray-900 border-gray-800 hover:border-cyan-500 transition-all duration-300 hover:scale-105">
              <CardHeader>
                <Award className="h-10 w-10 text-cyan-500 mb-2" />
                <CardTitle className="text-white">Grow</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-400">
                  Develop your skills through hands-on projects and mentorship from experienced makers.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Showcase Your Work?
          </h2>
          <p className="text-xl text-gray-400 mb-8">
            Join hundreds of makers who have already shared their amazing projects.
          </p>
          <Link href="/projects">
            <Button size="lg" className="bg-cyan-500 hover:bg-cyan-600 text-white text-lg px-8">
              Explore Projects
            </Button>
          </Link>
        </div>
      </section>

      <footer className="border-t border-gray-800 py-8 px-4">
        <div className="max-w-7xl mx-auto text-center text-gray-500">
          <p>&copy; 2025 Makerz Academy. Built with passion by makers, for makers.</p>
        </div>
      </footer>
    </div>
  );
}
