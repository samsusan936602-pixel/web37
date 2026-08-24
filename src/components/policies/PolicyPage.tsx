import { siteConfig } from "@/config/site";

interface PolicySection {
  heading: string;
  content: string[];
}

interface PolicyPageProps {
  title: string;
  sections: PolicySection[];
}

export function PolicyPage({ title, sections }: PolicyPageProps) {
  return (
    <div className="bg-[#F4F1EC] min-h-screen">
      <div className="bg-[#0D3B3B] py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-white">
            {title}
          </h1>
          <p className="text-white/70 mt-2">
            Last updated: {new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-2xl p-8 sm:p-12">
          {sections.map((section, i) => (
            <div key={i} className={i > 0 ? "mt-8" : ""}>
              <h2 className="font-display font-bold text-xl text-[#0D3B3B] mb-3">
                {section.heading}
              </h2>
              {section.content.map((paragraph, j) => (
                <p key={j} className="text-gray-600 leading-relaxed mb-2">
                  {paragraph}
                </p>
              ))}
            </div>
          ))}

          <div className="mt-12 pt-8 border-t border-gray-100">
            <p className="text-sm text-gray-500">
              {siteConfig.company.legalName} | {siteConfig.company.addressLine1} | {siteConfig.company.city}, {siteConfig.company.state} {siteConfig.company.zip} | {siteConfig.company.email}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
