// TypeScript: Mapped & Conditional Utility Types (Day 73)
// Day 73 - Type-Safe Application Development (Advanced)

console.log("=== TypeScript: Mapped & Conditional Utility Types (Day 73) ===");

interface MetricPayload {
  day: number;
  topic: string;
  timestamp: string;
  status: "active" | "completed";
}

class PipelineEngine {
  private history: MetricPayload[] = [];

  constructor(private readonly name: string) {}

  public record(metric: MetricPayload): void {
    this.history.push(metric);
    console.log(`[${this.name}] Recorded: ${metric.topic} (Status: ${metric.status})`);
  }

  public getSummary(): { totalEntries: number; latest: MetricPayload | undefined } {
    return {
      totalEntries: this.history.length,
      latest: this.history[this.history.length - 1],
    };
  }
}

const engine = new PipelineEngine("utility-types");
engine.record({
  day: 73,
  topic: "TypeScript: Mapped & Conditional Utility Types (Day 73)",
  timestamp: new Date().toISOString(),
  status: "active",
});

console.log("Telemetry Summary:", engine.getSummary());
