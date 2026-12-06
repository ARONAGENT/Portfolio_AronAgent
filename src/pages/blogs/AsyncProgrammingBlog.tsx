import { ReactNode } from "react";
import BlogLayout from "@/components/BlogLayout";
import BlogImage from "@/components/BlogImage";
import CodeBlock from "@/components/CodeBlock";

/* ─── Table of contents ─── */
const toc = [
  { id: "threads", label: "Threads in Java" },
  { id: "thread-states", label: "Thread States & Life Cycle" },
  { id: "java-21", label: "Before & After Java 21" },
  { id: "runnable-callable", label: "Runnable vs Callable" },
  { id: "executor", label: "Executor Framework" },
  { id: "future", label: "Future & CompletableFuture" },
  { id: "scheduling", label: "Task Scheduling in Spring Boot" },
  { id: "cron", label: "Cron Jobs Explained" },
  { id: "async", label: "@Async in Spring Boot" },
  { id: "tomcat", label: "Tomcat Threading Model" },
  { id: "singleton", label: "Singleton Beans & Thread Safety" },
  { id: "cheat-sheet", label: "Quick Cheat Sheet" },
  { id: "learning", label: "Learning Outcomes" },
];

/* ─── Shared style tokens ─── */
const AMBER = "#BC6C25";
const AMBER2 = "#DDA15E";
const CREAM = "#FEFAE0";

const proseStyle = {
  fontFamily: "'DM Sans', sans-serif",
  fontSize: "14px",
  color: "rgba(254,250,224,0.55)",
  lineHeight: 1.8,
  marginBottom: "20px",
} as const;

/* ─── Reusable section heading ─── */
const SectionHeading = ({ children }: { children: ReactNode }) => (
  <h2
    style={{
      fontFamily: "'Syne', sans-serif",
      fontWeight: 900,
      fontSize: "clamp(20px, 2.4vw, 26px)",
      color: CREAM,
      letterSpacing: "-0.03em",
      lineHeight: 1.1,
      marginBottom: "20px",
      display: "flex",
      alignItems: "center",
      gap: "12px",
    }}
  >
    <span
      style={{
        display: "inline-block",
        width: "3px",
        height: "20px",
        background: AMBER,
        borderRadius: "2px",
        flexShrink: 0,
      }}
    />
    {children}
  </h2>
);

/* ─── Mono sub-label ─── */
const SubLabel = ({ children, color = "rgba(254,250,224,0.35)" }: { children: ReactNode; color?: string }) => (
  <div
    style={{
      fontFamily: "'JetBrains Mono', monospace",
      fontSize: "10px",
      letterSpacing: "0.14em",
      textTransform: "uppercase",
      color,
      margin: "28px 0 12px",
    }}
  >
    {children}
  </div>
);

/* ─── Paragraph ─── */
const P = ({ children }: { children: ReactNode }) => <p style={proseStyle}>{children}</p>;

/* ─── Inline code ─── */
const C = ({ children }: { children: ReactNode }) => (
  <code
    style={{
      fontFamily: "'JetBrains Mono', monospace",
      fontSize: "12px",
      color: AMBER2,
      background: "rgba(188,108,37,0.1)",
      border: "1px solid rgba(188,108,37,0.2)",
      borderRadius: "3px",
      padding: "1px 6px",
    }}
  >
    {children}
  </code>
);

/* ─── Divider ─── */
const Divider = () => (
  <div style={{ height: "1px", background: "rgba(254,250,224,0.06)", marginBottom: "52px" }} />
);

