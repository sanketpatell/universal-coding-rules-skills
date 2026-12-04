---
id: lang-python
title: Python Idioms & Guardrails
description: Modern Python standards covering type annotations, pytest, explicit exception handling, and virtual environment hygiene.
scope: language
language: python
globs: ["**/*.py", "**/*.pyi"]
alwaysApply: false
---

# Python Guardrails

## Typing & Data Modeling
- Add type hints (`PEP 484` / Python 3.10+ union syntax `X | None`) to all function signatures and public attributes.
- Prefer `@dataclass(frozen=True, slots=True)` or `TypedDict` / Pydantic models over unstructured `dict[str, Any]` for domain data.
- Never use mutable default arguments (`def fn(items=[]):`); default to `None` and initialize inside the function.

## Exceptions & Resources
- Catch specific exception types—never bare `except:` or `except Exception: pass`.
- Re-raise with context using `raise CustomError("...") from err` to preserve tracebacks.
- Always manage files, locks, and network sessions with `with` / `async with` context managers.

## Environment & Testing
- Use the project's virtual environment (`uv`, `venv`, `poetry`, or `conda`); never install packages into global system Python.
- Write tests with `pytest` using clear fixtures and `@pytest.mark.parametrize` for edge cases.
- Use `pathlib.Path` over `os.path` string concatenation.

## Verification
- Run `pytest`, type-checker (`mypy` / `pyright`), and linter (`ruff check`) before claiming completion.
