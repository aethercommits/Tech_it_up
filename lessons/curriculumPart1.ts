import { Lesson } from '@/utils/types';

export const CURRICULUM_PART_1: Lesson[] = [
  {
    order: 1,
    slug: 'computer-basics',
    title: 'Computer Basics & How Machines Think',
    shortTitle: 'Computer Basics',
    track: 'foundations',
    difficulty: 'Beginner',
    durationMins: 15,
    xpReward: 100,
    animationType: 'cpu',
    summaryTag: 'CPU, RAM, binary, GPUs & memory',
    tags: ['hardware', 'binary', 'cpu', 'gpu', 'ram'],
    simpleExplanation:
      'A computer is an ultra-fast calculator that only understands two symbols: **0 (OFF)** and **1 (ON)**. Inside it, a **CPU** acts like a sharp chef following recipe steps one at a time, **RAM** is the kitchen counter holding ingredients right now, **Storage (SSD)** is the pantry where files stay forever, and a **GPU** is a stadium full of 10,000 tiny chefs chopping vegetables in parallel — which is why GPUs power modern AI!',
    realWorldAnalogy:
      'Think of studying at a desk: your **backpack/bookshelf** is the SSD (slow, huge, permanent), your **open desk surface** is RAM (fast, temporary), and **your brain** is the CPU (does the thinking). A **GPU** is inviting 1,000 friends to solve easy math flashcards at the exact same second.',
    visualDiagram: {
      title: 'How Data Moves Through a Computer',
      nodes: [
        { label: 'Input', sub: 'Keyboard, Mic, Camera' },
        { label: 'RAM', sub: 'Active Workspace' },
        { label: 'CPU / GPU', sub: 'Executes 0s & 1s' },
        { label: 'SSD', sub: 'Saves Permanently' },
        { label: 'Output', sub: 'Screen, Audio, API' },
      ],
    },
    stepByStep: [
      'Every letter, photo, and sound is converted into binary numbers (bits: 0s and 1s).',
      'Your program lives on the SSD until you launch it; the OS copies it into fast RAM.',
      'The CPU executes Fetch → Decode → Execute cycles billions of times per second.',
      'Heavy matrix math (like training neural networks) is dispatched to thousands of GPU cores in parallel.',
      'Results return to RAM and render on your screen or save back to disk.',
    ],
    flowchart: [
      { label: 'Start App', detail: 'Load instructions from SSD', tone: 'cyan' },
      { label: 'Copy to RAM', detail: 'Fast byte-addressable memory', tone: 'purple' },
      { label: 'CPU / GPU Compute', detail: 'ALU & Tensor cores crunch math', tone: 'pink' },
      { label: 'Store & Display', detail: 'Write result to screen/disk', tone: 'emerald' },
    ],
    codeExample: `# Binary & Hardware Speed Intuition
bytes_in_kb = 1024
mb_size = 5
total_bits = mb_size * bytes_in_kb * bytes_in_kb * 8

print("File size (MB):", mb_size)
print("Total bits:", total_bits)

# CPU (sequential) vs GPU (parallel) demo
tasks = 10000
cpu_ms = tasks * 0.05
gpu_ms = (tasks / 256) * 0.08
print("Estimated CPU time (ms):", round(cpu_ms, 2))
print("Estimated GPU time (ms):", round(gpu_ms, 2))`,
    codeHint: 'Try changing `tasks = 50000` or `mb_size = 12` to see how GPU parallelism widens the gap.',
    expectedOutput: `File size (MB): 5\nTotal bits: 41943040\nEstimated CPU time (ms): 500\nEstimated GPU time (ms): 3.13`,
    outputChart: {
      title: 'Compute Time Comparison (ms, lower is faster)',
      labels: ['1K Ops', '5K Ops', '10K Ops', '25K Ops', '50K Ops'],
      series: [
        { label: 'CPU Sequential', values: [50, 250, 500, 1250, 2500], color: '#ec4899' },
        { label: 'GPU Parallel', values: [0.3, 1.5, 3.1, 7.8, 15.6], color: '#00f0ff' },
      ],
    },
    realWorldUseCases: [
      { title: 'Image Pixel Storage', scenario: 'A 1080p selfie stores 2M pixels × 3 RGB bytes.', input: '1920 × 1080 × 3 bytes', output: '~6.2 MB raw RAM buffer' },
      { title: 'AI Model Memory (VRAM)', scenario: 'Estimating if a 7B parameter LLM fits on your GPU.', input: '7B params × 2 bytes (FP16)', output: '~14 GB GPU VRAM needed' },
      { title: 'Latency Budgeting', scenario: 'Real-time voice AI must reply before users notice lag.', input: 'Mic → Model → Speaker', output: 'Target < 300 ms total' },
    ],
    industryApplications: [
      { company: 'NVIDIA', application: 'Tensor Core GPUs accelerate deep learning training by 100×.' },
      { company: 'Apple', application: 'Unified memory shares RAM seamlessly between CPU, GPU, and Neural Engine.' },
      { company: 'Google', application: 'Custom TPUs run large-scale Gemini training and inference clusters.' },
    ],
    practiceQuestions: [
      {
        question: 'Which component loses its data when you turn the computer off?',
        options: ['SSD Storage', 'RAM', 'USB Flash Drive', 'Hard Disk'],
        answerIndex: 1,
        explanation: 'RAM is volatile temporary memory — super fast, but cleared on power off.',
      },
      {
        question: 'Why do AI engineers prefer GPUs over CPUs for training neural networks?',
        options: ['GPUs have larger keyboards', 'GPUs run thousands of simple math operations in parallel', 'GPUs need no electricity', 'CPUs cannot store numbers'],
        answerIndex: 1,
        explanation: 'Neural networks rely heavily on parallel matrix multiplication, which GPUs excel at.',
      },
    ],
    miniProject: {
      title: 'LLM VRAM Estimator',
      goal: 'Calculate how much GPU memory any model needs in FP32, FP16, and INT4 quantization.',
      steps: [
        'Store model sizes in billions: 1B, 7B, 13B, 70B.',
        'Multiply by bytes per parameter (4 for FP32, 2 for FP16, 0.5 for INT4).',
        'Add 20% overhead for KV cache and print if it fits on a 16GB or 24GB GPU.',
      ],
      bonus: 'Flag which cloud GPU instance fits each model size.',
    },
    commonMistakes: [
      { mistake: 'Confusing RAM with SSD storage size.', fix: 'RAM holds active apps & tensors; SSD stores files long-term.' },
      { mistake: 'Ignoring GPU VRAM limits before loading a big model.', fix: 'Estimate bytes × parameters × 1.2 overhead before running.' },
    ],
    interviewQuestions: [
      { question: 'What is the difference between CPU and GPU architecture?', answer: 'CPUs have few powerful cores optimized for low-latency sequential control flow; GPUs have thousands of smaller cores optimized for high-throughput parallel SIMD/matrix compute.' },
      { question: 'How much VRAM does a 7B parameter model need in FP16?', answer: '7 billion × 2 bytes ≈ 14 GB just for weights, plus ~2–4 GB for activations and KV cache.' },
    ],
    summary: [
      'Computers encode everything as binary 0s and 1s.',
      'SSD = permanent pantry, RAM = fast counter, CPU = sequential chef, GPU = parallel army.',
      'Memory bandwidth and VRAM often bottleneck AI systems more than raw FLOPs.',
    ],
  },
  {
    order: 2,
    slug: 'python',
    title: 'Python Programming for AI Engineers',
    shortTitle: 'Python',
    track: 'foundations',
    difficulty: 'Beginner',
    durationMins: 30,
    xpReward: 150,
    animationType: 'python-memory',
    summaryTag: 'Variables, loops, functions, lists & dicts',
    tags: ['python', 'variables', 'loops', 'functions', 'dict', 'list'],
    simpleExplanation:
      'Python is like writing clear English recipes for a computer. **Variables** are labeled jars holding values (like `student_marks = 94`), **Lists** are numbered shopping carts, **Dictionaries** are user profile cards with key→value pairs, **Loops** repeat chores like scanning ATM transactions, and **Functions** are reusable machines like a calculator!',
    realWorldAnalogy:
      'Think of your bedroom: labeled boxes are **variables**, a row of sneakers is a **list**, your school ID card (Name, Grade, Roll No) is a **dictionary**, folding 10 shirts one by one is a **loop**, and a microwave with a "Reheat" button is a **function**.',
    visualDiagram: {
      title: 'Python Core Building Blocks',
      nodes: [
        { label: 'Variables', sub: 'marks = 94' },
        { label: 'Lists', sub: 'cart = ["milk", "eggs"]' },
        { label: 'Dicts', sub: 'user = {"name": "Aarav"}' },
        { label: 'Loops', sub: 'for tx in atm_log:' },
        { label: 'Functions', sub: 'def calc(a, b):' },
      ],
    },
    stepByStep: [
      'Store data in clearly named variables (`bank_balance = 12500.50`, `temperature = 28.4`).',
      'Group ordered items in lists (`shopping_cart`) and labeled facts in dicts (`user_profile`).',
      'Use `if / elif / else` to make decisions and `for` loops to process collections.',
      'Bundle reusable logic inside clean functions with `def` and `return`.',
      'Combine them to build calculators, scrapers, data pipelines, and AI APIs!',
    ],
    flowchart: [
      { label: 'Variables & Types', detail: 'int, float, str, bool', tone: 'cyan' },
      { label: 'Collections', detail: 'list, dict, tuple, set', tone: 'purple' },
      { label: 'Control Flow', detail: 'if checks & for/while loops', tone: 'pink' },
      { label: 'Functions', detail: 'def reusable logic & return', tone: 'emerald' },
    ],
    codeExample: `# Real-world Python: Marks, Bank Balance, Cart, ATM Loop & Calculator
student_marks = 92
bank_balance = 12500
temperature = 29.5
print(f"Marks: {student_marks}, Balance: {bank_balance}, Temp: {temperature}C")

# List: Shopping cart
shopping_cart = ["Laptop Stand", "USB-C Hub", "Mechanical Keycaps"]
shopping_cart.append("Webcam")
print("Cart items:", len(shopping_cart), shopping_cart)

# Dictionary: User profile
user_profile = {"name": "Riya", "role": "AI Learner", "streak": 12}
print("Profile:", user_profile["name"], "-", user_profile["role"])

# Loop: ATM transaction history
transactions = [5000, -1200, -450, 2000]
for tx in transactions:
    bank_balance += tx
print("Updated ATM Balance:", bank_balance)

# Function: Calculator
def calculate(a, b):
    return round((a + b) / 2, 2)

print("Average score:", calculate(88, 96))`,
    codeHint: 'Add another transaction like `-1500` to `transactions` and re-run to watch the final balance update!',
    expectedOutput: `Marks: 92, Balance: 12500, Temp: 29.5C\nCart items: 4 ['Laptop Stand', 'USB-C Hub', 'Mechanical Keycaps', 'Webcam']\nProfile: Riya - AI Learner\nUpdated ATM Balance: 17850\nAverage score: 92`,
    outputChart: {
      title: 'Running ATM Bank Balance After Each Transaction',
      labels: ['Start', '+5000', '-1200', '-450', '+2000'],
      series: [{ label: 'Balance', values: [12500, 17500, 16300, 15850, 17850], color: '#00f0ff' }],
    },
    realWorldUseCases: [
      { title: 'Student Gradebook', scenario: 'Track marks, compute average & letter grade.', input: '[88, 92, 79, 95]', output: 'Avg: 88.5 (Grade A)' },
      { title: 'ATM Ledger Audit', scenario: 'Loop through deposits and withdrawals.', input: '[+5000, -1200, -450]', output: 'Net change: +3350' },
      { title: 'Shopping Cart Checkout', scenario: 'Store item prices and compute tax + discount.', input: '3 items + 18% GST', output: 'Final invoice total' },
    ],
    industryApplications: [
      { company: 'Instagram', application: 'Powers massive Django/Python backend services serving billions of requests.' },
      { company: 'OpenAI', application: 'Primary language for PyTorch research, fine-tuning, and Python SDKs.' },
      { company: 'Netflix', application: 'Automates recommendation pipelines, alerts, and cloud infrastructure.' },
    ],
    practiceQuestions: [
      {
        question: 'Which Python data structure stores key-value pairs like a user profile?',
        options: ['List', 'Dictionary', 'Tuple', 'Integer'],
        answerIndex: 1,
        explanation: 'Dictionaries map unique keys (like "name") directly to values (like "Riya") in O(1) average time.',
      },
      {
        question: 'What is the output of `len([10, 20, 30])`?',
        options: ['2', '3', '30', 'Error'],
        answerIndex: 1,
        explanation: 'There are 3 items in the list (at indices 0, 1, and 2).',
      },
    ],
    miniProject: {
      title: 'Personal Expense & Budget Tracker',
      goal: 'Build a CLI app that records daily expenses, summarizes categories, and warns if you exceed budget.',
      steps: [
        'Store expenses as a list of dicts: `{"item": "Coffee", "category": "Food", "amount": 180}`.',
        'Loop to compute total spending and highest single expense.',
        'Write a function `check_budget(total, limit)` returning status message.',
      ],
      bonus: 'Calculate percentage spent per category and save to JSON.',
    },
    commonMistakes: [
      { mistake: 'Using `=` instead of `==` inside an `if` statement.', fix: '`=` assigns values; `==` compares equality.' },
      { mistake: 'Mixing tabs and spaces in indentation.', fix: 'Always configure 4 spaces per indent level.' },
      { mistake: 'Forgetting that list indexing starts at 0.', fix: 'First element is `items[0]`, last is `items[-1]`.' },
    ],
    interviewQuestions: [
      { question: 'What is the difference between a list and a tuple?', answer: 'Lists are mutable (can append/edit after creation); tuples are immutable (fixed after creation, hashable if contents are immutable, and slightly more memory efficient).' },
      { question: 'Why is dictionary lookup fast?', answer: 'Dictionaries use a hash table under the hood, providing O(1) average-time lookup by key.' },
    ],
    summary: [
      'Variables name your data; lists store ordered sequences; dicts store labeled records.',
      'Loops automate repetition; functions make logic clean and reusable.',
      'Mastering Python fluency unlocks every AI framework from NumPy to PyTorch and FastAPI.',
    ],
  },
  {
    order: 3,
    slug: 'git',
    title: 'Git & GitHub Version Control',
    shortTitle: 'Git',
    track: 'foundations',
    difficulty: 'Beginner',
    durationMins: 18,
    xpReward: 110,
    animationType: 'git-graph',
    summaryTag: 'Commits, branches, merges & PRs',
    tags: ['git', 'github', 'version-control', 'branches'],
    simpleExplanation:
      'Git is a **video game save-point system** for your code. Every `commit` saves a snapshot you can rewind to anytime. **Branches** let you try crazy new ideas in a parallel universe without breaking the main working game!',
    realWorldAnalogy:
      'Imagine writing a school essay: instead of naming files `essay_final_v2_REALLY_FINAL.docx`, Git tracks every edit cleanly inside one folder and lets teammates write separate paragraphs without overwriting each other.',
    visualDiagram: {
      title: 'Standard Team Git Workflow',
      nodes: [
        { label: 'Working Dir', sub: 'Edit files' },
        { label: 'Staging Area', sub: 'git add .' },
        { label: 'Local Commit', sub: 'git commit -m' },
        { label: 'GitHub Remote', sub: 'git push' },
        { label: 'Pull Request', sub: 'Review & merge' },
      ],
    },
    stepByStep: [
      'Initialize a repo with `git init` or copy an existing one with `git clone`.',
      'Create a feature branch (`git checkout -b feat/rag-search`) before editing code.',
      'Stage intentional changes with `git add` and inspect them via `git status` / `git diff`.',
      'Save clean, atomic checkpoints with descriptive `git commit -m "..."` messages.',
      'Push to GitHub and open a Pull Request for automated tests and peer review.',
    ],
    flowchart: [
      { label: 'Branch Out', detail: 'Isolate your experiment', tone: 'cyan' },
      { label: 'Edit & Test', detail: 'Verify code & metrics', tone: 'purple' },
      { label: 'Commit Snapshot', detail: 'Clear message + SHA hash', tone: 'pink' },
      { label: 'PR & Merge', detail: 'Integrate into main safely', tone: 'emerald' },
    ],
    codeExample: `# Simulate tracking ML experiment commits
commits = [
    {"id": "a1b2c3", "branch": "main", "accuracy": 0.78},
    {"id": "d4e5f6", "branch": "feat/tuning", "accuracy": 0.84},
    {"id": "g7h8i9", "branch": "feat/tuning", "accuracy": 0.89}
]

best_acc = 0
best_commit = ""
for c in commits:
    print(c["id"], c["branch"], "-> acc:", c["accuracy"])
    if c["accuracy"] > best_acc:
        best_acc = c["accuracy"]
        best_commit = c["id"]

print("Best model checkpoint to merge:", best_commit, best_acc)`,
    codeHint: 'Add a fourth commit on `feat/ensemble` with accuracy `0.92` and re-run!',
    expectedOutput: `a1b2c3 main -> acc: 0.78\nd4e5f6 feat/tuning -> acc: 0.84\ng7h8i9 feat/tuning -> acc: 0.89\nBest model checkpoint to merge: g7h8i9 0.89`,
    outputChart: {
      title: 'Model Accuracy Across Git Commits',
      labels: ['a1b2c3 (main)', 'd4e5f6 (tune)', 'g7h8i9 (tune)', 'Merge main'],
      series: [{ label: 'Validation Accuracy (%)', values: [78, 84, 89, 89], color: '#a855f7' }],
    },
    realWorldUseCases: [
      { title: 'Rollback Bad Prompt', scenario: 'A prompt update drops chatbot quality.', input: 'git revert HEAD', output: 'Instant rollback in 2 seconds' },
      { title: 'Parallel Experiments', scenario: 'Test LoRA vs full fine-tune safely.', input: '2 isolated branches', output: 'Merge only the winner' },
      { title: 'Portfolio Proof', scenario: 'Recruiters inspect your commit history.', input: 'Clean README + PRs', output: 'Verified engineering discipline' },
    ],
    industryApplications: [
      { company: 'Microsoft / GitHub', application: 'Hosts 100M+ developers and automated CI/CD Actions workflows.' },
      { company: 'Hugging Face', application: 'Uses Git + Git LFS to version open-source models and datasets.' },
    ],
    practiceQuestions: [
      {
        question: 'Which command moves edited files into the staging area?',
        options: ['git push', 'git add', 'git branch', 'git clone'],
        answerIndex: 1,
        explanation: '`git add` prepares selected changes for the next commit snapshot.',
      },
      {
        question: 'Why should you avoid committing large API keys or `.env` files to Git?',
        options: ['They make fonts ugly', 'Anyone with repo access can steal secrets forever from history', 'Git only stores Python files', 'It disables autocomplete'],
        answerIndex: 1,
        explanation: 'Always put `.env`, API keys, and huge model weights inside `.gitignore`.',
      },
    ],
    miniProject: {
      title: 'AI Experiment Git Repository',
      goal: 'Create a clean repo with `.gitignore`, feature branch, two commits, and a polished README.',
      steps: ['Run `git init` and add `.gitignore` excluding `__pycache__`, `.env`, and `*.pt`.', 'Commit baseline code on `main`, then branch `feat/metrics`.', 'Merge via PR or `git merge` and tag release `v1.0`.'],
      bonus: 'Add a GitHub Actions workflow running `pytest` on every push.',
    },
    commonMistakes: [
      { mistake: 'Pushing API keys directly into GitHub.', fix: 'Use `.env` files and list `.env` in `.gitignore`.' },
      { mistake: 'Committing everything with `"update"` as the message.', fix: 'Write meaningful messages: `"Add validation split to spam trainer"`.' },
    ],
    interviewQuestions: [
      { question: 'Difference between `git merge` and `git rebase`?', answer: '`merge` preserves exact branch history with a merge commit; `rebase` replays your commits onto a new base for a linear history.' },
      { question: 'How do you undo a commit already pushed to a shared branch?', answer: 'Use `git revert <sha>` to create a safe reversing commit rather than rewriting shared history with `reset --hard`.' },
    ],
    summary: [
      'Git protects your work with immutable commit snapshots.',
      'Use branches for every experiment and `.gitignore` to keep secrets/weights out.',
      'Clean commits and PRs are a huge signal to engineering teams.',
    ],
  },
  {
    order: 4,
    slug: 'linux',
    title: 'Linux & Command Line Mastery',
    shortTitle: 'Linux',
    track: 'foundations',
    difficulty: 'Beginner',
    durationMins: 20,
    xpReward: 120,
    animationType: 'linux-terminal',
    summaryTag: 'Shell, pipes, SSH, processes & GPUs',
    tags: ['linux', 'bash', 'terminal', 'ssh', 'cli'],
    simpleExplanation:
      'Linux is the **engine room** behind 95% of cloud servers and AI training GPUs. Instead of clicking tiny icons with a mouse, you type short superpowers (`ls`, `cd`, `grep`, `cat`) that let you chain tools together like Lego pipes!',
    realWorldAnalogy:
      'Using a mouse GUI is like ordering one food item at a time by pointing at pictures; using the Linux terminal is like speaking directly to the kitchen chef and ordering 50 custom meals in one sentence.',
    visualDiagram: {
      title: 'Unix Pipe Philosophy',
      nodes: [
        { label: 'cat logs.txt', sub: 'Read raw stream' },
        { label: 'grep ERROR', sub: 'Filter lines' },
        { label: 'sort', sub: 'Order alphabetically' },
        { label: 'wc -l', sub: 'Count matches' },
      ],
    },
    stepByStep: [
      'Navigate confidently with `pwd`, `ls -la`, `cd`, `mkdir`, `cp`, `mv`, and `rm`.',
      'Inspect datasets & logs fast using `head`, `tail -f`, `cat`, and `grep`.',
      'Chain commands with pipes `|` to analyze huge files without opening Excel.',
      'Monitor running AI jobs using `htop`, `ps aux`, and `nvidia-smi`.',
      'Connect securely to remote cloud GPU machines with `ssh`.',
    ],
    flowchart: [
      { label: 'Connect SSH', detail: 'Remote GPU server shell', tone: 'cyan' },
      { label: 'Activate venv', detail: 'Isolated Python packages', tone: 'purple' },
      { label: 'Run & Pipe Logs', detail: 'python train.py | tee log.txt', tone: 'pink' },
      { label: 'Monitor Health', detail: 'nvidia-smi & tail -f log.txt', tone: 'emerald' },
    ],
    codeExample: `# Simulate log-filtering pipeline (like grep "ERROR" | wc -l)
logs = [
    "INFO: Epoch 1 loss=0.92",
    "ERROR: CUDA out of memory",
    "INFO: Reducing batch size to 16",
    "INFO: Epoch 2 loss=0.61",
    "ERROR: Connection timeout"
]

errors = []
for line in logs:
    if "ERROR" in line:
        errors.append(line)
        print("MATCH:", line)

print("Total errors found:", len(errors))`,
    codeHint: 'Change `"ERROR"` to `"Epoch"` to count training epochs in the logs.',
    expectedOutput: `MATCH: ERROR: CUDA out of memory\nMATCH: ERROR: Connection timeout\nTotal errors found: 2`,
    outputChart: {
      title: 'Log Event Breakdown',
      labels: ['INFO', 'ERROR', 'WARN', 'DEBUG'],
      series: [{ label: 'Count', values: [3, 2, 1, 0], color: '#10b981' }],
    },
    realWorldUseCases: [
      { title: 'Live Training Logs', scenario: 'Watch loss drop on a remote server.', input: 'tail -f train.log', output: 'Real-time streaming updates' },
      { title: 'GPU Health Check', scenario: 'Verify PyTorch is utilizing VRAM.', input: 'nvidia-smi', output: '98% GPU util, 18/24 GB VRAM' },
      { title: 'Fast Dataset Check', scenario: 'Count rows in a 2 GB CSV.', input: 'wc -l train.csv', output: '4,280,104 rows in < 1s' },
    ],
    industryApplications: [
      { company: 'AWS / GCP / Azure', application: 'Almost all cloud AI nodes run Ubuntu/Debian Linux containers.' },
      { company: 'Meta AI', application: 'Orchestrates thousands of Linux GPU nodes with Slurm and PyTorch.' },
    ],
    practiceQuestions: [
      {
        question: 'Which symbol pipes the output of one Linux command into the next?',
        options: ['&', '|', '$', '#'],
        answerIndex: 1,
        explanation: 'The pipe `|` connects stdout of the left command directly to stdin of the right command.',
      },
      {
        question: 'Which command checks NVIDIA GPU memory usage?',
        options: ['ls -gpu', 'nvidia-smi', 'cd /gpu', 'chmod'],
        answerIndex: 1,
        explanation: '`nvidia-smi` shows GPU utilization, temperature, running processes, and VRAM.',
      },
    ],
    miniProject: {
      title: 'Automated Training Log Analyzer',
      goal: 'Use bash pipes or Python CLI to extract warnings, errors, and final loss from logs.',
      steps: ['Generate a sample 100-line training log.', 'Count `ERROR` and `WARN` entries.', 'Print the best epoch accuracy automatically.'],
      bonus: 'Schedule it daily using `cron`.',
    },
    commonMistakes: [
      { mistake: 'Running `rm -rf` on the wrong directory without checking `pwd`.', fix: 'Always inspect with `ls` first and avoid wildcards carelessly.' },
      { mistake: 'Installing packages globally instead of inside a virtual env.', fix: 'Use `python -m venv .venv` to isolate every project.' },
    ],
    interviewQuestions: [
      { question: 'What does `chmod +x script.sh` do?', answer: 'It adds executable permission so the script can be run directly as `./script.sh`.' },
      { question: 'How do you keep a training script running after closing SSH?', answer: 'Use `tmux`, `screen`, or `nohup python train.py > log.txt 2>&1 &`.' },
    ],
    summary: [
      'The terminal unlocks cloud GPUs, containers, and ultra-fast file processing.',
      'Master navigation, pipes (`|`), `grep`, `ssh`, `venv`, and `nvidia-smi`.',
      'Small composable commands beat fragile manual workflows.',
    ],
  },
  {
    order: 5,
    slug: 'math',
    title: 'Math Intuition for AI (Linear Algebra, Calculus & Probability)',
    shortTitle: 'Math',
    track: 'data',
    difficulty: 'Intermediate',
    durationMins: 32,
    xpReward: 170,
    animationType: 'gradient-descent',
    summaryTag: 'Vectors, dot products, gradients & Bayes',
    tags: ['math', 'vectors', 'matrices', 'calculus', 'probability'],
    simpleExplanation:
      'AI math isn’t scary memorization! **Vectors** are just lists of numbers describing something (like `[sweetness, crunch] = [8, 9]`). **Matrices** transform whole batches of vectors at once. **Derivatives / Gradients** simply tell you which way is downhill so a model improves. **Probability** tells you how confident the AI is!',
    realWorldAnalogy:
      'Imagine standing blindfolded on a grassy hill (**loss landscape**). Your feet feel which slope goes down (**gradient**). You take a sensible step (**learning rate**). That single idea trains ChatGPT, self-driving cars, and Netflix!',
    visualDiagram: {
      title: 'The 3 Pillars of AI Math',
      nodes: [
        { label: 'Linear Algebra', sub: 'Data as vectors/matrices' },
        { label: 'Calculus', sub: 'Gradients drive learning' },
        { label: 'Probability', sub: 'Uncertainty & Bayes rule' },
        { label: 'Optimization', sub: 'Find lowest error valley' },
      ],
    },
    stepByStep: [
      'Represent every house, word, or image as a vector of numbers.',
      'Compute similarity with the **dot product** (high when vectors point the same way).',
      'Measure prediction mistakes with a **loss function** like `(pred - actual) ** 2`.',
      'Take the derivative (slope) to move weights opposite the slope: `w = w - lr * grad`.',
      'Use probability (Softmax, Bayes Theorem) to turn raw scores into trustworthy odds.',
    ],
    flowchart: [
      { label: 'Encode Data', detail: 'Turn real world into vectors', tone: 'cyan' },
      { label: 'Compute Score', detail: 'Dot product w · x + b', tone: 'purple' },
      { label: 'Measure Error', detail: 'Loss function value', tone: 'pink' },
      { label: 'Step Downhill', detail: 'w -= lr * gradient', tone: 'emerald' },
    ],
    codeExample: `# Live Gradient Descent: minimize loss(w) = (w - 3)^2
w = -4.0
lr = 0.25

print("Starting weight:", w)
for step in range(8):
    loss = (w - 3) ** 2
    grad = 2 * (w - 3)
    w = w - lr * grad
    print(f"Step {step+1}: w={w:.3f}, loss={loss:.3f}")

# Cosine / Dot product similarity between two user tastes
movie_a = [0.9, 0.2, 0.8]
movie_b = [0.85, 0.1, 0.9]
dot = movie_a[0]*movie_b[0] + movie_a[1]*movie_b[1] + movie_a[2]*movie_b[2]
print("Taste similarity dot product:", round(dot, 3))`,
    codeHint: 'Try setting `lr = 0.95` (too huge!) vs `lr = 0.05` (slow!) to see learning rate magic.',
    expectedOutput: `Starting weight: -4\nStep 1: w=-0.500, loss=49.000\nStep 2: w=1.250, loss=12.250\nStep 3: w=2.125, loss=3.063\nStep 4: w=2.563, loss=0.766\nStep 5: w=2.781, loss=0.191\nStep 6: w=2.891, loss=0.048\nStep 7: w=2.945, loss=0.012\nStep 8: w=2.973, loss=0.003\nTaste similarity dot product: 1.505`,
    outputChart: {
      title: 'Gradient Descent Loss Curve',
      labels: ['S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S8'],
      series: [{ label: 'Loss (w-3)²', values: [49, 12.25, 3.06, 0.77, 0.19, 0.05, 0.012, 0.003], color: '#ec4899' }],
    },
    realWorldUseCases: [
      { title: 'Recommendation Similarity', scenario: 'Compare song embeddings with dot product.', input: 'user_vec · song_vec', output: '0.94 match score' },
      { title: 'Spam Probability', scenario: 'Apply Bayes theorem to word frequencies.', input: '"FREE WINNER" in email', output: 'P(spam) = 0.97' },
      { title: 'Neural Weight Updates', scenario: 'Adjust millions of parameters per batch.', input: 'loss.backward()', output: 'Lower loss each epoch' },
    ],
    industryApplications: [
      { company: 'Spotify', application: 'Uses vector dot products in embedding space to generate Discover Weekly.' },
      { company: 'DeepMind', application: 'Combines optimization, calculus, and probability in AlphaFold & RL.' },
    ],
    practiceQuestions: [
      {
        question: 'What happens if the learning rate is way too high?',
        options: ['The model learns perfectly instantly', 'Weights overshoot the minimum and loss can explode', 'Memory disappears', 'Nothing changes'],
        answerIndex: 1,
        explanation: 'Huge steps jump right past the valley bottom and bounce wildly or diverge.',
      },
      {
        question: 'What does a high positive dot product between two normalized vectors mean?',
        options: ['They are unrelated', 'They point in almost the same direction (very similar)', 'One is zero', 'Negative correlation'],
        answerIndex: 1,
        explanation: 'For unit vectors, the dot product equals cosine similarity (1 = identical direction).',
      },
    ],
    miniProject: {
      title: 'Interactive Vector Similarity Engine',
      goal: 'Compute cosine similarity across 5 movies using pure Python lists.',
      steps: ['Define genre score vectors `[action, sci_fi, comedy, romance]`.', 'Write `cosine_similarity(a, b)` using dot product and norms.', 'Recommend the top-2 closest movies to any user pick.'],
      bonus: 'Add mean-centering to remove user rating bias.',
    },
    commonMistakes: [
      { mistake: 'Forgetting to normalize vectors when comparing similarity.', fix: 'Divide dot product by `||a|| * ||b||` so long vectors do not unfairly dominate.' },
      { mistake: 'Using the same learning rate for every problem.', fix: 'Always inspect the loss curve early and tune `lr`.' },
    ],
    interviewQuestions: [
      { question: 'Why is the dot product fundamental to Transformers?', answer: 'Self-attention literally computes `Q · K^T` dot products to measure how strongly every token relates to every other token.' },
      { question: 'What is the difference between L1 and L2 regularization?', answer: 'L1 adds `|w|` driving weak weights exactly to zero (sparsity); L2 adds `w²` smoothly shrinking weights to reduce overfitting.' },
    ],
    summary: [
      'Linear algebra organizes data, calculus optimizes errors, probability quantifies confidence.',
      'Visual intuition beats memorizing formulas blindly.',
      'Gradient descent (`w -= lr * grad`) powers virtually all deep learning.',
    ],
  },
  {
    order: 6,
    slug: 'numpy',
    title: 'NumPy: High-Speed Numerical Arrays',
    shortTitle: 'NumPy',
    track: 'data',
    difficulty: 'Beginner',
    durationMins: 22,
    xpReward: 130,
    animationType: 'numpy-grid',
    summaryTag: 'Vectorization, shapes, broadcasting & pixels',
    tags: ['numpy', 'arrays', 'pixels', 'matrices', 'vectorization'],
    simpleExplanation:
      'Normal Python loops are like painting a wall with a tiny toothbrush. **NumPy** gives you a giant paint roller — it stores numbers side-by-side in C-speed grids (`ndarray`) so you can brighten an entire 4K photo in **one line**!',
    realWorldAnalogy:
      'Think of an Excel sheet packed inside turbocharged RAM: instead of telling a robot "add 10 to cell A1, then A2, then A3…", you shout **"GRID + 10!"** and every cell updates simultaneously.',
    visualDiagram: {
      title: 'Image Pixels as a 3D NumPy Array',
      nodes: [
        { label: 'Height', sub: '1080 rows' },
        { label: 'Width', sub: '1920 cols' },
        { label: 'Channels', sub: '3 (R, G, B)' },
        { label: 'Shape', sub: '(1080, 1920, 3)' },
      ],
    },
    stepByStep: [
      'Create arrays with `np.array(...)`, `np.zeros()`, or `np.arange()`.',
      'Always check `.shape` and `.dtype` first — 80% of AI bugs are shape mismatches!',
      'Slice rows/columns cleanly (`img[:, :, 0]` grabs the Red channel).',
      'Use **broadcasting** (`pixels * 1.2`) to avoid slow Python `for` loops.',
      'Perform matrix multiplication with `@` (`X @ W + b`).',
    ],
    flowchart: [
      { label: 'Load Pixels', detail: 'uint8 array (H, W, 3)', tone: 'cyan' },
      { label: 'Normalize', detail: 'arr / 255.0 -> [0, 1]', tone: 'purple' },
      { label: 'Broadcast Math', detail: 'Fast C/SIMD operations', tone: 'pink' },
      { label: 'Feed Model', detail: 'Batch shape (N, C, H, W)', tone: 'emerald' },
    ],
    codeExample: `import numpy as np

# Image brightness boost on a 3x3 pixel patch (0-255)
pixels = np.array([
    [120, 150, 180],
    [90,  110, 140],
    [200, 210, 220]
])

brightened = np.clip(pixels + 35, 0, 255)
print("Original mean brightness:", pixels.mean())
print("Brightened mean:", brightened.mean())
print("Patch shape:", pixels.shape)`,
    codeHint: 'Change `+ 35` to `- 40` to darken the image pixels while staying clamped within 0–255.',
    expectedOutput: `Original mean brightness: 156.67\nBrightened mean: 191.67\nPatch shape: (3, 3)`,
    outputChart: {
      title: 'Pixel Intensity Before vs After Brightness Boost',
      labels: ['P1', 'P2', 'P3', 'P4', 'P5', 'P6'],
      series: [
        { label: 'Original', values: [120, 150, 180, 90, 110, 140], color: '#64748b' },
        { label: 'Brightened (+35)', values: [155, 185, 215, 125, 145, 175], color: '#00f0ff' },
      ],
    },
    realWorldUseCases: [
      { title: 'Image Pixel Preprocessing', scenario: 'Normalize 0–255 camera frames for neural nets.', input: 'img / 255.0', output: 'Float tensor in [0.0, 1.0]' },
      { title: 'Audio Spectrograms', scenario: 'Transform sound waves via FFT.', input: '16kHz PCM wave', output: 'Mel frequency matrix' },
      { title: 'Fast Embedding Search', scenario: 'Score 100K vectors in milliseconds.', input: 'matrix @ query', output: 'Top-5 semantic matches' },
    ],
    industryApplications: [
      { company: 'NASA', application: 'Processes telescope imagery and spacecraft telemetry matrices with NumPy.' },
      { company: 'PyTorch / JAX', application: 'Both mirror NumPy’s exact array indexing, broadcasting, and shape APIs.' },
    ],
    practiceQuestions: [
      {
        question: 'Why is NumPy dramatically faster than plain Python lists for math?',
        options: ['It uses magic colors', 'Contiguous typed memory + vectorized C/SIMD loops', 'It skips arithmetic', 'It runs inside the browser'],
        answerIndex: 1,
        explanation: 'NumPy packs identical data types tightly in RAM and loops inside compiled C code.',
      },
      {
        question: 'What is the shape of a single 224×224 RGB image?',
        options: ['(224, 3)', '(224, 224, 3)', '(3, 2)', '(224,)'],
        answerIndex: 1,
        explanation: 'Height (224), Width (224), and 3 color channels (Red, Green, Blue).',
      },
    ],
    miniProject: {
      title: 'Mini Image Filter Studio',
      goal: 'Convert an RGB matrix to grayscale, flip it horizontally, and apply brightness clipping.',
      steps: ['Generate a sample 8×8 RGB grid.', 'Compute grayscale via weighted dot product `[0.299, 0.587, 0.114]`.', 'Clip output between 0 and 255.'],
      bonus: 'Implement a 3×3 edge-detection kernel using slicing.',
    },
    commonMistakes: [
      { mistake: 'Writing slow nested `for` loops instead of vectorized array ops.', fix: 'Replace inner loops with broadcasting or `@`.' },
      { mistake: 'Not checking `.shape` before multiplying matrices.', fix: 'For `A @ B`, inner dimensions MUST match: `(m, k) @ (k, n) -> (m, n)`.' },
    ],
    interviewQuestions: [
      { question: 'What is broadcasting in NumPy?', answer: 'Automatic expansion of compatible dimensions (like adding a shape `(3,)` bias vector to a `(100, 3)` batch) without copying data.' },
      { question: 'Difference between a NumPy view and a copy?', answer: 'A view shares memory with the original array (edits mutate both), while a copy allocates independent memory.' },
    ],
    summary: [
      'NumPy is the numerical bedrock of Python AI.',
      'Think in shapes, slices, and vectorized ops instead of element-by-element loops.',
      'Images, audio, embeddings, and weights are all multidimensional arrays.',
    ],
  },
  {
    order: 7,
    slug: 'pandas',
    title: 'Pandas: Real-World Data Analysis',
    shortTitle: 'Pandas',
    track: 'data',
    difficulty: 'Beginner',
    durationMins: 26,
    xpReward: 140,
    animationType: 'pandas-table',
    summaryTag: 'DataFrames, IPL dataset, cleaning & groupby',
    tags: ['pandas', 'dataframe', 'ipl', 'csv', 'cleaning'],
    simpleExplanation:
      'If Excel went to superhero school and learned Python, it would become **Pandas**. A **DataFrame** is a smart table with rows and columns — you can filter an entire **IPL cricket dataset**, fix missing cells, and compute team win rates in 2 lines of code!',
    realWorldAnalogy:
      'Picture a cricket scoreboard operator with voice commands: instead of scrolling 50,000 rows manually, they say **"Group by team, calculate win rate, sort highest first!"** and get the answer instantly.',
    visualDiagram: {
      title: 'Typical Pandas Data Pipeline',
      nodes: [
        { label: 'read_csv()', sub: 'Load IPL / sales data' },
        { label: 'Clean', sub: 'Handle NaN & dtypes' },
        { label: 'Filter', sub: 'df[df.wins >= 8]' },
        { label: 'GroupBy', sub: 'Aggregate KPIs' },
        { label: 'Export', sub: 'ML-ready features' },
      ],
    },
    stepByStep: [
      'Inspect shape, column types, and nulls right away with `df.info()` and `df.isna().sum()`.',
      'Clean dirty strings, duplicates, and missing values before modeling.',
      'Create smart derived features like `win_rate = wins / matches`.',
      'Summarize business questions using `groupby().agg(...)` and `sort_values()`.',
      'Export clean splits to train Machine Learning models without leakage.',
    ],
    flowchart: [
      { label: 'Raw CSV / SQL', detail: 'Messy real-world records', tone: 'cyan' },
      { label: 'Clean & Impute', detail: 'Fix nulls, dates, outliers', tone: 'purple' },
      { label: 'Feature Engineer', detail: 'Ratios, rollups, encodings', tone: 'pink' },
      { label: 'Clean Table', detail: 'Ready for charts & ML', tone: 'emerald' },
    ],
    codeExample: `import pandas as pd

# Real-world example: IPL Season Leaderboard
ipl = pd.DataFrame([
    {"team": "KKR", "matches": 14, "wins": 10, "runs": 2596},
    {"team": "SRH", "matches": 14, "wins": 8,  "runs": 2610},
    {"team": "RR",  "matches": 14, "wins": 9,  "runs": 2444},
    {"team": "CSK", "matches": 14, "wins": 9,  "runs": 2418},
    {"team": "RCB", "matches": 14, "wins": 7,  "runs": 2380}
])
ipl["win_rate"] = (ipl["wins"] / ipl["matches"]).round(2)
print(ipl.sort_values("wins", ascending=False))`,
    codeHint: 'Imagine filtering only playoff contenders with `win_rate >= 0.60` or highest total runs!',
    expectedOutput: `team  matches  wins  runs  win_rate\nKKR        14    10  2596      0.71\nRR         14     9  2444      0.64\nCSK        14     9  2418      0.64\nSRH        14     8  2610      0.57\nRCB        14     7  2380      0.50`,
    outputChart: {
      title: 'IPL Team Wins Comparison',
      labels: ['KKR', 'RR', 'CSK', 'SRH', 'RCB'],
      series: [{ label: 'Wins (out of 14)', values: [10, 9, 9, 8, 7], color: '#38bdf8' }],
    },
    realWorldUseCases: [
      { title: 'IPL Analytics', scenario: 'Compare strike rates across death overs.', input: 'Ball-by-ball CSV', output: 'Top finisher leaderboard' },
      { title: 'E-commerce Churn', scenario: 'Find inactive users before they cancel.', input: 'Orders + logins table', output: 'At-risk customer segment' },
      { title: 'Finance Reconciliation', scenario: 'Join invoices and bank feeds automatically.', input: '2 CSV exports', output: 'Mismatched entries list' },
    ],
    industryApplications: [
      { company: 'Dream11 / ESPNcricinfo', application: 'Powers live player feature engineering and match probability analytics.' },
      { company: 'Stripe', application: 'Transforms transaction logs into fraud-detection features.' },
    ],
    practiceQuestions: [
      {
        question: 'Which Pandas method helps find missing values in every column?',
        options: ['df.isna().sum()', 'df.delete()', 'df.color()', 'df.quit()'],
        answerIndex: 0,
        explanation: '`df.isna()` marks missing cells as True, and `.sum()` counts them per column.',
      },
      {
        question: 'What is `SettingWithCopyWarning` telling you?',
        options: ['Your CPU is overheating', 'You may be mutating a filtered slice instead of a copy', 'Python ran out of names', 'Disk is full'],
        answerIndex: 1,
        explanation: 'Always use `.copy()` or `.loc[mask, col] = val` when modifying filtered DataFrames.',
      },
    ],
    miniProject: {
      title: 'IPL Match Insights Dashboard Data Prep',
      goal: 'Clean an IPL dataset, compute run rate and win %, and export a JSON summary for charts.',
      steps: ['Load team stats CSV.', 'Fill missing values safely.', 'Group by team and export top metrics sorted by net run rate.'],
      bonus: 'Add home vs away win percentage comparison.',
    },
    commonMistakes: [
      { mistake: 'Dropping all rows with any `NaN` blindly.', fix: 'Inspect why data is missing first — impute median/mode or add a missing flag.' },
      { mistake: 'Leaking future columns into training features.', fix: 'Split chronologically when predicting future events!' },
    ],
    interviewQuestions: [
      { question: 'Difference between `.loc` and `.iloc` in Pandas?', answer: '`.loc` selects by label/column name; `.iloc` selects strictly by integer position.' },
      { question: 'How do you handle a 20 GB CSV that does not fit in RAM?', answer: 'Process in chunks (`chunksize=`), downcast dtypes, convert to Parquet, or switch to Polars / DuckDB / Spark.' },
    ],
    summary: [
      'Garbage in, garbage out — 70% of real ML impact comes from clean, smart data prep.',
      'Pandas makes inspecting, filtering, cleaning, and grouping effortless.',
      'Always verify missing values, duplicates, and data leakage.',
    ],
  },
  {
    order: 8,
    slug: 'visualization',
    title: 'Data Visualization & Storytelling',
    shortTitle: 'Visualization',
    track: 'data',
    difficulty: 'Beginner',
    durationMins: 20,
    xpReward: 125,
    animationType: 'chart-anim',
    summaryTag: 'Charts, distributions, correlations & heatmaps',
    tags: ['visualization', 'charts', 'matplotlib', 'd3', 'storytelling'],
    simpleExplanation:
      'Humans can’t spot a hidden pattern inside 10,000 spreadsheet numbers — but our eyes catch it in **0.2 seconds** on a great chart! Data visualization turns raw tables into clear visual stories that convince teams to act.',
    realWorldAnalogy:
      'Reading a table of city temperatures is like reading a phone book; seeing a glowing line chart immediately reveals summer spikes, sudden storms, and weird sensor glitches!',
    visualDiagram: {
      title: 'Choosing the Right Chart Fast',
      nodes: [
        { label: 'Trend Over Time', sub: 'Line Chart' },
        { label: 'Compare Groups', sub: 'Bar Chart' },
        { label: 'Distribution', sub: 'Histogram / Box' },
        { label: 'Relationship', sub: 'Scatter / Heatmap' },
      ],
    },
    stepByStep: [
      'Start with ONE clear question your chart should answer.',
      'Pick the right encoding (position > length > angle > color).',
      'Highlight the insight with contrast; mute distracting gridlines.',
      'Label axes, units, and sample sizes honestly (start bars at zero!).',
      'Add interactivity (hover tooltips, zoom, filters) for exploration.',
    ],
    flowchart: [
      { label: 'Ask Question', detail: 'What changed & why?', tone: 'cyan' },
      { label: 'Pick Chart Type', detail: 'Line, bar, scatter, heatmap', tone: 'purple' },
      { label: 'Design Hierarchy', detail: 'Title = takeaway, clean axes', tone: 'pink' },
      { label: 'Drive Action', detail: 'Ship clear decision story', tone: 'emerald' },
    ],
    codeExample: `# Summarize monthly AI API traffic growth for plotting
months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"]
requests_k = [18, 29, 44, 61, 88, 134]

total = sum(requests_k)
growth = round(((requests_k[-1] - requests_k[0]) / requests_k[0]) * 100, 1)
print("6-month total (K requests):", total)
print("Growth Jan->Jun:", f"+{growth}%")`,
    codeHint: 'Try doubling June’s traffic to `268` and watch the growth percentage spike.',
    expectedOutput: `6-month total (K requests): 374\nGrowth Jan->Jun: +644.4%`,
    outputChart: {
      title: 'Monthly AI API Requests (Thousands)',
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      series: [{ label: 'Requests (K)', values: [18, 29, 44, 61, 88, 134], color: '#a855f7' }],
    },
    realWorldUseCases: [
      { title: 'Model Monitoring', scenario: 'Spot accuracy drift immediately.', input: 'Daily F1 scores', output: 'Alert shaded threshold band' },
      { title: 'Correlation Heatmap', scenario: 'Find duplicate or leaky features.', input: 'Feature matrix', output: 'Color-coded r² grid' },
      { title: 'Executive KPIs', scenario: 'Present cost vs latency trade-offs.', input: 'Model benchmarks', output: 'Pareto frontier scatter' },
    ],
    industryApplications: [
      { company: 'Weights & Biases', application: 'Visualizes millions of live ML loss, accuracy, and GPU curves.' },
      { company: 'New York Times', application: 'Uses D3.js for award-winning interactive data journalism.' },
    ],
    practiceQuestions: [
      {
        question: 'Which chart best visualizes the relationship between two continuous numbers (e.g., house area vs price)?',
        options: ['Pie Chart', 'Scatter Plot', 'Single Gauge', 'Word Cloud'],
        answerIndex: 1,
        explanation: 'Scatter plots expose linear/nonlinear relationships, clusters, and outliers immediately.',
      },
      {
        question: 'Why should bar charts normally start their Y-axis at 0?',
        options: ['To waste space', 'So bar lengths stay visually honest and don’t exaggerate tiny differences', 'Required by CSS', 'Better colors'],
        answerIndex: 1,
        explanation: 'Truncated bar axes mislead viewers into thinking small changes are massive.',
      },
    ],
    miniProject: {
      title: 'Model Training Telemetry Board',
      goal: 'Plot training loss, validation loss, and feature importance with clean interactive tooltips.',
      steps: ['Generate 20 epochs of train & val loss.', 'Highlight the best checkpoint epoch.', 'Add a bar chart of top 5 features.'],
      bonus: 'Flag overfitting automatically when val loss diverges upward.',
    },
    commonMistakes: [
      { mistake: 'Using 3D pie charts for 10 categories.', fix: 'Use sorted horizontal bars for effortless comparison.' },
      { mistake: 'Forgetting axis units and legends.', fix: 'A viewer should understand the chart in 5 seconds without asking.' },
    ],
    interviewQuestions: [
      { question: 'How do you spot overfitting from a loss chart?', answer: 'Training loss keeps dropping while validation loss stops improving and begins rising.' },
      { question: 'When do you use Chart.js vs D3.js?', answer: 'Chart.js is fast for standard charts (bar, line, radar); D3.js shines for bespoke interactive graphs, force layouts, and custom SVG visuals.' },
    ],
    summary: [
      'Great visuals answer a question immediately.',
      'Use line charts for time, bars for categories, scatters for relationships, heatmaps for matrices.',
      'Storytelling makes your AI models trusted by humans.',
    ],
  },
];