/* ─── Styled table ─── */
const DataTable = ({ headers, rows }: { headers: string[]; rows: string[][] }) => (
  <div style={{ overflowX: "auto", marginBottom: "24px" }}>
    <table
      style={{
        width: "100%",
        borderCollapse: "collapse",
        fontFamily: "'DM Sans', sans-serif",
        fontSize: "13px",
      }}
    >
      <thead>
        <tr>
          {headers.map((h) => (
            <th
              key={h}
              style={{
                textAlign: "left",
                padding: "8px 12px",
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "9px",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "rgba(254,250,224,0.3)",
                fontWeight: 400,
                borderBottom: "1px solid rgba(254,250,224,0.08)",
                whiteSpace: "nowrap",
              }}
            >
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr
            key={row[0] + i}
            style={{
              borderBottom: "1px solid rgba(254,250,224,0.05)",
              background: i % 2 === 0 ? "transparent" : "rgba(254,250,224,0.015)",
            }}
          >
            {row.map((cell, j) => (
              <td
                key={j}
                style={{
                  padding: "10px 12px",
                  verticalAlign: "top",
                  ...(j === 0
                    ? { fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", color: AMBER, letterSpacing: "0.04em" }
                    : { color: j === 1 ? CREAM : "rgba(254,250,224,0.5)", fontWeight: j === 1 ? 500 : 400 }),
                }}
              >
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

/* ─── Info card (same look as ServiceCard) ─── */
const InfoCard = ({ name, tag, desc }: { name: string; tag: string; desc: string }) => (
  <div
    style={{
      background: "rgba(20,18,12,0.6)",
      border: "1px solid rgba(254,250,224,0.08)",
      borderLeft: `3px solid ${AMBER}`,
      borderRadius: "4px",
      padding: "14px 16px",
    }}
  >
    <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: "6px", gap: "8px" }}>
      <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "13px", color: CREAM, letterSpacing: "-0.01em" }}>
        {name}
      </span>
      <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", color: AMBER, letterSpacing: "0.04em", whiteSpace: "nowrap" }}>
        {tag}
      </span>
    </div>
    <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "12px", color: "rgba(254,250,224,0.45)", lineHeight: 1.6, margin: 0 }}>
      {desc}
    </p>
  </div>
);

/* ─── Callout ─── */
const Callout = ({ title, children, accent = AMBER }: { title: string; children: ReactNode; accent?: string }) => (
  <div
    style={{
      background: `${accent}10`,
      border: `1px solid ${accent}33`,
      borderLeft: `3px solid ${accent}`,
      borderRadius: "4px",
      padding: "14px 18px",
      marginBottom: "24px",
    }}
  >
    <div
      style={{
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: "9px",
        letterSpacing: "0.16em",
        textTransform: "uppercase",
        color: accent,
        marginBottom: "6px",
      }}
    >
      {title}
    </div>
    <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", color: "rgba(254,250,224,0.65)", lineHeight: 1.7 }}>
      {children}
    </div>
  </div>
);

/* ─── Tag pill + feature group ─── */
const Tag = ({ children, accent = AMBER }: { children: string; accent?: string }) => (
  <span
    style={{
      fontFamily: "'JetBrains Mono', monospace",
      fontSize: "9px",
      letterSpacing: "0.08em",
      textTransform: "uppercase",
      padding: "4px 11px",
      borderRadius: "2px",
      border: `1px solid ${accent}44`,
      color: accent,
      background: `${accent}10`,
    }}
  >
    {children}
  </span>
);

const FeatureGroup = ({ title, items, accent }: { title: string; items: string[]; accent: string }) => (
  <div style={{ marginBottom: "20px" }}>
    <div
      style={{
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: "10px",
        letterSpacing: "0.16em",
        textTransform: "uppercase",
        color: accent,
        marginBottom: "10px",
        opacity: 0.8,
      }}
    >
      {title}
    </div>
    <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
      {items.map((item) => (
        <Tag key={item} accent={accent}>
          {item}
        </Tag>
      ))}
    </div>
  </div>
);

/* ─── Learning outcome item ─── */
const OutcomeItem = ({ text, dim = false }: { text: string; dim?: boolean }) => (
  <div
    style={{
      display: "flex",
      alignItems: "flex-start",
      gap: "10px",
      padding: "10px 14px",
      background: "rgba(20,18,12,0.5)",
      border: "1px solid rgba(254,250,224,0.07)",
      borderRadius: "4px",
      opacity: dim ? 0.5 : 1,
    }}
  >
    <span
      style={{
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: "10px",
        color: dim ? "rgba(254,250,224,0.4)" : AMBER,
        marginTop: "1px",
        flexShrink: 0,
      }}
    >
      {dim ? "○" : "✦"}
    </span>
    <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", color: "rgba(254,250,224,0.75)", lineHeight: 1.5 }}>
      {text}
    </span>
  </div>
);

/* ─── Grid helper ─── */
const Grid = ({ min = 240, children }: { min?: number; children: ReactNode }) => (
  <div
    style={{
      display: "grid",
      gridTemplateColumns: `repeat(auto-fit, minmax(${min}px, 1fr))`,
      gap: "8px",
      marginBottom: "24px",
    }}
  >
    {children}
  </div>
);

/* ─────────────────────────────────────────────
   NOTE: replace the image paths below with your
   own uploaded diagram URLs.
   ───────────────────────────────────────────── */
const IMG = {
  threadLifeCycle: "https://github.com/user-attachments/assets/f0cd8c72-20fb-4007-9592-df23b18abce6",
  executorHierarchy: "https://github.com/user-attachments/assets/7cc2efae-7ce7-47bd-8ce0-85f12502e8c3",
  threadPoolInternals: "https://github.com/user-attachments/assets/b211027a-d017-45b5-bedb-4e671536a4f8",
  tomcatBlocking: "https://github.com/user-attachments/assets/fee02801-0f2f-40a5-8b5f-26e918e28246",
  tomcatAsync: "https://github.com/user-attachments/assets/40f76588-1e5f-40a5-9e3c-1decac006989",
};

const AsyncProgrammingBlog = () => (
  <BlogLayout
    title="Mastering Asynchronous Programming in Java"
    tags={["Java", "Concurrency", "CompletableFuture", "Spring Boot"]}
    readTime="16 min read"
    toc={toc}
  >
    {/* ── THREADS ── */}
    <section id="threads" style={{ marginBottom: "52px" }}>
      <SectionHeading>What Are Threads in Java?</SectionHeading>
      <P>
        A thread is the smallest unit of execution inside a process. A Java application starts with one thread
        (main) and can create more, so independent pieces of work run concurrently: downloading a file while the UI
        stays responsive, handling many HTTP requests at once, or sending an email without making the user wait.
      </P>
      <CodeBlock
        language="java"
        code={`Thread t = new Thread(() -> System.out.println("Hello from " + Thread.currentThread().getName()));
t.start();   // start() creates a new call stack; calling run() directly would NOT`}
      />
      <Callout title="Remember">
        Always call <C>start()</C>, never <C>run()</C>. Calling <C>run()</C> is just a normal method call on the
        current thread.
      </Callout>
    </section>

    <Divider />

    {/* ── THREAD STATES ── */}
    <section id="thread-states" style={{ marginBottom: "52px" }}>
      <SectionHeading>Thread States & Life Cycle</SectionHeading>
      <P>A Java thread is always in exactly one of the states defined in Thread.State.</P>
      <DataTable
        headers={["State", "Meaning", "How a thread gets here"]}
        rows={[
          ["NEW", "Created, but not started yet", "new Thread(...)"],
          ["RUNNABLE", "Running, or ready to run and waiting for CPU time", "start()"],
          ["BLOCKED", "Waiting to acquire a monitor lock held by another thread", "Entering a synchronized block that is already locked"],
          ["WAITING", "Waiting indefinitely for another thread's action", "Object.wait(), Thread.join(), LockSupport.park()"],
          ["TIMED_WAITING", "Waiting for a bounded amount of time", "Thread.sleep(ms), wait(ms), join(ms)"],
          ["TERMINATED", "Finished execution, normally or via exception", "run() returns or throws"],
        ]}
      />
      <BlogImage src={IMG.threadLifeCycle} caption="Java Thread Life Cycle — NEW → RUNNABLE → BLOCKED / WAITING / TIMED_WAITING → TERMINATED" />
    </section>

    <Divider />

    {/* ── JAVA 21 ── */}
    <section id="java-21" style={{ marginBottom: "52px" }}>
      <SectionHeading>Java Threads — Before and After Java 21</SectionHeading>
      <DataTable
        headers={["", "Before Java 21 — Platform", "Java 21+ — Virtual"]}
        rows={[
          ["What it is", "A thin wrapper over an OS thread (1:1 mapping)", "A lightweight thread managed by the JVM and mounted on a few carrier threads"],
          ["Cost", "Heavy — roughly 1 MB of stack reserved per thread", "Tiny — stack lives on the heap and grows as needed"],
          ["How many?", "Thousands at most", "Millions are practical"],
          ["Blocking I/O", "Blocks the OS thread, which sits idle", "The JVM unmounts the virtual thread while it waits, freeing the carrier"],
          ["Typical pattern", "Thread pools, because threads are expensive to create", "One virtual thread per task — never pool them"],
          ["Style", "Callbacks, CompletableFuture chains or reactive code to avoid blocking", "Plain readable blocking code that still scales"],
        ]}
      />
      <CodeBlock
        language="java"
        code={`// Before Java 21 - platform thread (expensive, usually pooled)
Thread platform = new Thread(() -> doWork());
platform.start();

// Java 21+ - virtual threads (JEP 444)
Thread v1 = Thread.ofVirtual().name("worker-1").start(() -> doWork());
Thread v2 = Thread.startVirtualThread(() -> doWork());

// One virtual thread per task, via the Executor Framework
try (ExecutorService executor = Executors.newVirtualThreadPerTaskExecutor()) {
    for (int i = 0; i < 10_000; i++) {
        executor.submit(() -> {
            Thread.sleep(Duration.ofSeconds(1));   // blocks cheaply
            return "done";
        });
    }
} // close() waits for all tasks to finish`}
      />
      <P>Spring Boot 3.2+ can run its web server and executors on virtual threads with a single property:</P>
      <CodeBlock language="properties" code={`spring.threads.virtual.enabled=true`} />
      <Callout title="Good to know" accent="#7EBF8E">
        Virtual threads shine for I/O-bound work (database calls, REST calls, file and network I/O). They do not
        speed up CPU-bound work. In Java 21, blocking inside a <C>synchronized</C> block can pin the carrier thread,
        so prefer <C>ReentrantLock</C> for long blocking sections. Also be careful with <C>ThreadLocal</C>, because
        millions of threads multiply per-thread data.
      </Callout>
    </section>

    <Divider />

    {/* ── RUNNABLE / CALLABLE ── */}
    <section id="runnable-callable" style={{ marginBottom: "52px" }}>
      <SectionHeading>Runnable and Callable</SectionHeading>
      <P>
        Runnable and Callable are functional interfaces used to define a task that can be executed concurrently by a
        thread. Both are designed for classes whose instances are supposed to be executed by another thread. A
        Callable returns a result and can throw checked exceptions; a Runnable does neither.
      </P>
      <DataTable
        headers={["", "Runnable", "Callable<V>"]}
        rows={[
          ["Package", "java.lang (Java 1.0)", "java.util.concurrent (Java 5)"],
          ["Method", "void run()", "V call() throws Exception"],
          ["Returns a result?", "No", "Yes, wrapped in a Future"],
          ["Checked exceptions?", "Cannot throw", "Can throw"],
          ["Run via", "Thread, execute(), submit()", "ExecutorService.submit()"],
        ]}
      />

      <SubLabel color={AMBER}>Runnable — a task with no return value</SubLabel>
      <P>
        A Runnable needs a thread to run it. It has a single method, run(), that takes no parameters and returns
        nothing.
      </P>
      <CodeBlock
        language="java"
        code={`public class EmailTask implements Runnable {

    @Override
    public void run() {
        System.out.println("Sending email on: " + Thread.currentThread().getName());
    }
}

public class RunnableDemo {
    public static void main(String[] args) {
        Thread thread = new Thread(new EmailTask());
        thread.start();

        // or as a lambda
        new Thread(() -> System.out.println("Hello Runnable!")).start();
    }
}`}
      />

      <SubLabel color={AMBER}>Callable — a task that returns a result</SubLabel>
      <P>
        Callable arrived in the java.util.concurrent package in Java 5. Its single abstract method is{" "}
        <C>V call() throws Exception</C>. It returns a value wrapped in a Future when submitted to an executor. Use
        it whenever the task produces a result the caller needs, typically via an ExecutorService.
      </P>
      <CodeBlock
        language="java"
        code={`import java.util.concurrent.*;

public class CallableDemo {
    public static void main(String[] args) throws Exception {
        ExecutorService executor = Executors.newFixedThreadPool(2);

        Callable<Integer> sumTask = () -> {
            int sum = 0;
            for (int i = 1; i <= 100; i++) sum += i;
            return sum;                                // returns a result
        };

        Future<Integer> future = executor.submit(sumTask);
        System.out.println("Sum = " + future.get());   // blocks until the result is ready

        executor.shutdown();
    }
}`}
      />
    </section>

    <Divider />

    {/* ── EXECUTOR ── */}
    <section id="executor" style={{ marginBottom: "52px" }}>
      <SectionHeading>Java Executor Framework</SectionHeading>
      <P>
        Java provides its own multithreading framework, the Executor Framework, introduced in JDK 5 in the
        java.util.concurrent package. It is a high-level abstraction for managing concurrent tasks: it handles thread
        creation, management and task scheduling. Its key feature is the thread pool, which reuses existing threads
        instead of creating new ones, improving efficiency and resource management.
      </P>
      <BlogImage src={IMG.executorHierarchy} caption="Java Executor Framework Hierarchy — Executor → ExecutorService → ScheduledExecutorService / ThreadPoolExecutor" />

      <Grid min={260}>
        <InfoCard
          name="Executor"
          tag="execute(Runnable)"
          desc="The core interface. Takes a task and submits it for execution. The task may run in a new thread, a pooled thread, or the calling thread, depending on the implementation."
        />
        <InfoCard
          name="ExecutorService"
          tag="submit()"
          desc="Extends Executor. submit() accepts Runnable and Callable, so tasks can return values through a Future."
        />
        <InfoCard
          name="ThreadPoolExecutor"
          tag="core / max / queue"
          desc="The most common ExecutorService. Manages worker threads with a core pool size, a maximum pool size and a queueing strategy. The queue holds tasks waiting to run."
        />
        <InfoCard
          name="ScheduledExecutorService"
          tag="schedule()"
          desc="Runs tasks at specific times or at fixed intervals. Useful for cleanup tasks and periodic data updates."
        />
      </Grid>

      <CodeBlock
        language="java"
        code={`executor.execute(threadObject);                           // Executor: fire and forget

Future<Integer> result = executorService.submit(callableTask);   // ExecutorService: get a result

// Create pools with the Executors class
ExecutorService executor = Executors.newFixedThreadPool(5);
ScheduledExecutorService scheduler = Executors.newScheduledThreadPool(2);
ExecutorService single = Executors.newSingleThreadExecutor();`}
      />

      <SubLabel color={AMBER}>ThreadPoolExecutor with full control</SubLabel>
      <CodeBlock
        language="java"
        code={`ThreadPoolExecutor executor = new ThreadPoolExecutor(
        2,                                   // corePoolSize     - threads always kept alive
        4,                                   // maximumPoolSize  - upper limit when the queue is full
        60, TimeUnit.SECONDS,                // keepAliveTime    - idle time for extra threads
        new ArrayBlockingQueue<>(10),        // workQueue        - bounded queue
        Executors.defaultThreadFactory(),
        new ThreadPoolExecutor.CallerRunsPolicy()   // rejection policy
);`}
      />
      <DataTable
        headers={["Step", "What happens"]}
        rows={[
          ["1", "Fewer than corePoolSize threads running: create a new thread"],
          ["2", "Core threads busy: put the task in the queue"],
          ["3", "Queue full and threads below maximumPoolSize: create an extra thread"],
          ["4", "Queue full and maximum reached: apply the rejection policy"],
        ]}
      />
      <DataTable
        headers={["Rejection policy", "Behaviour"]}
        rows={[
          ["AbortPolicy", "Default. Throws RejectedExecutionException"],
          ["CallerRunsPolicy", "The submitting thread runs the task itself, giving natural back-pressure"],
          ["DiscardPolicy", "Silently drops the task"],
          ["DiscardOldestPolicy", "Drops the oldest queued task and retries"],
        ]}
      />
      <Callout title="Production warning">
        <C>newFixedThreadPool</C> and <C>newSingleThreadExecutor</C> use an unbounded queue, and{" "}
        <C>newCachedThreadPool</C> can create an unbounded number of threads. In production, prefer a hand-built
        ThreadPoolExecutor with a bounded queue, and always shut it down.
      </Callout>
      <CodeBlock
        language="java"
        code={`executor.shutdown();                                   // no new tasks, finish queued ones
if (!executor.awaitTermination(30, TimeUnit.SECONDS)) {
    executor.shutdownNow();                            // interrupt running tasks
}

// ScheduledExecutorService
scheduler.schedule(() -> System.out.println("Once after 5s"), 5, TimeUnit.SECONDS);
scheduler.scheduleAtFixedRate(() -> System.out.println("Every 10s"), 0, 10, TimeUnit.SECONDS);
scheduler.scheduleWithFixedDelay(() -> System.out.println("10s after the last finish"), 0, 10, TimeUnit.SECONDS);`}
      />
    </section>

    <Divider />

    {/* ── FUTURE ── */}
    <section id="future" style={{ marginBottom: "52px" }}>
      <SectionHeading>Future and CompletableFuture</SectionHeading>
      <P>
        When you submit a Callable to an ExecutorService, you get a Future back immediately. A Future is basically a
        ticket: it represents a value that will exist at some point.
      </P>
      <CodeBlock
        language="java"
        code={`Future<String> future = executor.submit(() -> fetchFromApi());

future.isDone();                   // poll
future.get();                      // block until done
future.get(2, TimeUnit.SECONDS);   // block, but with a timeout
future.cancel(true);               // try to cancel`}
      />
      <Callout title="The fundamental problem">
        A Future has no way to say "when the result is ready, do this next thing." You either block and wait, or you
        poll in a loop. You cannot write <C>future.whenDone(result -&gt; process(result))</C>.
      </Callout>
      <P>
        CompletableFuture, introduced in Java 8, implements Future (so it is backwards compatible) but adds the
        ability to chain operations without blocking.
      </P>
      <FeatureGroup
        title="What CompletableFuture adds"
        accent={AMBER}
        items={[
          "Chaining & pipelining",
          "Non-blocking callbacks",
          "thenCombine / allOf / anyOf",
          "exceptionally / handle",
          "Manual complete()",
        ]}
      />
      <CodeBlock
        language="java"
        code={`// Chaining - nothing blocks until the very end
CompletableFuture<String> pipeline = CompletableFuture
        .supplyAsync(() -> fetchUserId())                                   // runs on ForkJoinPool.commonPool()
        .thenApply(id -> "user-" + id)                                      // transform
        .thenCompose(name -> CompletableFuture.supplyAsync(() -> loadProfile(name)))  // chain another async call
        .exceptionally(ex -> "default-profile");                            // recover from failure above

pipeline.thenAccept(profile -> System.out.println("Got: " + profile));      // callback, no blocking

// Combining independent futures
CompletableFuture<String> user   = CompletableFuture.supplyAsync(() -> "Rohan");
CompletableFuture<Integer> posts = CompletableFuture.supplyAsync(() -> 42);

CompletableFuture<String> summary = user.thenCombine(posts, (u, p) -> u + " has " + p + " posts");
CompletableFuture<Void> all = CompletableFuture.allOf(user, posts);
all.join();                                                                 // wait for every future

// Manual completion
CompletableFuture<String> manual = new CompletableFuture<>();
new Thread(() -> manual.complete("done manually")).start();
// or: manual.completeExceptionally(new RuntimeException("failed"));

// For blocking I/O, pass your own executor
CompletableFuture.supplyAsync(() -> callSlowApi(), myExecutor);`}
      />

      <SubLabel color={AMBER}>Future vs CompletableFuture in short</SubLabel>
      <DataTable
        headers={["Feature", "Future (Java 5)", "CompletableFuture (Java 8)"]}
        rows={[
          ["Get the result", "get() blocks", "get() / join(), or attach callbacks"],
          ["Callbacks / chaining", "No", "thenApply, thenAccept, thenCompose"],
          ["Combine tasks", "Manual", "thenCombine, allOf, anyOf"],
          ["Exception handling", "ExecutionException on get()", "exceptionally, handle, whenComplete"],
          ["Manual completion", "No", "complete(), completeExceptionally()"],
          ["Non-blocking pipelines", "No", "Yes"],
        ]}
      />
    </section>

    <Divider />

    {/* ── SCHEDULING ── */}
    <section id="scheduling" style={{ marginBottom: "52px" }}>
      <SectionHeading>Task Scheduling in Spring Boot</SectionHeading>
      <P>
        Task scheduling means executing tasks or methods at specified times or intervals, once or repeatedly, without
        manual intervention. Spring Boot supports it through the <C>@Scheduled</C> annotation and{" "}
        <C>TaskScheduler</C>.
      </P>
      <SubLabel color={AMBER}>Task use cases</SubLabel>
      <Grid min={260}>
        {[
          "Logging user activity in a separate thread",
          "Sending emails or SMS notifications asynchronously after a user action",
          "Processing multiple image uploads, database queries or API calls in parallel",
          "Cleaning up expired records in the database",
          "Archiving logs",
          "Fetching data from external APIs regularly",
          "Performing regular health checks on external systems or services",
        ].map((item) => (
          <OutcomeItem key={item} text={item} />
        ))}
      </Grid>

      <SubLabel color={AMBER}>How it works</SubLabel>
      <P>
        Step 1: enable scheduling with <C>@EnableScheduling</C> on a configuration class. Step 2: annotate methods
        with <C>@Scheduled</C>. The method must be void and take no arguments.
      </P>
      <CodeBlock
        language="java"
        code={`@Configuration
@EnableScheduling
public class SchedulerConfig { }

@Component
public class CleanupJob {

    @Scheduled(fixedRate = 5000)
    public void cleanExpiredRecords() {
        System.out.println("Cleaning at " + LocalDateTime.now()
                + " on " + Thread.currentThread().getName());
    }
}`}
      />
      <DataTable
        headers={["Attribute", "Meaning"]}
        rows={[
          ["fixedRate", "Interval between the start of consecutive executions (ms). Ignores the duration of the task itself."],
          ["fixedDelay", "Delay between the end of one execution and the start of the next (ms)."],
          ["initialDelay", "Delay before the first execution (ms). Use with fixedRate or fixedDelay."],
          ["cron", "A cron expression for more complex schedules."],
        ]}
      />
      <CodeBlock
        language="java"
        code={`@Scheduled(fixedRate = 5000)                         // start every 5s
@Scheduled(fixedDelay = 5000)                        // 5s after the previous run finishes
@Scheduled(initialDelay = 10000, fixedRate = 5000)   // wait 10s, then every 5s
@Scheduled(cron = "0 0 2 * * *")                     // every day at 2:00 AM`}
      />

      <SubLabel color={AMBER}>What Spring does behind the scenes</SubLabel>
      <P>When you annotate a method with @Scheduled, Spring registers it as a scheduled task, delegates execution to a TaskScheduler implementation, and runs it on a thread pool (a ScheduledExecutorService under the hood).</P>
      <CodeBlock
        language="text"
        code={`@Scheduled
   -> TaskScheduler                       (Spring's interface)
        -> ThreadPoolTaskScheduler        (Spring's implementation)
             -> ScheduledExecutorService  (Java's own)`}
      />
      <Callout title="Default is single-threaded">
        By default, <C>@Scheduled</C> uses a single-threaded executor, so all scheduled tasks run sequentially and a
        slow job delays every other job. For concurrent execution, define a custom TaskScheduler with a thread pool.
      </Callout>
      <CodeBlock
        language="java"
        code={`@Configuration
public class SchedulerPoolConfig {

    @Bean
    public ThreadPoolTaskScheduler taskScheduler() {
        ThreadPoolTaskScheduler scheduler = new ThreadPoolTaskScheduler();
        scheduler.setPoolSize(5);
        scheduler.setThreadNamePrefix("my-scheduler-");
        scheduler.initialize();
        return scheduler;
    }
}

// or simply in application.properties:
// spring.task.scheduling.pool.size=5`}
      />

      <SubLabel color={AMBER}>TaskScheduler — programmatic scheduling</SubLabel>
      <P>
        TaskScheduler is an interface for scheduling tasks at a specific time or periodically. Spring Boot provides
        ThreadPoolTaskScheduler, built on Java's ScheduledExecutorService. It gives you dynamic scheduling,
        fine-grained control (create, cancel or reschedule tasks), cron support and thread pooling.
      </P>
      <CodeBlock
        language="java"
        code={`@Service
public class DynamicScheduler {

    private final TaskScheduler taskScheduler;
    private ScheduledFuture<?> scheduledTask;

    public DynamicScheduler(TaskScheduler taskScheduler) {
        this.taskScheduler = taskScheduler;
    }

    public void start() {
        scheduledTask = taskScheduler.scheduleAtFixedRate(
                () -> System.out.println("Dynamic task running"), Duration.ofSeconds(5));
    }

    public void stop() {
        if (scheduledTask != null) scheduledTask.cancel(false);
    }
}`}
      />
    </section>

    <Divider />

    {/* ── CRON ── */}
    <section id="cron" style={{ marginBottom: "52px" }}>
      <SectionHeading>Cron Jobs Explained</SectionHeading>
      <P>
        A cron job is a task that runs automatically at times described by a cron expression, a compact string where
        each field represents a unit of time.
      </P>
      <Callout title="Spring has 6 fields">
        Classic Unix cron has 5 fields. Spring adds seconds at the front, giving:{" "}
        <C>second minute hour day-of-month month day-of-week</C>.
      </Callout>
      <DataTable
        headers={["Field", "Allowed values", "Special characters"]}
        rows={[
          ["Second", "0-59", ", - * /"],
          ["Minute", "0-59", ", - * /"],
          ["Hour", "0-23", ", - * /"],
          ["Day of month", "1-31", ", - * / ? L W"],
          ["Month", "1-12 or JAN-DEC", ", - * /"],
          ["Day of week", "0-7 or MON-SUN (0 and 7 are Sunday)", ", - * / ? L #"],
        ]}
      />
      <DataTable
        headers={["Symbol", "Meaning", "Example"]}
        rows={[
          ["*", "Every value", "* * * * * *  runs every second"],
          [",", "List of values", "0 0 9,17 * * *  at 9 AM and 5 PM"],
          ["-", "Range", "0 0 9-17 * * *  every hour from 9 AM to 5 PM"],
          ["/", "Step", "0 */15 * * * *  every 15 minutes"],
          ["?", "No specific value (day-of-month / day-of-week)", "0 0 0 ? * MON"],
          ["L", "Last", "0 0 0 L * ?  last day of every month"],
        ]}
      />
      <SubLabel color={AMBER}>Common examples</SubLabel>
      <DataTable
        headers={["Expression", "When it runs"]}
        rows={[
          ["0 * * * * *", "Every minute (at second 0)"],
          ["0 */5 * * * *", "Every 5 minutes"],
          ["0 0 * * * *", "Every hour, on the hour"],
          ["0 0 2 * * *", "Every day at 2:00 AM"],
          ["0 0 9 * * MON-FRI", "Weekdays at 9:00 AM"],
          ["0 30 23 * * SUN", "Every Sunday at 11:30 PM"],
          ["0 0 0 1 * *", "First day of every month at midnight"],
          ["0 0 0 1 1 *", "Every New Year's Day at midnight"],
        ]}
      />
      <CodeBlock
        language="java"
        code={`@Scheduled(cron = "0 0 9 * * MON-FRI", zone = "Asia/Kolkata")   // always pin the time zone
public void sendDailyReport() { ... }

@Scheduled(cron = "\${jobs.cleanup.cron}")                      // externalise it in properties
public void cleanup() { ... }`}
      />
    </section>

    <Divider />

    {/* ── ASYNC ── */}
    <section id="async" style={{ marginBottom: "52px" }}>
      <SectionHeading>Async Tasks in Spring Boot</SectionHeading>
      <P>
        By default, scheduled tasks are blocking. In the example below, task1 will NOT run every 5 seconds, because
        the long-running task2 holds the scheduler thread.
      </P>
      <CodeBlock
        language="java"
        code={`@Scheduled(fixedRate = 5000)
public void task1() { System.out.println("Task 1"); }

@Scheduled(fixedRate = 5000)
public void task2() throws InterruptedException {
    Thread.sleep(20000);     // long-running, blocks the scheduler thread
}`}
      />
      <P>
        To stop task2 from blocking task1, run them in separate threads by adding <C>@Async</C> to the methods. You
        also need <C>@EnableAsync</C>.
      </P>
      <CodeBlock
        language="java"
        code={`@Configuration
@EnableAsync
@EnableScheduling
public class AsyncConfig { }

@Component
public class Jobs {

    @Async
    @Scheduled(fixedRate = 5000)
    public void task1() { System.out.println("Task 1 on " + Thread.currentThread().getName()); }

    @Async
    @Scheduled(fixedRate = 5000)
    public void task2() throws InterruptedException { Thread.sleep(20000); }
}`}
      />
      <Callout title="The default executor trap">
        With a default setup, @Async may use an executor that places no limit on the number of threads it creates. If
        a job is triggered more frequently than it completes, continuously created threads can lead to memory
        problems. Provide a custom Executor bean and reference it by name in <C>@Async</C>.
      </Callout>
      <CodeBlock
        language="java"
        code={`@Configuration
@EnableAsync
public class AsyncExecutorConfig {

    @Bean(name = "taskExecutor")
    public Executor taskExecutor() {
        ThreadPoolTaskExecutor executor = new ThreadPoolTaskExecutor();
        executor.setCorePoolSize(5);
        executor.setMaxPoolSize(10);
        executor.setQueueCapacity(50);                          // bounded queue
        executor.setThreadNamePrefix("async-");
        executor.setRejectedExecutionHandler(new ThreadPoolExecutor.CallerRunsPolicy());
        executor.initialize();
        return executor;
    }
}

@Service
public class NotificationService {

    @Async("taskExecutor")                                      // use our bounded pool
    public void sendEmail(String to) {
        // runs in a separate thread, the caller returns immediately
    }

    @Async("taskExecutor")
    public CompletableFuture<String> fetchReport() {            // return a result asynchronously
        return CompletableFuture.completedFuture("report-ready");
    }
}`}
      />
      <SubLabel color={AMBER}>@Async gotchas</SubLabel>
      <DataTable
        headers={["Gotcha", "Why it happens", "Fix"]}
        rows={[
          ["Seems to do nothing", "Forgot @EnableAsync", "Add it to a @Configuration class"],
          ["Self-invocation runs synchronously", "Spring uses proxies, and this.method() bypasses the proxy", "Move the method into another bean"],
          ["Method is private", "A proxy can only intercept public methods", "Make it public"],
          ["Exceptions vanish", "A void @Async method's exception never reaches the caller", "Return CompletableFuture, or set an AsyncUncaughtExceptionHandler"],
          ["SecurityContext / MDC missing", "They are thread-bound (ThreadLocal)", "Propagate them with a TaskDecorator"],
        ]}
      />
    </section>

    <Divider />

    {/* ── TOMCAT ── */}
    <section id="tomcat" style={{ marginBottom: "52px" }}>
      <SectionHeading>Tomcat Server Threading Model</SectionHeading>
      <P>
        Tomcat is a popular open source servlet container in the Java ecosystem and the default container for Spring
        Boot web applications. The web server uses a thread pool to process incoming HTTP requests:
      </P>
      <Grid min={240}>
        <InfoCard name="1. Request arrives" tag="worker thread" desc="A thread is taken from the HTTP thread pool, commonly called the worker threads." />
        <InfoCard name="2. Processing" tag="controller logic" desc="The thread processes the request, for example by executing the controller logic." />
        <InfoCard name="3. Completion" tag="back to pool" desc="Once completed, the thread is returned to the pool and can serve the next request." />
      </Grid>
      <P>
        If the application logic is slow, for example waiting on a database call or processing a long task, the
        thread stays blocked and cannot handle new requests. If the request involves an asynchronous operation (such
        as <C>@Async</C> or <C>DeferredResult</C>), the work is handed off to a callback thread from an executor, and
        the Tomcat thread is freed to handle other requests.
      </P>
      <BlogImage src={IMG.tomcatBlocking} caption="1. Tomcat Blocking Flow — the worker thread is held for the entire request" />
      <BlogImage src={IMG.tomcatAsync} caption="2. Tomcat Async (Non-blocking) Flow — the worker thread is released while work runs elsewhere" />
      <CodeBlock
        language="java"
        code={`@GetMapping("/report")
public CompletableFuture<String> report() {
    return reportService.generateAsync();     // the Tomcat thread is freed immediately
}`}
      />
      <SubLabel color={AMBER}>Default configurations</SubLabel>
      <DataTable
        headers={["Setting", "Default", "Property"]}
        rows={[
          ["Maximum threads", "200", "server.tomcat.threads.max"],
          ["Minimum idle threads", "10", "server.tomcat.threads.min-spare"],
          ["Accept queue (backlog)", "100", "server.tomcat.accept-count"],
          ["Max simultaneous connections", "8192", "server.tomcat.max-connections"],
        ]}
      />
      <CodeBlock
        language="properties"
        code={`server.tomcat.threads.max=200
server.tomcat.threads.min-spare=10
# accept-count: how many connections may queue once all worker threads are busy.
# When this limit is exceeded, new connections are refused.
server.tomcat.accept-count=100`}
      />
      <Callout title="Why this matters" accent="#7EBF8E">
        With 200 worker threads, at most 200 requests are processed at once. Request 201 waits in the accept queue,
        and once that fills up, new connections are turned away. Slow blocking code quietly eats your thread pool. On
        Spring Boot 3.2+ with Java 21, <C>spring.threads.virtual.enabled=true</C> lets Tomcat handle each request on
        a virtual thread.
      </Callout>
    </section>

    <Divider />

    {/* ── SINGLETON ── */}
    <section id="singleton" style={{ marginBottom: "52px" }}>
      <SectionHeading>Most Important: Singleton Beans & Thread Safety</SectionHeading>
      <P>
        Spring Beans default to Singleton scope, which means there is only ever one instance of each while your
        application runs. Your Controllers, Services and Repositories are shared by multiple threads, and therefore by
        multiple user requests running at the same time.
      </P>
      <Grid min={260}>
        <OutcomeItem text="Design all of these components to be stateless." />
        <OutcomeItem text="User state should only exist in parameters and inside functions." />
        <OutcomeItem text="It is fine for a Repository to store the database URL, username and password. These values are not user-specific." />
      </Grid>
      <CodeBlock
        language="java"
        code={`// BAD - a singleton holding per-user state. Concurrent requests overwrite each other.
@Service
public class ProfileService {
    private User currentUser;                      // shared by ALL threads

    public String greet(User user) {
        this.currentUser = user;
        return "Hello " + currentUser.getName();   // may greet the WRONG user
    }
}

// GOOD - stateless. State lives in parameters and local variables.
@Service
public class ProfileService {
    public String greet(User user) {
        return "Hello " + user.getName();
    }
}`}
      />
      <Callout title="If you truly need shared state">
        Use <C>AtomicInteger</C>, <C>ConcurrentHashMap</C>, immutable objects or proper locking, never a plain
        HashMap or int counter inside a singleton.
      </Callout>
    </section>

    <Divider />

    {/* ── CHEAT SHEET ── */}
    <section id="cheat-sheet" style={{ marginBottom: "52px" }}>
      <SectionHeading>Quick Cheat Sheet</SectionHeading>
      <DataTable
        headers={["I want to", "Use"]}
        rows={[
          ["Run a task, no result needed", "Runnable + executor.execute()"],
          ["Run a task and get a result", "Callable + executor.submit() returning a Future"],
          ["Chain async steps without blocking", "CompletableFuture"],
          ["Combine several async results", "thenCombine() / allOf() / anyOf()"],
          ["Reuse threads efficiently", "ThreadPoolExecutor with a bounded queue"],
          ["Millions of concurrent blocking I/O tasks", "Virtual threads (Java 21+)"],
          ["Run something every N ms", "@Scheduled(fixedRate / fixedDelay)"],
          ["Run at a calendar time", "@Scheduled(cron = ...)"],
          ["Offload a method from the caller's thread", "@Async(customExecutor) + @EnableAsync"],
          ["Free Tomcat threads on slow endpoints", "Return CompletableFuture / DeferredResult"],
          ["Keep controllers, services and repositories safe", "Stay stateless"],
        ]}
      />
    </section>

    <Divider />

    {/* ── LEARNING OUTCOMES ── */}
    <section id="learning" style={{ marginBottom: "52px" }}>
      <SectionHeading>Learning Outcomes</SectionHeading>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "6px",
          marginBottom: "28px",
        }}
      >
        {[
          "Thread fundamentals, states and the life cycle",
          "Platform threads vs virtual threads in Java 21",
          "Runnable vs Callable",
          "Executor Framework and thread pools",
          "Future vs CompletableFuture pipelines",
          "@Scheduled, TaskScheduler and cron expressions",
          "@Async with custom bounded executors",
          "Tomcat's blocking vs async request handling",
          "Thread-safe design with stateless singleton beans",
        ].map((item) => (
          <OutcomeItem key={item} text={item} />
        ))}
        <OutcomeItem text="Structured concurrency and reactive programming (coming soon)" dim />
      </div>

      <blockquote
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontStyle: "italic",
          fontSize: "14px",
          color: "rgba(254,250,224,0.6)",
          borderLeft: `3px solid ${AMBER}`,
          margin: "0 0 28px",
          padding: "4px 0 4px 16px",
          lineHeight: 1.7,
        }}
      >
        Concurrency is not about doing many things at once. It is about never making the next thing wait for no
        reason.
      </blockquote>

      <a
        href="https://github.com/ARONAGENT"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "8px",
          fontFamily: "'JetBrains Mono', monospace",
          fontWeight: 500,
          fontSize: "11px",
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          color: CREAM,
          background: AMBER,
          border: "none",
          padding: "13px 28px",
          borderRadius: "4px",
          cursor: "pointer",
          textDecoration: "none",
          transition: "background 0.2s",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.background = "#A85A1A")}
        onMouseLeave={(e) => (e.currentTarget.style.background = AMBER)}
      >
        View on GitHub →
      </a>
    </section>
  </BlogLayout>
);

export default AsyncProgrammingBlog;