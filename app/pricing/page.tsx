import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, ArrowRight } from "lucide-react";

const pricingTiers = [
  {
    name: "Free",
    price: "$0",
    period: "/month",
    description: "For people looking to explore.",
    features: [
      "$5 of included monthly credits",
      "Deploy apps to Vercel",
      "Edit visually with Design Mode",
      "Sync with GitHub",
    ],
    cta: "Start Building",
    highlighted: false,
  },
  {
    name: "Premium",
    price: "$20",
    period: "/month",
    description: "For higher limits and power users.",
    features: [
      "$20 of included monthly credits",
      "Purchase additional credits outside of your monthly usage",
      "5x higher attachment size limit",
      "Import from Figma",
      "Access to v0 API",
    ],
    cta: "Upgrade to Premium",
    highlighted: false,
  },
  {
    name: "Team",
    price: "$30",
    period: "/user/month",
    description: "For fast moving teams and collaboration.",
    badge: "Recommended",
    features: [
      "$30 of included monthly credits per user",
      "Purchase additional credits outside of your monthly usage shared across your team",
      "Centralized billing on vercel.com",
      "Share chats and collaborate with your team",
      "Access to v0 API",
    ],
    cta: "Start a Team plan",
    highlighted: true,
  },
];

const enterpriseFeatures = [
  "Training opt-out by default",
  "SAML SSO",
  "Priority access for better performance and no queues",
  "Dedicated customer support",
  "Access to v0 API",
];

export default function PricingSection() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Announcement Banner */}
      <div className="flex items-center justify-center gap-2 border-b border-border py-3 px-4">
        <Badge className="bg-accent/20 text-accent hover:bg-accent/30 border-accent/30">
          New
        </Badge>
        <span className="text-sm text-muted-foreground">
          Introducing Credit-Based Pricing
        </span>
        <a
          href="#"
          className="text-sm text-foreground hover:text-muted-foreground inline-flex items-center gap-1"
        >
          Learn More
          <ArrowRight className="h-3 w-3" />
        </a>
      </div>

      {/* Header */}
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 text-balance">
            Plans and Pricing
          </h1>
          <p className="text-lg text-muted-foreground text-balance">
            Get started immediately for free. Upgrade for more credits, usage
            and collaboration.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto mb-6">
          {pricingTiers.map((tier) => (
            <Card
              key={tier.name}
              className={`relative p-8 flex flex-col ${
                tier.highlighted
                  ? "border-accent/50 bg-card"
                  : "border-border bg-card"
              }`}
            >
              {tier.badge && (
                <Badge className="absolute top-6 right-6 bg-accent/20 text-accent hover:bg-accent/30 border-accent/30">
                  {tier.badge}
                </Badge>
              )}

              <div className="mb-6">
                <h3 className="text-xl font-semibold mb-2">{tier.name}</h3>
                <div className="flex items-baseline gap-1 mb-3">
                  <span className="text-4xl font-bold">{tier.price}</span>
                  <span className="text-muted-foreground text-sm">
                    {tier.period}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">
                  {tier.description}
                </p>
              </div>

              <ul className="space-y-3 mb-8 flex-grow">
                {tier.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-foreground shrink-0 mt-0.5" />
                    <span className="text-sm text-foreground leading-relaxed">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <Button
                className={
                  tier.highlighted
                    ? "w-full bg-primary text-primary-foreground hover:bg-primary/90"
                    : "w-full bg-secondary text-secondary-foreground hover:bg-secondary/80"
                }
              >
                {tier.cta}
              </Button>
            </Card>
          ))}
        </div>

        {/* Enterprise Card */}
        <Card className="p-8 max-w-7xl mx-auto border-border bg-card">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
            <div className="flex-grow">
              <h3 className="text-xl font-semibold mb-3">Enterprise</h3>
              <p className="text-sm text-muted-foreground mb-6">
                For large companies that require additional security.
              </p>

              <ul className="space-y-3">
                {enterpriseFeatures.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-foreground shrink-0 mt-0.5" />
                    <span className="text-sm text-foreground leading-relaxed">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:shrink-0">
              <Button
                variant="outline"
                className="w-full md:w-auto min-w-[200px] border-border hover:bg-secondary bg-transparent"
              >
                Contact Us
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
