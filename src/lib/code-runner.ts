import { spawn } from "child_process";
import { mkdtemp, rm, writeFile } from "fs/promises";
import { tmpdir } from "os";
import path from "path";

type TestCaseInput = {
  id: string;
  name: string;
  input: string;
  expected: string;
  isHidden: boolean;
};

type TestResult = {
  id: string;
  name: string;
  passed: boolean;
  visible: boolean;
  actual?: string;
  expected?: string;
  error?: string;
};

export type RunnerResult = {
  status: "QUEUED" | "RUNNING" | "PASSED" | "FAILED" | "ERROR" | "TIMEOUT";
  results: TestResult[];
  error?: string;
  runtimeMs?: number;
  memoryKb?: number;
};

const pythonLanguageId = Number(process.env.JUDGE0_PYTHON_LANGUAGE_ID ?? 71);
const javascriptLanguageId = Number(process.env.JUDGE0_JAVASCRIPT_LANGUAGE_ID ?? 63);

function buildHarness(code: string, tests: TestCaseInput[]) {
  return `
${code}

import json
import traceback
import io
from contextlib import redirect_stdout

__ciad_tests = json.loads(${JSON.stringify(JSON.stringify(tests))})
__ciad_results = []

for __ciad_case in __ciad_tests:
    try:
        __ciad_scope = {}
        __ciad_stdout = io.StringIO()
        with redirect_stdout(__ciad_stdout):
            exec(__ciad_case["input"], globals(), __ciad_scope)
        __ciad_result = __ciad_scope.get("result", "")
        __ciad_printed = __ciad_stdout.getvalue().strip()
        __ciad_actual = str(__ciad_printed if __ciad_result is None and __ciad_printed else __ciad_result).strip()
        __ciad_expected = str(__ciad_case["expected"]).strip()
        __ciad_results.append({
            "id": __ciad_case["id"],
            "name": __ciad_case["name"],
            "passed": __ciad_actual == __ciad_expected,
            "visible": not __ciad_case["isHidden"],
            "actual": __ciad_actual if not __ciad_case["isHidden"] else None,
            "expected": __ciad_expected if not __ciad_case["isHidden"] else None,
        })
    except Exception:
        __ciad_results.append({
            "id": __ciad_case["id"],
            "name": __ciad_case["name"],
            "passed": False,
            "visible": not __ciad_case["isHidden"],
            "error": traceback.format_exc().splitlines()[-1],
        })

print(json.dumps(__ciad_results))
`;
}

function buildJavaScriptHarness(code: string, tests: TestCaseInput[]) {
  return `
${code}

const __ciadTests = ${JSON.stringify(tests)};
const __ciadResults = [];

function __ciadToText(value) {
  if (typeof value === "string") return value;
  if (value === undefined) return "";
  return JSON.stringify(value);
}

for (const __ciadCase of __ciadTests) {
  try {
    const result = eval(__ciadCase.input);
    const actual = __ciadToText(result).trim();
    const expected = String(__ciadCase.expected).trim();
    __ciadResults.push({
      id: __ciadCase.id,
      name: __ciadCase.name,
      passed: actual === expected,
      visible: !__ciadCase.isHidden,
      actual: !__ciadCase.isHidden ? actual : undefined,
      expected: !__ciadCase.isHidden ? expected : undefined,
    });
  } catch (error) {
    __ciadResults.push({
      id: __ciadCase.id,
      name: __ciadCase.name,
      passed: false,
      visible: !__ciadCase.isHidden,
      error: error instanceof Error ? error.name + ": " + error.message : String(error),
    });
  }
}

console.log(JSON.stringify(__ciadResults));
`;
}

export async function runCodeTests(language: string, code: string, tests: TestCaseInput[]): Promise<RunnerResult> {
  if (language === "HTML") {
    return runHtmlTests(code, tests);
  }

  if (language === "CSS") {
    return runCssTests(code, tests);
  }

  if (language === "JAVASCRIPT") {
    return runJavaScriptTests(code, tests);
  }

  return runPythonTests(code, tests);
}

function runHtmlTests(code: string, tests: TestCaseInput[]): RunnerResult {
  const startedAt = Date.now();
  const actual = normalizeHtmlMarkup(code);
  const results = tests.map((test) => {
    const expected = normalizeHtmlMarkup(test.expected);

    return {
      id: test.id,
      name: test.name,
      passed: actual === expected,
      visible: !test.isHidden,
      actual: test.isHidden ? undefined : actual,
      expected: test.isHidden ? undefined : expected,
    };
  });

  return {
    status: results.length > 0 && results.every((result) => result.passed) ? "PASSED" : "FAILED",
    results,
    runtimeMs: Date.now() - startedAt,
  };
}

