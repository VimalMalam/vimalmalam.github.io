import { ImageResponse } from "next/og";
import { getProjectBySlug, getPublishedProjects } from "@/content/projects";
import { siteConfig } from "@/content/site";

export const alt = `Project case study — ${siteConfig.name}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const LAYER_LABELS = {
  interface: "Interface",
  api: "API",
  data: "Data",
  notifications: "Notifications",
};

export function generateStaticParams() {
  return getPublishedProjects().map((project) => ({
    slug: project.slug,
  }));
}

export default async function ProjectOpenGraphImage({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  const title = project ? project.title : siteConfig.name;
  const subtitle = project ? project.subtitle : siteConfig.roleTitle;
  const organization = project?.organization || siteConfig.name;
  const stack = project ? project.stack.slice(0, 6) : [];
  const layers = project
    ? project.layers.map((l) => LAYER_LABELS[l] || l).join(" · ")
    : "";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0B1424",
          backgroundImage:
            "radial-gradient(circle at 88% 18%, rgba(43, 179, 184, 0.2), transparent 42%), radial-gradient(circle at 12% 90%, rgba(255, 180, 84, 0.1), transparent 36%)",
          padding: "70px 76px",
          color: "#E8F0F4",
          fontFamily: "sans-serif",
          border: "1px solid rgba(43, 179, 184, 0.2)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span
            style={{
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#FFB454",
            }}
          >
            Case Study · {organization}
          </span>
          <span
            style={{
              fontSize: 20,
              fontWeight: 700,
              color: "#2BB3B8",
            }}
          >
            {siteConfig.name}
          </span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 64,
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              color: "#E8F0F4",
            }}
          >
            {title}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 28,
              lineHeight: 1.38,
              color: "#A3B7C6",
              marginTop: "20px",
              maxWidth: "960px",
            }}
          >
            {subtitle}
          </div>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "12px",
              marginTop: "36px",
            }}
          >
            {stack.map((tech) => (
              <div
                key={tech}
                style={{
                  display: "flex",
                  backgroundColor: "#15243A",
                  border: "1px solid rgba(43, 179, 184, 0.35)",
                  borderRadius: "10px",
                  padding: "10px 18px",
                  fontSize: 19,
                  color: "#E8F0F4",
                }}
              >
                {tech}
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(232, 240, 244, 0.14)",
            paddingTop: "24px",
            fontSize: 18,
          }}
        >
          <span style={{ color: "#2BB3B8" }}>Layers: {layers}</span>
          <span style={{ color: "#A3B7C6" }}>{siteConfig.location}</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
