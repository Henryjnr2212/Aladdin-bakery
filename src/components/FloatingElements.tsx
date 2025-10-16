const FloatingElements = ({ type = "snacks" }: { type?: "snacks" | "bubbles" }) => {
  if (type === "bubbles") {
    return (
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute w-16 h-16 rounded-full bg-primary/10 backdrop-blur-sm"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 15}s`,
              animationDuration: `${15 + Math.random() * 10}s`,
            }}
          >
            <div className="w-full h-full rounded-full border-2 border-primary/20 animate-bubble" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {/* Floating snack emojis */}
      {["🥨", "🍪", "🥐", "🧁", "🍩", "🥖"].map((emoji, i) => (
        <div
          key={i}
          className={`absolute text-4xl opacity-20 ${
            i % 2 === 0 ? "animate-float" : "animate-float-delay"
          }`}
          style={{
            left: `${(i * 20) % 100}%`,
            top: `${(i * 15) % 80}%`,
            animationDelay: `${i * 0.5}s`,
          }}
        >
          {emoji}
        </div>
      ))}
    </div>
  );
};

export default FloatingElements;
