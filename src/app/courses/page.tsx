import type { Metadata } from "next";
import { ArrowRight, BookOpen, Boxes, Clock3, FlaskConical } from "lucide-react";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { chapters, courseRoute, courses, curriculumManifest, labs, lessons } from "@/content/courseware";

export const metadata: Metadata = { title: "完整课程", description: "从解释、操作、故障注入到验收闭环的 AI Infra 长课程。" };

export default function CoursesPage() {
  return (
    <main id="main-content" className="page-shell">
      <PageHero index="01B" eyebrow="COURSES · VERSIONED CURRICULUM" title="完整课程" description="学习路径回答先学什么；课程把解释、命令、观察、故障和验收组织成一个可执行闭环。网站与本地模拟器使用同一份带版本课程快照。">
        <span className="coming-banner"><span className="status-dot" />课程内容 {curriculumManifest.contentVersion} · Schema {curriculumManifest.schemaVersion}</span>
      </PageHero>

      <section className="course-index" aria-label="课程列表">
        {courses.map((course, index) => {
          const courseChapters = chapters.filter((item) => item.courseId === course.id);
          const courseLessonIds = new Set(courseChapters.flatMap((item) => item.lessonIds));
          const courseLessons = lessons.filter((item) => courseLessonIds.has(item.id));
          const courseLabIds = new Set(courseLessons.flatMap((item) => item.labIds));
          return (
            <Link href={courseRoute(course)} key={course.id} className="course-index-card">
              <div className="course-index-number">{String(index + 1).padStart(2, "0")}</div>
              <div className="course-index-main"><p className="eyebrow">COURSE · LOCAL ALPHA</p><h2>{course.title}</h2><span>{course.englishTitle}</span><p>{course.summary}</p></div>
              <div className="course-index-stats"><span><Boxes size={15} />{courseChapters.length} 章</span><span><BookOpen size={15} />{courseLessons.length} 节</span><span><FlaskConical size={15} />{labs.filter((item) => courseLabIds.has(item.id)).length} 个实验</span><span><Clock3 size={15} />按章节推进</span></div>
              <ArrowRight size={21} />
            </Link>
          );
        })}
      </section>
    </main>
  );
}
