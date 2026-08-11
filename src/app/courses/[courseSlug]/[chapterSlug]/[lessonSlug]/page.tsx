import type { Metadata } from "next";
import { Clock3, Cpu, Gauge, TerminalSquare } from "lucide-react";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/breadcrumb";
import { StructuredLabGuide } from "@/components/structured-lab-guide";
import { lessonContentLoaders } from "@/generated/curriculum/content-loaders";
import { chapterForLesson, chapters, courseForChapter, courses, curriculumManifest, labForLesson, lessons } from "@/content/courseware";

export const dynamicParams = false;
export function generateStaticParams() {
  return lessons.flatMap((lesson) => {
    const chapter = chapterForLesson(lesson);
    const course = chapter ? courseForChapter(chapter) : undefined;
    return course && chapter ? [{ courseSlug: course.slug, chapterSlug: chapter.slug, lessonSlug: lesson.slug }] : [];
  });
}

export async function generateMetadata({ params }: { params: Promise<{ courseSlug: string; chapterSlug: string; lessonSlug: string }> }): Promise<Metadata> {
  const route = await params;
  const course = courses.find((item) => item.slug === route.courseSlug);
  const chapter = chapters.find((item) => item.slug === route.chapterSlug && item.courseId === course?.id);
  const lesson = lessons.find((item) => item.slug === route.lessonSlug && item.chapterId === chapter?.id);
  return lesson ? { title: lesson.title, description: lesson.summary } : {};
}

export default async function LessonPage({ params }: { params: Promise<{ courseSlug: string; chapterSlug: string; lessonSlug: string }> }) {
  const route = await params;
  const course = courses.find((item) => item.slug === route.courseSlug);
  const chapter = chapters.find((item) => item.slug === route.chapterSlug && item.courseId === course?.id);
  const lesson = lessons.find((item) => item.slug === route.lessonSlug && item.chapterId === chapter?.id);
  const loader = lesson ? lessonContentLoaders[lesson.id] : undefined;
  if (!course || !chapter || !lesson || !loader) notFound();
  const { default: Content } = await loader();
  const lab = labForLesson(lesson);

  return (
    <main id="main-content" className="course-page lesson-page">
      <header className="course-hero lesson-hero">
        <Breadcrumb items={[{ label: "课程", href: "/courses/" }, { label: course.title, href: `/courses/${course.slug}/` }, { label: chapter.title }, { label: lesson.title }]} />
        <p className="eyebrow">LESSON · {curriculumManifest.contentVersion}</p><h1>{lesson.title}</h1><p className="course-english">{lesson.englishTitle}</p><p className="course-summary">{lesson.summary}</p>
        <div className="case-spec-bar"><span><Clock3 size={15} />{lesson.duration}</span><span><TerminalSquare size={15} />真实 Ubuntu Shell</span><span><Cpu size={15} />无需真实 GPU</span>{lab ? <span><Gauge size={15} />SIMULATED / {lab.simulationLevel}</span> : null}</div>
      </header>
      <div className="lesson-layout">
        <aside className="lesson-sidebar"><p className="eyebrow">CONTENT CONTRACT</p><div><span>01</span>解释性正文来自受限 MDX</div><div><span>02</span>命令与观察来自 Lab YAML</div><div><span>03</span>验证规则由 Runtime 执行</div><p>快照版本：{curriculumManifest.contentVersion}</p></aside>
        <article className="case-article lesson-article"><Content /></article>
      </div>
      {lab ? <StructuredLabGuide lab={lab} /> : null}
    </main>
  );
}
