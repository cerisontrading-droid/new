import type { Config } from "puck";

export type RootProps = {
  title?: string;
};

const config: Config<RootProps> = {
  root: {
    render: ({ puck: { renderDropZone }, children }) => (
      <div>
        <header className="bg-gray-900 text-white p-4">
          <h1>Property Management</h1>
        </header>
        <main>{renderDropZone()}</main>
      </div>
    ),
  },
  components: {
    Hero: {
      fields: {
        title: {
          type: "text",
          label: "Title",
        },
        subtitle: {
          type: "textarea",
          label: "Subtitle",
        },
        image: {
          type: "text",
          label: "Image URL",
        },
      },
      render: ({ title, subtitle, image }) => (
        <section className="py-16 px-4 bg-gray-50">
          <div className="max-w-6xl mx-auto">
            {image && (
              <img
                src={image}
                alt={title}
                className="w-full h-96 object-cover rounded-lg mb-4"
              />
            )}
            <h2 className="text-4xl font-bold mb-4">{title}</h2>
            <p className="text-xl text-gray-600">{subtitle}</p>
          </div>
        </section>
      ),
    },
    Features: {
      fields: {
        features: {
          type: "array",
          label: "Features",
          arrayFields: {
            title: { type: "text", label: "Title" },
            description: { type: "textarea", label: "Description" },
          },
        },
      },
      render: ({ features = [] }) => (
        <section className="py-16 px-4">
          <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
            {(features as any[]).map((feature, i) => (
              <div key={i} className="text-center">
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </section>
      ),
    },
  },
};

export default config;
