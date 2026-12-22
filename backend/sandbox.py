"""Safe restricted Python execution sandbox with beginner-friendly error explanations."""
import io
import contextlib
import traceback
import math
import statistics
import json
import random
import re
from typing import Dict, Any

ERROR_HINTS = {
    "SyntaxError": "Python couldn't read your code syntax. Check for missing colons (:), unmatched quotes, or unclosed parentheses.",
    "IndentationError": "Python uses spaces to group code inside loops, functions, and if-statements. Use 4 spaces per indent level.",
    "NameError": "You used a variable or function name before defining it (or spelled it slightly differently — Python is case-sensitive!).",
    "TypeError": "You combined incompatible types, like adding a string to a number without converting using int() or str().",
    "ZeroDivisionError": "You tried to divide by zero. Guard denominators with `if denom != 0:` before dividing.",
    "IndexError": "You asked for a list position that doesn't exist. Remember Python lists start counting at index 0!",
    "KeyError": "That dictionary key does not exist yet. Try `.get(key, default)` to safely read optional keys.",
    "ValueError": "The right type was passed, but its value is invalid (for example `int('hello')`).",
    "AttributeError": "That object doesn't have the method or property you called. Double-check the variable's type with `type(x)`.",
}

SAFE_BUILTINS = {
    "print": print,
    "range": range,
    "len": len,
    "sum": sum,
    "min": min,
    "max": max,
    "abs": abs,
    "round": round,
    "sorted": sorted,
    "reversed": reversed,
    "enumerate": enumerate,
    "zip": zip,
    "list": list,
    "tuple": tuple,
    "dict": dict,
    "set": set,
    "str": str,
    "int": int,
    "float": float,
    "bool": bool,
    "type": type,
    "isinstance": isinstance,
    "map": map,
    "filter": filter,
    "any": any,
    "all": all,
    "pow": pow,
    "divmod": divmod,
    "chr": chr,
    "ord": ord,
}

BLOCKED_PATTERNS = [
    r"\bimport\s+(os|sys|subprocess|socket|shutil|pathlib|urllib|http|ctypes)\b",
    r"\b__import__\b",
    r"\bopen\s*\(",
    r"\beval\s*\(",
    r"\bexec\s*\(",
    r"\bcompile\s*\(",
    r"\bglobals\s*\(",
    r"\blocals\s*\(",
    r"\bgetattr\s*\(",
    r"\bsetattr\s*\(",
]


def explain_error(err_type: str, message: str) -> str:
    base = ERROR_HINTS.get(
        err_type,
        "Something unexpected happened while running this snippet. Read the last line of the error closely and test line by line.",
    )
    if err_type == "NameError":
        m = re.search(r"'([^']+)'", message)
        if m:
            return f"{base} Specifically, `{m.group(1)}` wasn't defined yet."
    return base


def execute_python_safely(code: str) -> Dict[str, Any]:
    for pattern in BLOCKED_PATTERNS:
        if re.search(pattern, code):
            return {
                "ok": False,
                "stdout": "",
                "stderr": "Restricted operation blocked in the academy sandbox (file, OS, or network calls are disabled for safety).",
                "error_type": "SandboxPolicyError",
                "explanation": "Try pure Python logic, math, lists, dicts, classes, or built-in data examples inside the sandbox.",
                "engine": "fastapi-python",
            }

    buf = io.StringIO()
    env: Dict[str, Any] = {
        "__builtins__": SAFE_BUILTINS,
        "math": math,
        "statistics": statistics,
        "json": json,
        "random": random,
    }

    try:
        compiled = compile(code, "<playground>", "exec")
        with contextlib.redirect_stdout(buf):
            exec(compiled, env, env)
        output = buf.getvalue()
        return {
            "ok": True,
            "stdout": output if output.strip() else "(Executed cleanly — add print(...) to display values.)",
            "stderr": "",
            "error_type": None,
            "explanation": None,
            "engine": "fastapi-python",
        }
    except Exception as exc:
        err_type = type(exc).__name__
        err_msg = str(exc)
        tb = traceback.format_exc(limit=2)
        return {
            "ok": False,
            "stdout": buf.getvalue(),
            "stderr": f"{err_type}: {err_msg}\n{tb.strip()}",
            "error_type": err_type,
            "explanation": explain_error(err_type, err_msg),
            "engine": "fastapi-python",
        }
