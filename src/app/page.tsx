export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Nav */}
      <nav className="w-full px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <span className="text-xl font-bold text-clay-700">Kitchen Land</span>
          <a
            href="https://app.kitchen.land"
            className="text-sm font-medium text-clay-600 hover:text-clay-800 transition-colors"
          >
            Open the app →
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="flex-1 flex items-center justify-center px-6 py-20">
        <div className="max-w-2xl text-center space-y-8">
          <div className="inline-block bg-clay-100 text-clay-600 text-sm font-medium px-3 py-1 rounded-full">
            Coming soon
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold text-umber-900 leading-tight tracking-tight">
            Meal planning that starts with
            <span className="text-clay-500"> what you already have</span>
          </h1>
          <p className="text-lg sm:text-xl text-umber-400 max-w-lg mx-auto leading-relaxed">
            Kitchen Land tracks your inventory, pulls from recipes you&apos;ve
            collected, prioritizes what&apos;s about to expire, and generates the
            shopping lists you need to make the meals you want to eat.
          </p>
          <div className="pt-2">
            <a
              href="https://app.kitchen.land"
              className="inline-block bg-clay-600 hover:bg-clay-700 text-cream-100 px-6 py-3 rounded-lg font-medium transition-colors"
            >
              Try the prototype
            </a>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="px-6 py-20 bg-cream-100">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-umber-800 text-center mb-16">
            How it works
          </h2>
          <div className="grid sm:grid-cols-3 gap-12">
            <Step
              number="1"
              title="Log what you have"
              description="Type it, scan it, or just say it — Kitchen Land captures your inventory however works for you."
            />
            <Step
              number="2"
              title="Get a meal plan"
              description="Kitchen Land pulls from your saved recipes and builds a week of meals around your inventory, using up perishables before they go bad."
            />
            <Step
              number="3"
              title="Shop the gaps"
              description="A smart shopping list fills in only what you actually need — nothing more."
            />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="px-6 py-20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-umber-800 text-center mb-16">
            Built for real kitchens
          </h2>
          <div className="grid sm:grid-cols-2 gap-8">
            <Feature
              title="Expiration-aware"
              description="Kitchen Land knows what's going bad soon and works it into your plan first, so you waste less food."
            />
            <Feature
              title="Voice input"
              description="Unloading groceries? Just talk. Kitchen Land listens and adds items to your inventory hands-free."
            />
            <Feature
              title="Recipe-driven meal plans"
              description="Save the recipes you love. Kitchen Land matches them to what's in your kitchen and builds your week around meals you actually want to eat."
            />
            <Feature
              title="Smart shopping lists"
              description="No duplicates, no guessing. Your list knows what you have, what you need, and what the plan calls for."
            />
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="px-6 py-20 bg-clay-700">
        <div className="max-w-xl mx-auto text-center space-y-6">
          <h2 className="text-3xl font-bold text-cream-100">
            Stop planning around recipes.
            <br />
            Start planning around your kitchen.
          </h2>
          <a
            href="https://app.kitchen.land"
            className="inline-block bg-cream-100 hover:bg-cream-200 text-clay-700 px-6 py-3 rounded-lg font-medium transition-colors"
          >
            Try the prototype
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-8 bg-umber-900 text-cream-400 text-sm">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <span>&copy; {new Date().getFullYear()} Kitchen Land</span>
          <span>Made with care for real kitchens.</span>
        </div>
      </footer>
    </div>
  );
}

function Step({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <div className="text-center space-y-3">
      <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-herb-100 text-herb-600 font-bold text-lg">
        {number}
      </div>
      <h3 className="text-lg font-semibold text-umber-800">{title}</h3>
      <p className="text-umber-400 leading-relaxed">{description}</p>
    </div>
  );
}

function Feature({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="bg-cream-100 rounded-xl p-6 space-y-2 border border-cream-300">
      <h3 className="text-lg font-semibold text-clay-700">{title}</h3>
      <p className="text-umber-400 leading-relaxed">{description}</p>
    </div>
  );
}
