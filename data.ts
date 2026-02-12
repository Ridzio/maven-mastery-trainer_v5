import { Module, PracticeTask } from './types';

export const MAVEN_MODULES: Module[] = [
  {
    id: 'pom-intro',
    title: '1. Объектная модель описания проекта (POM)',
    icon: 'FileCode',
    content: `Одна из вещей, которую Maven стандартизировал в первую очередь, — это описание проекта. До Maven у каждой IDE был свой project-файл (и зачастую в бинарном виде).

Maven предложил универсальный открытый стандарт на основе XML — файл pom.xml. Описание проекта заключено в одном файле, где с помощью тегов указывается, что это за проект, как его собирать и какие у него зависимости.

В pom.xml обычно выделяют три части:
1. Информация о версии стандарта Maven (modelVersion).
2. Информация о самом проекте (GAV-координаты).
3. Информация об используемых библиотеках (dependencies).`,
    codeExample: `<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 http://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>

    <groupId>com.example</groupId>
    <artifactId>demo-app</artifactId>
    <version>1.0-SNAPSHOT</version>

    <dependencies>
        <dependency>
            <groupId>commons-io</groupId>
            <artifactId>commons-io</artifactId>
            <version>2.6</version>
        </dependency>
    </dependencies>
</project>`,
    questions: [
      {
        id: 101,
        question: 'Что является основным файлом конфигурации в Maven?',
        options: ['settings.xml', 'maven.config', 'pom.xml', 'build.gradle'],
        correctIndex: 2,
        explanation: 'pom.xml (Project Object Model) — это сердце любого Maven-проекта.'
      }
    ]
  },
  {
    id: 'git-fork',
    title: '2. Работа с репозиторием (Fork & Clone)',
    icon: 'GitBranch',
    content: `Перед началом выполнения практических заданий важно научиться правильно работать с GitHub. 

Fork — это создание копии чужого репозитория в свой аккаунт. Это позволяет вам вносить любые изменения в проект, не затрагивая оригинал. 

Clone — это скачивание вашего форка на локальный компьютер через IntelliJ IDEA для непосредственной работы с кодом.`,
    questions: [
      {
        id: 201,
        question: 'Что такое Fork на GitHub?',
        options: ['Удаление репозитория', 'Создание копии проекта в своем аккаунте', 'Загрузка JAR файла', 'Ветка в Git'],
        correctIndex: 1,
        explanation: 'Fork создает личную копию репозитория, где вы можете безопасно работать.'
      },
      {
        id: 202,
        question: 'Какая команда в терминале позволяет проверить адрес удаленного репозитория?',
        options: ['git status', 'git push', 'git remote -v', 'git log'],
        correctIndex: 2,
        explanation: 'Команда git remote -v показывает список удаленных репозиториев (remotes) и их URL.'
      }
    ]
  },
  {
    id: 'jdk-install',
    title: '3. Установка и настройка JDK 18.0.1',
    icon: 'Coffee',
    content: `Для работы с современными проектами (например, JavaFX 18+) требуется соответствующая версия JDK. Разберем, как скачать и правильно подключить JDK 18.0.1 в вашу среду разработки.`,
    codeExample: `<properties>
    <maven.compiler.source>18</maven.compiler.source>
    <maven.compiler.target>18</maven.compiler.target>
</properties>`,
    questions: [
      {
        id: 301,
        question: 'В каком разделе настроек IDEA подключается новая JDK (SDK)?',
        options: ['Settings -> Editor', 'File -> Project Structure -> SDKs', 'View -> Appearance', 'Build -> Rebuild Project'],
        correctIndex: 1,
        explanation: 'SDKs (Software Development Kits) настраиваются глобально в Project Structure для всей IDE.'
      }
    ]
  },
  {
    id: 'fat-jar-config',
    title: '4. Инструкция по настройке Maven для сборки Fat-JAR',
    icon: 'Hammer',
    content: `Сборка Fat-JAR — это процесс объединения вашего кода и всех зависимостей в один исполняемый файл. Для этого в pom.xml необходимо настроить секцию <build>. 

Мы добавим секцию ресурсов для включения сторонних библиотек и настроим цепочку плагинов для автоматизации процесса сборки.`,
    questions: [
      {
        id: 4001,
        question: 'В какой фазе должен запускаться maven-install-plugin для локальных библиотек?',
        options: ['compile', 'package', 'validate', 'test'],
        correctIndex: 2,
        explanation: 'Фаза validate — самая ранняя, она гарантирует наличие библиотеки до начала компиляции.'
      },
      {
        id: 4002,
        question: 'Зачем нужен JarRsrcLoader в манифесте?',
        options: ['Для красоты', 'Для запуска вложенных JAR-файлов', 'Для ускорения сборки', 'Это не обязательно'],
        correctIndex: 1,
        explanation: 'Стандартная JVM не умеет запускать JAR внутри другого JAR, поэтому нужен специальный загрузчик.'
      }
    ]
  },
  {
    id: 'structure',
    title: '5. Устройство Maven-проекта',
    icon: 'Layout',
    content: `Maven стандартизировал устройство проекта. 90% проектов имеют именно такую структуру папок.

- src/main/java: корень для всех Java-классов.
- src/main/resources: корень для ресурсов.
- src/test/java: корень для тестов.
- target/: рабочая папка сборки.`,
    questions: [
      {
        id: 401,
        question: 'Для чего предназначена папка /target?',
        options: ['Для хранения исходного кода', 'Для результатов сборки и кэша', 'Для настроек IDE', 'Для внешних библиотек'],
        correctIndex: 1,
        explanation: 'В target Maven складывает скомпилированные классы и готовые артефакты.'
      }
    ]
  },
  {
    id: 'idea-work',
    title: '6. Как IDEA работает с Maven',
    icon: 'Terminal',
    content: `IDEA отлично понимает Maven. При создании проекта можно выбрать чистый Maven (пустая коробка) или Archetype (коробка с деталями).`,
    questions: [
      {
        id: 501,
        question: 'Где в IDEA настраивается путь к установленному Maven?',
        options: ['В файле pom.xml', 'В настройках Build Tools -> Maven', 'В Project Structure', 'В меню Run Configuration'],
        correctIndex: 1,
        explanation: 'Maven home path позволяет выбрать конкретную версию Maven.'
      }
    ]
  },
  {
    id: 'archetypes',
    title: '7. Архетипы (Шаблоны)',
    icon: 'Box',
    content: `Архетип — это шаблон проекта со стандартной структурой и стартовыми файлами.
Популярные:
- quickstart: обычный Java-проект.
- webapp: веб-приложение (WAR).`,
    codeExample: `mvn archetype:generate // Команда для просмотра и создания из консоли`,
    questions: [
      {
        id: 601,
        question: 'Какой архетип создаст HelloWorld проект?',
        options: ['webapp', 'site', 'quickstart', 'spring-mvc'],
        correctIndex: 2,
        explanation: 'maven-archetype-quickstart создает минимальный работающий Java-проект.'
      }
    ]
  },
  {
    id: 'tomcat-guide',
    title: '8. Установка Apache Tomcat на Windows',
    icon: 'Server',
    content: `Шаги:
1. Скачать ZIP с tomcat.apache.org.
2. Проверить Java: java -version.
3. Распаковать в C:\\apache-tomcat-xx.`,
    questions: [
      {
        id: 701,
        question: 'Зачем нужна переменная JAVA_HOME для Tomcat?',
        options: ['Для красоты', 'Чтобы Tomcat нашел JDK для работы', 'Для работы браузера', 'Чтобы ускорить загрузку'],
        correctIndex: 1,
        explanation: 'Tomcat — это Java-приложение, ему нужно знать, где лежит исполняемая среда.'
      }
    ]
  },
  {
    id: 'tomcat-idea-ce',
    title: '9. Добавление Tomcat в IntelliJ IDEA CE',
    icon: 'Zap',
    content: `В Community Edition поддержка Tomcat требует плагина. Smart Tomcat — самый популярный выбор.`,
    questions: [
      {
        id: 801,
        question: 'Какой плагин рекомендуется для Tomcat в IDEA CE?',
        options: ['Maven Plugin', 'Smart Tomcat', 'Spring Boot Helper', 'Docker Plugin'],
        correctIndex: 1,
        explanation: 'Smart Tomcat — самый популярный плагин для поддержки серверов в бесплатной версии IDEA.'
      }
    ]
  },
  {
    id: 'tomcat-manual-deploy',
    title: '10. Ручной деплой и работа с WAR',
    icon: 'Package',
    content: `Если IDEA не справляется, можно сделать деплой вручную.mvn clean package создаст .war файл в /target.`,
    questions: [
      {
        id: 901,
        question: 'В какую папку Tomcat нужно класть WAR-файл?',
        options: ['bin', 'conf', 'webapps', 'lib'],
        correctIndex: 2,
        explanation: 'webapps — это стандартная папка автодеплоя Tomcat.'
      }
    ]
  },
  {
    id: 'dependency-intro',
    title: '11. Dependency (Зависимости)',
    icon: 'Library',
    content: `Управление зависимостями — одна из главных функций Maven. Библиотеки декларируются в разделе <dependencies>.`,
    codeExample: `<dependencies>
  <dependency>
    <groupId>org.springframework</groupId>
    <artifactId>spring-core</artifactId>
    <version>5.3.18</version> 
  </dependency>
</dependencies>`,
    questions: [
      {
        id: 1001,
        question: 'В каком теге перечисляются все библиотеки проекта?',
        options: ['<libraries>', '<dependencies>', '<plugins>', '<imports>'],
        correctIndex: 1,
        explanation: 'Все сторонние библиотеки декларируются внутри общего тега <dependencies>.'
      }
    ]
  },
  {
    id: 'maven-repo-search',
    title: '12. Как искать библиотеки в Maven Repository',
    icon: 'Search',
    content: `В интернете существует центральный публичный репозиторий, в котором хранятся миллионы библиотек: mvnrepository.com.`,
    questions: [
      {
        id: 1101,
        question: 'Где находится центральный публичный репозиторий Maven?',
        options: ['google.com', 'mvnrepository.com', 'maven.org', 'github.com'],
        correctIndex: 1,
        explanation: 'mvnrepository.com — основной сайт для поиска артефактов и их координат.'
      }
    ]
  },
  {
    id: 'dependency-repository',
    title: '13. Dependency Repository (Репозитории)',
    icon: 'Database',
    content: `Maven ищет библиотеки в локальном (.m2), центральном и сторонних репозиториях.`,
    codeExample: `<repositories>
  <repository>
    <id>public-javarush-repo</id>
    <url>http://maven.javarush.com</url>
  </repository>
</repositories>`,
    questions: [
      {
        id: 1201,
        question: 'Что произойдет, если Maven найдет библиотеку в локальном репозитории?',
        options: ['Он скачает её заново', 'Он использует локальную копию для сборки', 'Он выдаст ошибку', 'Он удалит её'],
        correctIndex: 1,
        explanation: 'Если библиотека уже есть локально, Maven не будет скачивать её из интернета.'
      }
    ]
  },
  {
    id: 'jsp-decline',
    title: '14. Почему JSP ушли на второй план',
    icon: 'Layers',
    content: `JSP уступили место более современным шаблонизаторам (Thymeleaf) и Frontend-фреймворкам.`,
    questions: [
      {
        id: 1301,
        question: 'Какой современный шаблонизатор чаще всего используется в Spring проектах вместо JSP?',
        options: ['React', 'Thymeleaf', 'HTML5', 'Servlet'],
        correctIndex: 1,
        explanation: 'Thymeleaf — основной выбор для Spring Boot приложений.'
      }
    ]
  },
  {
    id: 'lifecycles',
    title: '15. Фазы и Жизненные циклы',
    icon: 'RefreshCw',
    content: `Основные фазы: validate, compile, test, package, verify, install, deploy.`,
    questions: [
      {
        id: 1401,
        question: 'Что произойдет, если запустить mvn install?',
        options: ['Проект просто скомпилируется', 'Выполнятся все фазы до install включительно', 'Проект удалится', 'Запустятся только тесты'],
        correctIndex: 1,
        explanation: 'Фазы строго последовательны.'
      }
    ]
  },
  {
    id: 'build-project',
    title: '16. Сборка проекта',
    icon: 'Terminal',
    content: `Запуск фазы compile компилирует исходный код проекта.`,
    questions: [
      {
        id: 1501,
        question: 'Какая команда используется в консоли для компиляции проекта?',
        options: ['mvn build', 'mvn compile', 'mvn make', 'mvn start'],
        correctIndex: 1,
        explanation: 'mvn compile — стандартная команда Maven для компиляции исходного кода.'
      }
    ]
  },
  {
    id: 'work-cycles',
    title: '17. Циклы работы',
    icon: 'RefreshCw',
    content: `Три основных цикла: clean, default (сборка), site (документация).`,
    questions: [
      {
        id: 1601,
        question: 'Сколько всего основных жизненных циклов в Maven?',
        options: ['Один', 'Два', 'Три', 'Пять'],
        correctIndex: 2,
        explanation: 'Maven определяет три независимых жизненных цикла: clean, default и site.'
      }
    ]
  },
  {
    id: 'plugins-intro',
    title: '18. Знакомство с плагинами',
    icon: 'Puzzle',
    content: `Плагины дополняют стандартные жизненные циклы новым функционалом.`,
    codeExample: `<plugins>
    <plugin>
        <groupId>org.apache.maven.plugins</groupId>
        <artifactId>maven-checkstyle-plugin</artifactId>
        <version>2.6</version>
    </plugin>
</plugins>`,
    questions: [
      {
        id: 1701,
        question: 'В каком разделе pom.xml описываются плагины?',
        options: ['<dependencies>', '<libraries>', '<plugins>', '<build-tools>'],
        correctIndex: 2,
        explanation: 'Плагины всегда декларируются внутри тега <plugins>.'
      }
    ]
  },
  {
    id: 'lifecycle-plugins',
    title: '19. Жизненный цикл и плагины',
    icon: 'Activity',
    content: `За каждую фазу отвечает конкретный плагин (compiler, surefire и т.д.).`,
    questions: [
      {
        id: 1801,
        question: 'Какой плагин обычно отвечает за запуск тестов?',
        options: ['maven-compiler-plugin', 'maven-surefire-plugin', 'maven-test-plugin', 'maven-jar-plugin'],
        correctIndex: 1,
        explanation: 'maven-surefire-plugin — стандартный плагин Maven для прогона Unit-тестов.'
      }
    ]
  },
  {
    id: 'goals-intro',
    title: '20. Цели в Maven – goals',
    icon: 'Target',
    content: `Goal — это атомарная задача внутри плагина.`,
    questions: [
      {
        id: 1901,
        question: 'Что такое goal в контексте Maven?',
        options: ['Финальный результат проекта', 'Конкретная задача внутри плагина', 'Папка на диске', 'Версия Java'],
        correctIndex: 1,
        explanation: 'Goal — это атомарная задача, выполняемая плагином.'
      }
    ]
  },
  {
    id: 'plugins-advanced',
    title: '21. Плагины и Свойства',
    icon: 'Settings',
    content: `Версии Java указываются в свойствах или настройках compiler-плагина.`,
    questions: [
      {
        id: 2001,
        question: 'Где описываются версии Java для компилятора в Maven?',
        options: ['В свойствах (properties) или настройках плагина compiler', 'В переменных среды', 'В коде Java', 'Нигде'],
        correctIndex: 0,
        explanation: 'Обычно это <source> и <target> в конфигурации maven-compiler-plugin.'
      }
    ]
  },
  {
    id: 'properties-intro',
    title: '22. Переменные в Maven – properties',
    icon: 'FileJson',
    content: `Свойства позволяют централизованно управлять версиями и путями.`,
    codeExample: `<properties>
    <junit.version>5.2</junit.version>
</properties>

<dependencies>
    <dependency>
        <groupId>junit</groupId>
        <artifactId>junit</artifactId>
        <version>\${junit.version}</version>
    </dependency>
</dependencies>`,
    questions: [
      {
        id: 2101,
        question: 'Как правильно обратиться к переменной с именем my.var в Maven?',
        options: ['@my.var', '$my.var', '${my.var}', '{{my.var}}'],
        correctIndex: 2,
        explanation: 'Синтаксис ${} используется для подстановки значений свойств.'
      }
    ]
  },
  {
    id: 'predefined-vars',
    title: '23. Предопределенные переменные',
    icon: 'FileSearch',
    content: `Встроенные переменные проекта: \${project.version}, \${basedir} и другие.`,
    questions: [
      {
        id: 2201,
        question: 'Что вернет переменная ${basedir}?',
        options: ['Папку /target', 'Домашнюю папку пользователя', 'Корневой каталог проекта с pom.xml', 'Путь к Java'],
        correctIndex: 2,
        explanation: '${basedir} всегда указывает на корень текущего проекта.'
      }
    ]
  },
  {
    id: 'pom-structure-full',
    title: '24. Общий вид pom-файла',
    icon: 'Layout',
    content: `Типичный pom-файл содержит GAV, свойства, зависимости и настройки сборки (build).`,
    questions: [
      {
        id: 2301,
        question: 'Является ли секция <repositories> обязательной?',
        options: ['Да', 'Нет, по умолчанию используется Central Repo', 'Да, если есть зависимости', 'Только для WAR'],
        correctIndex: 1,
        explanation: 'Если библиотеки в Central Repo, секцию можно опустить.'
      }
    ]
  },
  {
    id: 'build-section',
    title: '25. Секция build',
    icon: 'Hammer',
    content: `В <build> задается имя артефакта через <finalName> и настройки плагинов.`,
    codeExample: `<build>
    <finalName>my-app-v1</finalName>
</build>`,
    questions: [
      {
        id: 2401,
        question: 'За что отвечает тег <finalName>?',
        options: ['За имя автора', 'За имя результирующего файла (jar/war)', 'За название проекта', 'За имя папки'],
        correctIndex: 1,
        explanation: '<finalName> задает имя JAR/WAR файла.'
      }
    ]
  },
  {
    id: 'popular-plugins',
    title: '26. Список плагинов для сборки',
    icon: 'Layers',
    content: `compiler, resources, jar, war, surefire, dependency — основные рабочие инструменты.`,
    questions: [
      {
        id: 2501,
        question: 'Какой плагин отвечает за создание WAR-файла?',
        options: ['maven-jar-plugin', 'maven-war-plugin', 'maven-source-plugin', 'maven-archive-plugin'],
        correctIndex: 1,
        explanation: 'maven-war-plugin специально предназначен для сборки веб-архивов.'
      }
    ]
  },
  {
    id: 'compiler-plugin-deep',
    title: '27. Плагин компиляции (Deep Dive)',
    icon: 'Cpu',
    content: `Настройка кодировки и версий Java в compiler-plugin.`,
    codeExample: `<configuration>
    <source>11</source>
    <target>11</target>
    <encoding>UTF-8</encoding>
</configuration>`,
    questions: [
      {
        id: 2601,
        question: 'Что будет, если не указать encoding на Windows?',
        options: ['Ошибка', 'Будет использована кодировка системы (Windows-1251)', 'Всегда UTF-8', 'Код не скомпилируется'],
        correctIndex: 1,
        explanation: 'По умолчанию Maven берет кодировку ОС.'
      }
    ]
  },
  {
    id: 'jar-plugin-deep',
    title: '28. Плагин создания JAR-файла',
    icon: 'FileArchive',
    content: `Конфигурация манифеста и Main-Class для исполняемых JAR.`,
    codeExample: `<configuration>
    <archive>
        <manifest>
            <mainClass>com.javarush.App</mainClass>
        </manifest>
    </archive>
</configuration>`,
    questions: [
      {
        id: 2701,
        question: 'Зачем нужен тег <mainClass>?',
        options: ['Для красоты', 'Чтобы JAR можно было запустить командой java -jar', 'Для репозитория', 'Обязательно'],
        correctIndex: 1,
        explanation: 'Main-Class говорит JVM, с чего начинать выполнение.'
      }
    ]
  },
  {
    id: 'buildnumber-plugin',
    title: '29. Плагин номера сборки',
    icon: 'Hash',
    content: `Генерация уникальных идентификаторов для каждой сборки.`,
    questions: [
      {
        id: 2801,
        question: 'В какой фазе обычно запускается buildnumber-plugin?',
        options: ['compile', 'package', 'validate', 'install'],
        correctIndex: 2,
        explanation: 'Номер сборки нужен в самом начале, поэтому фаза validate подходит.'
      }
    ]
  },
  {
    id: 'resources-plugin',
    title: '30. Копирование ресурсов',
    icon: 'Image',
    content: `Стандартное поведение копирования файлов из resources в классы.`,
    questions: [
      {
        id: 2901,
        question: 'Куда Maven по умолчанию копирует ресурсы проекта?',
        options: ['В корень', 'В папку /target/classes', 'В папку /src/main/java', 'Никуда'],
        correctIndex: 1,
        explanation: 'Стандартное место для ресурсов — папка с классами.'
      }
    ]
  },
  {
    id: 'resource-filtering',
    title: '31. Фильтрация ресурсов',
    icon: 'Search',
    content: `Замена плейсхолдеров в конфиг-файлах во время сборки.`,
    questions: [
      {
        id: 3001,
        question: 'Что делает параметр <filtering>true</filtering>?',
        options: ['Удаляет файлы', 'Заменяет плейсхолдеры \${} на значения', 'Шифрует', 'Сжимает'],
        correctIndex: 1,
        explanation: 'Фильтрация заменяет переменные в текстовых ресурсах.'
      }
    ]
  },
  {
    id: 'source-plugin',
    title: '32. Плагин исходных кодов',
    icon: 'FileCode',
    content: `Создание архива с исходным кодом для библиотек.`,
    questions: [
      {
        id: 3101,
        question: 'Зачем разработчики прикладывают JAR с исходниками?',
        options: ['Для веса', 'Для удобного дебага пользователями библиотеки', 'Для Windows', 'Скрыть ошибки'],
        correctIndex: 1,
        explanation: 'Имея исходники, разработчик может видеть реализацию методов в IDE.'
      }
    ]
  },
  {
    id: 'dependency-plugin-deep',
    title: '33. Копирование зависимостей',
    icon: 'Share2',
    content: `Копирование всех внешних библиотек в папку lib для Fat-JAR или деплоя.`,
    questions: [
      {
        id: 3201,
        question: 'Какая цель (goal) выводит дерево всех зависимостей?',
        options: ['dependency:copy', 'dependency:tree', 'dependency:analyze', 'dependency:list'],
        correctIndex: 1,
        explanation: 'mvn dependency:tree — для решения конфликтов версий.'
      }
    ]
  },
  {
    id: 'war-vs-jar',
    title: '34. Отличия WAR и JAR-файлов',
    icon: 'FileArchive',
    content: `Структура WEB-INF и деплой на сервера приложений.`,
    questions: [
      {
        id: 3301,
        question: 'Что такое WAR в контексте Java?',
        options: ['Архив', 'Web Archive для серверов', 'База данных', 'Windows Archive'],
        correctIndex: 1,
        explanation: 'WAR — стандарт упаковки веб-приложений.'
      }
    ]
  },
  {
    id: 'war-plugin-usage',
    title: '35. Плагин создания WAR-файла',
    icon: 'Globe',
    content: `Использование war:exploded для ускоренной разработки веб-приложений.`,
    questions: [
      {
        id: 3401,
        question: 'Чем полезен режим war:exploded?',
        options: ['Сжатие', 'Позволяет серверу работать с распакованной папкой', 'Удаляет JSP', 'Linux'],
        correctIndex: 1,
        explanation: 'exploded-сборка ускоряет цикл разработки.'
      }
    ]
  },
  {
    id: 'testing-maven',
    title: '36. Тестирование в Maven',
    icon: 'FlaskConical',
    content: `Автоматизация запуска Unit-тестов при каждой сборке.`,
    questions: [
      {
        id: 3501,
        question: 'Где Maven ищет тесты по умолчанию?',
        options: ['src/main/test', 'src/test/java', 'target/tests', 'test/java'],
        correctIndex: 1,
        explanation: 'Стандартная папка для тестов — src/test/java.'
      }
    ]
  },
  {
    id: 'surefire-config',
    title: '37. Настройка тестирования',
    icon: 'Settings',
    content: `Включение и исключение тестов в конфигурации surefire-plugin.`,
    questions: [
      {
        id: 3601,
        question: 'Как называется основной плагин для запуска Unit-тестов?',
        options: ['maven-test-plugin', 'maven-unit-plugin', 'maven-surefire-plugin', 'maven-junit-plugin'],
        correctIndex: 2,
        explanation: 'Surefire Plugin — стандарт для запуска тестов.'
      }
    ]
  },
  {
    id: 'skip-tests',
    title: '38. Как быстро исключить поломанные тесты',
    icon: 'XCircle',
    content: `Пропуск тестов через флаги командной строки.`,
    questions: [
      {
        id: 3701,
        question: 'Какой флаг полностью пропускает тестирование?',
        options: ['-no-tests', '-skip', '-Dmaven.test.skip=true', '-fast'],
        correctIndex: 2,
        explanation: 'maven.test.skip=true — самый быстрый способ.'
      }
    ]
  },
  {
    id: 'deploy-plugin',
    title: '39. Используем maven-deploy-plugin',
    icon: 'CloudUpload',
    content: `Публикация готовых артефактов в Nexus или Artifactory.`,
    questions: [
      {
        id: 3801,
        question: 'Для чего нужен maven-deploy-plugin?',
        options: ['Запуск', 'Публикация артефакта', 'Скачивание', 'Очистка'],
        correctIndex: 1,
        explanation: 'Deploy означает публикацию в хранилище.'
      }
    ]
  },
  {
    id: 'tomcat-deploy-maven',
    title: '40. Развертывание в Tomcat с помощью Maven',
    icon: 'Server',
    content: `Деплой на удаленный Tomcat через manager API.`,
    questions: [
      {
        id: 3901,
        question: 'Какую роль должен иметь пользователь Tomcat для деплоя?',
        options: ['admin', 'manager-script', 'super-user', 'deployer'],
        correctIndex: 1,
        explanation: 'manager-script позволяет принимать команды автоматизации.'
      }
    ]
  },
  {
    id: 'cargo-deploy',
    title: '41. Деплой с помощью Cargo Plugin',
    icon: 'Ship',
    content: `Универсальный деплой на любой сервлет-контейнер.`,
    questions: [
      {
        id: 4001,
        question: 'В чем преимущество Cargo?',
        options: ['Скорость', 'Бесплатный', 'Поддерживает много разных серверов', 'Нет Java'],
        correctIndex: 2,
        explanation: 'Cargo — абстракция над многими контейнерами.'
      }
    ]
  },
  {
    id: 'idea-deploy',
    title: '42. Деплой с помощью IntelliJ IDEA',
    icon: 'Monitor',
    content: `Использование встроенных инструментов IDEA Ultimate для деплоя.`,
    questions: [
      {
        id: 4101,
        question: 'На какой вкладке IDEA добавляется WAR?',
        options: ['Server', 'Deployment', 'Logs', 'Startup'],
        correctIndex: 1,
        explanation: 'Deployment — место для указания артефакта.'
      }
    ]
  },
  {
    id: 'springboot-maven',
    title: '43. Сборка приложения на Spring Boot',
    icon: 'Coffee',
    content: `Spring Boot Maven Plugin и автоматическое создание Fat-JAR.`,
    questions: [
      {
        id: 4201,
        question: 'Какая аннотация указывает Spring на корневой URL?',
        options: ['@Service', '@Root', '@GetMapping("/")', '@PostUrl'],
        correctIndex: 2,
        explanation: '@GetMapping("/") связывает запрос с методом.'
      }
    ]
  },
  {
    id: 'github-repo',
    title: '44. Свой maven-репозиторий на GitHub',
    icon: 'Github',
    content: `Хостинг артефактов в ветках GitHub репозитория.`,
    questions: [
      {
        id: 4301,
        question: 'Какой плагин используется для GitHub?',
        options: ['maven-git-plugin', 'site-maven-plugin', 'github-deploy', 'scm'],
        correctIndex: 1,
        explanation: 'site-maven-plugin превращает ветку в репозиторий.'
      }
    ]
  },
  {
    id: 'docker-maven',
    title: '45. Запаковываем сборку в Docker образ',
    icon: 'HardDrive',
    content: `Автоматизация создания Docker-образов в процессе сборки Maven.`,
    codeExample: `<plugin>
  <groupId>com.spotify</groupId>
  <artifactId>docker-maven-plugin</artifactId>
  <version>0.4.10</version>
</plugin>`,
    questions: [
      {
        id: 4401,
        question: 'Какой плагин используется для интеграции с Docker?',
        options: ['maven-container', 'docker-maven-plugin', 'maven-ship', 'cloud'],
        correctIndex: 1,
        explanation: 'docker-maven-plugin автоматизирует создание образов.'
      }
    ]
  }
];

