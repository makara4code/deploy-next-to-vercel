import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Zap, Globe, Lock, Users, Code, Rocket, GitBranch } from "lucide-react";

const stats = [
  {
    metric: "20 days",
    description: "saved on daily builds.",
    company: "NETFLIX",
  },
  {
    metric: "98% faster",
    description: "time to market.",
    company: "TRIPADVISOR",
  },
  {
    metric: "300% increase",
    description: "in SEO.",
    company: "BOX",
  },
  {
    metric: "6x faster",
    description: "to build + deploy.",
    company: "EBAY",
  },
];

const features = [
  {
    icon: Zap,
    label: "Performance",
    title: "Lightning fast builds.",
    description:
      "Deploy in seconds with optimized build times and edge caching. Experience unmatched speed for your development workflow.",
  },
  {
    icon: Globe,
    label: "Global Edge Network",
    title: "Deploy everywhere instantly.",
    description:
      "Reach users worldwide with automatic edge deployment. Your content is served from the closest location for optimal performance.",
  },
  {
    icon: Lock,
    label: "Security",
    title: "Enterprise-grade protection.",
    description:
      "Built-in DDoS protection, SSL certificates, and security headers. Keep your applications safe without extra configuration.",
  },
  {
    icon: Users,
    label: "Collaboration",
    title: "Make teamwork seamless.",
    description:
      "Tools for your team and stakeholders to share feedback and iterate faster. Built-in preview deployments for every commit.",
  },
  {
    icon: Code,
    label: "Developer Experience",
    title: "Built for developers.",
    description:
      "Intuitive CLI, automatic deployments, and instant rollbacks. Focus on code, not infrastructure management.",
  },
  {
    icon: Rocket,
    label: "Scalability",
    title: "Scale without limits.",
    description:
      "Automatic scaling handles traffic spikes effortlessly. From prototype to production, grow without constraints.",
  },
];

export function FeaturesSection() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-24">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance leading-tight">
                The complete platform to build the web.
              </h1>
            </div>
            <div>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Your team's toolkit to stop configuring and start innovating.
                Securely build, deploy, and scale the best web experiences with
                Vercel.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button
                  size="lg"
                  className="bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  Get a demo
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-border hover:bg-secondary bg-transparent"
                >
                  Explore the Product
                </Button>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border mb-24">
            {stats.map((stat, index) => (
              <Card key={index} className="p-8 border-0 rounded-none bg-card">
                <div className="mb-4">
                  <div className="text-3xl font-bold mb-2">{stat.metric}</div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {stat.description}
                  </p>
                </div>
                <div className="text-sm font-semibold tracking-wider">
                  {stat.company}
                </div>
              </Card>
            ))}
          </div>

          {/* Features Section */}
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <GitBranch className="h-5 w-5 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">
                Collaboration
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
              Faster iteration. More innovation.
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl leading-relaxed">
              The platform for rapid progress. Let your team focus on shipping
              features instead of managing infrastructure with automated CI/CD,
              built-in testing, and integrated collaboration.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="group">
                  <div className="mb-4">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-secondary mb-4 group-hover:bg-accent transition-colors">
                      <Icon className="h-6 w-6 text-foreground" />
                    </div>
                    <Badge variant="outline" className="mb-3 text-xs">
                      {feature.label}
                    </Badge>
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-balance">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* CTA Section */}
          <div className="mt-24 text-center">
            <Card className="p-12 border-border bg-card">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
                Ready to get started?
              </h2>
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
                Join thousands of teams building the future of the web. Start
                deploying in minutes.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Button
                  size="lg"
                  className="bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  Start Building
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-border hover:bg-secondary bg-transparent"
                >
                  Contact Sales
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FeaturesSection;
