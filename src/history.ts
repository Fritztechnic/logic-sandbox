/** Rückgängig/Wiederholen über Zustands-Schnappschüsse (serialisierte Schaltung). */
export class History {
  private past: string[] = [];
  private future: string[] = [];
  private current: string | null = null;

  constructor(private limit = 80) {}

  record(state: string): void {
    if (state === this.current) return;
    if (this.current !== null) {
      this.past.push(this.current);
      if (this.past.length > this.limit) this.past.shift();
    }
    this.current = state;
    this.future = [];
  }

  undo(): string | null {
    const prev = this.past.pop();
    if (prev === undefined) return null;
    this.future.push(this.current!);
    return (this.current = prev);
  }

  redo(): string | null {
    const next = this.future.pop();
    if (next === undefined) return null;
    this.past.push(this.current!);
    return (this.current = next);
  }
}
