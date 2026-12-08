import { useState } from 'react'
import { Link } from 'react-router-dom'
import { teachers } from '../data/teachers'

const stageInfo = {
  name: 'ثانية بكالوريا',
  studentName: 'إسراء هشام أحمد',
  description:
    'وهو مشروع يعرض أسماء المدرسين والبيانات الخاصة بهم مثل المنصة الرئيسية للأستاذ ومواقع التواصل مثل فيسبوك ويوتيوب.',
}

function Home() {
  const [currentTeacher, setCurrentTeacher] = useState(0)

  const showPrev = () => {
    setCurrentTeacher((prev) => (prev === 0 ? teachers.length - 1 : prev - 1))
  }

  const showNext = () => {
    setCurrentTeacher((prev) => (prev === teachers.length - 1 ? 0 : prev + 1))
  }

  const teacher = teachers[currentTeacher]

  return (
    <main className="page">
      <section className="section-card stage-hero" id="stage">
        <p className="section-label">المرحلة الدراسية</p>
        <h1 className="section-title stage-title">{stageInfo.name}</h1>
        <p className="section-text stage-description">
          هذا الموقع خاص بالطالبة{' '}
          <span className="highlight-name">{stageInfo.studentName}</span>، مرحلة{' '}
          <span className="highlight-stage">{stageInfo.name}</span>. {stageInfo.description}
        </p>
      </section>

      <section className="section-card" id="teachers">
        <div className="section-header">
          <div>
            <p className="section-label">المدرسين</p>
            <h2 className="section-title teachers-title">تعرف على المدرسين</h2>
          </div>
          <div className="carousel-controls">
            <button type="button" className="nav-btn" onClick={showPrev} aria-label="المدرس السابق">
              ‹
            </button>
            <button type="button" className="nav-btn" onClick={showNext} aria-label="المدرس التالي">
              ›
            </button>
          </div>
        </div>

        <div className="teacher-carousel">
          <Link to={`/teacher/${teacher.id}`} className="teacher-card">
            <img
              className="teacher-photo"
              src={teacher.photo}
              alt={`صورة ${teacher.name}`}
            />
            <div className="teacher-info">
              <h3 className="teacher-name">{teacher.name}</h3>
              <p className="teacher-subject">{teacher.subject}</p>
              <span className="teacher-link">عرض صفحة المدرس</span>
            </div>
          </Link>
        </div>

        <div className="carousel-dots" aria-label="اختيار المدرس">
          {teachers.map((item, index) => (
            <button
              key={item.id}
              type="button"
              className={`dot ${index === currentTeacher ? 'active' : ''}`}
              onClick={() => setCurrentTeacher(index)}
              aria-label={`عرض ${item.name}`}
              aria-pressed={index === currentTeacher}
            />
          ))}
        </div>
      </section>
    </main>
  )
}

export default Home
