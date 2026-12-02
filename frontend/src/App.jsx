import React,{useEffect,useMemo,useState} from 'react';
import {LayoutDashboard,BookOpen,Compass,ClipboardList,BrainCircuit,Users,ChartNoAxesCombined,Settings,Search,Bell,ChevronDown,ChevronRight,ArrowUpRight,Play,Clock3,Flame,Target,Plus,Upload,MessageCircle,CheckCircle2,FileText,GraduationCap,Menu,X,LogOut,Sun,Moon,Send,Paperclip,Bookmark,CalendarDays,MoreHorizontal,ShieldCheck,Sparkles,Video,BookMarked,TrendingUp, CircleHelp,PanelLeftClose,PanelLeftOpen} from 'lucide-react';
import {AreaChart,Area,ResponsiveContainer,Tooltip,BarChart,Bar,XAxis,YAxis,CartesianGrid} from 'recharts';
const API='http://localhost:5000/api/v1';
const demo={student:{email:'student@vertexlearn.demo',password:'Student@123'},instructor:{email:'instructor@vertexlearn.demo',password:'Instructor@123'},admin:{email:'admin@vertexlearn.demo',password:'Admin@123'}};
const initialCourses=[{id:'c1',title:'Full Stack Web Development',category:'Development',level:'Intermediate',instructor:'Priya Sharma',duration:'18h 30m',lessons:42,students:1284,rating:4.9,progress:68,color:'violet',tag:'Bestseller',description:'Build modern web applications with React, Node.js and PostgreSQL.',modules:['Frontend foundations','React & state','Node APIs','Database & deployment']},{id:'c2',title:'Data Structures & Algorithms',category:'Computer Science',level:'Advanced',instructor:'Rahul Menon',duration:'24h 10m',lessons:56,students:956,rating:4.8,progress:32,color:'blue',tag:'Popular',description:'Master problem solving, complexity analysis and interview patterns.',modules:['Complexity basics','Arrays & strings','Trees and graphs','Dynamic programming']},{id:'c3',title:'Generative AI & Prompt Engineering',category:'Artificial Intelligence',level:'Beginner',instructor:'Ananya Rao',duration:'12h 45m',lessons:28,students:2130,rating:4.9,progress:0,color:'orange',tag:'New',description:'Understand LLMs, prompting, RAG and practical AI workflows.',modules:['LLM foundations','Prompt patterns','RAG applications','AI product lab']},{id:'c4',title:'Python for Data Analytics',category:'Data Science',level:'Beginner',instructor:'Kiran Das',duration:'15h 20m',lessons:35,students:1640,rating:4.7,progress:0,color:'green',tag:'Trending',description:'Explore, clean and visualize data using Python and pandas.',modules:['Python essentials','Pandas','Visualization','Mini project']}];
const activity=[{day:'Mon',hours:1.8},{day:'Tue',hours:2.6},{day:'Wed',hours:1.2},{day:'Thu',hours:3.4},{day:'Fri',hours:2.1},{day:'Sat',hours:3.8},{day:'Sun',hours:2.7}];
const IconButton=({children,onClick,label})=><button className="icon-btn" onClick={onClick} aria-label={label||'Action'}>{children}</button>;
function App(){
 const [user,setUser]=useState(()=>{try{return JSON.parse(localStorage.getItem('vl_user'))}catch{return null}});const [token,setToken]=useState(()=>localStorage.getItem('vl_token')||'');
 const [role,setRole]=useState(user?.role||'student');const [page,setPage]=useState('Overview');const [courses,setCourses]=useState(initialCourses);const [search,setSearch]=useState('');const [dark,setDark]=useState(true);const [mobile,setMobile]=useState(false);const [toast,setToast]=useState('');const [loading,setLoading]=useState(false);const [modal,setModal]=useState('');const [selected,setSelected]=useState(null);const [chat,setChat]=useState([{role:'assistant',content:'Hi! I’m your VertexLearn AI tutor. Ask me anything about your course material, or upload a learning document to get started.'}]);const [question,setQuestion]=useState('');const [users,setUsers]=useState([]);const [assignments,setAssignments]=useState([]);const [notifications,setNotifications]=useState([]);
 const [form,setForm]=useState({name:'',email:'',password:'',role:'student'});const [authMode,setAuthMode]=useState('login');
 const [materialCourseId,setMaterialCourseId]=useState('');
 const [uploadingMaterial,setUploadingMaterial]=useState(false);
 const [documents,setDocuments]=useState([]);
const [loadingDocuments,setLoadingDocuments]=useState(false);
 const notify=(m)=>{setToast(m);setTimeout(()=>setToast(''),3000)};
 const headers=()=>({'Content-Type':'application/json',...(token?{Authorization:`Bearer ${token}`}:{})});
 const api=async(path,opts={})=>{const r=await fetch(API+path,{...opts,headers:{...headers(),...(opts.headers||{})}});const d=await r.json().catch(()=>({}));if(!r.ok)throw new Error(d.error?.message||d.message||'Request failed');return d};
 useEffect(() => {
  if (!user) return;

  let cancelled = false;

  const loadDashboardData = async () => {
    try {
      if (role === 'admin') {
        const [courseData, pendingData] = await Promise.all([
          api('/courses'),
          api('/admin/courses/pending')
        ]);

        if (!cancelled) {
          const approved = courseData.courses || [];
          const pending = pendingData.courses || [];

          setCourses([...pending, ...approved]);
        }
      } else {
        const courseData = await api('/courses');

        if (!cancelled) {
          setCourses(courseData.courses || []);
        }
      }
    } catch (error) {
      console.error('Course loading failed:', error);
    }

    try {
      const [userData, assignmentData, notificationData] =
        await Promise.all([
          role === 'admin' ? api('/admin/users') : Promise.resolve({ users: [] }),
          api('/assignments'),
          api('/notifications')
        ]);

      if (!cancelled) {
        if (role === 'admin') setUsers(userData.users || []);
        setAssignments(assignmentData.assignments || []);
        setNotifications(notificationData.notifications || []);
      }
    } catch (error) {
      console.error('Dashboard data loading failed:', error);
    }
  };

  loadDashboardData();

  return () => {
    cancelled = true;
  };
}, [user, role, token]);
 const login=async(e)=>{e.preventDefault();setLoading(true);try{const d=await api('/auth/login',{method:'POST',body:JSON.stringify({email:form.email,password:form.password})});setUser(d.user);setToken(d.accessToken);setRole(d.user.role);localStorage.setItem('vl_user',JSON.stringify(d.user));localStorage.setItem('vl_token',d.accessToken);setPage('Overview');}catch(err){notify(err.message+' — try the demo credentials below.')}finally{setLoading(false)}};
 const register=async(e)=>{e.preventDefault();setLoading(true);try{const d=await api('/auth/register',{method:'POST',body:JSON.stringify({name:form.name,email:form.email,password:form.password,role:'student'})});setUser(d.user);setToken(d.accessToken);setRole(d.user.role);localStorage.setItem('vl_user',JSON.stringify(d.user));localStorage.setItem('vl_token',d.accessToken);setPage('Overview')}catch(err){notify(err.message)}finally{setLoading(false)}};
 const logout=()=>{setUser(null);setToken('');localStorage.removeItem('vl_user');localStorage.removeItem('vl_token');setPage('Overview')};
 const loadDocuments = async () => {
  setLoadingDocuments(true);
  try {
    const data = await api('/ai/documents');
    setDocuments(data.documents || []);
  } catch (error) {
    console.error('Document loading failed:', error);
    notify(error.message || 'Could not load documents.');
  } finally {
    setLoadingDocuments(false);
  }
};

const deleteDocument = async (id) => {
  if (!window.confirm('Are you sure you want to delete this learning document?')) return;

  try {
    await api(`/ai/documents/${id}`, { method: 'DELETE' });
    setDocuments(current => current.filter(doc => doc.id !== id));
    notify('Learning document deleted successfully.');
  } catch (error) {
    notify(error.message || 'Could not delete document.');
  }
};
 const changeRole=(r)=>{setRole(r);setPage('Overview');notify(`Previewing ${r} workspace`)};
 const nav=role==='student'?[['Overview',LayoutDashboard],['My learning',BookOpen],['Explore courses',Compass],['Assignments',ClipboardList],['AI tutor',BrainCircuit],['Achievements',GraduationCap]]:role==='instructor'?[['Overview',LayoutDashboard],['My courses',BookOpen],['Course builder',Plus],['Assignments',ClipboardList],['AI quiz studio',BrainCircuit],['Learner analytics',ChartNoAxesCombined]]:[['Overview',LayoutDashboard],['User management',Users],['Course approvals',BookMarked],['Platform analytics',ChartNoAxesCombined],['Content moderation',ShieldCheck]];
 const title=page==='Overview'?(role==='student'?'Your learning overview':role==='instructor'?'Instructor workspace':'Platform overview'):page;
 const myCourses=role==='student'?courses.filter(c=>c.progress>0):courses;
 const filtered=courses.filter(c=>(c.title+' '+c.category+' '+c.instructor).toLowerCase().includes(search.toLowerCase()));
 const openCourse=(c)=>{setSelected(c);setModal('course')};
 const enroll=async(c)=>{try{await api(`/courses/${c.id}/enroll`,{method:'POST'})}catch{}setCourses(v=>v.map(x=>x.id===c.id?{...x,progress:Math.max(x.progress||0,1)}:x));notify(`You're enrolled in ${c.title}`);setModal('')};
 const sendChat=async(e)=>{e?.preventDefault();if(!question.trim())return;const q=question.trim();setQuestion('');setChat(v=>[...v,{role:'user',content:q}]);try{const d=await api('/ai/chat',{method:'POST',body:JSON.stringify({question:q,courseId:selected?.id||'c1',history:chat})});setChat(v=>[...v,{role:'assistant',content:d.answer,sources:d.sources||[]}])}catch(err){
  console.error('VertexLearn AI Tutor error:', err);
  setChat(v=>[
    ...v,
    {
      role:'assistant',
            content:'AI Tutor error: ' + (err.message || 'Unknown error. Check the backend.')
    }
  ]);
}
};


const uploadMaterial = async (e) => {
  const file = e.target.files?.[0];
  if (!file) return;

  if (!/\.(txt|md|csv|pdf)$/i.test(file.name)) {
    notify('Please choose a PDF, TXT, MD, or CSV file.');
    e.target.value = '';
    return;
  }

  if (!materialCourseId) {
    notify('Please select a course first.');
    e.target.value = '';
    return;
  }

  const formData = new FormData();
  formData.append('file', file);
  formData.append('courseId', materialCourseId);

  setUploadingMaterial(true);

  try {
    const response = await fetch(API + '/ai/documents', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`
      },
      body: formData
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new Error(
        data.error?.message || data.message || 'Document upload failed.'
      );
    }

    notify(
      `Uploaded successfully! ${data.document?.chunkCount || 0} text chunks created.`
    );
    await loadDocuments();
  } catch (err) {
    console.error('Document upload error:', err);
    notify(err.message || 'Upload failed. Check the backend.');
  } finally {
    setUploadingMaterial(false);
    e.target.value = '';
  }
};

 const statCards=role==='student'?[['Learning hours','24.5h','+12.8% this week',Clock3,'purple'],['Courses in progress',String(myCourses.length||2),'Keep your momentum',BookOpen,'blue'],['Day streak','7 days','Personal best: 12',Flame,'orange'],['Average score','86%','+4.2% this month',Target,'green']]:role==='instructor'?[['Active learners','1,284','+12.8% this month',Users,'purple'],['Published courses',String(courses.length),'2 awaiting review',BookOpen,'blue'],['Avg. completion','72.4%','+8.1% this month',Target,'green'],['Learner rating','4.9 / 5','Across all courses',GraduationCap,'orange']]:[['Total learners','8,492','+18.2% this month',Users,'purple'],['Active courses',String(courses.filter(c=>c.status==='approved').length),'Across 12 categories',BookOpen,'blue'],['Completion rate','68.4%','+6.2% this month',Target,'green'],['Pending approvals',String(courses.filter(c=>c.status==='pending').length),'Needs your review',ClipboardList,'orange']];
 if(!user)return <div className="auth-shell"><div className="auth-art"><div className="brand large"><span className="brand-mark">V</span><span>VertexLearn <b>AI</b></span></div><div className="art-copy"><div className="eyebrow"><Sparkles size={15}/> LEARN SMARTER. GO FURTHER.</div><h1>Knowledge that<br/><em>moves you forward.</em></h1><p>An intelligent learning space built around your goals, your pace, and your potential.</p><div className="art-stats"><div><b>8.4k+</b><span>Active learners</span></div><div><b>120+</b><span>Expert courses</span></div><div><b>4.9/5</b><span>Learner rating</span></div></div></div><div className="art-orb orb-one"/><div className="art-orb orb-two"/><div className="art-foot">© 2026 VertexLearn AI · Built for curious minds</div></div><div className="auth-panel"><div className="auth-card"><div className="mobile-brand brand"><span className="brand-mark">V</span><span>VertexLearn <b>AI</b></span></div><div className="auth-kicker">YOUR NEXT CHAPTER STARTS HERE</div><h2>{authMode==='login'?'Welcome back':'Create your account'}</h2><p className="muted">{authMode==='login'?'Sign in to continue your learning journey.':'Join a community that never stops learning.'}</p><form onSubmit={authMode==='login'?login:register} className="auth-form">{authMode==='register'&&<label>Full name<input required placeholder="Your full name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></label>}<label>Email address<input required type="email" placeholder="you@example.com" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/></label><label>Password<input required minLength="8" type="password" placeholder="At least 8 characters" value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/></label><button className="primary-btn full" disabled={loading}>{loading?'Please wait…':authMode==='login'?'Sign in to workspace':'Create account'}<ChevronRight size={17}/></button></form><div className="auth-switch">{authMode==='login'?"Don't have an account?":"Already have an account?"} <button onClick={()=>setAuthMode(authMode==='login'?'register':'login')}>{authMode==='login'?'Create account':'Sign in'}</button></div><div className="demo-box"><div className="demo-title"><Sparkles size={14}/> QUICK DEMO ACCESS</div><div className="demo-grid">{Object.entries(demo).map(([r,v])=><button key={r} onClick={()=>setForm({name:'',email:v.email,password:v.password,role:r})}><b>{r[0].toUpperCase()+r.slice(1)}</b><span>{v.email}</span></button>)}</div><small>Demo credentials are for local evaluation only. Change them before deployment.</small></div><div className="auth-legal">By continuing, you agree to our Terms of Service and Privacy Policy.</div></div></div>{toast&&<div className="toast">{toast}</div>}</div>;
 return <div className={`app ${dark?'dark':'light'}`}><aside className={`sidebar ${mobile?'show':''}`}><div className="brand"><span className="brand-mark">V</span><span>VertexLearn <b>AI</b></span></div><div className="workspace-label">WORKSPACE</div><div className="nav-list">{nav.map(([n,I])=><button key={n} onClick={()=>{setPage(n);setMobile(false)}} className={`nav-item ${page===n?'active':''}`}><I size={18}/><span>{n}</span>{n==='Assignments'&&<i className="nav-count">2</i>}</button>)}</div><div className="sidebar-bottom"><div className="upgrade-card"><div className="upgrade-icon"><Sparkles size={17}/></div><b>Make learning count</b><p>Small steps today. Big wins tomorrow.</p><button onClick={()=>setPage(role==='student'?'Explore courses':'Learner analytics')}>Explore workspace <ArrowUpRight size={14}/></button></div><button className="nav-item" onClick={()=>notify('Settings are coming soon')}><Settings size={18}/> <span>Settings</span></button><div className="side-user"><div className="avatar">{(user.name||user.fullName||'S').slice(0,1).toUpperCase()}</div><div className="side-user-info"><b>{user.name||user.fullName}</b><span>{role[0].toUpperCase()+role.slice(1)} account</span></div><IconButton onClick={logout} label="Log out"><LogOut size={16}/></IconButton></div></div></aside><main className="main"><header className="topbar"><div className="top-left"><IconButton onClick={()=>setMobile(!mobile)} label="Toggle menu"><Menu size={19}/></IconButton><div className="breadcrumb">Workspace <ChevronRight size={14}/> <b>{page}</b></div></div><div className="top-actions"><div className="role-switch"><span>View as</span><select value={role} onChange={e=>changeRole(e.target.value)} aria-label="Preview role"><option value="student">Student</option><option value="instructor">Instructor</option><option value="admin">Admin</option></select><ChevronDown size={13}/></div><IconButton onClick={()=>setDark(!dark)} label="Toggle theme">{dark?<Sun size={18}/>:<Moon size={18}/>}</IconButton><div className="notification-wrap"><IconButton onClick={()=>setPage('Notifications')} label="Notifications"><Bell size={18}/></IconButton><i/></div><div className="top-avatar">{(user.name||'S').slice(0,1).toUpperCase()}</div></div></header><div className="content"><div className="page-heading"><div><div className="eyebrow">{new Date().toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'})}</div><h1>{title}<span>.</span></h1><p>{role==='student'?'A little progress each day adds up to big results.':role==='instructor'?'Create meaningful learning experiences and track your impact.':'Here is what is happening across your learning platform.'}</p></div><div className="heading-actions"><button className="secondary-btn" onClick={()=>notify('Your report is being prepared')}><Upload size={16}/> Export report</button>{role==='instructor'&&<button className="primary-btn" onClick={()=>setModal('create')}><Plus size={17}/> Create course</button>}</div></div>
 {page==='Overview'&&<><section className="welcome-banner"><div><div className="banner-chip"><Sparkles size={13}/> YOUR LEARNING SPACE</div><h2>{role==='student'?'Keep your curiosity in motion.':role==='instructor'?'Inspire the next generation.':'Your platform, at a glance.'}</h2><p>{role==='student'?'You are building great habits. Pick up where you left off and keep the streak alive.':role==='instructor'?'Your content is making a difference. Here is your latest performance snapshot.':'Monitor quality, growth and learner engagement from one place.'}</p><button onClick={()=>setPage(role==='student'?'My learning':role==='instructor'?'My courses':'Platform analytics')}>{role==='student'?'Continue learning':'View performance'} <ArrowUpRight size={15}/></button></div><div className="banner-visual"><div className="banner-ring ring-a"/><div className="banner-ring ring-b"/><div className="banner-core"><BrainCircuit size={43}/></div><div className="floating-pill pill-top"><Flame size={14}/> 7 day streak</div><div className="floating-pill pill-bottom"><Target size={14}/> Goal on track</div></div></section><section className="stats-grid">{statCards.map(([name,value,sub,I,color])=><div className="stat-card" key={name}><div className={`stat-icon ${color}`}><I size={19}/></div><div className="stat-meta"><span>{name}</span><b>{value}</b><small><TrendingUp size={12}/>{sub}</small></div><button className="stat-more" onClick={()=>notify(`${name}: ${value}`)}><MoreHorizontal size={18}/></button></div>)}</section><div className="dashboard-grid"><section className="panel learning-panel"><div className="panel-head"><div><h3>{role==='student'?'Continue learning':'Course performance'}</h3><p>{role==='student'?'Pick up exactly where you left off.':'A snapshot of your active learning content.'}</p></div><button className="text-link" onClick={()=>setPage(role==='student'?'My learning':'My courses')}>View all <ArrowUpRight size={14}/></button></div>{(role==='student'?myCourses:courses).slice(0,3).map((c,i)=><div className="course-row" key={c.id}><div className={`course-thumb ${c.color}`}><BookOpen size={23}/><span>{c.category}</span></div><div className="course-row-main"><div className="course-row-top"><b>{c.title}</b><span>{c.progress||0}%</span></div><div className="progress-track"><i style={{width:`${c.progress||0}%`}}/></div><div className="course-row-bottom"><span>{c.instructor}</span><span><Play size={11}/> {c.lessons} lessons</span></div></div><button className="round-arrow" onClick={()=>openCourse(c)}><ChevronRight size={17}/></button></div>)}</section><section className="panel activity-panel"><div className="panel-head"><div><h3>Learning activity</h3><p>Your study time this week</p></div><button className="period-select" onClick={()=>notify('Showing the last 7 days')}>This week <ChevronDown size={13}/></button></div><div className="activity-total"><b>17.6h</b><span><i/> +12.8% vs last week</span></div><div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><AreaChart data={activity}><defs><linearGradient id="fillHours" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#8b7cff" stopOpacity={.35}/><stop offset="100%" stopColor="#8b7cff" stopOpacity={0}/></linearGradient></defs><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--line)"/><XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill:'var(--muted)',fontSize:11}}/><YAxis hide/><Tooltip contentStyle={{background:'var(--panel)',border:'1px solid var(--line)',borderRadius:12,color:'var(--text)'}}/><Area type="monotone" dataKey="hours" stroke="#9385ff" strokeWidth={2.5} fill="url(#fillHours)"/></AreaChart></ResponsiveContainer></div><div className="chart-foot"><span><i className="legend-dot"/> Study hours</span><span>Daily goal: 2.5h</span></div></section></div><div className="bottom-grid"><section className="panel recommendations"><div className="panel-head"><div><h3>Recommended for you</h3><p>Curated to match your learning path</p></div><button className="text-link" onClick={()=>setPage('Explore courses')}>Explore all <ArrowUpRight size={14}/></button></div><div className="recommend-grid">{courses.filter(c=>!c.progress).slice(0,2).map(c=><div className="recommend-card" key={c.id}><div className={`recommend-art ${c.color}`}><span>{c.tag}</span><BrainCircuit size={29}/></div><div className="recommend-body"><span>{c.category} · {c.level}</span><b>{c.title}</b><small><span>★ {c.rating}</span> · {c.duration}</small><button onClick={()=>openCourse(c)}>View course <ArrowUpRight size={13}/></button></div></div>)}</div></section><section className="panel milestone-panel"><div className="panel-head"><div><h3>Your next milestone</h3><p>One more push to level up</p></div><div className="milestone-icon"><GraduationCap size={19}/></div></div><div className="milestone-progress"><div className="milestone-number">68<span>%</span></div><div><b>Course completion</b><small>You're making excellent progress.</small></div></div><div className="progress-track large"><i style={{width:'68%'}}/></div><div className="milestone-foot"><span>34 of 50 lessons complete</span><b>16 left</b></div></section></div></>}
 {page==='My learning'&&<section className="panel"><div className="panel-head"><div><h3>Your enrolled courses</h3><p>Track progress and resume your lessons.</p></div><button className="primary-btn" onClick={()=>setPage('Explore courses')}><Compass size={16}/> Explore courses</button></div><div className="catalog-grid">{myCourses.map(c=><CourseCard key={c.id} c={c} onOpen={openCourse} onEnroll={enroll}/>)}</div></section>}
 {page==='Explore courses'&&<section className="panel"><div className="catalog-toolbar"><div><h3>Explore the catalog</h3><p>Find your next skill to master.</p></div><div className="search-field"><Search size={16}/><input placeholder="Search courses, topics or instructors" value={search} onChange={e=>setSearch(e.target.value)}/></div></div><div className="filter-row"><button className="filter-chip selected">All courses</button><button className="filter-chip" onClick={()=>setSearch('Development')}>Development</button><button className="filter-chip" onClick={()=>setSearch('Artificial Intelligence')}>AI & Data</button><button className="filter-chip" onClick={()=>setSearch('Beginner')}>Beginner friendly</button></div><div className="catalog-grid">{filtered.map(c=><CourseCard key={c.id} c={c} onOpen={openCourse} onEnroll={enroll}/>)}</div></section>}
 {page==='AI tutor'&&<section className="panel ai-panel"><div className="ai-header"><div className="ai-avatar"><BrainCircuit size={23}/></div><div><h3>Vertex AI Tutor</h3><p><i className="online-dot"/> Ready to help · Course-aware learning assistant</p></div><span className="ai-model"><Sparkles size={13}/> RAG ASSISTANT</span></div><div className="ai-context"><BookOpen size={16}/><span>Learning context</span><select value={selected?.id||'c1'} onChange={e=>setSelected(courses.find(c=>c.id===e.target.value))}>{courses.map(c=><option value={c.id} key={c.id}>{c.title}</option>)}</select><button onClick={()=>notify('Upload your notes through the course materials area') }><Paperclip size={15}/> Add material</button></div><div className="chat-area">{chat.map((m,i)=><div className={`chat-message ${m.role}`} key={i}><div className="chat-avatar">{m.role==='assistant'?<BrainCircuit size={16}/>:<div>{(user.name||'S')[0]}</div>}</div><div className="chat-bubble"><span className="chat-author">{m.role==='assistant'?'Vertex AI':'You'}</span><p>{m.content}</p>{m.sources?.length>0&&<div className="source-list">{m.sources.map((s,j)=><span key={j}><FileText size={12}/> {s}</span>)}</div>}</div></div>)}</div><div className="prompt-suggestions">{['Explain this topic simply','Create a 5-question quiz','Summarize the key concepts'].map(s=><button key={s} onClick={()=>setQuestion(s)}>{s}</button>)}</div><form className="chat-compose" onSubmit={sendChat}><input value={question} onChange={e=>setQuestion(e.target.value)} placeholder="Ask a question about your learning material…"/><button type="button" onClick={()=>notify('Upload is available for course material in instructor workspace')}><Paperclip size={18}/></button><button className="send-btn" type="submit"><Send size={17}/></button></form><div className="ai-disclaimer">AI responses can make mistakes. Verify important information with your course materials.</div></section>}
 {page==='Assignments'&&<section className="panel"><div className="panel-head"><div><h3>Assignments & assessments</h3><p>Stay on top of your submissions and deadlines.</p></div><button className="primary-btn" onClick={()=>setModal('assignment')}><Plus size={16}/> New assignment</button></div><div className="table-wrap"><table><thead><tr><th>Assignment</th><th>Course</th><th>Due date</th><th>Status</th><th>Action</th></tr></thead><tbody>{(assignments.length?assignments:[{id:'a1',title:'Build a responsive portfolio',course:'Full Stack Web Development',due:'Dec 05, 2026',status:'In progress'},{id:'a2',title:'Binary tree traversal',course:'Data Structures & Algorithms',due:'Dec 08, 2026',status:'Not started'},{id:'a3',title:'Prompt design exercise',course:'Generative AI & Prompt Engineering',due:'Dec 12, 2026',status:'Submitted'}]).map(a=><tr key={a.id}><td><b>{a.title}</b></td><td>{a.course||'Full Stack Web Development'}</td><td>{a.due||'Dec 08, 2026'}</td><td><span className={`status ${String(a.status).toLowerCase().replace(' ','-')}`}>{a.status}</span></td><td><button className="text-link" onClick={()=>setModal('assignment')}>Open <ChevronRight size={13}/></button></td></tr>)}</tbody></table></div></section>}
 
{page==='Course builder'&&<>
  <section className="panel builder-panel">
    <div className="panel-head">
      <div>
        <h3>Create a course</h3>
        <p>Design a structured learning experience for your students.</p>
      </div>
    </div>
    <CourseForm onSave={async v=>{
      try {
        const d=await api('/courses',{
          method:'POST',
          body:JSON.stringify(v)
        });
        setCourses(x=>[d.course,...x]);
        notify('Course submitted for admin approval');
      } catch {
        setCourses(x=>[{
          ...v,
          id:'new-'+Date.now(),
          instructor:user.name,
          progress:0,
          lessons:0,
          students:0,
          rating:0,
          color:'violet',
          tag:'Pending review'
        },...x]);
        notify('Course saved in preview. Start API for persistent saving.');
      }
      setPage('My courses');
    }}/>
  </section>

  <section className="panel" style={{marginTop:20,padding:24}}>
    <div className="panel-head">
      <div>
        <h3><FileText size={19}/> Upload course learning material</h3>
        <p>Upload notes or transcripts so the AI Tutor can answer using your course content.</p>
      </div>
    </div>

    <label style={{display:'block',marginBottom:12}}>
      Select course
      <select
        value={materialCourseId}
        onChange={e=>setMaterialCourseId(e.target.value)}
        style={{display:'block',width:'100%',marginTop:8,padding:12,borderRadius:10}}
      >
        <option value="">Choose a course</option>
        {courses.map(c=>
          <option key={c.id} value={c.id}>{c.title}</option>
        )}
      </select>
    </label>

    <label
      style={{
        display:'block',
        padding:24,
        border:'2px dashed var(--line)',
        borderRadius:12,
        textAlign:'center',
        cursor:'pointer'
      }}
    >
      <Upload size={28}/>
      <p><b>Choose a learning document</b></p>
      <p className="muted">Supported formats: PDF, TXT, MD, CSV (Maximum 8 MB)</p>
      <input
        type="file"
       accept=".pdf,.txt,.md,.csv,application/pdf,text/plain,text/markdown,text/csv"
        onChange={uploadMaterial}
        disabled={uploadingMaterial}
        style={{display:'block',margin:'12px auto 0'}}
      />
    </label>

   
    {uploadingMaterial&&<p style={{marginTop:12}}>Uploading and processing document...</p>}
  </section>

  <section className="panel" style={{marginTop:20,padding:24}}>
    <div className="panel-head">
      <div>
        <h3><FileText size={19}/> Course material manager</h3>
        <p>View and manage documents uploaded for your courses.</p>
      </div>
      <button className="secondary-btn" onClick={loadDocuments}>
        Refresh
      </button>
    </div>

    {loadingDocuments ? (
      <p>Loading documents...</p>
    ) : documents.length === 0 ? (
      <div className="empty-state">
        <FileText size={28}/>
        <h3>No learning documents yet</h3>
        <p>Upload a PDF, TXT, MD, or CSV file above to get started.</p>
      </div>
    ) : (
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Document</th>
              <th>Course</th>
              <th>Uploaded</th>
              <th>Chunks</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {documents.map(doc => (
              <tr key={doc.id}>
                <td>
                  <b>{doc.filename}</b>
                  <br/>
                  <span className="muted">
                    {doc.filename.split('.').pop().toUpperCase()}
                  </span>
                </td>
                <td>{doc.courseName}</td>
                <td>
                  {doc.uploadedAt
                    ? new Date(doc.uploadedAt).toLocaleDateString()
                    : '—'}
                </td>
                <td>{doc.chunkCount}</td>
                <td>
                  <button
                    className="secondary-btn"
                    onClick={() => deleteDocument(doc.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )}
  </section>
</>}


 {page==='My courses'&&<section className="panel"><div className="panel-head"><div><h3>Course portfolio</h3><p>Manage your published and draft learning experiences.</p></div><button className="primary-btn" onClick={()=>setPage('Course builder')}><Plus size={16}/> Create course</button></div><div className="catalog-grid">{courses.map(c=><CourseCard key={c.id} c={c} onOpen={openCourse} onEnroll={enroll}/>)}</div></section>}
 {page==='AI quiz studio'&&<section className="panel quiz-studio"><div className="studio-icon"><Sparkles size={24}/></div><h2>Turn learning material into assessments.</h2><p>Generate a draft quiz from a lesson or transcript, then review and approve it before publishing.</p><div className="quiz-form"><label>Course<select>{courses.map(c=><option key={c.id}>{c.title}</option>)}</select></label><label>Topic or transcript<textarea placeholder="Paste a lesson transcript or describe the topic…" rows="4"/></label><label>Difficulty<select><option>Intermediate</option><option>Beginner</option><option>Advanced</option></select></label><button className="primary-btn" onClick={()=>notify('Quiz draft generated in demo mode. Connect the AI service to generate content from your lesson.')}><Sparkles size={16}/> Generate quiz draft</button></div></section>}
 {page==='Learner analytics'&&<Analytics courses={courses}/>}
 {page==='User management'&&<section className="panel"><div className="panel-head"><div><h3>People & access</h3><p>Manage platform accounts and workspace roles.</p></div><button className="secondary-btn" onClick={()=>notify('Invite link copied in a production deployment')}><Plus size={15}/> Invite user</button></div><div className="table-wrap"><table><thead><tr><th>User</th><th>Email</th><th>Role</th><th>Status</th><th>Joined</th></tr></thead><tbody>{(users.length?users:[{id:1,name:'Ananya Student',email:'student@vertexlearn.demo',role:'student'},{id:2,name:'Rohit Instructor',email:'instructor@vertexlearn.demo',role:'instructor'},{id:3,name:'Meera Admin',email:'admin@vertexlearn.demo',role:'admin'}]).map(u=><tr key={u.id}><td><b>{u.name}</b></td><td>{u.email}</td><td><span className="role-tag">{u.role}</span></td><td><span className="status published">Active</span></td><td>Dec 01, 2026</td></tr>)}</tbody></table></div></section>}
 {page==='Course approvals'&&<section className="panel"><div className="panel-head"><div><h3>Course approval queue</h3><p>Review instructor submissions before they are listed publicly.</p></div><span className="status pending">{courses.filter(c=>c.status==='pending').length} pending</span></div>{courses.filter(c=>c.status==='pending').length===0?<div className="empty-state"><CheckCircle2 size={30}/><h3>All caught up</h3><p>There are no courses waiting for approval.</p></div>:courses.filter(c=>c.status==='pending').map(c=><div className="approval-row" key={c.id}><div className={`course-thumb ${c.color||'violet'}`}><BookOpen/></div><div><b>{c.title}</b><p>{c.instructor} · {c.category} · {c.level}</p></div><div className="approval-actions"><button className="secondary-btn" onClick={async()=>{try{await api(`/admin/courses/${c.id}/approval`,{method:'PUT',body:JSON.stringify({status:'rejected'})});setCourses(v=>v.filter(x=>x.id!==c.id));notify('Course returned for changes')}catch(e){notify(e.message)}}}>Request changes</button><button className="primary-btn" onClick={async()=>{try{const d=await api(`/admin/courses/${c.id}/approval`,{method:'PUT',body:JSON.stringify({status:'approved'})});setCourses(v=>v.map(x=>x.id===c.id?{...d.course,status:'approved',tag:'Approved'}:x));notify('Course approved')}catch(e){notify(e.message)}}}>Approve</button></div></div>)}</section>}
 {page==='Platform analytics'&&<Analytics courses={courses} admin/>}
 {page==='Content moderation'&&<section className="panel empty-state"><ShieldCheck size={34}/><h3>Community standards</h3><p>No reported discussion posts need review right now. Reported content will appear here for moderation.</p></section>}
 {page==='Achievements'&&<section className="panel"><div className="panel-head"><div><h3>Your achievements</h3><p>Celebrate the consistency behind your progress.</p></div></div><div className="achievement-grid">{[['7-day streak','You showed up every day this week',Flame,'orange'],['First steps','Completed your first learning module',GraduationCap,'purple'],['Quiz champion','Scored 90% or higher on a quiz',Target,'green'],['Curious mind','Asked 10 questions with AI tutor',BrainCircuit,'blue']].map(([n,d,I,c])=><div className="achievement-card" key={n}><div className={`stat-icon ${c}`}><I/></div><b>{n}</b><p>{d}</p><span className="status published">Unlocked</span></div>)}</div></section>}
 {page==='Notifications'&&<section className="panel"><div className="panel-head"><div><h3>Notifications</h3><p>Updates and reminders from your learning space.</p></div></div>{(notifications.length?notifications:[{id:1,title:'Welcome to VertexLearn AI',message:'Your learning workspace is ready.'},{id:2,title:'New course recommendation',message:'Generative AI & Prompt Engineering could be a great next step.'}]).map(n=><div className="notification-row" key={n.id}><div className="notification-icon"><Bell size={17}/></div><div><b>{n.title}</b><p>{n.message}</p></div><small>Today</small></div>)}</section>}
 </div><footer className="footer"><span>© 2026 VertexLearn AI · Intelligent learning, thoughtfully designed.</span><span><i className="online-dot"/> All systems operational</span></footer></main>
 {modal==='course'&&selected&&<div className="modal-backdrop" onClick={()=>setModal('')}><div className="modal-card" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setModal('')}><X size={18}/></button><div className={`modal-hero ${selected.color}`}><div className="modal-course-icon"><GraduationCap size={30}/></div><span>{selected.tag}</span></div><div className="modal-body"><span className="eyebrow">{selected.category} · {selected.level}</span><h2>{selected.title}</h2><p>{selected.description}</p><div className="modal-meta"><span>★ {selected.rating}</span><span><Clock3 size={14}/> {selected.duration}</span><span><Video size={14}/> {selected.lessons} lessons</span></div><h4>What you'll learn</h4><ul>{(selected.modules||[]).map(m=><li key={m}><CheckCircle2 size={15}/>{m}</li>)}</ul><button className="primary-btn full" onClick={()=>enroll(selected)}>{selected.progress?'Continue learning':'Enroll in course'} <ArrowUpRight size={16}/></button></div></div></div>}
 {modal==='create'&&<div className="modal-backdrop" onClick={()=>setModal('')}><div className="modal-card" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setModal('')}><X size={18}/></button><div className="modal-body"><h2>Create a course</h2><CourseForm onSave={async v=>{try{const d=await api('/courses',{method:'POST',body:JSON.stringify(v)});setCourses(x=>[d.course,...x]);notify('Course submitted for approval')}catch{notify('Could not save course. Check backend.')}setModal('')}}/></div></div></div>}
 {modal==='assignment'&&<div className="modal-backdrop" onClick={()=>setModal('')}><div className="modal-card small-modal" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setModal('')}><X size={18}/></button><div className="modal-body"><h2>Assignment workspace</h2><p className="muted">Upload your solution file or add a submission note.</p><input type="file" className="file-input"/><textarea rows="4" placeholder="Add a note for your instructor…"/><button className="primary-btn full" onClick={()=>{notify('Submission received in demo mode');setModal('')}}>Submit assignment <ArrowUpRight size={15}/></button></div></div></div>}
 {toast&&<div className="toast">{toast}</div>}</div>
}
function CourseCard({c,onOpen,onEnroll}){return <article className="catalog-card"><div className={`catalog-art ${c.color}`}><span>{c.tag}</span><div><GraduationCap size={31}/></div><small>{c.category}</small></div><div className="catalog-info"><div className="catalog-level">{c.level} <span>★ {c.rating||'New'}</span></div><h3>{c.title}</h3><p>By {c.instructor}</p><div className="catalog-details"><span><Clock3 size={13}/>{c.duration}</span><span><Play size={12}/>{c.lessons} lessons</span></div><div className="catalog-card-foot"><b>{c.students?.toLocaleString()||0} learners</b><button onClick={()=>onOpen(c)}>{c.progress?'Continue':'View course'} <ArrowUpRight size={13}/></button></div></div></article>}
function CourseForm({onSave}){const [v,setV]=useState({title:'',description:'',category:'Development',level:'Beginner'});return <form className="course-create-form" onSubmit={e=>{e.preventDefault();onSave(v)}}><label>Course title<input required value={v.title} onChange={e=>setV({...v,title:e.target.value})} placeholder="e.g. Practical React Development"/></label><label>Description<textarea required rows="3" value={v.description} onChange={e=>setV({...v,description:e.target.value})} placeholder="What will learners achieve?"/></label><div className="form-split"><label>Category<select value={v.category} onChange={e=>setV({...v,category:e.target.value})}><option>Development</option><option>Computer Science</option><option>Artificial Intelligence</option><option>Data Science</option><option>Design</option></select></label><label>Difficulty<select value={v.level} onChange={e=>setV({...v,level:e.target.value})}><option>Beginner</option><option>Intermediate</option><option>Advanced</option></select></label></div><button className="primary-btn full" type="submit">Submit for approval <ArrowUpRight size={15}/></button></form>}
function Analytics({courses,admin=false}){const data=[{month:'Jul',learners:420},{month:'Aug',learners:560},{month:'Sep',learners:510},{month:'Oct',learners:720},{month:'Nov',learners:840},{month:'Dec',learners:980}];return <div className="analytics-grid"><section className="panel analytics-chart"><div className="panel-head"><div><h3>{admin?'Platform growth':'Learner engagement'}</h3><p>Monthly active learners · last 6 months</p></div><span className="status published">+18.2%</span></div><div className="chart-wrap tall"><ResponsiveContainer width="100%" height="100%"><BarChart data={data}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--line)"/><XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill:'var(--muted)',fontSize:11}}/><YAxis hide/><Tooltip contentStyle={{background:'var(--panel)',border:'1px solid var(--line)',borderRadius:12,color:'var(--text)'}}/><Bar dataKey="learners" fill="#8d80ff" radius={[6,6,0,0]}/></BarChart></ResponsiveContainer></div></section><section className="panel"><div className="panel-head"><div><h3>Course performance</h3><p>Engagement by course</p></div></div>{courses.slice(0,4).map(c=><div className="performance-row" key={c.id}><div><b>{c.title}</b><span>{c.students.toLocaleString()} learners</span></div><strong>{c.progress||72}%</strong></div>)}</section><section className="panel analytics-wide"><div className="panel-head"><div><h3>Learning outcomes</h3><p>Platform health indicators</p></div></div><div className="outcome-grid"><div><b>86.4%</b><span>Quiz pass rate</span></div><div><b>68.4%</b><span>Course completion</span></div><div><b>4.9/5</b><span>Average rating</span></div><div><b>7.2h</b><span>Weekly study time</span></div></div></section></div>}
export default App;
