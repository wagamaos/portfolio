// React Forms Component Showcase for Wang Yi Heng Portfolio
const { useState } = React;

// --- 1. CONTACT & INQUIRY FORM ---
function PortfolioContactForm() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    inquiryType: 'Web Development',
    urgency: 'standard',
    message: '',
  });
  const [techInterests, setTechInterests] = useState(['React', 'Cybersecurity']);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const MAX_MSG = 300;
  const TECH_OPTIONS = ['React', 'JavaScript', 'HTML & CSS', 'Cybersecurity', 'Workflow Automation'];

  function handleInputChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  }

  function handleTechToggle(tech, checked) {
    setTechInterests(prev =>
      checked ? [...prev, tech] : prev.filter(t => t !== tech)
    );
  }

  function validate() {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Please enter your name.';
    if (!form.email.trim()) {
      errs.email = 'Please enter your email.';
    } else if (!/\S+@\S+\.\S+/.test(form.email.trim())) {
      errs.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim()) {
      errs.message = 'Please enter a message.';
    } else if (form.message.length > MAX_MSG) {
      errs.message = `Message cannot exceed ${MAX_MSG} characters.`;
    }
    return errs;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setSubmitted(true);
  }

  function handleReset() {
    setForm({
      name: '',
      email: '',
      inquiryType: 'Web Development',
      urgency: 'standard',
      message: '',
    });
    setTechInterests(['React', 'Cybersecurity']);
    setErrors({});
    setSubmitted(false);
  }

  if (submitted) {
    return (
      <div className="rf-success-card">
        <div className="rf-success-icon">✓</div>
        <h3>Thank you, {form.name}!</h3>
        <p>Your message has been received. I will respond to <strong>{form.email}</strong> shortly.</p>
        <div className="rf-summary-box">
          <p><strong>Topic:</strong> {form.inquiryType}</p>
          <p><strong>Response Urgency:</strong> {form.urgency === 'urgent' ? 'Priority response' : 'Standard (1-2 business days)'}</p>
          <p><strong>Areas of Interest:</strong> {techInterests.join(', ') || 'None selected'}</p>
          <p><strong>Message:</strong> "{form.message}"</p>
        </div>
        <button type="button" className="pill-btn pill-btn-primary" onClick={handleReset}>
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form className="rf-form" onSubmit={handleSubmit} noValidate>
      <div className="rf-grid-2">
        <div className="rf-field">
          <label htmlFor="rf-name">Your Name <span className="rf-req">*</span></label>
          <input
            id="rf-name"
            name="name"
            type="text"
            value={form.name}
            onChange={handleInputChange}
            placeholder="e.g. Alex Johnson"
            className={errors.name ? 'rf-input-error' : ''}
            required
          />
          {errors.name && <span className="rf-error-msg">⚠️ {errors.name}</span>}
        </div>

        <div className="rf-field">
          <label htmlFor="rf-email">Email Address <span className="rf-req">*</span></label>
          <input
            id="rf-email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleInputChange}
            placeholder="alex@example.com"
            className={errors.email ? 'rf-input-error' : ''}
            required
          />
          {errors.email && <span className="rf-error-msg">⚠️ {errors.email}</span>}
        </div>
      </div>

      <div className="rf-grid-2">
        <div className="rf-field">
          <label htmlFor="rf-topic">Inquiry / Project Topic</label>
          <select
            id="rf-topic"
            name="inquiryType"
            value={form.inquiryType}
            onChange={handleInputChange}
          >
            <option value="Web Development">Web Development</option>
            <option value="Cybersecurity Project">Cybersecurity Project</option>
            <option value="Student Collaboration">Student Collaboration</option>
            <option value="General Question">General Question</option>
          </select>
        </div>

        <div className="rf-field">
          <label>Response Preference</label>
          <div className="rf-radio-group">
            <label className={`rf-radio-label ${form.urgency === 'standard' ? 'active' : ''}`}>
              <input
                type="radio"
                name="urgency"
                value="standard"
                checked={form.urgency === 'standard'}
                onChange={handleInputChange}
              />
              Standard
            </label>
            <label className={`rf-radio-label ${form.urgency === 'urgent' ? 'active' : ''}`}>
              <input
                type="radio"
                name="urgency"
                value="urgent"
                checked={form.urgency === 'urgent'}
                onChange={handleInputChange}
              />
              Priority
            </label>
          </div>
        </div>
      </div>

      <div className="rf-field">
        <label>Areas of Interest (Checkboxes):</label>
        <div className="rf-checkbox-group">
          {TECH_OPTIONS.map(tech => (
            <label key={tech} className={`rf-check-label ${techInterests.includes(tech) ? 'checked' : ''}`}>
              <input
                type="checkbox"
                checked={techInterests.includes(tech)}
                onChange={e => handleTechToggle(tech, e.target.checked)}
              />
              {tech}
            </label>
          ))}
        </div>
      </div>

      <div className="rf-field">
        <div className="rf-label-counter">
          <label htmlFor="rf-message">Message <span className="rf-req">*</span></label>
          <span className={`rf-counter ${form.message.length > 270 ? 'near' : ''}`}>
            {form.message.length} / {MAX_MSG}
          </span>
        </div>
        <textarea
          id="rf-message"
          name="message"
          rows={4}
          value={form.message}
          onChange={handleInputChange}
          placeholder="Share project details or ideas..."
          maxLength={MAX_MSG}
          className={errors.message ? 'rf-input-error' : ''}
          required
        />
        {errors.message && <span className="rf-error-msg">⚠️ {errors.message}</span>}
      </div>

      <button type="submit" className="pill-btn pill-btn-primary" style={{ alignSelf: 'flex-start' }}>
        Send Message
      </button>
    </form>
  );
}

