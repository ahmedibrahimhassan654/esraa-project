import { Link, useParams } from 'react-router-dom'
import { teachers } from '../data/teachers'

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="social-icon">
      <path
        fill="currentColor"
        d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.52 1.49-3.92 3.78-3.92 1.1 0 2.24.2 2.24.2v2.47H15.2c-1.24 0-1.63.78-1.63 1.58v1.88h2.78l-.44 2.91h-2.34V20A10 10 0 0 0 22 12.06Z"
      />
    </svg>
  )
}

function YouTubeIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="social-icon">
      <path
        fill="currentColor"
        d="M23 12s0-3.2-.41-4.74a2.5 2.5 0 0 0-1.76-1.77C19.3 5.08 12 5.08 12 5.08s-7.3 0-8.83.41a2.5 2.5 0 0 0-1.76 1.77C1 8.8 1 12 1 12s0 3.2.41 4.74a2.5 2.5 0 0 0 1.76 1.77c1.53.41 8.83.41 8.83.41s7.3 0 8.83-.41a2.5 2.5 0 0 0 1.76-1.77C23 15.2 23 12 23 12ZM9.75 15.57V8.43L15.66 12l-5.91 3.57Z"
      />
    </svg>
  )
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="social-icon">
      <path
        fill="currentColor"
        d="M20.52 3.48A11.8 11.8 0 0 0 12.02 0C5.43 0 .08 5.35.08 11.93c0 2.1.55 4.15 1.6 5.96L0 24l6.27-1.64a11.9 11.9 0 0 0 5.73 1.46h.01c6.58 0 11.93-5.35 11.94-11.93 0-3.19-1.24-6.19-3.43-8.41ZM12.01 21.8h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.72.98.99-3.63-.24-.37a9.86 9.86 0 0 1-1.52-5.26C2.1 6.47 6.55 2.02 12.02 2.02c2.64 0 5.12 1.03 6.98 2.9a9.82 9.82 0 0 1 2.9 6.99c0 5.47-4.45 9.9-9.89 9.9Zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.66.15-.2.3-.76.97-.93 1.17-.17.2-.34.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.34.44-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.66-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.06 2.87 1.21 3.07.15.2 2.09 3.2 5.07 4.48.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z"
      />
    </svg>
  )
}

function WebsiteIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="social-icon">
      <path
        fill="currentColor"
        d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm6.93 9h-2.95a15.7 15.7 0 0 0-1.38-5.01A8.02 8.02 0 0 1 18.93 11ZM12 4.04c.83 1.2 1.48 2.73 1.88 4.96H10.12c.4-2.23 1.05-3.76 1.88-4.96ZM4.26 13h2.67c.13 1.78.6 3.5 1.38 5.01A8.02 8.02 0 0 1 4.26 13Zm2.67-2H4.26a8.02 8.02 0 0 1 4.05-5.01A15.7 15.7 0 0 0 6.93 11ZM12 19.96c-.83-1.2-1.48-2.73-1.88-4.96h3.76c-.4 2.23-1.05 3.76-1.88 4.96ZM14.3 13c-.12 1.58-.53 3.09-1.19 4.45A12.3 12.3 0 0 1 12 19.96a12.3 12.3 0 0 1-1.11-2.51A13.7 13.7 0 0 1 9.7 13h4.6Zm.77 5.01c.78-1.51 1.25-3.23 1.38-5.01h2.67a8.02 8.02 0 0 1-4.05 5.01ZM16.07 11H9.7c.12-1.58.53-3.09 1.19-4.45.35-.76.72-1.43 1.11-2 .39.57.76 1.24 1.11 2A13.7 13.7 0 0 1 14.3 11h1.77Z"
      />
    </svg>
  )
}

function Teacher() {
  const { id } = useParams()
  const teacher = teachers.find((item) => item.id === id)

  if (!teacher) {
    return (
      <main className="page">
        <section className="section-card teacher-page">
          <p className="section-label">المدرس</p>
          <h1 className="section-title">المدرس غير موجود</h1>
          <Link to="/" className="back-link">
            العودة للصفحة الرئيسية
          </Link>
        </section>
      </main>
    )
  }

  const notes = teacher.notes || []
  const socials = teacher.socials || {}

  return (
    <main className="page">
      <section className="section-card teacher-page">
        <Link to="/" className="back-link">
          ← العودة للصفحة الرئيسية
        </Link>

        <div className="teacher-profile">
          <img
            className="teacher-page-photo"
            src={teacher.photo}
            alt={`صورة ${teacher.name}`}
          />
          <div className="teacher-page-details">
            <p className="section-label">صفحة المدرس</p>
            <h1 className="teacher-page-name">{teacher.name}</h1>
            <p className="teacher-page-subject">
              <span className="label-inline">التخصص: </span>
              {teacher.subject}
            </p>
            <p className="teacher-page-bio">{teacher.bio}</p>

            <div className="social-links" aria-label="روابط التواصل">
              {socials.facebook && (
                <a
                  className="social-link facebook"
                  href={socials.facebook}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="فيسبوك"
                  title="فيسبوك"
                >
                  <FacebookIcon />
                </a>
              )}
              {socials.youtube && (
                <a
                  className="social-link youtube"
                  href={socials.youtube}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="يوتيوب"
                  title="يوتيوب"
                >
                  <YouTubeIcon />
                </a>
              )}
              {socials.whatsapp && (
                <a
                  className="social-link whatsapp"
                  href={socials.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="واتساب"
                  title="واتساب"
                >
                  <WhatsAppIcon />
                </a>
              )}
              {socials.website && (
                <a
                  className="social-link website"
                  href={socials.website}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="الموقع"
                  title="الموقع"
                >
                  <WebsiteIcon />
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="section-card" id="notes">
        <p className="section-label">المذكرات</p>
        <h2 className="section-title">مذكرات الأستاذ</h2>

        {notes.length > 0 ? (
          <div className="notes-list">
            {notes.map((note) => (
              <a
                key={note.id}
                className="note-item"
                href={note.link}
                target="_blank"
                rel="noreferrer"
              >
                <span className="note-icon" aria-hidden="true">PDF</span>
                <span className="note-title">{note.title}</span>
                <span className="note-action">فتح</span>
              </a>
            ))}
          </div>
        ) : (
          <p className="section-text">لا توجد مذكرات مضافة حالياً.</p>
        )}
      </section>
    </main>
  )
}

export default Teacher