export const PRACTICE_PROJECT: PracticeTask = {
  title: "Модуль 3: Создание исполняемого Fat-JAR",
  description: "Цель: Собрать полноценный исполняемый JAR-файл с игрой на JavaFX через графический движок от JavaRush. Все зависимости должны быть внутри архива (Fat-JAR).",
  commentary: `Главная ловушка в задании — студенты думают, что Maven «сам положит зависимости внутрь jar». Но Maven никогда сам не делает fat-jar — его нужно явно настроить.

### Главная ошибка
1. **dependencies** — нужны для компиляции.
2. **plugins** — говорят ЧТО делать при сборке.
3. **resources** — файлы внутри jar.

### Вторая ловушка
В manifest \`Main-Class\` должен быть загрузчик: **org.eclipse.jdt.internal.jarinjarloader.JarRsrcLoader**. 
А класс игры в: **Rsrc-Main-Class**.`,
  steps: [
    {
      title: "1. Fork и Подготовка",
      description: "Сделайте fork из репозитория https://github.com/vasylmalik/project-maven.git. Скачайте свою версию."
    },
    {
      title: "2. Добавление зависимостей",
      description: "Добавьте в pom.xml: commons-lang3, javafx-controls, desktop-game-engine, junit-jupiter-engine."
    },
    {
      title: "3. Установка локальной зависимости",
      description: "Добавьте плагин для установки desktop-game-engine из папки lib в локальный репозиторий (.m2)."
    },
    {
      title: "4. Сборка всех зависимостей",
      description: "Добавьте плагин (maven-dependency-plugin) для копирования всех JAR в target/lib."
    },
    {
      title: "5. Настройка Manifest",
      description: "В maven-jar-plugin сконфигурируйте MANIFEST.MF: JarRsrcLoader и RacerGame."
    }
  ],
  checklist: [
    "Fork сделан",
    "Зависимости прописаны",
    "StrangeTest исключен",
    "MANIFEST.MF настроен",
    "Игра запускается командой 'java -jar ...'"
  ],
  usefulCommands: [
    { cmd: "mvn clean install", desc: "Сборка fat-JAR" },
    { cmd: "java -jar target/project-maven-1.0.jar", desc: "Запуск файла" }
  ]
};
