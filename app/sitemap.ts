import type {MetadataRoute} from "next";
export const dynamic="force-static";

const base="https://cdarnold07-afk.github.io/miss-arnold-s-tutoring-table";
const routes=["","/services","/approach","/locations","/pricing","/about","/faq","/preassessment","/contact","/homeschool-tutoring","/reading-tutoring","/math-tutoring","/adult-math"];

export default function sitemap():MetadataRoute.Sitemap{
  return routes.map((route,index)=>({
    url:`${base}${route}/`,
    changeFrequency:index===0?"weekly":"monthly",
    priority:index===0?1:(route==="/services"||route==="/locations"?0.9:0.7),
  }));
}