function normalizeHtmlMarkup(markup: string) {
  return markup.trim().replace(/>\s+</g, "><").replace(/\s+/g, " ");
}

function runCssTests(code: string, tests: TestCaseInput[]): RunnerResult {
  const startedAt = Date.now();
  const actual = normalizeCssRules(code);
  const results = tests.map((test) => {
    const expected = normalizeCssRules(test.expected);

    return {
      id: test.id,
      name: test.name,
      passed: actual === expected,
      visible: !test.isHidden,
      actual: test.isHidden ? undefined : actual,
      expected: test.isHidden ? undefined : expected,
    };
  });

  return {
    status: results.length > 0 && results.every((result) => result.passed) ? "PASSED" : "FAILED",
    results,
    runtimeMs: Date.now() - startedAt,
  };
}

function normalizeCssRules(styles: string) {
  return styles.trim().replace(/\s+/g, " ").replace(/\s*([{}:;,])\s*/g, "$1");
}

export async function runPythonTests(code: string, tests: TestCaseInput[]): Promise<RunnerResult> {
  const endpoint = process.env.JUDGE0_ENDPOINT;

  if (!endpoint) {
    return runLocalPythonTests(code, tests);
  }

  const headers: Record<string, string> = {
    "content-type": "application/json",
  };

  if (process.env.JUDGE0_API_KEY) {
    headers["X-RapidAPI-Key"] = process.env.JUDGE0_API_KEY;
  }

  const response = await fetch(`${endpoint}/submissions?base64_encoded=false&wait=true`, {
    method: "POST",
    headers,
    body: JSON.stringify({
      language_id: pythonLanguageId,
      source_code: buildHarness(code, tests),
      cpu_time_limit: 2,
      memory_limit: 64000,
    }),
  });

  if (!response.ok) {
    return {
      status: "ERROR",
      results: [],
      error: "No se pudo contactar el runner de código.",
    };
  }

  const payload = await response.json();

  if (payload.status?.id === 5) {
    return { status: "TIMEOUT", results: [], error: "La ejecución superó el tiempo límite." };
  }

  if (payload.compile_output || payload.stderr) {
    return {
      status: "ERROR",
      results: [],
      error: payload.compile_output ?? payload.stderr,
      runtimeMs: payload.time ? Math.round(Number(payload.time) * 1000) : undefined,
      memoryKb: payload.memory,
    };
  }

  try {
    const results = JSON.parse(payload.stdout ?? "[]") as TestResult[];
    const allPassed = results.length > 0 && results.every((result) => result.passed);

    return {
      status: allPassed ? "PASSED" : "FAILED",
      results,
      runtimeMs: payload.time ? Math.round(Number(payload.time) * 1000) : undefined,
      memoryKb: payload.memory,
    };
  } catch {
    return {
      status: "ERROR",
      results: [],
      error: "El runner devolvió una respuesta inesperada.",
    };
  }
}

async function runJavaScriptTests(code: string, tests: TestCaseInput[]): Promise<RunnerResult> {
  const endpoint = process.env.JUDGE0_ENDPOINT;

  if (!endpoint) {
    return runLocalJavaScriptTests(code, tests);
  }

  const headers: Record<string, string> = {
    "content-type": "application/json",
  };

  if (process.env.JUDGE0_API_KEY) {
    headers["X-RapidAPI-Key"] = process.env.JUDGE0_API_KEY;
  }

  const response = await fetch(`${endpoint}/submissions?base64_encoded=false&wait=true`, {
    method: "POST",
    headers,
    body: JSON.stringify({
      language_id: javascriptLanguageId,
      source_code: buildJavaScriptHarness(code, tests),
      cpu_time_limit: 2,
      memory_limit: 64000,
    }),
  });

  if (!response.ok) {
    return {
      status: "ERROR",
      results: [],
      error: "No se pudo contactar el runner de código.",
    };
  }

  const payload = await response.json();

  if (payload.status?.id === 5) {
    return { status: "TIMEOUT", results: [], error: "La ejecución superó el tiempo límite." };
  }

  if (payload.compile_output || payload.stderr) {
    return {
      status: "ERROR",
      results: [],
      error: payload.compile_output ?? payload.stderr,
      runtimeMs: payload.time ? Math.round(Number(payload.time) * 1000) : undefined,
      memoryKb: payload.memory,
    };
  }

  try {
    const results = JSON.parse(payload.stdout ?? "[]") as TestResult[];
    const allPassed = results.length > 0 && results.every((result) => result.passed);

    return {
      status: allPassed ? "PASSED" : "FAILED",
      results,
      runtimeMs: payload.time ? Math.round(Number(payload.time) * 1000) : undefined,
      memoryKb: payload.memory,
    };
  } catch {
    return {
      status: "ERROR",
      results: [],
      error: "El runner devolvió una respuesta inesperada.",
    };
  }
}

