import { createFileRoute } from "@tanstack/react-router";
import Portfolio from "@/components/portfolio/Portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Tambali Shiva Prasad — Java Full Stack & Android Developer" },
      {
        name: "description",
        content:
          "Java Full Stack Developer, Android Application Developer & AI-Powered Software Engineer. Building scalable applications with Spring Boot, Android, Firebase and modern AI workflows.",
      },
      { property: "og:title", content: "Tambali Shiva Prasad — Software Engineer Portfolio" },
      {
        property: "og:description",
        content: "Java · Spring Boot · Android · Firebase · AI-Assisted Development",
      },
      {
        name: "keywords",
        content:
          "Tambali Shiva Prasad, Java Developer, Full Stack Developer, Android Developer, Spring Boot, AI Software Engineer, Portfolio",
      },
    ],
  }),
  component: Portfolio,
});
