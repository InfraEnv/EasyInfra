import type { Metadata } from "next";
import { ArrowRight, BookOpen, FlaskConical } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/breadcrumb";
import { chapterMap, courseForChapter, courses, curriculumManifest, labForLesson, lessonMap, lessonRoute } from "@/content/courseware";

export const dynamicParams = false;
export function generateStaticParams() { return courses.map((course) => ({ courseSlug: course.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ courseSlug: string }> }): Promise<Metadata> {
  const { courseSlug } = await params;
  const course = courses.find((item) => item.slug === courseSlug);
  return course ? { title: course.title, description: course.summary } : {};
}

export default async function CourseDetailPage({ params }: { params: Promise<{ courseSlug: string }> }) {
  const { courseSlug } = await params;
  const course = courses.find((item) => item.slug === courseSlug);
  if (!course) notFound();
  const courseChapters = course.chapterIds.flatMap((id) => {
    const chapter = chapterMap.get(id);
    return chapter && courseForChapter(chapter)?.id === course.id ? [chapter] : [];
  });

  return (
    <main id="main-content" className="course-page">
      <header className="course-hero">
        <Breadcrumb items={[{ label: "课程", href: "/courses/" }, { label: course.title }]} />
        <p className="eyebrow">VERSIONED COURSE · {curriculumManifest.contentVersion}</p>
        <h1>{course.title}</h1><p className="course-english">{course.englishTitle}</p><p className="course-summary">{course.summary}</p>
        <div className="course-contract"><span>EasyInfra 解释与引导</span><i>→</i><span>InfraEnv 运行与验证</span><i>→</i><span>同一课程快照</span></div>
      </header>
      <section className="chapter-list">
        {courseChapters.map((chapter, chapterIndex) => (
          <article key={chapter.id} className="chapter-card">
            <header><span>{String(chapterIndex + 1).padStart(2, "0")}</span><div><p className="eyebrow">CHAPTER</p><h2>{chapter.title}</h2><small>{chapter.englishTitle}</small><p>{chapter.summary}</p></div></header>
            <div className="chapter-lessons">
              {chapter.lessonIds.map((id) => lessonMap.get(id)).filter(Boolean).map((lesson, lessonIndex) => {
                if (!lesson) return null;
                const lab = labForLesson(lesson);
                return <Link href={lessonRoute(lesson)} key={lesson.id}><span>{String(lessonIndex + 1).padStart(2, "0")}</span><div><strong>{lesson.title}</strong><small>{lesson.englishTitle}</small></div><div className="lesson-flags"><i><BookOpen size={13} />{lesson.duration}</i>{lab ? <i><FlaskConical size={13} />{lab.simulationLevel}</i> : null}</div><ArrowRight size={18} /></Link>;
              })}
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
