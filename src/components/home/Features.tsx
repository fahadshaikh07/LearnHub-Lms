export default function Features() {
  return (
    <section className="bg-gray-100 px-6 py-20">
      <h2 className="mb-12 text-center text-4xl font-bold">
        Why Choose LearnHub?
      </h2>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-lg bg-white p-6 shadow">
          <h3 className="mb-2 text-xl font-semibold">📚 Expert Courses</h3>

          <p>Learn from experienced industry professionals.</p>
        </div>

        <div className="rounded-lg bg-white p-6 shadow">
          <h3 className="mb-2 text-xl font-semibold">🎯 Practical Learning</h3>

          <p>Build real-world projects and skills.</p>
        </div>

        <div className="rounded-lg bg-white p-6 shadow">
          <h3 className="mb-2 text-xl font-semibold">🏆 Certificates</h3>

          <p>Earn certificates after course completion.</p>
        </div>

        <div className="rounded-lg bg-white p-6 shadow">
          <h3 className="mb-2 text-xl font-semibold">🚀 Career Growth</h3>

          <p>Improve your job opportunities and career.</p>
        </div>
      </div>
    </section>
  );
}
