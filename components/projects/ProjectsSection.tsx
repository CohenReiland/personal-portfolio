export default function ProjectsSection() {
  return (
    <section id="projects" className="relative px-6 pt-24 pb-60 bg-background">
      <div className="max-w-4xl mx-auto w-full">
        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-12 text-center">
          Projects
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          {/* Project 1 */}
          <div className="bg-surface p-6 rounded-lg overflow-hidden">
            <a
              href="https://github.com/CohenReiland/Fargo-Spa-Wellness-Application"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-accent hover:underline"
            >
              <img
                src="/fargo-spa.png"
                alt="Fargo Spa & Wellness Application Screenshot"
                className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </a>

            <div className="p-5">
              <h3 className="text-xl font-semibold text-foreground">
                Fargo Spa & Wellness Application
              </h3>
              <p className="text-sm text-body mt-1 mb-3">
                Team-built web app enabling appointment booking and role-based
                management.
              </p>
              <div className="flex gap-2 flex-wrap mb-4">
                <span className="px-3 py-1 bg-blue-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 rounded-full text-sm">
                  ASP.NET Core
                </span>
                <span className="px-3 py-1 bg-indigo-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm">
                  Blazor
                </span>
                <span className="px-3 py-1 bg-teal-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-full text-sm">
                  Azure DevOps
                </span>
              </div>
            </div>
          </div>
          {/* Project 2 */}
          <div className="bg-surface p-6 rounded-lg overflow-hidden">
            <a
              href="https://github.com/CohenReiland/Online-Store-Management-System"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-accent hover:underline"
            >
              <img
                src="/online-store.png"
                alt="Online Store Management System Screenshot"
                className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </a>

            <div className="p-5">
              <h3 className="text-xl font-semibold text-foreground">
                Online Store Management System
              </h3>
              <p className="text-sm text-body mt-1 mb-3">
                Database-driven system for inventory, orders, and business
                reporting.
              </p>
              <div className="flex gap-2 flex-wrap mb-4">
                <span className="px-3 py-1 bg-blue-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 rounded-full text-sm">
                  Java
                </span>
                <span className="px-3 py-1 bg-indigo-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm">
                  PostgreSQL
                </span>
                <span className="px-3 py-1 bg-teal-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-full text-sm">
                  GitHub
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
