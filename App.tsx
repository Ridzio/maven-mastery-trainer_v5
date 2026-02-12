
import React, { useState } from 'react';
import { 
  BookOpen, 
  HelpCircle, 
  Terminal, 
  Layout, 
  Library, 
  RefreshCw, 
  Settings, 
  CheckCircle,
  ChevronRight,
  ChevronLeft,
  Code,
  Github,
  Info,
  Target,
  AlertCircle,
  Cloud,
  Server,
  FlaskConical,
  XCircle,
  Search,
  FileCode,
  StepForward,
  Package,
  Zap,
  Monitor,
  GitBranch,
  X,
  Globe,
  Database,
  Layers,
  FileJson,
  Plus,
  Copy,
  Play,
  Activity,
  Cpu,
  FileArchive,
  Hash,
  Image as ImageIcon,
  Share2,
  Hammer,
  Coffee,
  CloudUpload,
  Ship,
  HardDrive,
  FileSearch,
  Link as LinkIcon,
  AlertTriangle
} from 'lucide-react';
import { MAVEN_MODULES, PRACTICE_PROJECT } from './data';
import { SectionType } from './types';

// Component for rendering styled code blocks
const CodeBlock: React.FC<{ code: string }> = ({ code }) => (
  <div className="bg-slate-900 rounded-lg p-4 font-mono text-sm text-slate-200 overflow-x-auto my-3 relative group border border-slate-700">
    <button 
      onClick={() => navigator.clipboard.writeText(code)}
      className="absolute top-2 right-2 p-1 text-slate-500 hover:text-white transition-colors opacity-0 group-hover:opacity-100"
      title="Copy code"
    >
      <Code size={16} />
    </button>
    <pre><code>{code}</code></pre>
  </div>
);

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<SectionType>(SectionType.THEORY);
  const [currentModuleIdx, setCurrentModuleIdx] = useState(0);
  const [quizScores, setQuizScores] = useState<Record<number, number>>({});
  const [answeredQuestions, setAnsweredQuestions] = useState<Record<number, number | null>>({});

  const currentModule = MAVEN_MODULES[currentModuleIdx];

  const handleAnswer = (questionId: number, optionIdx: number, correctIdx: number) => {
    if (answeredQuestions[questionId] !== undefined) return;
    setAnsweredQuestions(prev => ({ ...prev, [questionId]: optionIdx }));
    if (optionIdx === correctIdx) {
      setQuizScores(prev => ({ ...prev, [questionId]: 1 }));
    } else {
      setQuizScores(prev => ({ ...prev, [questionId]: 0 }));
    }
  };

  // Maps icon names from data to Lucide components
  const getIcon = (name: string) => {
    switch (name) {
      case 'FileCode': return <FileCode size={20} />;
      case 'Layout': return <Layout size={20} />;
      case 'Library': return <Library size={20} />;
      case 'RefreshCw': return <RefreshCw size={20} />;
      case 'Settings': return <Settings size={20} />;
      case 'Cloud': return <Cloud size={20} />;
      case 'FlaskConical': return <FlaskConical size={20} />;
      case 'Terminal': return <Terminal size={20} />;
      case 'Server': return <Server size={20} />;
      case 'Zap': return <Zap size={20} />;
      case 'Package': return <Package size={20} />;
      case 'Search': return <Search size={20} />;
      case 'Database': return <Database size={20} />;
      case 'Layers': return <Layers size={20} />;
      case 'Activity': return <Activity size={20} />;
      case 'FileJson': return <FileJson size={20} />;
      case 'FileSearch': return <FileSearch size={20} />;
      case 'Hammer': return <Hammer size={20} />;
      case 'Cpu': return <Cpu size={20} />;
      case 'FileArchive': return <FileArchive size={20} />;
      case 'Hash': return <Hash size={20} />;
      case 'Image': return <ImageIcon size={20} />;
      case 'Share2': return <Share2 size={20} />;
      case 'Globe': return <Globe size={20} />;
      case 'Coffee': return <Coffee size={20} />;
      case 'CloudUpload': return <CloudUpload size={20} />;
      case 'Ship': return <Ship size={20} />;
      case 'Github': return <Github size={20} />;
      case 'GitBranch': return <GitBranch size={20} />;
      case 'HardDrive': return <HardDrive size={20} />;
      case 'Monitor': return <Monitor size={20} />;
      default: return <BookOpen size={20} />;
    }
  };

  const lifecyclePhases = [
    { order: 1, phase: 'validate', desc: 'проверяет корректность метаинформации о проекте', color: 'bg-blue-500' },
    { order: 2, phase: 'compile', desc: 'компилирует исходники', color: 'bg-indigo-500' },
    { order: 3, phase: 'test', desc: 'прогоняет тесты классов из предыдущего шага', color: 'bg-violet-500' },
    { order: 4, phase: 'package', desc: 'упаковывает скомпилированные классы в артефакт (jar, war)', color: 'bg-purple-500' },
    { order: 5, phase: 'verify', desc: 'проверяет корректность артефакта и требования качества', color: 'bg-fuchsia-500' },
    { order: 6, phase: 'install', desc: 'кладет артефакт в локальный репозиторий (.m2)', color: 'bg-pink-500' },
    { order: 7, phase: 'deploy', desc: 'заливает артефакт на production-сервер или remote repo', color: 'bg-rose-500' },
  ];

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50 text-slate-900 overflow-hidden h-screen">
      {/* Sidebar Navigation */}
      <nav className="w-full md:w-64 bg-slate-900 text-slate-300 flex flex-col border-r border-slate-800 shrink-0">
        <div className="p-6">
          <h1 className="text-xl font-bold text-white flex items-center gap-2">
            <Terminal className="text-blue-400" />
            Maven Mastery
          </h1>
        </div>
        <div className="flex-1 px-4 space-y-1 overflow-y-auto">
          <button onClick={() => setActiveSection(SectionType.THEORY)} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${activeSection === SectionType.THEORY ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/40' : 'hover:bg-slate-800'}`}><BookOpen size={20} />Учебник</button>
          <button onClick={() => setActiveSection(SectionType.QUIZ)} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${activeSection === SectionType.QUIZ ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/40' : 'hover:bg-slate-800'}`}><HelpCircle size={20} />Тесты</button>
          <button onClick={() => setActiveSection(SectionType.PRACTICE)} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${activeSection === SectionType.PRACTICE ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/40' : 'hover:bg-slate-800'}`}><Settings size={20} />Практикум</button>
          
          <div className="pt-8 pb-2 px-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Модули</div>
          {MAVEN_MODULES.map((m, idx) => (
            <button 
              key={m.id} 
              onClick={() => { setCurrentModuleIdx(idx); setActiveSection(SectionType.THEORY); }}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-all text-left ${currentModuleIdx === idx && activeSection === SectionType.THEORY ? 'text-blue-400 font-bold bg-white/5' : 'hover:text-white'}`}
            >
              <span className="w-4 text-center opacity-50">{idx + 1}</span>
              <span className="truncate">{m.title.split('. ')[1] || m.title}</span>
            </button>
          ))}
        </div>
        <div className="p-4 bg-slate-800/50 m-4 rounded-xl border border-slate-700">
          <div className="flex items-center gap-2 text-blue-400 mb-2 text-xs font-bold uppercase tracking-wider">Прогресс</div>
          <div className="w-full bg-slate-700 rounded-full h-1.5">
            <div 
              className="bg-blue-500 h-1.5 rounded-full transition-all duration-700" 
              style={{ width: `${(Object.keys(quizScores).length / MAVEN_MODULES.reduce((acc, m) => acc + m.questions.length, 0)) * 100}%` }}
            ></div>
          </div>
        </div>
      </nav>

      <main className="flex-1 flex flex-col overflow-y-auto bg-slate-50">
        <header className="h-16 border-b bg-white flex items-center justify-between px-8 sticky top-0 z-10 shadow-sm">
          <div className="font-semibold text-slate-800">
            {activeSection === SectionType.PRACTICE ? 'Финальный проект' : currentModule.title}
          </div>
          <div className="flex items-center gap-4">
             <span className="text-xs bg-slate-100 px-2 py-1 rounded text-slate-500 font-mono">Maven 3.x / JDK 18</span>
          </div>
        </header>

        <div className="p-4 md:p-8 max-w-5xl mx-auto w-full flex-1">
          {activeSection === SectionType.THEORY && (
            <div className="space-y-6">
              <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm leading-relaxed space-y-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 bg-blue-100 text-blue-600 rounded-2xl">
                    {getIcon(currentModule.icon)}
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900">{currentModule.title}</h2>
                </div>

                {/* Specialized Rendering for Module 2: Fork & Clone */}
                {currentModule.id === 'git-fork' ? (
                  <div className="space-y-10">
                    <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-2xl">
                      <h4 className="font-bold text-blue-900 flex items-center gap-2 mb-2"><Info size={18}/> Зачем это нужно?</h4>
                      <p className="text-sm text-blue-800 leading-relaxed">Чтобы выполнить задание, вам нужно создать свою копию репозитория (Fork), внести изменения и отправить их на проверку.</p>
                    </div>

                    <section className="space-y-4">
                      <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                        <span className="bg-slate-900 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs">1</span>
                        Сделать Fork репозитория
                      </h3>
                      <div className="pl-8 space-y-3">
                        <p className="text-sm text-slate-600">Перейдите на страницу проекта на GitHub:</p>
                        <a href="https://github.com/vasylmalik/project-maven" target="_blank" className="inline-flex items-center gap-2 bg-slate-100 px-4 py-2 rounded-xl text-blue-600 font-bold hover:bg-slate-200 transition-colors">
                          <LinkIcon size={16}/> vasylmalik/project-maven
                        </a>
                        <ul className="list-disc pl-5 text-sm text-slate-600 space-y-1">
                          <li>Нажмите кнопку <b>Fork</b> (в правом верхнем углу).</li>
                          <li>Выберите свой GitHub-аккаунт для создания копии.</li>
                        </ul>
                      </div>
                    </section>

                    <section className="space-y-4">
                      <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                        <span className="bg-slate-900 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs">2</span>
                        Клонировать fork через IntelliJ IDEA
                      </h3>
                      <div className="pl-8 space-y-3 text-sm text-slate-600">
                        <ul className="list-disc pl-5 space-y-1">
                          <li>Открыть IntelliJ IDEA.</li>
                          <li>Нажать <b>Get from VCS</b> (или File &rarr; New &rarr; Project from Version Control).</li>
                          <li>Вставить ссылку на свой fork: <code className="bg-slate-100 px-1 rounded text-blue-600">https://github.com/ТВОЙ_НИК/project-maven.git</code></li>
                          <li>Выбрать папку для проекта на диске.</li>
                          <li>Нажать <b>Clone</b>.</li>
                        </ul>
                      </div>
                    </section>

                    <section className="space-y-4">
                      <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                        <span className="bg-slate-900 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs">3</span>
                        Проверить, что всё подключено правильно
                      </h3>
                      <div className="pl-8 space-y-3">
                        <p className="text-sm text-slate-600">Открыть Terminal в IntelliJ и выполнить команду:</p>
                        <CodeBlock code={`git remote -v`} />
                        <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-200 text-xs text-emerald-800">
                          <p className="font-bold">Должно отображаться:</p>
                          <code className="block mt-1 italic">origin https://github.com/ТВОЙ_НИК/project-maven.git (fetch)</code>
                          <code className="block italic">origin https://github.com/ТВОЙ_НИК/project-maven.git (push)</code>
                        </div>
                      </div>
                    </section>
                  </div>
                ) : currentModule.id === 'jdk-install' ? (
                  <div className="space-y-10">
                    <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-2xl">
                      <h4 className="font-bold text-blue-900 flex items-center gap-2 mb-2"><Info size={18}/> JDK 18+ для JavaFX</h4>
                      <p className="text-sm text-blue-800 leading-relaxed">Современные игровые движки требуют JDK не ниже 18.0.1. Убедитесь, что IDEA использует именно её.</p>
                    </div>

                    <section className="space-y-4">
                      <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                        <span className="bg-slate-900 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs">1</span>
                        Скачать Temurin JDK
                      </h3>
                      <div className="pl-8 space-y-3">
                        <a href="https://adoptium.net/temurin/releases/?version=18" target="_blank" className="inline-flex items-center gap-2 bg-slate-100 px-4 py-2 rounded-xl text-blue-600 font-bold hover:bg-slate-200 transition-colors">
                          <LinkIcon size={16}/> adoptium.net/temurin
                        </a>
                      </div>
                    </section>

                    <section className="space-y-4">
                      <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                        <span className="bg-slate-900 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs">2</span>
                        Настроить pom.xml
                      </h3>
                      <div className="pl-8">
                        <p className="text-sm text-slate-600 mb-2">Укажите версию компилятора в блоке properties:</p>
                        <CodeBlock code={`<properties>\n    <maven.compiler.source>18</maven.compiler.source>\n    <maven.compiler.target>18</maven.compiler.target>\n</properties>`} />
                      </div>
                    </section>
                  </div>
                ) : currentModule.id === 'fat-jar-config' ? (
                  <div className="space-y-10">
                    <div className="bg-slate-900 text-blue-400 p-6 rounded-3xl border border-slate-700 font-mono text-sm leading-relaxed">
                      <p>Все настройки процесса сборки должны находиться в разделе <code className="text-emerald-400">&lt;build&gt;</code> вашего <b>pom.xml</b>.</p>
                    </div>

                    <section className="space-y-4">
                      <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                        <span className="bg-slate-900 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs">1</span>
                        Секция ресурсов (Resources)
                      </h3>
                      <div className="pl-8 space-y-3">
                        <p className="text-sm text-slate-600 leading-relaxed">Добавьте зависимости как ресурсы в папку <code className="bg-slate-100 px-1 rounded">lib/</code> итогового JAR:</p>
                        <CodeBlock code={`<resources>\n    <resource>\n        <directory>\${project.build.directory}/lib</directory>\n        <targetPath>lib</targetPath>\n        <includes>\n            <include>*.jar</include>\n        </includes>\n    </resource>\n</resources>`} />
                      </div>
                    </section>

                    <section className="space-y-6">
                      <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2 border-b pb-2">Плагины (&lt;plugins&gt;)</h3>
                      
                      <div className="pl-4 space-y-8">
                        <div className="space-y-2">
                          <h4 className="font-bold text-slate-800 flex items-center gap-2 text-sm"><Plus size={16} className="text-emerald-500"/> 1. Установка desktop-game-engine</h4>
                          <p className="text-xs text-slate-500 italic mb-2">Устанавливает JAR из папки lib проекта в локальный репозиторий при валидации.</p>
                          <CodeBlock code={`<plugin>\n    <groupId>org.apache.maven.plugins</groupId>\n    <artifactId>maven-install-plugin</artifactId>\n    <version>3.1.1</version>\n    <executions>\n        <execution>\n            <id>install-engine</id>\n            <phase>validate</phase>\n            <goals><goal>install-file</goal></goals>\n            <configuration>\n                <file>\${project.basedir}/lib/desktop-game-engine-1.0.jar</file>\n                <groupId>com.javarush</groupId>\n                <artifactId>desktop-game-engine</artifactId>\n                <version>1.0</version>\n                <packaging>jar</packaging>\n            </configuration>\n        </execution>\n    </executions>\n</plugin>`} />
                        </div>

                        <div className="space-y-2">
                          <h4 className="font-bold text-slate-800 flex items-center gap-2 text-sm"><Copy size={16} className="text-blue-500"/> 2. Копирование зависимостей</h4>
                          <p className="text-xs text-slate-500 italic mb-2">Собирает все JAR зависимостей в target/lib перед упаковкой.</p>
                          <CodeBlock code={`<plugin>\n    <groupId>org.apache.maven.plugins</groupId>\n    <artifactId>maven-dependency-plugin</artifactId>\n    <version>3.6.0</version>\n    <executions>\n        <execution>\n            <id>copy-dependencies</id>\n            <phase>package</phase>\n            <goals><goal>copy-dependencies</goal></goals>\n            <configuration>\n                <includeScope>compile</includeScope>\n                <outputDirectory>\${project.build.directory}/lib</outputDirectory>\n            </configuration>\n        </execution>\n    </executions>\n</plugin>`} />
                        </div>

                        <div className="space-y-2">
                          <h4 className="font-bold text-slate-800 flex items-center gap-2 text-sm"><Package size={16} className="text-indigo-500"/> 3. Создание JAR с Manifest</h4>
                          <CodeBlock code={`<plugin>\n    <groupId>org.apache.maven.plugins</groupId>\n    <artifactId>maven-jar-plugin</artifactId>\n    <version>3.3.0</version>\n    <configuration>\n        <archive>\n            <manifest>\n                <addClasspath>true</addClasspath>\n                <classpathPrefix>lib/</classpathPrefix>\n                <mainClass>org.eclipse.jdt.internal.jarinjarloader.JarRsrcLoader</mainClass>\n            </manifest>\n            <manifestEntries>\n                <Rsrc-Main-Class>com.javarush.games.racer.RacerGame</Rsrc-Main-Class>\n            </manifestEntries>\n        </archive>\n    </configuration>\n</plugin>`} />
                        </div>

                        <div className="space-y-2">
                          <h4 className="font-bold text-slate-800 flex items-center gap-2 text-sm"><X size={16} className="text-rose-500"/> 4. Пропуск StrangeTest</h4>
                          <CodeBlock code={`<plugin>\n    <groupId>org.apache.maven.plugins</groupId>\n    <artifactId>maven-surefire-plugin</artifactId>\n    <version>3.2.5</version>\n    <configuration>\n        <excludes>\n            <exclude>**/StrangeTest.java</exclude>\n        </excludes>\n    </configuration>\n</plugin>`} />
                        </div>
                      </div>
                    </section>

                    <section className="bg-indigo-50 p-8 rounded-3xl border border-indigo-200">
                      <h3 className="text-lg font-bold text-indigo-900 flex items-center gap-2 mb-4"><Play size={20}/> Сборка и Запуск</h3>
                      <div className="space-y-4">
                        <div className="space-y-1">
                          <p className="text-sm text-indigo-800 font-bold">1. Сборка Fat-JAR:</p>
                          <CodeBlock code="mvn clean install" />
                        </div>
                        <div className="space-y-1">
                          <p className="text-sm text-indigo-800 font-bold">2. Запуск готового файла:</p>
                          <CodeBlock code={`java -jar target/project-maven-1.0.jar`} />
                        </div>
                      </div>
                    </section>
                  </div>
                ) : currentModule.id === 'lifecycles' ? (
                  <div className="space-y-8">
                    <div className="bg-slate-900 rounded-3xl overflow-hidden shadow-xl border border-slate-700">
                      <table className="w-full text-left text-sm">
                        <thead className="bg-slate-800 text-slate-400 font-bold uppercase text-[10px] tracking-widest border-b border-slate-700">
                          <tr>
                            <th className="px-6 py-4">№</th>
                            <th className="px-6 py-4">Фаза</th>
                            <th className="px-6 py-4">Описание</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800">
                          {lifecyclePhases.map((p) => (
                            <tr key={p.order} className="hover:bg-slate-800/50 transition-colors">
                              <td className="px-6 py-4 font-mono text-slate-500">{p.order}</td>
                              <td className="px-6 py-4">
                                <span className={`${p.color} text-white px-2 py-0.5 rounded font-mono text-xs font-bold`}>{p.phase}</span>
                              </td>
                              <td className="px-6 py-4 text-slate-300 italic">{p.desc}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ) : (
                  <div className="prose prose-slate max-w-none text-slate-700 text-lg">
                    {currentModule.content.split('\n\n').map((para, i) => (
                      <p key={i} className="mb-4">{para}</p>
                    ))}
                  </div>
                )}

                {currentModule.codeExample && !['git-fork', 'jdk-install', 'lifecycles', 'fat-jar-config'].includes(currentModule.id) && <CodeBlock code={currentModule.codeExample} />}

                {/* Quiz Block integrated into Theory */}
                {currentModule.questions.length > 0 && (
                  <div className="mt-12 bg-slate-900 rounded-3xl p-8 text-white shadow-2xl relative overflow-hidden border border-slate-700">
                    <div className="relative z-10">
                      <h3 className="text-xl font-bold mb-6 flex items-center gap-3"><HelpCircle className="text-blue-400" /> Проверь себя</h3>
                      <div className="space-y-8">
                        {currentModule.questions.map(q => {
                          const isAnswered = answeredQuestions[q.id] !== undefined;
                          return (
                            <div key={q.id} className="space-y-4">
                              <h4 className="text-lg font-medium text-slate-200">{q.question}</h4>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                {q.options.map((opt, idx) => {
                                  const isCorrect = idx === q.correctIndex;
                                  const isSelected = answeredQuestions[q.id] === idx;
                                  let btnClass = "text-left p-4 rounded-xl border-2 transition-all duration-300 ";
                                  if (!isAnswered) btnClass += "bg-white/5 border-white/10 hover:bg-white/10 hover:border-blue-400 text-slate-300";
                                  else if (isCorrect) btnClass += "bg-emerald-500/20 border-emerald-500 text-emerald-200 font-bold";
                                  else if (isSelected) btnClass += "bg-rose-500/20 border-rose-500 text-rose-200";
                                  else btnClass += "bg-white/5 border-white/5 text-slate-500 opacity-50";
                                  return (
                                    <button key={idx} disabled={isAnswered} onClick={() => handleAnswer(q.id, idx, q.correctIndex)} className={btnClass}>{opt}</button>
                                  );
                                })}
                              </div>
                              {isAnswered && (
                                <div className="p-4 bg-white/5 rounded-xl border border-white/10 text-sm text-blue-300 animate-in fade-in slide-in-from-top-2">
                                  <span className="font-bold text-white uppercase text-[10px] tracking-widest block mb-1">Пояснение:</span>
                                  {q.explanation}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Navigation Controls */}
              <div className="flex items-center justify-between pt-8 border-t border-slate-200 pb-12">
                <button 
                  disabled={currentModuleIdx === 0}
                  onClick={() => setCurrentModuleIdx(prev => prev - 1)}
                  className="flex items-center gap-2 px-6 py-2 rounded-xl bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors disabled:opacity-30 shadow-sm"
                >
                  <ChevronLeft size={20} /> Назад
                </button>
                <div className="text-slate-400 font-medium text-sm">{currentModuleIdx + 1} / {MAVEN_MODULES.length}</div>
                <button 
                  disabled={currentModuleIdx === MAVEN_MODULES.length - 1}
                  onClick={() => setCurrentModuleIdx(prev => prev + 1)}
                  className="flex items-center gap-2 px-6 py-2 rounded-xl bg-slate-900 text-white hover:bg-slate-800 transition-colors disabled:opacity-30 shadow-lg"
                >
                  Вперед <ChevronRight size={20} />
                </button>
              </div>
            </div>
          )}

          {activeSection === SectionType.QUIZ && (
            <div className="space-y-8 pb-12">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-slate-900 mb-2">Общий экзамен</h2>
                <p className="text-slate-500">Проверьте знания по всем модулям Maven и Tomcat</p>
              </div>
              {MAVEN_MODULES.map((module) => (
                <div key={module.id} className="space-y-4">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2 border-b border-slate-200 pb-2">{module.title}</h3>
                  {module.questions.map((q) => (
                    <div key={q.id} className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden mb-6">
                      <div className="p-6">
                        <h4 className="font-semibold text-slate-900 text-lg mb-4">{q.question}</h4>
                        <div className="space-y-3">
                          {q.options.map((opt, idx) => {
                            const isAnswered = answeredQuestions[q.id] !== undefined;
                            const isCorrect = idx === q.correctIndex;
                            const isSelected = answeredQuestions[q.id] === idx;
                            let btnClass = "w-full text-left p-4 rounded-xl border transition-all duration-200 flex items-center justify-between text-slate-900 ";
                            if (!isAnswered) btnClass += "bg-white border-slate-200 hover:border-blue-400 hover:bg-blue-50";
                            else if (isCorrect) btnClass += "bg-green-100 border-green-500 font-bold text-green-900";
                            else if (isSelected) btnClass += "bg-red-100 border-red-500 text-red-900";
                            else btnClass += "bg-slate-50 border-slate-100 opacity-60 text-slate-500";
                            return (
                              <button key={idx} disabled={isAnswered} onClick={() => handleAnswer(q.id, idx, q.correctIndex)} className={btnClass}>
                                <span>{opt}</span>
                                {isAnswered && isCorrect && <CheckCircle size={18} className="text-green-600 shrink-0" />}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          )}

          {activeSection === SectionType.PRACTICE && (
            <div className="space-y-8 pb-20">
              <div className="bg-slate-900 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-4"><Target className="text-blue-400" /><span className="bg-blue-500/20 px-2 py-1 rounded text-[10px] font-bold tracking-widest uppercase text-blue-300">Курсовой проект</span></div>
                  <h2 className="text-3xl font-bold mb-4">{PRACTICE_PROJECT.title}</h2>
                  <p className="text-slate-400 mb-6 text-lg max-w-3xl">{PRACTICE_PROJECT.description}</p>
                </div>
              </div>

              {PRACTICE_PROJECT.commentary && (
                <div className="bg-orange-50 border-2 border-orange-200 rounded-3xl p-8 shadow-sm">
                  <h3 className="text-orange-900 font-bold text-xl mb-6 flex items-center gap-2">
                    <AlertTriangle className="text-orange-600" />
                    Осторожно: Ловушка Fat-JAR!
                  </h3>
                  <div className="prose prose-orange max-w-none text-orange-950 text-sm leading-relaxed">
                    {PRACTICE_PROJECT.commentary.split('\n\n').map((para, i) => (
                      <p key={i} className="mb-3">{para}</p>
                    ))}
                  </div>
                </div>
              )}

              <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-10">
                <h3 className="text-xl font-bold flex items-center gap-2 border-b pb-4"><Terminal className="text-blue-500" />План реализации</h3>
                {PRACTICE_PROJECT.steps.map((step, i) => (
                  <div key={i} className="relative pl-12">
                    <div className="absolute left-0 top-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold text-sm border border-blue-200">{i + 1}</div>
                    <h4 className="font-bold text-slate-900 text-lg mb-2">{step.title}</h4>
                    <p className="text-slate-600 text-base leading-relaxed whitespace-pre-line">{step.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
