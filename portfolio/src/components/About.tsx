export function About() {
  return (
    <section id="about" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            About Me
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            I'm a passionate developer with experience in modern web technologies.
            I love creating efficient, scalable solutions and learning new technologies.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Skills & Technologies
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white dark:bg-gray-700 p-4 rounded-lg shadow">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Frontend</h4>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  React, Next.js, TypeScript, Tailwind CSS
                </p>
              </div>
              <div className="bg-white dark:bg-gray-700 p-4 rounded-lg shadow">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Backend</h4>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  Node.js, Python, PostgreSQL, MongoDB
                </p>
              </div>
              <div className="bg-white dark:bg-gray-700 p-4 rounded-lg shadow">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Tools</h4>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  Git, Docker, AWS, Vercel
                </p>
              </div>
              <div className="bg-white dark:bg-gray-700 p-4 rounded-lg shadow">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Other</h4>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  GraphQL, REST APIs, CI/CD
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-700 p-8 rounded-lg shadow-lg">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              My Journey
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              I started my development journey with a curiosity for how things work on the web.
              Over the years, I've built various projects ranging from simple websites to complex
              full-stack applications.
            </p>
            <p className="text-gray-600 dark:text-gray-300">
              I'm always eager to learn new technologies and take on challenging projects that
              push me to grow as a developer.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}