async function runLocalJavaScriptTests(code: string, tests: TestCaseInput[]): Promise<RunnerResult> {
  const startedAt = Date.now();
  const directory = await mkdtemp(path.join(tmpdir(), "ciad-javascript-"));
  const filePath = path.join(directory, "submission.js");

  try {
    await writeFile(filePath, buildJavaScriptHarness(code, tests), "utf8");

    const output = await new Promise<{ stdout: string; stderr: string; timedOut: boolean }>((resolve) => {
      const child = spawn(process.execPath, [filePath], {
        cwd: directory,
        env: process.env,
        stdio: ["ignore", "pipe", "pipe"],
      });

      let stdout = "";
      let stderr = "";
      let timedOut = false;

      const timer = setTimeout(() => {
        timedOut = true;
        child.kill("SIGKILL");
      }, 2500);

      child.stdout.on("data", (chunk) => {
        stdout += chunk.toString();
      });

      child.stderr.on("data", (chunk) => {
        stderr += chunk.toString();
      });

      child.on("close", () => {
        clearTimeout(timer);
        resolve({ stdout, stderr, timedOut });
      });
    });

    if (output.timedOut) {
      return {
        status: "TIMEOUT",
        results: [],
        error: "La ejecución superó el tiempo límite.",
        runtimeMs: Date.now() - startedAt,
      };
    }

    if (output.stderr) {
      return {
        status: "ERROR",
        results: [],
        error: output.stderr.trim(),
        runtimeMs: Date.now() - startedAt,
      };
    }

    const results = JSON.parse(output.stdout.trim()) as TestResult[];
    const allPassed = results.length > 0 && results.every((result) => result.passed);

    return {
      status: allPassed ? "PASSED" : "FAILED",
      results,
      runtimeMs: Date.now() - startedAt,
    };
  } catch (error) {
    return {
      status: "ERROR",
      results: [],
      error: error instanceof Error ? error.message : "No se pudo ejecutar JavaScript localmente.",
      runtimeMs: Date.now() - startedAt,
    };
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
}

async function runLocalPythonTests(code: string, tests: TestCaseInput[]): Promise<RunnerResult> {
  const startedAt = Date.now();
  const directory = await mkdtemp(path.join(tmpdir(), "ciad-python-"));
  const filePath = path.join(directory, "submission.py");

  try {
    await writeFile(filePath, buildHarness(code, tests), "utf8");

    const output = await new Promise<{ stdout: string; stderr: string; timedOut: boolean }>((resolve) => {
      const child = spawn("python3", [filePath], {
        cwd: directory,
        env: { ...process.env, PYTHONIOENCODING: "utf-8" },
        stdio: ["ignore", "pipe", "pipe"],
      });

      let stdout = "";
      let stderr = "";
      let timedOut = false;

      const timer = setTimeout(() => {
        timedOut = true;
        child.kill("SIGKILL");
      }, 2500);

      child.stdout.on("data", (chunk) => {
        stdout += chunk.toString();
      });

      child.stderr.on("data", (chunk) => {
        stderr += chunk.toString();
      });

      child.on("close", () => {
        clearTimeout(timer);
        resolve({ stdout, stderr, timedOut });
      });
    });

    if (output.timedOut) {
      return {
        status: "TIMEOUT",
        results: [],
        error: "La ejecución superó el tiempo límite.",
        runtimeMs: Date.now() - startedAt,
      };
    }

    if (output.stderr) {
      return {
        status: "ERROR",
        results: [],
        error: output.stderr.trim(),
        runtimeMs: Date.now() - startedAt,
      };
    }

    const results = JSON.parse(output.stdout.trim()) as TestResult[];
    const allPassed = results.length > 0 && results.every((result) => result.passed);

    return {
      status: allPassed ? "PASSED" : "FAILED",
      results,
      runtimeMs: Date.now() - startedAt,
    };
  } catch (error) {
    return {
      status: "ERROR",
      results: [],
      error: error instanceof Error ? error.message : "No se pudo ejecutar Python localmente.",
      runtimeMs: Date.now() - startedAt,
    };
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
}