// --- 2. STUDENT PROFILE EDITOR (HOMEWORK SLIDE COMPONENT) ---
const MAJORS = [
  'Cybersecurity',
  'Computer Engineering',
  'Computer Science',
  'Software Engineering',
  'Information Systems'
];

function PortfolioProfileEditor() {
  const [name, setName] = useState('Wang Yi Heng');
  const [studentId, setStudentId] = useState('2026994740');
  const [major, setMajor] = useState('Cybersecurity');
  const [year, setYear] = useState('3');
  const [bio, setBio] = useState('Passionate about cybersecurity and turning school concepts into accessible web experiences.');
  const [skills, setSkills] = useState(['react', 'forms', 'security', 'css']);
  const [skillInput, setSkillInput] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');
  const [errors, setErrors] = useState({});

  const MAX_BIO = 200;

  function handlePhoto(e) {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = ev => setPhotoUrl(ev.target.result);
      reader.readAsDataURL(file);
    }
  }

  function handleAddSkill(e) {
    if (e.key === 'Enter') {
      e.preventDefault();
      const val = skillInput.trim().toLowerCase();
      if (val && !skills.includes(val)) {
        setSkills(p => [...p, val]);
        setSkillInput('');
      }
    }
  }

  function removeSkill(s) {
    setSkills(p => p.filter(item => item !== s));
  }

  function validate() {
    const errs = {};
    if (!name.trim()) errs.name = 'Name is required.';
    if (!studentId.trim()) {
      errs.studentId = 'Student ID is required.';
    } else if (!/^\d{10}$/.test(studentId.trim())) {
      errs.studentId = 'Student ID must be exactly 10 digits.';
    }
    if (!major) errs.major = 'Major is required.';
    if (!year) errs.year = 'Year is required.';
    if (!bio.trim()) {
      errs.bio = 'Bio is required.';
    } else if (bio.length > MAX_BIO) {
      errs.bio = `Bio cannot exceed ${MAX_BIO} characters.`;
    }
    return errs;
  }

  function handleSave(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    alert('✅ Student profile saved and preview generated!');
  }

  function getInitials(str) {
    if (!str.trim()) return 'WY';
    const parts = str.trim().split(/\s+/);
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    return parts[0].slice(0, 2).toUpperCase();
  }

  return (
    <div className="rf-split-editor">
      <form className="rf-form" onSubmit={handleSave} noValidate>
        <div className="rf-grid-2">
          <div className="rf-field">
            <label htmlFor="pe-name">Name *</label>
            <input
              id="pe-name"
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              className={errors.name ? 'rf-input-error' : ''}
              required
            />
            {errors.name && <span className="rf-error-msg">⚠️ {errors.name}</span>}
          </div>

          <div className="rf-field">
            <label htmlFor="pe-id">Student ID (10 digits) *</label>
            <input
              id="pe-id"
              type="text"
              maxLength={10}
              value={studentId}
              onChange={e => setStudentId(e.target.value.replace(/\D/g, ''))}
              className={errors.studentId ? 'rf-input-error' : ''}
              required
            />
            {errors.studentId && <span className="rf-error-msg">⚠️ {errors.studentId}</span>}
          </div>
        </div>

        <div className="rf-grid-2">
          <div className="rf-field">
            <label htmlFor="pe-major">Major *</label>
            <select
              id="pe-major"
              value={major}
              onChange={e => setMajor(e.target.value)}
            >
              {MAJORS.map(m => <option key={m} value={m}>{m}</option>)}
            </select>
          </div>

          <div className="rf-field">
            <label>Year (1-4 radio) *</label>
            <div className="rf-radio-group">
              {['1', '2', '3', '4'].map(y => (
                <label key={y} className={`rf-radio-label ${year === y ? 'active' : ''}`}>
                  <input
                    type="radio"
                    name="pe-year"
                    value={y}
                    checked={year === y}
                    onChange={e => setYear(e.target.value)}
                  />
                  Yr {y}
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className="rf-field">
          <label htmlFor="pe-photo">Photo (File + Preview)</label>
          <input
            id="pe-photo"
            type="file"
            accept="image/*"
            onChange={handlePhoto}
          />
        </div>

        <div className="rf-field">
          <div className="rf-label-counter">
            <label htmlFor="pe-bio">Bio *</label>
            <span className={`rf-counter ${bio.length > 180 ? 'near' : ''}`}>
              bio: {bio.length} / {MAX_BIO}
            </span>
          </div>
          <textarea
            id="pe-bio"
            rows={3}
            maxLength={MAX_BIO}
            value={bio}
            onChange={e => setBio(e.target.value.slice(0, MAX_BIO))}
            className={errors.bio ? 'rf-input-error' : ''}
          />
          {errors.bio && <span className="rf-error-msg">⚠️ {errors.bio}</span>}
        </div>

        <div className="rf-field">
          <label htmlFor="pe-skill">Skills as Tags (Press Enter to add, ✕ to remove):</label>
          <input
            id="pe-skill"
            type="text"
            value={skillInput}
            onChange={e => setSkillInput(e.target.value)}
            onKeyDown={handleAddSkill}
            placeholder="Type skill & press Enter..."
          />
          <div className="rf-tags-row">
            {skills.map(s => (
              <span key={s} className="rf-tag">
                [{s}]
                <button type="button" onClick={() => removeSkill(s)}>✕</button>
              </span>
            ))}
          </div>
        </div>

        <button type="submit" className="pill-btn pill-btn-primary" style={{ alignSelf: 'flex-start' }}>
          Update Profile Preview
        </button>
      </form>

      {/* Profile Preview Card */}
      <div className="rf-preview-pane">
        <span className="rf-preview-tag">PROFILE PREVIEW</span>
        <div className="rf-mock-card">
          <div className="rf-mock-header">
            <div className="rf-mock-avatar">
              {photoUrl ? (
                <img src={photoUrl} alt={name} />
              ) : (
                <span>{getInitials(name)}</span>
              )}
            </div>
            <div className="rf-mock-meta">
              <h4>{name || 'Student Name'}</h4>
              <p className="rf-mock-id">ID {studentId || '2026XXXXXX'} · Year {year}</p>
              <p className="rf-mock-major">{major}</p>
            </div>
          </div>
          <div className="rf-mock-bio-section">
            <p className="rf-mock-counter">bio: {bio.length} / {MAX_BIO}</p>
            <p className="rf-mock-bio-text">{bio || 'No bio provided yet.'}</p>
          </div>
          <div className="rf-mock-tags">
            {skills.map(s => (
              <span key={s} className="rf-mock-skill">[{s}]</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// --- 3. COURSE FEEDBACK FORM (CHALLENGE COMPONENT) ---
function PortfolioFeedbackForm() {
  const [name, setName] = useState('');
  const [studentId, setStudentId] = useState('');
  const [rating, setRating] = useState('');
  const [topics, setTopics] = useState([]);
  const [comments, setComments] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const MAX_C = 300;
  const TOPICS_LIST = ['HTML', 'CSS', 'JavaScript', 'Git', 'React'];

  function toggleTopic(t, checked) {
    setTopics(p => checked ? [...p, t] : p.filter(item => item !== t));
  }

  const isRequiredEmpty = !name.trim() || !studentId.trim() || !rating;

  function handleSubmit(e) {
    e.preventDefault();
    if (isRequiredEmpty) return;
    if (!/^\d{8}$/.test(studentId.trim())) {
      alert('Student ID must be exactly 8 digits.');
      return;
    }
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rf-success-card">
        <div className="rf-success-icon">★</div>
        <h3>Thank you, {name}!</h3>
        <p>Your course feedback has been recorded.</p>
        <div className="rf-summary-box">
          <p><strong>Student ID:</strong> {studentId}</p>
          <p><strong>Rating:</strong> {rating} Stars</p>
          <p><strong>Topics Covered Well:</strong> {topics.join(', ') || 'None selected'}</p>
          {comments && <p><strong>Comments:</strong> "{comments}"</p>}
        </div>
        <button type="button" className="pill-btn pill-btn-primary" onClick={() => setSubmitted(false)}>
          Submit another feedback
        </button>
      </div>
    );
  }

  return (
    <form className="rf-form" onSubmit={handleSubmit}>
      <div className="rf-grid-2">
        <div className="rf-field">
          <label>Student Name *</label>
          <input
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Your name"
            required
          />
        </div>
        <div className="rf-field">
          <label>Student ID (8 digits) *</label>
          <input
            type="text"
            maxLength={8}
            value={studentId}
            onChange={e => setStudentId(e.target.value.replace(/\D/g, ''))}
            placeholder="8 digits (e.g. 20269947)"
            required
          />
        </div>
      </div>

      <div className="rf-field">
        <label>Course Rating *</label>
        <div className="rf-radio-group">
          {[
            { val: '5', label: '⭐⭐⭐⭐⭐ Excellent' },
            { val: '4', label: '⭐⭐⭐⭐ Very Good' },
            { val: '3', label: '⭐⭐⭐ Good' }
          ].map(r => (
            <label key={r.val} className={`rf-radio-label ${rating === r.val ? 'active' : ''}`}>
              <input
                type="radio"
                name="c-rating"
                value={r.val}
                checked={rating === r.val}
                onChange={e => setRating(e.target.value)}
              />
              {r.label}
            </label>
          ))}
        </div>
      </div>

      <div className="rf-field">
        <label>Topics Covered Well (Checkboxes):</label>
        <div className="rf-checkbox-group">
          {TOPICS_LIST.map(topic => (
            <label key={topic} className={`rf-check-label ${topics.includes(topic) ? 'checked' : ''}`}>
              <input
                type="checkbox"
                checked={topics.includes(topic)}
                onChange={e => toggleTopic(topic, e.target.checked)}
              />
              {topic}
            </label>
          ))}
        </div>
      </div>

      <div className="rf-field">
        <div className="rf-label-counter">
          <label>Comments (Max {MAX_C} chars):</label>
          <span className="rf-counter">{comments.length} / {MAX_C}</span>
        </div>
        <textarea
          rows={3}
          maxLength={MAX_C}
          value={comments}
          onChange={e => setComments(e.target.value.slice(0, MAX_C))}
          placeholder="Comments on lectures, assignments, or pace..."
        />
      </div>

      <button
        type="submit"
        disabled={isRequiredEmpty}
        className="pill-btn pill-btn-primary"
        style={{ alignSelf: 'flex-start' }}
      >
        Submit Course Feedback
      </button>
      {isRequiredEmpty && (
        <small style={{ color: 'var(--muted)', marginTop: 4, display: 'block' }}>
          * Fill in Name, 8-digit Student ID, and Rating to enable submission.
        </small>
      )}
    </form>
  );
}

// --- MAIN WRAPPER COMPONENT WITH TAB NAVIGATION ---
function ReactFormsApp() {
  const [activeTab, setActiveTab] = useState('contact');

  return (
    <div className="rf-container">
      {/* Tab Switcher */}
      <div className="rf-tabs" role="tablist" aria-label="React form showcases">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'contact'}
          className={`rf-tab-btn ${activeTab === 'contact' ? 'active' : ''}`}
          onClick={() => setActiveTab('contact')}
        >
          ✉️ Contact &amp; Inquiry
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'profile'}
          className={`rf-tab-btn ${activeTab === 'profile' ? 'active' : ''}`}
          onClick={() => setActiveTab('profile')}
        >
          🎓 Student Profile Editor (HW)
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'feedback'}
          className={`rf-tab-btn ${activeTab === 'feedback' ? 'active' : ''}`}
          onClick={() => setActiveTab('feedback')}
        >
          ⭐ Course Feedback Form (Challenge)
        </button>
      </div>

      {/* Tab Panels */}
      <div className="rf-tab-content">
        {activeTab === 'contact' && <PortfolioContactForm />}
        {activeTab === 'profile' && <PortfolioProfileEditor />}
        {activeTab === 'feedback' && <PortfolioFeedbackForm />}
      </div>
    </div>
  );
}

// Mount into DOM
ReactDOM.createRoot(document.getElementById('react-forms-root')).render(<ReactFormsApp />);
