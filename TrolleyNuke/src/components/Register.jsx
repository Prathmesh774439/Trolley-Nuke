const Register = ({ onToggle }) => {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-(--bg-card) border border-(--border) rounded-(--radius) p-8">
        <h2 className="text-3xl font-bold font-['Space_Grotesk',sans-serif] text-center">
          Create Account
        </h2>
        <p className="text-(--text-secondary) text-center mt-2 mb-8">
          Join TrolleyNuke and start bombarding your trolley
        </p>

        <form className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label className="text-sm text-(--text-secondary)">Full Name</label>
            <input
              type="text"
              placeholder="John Doe"
              className="bg-(--bg-secondary) border border-(--border) rounded px-4 py-3 text-(--text-primary) outline-none focus:border-(--primary) transition-colors"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-sm text-(--text-secondary)">Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              className="bg-(--bg-secondary) border border-(--border) rounded px-4 py-3 text-(--text-primary) outline-none focus:border-(--primary) transition-colors"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-sm text-(--text-secondary)">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              className="bg-(--bg-secondary) border border-(--border) rounded px-4 py-3 text-(--text-primary) outline-none focus:border-(--primary) transition-colors"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-sm text-(--text-secondary)">Confirm Password</label>
            <input
              type="password"
              placeholder="••••••••"
              className="bg-(--bg-secondary) border border-(--border) rounded px-4 py-3 text-(--text-primary) outline-none focus:border-(--primary) transition-colors"
            />
          </div>

          <button
            type="submit"
            className="mt-2 bg-(--primary) hover:bg-(--accent) text-white font-semibold rounded px-4 py-3 transition-colors cursor-pointer"
          >
            Create Account
          </button>
        </form>

        <p className="text-center text-(--text-secondary) text-sm mt-6">
          Already have an account?{" "}
          <span
            onClick={onToggle}
            className="text-(--primary) hover:text-(--accent) cursor-pointer font-medium transition-colors"
          >
            Sign In
          </span>
        </p>
      </div>
    </div>
  );
};

export default Register;